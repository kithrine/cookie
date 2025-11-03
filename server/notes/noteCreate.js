import noteModel from "./noteModel.js"

const noteCreate = async (req, res) => {
  const { title, text, category, status, date, pinned } = req.body

  // Validation if there is no text
  if ((!text || text == "")) {
    res.status(500).json({ "message": "Note information not valid." })
  } else {
    const note = await noteModel.create({ title, text, category, status, date, pinned })
    console.log("noteCreate", note)
    res.status(200).json({ success: true, message: "Note created!", note: note })
  }
}

export default noteCreate