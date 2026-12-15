const mongoose = require("mongoose")
const movieSchema = new mongoose.Schema({
    title: String,
    genre: String,
    year: Number,
    description: String,
    image: String,
    trailer: String,
    rating: Number
})

const Movie = mongoose.model("Movie", movieSchema)
module.exports = Movie