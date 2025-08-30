import { useState } from "react";
import WalletForm from "./WalletForm";
import TransactionList from "./TransactionList";
import "./App.css";

const ETHERSCAN_API_KEY = "KTFA72FDTZMNE67I814ICZ4EK2AZ5GTM35";
const MAX_TX_COUNT = 20;

function App() {
  const [address, setAddress] = useState("");
  const [txCount, setTxCount] = useState(5);
  const [balance, setBalance] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const weiToEth = (wei) => Number(wei) / 10 ** 18;

  const fetchBalanceAndTransactions = async () => {
    if (!address) {
      setError("Please enter a wallet address.");
      return;
    }
    if (txCount < 1 || txCount > MAX_TX_COUNT) {
      setError(`Please enter transaction count between 1 and ${MAX_TX_COUNT}.`);
      return;
    }
    setError(null);
    setLoading(true);

    try {
      //API Call to Get Balance for a Particular Wallet Address
      const balanceRes = await fetch(
        `https://api.etherscan.io/v2/api?chainid=1&module=account&action=balance&address=${address}&tag=latest&apikey=${ETHERSCAN_API_KEY}`
      );
      const balanceData = await balanceRes.json();

      //API Call to Get Last N Transaction for a Particular Wallet Address
      const txRes = await fetch(
        `https://api.etherscan.io/v2/api?chainid=1&module=account&action=txlist&address=${address}&startblock=0
   &endblock=99999999&page=1&offset=${txCount}&sort=desc&apikey=${ETHERSCAN_API_KEY}`
      );
      const txData = await txRes.json();

      if (balanceData.status === "1" && txData.status === "1") {
        setBalance(weiToEth(balanceData.result));
        setTransactions(txData.result);
      } else {
        setError("Failed to fetch data. Please check the wallet address.");
        setBalance(null);
        setTransactions([]);
      }
    } catch (err) {
      setError("Error fetching data from Etherscan.");
      setBalance(null);
      setTransactions([]);
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1 className="title">Mini Wallet Explorer (Ethereum)</h1>
      <WalletForm
        address={address}
        setAddress={setAddress}
        txCount={txCount}
        setTxCount={setTxCount}
        maxTxCount={MAX_TX_COUNT}
        onSubmit={fetchBalanceAndTransactions}
        loading={loading}
        error={error}
      />

      {balance !== null && (
        <div className="results">
          <h3>Balance: {balance.toFixed(5)} ETH</h3>
          <TransactionList transactions={transactions} />
        </div>
      )}
    </div>
  );
}

export default App;
