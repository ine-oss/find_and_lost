// verfies what u wannna see 
import jwt from'jsonwebtoken';
// check if user is autheticated or not
  export const authenticateUser = (req, res, next) => {
// read authorization header from the request
// the client shoul send the  authorization bearer token and be header
const authHeader = req.headers.authorization;
// check if authorization header exist
// if it doesnt user has to reloggin agin
if (!authHeader) {
    return res.status(401).json({
        success: false,
        message: 'Access denied. Please log in again.'
    });
      
    }
    // select bearer form actual token 
    const tokenParts= authHeader.split(' ');
    // checks if  the token  follows correct format
    if(
        tokenParts.length !==2 ||
        tokenParts[0] !== 'Bearer'
    ){
        // if its not greate format
    return res.status(401).json({
        sucess: false,
        message:'invalid authorization format'

    });
    }
    // get actual token from the authorization header
    const token = tokenParts[1];
    try { 
 // verify the token using the secret key
    //  jwt.verify check if token is valid
    //   check if its true 
    const decoded = jwt.verify(
        token, 
        process.env.JWT_SECRET);
        // check decode information in req.user
        req.user = decoded;
        // allow reques to continue
        next();
         } catch (error){
            return res.status(401).json({
                success: false,
                message: 'Invalid or expired token.'
            }); 
         }

    }
       
    






  
