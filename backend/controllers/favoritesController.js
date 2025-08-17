import Favorite from "../models/Favorite.js";
import asyncHandler from "../middlewares/asyncHandler.js";

// Add to favorites
export const addFavourite = asyncHandler(async (req, res) => {
  try {
    const { tmdb_id, media_type, poster_path, title, overview, release_date } = req.body;
    const userId = req.user._id;

    const exists = await Favorite.findOne({ user: userId, tmdb_id, media_type  });
    if (exists) return res.status(400).json({ message: "Already in favorites" });

    const favorite = await Favorite.create({ user: userId, tmdb_id, media_type, poster_path, title, overview, release_date});
    res.status(201).json(favorite);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }

});
   //get
export const getFavourite = asyncHandler(async(req, res) =>{
    try {
         const favourites = await Favorite.find({user: req.user._id});
         res.json(favourites)
    } catch (error) {
        res.status(500).json({ message: "not found" });

        
        
    }
})

// remove
export const removeFavourite = asyncHandler(async(req, res) => {
    try {
        const favourite = await Favorite.findOneAndDelete({user: req.user._id, _id: req.params.id});

        if(!favourite) response.status(404).json({message: "Not found"});
        res.json("removed from favourite")


    } catch (error) {
           res.status(500).json({ message: "Removed from favourites" });

          
           
    }
});