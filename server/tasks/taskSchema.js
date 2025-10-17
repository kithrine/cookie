import { Schema } from "mongoose";

const taskSchema = new Schema({
  title: String,
  text: String,
  priority: String,
  status: String,
  date: { type: Date, default: Date.now },
  pinned: Boolean
})

export default taskSchema