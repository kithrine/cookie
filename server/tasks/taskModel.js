import mongoose from "mongoose";
import taskSchema from "./taskSchema.js";

taskSchema.set("toJSON", {
  transform: (doc, ret, options) => {
    ret.id = ret._id
    delete ret._id
    delete ret.__v
  }
})

const taskModel = mongoose.model("Tasks", taskSchema)

export default taskModel