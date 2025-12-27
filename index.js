const { Connection, Keypair, Transaction, SystemProgram, PublicKey, LAMPORTS_PER_SOL, sendAndConfirmTransaction } = require('@solana/web3.js');
const { TOKEN_PROGRAM_ID, createCloseAccountInstruction, createBurnInstruction } = require('@solana/spl-token');
const bs58 = require('bs58');
const fs = require('fs');
require('dotenv').config();

// --- CONFIGURATION ---
// User fills this in .env
const RPC_URL = process.env.RPC_URL || 'https://api.mainnet-beta.solana.com';
const DESTINATION_WALLET = process.env.DESTINATION_WALLET;

// Simple Logger
const log = (msg, type = 'INFO') => {
    const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
    console.log(`[${timestamp}] [${type}] ${msg}`);
};

if (!DESTINATION_WALLET) {
    log('Please set DESTINATION_WALLET in .env file', 'ERROR');
    process.exit(1);
}

const connection = new Connection(RPC_URL, 'confirmed');
const destPubkey = new PublicKey(DESTINATION_WALLET);

// --- CORE FUNCTIONS ---

async function processWallet(privateKeyString) {
    try {
        // Handle various key formats (Base58 or JSON Array)
        let secretKey;
        if (privateKeyString.includes('[')) {
            secretKey = Uint8Array.from(JSON.parse(privateKeyString));
        } else {
            secretKey = bs58.decode(privateKeyString.trim());
        }

        const keypair = Keypair.fromSecretKey(secretKey);
        const pubkey = keypair.publicKey;
        const address = pubkey.toString();

        log(`Scanning: ${address}`);

        // 1. Check Balance
        const balance = await connection.getBalance(pubkey);
        
        // 2. Check Tokens (Detection Only for Lite)
        const tokenAccounts = await connection.getParsedTokenAccountsByOwner(pubkey, {
            programId: TOKEN_PROGRAM_ID
        });
        const tokenCount = tokenAccounts.value.length;

        if (balance === 0 && tokenCount === 0) {
            log(`Wallet empty. Skipping.`, 'WARN');
            return;
        }

        log(`Assets Found! SOL: ${balance / LAMPORTS_PER_SOL} | Tokens: ${tokenCount}`, 'SUCCESS');

        if (tokenCount > 0) {
            log(`[UPGRADE] Found ${tokenCount} tokens. Rent Recovery is disabled in LITE version. Buy PRO to recover ~${tokenCount * 0.002} SOL.`, 'TIP');
        }

        const transaction = new Transaction();

        // A. Sweep Native SOL
        // Calculate estimated fee (Lite version uses standard fee)
        const estimatedFee = 5000; // 0.000005 SOL
        
        const amountToSend = balance - estimatedFee;

        if (amountToSend > 0) {
            transaction.add(
                SystemProgram.transfer({
                    fromPubkey: pubkey,
                    toPubkey: destPubkey,
                    lamports: amountToSend
                })
            );
        } else {
             log('Balance too low to cover fee (Dust).', 'WARN');
             return;
        }

        if (transaction.instructions.length === 0) {
            log('No actionable assets.', 'INFO');
            return;
        }

        // Send Transaction
        log('Sending transaction via Standard RPC...');
        const signature = await sendAndConfirmTransaction(
            connection,
            transaction,
            [keypair]
        );

        log(`Success! Tx: https://solscan.io/tx/${signature}`, 'SUCCESS');

    } catch (e) {
        log(`Failed: ${e.message}`, 'ERROR');
        if (e.message.includes('429')) log('Rate Limited. Buy PRO version for specialized RPC & Jito.', 'TIP');
    }
}

// --- MAIN LOOP ---

async function main() {
    log('=== SOLANA SWEEPER LITE v1.0 ===');
    log('GitHub Public Release');
    log('--------------------------------');

    if (!fs.existsSync('keys.txt')) {
        log('keys.txt not found. Please create it and add Private Keys (one per line).', 'ERROR');
        process.exit(1);
    }

    const keys = fs.readFileSync('keys.txt', 'utf-8').split('\n').filter(k => k.trim());
    log(`Loaded ${keys.length} keys from keys.txt`);

    for (const key of keys) {
        await processWallet(key);
        // Rate limit for public RPC
        await new Promise(r => setTimeout(r, 1000)); 
    }

    log('All keys processed.');
}

main();
