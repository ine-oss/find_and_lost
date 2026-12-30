// handles user information  and account managment 
const router = express.Router();
// get all users
router.get("/", (req, res) => {
    res.send("Get all users");
});
// gr 1 user
router.get("/:id ",(res, req) => {
    res.send("Get user by id");
});
// update user
router.put("/:id", (req, res) => {
    res.send("Update user by id");
});
// delete user
router.delete("/:id",(req, res) => {
    res.send("Delete user by id");
});
export default router;