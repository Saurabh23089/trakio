const {authRouter} = require('./authenticationRoute');
const {transactionRouter} = require('../routes/transactionRoute');

function configureRoutes(app) {
    app.use('/api/v1/auth', authRouter);
    app.use('/api/v1/transactions',transactionRouter)
}

module.exports = { configureRoutes };