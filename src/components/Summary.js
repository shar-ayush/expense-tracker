import React from 'react';
import { useExpense } from '../context/ExpenseContext';

const Summary = () => {
  const { getBalance, getIncome, getExpenses } = useExpense();

  const balance = getBalance();
  const income = getIncome();
  const expenses = getExpenses();

  return (
    <div className="summary">
      <h2 className="summary-title">Financial Summary</h2>
      <div className="summary-cards">
        <div className="summary-card balance">
          <div className="card-icon">💳</div>
          <div className="card-content">
            <h3>Current Balance</h3>
            <p className={`amount ${balance >= 0 ? 'positive' : 'negative'}`}>
              ₹{balance.toFixed(2)}
            </p>
          </div>
        </div>
        
        <div className="summary-card income">
          <div className="card-icon">📈</div>
          <div className="card-content">
            <h3>Total Income</h3>
            <p className="amount positive">₹{income.toFixed(2)}</p>
          </div>
        </div>
        
        <div className="summary-card expenses">
          <div className="card-icon">📉</div>
          <div className="card-content">
            <h3>Total Expenses</h3>
            <p className="amount negative">₹{expenses.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
