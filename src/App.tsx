import { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { PhantomWalletAdapter } from '@solana/wallet-adapter-phantom';
import {
    WalletModalProvider,
    WalletMultiButton,
    WalletDisconnectButton
} from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';
import { Transfer } from './components/Transfer';

// Default styles that can be overridden by your app
import '@solana/wallet-adapter-react-ui/styles.css';
import './App.css';

function App() {
  // The network can be set to 'devnet', 'testnet', or 'mainnet-beta'.
  // User requested 'devnet'.
  const network = WalletAdapterNetwork.Devnet;

  // You can also provide a custom RPC endpoint.
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  const wallets = useMemo(
      () => [
          /**
           * Wallets that support either the standard wallet adapter interface or the Solana Mobile Wallet Adapter framework
           * can be automatically selected. Phantom supports the standard.
           */
          new PhantomWalletAdapter(),
      ],
      []
  );

  return (
      <ConnectionProvider endpoint={endpoint}>
          <WalletProvider wallets={wallets} autoConnect>
              <WalletModalProvider>
                  <div className="App" style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      padding: '20px', 
                      color: 'white',
                      backgroundColor: '#282c34',
                      minHeight: '100vh'
                  }}>
                      <h1>Solana Phantom Transfer App</h1>
                      <div style={{ display: 'flex', gap: '10px' }}>
                          <WalletMultiButton />
                          <WalletDisconnectButton />
                      </div>
                      <Transfer />
                      
                      <div style={{ marginTop: '40px', fontSize: '0.8rem', opacity: 0.7 }}>
                        <p>Network: {network}</p>
                        <p>Note: Devnet requires devnet SOL.</p>
                      </div>
                  </div>
              </WalletModalProvider>
          </WalletProvider>
      </ConnectionProvider>
  );
}

export default App;
