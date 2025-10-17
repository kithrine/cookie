import { Schema } from "mongoose";

const noteSchema = new Schema({
  title: String,
  text: String,
  status: String,
  category: String,
  date: { type: Date, default: Date.now },
  pinned: Boolean
})

export default noteSchema