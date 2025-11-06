const NoteDeleteConfirmationModal = ({ note, deleteConfirmationModalRefs, handleNoteDelete, loading }) => {
  return (
    <>
      <dialog id="delete-confirmation-modal" className="modal" ref={(el) => (deleteConfirmationModalRefs.current[note.id] = el)}>
        <div className="modal-box border-error/50 border-4">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <h3 className="font-bold text-lg tracking-wider">Permanently delete note?</h3>
          <div className="divider my-0"></div>
          <p className="py-4">Deleting a note is <u>irreversible</u> and <b>cannot be undone</b>. Are you sure you want to proceed?</p>
          <div className="flex justify-between">
            {!loading ? 
              <button onClick={() => handleNoteDelete(note.id)} className='btn btn-error'>Yes, Confirm</button>
              :
              <button className="btn btn-error">
                <span className="loading loading-spinner"></span>
                Loading...
              </button>
            }
            <form method="dialog">
              <button className="btn btn-outline btn-warning">No, Go Back</button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default NoteDeleteConfirmationModal