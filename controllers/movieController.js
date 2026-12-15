const Movie = require("../models/movies")

const intro = (req, res) => {
    res.render("home")
}

const addForm = (req, res) => {
    res.render("addMovie")
}

const addMovie = async(req, res) => {
    try {
        const {title, genre, year, description, trailer, rating} = req.body
        const image = `uploads/movie/${req.file.filename}`
        await Movie.create({
            title: title,
            genre: genre, 
            year: year, 
            description: description, 
            image: image, 
            trailer: trailer,
            rating: rating
        })
        res.redirect("/movies")
    } catch (error) {
        console.log(error)
    }
}

const viewMovie = async(req, res) => {
    try {
        let data = await Movie.find()
        res.render("movies", {data})
    } catch (error) {
        console.log(error)
    }
}

const getOne = async(req, res)=>{
    try {
        const movie = await Movie.findById(req.params.id)
        res.render("view_movie", {movie})
    } catch (error) {
        res.send(error)
    }
}
module.exports = {intro, addForm, addMovie, viewMovie, getOne}