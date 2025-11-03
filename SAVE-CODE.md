```
{/* COMPLETED TASKS BUTTONS */}
{field === "status" && value === "Completed" ? 
(
  <>
    <div className="flex gap-x-1">

      <TaskEditButton task={task} editTask={editTask} handleTaskUpdate={handleTaskUpdate} handleShowTaskEdit={handleShowTaskEdit} />

      <button onClick={() => handleTaskCompleteUndo(task, task.id)} className="btn btn-square btn-ghost">
        <ImUndo2 size={20} />
      </button>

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

      <div className="tooltip" data-tip="Edit">
        <TaskEditButton task={task} editTask={editTask} handleTaskUpdate={handleTaskUpdate} handleShowTaskEdit={handleShowTaskEdit} />
      </div>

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
```

## Task Undo Button for Completed vs a checkmark button
```
{field === "status" && value === "Completed" ?
  (
    <TaskCompleteUndoButton task={task} handleTaskCompleteUndo={handleTaskCompleteUndo} />
  )
  :
  (
    <TaskCompleteButton task={task} handleTaskComplete={handleTaskComplete} />
  )
}
```