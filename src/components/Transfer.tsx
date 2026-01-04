import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { LAMPORTS_PER_SOL, SystemProgram, Transaction } from '@solana/web3.js';
import { type FC, useCallback, useState } from 'react';

export const Transfer: FC = () => {
    const { connection } = useConnection();
    const { publicKey, sendTransaction } = useWallet();
    const [status, setStatus] = useState<string>('');

    const onClick = useCallback(async () => {
        if (!publicKey) {
            setStatus('Wallet not connected!');
            return;
        }

        setStatus('Creating transaction...');

        try {
            // 1. Create a transaction to transfer 0.1 SOL to self
            const transaction = new Transaction().add(
                SystemProgram.transfer({
                    fromPubkey: publicKey,
                    toPubkey: publicKey,
                    lamports: 0.00001 * LAMPORTS_PER_SOL,
                })
            );

            // 2. Get recent blockhash
            const { blockhash } = await connection.getLatestBlockhash();
            transaction.recentBlockhash = blockhash;
            transaction.feePayer = publicKey;

            setStatus('Requesting signature...');

            // 3. Send transaction
            const signature = await sendTransaction(transaction, connection);

            setStatus(`Transaction sent! Signature: ${signature}`);
            
            // 4. Confirm transaction (optional but good for UX)
            setStatus(`Confirming transaction: ${signature}...`);
            await connection.confirmTransaction(signature, 'confirmed');
            
            setStatus(`Success! Transaction confirmed: ${signature}`);

        } catch (error: any) {
            console.error(error);
            setStatus(`Error: ${error.message || error.toString()}`);
        }
    }, [publicKey, sendTransaction, connection]);

    return (
        <div style={{ marginTop: '20px' }}>
            <h2>Transfer to Self</h2>
            <p>Send 0.1 SOL to your own address on Devnet.</p>
            <button onClick={onClick} disabled={!publicKey}>
                Transfer 0.1 SOL to Self
            </button>
            {status && (
                <div style={{ marginTop: '10px', wordBreak: 'break-all', maxWidth: '400px' }}>
                    <strong>Status:</strong> {status}
                </div>
            )}
        </div>
    );
};
