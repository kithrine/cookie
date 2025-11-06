const NoteDeleteModal = ({ note, deleteModalRefs, handleNoteArchive, handleShowDeleteConfirmationModal }) => {
  return (
    <>
      <dialog id="delete-modal" className="modal modal-bottom sm:modal-middle" ref={(el) => (deleteModalRefs.current[note.id] = el)}>
        <div className="modal-box lg:min-w-[50vw]">
          <h3 className="font-bold text-lg tracking-wider">Are you sure you want to delete this note?</h3>
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <div className="divider my-0"></div>
          <li className="bg-base-200 px-2 py-4 rounded-lg">
            <div className="flex flex-col">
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
            </div>
          </li>
          <div className="divider my-0"></div>
          <div role="alert" className="alert alert-error alert-outline my-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span><b>Warning:</b> By clicking delete, your note will be permanently deleted and <u>cannot</u> be recovered.</span>
          </div>
          <p className="mb-2">If you would like to instead archive your note, please click the Archive button. Otherwise, you can click anywhere outside of this modal, the X in the top righthand corner, or click Cancel.</p>
          <div className="flex justify-between">
            <div className="flex gap-x-3">
              <button onClick={() => handleShowDeleteConfirmationModal(note.id)} className='btn btn-error'>Delete</button>
              <button onClick={() => handleNoteArchive(note, note.id)} class="btn btn-info">Archive</button>
            </div>
            <form method="dialog">
              <button className="btn btn-outline btn-warning">Cancel</button>
            </form>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  )
}

export default NoteDeleteModal