//  is a file that contains the logic for handling requests from users.
//	Handles what happens when an API is called
// HANDLES USER REGISTARTION AND LOGIN
// REGISTER NEW USER
export const registerUser = (req, res) => {
  //   get information sent by user
  const { username, email, password } = req.body;
  // check if all information are provided
  if (!username || !email || !password) {
    return res.status(400).json({
      sucess: false,
      message: "plz provide all information",
    });
    
  }
   // Check the name length.
    if (username.trim().length < 3) {
        return res.status(400).json({
            success: false,
            message: "Name must have at least 3 characters."
        });
    }

    // Check whether the email contains a basic email format.
    if (!email.includes("@") || !email.includes(".")) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email."
        });
    }

    // Check the password length.
    if (password.length < 6) {
        return res.status(400).json({
            success: false,
            message: "Password must have at least 6 characters."
        });
    }
  //  if they are provided
  res.status(201).json({
    sucess: true,
    message: "user registered successfully",
  });
};
//  loging in user
export const loginuser = (req, res) => {
  // get all logged information sent by user
  const { email, password } = req.body;

  // check if all information are provided
  if (!email || !password) {
    return res.status(400).json({
      sucess: false,
      message: "plz provide all information",
    });
  }

  res.status(200).json({
    sucess: true,
    message: "user logged in successfully",
  });
};

