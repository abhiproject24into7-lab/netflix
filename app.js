const express = require("express")
const app = express()

require("dotenv").config()
const mongoose = require("mongoose")

app.set("view engine", "hbs")
app.use(express.urlencoded({ extended: true }))
app.use("/uploads", express.static("uploads"))
app.use(express.static("public"))
app.use((req, res, next) => {
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
});
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Database Connected")
})
.catch((err)=>{
    console.log(err)
})

app.use("/movies", require("./routes/movies"))

app.listen(3000, () => {
    console.log("Server is running on port http://localhost:3000/movies")
})