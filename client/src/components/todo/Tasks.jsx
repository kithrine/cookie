import { useState, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { deleteTask, sortTasksByPinnedAndDate, updateTask } from '../../redux/taskSlice';
import { toast } from "react-hot-toast"
import { ImUndo2 } from "react-icons/im";
import { IoArchiveSharp } from "react-icons/io5";
import { RiPushpinFill } from "react-icons/ri";
import EditIcon from '../icons/EditIcon';
import CheckmarkIcon from '../icons/CheckmarkIcon';
import DeleteIcon from '../icons/DeleteIcon';
import TaskEditButton from './buttons/TaskEditButton';
import TaskActionsButton from './buttons/TaskActionsButton';

const Tasks = ({ field, value }) => {
  const { tasks, task, loading, success, error, status, message } = useSelector((state) => {
    // console.log("state.tasks", state.tasks)
    return state.tasks
  })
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
  const [ showDeleteModal, setShowDeleteModal ] = useState(false)
  const [ taskToDelete, setTaskToDelete ] = useState({})
  
  const dispatch = useDispatch()
  
  const deleteModalRefs = useRef(new Map())
  const deleteConfirmationModalRefs = useRef(new Map())
  
  const toastRef = useRef("")
  
  useEffect(() => {
    dispatch(sortTasksByPinnedAndDate())
  }, [tasks])
  
  const hasPinnedTasks = tasks.some(task => task.pinned)
  const toastStyles = {
    style: {
      borderRadius: '10px',
      background: '#120c12',
      color: '#fff',
    },
    duration: 3000,
    className: "font-rubik"
  }

  // useEffect(() => {
  //   dispatch(getManyTasks({ field, value }))
  //   console.log("getManyTasks", getManyTasks)
  // }, [])

  const handleShowTaskEdit = (task, id) => {
    // Start editing
    setIsEditing(true)
    setEditTask({ ...task })
  }

  const handleTaskUpdate = (id) => {
    // // Save
    // // Dispatch save slice/service
    // dispatch(updateTask({ id, editTask: { ...editTask, date: new Date() }}))

    // Dispatch task update with toast promise
    toast.promise(
      async () => {
        await dispatch(updateTask({ id, editTask: { ...editTask, date: new Date() }}))
      },
       {
         loading: 'Updating task...',
         success: <b>Task updated successfully!</b>,
         error: <b>Failed to update task.</b>,
       },
       toastStyles
    );

    // Update local state
    setIsEditing(false)
    setEditTask({ id: "" })
  }

  const handleTaskComplete = (task, id) => {
    // // Dispatch task update with just the status updated to "Completed"
    // dispatch(updateTask({ id, editTask: { ...task, date: new Date(), status: "Completed" }}))

    // Dispatch task update and change just the status to "Completed" with toast promise
    toast.promise(
      async () => {
        await dispatch(updateTask({ id, editTask: { ...task, date: new Date(), status: "Completed" }}))
      },
        {
          loading: 'Completing task...',
          success: <b>Task completed successfully!</b>,
          error: <b>Failed to complete task.</b>,
        },
        toastStyles
    );
  }

  const handleTaskCompleteUndo = (task, id) => {
    // // Dispatch task update with just the status updated to "Active"
    // dispatch(updateTask({ id, editTask: { ...task, date: new Date(), status: "Active" }}))

    // Dispatch task update and change just the status to "Active" with toast promise
    toast.promise(
      async () => {
        await dispatch(updateTask({ id, editTask: { ...task, date: new Date(), status: "Active" }}))
      },
        {
          loading: 'Undo completing task...',
          success: <b>Task undo successful!</b>,
          error: <b>Failed to undo task.</b>,
        },
        toastStyles
    );
  }

  const handleTaskArchive = (task, id) => {
    // // Dispatch task update with just the status updated to "Archived"
    // dispatch(updateTask({ id, editTask: { ...task, date: new Date(), status: "Archived" }}))

    // Dispatch task update and change just the status to "Archived" with toast promise
    toast.promise(
      async () => {
        await dispatch(updateTask({ id, editTask: { ...task, date: new Date(), status: "Archived" }}))
      },
        {
          loading: 'Completing task...',
          success: <b>Task completed successfully!</b>,
          error: <b>Failed to complete task.</b>,
        },
        toastStyles
    );
  }

  const handleTaskPin = (task, id) => {
    // // Dispatch task update with pinned being set to true
    // dispatch(updateTask({ id, editTask: { ...task, date: new Date(), pinned: true }}))

    // Dispatch task update and set pinned to true with toast promise
    toast.promise(
      async () => {
        await dispatch(updateTask({ id, editTask: { ...task, date: new Date(), pinned: true }}))
      },
        {
          loading: 'Pinning task...',
          success: <b>Task pinned successfully!</b>,
          error: <b>Failed to pin task.</b>,
        },
        toastStyles
    );
  }

  const handleTaskUnpin = (task, id) => {
    // // Dispatch task update with pinned being set to false
    // dispatch(updateTask({ id, editTask: { ...task, date: new Date(), pinned: false }}))

    // Dispatch task update and set pinned to false with toast promise
    toast.promise(
      async () => {
        await dispatch(updateTask({ id, editTask: { ...task, date: new Date(), pinned: false }}))
      },
        {
          loading: 'Unpinning task...',
          success: <b>Task unpinned successfully!</b>,
          error: <b>Failed to unpin task.</b>,
        },
        toastStyles
    );
  }

  const handleDeleteModal = (task, id) => {
      // console.log("handleDeleteModal", task, id)
      setTaskToDelete(task)
      deleteModalRefs.current[task.id].showModal()
  }

  const handleShowDeleteConfirmationModal = (id) => {
    // console.log("handleShowDeleteConfirmationModal", id)
    deleteConfirmationModalRefs.current[id].showModal()
  }

  useEffect(() => {
    //   console.log("status:", status, "toastRef.current", toastRef.current, status == toastRef.current)
    // if (status == toastRef.current) {
    //   return
    // }
    // toastRef.current = status
    // toast(message)

  //   if (status != toastRef.current) {
  //     console.log("inside the if status != toastRef.current", status != toastRef.current)
  //     toast(message)
  //     console.log("toastRef.current", toastRef.current)
  //     return
  //   }
    // toastRef.current = status

    // if (status === "create-pending") {
    //   console.log("useEffect status: is message !== '' ...  lot", status)
    //   toast(message);
    // }
    // if (status === "create-failure") {
    //   console.log("useEffect status: is message !== '' ...  lot", status)
    //   toast(message);
    // }
    // if (status === "create-success") {
    //   console.log("useEffect status: is message !== '' ...  lot", status)
    //   toast(message);
    // }
    // if (status === "delete-pending") {
    //   console.log("useEffect status: is message !== '' ...  lot", status)
    //   toast(message);
    // }
    // if (status === "delete-failure") {
    //   console.log("useEffect status: is message !== '' ...  lot", status)
    //   toast(message);
    // }
    // if (status === "delete-success") {
    //   console.log("useEffect status: is message !== '' ...  lot", status)
    //   toast(message);
    // }
  }, [status]);
  

  const handleTaskDelete = (id) => {
    // console.log("handleTaskDelete id", id)

    // Handle toasts based on the current state after dispatching deleteTask
    dispatch(deleteTask(id))

    // if (loading) {
    //   toast("Deleting task...");
    // } else if (success) {
    //   toast.success("Task successfully deleted!");
    // } else if (error) {
    //   toast.error("Error: Task deletion failed.");
    // }

    // Dispatch task delete with toast promise
    // toast.promise(
    //   async () => {
    //     await dispatch(deleteTask(id));
    //   },
    //    {
    //      loading: 'Deleting task...',
    //      success: <b>Task deleted successfully!</b>,
    //      error: <b>Failed to delete task.</b>,
    //    },
    //    {
    //     style: {
    //       borderRadius: '10px',
    //       background: '#120c12',
    //       color: '#fff',
    //     },
    //     duration: 4000,
    //     className: "font-rubik"
    //    }
    // );

    deleteModalRefs.current[id].close()
    deleteConfirmationModalRefs.current[id].close()
  }


  return (
    <>
      <div className={`pt-6.5 ${hasPinnedTasks && "bg-base-300/50" }`}></div>
      {tasks.filter(task => task[field] === value).map((task, index) => (
        <>
          <li key={task.id} className={`list-row pb-1 ${task.pinned === true && "bg-base-300/50"} ${hasPinnedTasks && "rounded-none"}`}>
            <div
              id="task-id"
              className="text-4xl font-thin tabular-nums relative inline-flex"
            >
              <span className="opacity-30">{index + 1}</span>
              {task.pinned === true && 
                (
                  <div class="absolute inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-accent bg-accent-content rounded-full -top-2.5 -end-3.5 opactity-50">
                    <div className="tooltip tooltip-top tooltip-accent" data-tip="Pinned">
                    <RiPushpinFill size={15} />
                  </div> 
                  </div>
                )
              }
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
            {/* COMPLETED TASKS BUTTONS */}
            {field === "status" && value === "Completed" ? 
            (
              <>
                <div className="flex gap-x-1">
                  <button onClick={() => handleTaskCompleteUndo(task, task.id)} className="btn btn-square btn-ghost">
                    <ImUndo2 size={20} />
                  </button>

                  <TaskEditButton task={task} editTask={editTask} handleTaskUpdate={handleTaskUpdate} handleShowTaskEdit={handleShowTaskEdit} />

                  <button onClick={() => handleTaskArchive(task, task.id)} className="btn btn-square btn-ghost">
                  <IoArchiveSharp size={20} />
                  </button>
                  <button onClick={() => handleDeleteModal(task, task.id)} className="btn btn-square btn-ghost">
                    <DeleteIcon />
                  </button>
                </div>
              </>
            )
            :
              // ACTIVE TASKS BUTTONS
            (
              <>
                <div className="flex gap-x-1">

                  <TaskEditButton task={task} editTask={editTask} handleTaskUpdate={handleTaskUpdate} handleShowTaskEdit={handleShowTaskEdit} />

                  <button onClick={() => handleTaskComplete(task, task.id)} className="btn btn-square btn-ghost">
                    <CheckmarkIcon />
                  </button>
                  <button onClick={() => handleTaskArchive(task, task.id)} className="btn btn-square btn-ghost">
                  <IoArchiveSharp size={20} />
                  </button>
                  <button onClick={() => handleDeleteModal(task, task.id)}
                  className="btn btn-square btn-ghost">
                    <DeleteIcon />
                  </button>

                  <TaskActionsButton task={task} handleTaskPin={handleTaskPin} handleTaskUnpin={handleTaskUnpin} handleTaskArchive={handleTaskArchive} />
                </div>
              </>
            )}
          </li>

          {/* DELETE MODAL */}
          <dialog id="delete-modal" className="modal modal-bottom sm:modal-middle" ref={(el) => (deleteModalRefs.current[task.id] = el)}>
            <div className="modal-box lg:min-w-[50vw]">
              <h3 className="font-bold text-lg tracking-wider">Are you sure you want to delete this task?</h3>
              <form method="dialog">
                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
              </form>
              <div className="divider my-0"></div>
              <li className="bg-base-200 px-2 py-4 rounded-lg">
                <div className="flex flex-col">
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
                </div>
              </li>
              <div className="divider my-0"></div>
              <div role="alert" className="alert alert-error alert-outline my-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span><b>Warning:</b> By clicking delete, your task will be permanently deleted and <u>cannot</u> be recovered.</span>
              </div>
              <p className="mb-2">If you would like to instead archive your task, please click the Archive button. Otherwise, you can click anywhere outside of this modal, the X in the top righthand corner, or click Cancel.</p>
              <div className="flex justify-between">
                <div className="flex gap-x-3">
                  <button onClick={() => handleShowDeleteConfirmationModal(task.id)} className='btn btn-error'>Delete</button>
                  <button onClick={() => handleTaskArchive(task, task.id)} class="btn btn-info">Archive</button>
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

          {/* DELETE CONFIRMATION MODAL */}
          <dialog id="delete-confirmation-modal" className="modal" ref={(el) => (deleteConfirmationModalRefs.current[task.id] = el)}>
            <div className="modal-box border-error/50 border-4">
              <form method="dialog">
                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
              </form>
              <h3 className="font-bold text-lg tracking-wider">Permanently delete task?</h3>
              <div className="divider my-0"></div>
              <p className="py-4">Deleting a task is <u>irreversible</u> and <b>cannot be undone</b>. Are you sure you want to proceed?</p>
              <div className="flex justify-between">
                {!loading ? 
                  <button onClick={() => handleTaskDelete(task.id)} className='btn btn-error'>Yes, Confirm</button>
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
      ))}
    </>
  );
}

export default Tasks