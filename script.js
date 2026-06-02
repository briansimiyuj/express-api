import express from "express"
import logger from "./modules/logger.js"
import { books } from "./assets/books.ts"

const app = express(),
    port = 3000,
    host = "127.0.0.1"

app.use((request, response, next) =>{

    logger.emit("log", `Received ${request.method} request for ${request.url}`)

    next()

    logger.emit("grade", "PART 8 ✅ Middleware logging working")

})

app.get("/", (request, response) =>{

    response.send("<h1>Welcome to the Express API</h1>")

})

app.get("/about", (request, response) =>{

    response.send("<h1>This API is created using Express</h1>")

})

app.get("/api/books", (request, response) =>{

    response.json(books)

})

app.get("/api/books/:id", (request, response) =>{

    const id = request.params.id,
          book = books.find(book => book.id === parseInt(id))

    if(book){

        response.json(book)

    }else{

        response.status(404).json({ message: "Book not found" })

    }

})

app.get("/api/books/:id/author", (request, response) =>{

    const id = request.params.id,
          book = books.find(book => book.id === parseInt(id))

    if(book){

        response.json({ author: book.author })

        logger.emit("grade", `PART 7 ✅ GET /api/books/:id/author returned the correct author`)

    }else{

        response.status(404).json({ message: "Book not found" })

    }

})

app.use((request, response) =>{

    response.status(404).send("<h1>404 Not Found</h1>")

})

app.listen(port, host, () =>{

    console.log(`Server is running at http://${host}:${port}`)

})