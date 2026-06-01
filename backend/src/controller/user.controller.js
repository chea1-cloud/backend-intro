// handle the resquest
import {User} from '../models/user.models.js';

//register user
const registerUser = async (req, res) => {
  try{
    const {username, password, email} = req.body;

    //basic validation
    if(!username || ! password || !email){
      return res.status(400).json({message: "ALl fields are required"})
    }
    //check if user already exists
    const existingUser = await User.findOne({email: email.toLowerCase()});
    if(existingUser){
      return res.status(400).json({message: "User with this email already exists"})
    }
    //create user
    const user = await User.create({
      username,
      password,
      email: email.toLowerCase(),
      loggedIn: false,
    })
    res.status(201).json({
      message: "User registered",
      user: {id:user._id, email: user.email, username: user.username}
    })
  }catch(error){
    res.status(500).json({message: "Internal server error", error: error.message})
  }
}
//login user
const loginUser = async (req, res) => {
  try{
    const {email, password} = req.body;
    const user = await User.findOne({
      email: email.toLowerCase()
    });
    if(!user) return res.status(400).json({message: "User not found"});

    //compare password
    const isMatch = await user.comparePassword(password);
    if(!isMatch) return res.status(400).json({
      message: "Invalid credentials"
    })
    res.status(200).json({
      message: "Login succesful",
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
      }
    });
  }catch(error){
    res.status(500).json({
      message: "Internal server error"
    })

  }
}
const logoutUser = async (req, res)=> {
  try{
      const {email}= req.body;
      const user = await User.findOne({
        email
      });
      if (!user) return res.status(400).json({
        message: "user not found"
      });
      res.status(200).json({
        message: "Logout successful"
      });

  } catch(error){
    res.status(500).json({
      message: "Internal Server Error", error
    })
  }
}


export {
  registerUser,
  loginUser,
  logoutUser
}