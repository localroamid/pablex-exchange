import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  decimal,
  integer,
  text,
  boolean,
  pgEnum,
  unique,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (mandatory for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  isAdmin: boolean("is_admin").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Cryptocurrency definitions
export const cryptocurrencies = pgTable("cryptocurrencies", {
  id: varchar("id").primaryKey(), // e.g., 'bitcoin', 'ethereum'
  symbol: varchar("symbol").notNull().unique(), // e.g., 'BTC', 'ETH'
  name: varchar("name").notNull(), // e.g., 'Bitcoin', 'Ethereum'
  iconUrl: varchar("icon_url"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// User portfolio
export const portfolios = pgTable("portfolios", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  cryptoId: varchar("crypto_id").notNull().references(() => cryptocurrencies.id),
  balance: decimal("balance", { precision: 20, scale: 8 }).notNull().default("0"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => ({
  userCryptoUnique: unique("user_crypto_unique").on(table.userId, table.cryptoId)
}));

// Transaction types
export const transactionTypeEnum = pgEnum('transaction_type', ['buy', 'sell', 'deposit', 'withdrawal', 'real_swap', 'conversion']);
export const transactionStatusEnum = pgEnum('transaction_status', ['pending', 'completed', 'failed']);

// Transactions
export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  type: transactionTypeEnum("type").notNull(),
  status: transactionStatusEnum("status").notNull().default('pending'),
  fromCryptoId: varchar("from_crypto_id").references(() => cryptocurrencies.id),
  toCryptoId: varchar("to_crypto_id").references(() => cryptocurrencies.id),
  fromAmount: decimal("from_amount", { precision: 20, scale: 8 }),
  toAmount: decimal("to_amount", { precision: 20, scale: 8 }),
  price: decimal("price", { precision: 20, scale: 8 }),
  commission: decimal("commission", { precision: 20, scale: 8 }).notNull().default("0"),
  commissionRate: decimal("commission_rate", { precision: 5, scale: 4 }).notNull(),
  txHash: varchar("tx_hash").unique(), // Hash de transacción real de BSC blockchain
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Commission settings
export const commissionSettings = pgTable("commission_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tradingCommission: decimal("trading_commission", { precision: 5, scale: 4 }).notNull().default("0.0025"), // 0.25%
  withdrawalCommission: decimal("withdrawal_commission", { precision: 5, scale: 4 }).notNull().default("0.001"), // 0.1%
  updatedAt: timestamp("updated_at").defaultNow(),
  updatedBy: varchar("updated_by").references(() => users.id),
});

// Direcciones de depósito únicas por usuario
export const depositAddresses = pgTable("deposit_addresses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  cryptoId: varchar("crypto_id").notNull().references(() => cryptocurrencies.id),
  address: varchar("address").notNull().unique(), // Dirección BSC generada
  privateKey: text("private_key").notNull(), // Clave privada encriptada
  derivationPath: varchar("derivation_path"), // BIP44 path usado
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Monitoreo de depósitos en blockchain
export const blockchainDeposits = pgTable("blockchain_deposits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  cryptoId: varchar("crypto_id").notNull().references(() => cryptocurrencies.id),
  addressId: varchar("address_id").notNull().references(() => depositAddresses.id),
  txHash: varchar("tx_hash").notNull().unique(), // Hash de transacción BSC
  fromAddress: varchar("from_address").notNull(),
  toAddress: varchar("to_address").notNull(),
  amount: decimal("amount", { precision: 20, scale: 8 }).notNull(),
  blockNumber: varchar("block_number").notNull(),
  confirmations: integer("confirmations").default(0),
  status: varchar("status").notNull().default("pending"), // pending, confirmed, processed
  processedAt: timestamp("processed_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Sistema de autenticación simple (sin wallet externa)
export const userSessions = pgTable("user_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  username: varchar("username").notNull().unique(),
  passwordHash: varchar("password_hash").notNull(),
  lastLoginAt: timestamp("last_login_at"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Create insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
});

export const insertCryptocurrencySchema = createInsertSchema(cryptocurrencies);

export const insertPortfolioSchema = createInsertSchema(portfolios).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCommissionSettingsSchema = createInsertSchema(commissionSettings).omit({
  id: true,
  updatedAt: true,
});

export const insertDepositAddressSchema = createInsertSchema(depositAddresses).omit({
  id: true,
  createdAt: true,
});

export const insertBlockchainDepositSchema = createInsertSchema(blockchainDeposits).omit({
  id: true,
  processedAt: true,
  createdAt: true,
  updatedAt: true,
});

export const insertUserSessionSchema = createInsertSchema(userSessions).omit({
  id: true,
  createdAt: true,
});

// Export types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Withdrawals table
export const withdrawals = pgTable("withdrawals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  cryptoId: varchar("crypto_id").notNull(), // PABLEX, USDT, BNB
  amount: varchar("amount").notNull(), // Using string to preserve precision
  toAddress: varchar("to_address").notNull(),
  commission: varchar("commission").notNull(),
  netAmount: varchar("net_amount").notNull(), // amount - commission
  status: varchar("status").notNull().default("pending"), // pending, processing, completed, failed
  txHash: varchar("tx_hash"), // BSC transaction hash
  blockNumber: varchar("block_number"),
  gasUsed: varchar("gas_used"),
  errorMessage: varchar("error_message"),
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export type Withdrawal = typeof withdrawals.$inferSelect;
export type InsertWithdrawal = typeof withdrawals.$inferInsert;
export type Cryptocurrency = typeof cryptocurrencies.$inferSelect;
export type InsertCryptocurrency = z.infer<typeof insertCryptocurrencySchema>;
export type Portfolio = typeof portfolios.$inferSelect;
export type InsertPortfolio = z.infer<typeof insertPortfolioSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type CommissionSettings = typeof commissionSettings.$inferSelect;
export type InsertCommissionSettings = z.infer<typeof insertCommissionSettingsSchema>;
export type DepositAddress = typeof depositAddresses.$inferSelect;
export type InsertDepositAddress = z.infer<typeof insertDepositAddressSchema>;
export type BlockchainDeposit = typeof blockchainDeposits.$inferSelect;
export type InsertBlockchainDeposit = z.infer<typeof insertBlockchainDepositSchema>;
export type UserSession = typeof userSessions.$inferSelect;
export type InsertUserSession = z.infer<typeof insertUserSessionSchema>;

// Exchange wallet para comisiones del dueño
export const exchangeWallet = pgTable("exchange_wallet", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  cryptoId: varchar("crypto_id").notNull().references(() => cryptocurrencies.id),
  balance: decimal("balance", { precision: 20, scale: 8 }).notNull().default("0"),
  totalCommissions: decimal("total_commissions", { precision: 20, scale: 8 }).notNull().default("0"),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

// Trading orders (órdenes de compra/venta)
export const tradingOrders = pgTable("trading_orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  type: varchar("type").notNull(), // 'buy' o 'sell'
  fromCryptoId: varchar("from_crypto_id").notNull().references(() => cryptocurrencies.id),
  toCryptoId: varchar("to_crypto_id").notNull().references(() => cryptocurrencies.id),
  fromAmount: decimal("from_amount", { precision: 20, scale: 8 }).notNull(),
  toAmount: decimal("to_amount", { precision: 20, scale: 8 }).notNull(),
  commission: decimal("commission", { precision: 20, scale: 8 }).notNull(),
  commissionRate: decimal("commission_rate", { precision: 5, scale: 4 }).notNull(),
  price: decimal("price", { precision: 20, scale: 8 }).notNull(),
  status: varchar("status").notNull().default("completed"), // completed, failed
  createdAt: timestamp("created_at").defaultNow(),
});

export type ExchangeWallet = typeof exchangeWallet.$inferSelect;
export type InsertExchangeWallet = typeof exchangeWallet.$inferInsert;
export type TradingOrder = typeof tradingOrders.$inferSelect;
export type InsertTradingOrder = typeof tradingOrders.$inferInsert;
