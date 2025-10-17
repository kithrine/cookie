import express from "express";
import taskGetAll from "./taskGetAll.js";
import taskCreate from "./taskCreate.js"

const taskIndex = express.Router()

// Get All tasks
taskIndex.get("{/:field}{/:value}", taskGetAll)
// Create task
taskIndex.post("/", taskCreate)

export default taskIndex