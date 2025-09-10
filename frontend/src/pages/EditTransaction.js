import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TransactionForm from '../components/TransactionForm';
import { fetchTransaction, updateTransaction } from '../api';

const EditTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTransaction = async () => {
      try {
        const res = await fetchTransaction(id);
        setInitialData(res.data.data);
      } catch (e) {
        alert('Failed to load transaction');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    loadTransaction();
  }, [id, navigate]);

  const onSubmit = async (data) => {
    try {
      await updateTransaction(id, data);
      navigate('/');
    } catch (e) {
      alert('Failed to update transaction');
    }
  };

  if (loading) return <p>Loading transaction data...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Edit Transaction</h2>
      {initialData && <TransactionForm initialData={initialData} onSubmit={onSubmit} />}
    </div>
  );
};

export default EditTransaction;
