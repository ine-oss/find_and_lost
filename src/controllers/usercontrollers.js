// maanages user accounts and information
// get all user
export const getAllUsers = (req, res) => {
  res.status(200).json({
    success: true,
    message: "get all users",
  });
};
// get 1 user by id
export const getUserById = (req, res) => {
  //get user id from urls
  const userId = req.params.id;
  res.status(200).json({
    success: true,
    message: "get user by id",
  });
};
//  update users bt id
export const updateUser = (req, res) => {
  const userId = req.params.id;
  // get new information sent by the user
  const { username, email, password } = req.body;
  // Later, we will update this user's database record.

  res.status(200).json({
    success: true,
    message: "User update information received",
    userId: userId,
    newName: username,
    newEmail: email,
    newPassword: password,
  });
};
