import React from "react";
import "./App.css"; // Fixed: Removed 'css' variable assignment
import BudgetDashboard from "./BudgetDashboard";

const App = () => {
  return (
    <div>
      <BudgetDashboard />
    </div>
  );
};

export default App;
