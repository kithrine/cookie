import EditIcon from "../../icons/EditIcon"

const NoteEditButton = ({ note, editNote, handleNoteUpdate, handleShowNoteEdit }) => {
  return (
    <>
      {/* Showing Save button vs Pencil Icon */}
      {editNote.id === note.id ? 
      (
        <button onClick={() => handleNoteUpdate(editNote.id)} className="btn btn-square btn-ghost bg-base-100/70">
          <span>Save</span>
        </button>
      )
      : 
      (
        <div className="tooltip" data-tip="Edit">
          <button onClick={() => handleShowNoteEdit(note, note.id)} className="btn btn-square btn-ghost bg-base-100/70">
            <span><EditIcon /></span>
          </button>     
        </div>
      )}
    </>
  )
}

export default NoteEditButton