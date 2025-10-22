import { useState, useEffect } from 'react'
import { ImUndo2 } from "react-icons/im";
import { useDispatch, useSelector } from 'react-redux';
import { updateTask } from '../../redux/taskSlice';
import EditIcon from '../icons/EditIcon';
import CheckmarkIcon from '../icons/CheckmarkIcon';
import DeleteIcon from '../icons/DeleteIcon';

const Tasks = ({ field, value }) => {
  const { tasks, task } = useSelector((state) => state.tasks)
  const [ isEditing, setIsEditing ] = useState(false)
  const [ editTask, setEditTask ] = useState({
    id: "",
    title: "",
    text: "",
    priority: "",
    status: "",
    date: Date.now,
    pinned: false
  })
  // console.log("tasks", tasks)

  const dispatch = useDispatch()

  // useEffect(() => {
  //   setEditTask(task)
  // }, [task])

  // useEffect(() => {
  //   dispatch(getManyTasks({ field, value }))
  //   console.log("getManyTasks", getManyTasks)
  // }, [])
  
  // Order the tasks so that the newest ones appear at the top
  let reversedTasks = tasks.toReversed()
  // let activeTasks = tasks.toReversed().filter(task => task.status === "Active")

  const handleShowTaskEdit = (task, id) => {
    console.log("handleShowTaskEdit task id", task, id)
    // Start editing
    setIsEditing(true)
    setEditTask({ ...task })
  }

  const handleTaskUpdate = (id) => {
    // Save
    // Dispatch save slice/service
    dispatch(updateTask({ id, editTask: { ...editTask, date: new Date() }}))
    // Update local state
    setIsEditing(false)
    setEditTask({ id: "" })
  }

  const handleTaskComplete = (task, id) => {
    // Dispatch task update with just the status updated to "Completed"
    dispatch(updateTask({ id, editTask: { ...task, date: new Date(), status: "Completed" }}))
    // setEditTask({ id: "" })
  }

  const handleTaskCompleteUndo = (task, id) => {
    console.log("handleTaskCompleteUndo what is task? INSTANT CLICK task", task, id)

    console.log("handleTaskCompleteUndo editTask after setting to ...task", editTask)

    // Dispatch task update with just the status updated to "Active"
    dispatch(updateTask({ id, editTask: { ...task, date: new Date(), status: "Active" }}))
    console.log("handleTaskCompleteUndo editTask AFTER dispatch", editTask)

    // setEditTask({ id: "" })
    console.log("handleTaskCompleteUndo editTask LASTTTTTT after setting id to ''", editTask)

  }

  const handleTaskDelete = (id) => {
    // Filter out existing tasks by id and return new array without the deleted task
    let editTasks = tasks.filter(task => task.id !== id)
  }


  return (
    <>
      {reversedTasks.filter(task => task[field] === value).map((task, index) => (
        <li key={task.id} className="list-row pb-1">
          <div
            id="task-id"
            className="text-4xl font-thin opacity-30 tabular-nums"
          >
            {index + 1}
          </div>
          <div className="list-col-grow">
            <div>
              {task.id === editTask.id && isEditing ? (
                <div className="flex flex-col">
                  <div className="flex gap-x-2 items-center">
                    <select
                      className="badge badge-neutral border-base-content/50"
                      value={editTask.priority}
                      onChange={(e) =>
                        setEditTask({
                          ...editTask,
                          priority: e.target.value,
                        })
                      }
                    >
                      <option disabled value={task.priority} className="bg-base-200">
                        {task.priority}
                      </option>
                      <option value="Low" className="bg-info text-neutral hover:text-neutral-content">
                        Low
                      </option>
                      <option value="Normal" className="bg-success text-neutral hover:text-neutral-content">
                        Normal
                      </option>
                      <option value="High" className="bg-warning text-neutral hover:text-neutral-content">
                        High
                      </option>
                      <option value="Urgent" className="bg-error text-neutral hover:text-neutral-content">
                        Urgent
                      </option>
                    </select>
                    <span className="text-xs">
                      {new Date(task.date).toLocaleString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric"
                      })}
                    </span>
                  </div>
                  <input
                    type="text"
                    placeholder="Edit task..."
                    className="input input-sm mt-1 text-base mb-1 w-full"
                    value={editTask.text}
                    onChange={(e) =>
                      setEditTask({
                        ...editTask,
                        text: e.target.value,
                        updateStatus: task.status,
                      })
                    }
                  />
                </div>
              ) : (
                <>
                  <div className="flex gap-x-3 items-center">
                    <div
                      className={`badge ${
                        task.priority === "Low" ? "badge-info" : task.priority === "Normal" ? "badge-success" : task.priority === "High" ? "badge-warning" : task.priority === "Urgent" ? "badge-error" : "badge-neutral"}`}
                    >
                      {task.priority}
                    </div>
                    <span className="text-xs">
                      {new Date(task.date).toLocaleString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric"
                      })}
                    </span>
                  </div>
                  <div className="pt-2 pb-1.5 text-base">{task.text}</div>
                </>
              )}
            </div>
          </div>
          {field === "status" && value === "Completed" ? (
            <>
              <div className="flex gap-x-1">
                <button onClick={() => handleTaskCompleteUndo(task, task.id)} className="btn btn-square btn-ghost">
                  <ImUndo2 size={20} />
                </button>
                {editTask.id === task.id ? (
                <button onClick={() => handleTaskUpdate(editTask.id)} className="btn btn-square btn-ghost">
                  <span>Save</span>
                </button>
              )
              : (
                <button onClick={() => handleShowTaskEdit(task, task.id)} className="btn btn-square btn-ghost">
                  <span><EditIcon /></span>
                </button>
              )}
                <button onClick={() => handleTaskDelete(task.id)} className="btn btn-square btn-ghost">
                  <DeleteIcon />
                </button>
              </div>
            </>
          )
        :
        (
          <>
            <div className="flex gap-x-1">
              {editTask.id === task.id ? (
                <button onClick={() => handleTaskUpdate(editTask.id)} className="btn btn-square btn-ghost">
                  <span>Save</span>
                </button>
              )
              : (
                <button onClick={() => handleShowTaskEdit(task, task.id)} className="btn btn-square btn-ghost">
                  <span><EditIcon /></span>
                </button>
              )}
              {/* Open the modal using document.getElementById('ID').showModal() method */}
{/* <button className="btn" onClick={()=>document.getElementById('my_modal_2').showModal()}>open modal</button>
<dialog id="my_modal_2" className="modal">
  <div className="modal-box">
    <h3 className="font-bold text-lg">Hello!</h3>
    <p className="py-4">{task.id}</p>
  </div>
  <form method="dialog" className="modal-backdrop">
    <button>close</button>
  </form>
</dialog> */}
              <button onClick={() => handleTaskComplete(task, task.id)} className="btn btn-square btn-ghost">
                <CheckmarkIcon />
              </button>
              <button onClick={() => handleTaskDelete(task.id)} className="btn btn-square btn-ghost">
                <DeleteIcon />
              </button>
            </div>
          </>
        )}
        </li>
      ))}
    </>
  );
}

export default Tasks