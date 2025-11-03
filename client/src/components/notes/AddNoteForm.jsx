import { useState, useEffect } from 'react'
import { useDispatch } from "react-redux"
import { addNote } from '../../redux/noteSlice'
import toast from 'react-hot-toast'


const AddNoteForm = () => {
  const dispatch = useDispatch()
  const defaultNote = {
    title: "",
    text: "",
    category: "",
    status: "Active",
    date: new Date(),
    pinned: false
  }
  const [ noteCreateForm, setNoteCreateForm ] = useState(defaultNote)
  
  const handleNoteAdd = () => {
    // Dispatch note create with toast promise
    toast.promise(
      async () => {
        await dispatch(addNote(noteCreateForm))
      },
       {
         loading: 'Adding note...',
         success: <b>Note added successfully!</b>,
         error: <b>Failed to add note.</b>,
       },
       {
        style: {
          borderRadius: '10px',
          background: '#120c12',
          color: '#fff',
        },
        duration: 3000,
        className: "font-rubik"
       }
    );

    // Clear out form
    setNoteCreateForm(defaultNote)
  }

  const handleCancelNote = () => {
    setNoteCreateForm(defaultNote)
  }

  return (
    <>
      <div className="py-2 text-sm tracking-wider uppercase font-bold">Add a new note:</div>
          <label className="floating-label">
            <input id="add-note-title" type="text" placeholder="Title" className="input input-md bg-neutral" value={noteCreateForm.title} onChange={(e) => setNoteCreateForm({ ...noteCreateForm, title: e.target.value })} />
            <span className="text-xl">Title</span>
          </label>
          <div className="pt-3">
            <label className="floating-label">
              <textarea id="add-note-text" className="textarea w-[100%] h-36 bg-neutral" placeholder="Type note here..." value={noteCreateForm.text} onChange={(e) => setNoteCreateForm({ ...noteCreateForm, text: e.target.value })}></textarea>
              <span>Note</span>
            </label>
          </div>
          <div className="pt-3 flex gap-x-4">
            <button onClick={handleNoteAdd} id="add-note-button" className="btn btn-outline" disabled={!noteCreateForm.title.trim() || !noteCreateForm.text.trim()}>Add Note</button>
            <button onClick={handleCancelNote} id="cancel-note-text" className="btn btn-soft btn-warning">Cancel</button>
          </div>
    </>
  )
}

export default AddNoteForm