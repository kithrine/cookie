# Todo React localStorage

## To Do
- Make theme controller dropdown using DaisyUI themes (grab code from Mr.Dean's Student Portal)
- Pinned notes/tasks?? (React Icons search for: pushpin and unpin)
- Modals (Archive vs Permanently delete)
- Undo action for complete, archive that puts it back on the to do list/notes list
- Alert on the pages when there are no Completed, Notes, Urgent Tasks, etc. saying that "You currently have no _____, Please add a task/note blah blah blah"
- Disable submit buttons if not valid to submit yet
- Cancel button functionality
- Add title to task schema
- Undo a "Completed" of a task to make it go back to the task list
- Recovery of all deleted tasks
- Tooltips for all the icons/buttons that edit/delete/complete/undo
- Really need a Timestamp/date key added to the schema for everything that updates when the user edits something and makes it go to the top (FML)
- Spinners
- Toasts/Alerts!
- Order stuff according to date (most recent at the top)
- "Archived On:" prefix to the task date on the Archive page
- On blur for when a user tries to click something else whilst in the middle of editing a task OR hide all other buttons whilst editing OR disable all other buttons whilst editing
- Informational on archiving tasks and where they go once archived
- Informational button with a tiny icon near the buttons that pops up a modal explaining each button for tasks
- Task archive undo

## Schema notes
Task: {
  title
  text
  priority
  status
  date
  pinned
}
## Future Considerations
- Modal for confirmation of deletion of a task/note
- Adding dates/timestamps
- Note categories
- User input for creating their own note categories
- Delete for completed tasks
- Definitely some more animations/motion
- Onblur for updating task or disable all other pencils w/ modal/alert