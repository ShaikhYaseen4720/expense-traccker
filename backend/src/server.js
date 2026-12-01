import { app } from "./app.js"
import { env } from "./shared/config/env.js"

const server = app.listen(env.server.port, () => {
    console.log(`server started at https://localhost:${env.server.port}`)
})

server.on("error", (err) => {
    console.log("Server error :", err.message)
})