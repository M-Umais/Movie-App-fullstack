import express from 'express';

//controllers
import { addReview , getReviews} from '../controllers/reviewController.js';

//middleware
import authenticator from '../middlewares/authMiddleware.js';



const router = express.Router();

router.post("/", authenticator, addReview);
router.get("/:tmdbid", getReviews);


export default router;