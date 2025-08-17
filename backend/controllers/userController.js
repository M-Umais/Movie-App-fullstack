import jwt from 'jsonwebtoken';
import User from '../models/user.js';
import bcrypt from 'bcryptjs';
import generateToken from '../utlis/createToken.js';
import asyncHandler from '../middlewares/asyncHandler.js';

const createUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    // Check required fields
    if (!username || !email || !password) {
        res.status(400);
        throw new Error("Please fill all the fields");
    }

    // Check if user already exists
    const isExist = await User.findOne({ email });
    if (isExist) {
        return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new User({ username, email, password: hashedPassword });

             // save user to database
    try {
        await newUser.save();

        // Generate token for each user by id
        generateToken(res, newUser._id);

        res.status(201).json({
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


 const loginUser = asyncHandler(async(req, res) => {

    const { email, password} = req.body;

        // checking user if exist altreadu
      const  existingUser = await User.findOne({email})

    if(existingUser)
    {
        const isPasswordValid = await bcrypt.compare(password, existingUser.password);

        if(isPasswordValid)
        {
            generateToken(res, existingUser._id);

             res.status(201).json({
            id: existingUser._id,
            username: existingUser.username,
            email: existingUser.email
        });
        } else 
        {
            res.status(401).json({message: "invalid password"})
        }
    } else{
         res.status(401).json({message: "User not found"})
    }

    
});

const logoutCurrentUser = asyncHandler(async(req, res) => {
    res.cookie('jwt', '' , {

        httpOnly: true,
        expires: new Date(0)
    })

    res.status(200).json({message: "logout Successfullly"})
})

const getCurrentUserProfile = asyncHandler(async(req, res) => {
    const user = await User.findById(req.user._id);
    
    if(user)
    {
           res.json
           ({
            id: user._id,
            username: user.username,
            email: user.email
           })
    }else {
        res.status(401)
        throw new Error("User not found");
        
    }
})

const updateCurrentUserProfile = asyncHandler(async(req, res) => {
    const user = await User.findById(req.user._id);

    if(user)
    {
        user.username = req.body.username || user.username;
        user.email = req.body.email || user.email;

        if(req.body.paasword)
        {
            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            user.password = hashedPassword;
        }
        
      const updatedUser = await user.save();

      res.status(201).json({
            id: updatedUser._id,
            username: updatedUser.username,
            email: updatedUser.email
        });
            

    }else{
        res.status(401)
        throw new Error("User not found");
        
    }
})


export {createUser, loginUser, logoutCurrentUser, getCurrentUserProfile, updateCurrentUserProfile} ;