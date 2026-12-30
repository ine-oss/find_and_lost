import express from 'express';
const router = express.Router();
// report lost item
router.post("/", (req, res) => {
    res.json({message: "lost item reported successfully"});
});
// get all lost items 
router.get("/" , (req, res) => {
    res.json({message: "get all lost items"});
});
// get 1 lost item by id
router.get("/:id", (req, res) => {
    res.json({message: "get lost item by id"});
});
//update lost item by id
router.put("/:id", (req,res) => {
    res.json({message: "lost item updated successfully"});
});
// delete lost item by id
router.delete("/:id", (req, res) => {
    res.json({message: "lost item deleted successfully"});
});
export default router;