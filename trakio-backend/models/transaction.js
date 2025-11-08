const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    amount: {
        type:Number,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    }
    
},{
    timestamps:{
        createdAt:'created_at',
        updatedAt:'modified_at'
    }
})

module.exports = mongoose.model('Transaction',transactionSchema)