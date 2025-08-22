import React from 'react';
import { BudgetSummary as BudgetSummaryType } from '../types/Budget';

interface BudgetSummaryProps {
  summary: BudgetSummaryType;
}

const BudgetSummary: React.FC<BudgetSummaryProps> = ({ summary }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount);
  };

  const getBalanceClass = () => {
    if (summary.balance > 0) return 'positive';
    if (summary.balance < 0) return 'negative';
    return 'neutral';
  };

  return (
    <div className="budget-summary">
      <h2>예산 요약</h2>
      
      <div className="summary-grid">
        <div className="summary-item income">
          <h3>총 수입</h3>
          <p className="amount">{formatCurrency(summary.totalIncome)}</p>
        </div>
        
        <div className="summary-item expense">
          <h3>총 지출</h3>
          <p className="amount">{formatCurrency(summary.totalExpense)}</p>
        </div>
        
        <div className={`summary-item balance ${getBalanceClass()}`}>
          <h3>잔액</h3>
          <p className="amount">{formatCurrency(summary.balance)}</p>
          {summary.balance < 0 && (
            <p className="warning">⚠️ 예산 초과</p>
          )}
        </div>
      </div>
      
      {summary.totalIncome > 0 && (
        <div className="percentage-info">
          <p>지출 비율: {((summary.totalExpense / summary.totalIncome) * 100).toFixed(1)}%</p>
        </div>
      )}
    </div>
  );
};

export default BudgetSummary;