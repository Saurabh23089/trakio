const process = require('process');
const dotenv = require('dotenv');

dotenv.config();

class Constants {
    constructor() {

        this.BAD_REQUEST = 400,
        this.DATA_CREATE_CODE = 201
        this.COMMON_ERROR = 500;
        this.GOOD_CODE = 200;
        this.AUTH_CODE = 401;

        this.INPUTMISSING = "REQUIRED INPUTS ARE MISSING";
        this.INTERNAL_SERVER_ERROR = "INTERNAL SERVER ERROR"
        this.FOUNDDUPLICATES = "Duplicate Data found";
        this.ALREADY_EXISTS = 'User already exists'
        this.INVALIDLINK = "Invalid verification link.";
        this.NOUSERFOUND = "User Not Found";
        this.EMAILALREADVERIFIED = "Email already verified";
        this.INVALIDTOKEN = "Invalid token."
        this.LINKEXPIRE = "Verification link has expired.";
        this.EMAILVERIFIED = "Email verified successfully.";
        this.INVALID = "INVALID CREDENTIALS";
        this.MISSINGREFRESHTOKEN = 'Missing Refresh Token',
            this.REFRESHTOKENGENERATED = 'Refresh token generated',
            this.NOUSERFOUND = "User Not Found";
        this.USERPROFILEFETCHED = 'User profile fetched',
            this.MISSINGMANDATS = "MANDATORY HEADERS OR PARAMS ARE MISSING";
        this.SUCCESSCREATE = "Created Successfully";
        this.SUCCESS_DELETE = "Deleted Successfully.";
        this.FETCHINGDATASUCCESS = "Fetched Data Successfully";
        this.UPDATEDSUCCESS = "Updated Successfully";
        this.MISSINGTOKEN = "REQUIRED TOKEN IS MISSING";
        this.EXPIREDTOKEN = "TOKEN  EXPIRED";
        this.ACCESSDENIED = "INVALID SIGNATURE, ACCESS DENIED";
        this.INVALID_USER = "Invalid User";


        this.LOCAL_SERVER_URL1 = process.env.LOCAL_SERVER_URL1
        this.LOCAL_SERVER_URL2 = process.env.LOCAL_SERVER_URL2
        this.MONGODB_URL = process.env.MONGODB_URL

    }
}

module.exports = new Constants();