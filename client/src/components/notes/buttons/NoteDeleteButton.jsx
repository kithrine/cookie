import { BsFillTrash3Fill } from "react-icons/bs";

const NoteDeleteButton = ({ note, handleDeleteModal }) => {
  return (
    <>
      <div className="tooltip" data-tip="Delete">
        <button onClick={() => handleDeleteModal(note, note.id)}
        className="btn btn-square btn-ghost bg-base-100/70">
          <BsFillTrash3Fill size={19} />
        </button>
      </div>
    </>
  )
}

export default NoteDeleteButton