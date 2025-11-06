import noteModel from "./noteModel.js";

const noteUpdate = async (req, res) => {
  const { id } = req.params
  const { title, text, category, status, date, pinned } = req.body

  // Validation would go here lol
  const note = await noteModel.findOneAndUpdate({ _id: id }, { title, text, category, status, date, pinned }, { new: true})

  console.log("noteUpdate note", note)
  res.status(200).json({ success: true, note: note, message: "Successfully updated note."})
}

// make sure passing in the whole note object everytime
export default noteUpdate