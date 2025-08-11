import React, { createContext, useContext, useReducer, useEffect } from 'react';
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);
};
const ExpenseContext = createContext();

const initialState = {
  transactions: [],
  categories: ['Food', 'Travel', 'Bills', 'Entertainment', 'Shopping', 'Healthcare', 'Other']
};

const expenseReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions]
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(transaction => 
          transaction.id !== action.payload
        )
      };
    case 'LOAD_TRANSACTIONS':
      return {
        ...state,
        transactions: action.payload
      };
    default:
      return state;
  }
};

export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  // Load transactions from localStorage on component mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('expenses');
    if (savedTransactions) {
      dispatch({
        type: 'LOAD_TRANSACTIONS',
        payload: JSON.parse(savedTransactions)
      });
    }
  }, []);

  // Save transactions to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(state.transactions));
  }, [state.transactions]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Date.now(),
      ...transaction,
      date: new Date().toLocaleDateString()
    };
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: newTransaction
    });
  };

  const deleteTransaction = (id) => {
    dispatch({
      type: 'DELETE_TRANSACTION',
      payload: id
    });
  };

  const getBalance = () => {
    return state.transactions.reduce((total, transaction) => {
      return transaction.type === 'income' 
        ? total + transaction.amount 
        : total - transaction.amount;
    }, 0);
  };

  const getIncome = () => {
    return state.transactions
      .filter(transaction => transaction.type === 'income')
      .reduce((total, transaction) => total + transaction.amount, 0);
  };

  const getExpenses = () => {
    return state.transactions
      .filter(transaction => transaction.type === 'expense')
      .reduce((total, transaction) => total + transaction.amount, 0);
  };

  const getExpensesByCategory = () => {
    const expenseTransactions = state.transactions.filter(t => t.type === 'expense');
    const categoryTotals = {};
    
    expenseTransactions.forEach(transaction => {
      categoryTotals[transaction.category] = 
        (categoryTotals[transaction.category] || 0) + transaction.amount;
    });
    
    return categoryTotals;
  };

  const value = {
    transactions: state.transactions,
    categories: state.categories,
    addTransaction,
    deleteTransaction,
    getBalance,
    getIncome,
    getExpenses,
    getExpensesByCategory
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};
