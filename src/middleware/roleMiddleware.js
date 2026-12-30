// The purpose of roleMiddleware.js is to check whether a logged-in user has permission to access a particular route.

/*
    ROLE-BASED AUTHORIZATION MIDDLEWARE

    This middleware checks whether a logged-in user
    has the correct role to access a protected route.

    Available roles in Rangisha Ibyawe:
    1. finder
    2. owner
    3. police
    4. admin
*/
export const authorization = (...allowedRoles) => {
    return (req,res,next) => {
        // check if user has logged in 
          // It verifies the JWT and stores the user in req.user.
          if (!req.user){
            return res.status(401).json({
                success: false,
                message:"unauthorized. please log in first" 
            })
          }
        //   check s the user role
        // req.user.role contains the role from the verified JWT.
        // allowedRoles contains the roles permitted on this route.
        return res.status(403).json({
            success:false,
            message :" forbodden ,u dont have permission"
        });
    }
    // if user role is allowed  allow proceess continues 
    next();
};
 