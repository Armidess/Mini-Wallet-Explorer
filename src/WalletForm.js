import React from "react";

const WalletForm = ({
  address,
  setAddress,
  txCount,
  setTxCount,
  maxTxCount,
  onSubmit,
  loading,
  error,
}) => {
  return (
    <>
      <input
        type="text"
        placeholder="Enter wallet address"
        value={address}
        onChange={(e) => setAddress(e.target.value.trim())}
        className="input"
        disabled={loading}
      />

      <div className="tx-count-container">
        <label htmlFor="txCount" className="label">
          Number of transactions to fetch (max {maxTxCount}):
        </label>
        <input
          id="txCount"
          type="number"
          min="1"
          max={maxTxCount}
          value={txCount}
          onChange={(e) =>
            setTxCount(Math.min(Math.max(Number(e.target.value), 1), maxTxCount))
          }
          className="input tx-count-input"
          disabled={loading}
        />
      </div>

      <button onClick={onSubmit} className="button" disabled={loading}>
        {loading ? "Loading..." : "Check Wallet"}
      </button>

      {error && <p className="error-text">{error}</p>}
    </>
  );
};

export default WalletForm;

