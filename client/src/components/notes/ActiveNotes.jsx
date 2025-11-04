import Notes from "./Notes"

const ActiveNotes = () => {
  return (
    <>
      <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Notes</div>
      <ul id="active-notes-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh] overflow-x-hidden">
        <Notes field="status" value="Active" />
      </ul>
    </>
  )
}

export default ActiveNotes