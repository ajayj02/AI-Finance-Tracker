import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectTransactions, removeTransaction } from "../slices/transactionSlice";

function TransactionList() {
  const transactions = useSelector(selectTransactions);
  const dispatch = useDispatch();

  if (transactions.length === 0) {
    return (
      <div className="transaction-list">
        <h2>Transactions</h2>
        <p className="empty-state">No transactions yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      <h2>Transactions ({transactions.length})</h2>
      {transactions.map((t) => (
        <div key={t.id} className="transaction-item">
          <div className="transaction-info">
            <div className="description">{t.description}</div>
            <div className="category">{t.category}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span className={`transaction-amount ${t.type}`}>
              {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
            </span>
            <button
              className="delete-btn"
              onClick={() => dispatch(removeTransaction(t.id))}
              title="Delete"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;
