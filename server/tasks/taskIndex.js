import express from "express";
import taskGetMany from "./taskGetMany.js";
import taskCreate from "./taskCreate.js"

const taskIndex = express.Router()

// Get Many tasks
taskIndex.get("{/:field}{/:value}", taskGetMany)
// Create task
taskIndex.post("/", taskCreate)

export default taskIndex