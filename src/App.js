import React from 'react';
import { ExpenseProvider } from './context/ExpenseContext';
import Header from './components/Header';
import Summary from './components/Summary';
import Chart from './components/Chart';
import AddTransactionForm from './components/AddTransactionForm';
import TransactionList from './components/TransactionList';
import './App.css';

function App() {
  return (
    <ExpenseProvider>
      <div className="App">
        <Header />
        <div className="main-content">
          <div className="top-section">
            <Summary />
            <Chart />
          </div>
          <div className="bottom-section">
            <AddTransactionForm />
            <TransactionList />
          </div>
        </div>
      </div>
    </ExpenseProvider>
  );
}

export default App;
