import mongoose from "mongoose";
import noteSchema from "./noteSchema.js";

noteSchema.set("toJSON", {
  transform: (doc, ret, options) => {
    ret.id = ret._id
    delete ret._id
    delete ret.__v
  }
})

const noteModel = mongoose.model("Notes", noteSchema)

export default noteModel