import React, { useState } from 'react';
import { BudgetItem } from '../types/Budget';

interface BudgetFormProps {
  onAdd: (item: Omit<BudgetItem, 'id'>) => void;
  editItem?: BudgetItem;
  onUpdate?: (item: BudgetItem) => void;
  onCancel?: () => void;
}

const BudgetForm: React.FC<BudgetFormProps> = ({
  onAdd,
  editItem,
  onUpdate,
  onCancel
}) => {
  const [name, setName] = useState(editItem?.name || '');
  const [amount, setAmount] = useState(editItem?.amount || 0);
  const [category, setCategory] = useState<'income' | 'expense'>(editItem?.category || 'expense');
  const [description, setDescription] = useState(editItem?.description || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editItem && onUpdate) {
      onUpdate({
        ...editItem,
        name,
        amount,
        category,
        description
      });
    } else {
      onAdd({
        name,
        amount,
        category,
        description
      });
    }

    if (!editItem) {
      setName('');
      setAmount(0);
      setCategory('expense');
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="budget-form">
      <h3>{editItem ? '예산 항목 수정' : '새 예산 항목 추가'}</h3>
      
      <div className="form-group">
        <label htmlFor="name">항목명:</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="예: 월급, 식비, 교통비"
        />
      </div>

      <div className="form-group">
        <label htmlFor="amount">금액:</label>
        <input
          type="number"
          id="amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          required
          min="0"
          step="1000"
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">분류:</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as 'income' | 'expense')}
        >
          <option value="income">수입</option>
          <option value="expense">지출</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description">설명 (선택사항):</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="추가 설명이나 메모"
        />
      </div>

      <div className="form-buttons">
        <button type="submit">
          {editItem ? '수정' : '추가'}
        </button>
        {editItem && onCancel && (
          <button type="button" onClick={onCancel}>
            취소
          </button>
        )}
      </div>
    </form>
  );
};

export default BudgetForm;