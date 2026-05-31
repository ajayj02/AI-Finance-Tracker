import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchInsights } from "../slices/aiSlice";
import { selectTransactions } from "../slices/transactionSlice";

function InsightsPanel() {
  const dispatch = useDispatch();
  const transactions = useSelector(selectTransactions);
  const { insights, loading, error } = useSelector((state) => state.ai);

  const handleGetInsights = () => {
    if (transactions.length === 0) return;
    dispatch(fetchInsights());
  };

  return (
    <div className="insights-panel">
      <h2>AI Spending Insights</h2>

      <button
        className="get-insights-btn"
        onClick={handleGetInsights}
        disabled={loading || transactions.length === 0}
      >
        {loading ? "Analyzing..." : "Get AI Insights"}
      </button>

      {transactions.length === 0 && (
        <p style={{ color: "#aaa" }}>
          Add some transactions to get AI-powered spending insights.
        </p>
      )}

      {error && <div className="insights-error">{error}</div>}

      {insights && (
        <>
          <div className="insights-meta">
            <div className="meta-card">
              <div className="label">Total Spent</div>
              <div className="value">${insights.totalSpent?.toFixed(2)}</div>
            </div>
            <div className="meta-card">
              <div className="label">Top Category</div>
              <div className="value">{insights.topCategory}</div>
            </div>
          </div>

          <div className="insights-summary">{insights.summary}</div>

          {insights.tips && insights.tips.length > 0 && (
            <ul className="insights-tips">
              {insights.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

export default InsightsPanel;
