import jwt from 'jsonwebtoken';
import user from '../models/user.js';
import asyncHandler from './asyncHandler.js';

const authenticator = asyncHandler (async(req, res, next) => {
  let token;

  token = req.cookies.jwt;

  if(token) {
    try {
       const decoded = jwt.verify(token, process.env.JWT_SECRET)
       req.user = await user.findById(decoded.userId).select('-password')
       next();
      
    } catch (error) {
         res.status(500)
         throw new Error("no authorize");
         
    }

  }
    else {
      res.status(401)
      throw new Error("no token found");
      
    }
})

export  default authenticator;