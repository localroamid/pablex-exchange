import { ethers } from 'ethers';
import { Wallet, HDNodeWallet } from 'ethers';
import * as bip39 from 'bip39';
import * as crypto from 'crypto';

// Configuración BSC
const BSC_RPC_URL = 'https://bsc-dataseed1.binance.org/';
const BSC_TESTNET_RPC_URL = 'https://data-seed-prebsc-1-s1.binance.org:8545/';

// Usar testnet en desarrollo
const RPC_URL = process.env.NODE_ENV === 'production' ? BSC_RPC_URL : BSC_TESTNET_RPC_URL;

export class BSCWalletService {
  private provider: ethers.JsonRpcProvider;
  private masterSeed: string;

  constructor() {
    this.provider = new ethers.JsonRpcProvider(RPC_URL);
    
    // Generar o usar master seed existente (en producción usar variables seguras)
    this.masterSeed = process.env.MASTER_SEED || this.generateMasterSeed();
  }

  private generateMasterSeed(): string {
    // En producción, esto debe estar en variables de entorno seguras
    const mnemonic = bip39.generateMnemonic();
    console.log('🔑 MASTER SEED GENERADO (GUARDA ESTO SEGURO):', mnemonic);
    return mnemonic;
  }

  // Generar dirección única para usuario
  async generateUserAddress(userId: string, cryptoId: string): Promise<{
    address: string;
    privateKey: string;
    derivationPath: string;
  }> {
    try {
      // Crear derivation path único: m/44'/60'/0'/0/{index}
      const userIndex = this.generateUserIndex(userId, cryptoId);
      const derivationPath = `m/44'/60'/0'/0/${userIndex}`;

      // Crear wallet desde master seed
      const hdWallet = HDNodeWallet.fromPhrase(this.masterSeed, undefined, derivationPath);
      
      // Encriptar clave privada
      const encryptedPrivateKey = this.encryptPrivateKey(hdWallet.privateKey);

      return {
        address: hdWallet.address,
        privateKey: encryptedPrivateKey,
        derivationPath: derivationPath
      };
    } catch (error) {
      console.error('Error generando dirección BSC:', error);
      throw new Error('Error generating BSC address');
    }
  }

  // Generar índice único para usuario
  private generateUserIndex(userId: string, cryptoId: string): number {
    const combined = `${userId}-${cryptoId}`;
    const hash = crypto.createHash('sha256').update(combined).digest('hex');
    // Usar los primeros 8 chars del hash como índice (máximo 4 billones de usuarios)
    return parseInt(hash.substring(0, 8), 16) % 2147483647;
  }

  // Encriptar clave privada
  private encryptPrivateKey(privateKey: string): string {
    const algorithm = 'aes-256-gcm';
    const secretKey = process.env.ENCRYPTION_KEY || 'default-key-change-in-production';
    const key = crypto.scryptSync(secretKey, 'salt', 32);
    
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipher(algorithm, key);
    
    let encrypted = cipher.update(privateKey, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    return `${iv.toString('hex')}:${encrypted}`;
  }

  // Desencriptar clave privada
  private decryptPrivateKey(encryptedKey: string): string {
    const algorithm = 'aes-256-gcm';
    const secretKey = process.env.ENCRYPTION_KEY || 'default-key-change-in-production';
    const key = crypto.scryptSync(secretKey, 'salt', 32);
    
    const [ivHex, encrypted] = encryptedKey.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    
    const decipher = crypto.createDecipher(algorithm, key);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }

  // Obtener balance de dirección
  async getBalance(address: string): Promise<{
    bnb: string;
    pablex: string;
    usdt: string;
  }> {
    try {
      // Balance BNB nativo
      const bnbBalance = await this.provider.getBalance(address);
      
      // Contracts BSC
      const USDT_CONTRACT = '0x55d398326f99059fF775485246999027B3197955';
      const PABLEX_CONTRACT = '0x6d71CF100cC5dECe979AB27559BEA08891226743';
      
      // ERC20 ABI básico
      const erc20Abi = [
        'function balanceOf(address owner) view returns (uint256)',
        'function decimals() view returns (uint8)'
      ];

      // Contratos
      const usdtContract = new ethers.Contract(USDT_CONTRACT, erc20Abi, this.provider);
      const pablexContract = new ethers.Contract(PABLEX_CONTRACT, erc20Abi, this.provider);

      // Obtener balances
      const [usdtBalance, pablexBalance] = await Promise.all([
        usdtContract.balanceOf(address),
        pablexContract.balanceOf(address)
      ]);

      return {
        bnb: ethers.formatEther(bnbBalance),
        usdt: ethers.formatUnits(usdtBalance, 18), // USDT en BSC usa 18 decimales
        pablex: ethers.formatUnits(pablexBalance, 18) // Asumiendo 18 decimales
      };
    } catch (error) {
      console.error('Error obteniendo balance:', error);
      return { bnb: '0', usdt: '0', pablex: '0' };
    }
  }

  // Monitorear transacciones nuevas
  async getTransactionsForAddress(address: string, fromBlock: number = 0): Promise<any[]> {
    try {
      const currentBlock = await this.provider.getBlockNumber();
      const transactions = [];

      // Buscar transacciones BNB nativas
      for (let blockNumber = Math.max(fromBlock, currentBlock - 100); blockNumber <= currentBlock; blockNumber++) {
        try {
          const block = await this.provider.getBlock(blockNumber, true);
          if (block && block.transactions) {
            for (const txHash of block.transactions) {
              try {
                // Obtener detalles de la transacción
                const tx = await this.provider.getTransaction(txHash as string);
                
                if (tx && tx.to?.toLowerCase() === address.toLowerCase() && tx.value > 0) {
                  transactions.push({
                    hash: tx.hash,
                    from: tx.from,
                    to: tx.to,
                    value: ethers.formatEther(tx.value),
                    blockNumber: blockNumber,
                    type: 'BNB'
                  });
                }
              } catch (txError) {
                // Skip this transaction if there's an error
                continue;
              }
            }
          }
        } catch (blockError: any) {
          console.log(`Error en bloque ${blockNumber}:`, blockError?.message || 'Unknown error');
        }
      }

      return transactions;
    } catch (error) {
      console.error('Error monitoreando transacciones:', error);
      return [];
    }
  }
}

export const bscWalletService = new BSCWalletService();