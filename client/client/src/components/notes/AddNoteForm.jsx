import { useState, useEffect } from 'react'

const AddNoteForm = ({ notes, setNotes }) => {
  const [ noteText, setNoteText ] = useState("")
  const [ noteTitle, setNoteTitle ] = useState("")

  const handleNoteAdd = () => {
    let newNote = { id: self.crypto.randomUUID(), title: noteTitle, text: noteText }
    setNotes([ ... notes, newNote ])
    localStorage.setItem("notes", JSON.stringify([... notes, newNote]))
    setNoteTitle("")
    setNoteText("")
  }

  const handleCancelNote = () => {
    setNoteTitle("")
    setNoteText("")
  }

  return (
    <>
      <div className="py-2 text-sm tracking-wider uppercase font-bold">Add a new note:</div>
          <label className="floating-label">
            <input id="add-note-title" type="text" placeholder="Title" className="input input-md bg-neutral" value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} />
            <span className="text-xl">Title</span>
          </label>
          <div className="pt-3">
            <label className="floating-label">
              <textarea id="add-note-text" className="textarea w-[100%] h-36 bg-neutral" placeholder="Type note here..." value={noteText} onChange={(e) => setNoteText(e.target.value)}></textarea>
              <span>Note</span>
            </label>
          </div>
          <div className="pt-3 flex gap-x-4">
            <button onClick={handleNoteAdd} id="add-note-button" className="btn btn-outline">Add Note</button>
            <button onClick={handleCancelNote} id="cancel-note-text" className="btn btn-soft btn-warning">Cancel</button>
          </div>
    </>
  )
}

export default AddNoteForm