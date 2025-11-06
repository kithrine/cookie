import noteModel from "./noteModel.js";

const noteDelete = async (req, res) => {
  const { id } = req.params

  // Validation
  if (!id || id === "") {
    res.status(500).json({ message: "Note information not valid." });
  } else {
    const note = await noteModel.findOneAndDelete({ _id: id })
    res.status(200).json({ success: true, note: note, message: "Note deleted."})
  }
}

export default noteDelete