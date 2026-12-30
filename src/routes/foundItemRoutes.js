// Handles items reported as found by finders
import express from 'express';
const router = express.Router();
// report found item
router.post("/", (req, res) => { 
    res.json({message : "found item reported successfully"});
     });
    //  get all found item 
    router.get("/", (req, res) => { 
    res.json({message : "get all found items"});
     });
    // get 1 found item by id
    router.get("/:id", (req, res) => { 
    res.json({message : "get 1 item by id"});
     });
    //  UPDATE found item by id
    router.put("/:id", (req, res) => { 
    res.json({message : "found item updated successfully"});
     });
    //  DELETE found item by id
    router.delete("/:id", (req, res) => { 
    res.json({message : "found item deleted successfully"});
     });
export default router;  