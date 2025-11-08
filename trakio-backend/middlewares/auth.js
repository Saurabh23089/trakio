const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const myconstant = require('../constants/constants')
dotenv.config();

const validateAuthToken = async (req, res, next) => {
    try {

        const bearerToken = req.headers.authorization;

        if (!bearerToken) {
            return res.status(myconstant.AUTH_CODE).json({
                message: myconstant.MISSINGTOKEN
            })
        }

        const token = bearerToken.split(' ')[1];
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.TOKEN_SECRET);
            
        }
        catch (error) {
            if (error.name === 'TokenExpiredError') {
                return res.status(myconstant.AUTH_CODE).json({
                    message: myconstant.EXPIREDTOKEN
                })
            }
            return res.status(myconstant.AUTH_CODE).json({
                message: myconstant.ACCESSDENIED
            })
        }

        if (!decoded) {
            return res.status(myconstant.AUTH_CODE).json({
                message: myconstant.EXPIREDTOKEN
            })
        }

        if (!decoded.user) {
            return res.status(myconstant.AUTH_CODE).json({
                message: myconstant.INVALID_USER
            })
        }
        req.validToken = true;
        req.userid = decoded.user.id;
        next();
    }
    catch (error) {
        console.log("error", error);
        return res.status(myconstant.AUTH_CODE).json({
            message: 'Access Denied'
        })
    }
}

module.exports = {validateAuthToken}