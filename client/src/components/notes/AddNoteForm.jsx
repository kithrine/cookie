import { useState, useEffect } from 'react'
import { useDispatch } from "react-redux"
import { addNote } from '../../redux/noteSlice'
import toast from 'react-hot-toast'


const AddNoteForm = () => {
  const dispatch = useDispatch()
  const defaultNote = {
    title: "",
    text: "",
    category: "General",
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
      <div className="md:flex md:space-x-5 space-y-3">
        <label className="floating-label md:w-1/2 w-full">
          <input id="add-note-title" type="text" placeholder="Title" className="input input-md w-full" value={noteCreateForm.title} onChange={(e) => setNoteCreateForm({ ...noteCreateForm, title: e.target.value })} />
          <span className="text-xl">Title</span>
        </label>
        <label className="select md:w-1/2 w-full">
          <span className="label">Category</span>
          <select className="w-full" value={noteCreateForm.category} onChange={(e) => setNoteCreateForm({ ...noteCreateForm, category: e.target.value })}>
            <option value="General">General</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
            <option value="Education">Education</option>
          </select>
        </label>
        {/* <label className="floating-label w-1/2">
          <span>Category</span>
          <select type="text" placeholder="mail@site.com" className="input input-md w-full"></select>
        </label> */}
      </div>
      <div className="pt-3">
        <label className="floating-label">
          <textarea id="add-note-text" className="textarea w-[100%] h-36" placeholder="Type note here..." value={noteCreateForm.text} onChange={(e) => setNoteCreateForm({ ...noteCreateForm, text: e.target.value })}></textarea>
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