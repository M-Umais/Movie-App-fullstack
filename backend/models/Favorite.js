import mongoose  from "mongoose";


const favouriteSchema = new mongoose.Schema({
    user: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    tmdb_id: {type: Number, required: true},
    media_type: {type: String, enum: ['movie', 'tv'], required: true},
    addedAt: { type: Date, default: Date.now },
    poster_path: {type: String, required: true},
    title: {type: String, required: true},
    overview: {type: String, required: true},
    release_date: {type: String, required: true}


    
})

export default mongoose.model('Favourite', favouriteSchema);