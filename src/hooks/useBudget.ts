import { useState, useEffect } from 'react';
import { BudgetItem, BudgetSummary } from '../types/Budget';

export const useBudget = () => {
  const [items, setItems] = useState<BudgetItem[]>([]);
  const [editingItem, setEditingItem] = useState<BudgetItem | null>(null);

  useEffect(() => {
    const savedItems = localStorage.getItem('budgetItems');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('budgetItems', JSON.stringify(items));
  }, [items]);

  const generateId = (): string => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  const addItem = (newItem: Omit<BudgetItem, 'id'>) => {
    const item: BudgetItem = {
      ...newItem,
      id: generateId()
    };
    setItems(prevItems => [...prevItems, item]);
  };

  const updateItem = (updatedItem: BudgetItem) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === updatedItem.id ? updatedItem : item
      )
    );
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    if (window.confirm('이 항목을 삭제하시겠습니까?')) {
      setItems(prevItems => prevItems.filter(item => item.id !== id));
    }
  };

  const startEdit = (item: BudgetItem) => {
    setEditingItem(item);
  };

  const cancelEdit = () => {
    setEditingItem(null);
  };

  const calculateSummary = (): BudgetSummary => {
    const totalIncome = items
      .filter(item => item.category === 'income')
      .reduce((sum, item) => sum + item.amount, 0);

    const totalExpense = items
      .filter(item => item.category === 'expense')
      .reduce((sum, item) => sum + item.amount, 0);

    const balance = totalIncome - totalExpense;

    return {
      totalIncome,
      totalExpense,
      balance
    };
  };

  return {
    items,
    editingItem,
    addItem,
    updateItem,
    deleteItem,
    startEdit,
    cancelEdit,
    calculateSummary
  };
};