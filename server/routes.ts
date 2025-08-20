import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { coinGeckoService } from "./services/coinGeckoService";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Initialize cryptocurrencies
  app.post('/api/init', async (req, res) => {
    try {
      const cryptos = [
        { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' },
        { id: 'ethereum', symbol: 'ETH', name: 'Ethereum' },
        { id: 'litecoin', symbol: 'LTC', name: 'Litecoin' },
        { id: 'usd', symbol: 'USD', name: 'US Dollar' },
      ];

      for (const crypto of cryptos) {
        await storage.createCryptocurrency(crypto);
      }

      // Initialize commission settings
      await storage.updateCommissionSettings({
        tradingCommission: "0.0025",
        withdrawalCommission: "0.001",
      });

      res.json({ message: "Initialized successfully" });
    } catch (error) {
      console.error("Error initializing:", error);
      res.status(500).json({ message: "Failed to initialize" });
    }
  });

  // Cryptocurrency routes
  app.get('/api/cryptocurrencies', async (req, res) => {
    try {
      const cryptos = await storage.getCryptocurrencies();
      res.json(cryptos);
    } catch (error) {
      console.error("Error fetching cryptocurrencies:", error);
      res.status(500).json({ message: "Failed to fetch cryptocurrencies" });
    }
  });

  // Market data routes
  app.get('/api/market/prices', async (req, res) => {
    try {
      const marketData = await coinGeckoService.getMarketData();
      res.json(marketData);
    } catch (error) {
      console.error("Error fetching market prices:", error);
      res.status(500).json({ message: "Failed to fetch market prices" });
    }
  });

  app.get('/api/market/chart/:coinId', async (req, res) => {
    try {
      const { coinId } = req.params;
      const { days = '7' } = req.query;
      const chartData = await coinGeckoService.getHistoricalData(coinId, parseInt(days as string));
      res.json(chartData);
    } catch (error) {
      console.error("Error fetching chart data:", error);
      res.status(500).json({ message: "Failed to fetch chart data" });
    }
  });

  // Portfolio routes
  app.get('/api/portfolio', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const portfolio = await storage.getUserPortfolio(userId);
      
      // Get current prices for portfolio items
      const cryptoIds = portfolio.map(item => item.cryptoId).filter(id => id !== 'usd');
      const prices = cryptoIds.length > 0 ? await coinGeckoService.getCurrentPrices(cryptoIds) : {};
      
      const portfolioWithPrices = portfolio.map(item => ({
        ...item,
        currentPrice: item.cryptoId === 'usd' ? 1 : (prices[item.cryptoId]?.usd || 0),
        priceChange24h: item.cryptoId === 'usd' ? 0 : (prices[item.cryptoId]?.usd_24h_change || 0),
      }));

      res.json(portfolioWithPrices);
    } catch (error) {
      console.error("Error fetching portfolio:", error);
      res.status(500).json({ message: "Failed to fetch portfolio" });
    }
  });

  // Trading routes
  const tradeSchema = z.object({
    fromCryptoId: z.string(),
    toCryptoId: z.string(),
    fromAmount: z.string(),
  });

  app.post('/api/trade', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { fromCryptoId, toCryptoId, fromAmount } = tradeSchema.parse(req.body);

      // Get commission settings
      const commissionSettings = await storage.getCommissionSettings();
      const commissionRate = commissionSettings?.tradingCommission || "0.0025";

      // Get current prices
      const fromPrice = fromCryptoId === 'usd' ? 1 : await coinGeckoService.getCoinPrice(fromCryptoId);
      const toPrice = toCryptoId === 'usd' ? 1 : await coinGeckoService.getCoinPrice(toCryptoId);

      if (fromPrice === 0 || toPrice === 0) {
        return res.status(400).json({ message: "Unable to get current prices" });
      }

      // Calculate amounts
      const fromAmountNum = parseFloat(fromAmount);
      const fromValueUsd = fromAmountNum * fromPrice;
      const commission = fromValueUsd * parseFloat(commissionRate);
      const netValueUsd = fromValueUsd - commission;
      const toAmount = netValueUsd / toPrice;

      // Check user balance
      const fromPortfolio = await storage.getPortfolioItem(userId, fromCryptoId);
      if (!fromPortfolio || parseFloat(fromPortfolio.balance) < fromAmountNum) {
        return res.status(400).json({ message: "Insufficient balance" });
      }

      // Create transaction
      const transaction = await storage.createTransaction({
        userId,
        type: 'buy',
        status: 'pending',
        fromCryptoId,
        toCryptoId,
        fromAmount: fromAmount,
        toAmount: toAmount.toString(),
        price: (fromPrice / toPrice).toString(),
        commission: commission.toString(),
        commissionRate,
      });

      // Update portfolios
      const newFromBalance = parseFloat(fromPortfolio.balance) - fromAmountNum;
      await storage.upsertPortfolioItem({
        userId,
        cryptoId: fromCryptoId,
        balance: newFromBalance.toString(),
      });

      const toPortfolio = await storage.getPortfolioItem(userId, toCryptoId);
      const newToBalance = toPortfolio ? parseFloat(toPortfolio.balance) + toAmount : toAmount;
      await storage.upsertPortfolioItem({
        userId,
        cryptoId: toCryptoId,
        balance: newToBalance.toString(),
      });

      // Complete transaction
      await storage.updateTransactionStatus(transaction.id, 'completed');

      res.json({ 
        message: "Trade completed successfully",
        transaction: {
          ...transaction,
          status: 'completed'
        }
      });
    } catch (error) {
      console.error("Error processing trade:", error);
      res.status(500).json({ message: "Failed to process trade" });
    }
  });

  // Transaction history
  app.get('/api/transactions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const transactions = await storage.getUserTransactions(userId);
      res.json(transactions);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  // Commission routes (admin only)
  app.get('/api/admin/commissions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const settings = await storage.getCommissionSettings();
      const totalCommissions = await storage.getTotalCommissions();
      const monthlyCommissions = await storage.getMonthlyCommissions();

      res.json({
        settings,
        totalCommissions: totalCommissions.total,
        monthlyCommissions: monthlyCommissions.total,
      });
    } catch (error) {
      console.error("Error fetching commission data:", error);
      res.status(500).json({ message: "Failed to fetch commission data" });
    }
  });

  const updateCommissionSchema = z.object({
    tradingCommission: z.string(),
    withdrawalCommission: z.string(),
  });

  app.put('/api/admin/commissions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { tradingCommission, withdrawalCommission } = updateCommissionSchema.parse(req.body);
      
      const updatedSettings = await storage.updateCommissionSettings({
        tradingCommission,
        withdrawalCommission,
        updatedBy: userId,
      });

      res.json(updatedSettings);
    } catch (error) {
      console.error("Error updating commission settings:", error);
      res.status(500).json({ message: "Failed to update commission settings" });
    }
  });

  // Wallet routes
  app.post('/api/wallet/initialize', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Check if user already has a USD balance
      const existingBalance = await storage.getPortfolioItem(userId, 'usd');
      if (existingBalance && parseFloat(existingBalance.balance) > 0) {
        return res.status(400).json({ message: "Balance already initialized" });
      }

      // Initialize with $5,000 USD
      await storage.upsertPortfolioItem({
        userId,
        cryptoId: 'usd',
        balance: '5000.00',
      });

      // Create transaction record for initial deposit
      await storage.createTransaction({
        userId,
        fromCryptoId: 'usd',
        toCryptoId: 'usd',
        fromAmount: '5000.00',
        toAmount: '5000.00',
        exchangeRate: 1,
        commission: '0.00',
        commissionRate: '0',
        status: 'completed',
        type: 'deposit',
      });

      res.json({ message: "Balance initialized successfully", balance: "5000.00" });
    } catch (error) {
      console.error("Error initializing wallet:", error);
      res.status(500).json({ message: "Failed to initialize wallet" });
    }
  });

  const walletSchema = z.object({
    cryptoId: z.string(),
    amount: z.string(),
  });

  app.post('/api/wallet/deposit', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { cryptoId, amount } = walletSchema.parse(req.body);

      if (cryptoId !== 'usd') {
        return res.status(400).json({ message: "Only USD deposits allowed" });
      }

      const depositAmount = parseFloat(amount);
      if (depositAmount <= 0) {
        return res.status(400).json({ message: "Invalid amount" });
      }

      // Get current balance
      const currentBalance = await storage.getPortfolioItem(userId, cryptoId) || { balance: '0' };
      const newBalance = parseFloat(currentBalance.balance) + depositAmount;

      // Update balance
      await storage.upsertPortfolioItem({
        userId,
        cryptoId,
        balance: newBalance.toFixed(2),
      });

      // Create transaction record
      await storage.createTransaction({
        userId,
        fromCryptoId: 'usd',
        toCryptoId: 'usd',
        fromAmount: amount,
        toAmount: amount,
        exchangeRate: 1,
        commission: '0.00',
        commissionRate: '0',
        status: 'completed',
        type: 'deposit',
      });

      res.json({ message: "Deposit successful", newBalance: newBalance.toFixed(2) });
    } catch (error) {
      console.error("Error processing deposit:", error);
      res.status(500).json({ message: "Failed to process deposit" });
    }
  });

  app.post('/api/wallet/withdraw', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { cryptoId, amount } = walletSchema.parse(req.body);

      const withdrawAmount = parseFloat(amount);
      if (withdrawAmount <= 0) {
        return res.status(400).json({ message: "Invalid amount" });
      }

      // Get current balance
      const currentBalance = await storage.getPortfolioItem(userId, cryptoId);
      if (!currentBalance || parseFloat(currentBalance.balance) < withdrawAmount) {
        return res.status(400).json({ message: "Insufficient balance" });
      }

      // Get commission settings
      const commissionSettings = await storage.getCommissionSettings();
      const commissionRate = parseFloat(commissionSettings?.withdrawalCommission || "0.001");
      const commissionAmount = withdrawAmount * commissionRate;
      const netAmount = withdrawAmount - commissionAmount;

      if (parseFloat(currentBalance.balance) < withdrawAmount) {
        return res.status(400).json({ message: "Insufficient balance including fees" });
      }

      const newBalance = parseFloat(currentBalance.balance) - withdrawAmount;

      // Update balance
      await storage.upsertPortfolioItem({
        userId,
        cryptoId,
        balance: newBalance.toFixed(8),
      });

      // Create transaction record
      await storage.createTransaction({
        userId,
        fromCryptoId: cryptoId,
        toCryptoId: cryptoId,
        fromAmount: amount,
        toAmount: netAmount.toFixed(8),
        exchangeRate: 1,
        commission: commissionAmount.toFixed(8),
        commissionRate: commissionRate.toString(),
        status: 'completed',
        type: 'withdrawal',
      });

      res.json({ 
        message: "Withdrawal successful", 
        newBalance: newBalance.toFixed(8),
        commission: commissionAmount.toFixed(8) 
      });
    } catch (error) {
      console.error("Error processing withdrawal:", error);
      res.status(500).json({ message: "Failed to process withdrawal" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
