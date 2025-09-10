import React, { useState, useEffect, useRef } from 'react';

const categories = ['Food', 'Transport', 'Rent', 'Salary', 'Entertainment', 'Others'];

const TransactionForm = ({ initialData = {}, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [errors, setErrors] = useState({});

  // Use a ref to track if initialData has been applied to avoid resetting on every render
  const isInitialDataSet = useRef(false);

  useEffect(() => {
    // Only set initial values once when initialData changes from empty to filled
    if (
      initialData &&
      Object.keys(initialData).length > 0 &&
      !isInitialDataSet.current
    ) {
      setTitle(initialData.title || '');
      setAmount(
        initialData.amount !== undefined ? String(initialData.amount) : ''
      );
      setDate(initialData.date ? initialData.date.slice(0, 10) : '');
      setCategory(initialData.category || categories[0]);
      isInitialDataSet.current = true;
    }
  }, [initialData]);

  // For add form where initialData is empty, reset inputs on mount once
  useEffect(() => {
    if (!isInitialDataSet.current) {
      setTitle('');
      setAmount('');
      setDate('');
      setCategory(categories[0]);
      isInitialDataSet.current = true;
    }
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (amount === '' || isNaN(Number(amount))) newErrors.amount = 'Valid amount is required';
    if (!date) newErrors.date = 'Date is required';
    if (!category) newErrors.category = 'Category is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ title, amount: Number(amount), date, category });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
      <div style={{ marginBottom: '10px' }}>
        <label>Title</label><br />
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ width: '100%' }}
        />
        {errors.title && <small style={{ color: 'red' }}>{errors.title}</small>}
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Amount (use negative for expense)</label><br />
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          style={{ width: '100%' }}
        />
        {errors.amount && <small style={{ color: 'red' }}>{errors.amount}</small>}
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Date</label><br />
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          style={{ width: '100%' }}
        />
        {errors.date && <small style={{ color: 'red' }}>{errors.date}</small>}
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Category</label><br />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ width: '100%' }}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && (
          <small style={{ color: 'red' }}>{errors.category}</small>
        )}
      </div>
      <button type="submit" style={{ padding: '8px 16px' }}>
        Submit
      </button>
    </form>
  );
};

export default TransactionForm;
