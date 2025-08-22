import React, { useState } from 'react';
import './App.css';
import { useBudget } from './hooks/useBudget';

function App() {
  const {
    items,
    editingItem,
    addItem,
    updateItem,
    deleteItem,
    startEdit,
    cancelEdit,
    calculateSummary
  } = useBudget();

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<'income' | 'expense'>('expense');

  const summary = calculateSummary();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && amount) {
      if (editingItem) {
        updateItem({
          ...editingItem,
          name,
          amount: Number(amount),
          category
        });
      } else {
        addItem({
          name,
          amount: Number(amount),
          category
        });
      }
      setName('');
      setAmount('');
      setCategory('expense');
    }
  };

  const handleEdit = (item: any) => {
    startEdit(item);
    setName(item.name);
    setAmount(item.amount.toString());
    setCategory(item.category);
  };

  const handleCancel = () => {
    cancelEdit();
    setName('');
    setAmount('');
    setCategory('expense');
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('ko-KR').format(num);
  };

  return (
    <div className="App">
      <h1>예산 계산기</h1>
      
      <div className="container">
        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <div className="form-group">
              <label>지출 항목</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="항목명 입력"
                required
              />
            </div>
            
            <div className="form-group">
              <label>비용</label>
              <div className="amount-input">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                  required
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as 'income' | 'expense')}
                >
                  <option value="expense">지출</option>
                  <option value="income">수입</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="add-btn">
              {editingItem ? '수정' : '제출'}
            </button>
            {editingItem && (
              <button type="button" onClick={handleCancel} className="cancel-btn">
                목록 지우기
              </button>
            )}
          </div>
        </form>
        
        <div className="items-list">
          {items.map((item) => (
            <div key={item.id} className="item">
              <span className="item-name">{item.name}</span>
              <span className="item-amount">{formatCurrency(item.amount)}</span>
              <div className="item-actions">
                <button onClick={() => handleEdit(item)} className="edit-btn">✏️</button>
                <button onClick={() => deleteItem(item.id)} className="delete-btn">🗑️</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="total">
          총지출: {formatCurrency(summary.totalExpense)}원
        </div>
      </div>
    </div>
  );
}

export default App;
