import express from "express"
import logger from "./modules/logger.js"

const app = express(),
    port = 3000,
    host = "127.0.0.1"

app.get("/", (request, response) =>{

    response.send("<h1>Welcome to the Express API</h1>")

    logger.emit("grade", "Part 2 ✅ GET / route working")

})

app.get("/about", (request, response) =>{

    response.send("<h1>This API is created using Express</h1>")

    logger.emit("grade", "Part 2 ✅ GET /about route working")

})

app.listen(port, host, () =>{

    console.log(`Server is running at http://${host}:${port}`)

})