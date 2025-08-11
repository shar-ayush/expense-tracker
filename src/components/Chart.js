import React from 'react';
import { useExpense } from '../context/ExpenseContext';

const Chart = () => {
  const { getExpensesByCategory } = useExpense();
  const expensesByCategory = getExpensesByCategory();
  
  const totalExpenses = Object.values(expensesByCategory).reduce((sum, amount) => sum + amount, 0);
  
  const chartData = Object.entries(expensesByCategory).map(([category, amount]) => ({
    category,
    amount,
    percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
  }));

  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
    '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'
  ];

  return (
    <div className="chart">
      <h2 className="chart-title">Expenses by Category</h2>
      {chartData.length === 0 ? (
        <div className="no-data">
          <p>No expense data available</p>
          <span className="no-data-icon">📊</span>
        </div>
      ) : (
        <div className="chart-container">
          {/* Bar Chart */}
          <div className="bar-chart">
            {chartData.map((item, index) => (
              <div key={item.category} className="bar-item">
                <div className="bar-label">{item.category}</div>
                <div className="bar-container">
                  <div 
                    className="bar"
                    style={{
                      height: `${Math.max(item.percentage, 5)}%`,
                      backgroundColor: colors[index % colors.length]
                    }}
                  ></div>
                </div>
                <div className="bar-value">₹{item.amount.toFixed(0)}</div>
              </div>
            ))}
          </div>
          
          {/* Legend */}
          <div className="chart-legend">
            {chartData.map((item, index) => (
              <div key={item.category} className="legend-item">
                <div 
                  className="legend-color"
                  style={{ backgroundColor: colors[index % colors.length] }}
                ></div>
                <span>{item.category}: {item.percentage.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Chart;
