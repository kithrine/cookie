import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import { RiPushpinFill } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { BiSolidArchive } from "react-icons/bi";


const TaskActionsButton = ({ task, handleTaskPin, handleTaskArchive }) => {

  const handleSomethingAtAll = () => {
    console.log("hi");
      // setTaskActions(task)}
  }
  return (
    <>
      <div className="dropdown dropdown-left">
        <button tabIndex={0} type="button" className="btn btn-square btn-ghost">
          <PiDotsThreeOutlineVerticalFill size={20} />
        </button>
        <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-32 p-2 shadow-sm">
          <li onClick={() => handleTaskPin(task, task.id)}><a><RiPushpinFill /> Pin task</a></li>
          <li onClick={() => handleTaskArchive(task, task.id)}><a><BiSolidArchive /> Archive</a></li>
          <li onClick={() => document.activeElement.blur()}><a><IoCloseSharp /> Close</a></li>
        </ul>
      </div>
    </>
  )
}

export default TaskActionsButton