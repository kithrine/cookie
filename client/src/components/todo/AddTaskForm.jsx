import { useState, useEffect } from 'react'
import { useDispatch } from "react-redux"
import { addTask } from '../../redux/taskSlice'
import toast from 'react-hot-toast'

const AddTaskForm = () => {
  const dispatch = useDispatch() 
  const defaultTask = {
    title: "",
    text: "",
    priority: "Normal",
    status: "Active",
    date: new Date(),
    pinned: false
  }

  const [ taskCreateForm, setTaskCreateForm ] = useState(defaultTask)

  // useEffect(() => {
  //   console.log("taskCreateForm", taskCreateForm)
  // }, [taskCreateForm])

  const handleTaskAdd = () => {
    // // Add to todo list
    // dispatch(addTask(taskCreateForm))

    // Dispatch task create with toast promise
    toast.promise(
      async () => {
        await dispatch(addTask(taskCreateForm))
      },
       {
         loading: 'Adding task...',
         success: <b>Task added successfully!</b>,
         error: <b>Failed to add task.</b>,
       },
       {
        style: {
          borderRadius: '10px',
          background: '#120c12',
          color: '#fff',
        },
        duration: 3000,
        className: "font-rubik"
       }
    );

    // Clear out form
    setTaskCreateForm(defaultTask)
  }

  const handleCancelTask = () => {
    setTaskCreateForm(defaultTask)
  }

  return (
    <>
      <fieldset className="fieldset">
            <legend className="fieldset-legend tracking-wider uppercase text-sm">Add a new task:</legend>
            <div className="md:flex xs:flex-col gap-x-4">
              <input id="add-task-text" type="text" className="input bg-neutral w-[65%]" placeholder="What to do..." value={taskCreateForm.text} onChange={(e) => setTaskCreateForm({ ...taskCreateForm, text: e.target.value })} />
              <label id="select-priority-bg" className="select bg-neutral">
                <span className="label opacity-">Priority Level</span>
                <select id="add-task-priority" className="" value={taskCreateForm.priority} onChange={(e) => setTaskCreateForm({ ...taskCreateForm, priority: e.target.value })} >
                  <option id="priority-low" value="Low" className="bg-info text-neutral hover:text-neutral-content">Low</option>
                  <option id="priority-normal" value="Normal" className="bg-success text-neutral hover:text-neutral-content">Normal</option>
                  <option id="priority-high" value="High" className="bg-warning text-neutral hover:text-neutral-content">High</option>
                  <option id="priority-urgent" value="Urgent" className="bg-error text-neutral hover:text-neutral-content">Urgent</option>
                </select>
              </label>
              <button onClick={handleTaskAdd} id="add-task-button" className="btn btn-outline" disabled={!taskCreateForm.text.trim()}>Add Task</button>
              <button onClick={handleCancelTask} id="cancel-task-text" className="btn btn-soft btn-warning">Cancel</button>
            </div>
          </fieldset>
    </>
  )
}

export default AddTaskForm