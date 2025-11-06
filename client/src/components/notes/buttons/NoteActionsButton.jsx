import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import { RiPushpinFill, RiUnpinFill } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { BiSolidArchive } from "react-icons/bi";
import { ImUndo2 } from "react-icons/im";



const NoteActionsButton = ({ note, handleNotePin, handleNoteUnpin, handleNoteArchive, handleNoteArchiveUndo }) => {

  
  return (
    <>
      <div className="dropdown dropdown-left">
        <div tabIndex={0} className="tooltip text-xs" data-tip="More actions">
          <button tabIndex={0} type="button" className="btn btn-square btn-ghost bg-base-100/70">
            <PiDotsThreeOutlineVerticalFill size={20} />
          </button>
        </div>
        <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-41 p-2 shadow-sm">

          {note.pinned === false ? 
            (
              <li onClick={() => {handleNotePin(note, note.id); document.activeElement.blur()}}><a><RiPushpinFill /> Pin note</a></li>
            )
            : 
            (
              <li onClick={() => {handleNoteUnpin(note, note.id); document.activeElement.blur()}}><a><RiUnpinFill /> Unpin note</a></li>
            )
          }

          <li onClick={() => {handleNoteArchive(note, note.id); document.activeElement.blur()}}><a><BiSolidArchive /> Archive</a></li>

          {note.status === "Archived" &&
            <li onClick={() => {handleNoteArchiveUndo(note, note.id); document.activeElement.blur()}}><a><ImUndo2 /> Undo archive</a></li>
          }

          <li onClick={() => document.activeElement.blur()}><a><IoCloseSharp /> Close</a></li>
        </ul>
      </div>
    </>
  )
}

export default NoteActionsButton