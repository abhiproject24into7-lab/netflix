const express=require("express")
const router=express.Router()
const {intro, addForm, addMovie, viewMovie, getOne} = require("../controllers/movieController")
const movie = require("../middleware/movieMulter")

router.get("/", intro)

router.get("/add-movie", addForm)

router.post("/add-movie",movie.single("image"), addMovie)

router.get("/movie", viewMovie)

router.get("/get_one/:id",getOne)

module.exports = router