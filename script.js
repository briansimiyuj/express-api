import express from "express"
import logger from "./modules/logger.js"

const app = express(),
    port = 3000,
    host = "127.0.0.1"


app.listen(port, host, () =>{

    console.log(`Server is running at http://${host}:${port}`)

    app.get("/", (request, response) =>{

        response.send("<h1>Welcome to the Express API</h1>")

    })

    logger.emit("grade", "PART 1 ✅ NPM and Express setup complete")

})