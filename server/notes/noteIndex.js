import express from "express";
import noteGetMany from "./noteGetMany.js";
import noteCreate from "./noteCreate.js"
import noteUpdate from "./noteUpdate.js";
import noteDelete from "./noteDelete.js";

const noteIndex = express.Router()

// Get Many notes by field and value
noteIndex.get("{/:field}{/:value}", noteGetMany)
// Create note
noteIndex.post("/", noteCreate)
// Update note
noteIndex.put("/:id", noteUpdate)
// Delete note
noteIndex.delete("/:id", noteDelete)

export default noteIndex