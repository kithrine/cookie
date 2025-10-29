import express from "express";
import taskGetMany from "./taskGetMany.js";
import taskCreate from "./taskCreate.js"
import taskUpdate from "./taskUpdate.js";
import taskDelete from "./taskDelete.js";

const taskIndex = express.Router()

// Get Many tasks
taskIndex.get("{/:field}{/:value}", taskGetMany)
// Create task
taskIndex.post("/", taskCreate)
// Update task
taskIndex.put("/:id", taskUpdate)
// Delete task
taskIndex.delete("/:id", taskDelete)

export default taskIndex