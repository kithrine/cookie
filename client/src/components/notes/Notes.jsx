import { useState } from "react"
import EditIcon from "../icons/EditIcon"
import DeleteIcon from "../icons/DeleteIcon"

const Notes = ({ notes, setNotes }) => {
  const [ showTheWordSave, setShowTheWordSave ] = useState(false)
  const [ updateNote, setUpdateNote ] = useState({ 
    showUpdate: false, 
    updateId: "", 
    updateTitle: "", 
    updateText: ""
  })

  // Order the notes so that the newest ones appear at the top
  let reversedNotes = notes.toReversed()

  const handleNoteUpdate = (id) => {
    // Show editing text inputs (Open)
    if (!updateNote.showUpdate) { // if the showUpdate is false
      // Get task based on id
      setShowTheWordSave(false)
      const editNote = notes.find(note => note.id === id)
      setUpdateNote({ showUpdate: true, updateId: editNote.id, updateTitle: editNote.title, updateText: editNote.text })
    } 
    // Hide editing input and update the note (Close)
    else {
      setShowTheWordSave(true)
      let newNotes = notes.map(note => note.id === id ? { id: updateNote.updateId, title: updateNote.updateTitle, text: updateNote.updateText } : note)
      setNotes(newNotes)
      localStorage.setItem("notes", JSON.stringify(newNotes))
      setUpdateNote({ showUpdate: false, updateId: "", updateTitle: "", updateText: "" })
    }
  }

  const handleNoteDelete = (id) => {
    // Filter out existing notes by id and return new array without the deleted note
    let updatedNotes = notes.filter(note => note.id !== id)
    setNotes(updatedNotes)
    localStorage.setItem("notes", JSON.stringify(updatedNotes))
  }

  return (
    <>
      <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Notes</div>
      <ul id="notes-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[80vh]">
        {reversedNotes.map((note, index) => (
          <li key={note.id} class="list-row">
            <div id="note-id" class="text-4xl font-thin opacity-30 tabular-nums">{index + 1}</div>
            {updateNote.showUpdate && updateNote.updateId === note.id ? (
              <>
                <div class="flex items-center">
                  <input type="text" placeholder="Edit note..." class="input text-lg uppercase opacity-80" value={updateNote.updateTitle} onChange={(e) => setUpdateNote({ ...updateNote, updateTitle: e.target.value })} />
                </div>
                <textarea class="textarea list-col-wrap w-full h-36" value={updateNote.updateText} onChange={(e) => setUpdateNote({ ...updateNote, updateText: e.target.value })}>{note.text}</textarea>
              </>
            ) 
            : 
            (
              <>
                <div class="flex items-center">
                  <div class="text-lg uppercase opacity-80">{note.title}</div>
                </div>
                <p class="list-col-wrap text-sm">
                  {note.text}
                </p>
              </>
            )}
            <button onClick={() => handleNoteUpdate(note.id)} class="btn btn-square btn-ghost">
            {!showTheWordSave && updateNote.updateId === note.id ? (<span>Save</span>) : (<span><EditIcon /></span>)}
            </button>
            <button onClick={() => handleNoteDelete(note.id)} class="btn btn-square btn-ghost">
              <DeleteIcon />
            </button>
          </li>

        ))}
      </ul>
    </>
  )
}

export default Notes
