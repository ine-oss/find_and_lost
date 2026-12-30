// we will imprt express because  it provides tools for creatting server
import express from "express";
// help confiure  our backend server
const app=express();
// creating  aport  help receive network traffic
const  PORT=3000;
// allowing our server to read json data
// Middleware is a function that runs during the request-response process
// express.json() allows Express to parse incoming JSON request bodies. 
//We will use this when users register, log in and report lost items.
app.use(express.json());
// creting the route for our server to respond to the request
 //app.get  :create get route
//  /:path: the path for the route
//     http status code: 200 (OK) indicates that the request was successful and the server is returning the requested data.
//            JSON  : SENDS JSON DATA
app.get("/",(req,res)=>{
    res.status(200).json({
        message: "welcome to rangisha!"
    }); // set the status code to 200 (OK)
});
// STARTING THE SERVER
// app.listen: starts the server and listens for incoming requests on the specified port.
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});