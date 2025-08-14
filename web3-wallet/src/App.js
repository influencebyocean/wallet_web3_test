import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';

function App() {
  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState(null);
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [txHash, setTxHash] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const createWallet = () => {
    const newWallet = ethers.Wallet.createRandom();
    setWallet(newWallet);
  };

  const refreshBalance = async () => {
    if (wallet) {
      try {
        const provider = new ethers.getDefaultProvider();
        const balance = await provider.getBalance(wallet.address);
        setBalance(ethers.formatEther(balance));
      } catch (error) {
        console.error("Error fetching balance:", error);
        setBalance('Error');
      }
    }
  };

  const sendEth = async () => {
    if (wallet && recipient && amount) {
      try {
        setIsSending(true);
        const provider = new ethers.getDefaultProvider();
        const signer = wallet.connect(provider);
        const tx = await signer.sendTransaction({
          to: recipient,
          value: ethers.parseEther(amount),
        });
        setTxHash(tx.hash);
        await tx.wait();
        refreshBalance();
        setIsSending(false);
      } catch (error) {
        console.error("Error sending ETH:", error);
        setIsSending(false);
      }
    }
  };

  useEffect(() => {
    if (wallet) {
      refreshBalance();
    }
  }, [wallet]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Web3 Wallet</h1>
        {!wallet ? (
          <button onClick={createWallet}>Create Wallet</button>
        ) : (
          <div>
            <h2>Wallet Created!</h2>
            <p><strong>Address:</strong> {wallet.address}</p>
            <p><strong>Warning:</strong> Do not share your private key with anyone!</p>
            <hr />
            <h2>Balance</h2>
            <p>{balance ? `${balance} ETH` : 'Fetching balance...'}</p>
            <button onClick={refreshBalance}>Refresh Balance</button>
            <hr />
            <h2>Send ETH</h2>
            <div>
              <input
                type="text"
                placeholder="Recipient Address"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Amount in ETH"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <button onClick={sendEth} disabled={isSending}>
              {isSending ? 'Sending...' : 'Send'}
            </button>
            {txHash && (
              <div>
                <p>Transaction Hash: {txHash}</p>
              </div>
            )}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
