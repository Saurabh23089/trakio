const Transaction = require('../models/transaction');
const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');
const { createTransactionDao, getTransactionById, updateTransactionById,deleteTransactionById } = require('../dao/transactionDao');
const { getAllTransactions } = require('../dao/transactionDao');
const myconstant = require('../constants/constants')
dotenv.config();


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const parseTransaction = async (req, res) => {
    try {
        const { input } = req.body;

        // Validate input
        if (!input) {
            return res.status(myconstant.BAD_REQUEST).json({
                success: false,
                message: myconstant.MISSINGMANDATS
            });
        }

        // JSON-specific prompt for structured output
        const prompt = `
You are an AI assistant for a personal finance tracker app. 
Your job is to extract structured transaction details from user messages.

Rules:
1. Return ONLY valid JSON with the following format:
{
  "amount": number,
  "category": "string",
  "description": "string"
}

2. "amount" is the numeric value of the transaction. If unknown, use 0.

3. "category" MUST be chosen from the following list only:
   [
     "Food & Dining",
     "Transport",
     "Shopping",
     "Electronics",
     "Bills",
     "Entertainment",
     "Healthcare",
     "Travel",
     "Salary",
     "Education",
     "Rent",
     "Investments",
     "Savings",
     "Other"
   ]
   If the input does not clearly match any, return "Other".

4. "description" is a short human-readable description of the transaction. 
   If unknown, use the original input text.

5. Do not include any extra text, explanations, or code fences.

User input:
"${input}"
`;

        // Send request to Gemini
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        console.log("resposne", response);


        // Extract text from parts array
        const parts = response.candidates[0].content.parts;
        let aiText = parts.map(p => p.text).join('');

        // Clean Markdown code fences ```json ... ```
        aiText = aiText.replace(/```json\s*/, '').replace(/```/, '').trim();

        // Parse JSON safely with fallback
        let parsedData;
        try {
            parsedData = JSON.parse(aiText);
            console.log("parsed Data", parsedData);

        } catch (error) {
            parsedData = {
                amount: 0,
                category: "Unknown",
                description: input
            };
        }

        // Return parsed transaction
        return res.status(myconstant.GOOD_CODE).json({
            success: true,
            data: parsedData
        });

    } catch (error) {
        console.error("Error while parsing transaction:", error);
        return res.status(myconstant.COMMON_ERROR).json({
            success: false,
            message: myconstant.INTERNAL_SERVER_ERROR
        });
    }
}

const createTransaction = async (req, res) => {
    try {
        const { amount, category, description } = req.body;
        const userid = req.userid;

        if (!amount || !category || !description) {
            return res.status(myconstant.BAD_REQUEST).json({
                success: false,
                message: myconstant.MISSINGMANDATS
            })
        }

        const transactionPayload = {
            userId: userid,
            amount: amount,
            category: category,
            description: description
        }

        const createdTransaction = await createTransactionDao(transactionPayload);
        console.log("created transaction", createdTransaction);

        return res.status(myconstant.DATA_CREATE_CODE).json({
            success: true,
            message: myconstant.SUCCESSCREATE,
            data: createdTransaction
        })

    }
    catch (error) {
        console.log("Error while creating transaction", error);
        return res.status(myconstant.COMMON_ERROR).json({
            success: false,
            message: myconstant.INTERNAL_SERVER_ERROR
        })

    }
}

const getTransactions = async (req, res) => {

    try {

        const category = req.query.category;
        const userid = req.userid;

        const transaction = await getAllTransactions(category, userid);

        return res.status(myconstant.GOOD_CODE).json({
            success: true,
            message: myconstant.FETCHINGDATASUCCESS,
            data: transaction
        })


    }
    catch (error) {
        console.log("error while fetching transactions", error);
        return res.status(myconstant.COMMON_ERROR).json({
            success: false,
            message: myconstant.INTERNAL_SERVER_ERROR
        })

    }
}

const editTransaction = async (req, res) => {
    try {

        const { transactionId } = req.params;
        const { amount, category, description } = req.body;
        const userId = req.userid;

        console.log("transactionId", transactionId);

        if (!transactionId) {
            return res.status(myconstant.BAD_REQUEST).json({
                success: false,
                message: myconstant.MISSINGMANDATS
            })
        }

        if (!amount && !category && !description) {
            return res.status(myconstant.BAD_REQUEST).json({
                success: false,
                message: myconstant.MISSINGMANDATS
            })
        }

        const transactionPayload = {
            userId: userId,
            ...(amount && { amount }),
            ...(category && { category }),
            ...(description && { description })
        }

        const updatedTransaction = await updateTransactionById(transactionId,userId, transactionPayload);
        console.log("updated transaction", updatedTransaction);

        return res.status(myconstant.GOOD_CODE).json({
            success: true,
            message: myconstant.SUCCESSCREATE,
            data: updatedTransaction
        })

    }
    catch (error) {
        console.log("error while editing transaction", error);
        return res.status(myconstant.COMMON_ERROR).json({
            success: false,
            message: myconstant.INTERNAL_SERVER_ERROR
        })

    }
}

const deleteTransaction = async (req, res) => {
    try {

        const { transactionId } = req.params;
        const userId = req.userid;

        if (!transactionId) {
            return res.status(myconstant.BAD_REQUEST).json({
                success: false,
                message: myconstant.MISSINGMANDATS
            })
        }

        const deletedTransaction = await deleteTransactionById(transactionId,userId);
        console.log("deleted transaction", deletedTransaction);

        return res.status(myconstant.GOOD_CODE).json({
            success:true,
            message: myconstant.SUCCESS_DELETE,
            data:deletedTransaction
        })


    }
    catch(error) {
        console.log('error while deleting a transaction',error);
        return res.status(myconstant.COMMON_ERROR).json({
            success:false,
            message:myconstant.INTERNAL_SERVER_ERROR
        })
        
    }
}



module.exports = { parseTransaction, createTransaction, getTransactions, editTransaction,deleteTransaction };
