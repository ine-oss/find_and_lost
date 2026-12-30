// A routes folder stores the URLs (endpoints) that users use to communicate with our backend
// this handles the login and registering process for users
import express from  "express";
// allow us to organize related api routes(unctions that are executed on a server when a route is matched) in separate files instead of adding all of them in the  server.js
const router = express.Router();
// registering the user 
router.post("/register", (req, res) => {
    res.send("Register user");
});
// logging in the user
router.post("/login", (req, res) => {
    res.send("Login user");
});
// we export to make sth visible to other files 
export default router;