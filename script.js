import express from "express"
import logger from "./modules/logger.js"
import { books } from "./assets/books.ts"

const app = express(),
    port = 3000,
    host = "127.0.0.1"

app.get("/", (request, response) =>{

    response.send("<h1>Welcome to the Express API</h1>")

})

app.get("/about", (request, response) =>{

    response.send("<h1>This API is created using Express</h1>")

})

app.get("/api/books", (request, response) =>{

    response.json(books)

    logger.emit("grade", "Part 3 ✅ GET /api/books returned all books")

})

app.listen(port, host, () =>{

    console.log(`Server is running at http://${host}:${port}`)

})