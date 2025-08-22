import React from 'react';
import { BudgetItem } from '../types/Budget';

interface BudgetListProps {
  items: BudgetItem[];
  onEdit: (item: BudgetItem) => void;
  onDelete: (id: string) => void;
}

const BudgetList: React.FC<BudgetListProps> = ({ items, onEdit, onDelete }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount);
  };

  return (
    <div className="budget-list">
      <h3>예산 항목 목록</h3>
      
      {items.length === 0 ? (
        <p className="empty-message">등록된 예산 항목이 없습니다.</p>
      ) : (
        <div className="items-container">
          {items.map((item) => (
            <div key={item.id} className={`budget-item ${item.category}`}>
              <div className="item-info">
                <h4>{item.name}</h4>
                <p className="amount">{formatCurrency(item.amount)}</p>
                <p className="category">
                  {item.category === 'income' ? '수입' : '지출'}
                </p>
                {item.description && (
                  <p className="description">{item.description}</p>
                )}
              </div>
              
              <div className="item-actions">
                <button 
                  onClick={() => onEdit(item)}
                  className="edit-btn"
                >
                  수정
                </button>
                <button 
                  onClick={() => onDelete(item.id)}
                  className="delete-btn"
                >
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BudgetList;