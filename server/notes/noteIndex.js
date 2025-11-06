import express from "express";
import noteGetMany from "./noteGetMany.js";
import noteCreate from "./noteCreate.js"
import noteUpdate from "./noteUpdate.js";

const noteIndex = express.Router()

// Get Many notes by field and value
noteIndex.get("{/:field}{/:value}", noteGetMany)
// Create note
noteIndex.post("/", noteCreate)
// Update note
noteIndex.put("/:id", noteUpdate)

export default noteIndex