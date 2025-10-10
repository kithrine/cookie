```
<div key={task.id}>
  {updatedTask.showUpdate && updatedTask.updateId === task.id ? (
    <>
      <input type="text" placeholder="Update task" className="input input-primary m-3" value={updatedTask.updateText} onChange={(e) => setUpdatedTask({ showUpdate: true, updateId: task.id, updateText: e.target.value })} />
    </>
  ) : (<span>{task.text}</span>)}
    <span><button className="btn btn-dash btn-success" onClick={() => handleTaskUpdate(task.id)}>Edit</button></span>
    <span><button className="btn btn-outline btn-error" onClick={() => handleTaskDelete(task.id)}>Delete</button>
    </span>
</div>
```