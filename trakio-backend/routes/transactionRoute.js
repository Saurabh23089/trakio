const express = require('express');
const transactionRouter = express.Router();
const { parseTransaction,getTransactions } = require('../services/transactionService');
const { validateAuthToken } = require('../middlewares/auth');
const {createTransaction,editTransaction,deleteTransaction} = require('../services/transactionService');


transactionRouter.post('/parse', parseTransaction)

transactionRouter.post('/',validateAuthToken,createTransaction)

transactionRouter.get('/',validateAuthToken,getTransactions)

transactionRouter.put('/:transactionId',validateAuthToken,editTransaction)

transactionRouter.delete('/:transactionId',validateAuthToken,deleteTransaction)

module.exports = { transactionRouter }

