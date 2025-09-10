import React from 'react';
import { useNavigate } from 'react-router-dom';
import TransactionForm from '../components/TransactionForm';
import { createTransaction } from '../api';

const AddTransaction = () => {
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await createTransaction(data);
      navigate('/');
    } catch (e) {
      alert('Failed to add transaction');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Add Transaction</h2>
      <TransactionForm onSubmit={onSubmit} />
    </div>
  );
};

export default AddTransaction;
