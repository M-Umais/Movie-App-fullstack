import express from "express";

// controllers
import { createUser, loginUser, logoutCurrentUser , getCurrentUserProfile, updateCurrentUserProfile} from '../controllers/userController.js';

// middleware
import  authenticator  from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post("/signup", createUser);
router.post("/login", loginUser);
router.post("/logout", logoutCurrentUser);
router.put("/profile", authenticator, updateCurrentUserProfile);
router.get("/profile", authenticator, getCurrentUserProfile);


export default router;
