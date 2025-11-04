import express from "express";
import noteCreate from "./noteCreate.js"
import noteGetMany from "./noteGetMany.js";

const noteIndex = express.Router()

// Get Many notes by field and value
noteIndex.get("{/:field}{/:value}", noteGetMany)
// Create note
noteIndex.post("/", noteCreate)

export default noteIndex