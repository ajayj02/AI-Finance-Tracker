import React from "react";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import InsightsPanel from "./components/InsightsPanel";

function App() {
  return (
    <div className="app">
      <h1>Personal Finance Tracker</h1>
      <TransactionForm />
      <TransactionList />
      <InsightsPanel />
    </div>
  );
}

export default App;
