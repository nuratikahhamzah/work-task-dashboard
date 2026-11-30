import './style.css'

// The values below are both column labels and the only allowed Task statuses.
const statuses = ['To Do', 'In Progress', 'Completed'] as const
type Status = (typeof statuses)[number]
type Task = { id: string; title: string; status: Status }

const tasks: Task[] = [
  { id: 'demo-1', title: 'Draft a test plan', status: 'To Do' },
  { id: 'demo-2', title: 'Review sample results', status: 'In Progress' },
  { id: 'demo-3', title: 'Set up the project', status: 'Completed' },
]

const board = document.querySelector<HTMLDivElement>('#board')
if (!board) throw new Error('Missing #board in index.html')

for (const status of statuses) {
  const matchingTasks = tasks.filter(task => task.status === status)
  const column = document.createElement('section')
  const heading = document.createElement('h2')
  heading.textContent = status
  column.append(heading)

  const list = document.createElement('ul')
  for (const task of matchingTasks) {
    const card = document.createElement('li')
    card.textContent = task.title
    list.append(card)
  }
  column.append(list)
  board.append(column)
}
