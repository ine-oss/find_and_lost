//  define who u are 
// it bring json webtoken from libratry to file so it can make change on token
const jwt = require ("jsonwebtoken");
// Reads your .env file and makes your secret keys available to use via
require('dotenv').config();
// req:data from user
// res: what we send back to user from server
// next:A function that tells Express, "Everything looks good, move on to the next step/route."
const authetication =(req,res,next)=>{
    // Looks inside the incoming request's headers to find the authorization field, which is where security tokens are normally sent.
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer")){
// if the authorization header is missing or doesn't start with "Bearer", it means the user hasn't provided a valid token.
//  In this case, the middleware responds with a 401 Unauthorized status and a message indicating 
// that authentication is required.
        return res.status(401).json({
            message:"Authentication required. Please provide a token."
        });
    }
}
// its separate the beaer from the token and store it in a variable called token
const token = authHeader.split(" ")[1];
try {
    //  Uses your secret key (JWT_SECRET) to check if the user's token is authentic 
    // and hasn't expired. If valid, it unpacks the user data hidden inside the token (like their user ID or email)
    //  and saves it to decoded.
    const decoded = jwt.verify
    (token,
         process.env.JWT_SECRET);
         req.user = decoded;
        //  it means if are not provide  do the following
         next();
}

// 

    catch (error) { 
   return res.status(401).json({
        message: "Invalid or expired token."
    });
 };


module.exports = authetication;
