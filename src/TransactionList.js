import React from "react";

const weiToEth = (wei) => Number(wei) / 10 ** 18;

const TransactionList = ({ transactions }) => {
  if (!transactions.length) {
    return <p>No transactions found.</p>;
  }

  return (
    <>
      <h3>Last {transactions.length} Transactions:</h3>
      <ul className="tx-list">
        {transactions.map((tx) => (
          <li key={tx.hash} className="tx-item">
            <div>
              <b>Hash:</b>{" "}
              <a
                href={`https://etherscan.io/tx/${tx.hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tx-link"
              >
                {tx.hash.substring(0, 20)}...
              </a>
            </div>
            <div>
              <b>Time:</b> {new Date(tx.timeStamp * 1000).toLocaleString()}
            </div>
            <div>
              <b>Value:</b> {weiToEth(tx.value).toFixed(5)} ETH
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default TransactionList;
