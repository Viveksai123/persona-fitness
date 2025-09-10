const express = require('express');
const router = express.Router();
const {
  getTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} = require('../controllers/transactionController');

// Route to get all transactions and create a new transaction
router.route('/')
  .get(getTransactions)       // GET /api/transactions - list all transactions
  .post(createTransaction);   // POST /api/transactions - add a new transaction

// Routes to get, update, delete a transaction by ID
router.route('/:id')
  .get(getTransaction)        // GET /api/transactions/:id - get single transaction
  .put(updateTransaction)     // PUT /api/transactions/:id - update a transaction
  .delete(deleteTransaction); // DELETE /api/transactions/:id - delete a transaction

module.exports = router;
