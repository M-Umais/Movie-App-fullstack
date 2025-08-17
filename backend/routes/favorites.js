import express from "express";
import { addFavourite, getFavourite, removeFavourite } from "../controllers/favoritesController.js";


import authenticator from '../middlewares/authMiddleware.js'

const router = express.Router();

router.post("/", authenticator, addFavourite);
router.get("/", authenticator, getFavourite);
 router.delete("/:id", authenticator, removeFavourite)

export default router;