const Transaction = require('../models/transaction');

const createTransactionDao = async (transactionPayload) => {
    try {
        console.log("payload", transactionPayload);

        const transaction = new Transaction(transactionPayload);
        const savedTransaction = await transaction.save();
        return savedTransaction;
    }
    catch (error) {
        console.log("error while creating a transaction", error);
        throw new Error(error)
    }
}

const getAllTransactions = async (category, userid) => {

    try {
        console.log('userid', userid);

        const query = { userId: userid };
        if (category) {
            query.category = category;
        }

        const transactions = await Transaction.find(query);
        console.log("transations in dao", transactions);
        return transactions;

    }

    catch (error) {
        console.log('Error while fetching transactions', error);
        throw new Error(error);
    }

}

const getTransactionById = async (transactionId) => {
    try {
        const transaction = await Transaction.findOne({ _id: transactionId });
        return transaction;
    }
    catch (error) {
        console.log("error while fetching transaction", error);
        throw new Error(error);

    }
}

const updateTransactionById = async (transactionId, userId, transactionPayload) => {
    try {
        console.log("id", transactionPayload, transactionId, userId);

        const updatedTransaction = await Transaction.findOneAndUpdate(
            { _id: transactionId, userId: userId },
            { $set: transactionPayload },
            { new: true }
        )

        console.log("updating transaction in db", updatedTransaction);
        return updatedTransaction;

    }
    catch (error) {
        console.log("error while updating trnsaction", error);
        throw new Error(error);

    }
}

const deleteTransactionById = async (transactionId, userId) => {
    try {

        const deletedTransaction = await Transaction.findOneAndDelete({ _id: transactionId, userId });
        console.log('deleted', deletedTransaction);
        return deletedTransaction;
    }
    catch (error) {
        console.log("error while deleting transaction", error);
        throw new Error(error);
    }
}



module.exports = {
    createTransactionDao,
    getAllTransactions,
    getTransactionById,
    updateTransactionById,
    deleteTransactionById
}