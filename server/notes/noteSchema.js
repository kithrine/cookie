import { Schema } from "mongoose";

const noteSchema = new Schema({
  title: String,
  text: String,
  category: String,
  status: String,
  date: { type: Date, default: Date.now },
  pinned: Boolean
})

export default noteSchema