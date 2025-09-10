import React from 'react';
import { Link } from 'react-router-dom';

const TransactionList = ({ transactions, onDelete }) => {
  return (
    <div className='harsh'>
      {transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t._id} style={{ borderBottom: '1px solid #ccc' }}>
                <td>{t.title}</td>
                <td style={{ color: t.amount < 0 ? 'red' : 'green' }}>
                  {t.amount < 0 ? '-' : '+'}${Math.abs(t.amount).toFixed(2)}
                </td>
                <td>{new Date(t.date).toLocaleDateString()}</td>
                <td>{t.category}</td>
                <td>
                  <Link to={`/${t._id}/edit`} style={{ marginRight: '10px' }}>
                    Edit
                  </Link>
                 
<button onClick={() => onDelete(t._id)} >
  Delete
</button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TransactionList;
