import React from 'react';
import { useExpense } from '../context/ExpenseContext';

const TransactionList = () => {
  const { transactions, deleteTransaction } = useExpense();

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="transaction-list">
      <h2 className="list-title">Transaction History</h2>
      {transactions.length === 0 ? (
        <div className="no-transactions">
          <p>No transactions yet</p>
          <span className="no-transactions-icon">📝</span>
        </div>
      ) : (
        <div className="transactions">
          {transactions.map(transaction => (
            <div 
              key={transaction.id} 
              className={`transaction-item ${transaction.type}`}
            >
              <div className="transaction-info">
                <div className="transaction-main">
                  <h4 className="transaction-description">
                    {transaction.description}
                  </h4>
                  <p className="transaction-details">
                    {transaction.category} • {transaction.date}
                  </p>
                </div>
                <div className="transaction-amount">
                  <span className={`amount ${transaction.type}`}>
                    {transaction.type === 'income' ? '+' : '-'}
                    ₹{transaction.amount.toFixed(2)}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => handleDelete(transaction.id)}
                className="delete-btn"
                title="Delete transaction"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;
