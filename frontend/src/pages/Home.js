import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TransactionList from '../components/TransactionList';
import { fetchTransactions, deleteTransaction } from '../api';

const Home = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const res = await fetchTransactions();
      setTransactions(res.data.data);
    } catch (e) {
      setError('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;
    try {
      await deleteTransaction(id);
      setTransactions(prev => prev.filter(t => t._id !== id));
    } catch (e) {
      alert('Failed to delete transaction');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Personal Finance Tracker</h1>
      <Link to="/add" style={{ marginBottom: '20px', display: 'inline-block' }}>
        Add New Transaction
      </Link>
      {loading ? (
        <p>Loading transactions...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <TransactionList transactions={transactions} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default Home;
