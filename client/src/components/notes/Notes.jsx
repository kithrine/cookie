import { useState, useEffect, useRef } from "react"
import { useDispatch, useSelector } from 'react-redux';
import { updateNote, deleteNote, sortNotesByPinnedAndDate  } from "../../redux/noteSlice";
import { toast } from "react-hot-toast"
import { RiPushpinFill } from "react-icons/ri";
import NoteEditButton from "./buttons/NoteEditButton";
import NoteActionsButton from "./buttons/NoteActionsButton";
import NoteDeleteButton from "./buttons/NoteDeleteButton";
import NoteDeleteModal from "./modals/NoteDeleteModal";
import NoteDeleteConfirmationModal from "./modals/NoteDeleteConfirmationModal";

const Notes = ({ field, value }) => {
  const { notes, loading } = useSelector((state) => state.notes)
  const [ isEditing, setIsEditing ] = useState(false)
  const [ editNote, setEditNote ] = useState({
    id: "",
    title: "",
    text: "",
    category: "",
    status: "",
    date: Date.now,
    pinned: false
  })
  const [ noteToDelete, setNoteToDelete ] = useState({})
  
  const dispatch = useDispatch()

  const deleteModalRefs = useRef(new Map())
  const deleteConfirmationModalRefs = useRef(new Map())

  const hasPinnedNotes = notes.some(note => note.pinned)
  const toastStyles = {
    style: {
      borderRadius: '10px',
      background: '#120c12',
      color: '#fff',
    },
    duration: 3000,
    className: "font-rubik"
  }

  useEffect(() => {
    dispatch(sortNotesByPinnedAndDate())
  }, [notes])

  const handleShowNoteEdit = (note, id) => {
    // Start editing
    setIsEditing(true)
    setEditNote({ ...note })
  }

  const handleNoteUpdate = (id) => {
    // Dispatch note update with toast promise
    toast.promise(
      async () => {
        await dispatch(updateNote({ id, editNote: { ...editNote, date: new Date() }}))
      },
      {
        loading: 'Updating note...',
        success: <b>Note updated successfully!</b>,
        error: <b>Failed to update note.</b>,
      },
      toastStyles
    );

    // Update local state
    setIsEditing(false)
    setEditNote({ id: "" })
  }

  const handleNoteArchive = (note, id) => {
    // Dispatch note update and change just the status to "Archived" with toast promise
    toast.promise(
      async () => {
        await dispatch(updateNote({ id, editNote: { ...note, date: new Date(), status: "Archived", pinned: false }}))
      },
        {
          loading: 'Archiving note...',
          success: <b>Note archived successfully!</b>,
          error: <b>Failed to archive note.</b>,
        },
        toastStyles
    );
    deleteModalRefs.current[id].close()
  }

  const handleNoteArchiveUndo = (note, id) => {
    // Dispatch note update and change just the status to "Active" with toast promise
    toast.promise(
      async () => {
        await dispatch(updateNote({ id, editNote: { ...note, date: new Date(), status: "Active" }}))
      },
        {
          loading: 'Undo archiving note...',
          success: <b>Note archive undo successful!</b>,
          error: <b>Failed to undo archive note.</b>,
        },
        toastStyles
    );
  }

  const handleNotePin = (note, id) => {
    // Dispatch note update and set pinned to true with toast promise
    toast.promise(
      async () => {
        await dispatch(updateNote({ id, editNote: { ...note, date: new Date(), pinned: true }}))
      },
        {
          loading: 'Pinning note...',
          success: <b>Note pinned successfully!</b>,
          error: <b>Failed to pin note.</b>,
        },
        toastStyles
    );
  }

  const handleNoteUnpin = (note, id) => {
    // Dispatch note update and set pinned to false with toast promise
    toast.promise(
      async () => {
        await dispatch(updateNote({ id, editNote: { ...note, date: new Date(), pinned: false }}))
      },
        {
          loading: 'Unpinning note...',
          success: <b>Note unpinned successfully!</b>,
          error: <b>Failed to unpin note.</b>,
        },
        toastStyles
    );
  }

  const handleDeleteModal = (note) => {
    // console.log("handleDeleteModal", note)
    setNoteToDelete(note)
    deleteModalRefs.current[note.id].showModal()
  }

  const handleShowDeleteConfirmationModal = (id) => {
    // console.log("handleShowDeleteConfirmationModal", id)
    deleteConfirmationModalRefs.current[id].showModal()
  }
    
  const handleNoteDelete = (id) => {
    // Dispatch note delete with toast promise
    toast.promise(
      async () => {
        await dispatch(deleteNote(id));
      },
        {
          loading: 'Deleting note...',
          success: <b>Note deleted successfully!</b>,
          error: <b>Failed to delete note.</b>,
        },
        toastStyles
    );

    // deleteModalRefs.current[id].close()
    // deleteConfirmationModalRefs.current[id].close()
  }

  return (
    <>
      <div className={`pt-6.5 ${hasPinnedNotes && "bg-base-300/40" }`}></div>
      {notes.filter(note => note[field] === value).map((note, index) => (
        <>
          <li key={note.id} className={`list-row gap-y-2 px-7 ${note.pinned === true && "bg-base-300/40"} ${hasPinnedNotes && "rounded-none"}`}>
            <div class="text-4xl font-thin tabular-nums relative inline-flex">
              <span className="opacity-30">{index + 1}</span>
              {note.pinned === true && 
                (
                  <div class="absolute inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-accent bg-accent-content rounded-full -top-2.5 -end-3.5 opactity-50">
                    <div className="tooltip tooltip-top tooltip-accent" data-tip="Pinned">
                      <RiPushpinFill size={15} />
                    </div> 
                  </div>
                )
              }
            </div>
            {note.id === editNote.id && isEditing ? (
              <>
                <div className="flex flex-col gap-y-1">
                <div class="flex gap-x-3">
                  <select
                    className="badge badge-sm badge-neutral border-base-content/50"
                    value={editNote.category}
                    onChange={(e) =>
                      setEditNote({
                        ...editNote,
                        category: e.target.value,
                      })
                    }
                  >
                    <option disabled value={note.category} className="bg-base-200">
                      {note.category}
                    </option>
                    <option value="General" className="bg-primary text-neutral hover:text-neutral-content">
                      General
                    </option>
                    <option value="Personal" className="bg-accent text-neutral hover:text-neutral-content">
                      Personal
                    </option>
                    <option value="Work" className="bg-secondary text-neutral hover:text-neutral-content">
                      Work
                    </option>
                    <option value="Education" className="bg-info text-neutral hover:text-neutral-content">
                      Education
                    </option>
                  </select>

                  <span className="text-xs italic">
                      {new Date(note.date).toLocaleString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric"
                      })}
                    </span>
                </div>
                  <input type="text" class="input input-sm text-lg uppercase opacity-80" value={editNote.title} onChange={(e) => setEditNote({ ...editNote, title: e.target.value })} />
                <textarea class="textarea list-col-wrap w-full h-36" value={editNote.text} onChange={(e) => setEditNote({ ...editNote, text: e.target.value })}>{note.text}</textarea>
                </div>
              </>
            ) 
            : 
            (
              <>
                {/* <div class="flex items-center">
                  <div class="text-lg uppercase opacity-80">{note.title}</div>
                </div> */}
                <div>
                  <div className="sm:flex-row flex flex-col gap-x-3 sm:items-center">
                    <div className={`badge badge-sm ${note.category === "General" ? "badge-primary" : note.category === "Personal" ? "badge-accent" : note.category === "Work" ? "badge-secondary" : note.category === "Education" ? "badge-info" : "badge-neutral"}`}>
                      {note.category}
                    </div>
                    <span className="text-xs italic">
                      {new Date(note.date).toLocaleString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric"
                      })}
                    </span>
                  </div>
                  <div className="text-base uppercase font-semibold opacity-80 tracking-wider">{note.title}</div>
                </div>
                <p class="list-col-wrap text-sm">
                  {note.text}
                </p>
              </>
            )}

            {/* BUTTONS */}
            <div className="flex gap-x-1">

              <NoteEditButton note={note} editNote={editNote} handleNoteUpdate={handleNoteUpdate} handleShowNoteEdit={handleShowNoteEdit} />

              <NoteDeleteButton note={note} handleDeleteModal={handleDeleteModal} />

              <NoteActionsButton note={note} handleNotePin={handleNotePin} handleNoteUnpin={handleNoteUnpin} handleNoteArchive={handleNoteArchive}
              handleNoteArchiveUndo={handleNoteArchiveUndo} />

            </div>
          </li>

          {/* DELETE MODAL */}
          <NoteDeleteModal note={note} deleteModalRefs={deleteModalRefs} handleNoteArchive={handleNoteArchive} handleShowDeleteConfirmationModal={handleShowDeleteConfirmationModal} />

          {/* DELETE CONFIRMATION MODAL */}
          <NoteDeleteConfirmationModal note={note} deleteConfirmationModalRefs={deleteConfirmationModalRefs} handleNoteDelete={handleNoteDelete} loading={loading} />

        </>
      ))}
    </>
  )
}

export default Notes
