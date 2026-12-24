import { configDotenv } from "dotenv";
import connectDB from "./db/index.js";
configDotenv({
    path:'./.env'
})

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`server running at ${process.env.PORT || 8000}`)
    })
})
.catch((err) => {
    console.log(`ERROR : ${err}`)
})