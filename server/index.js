import "dotenv/config"
import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import taskIndex from "./tasks/taskIndex.js"
import noteIndex from "./notes/noteIndex.js"

console.log(process.env.MONGODB_URL)

const app = express()
app.use(express.json())
app.use(cors())
const port = process.env.EXPRESS_PORT

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// app.all("*", (req, res) => {
//   res.status(404).json({
//     success: false,
//     data: "404"
//   })
// })

app.use("/tasks", taskIndex)
app.use("/notes", noteIndex)

try {
  const mongoURL = process.env.MONGODB_URL || ""
  await mongoose.connect(mongoURL)
  console.log(`Cookie connected to database ${mongoURL}`)

  app.listen(port, () => {
    console.log(`Cookie app listening on port ${port}`)
  })
}
catch(err) {
  console.log(err)
}