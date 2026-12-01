import { initialTasks } from './data/initialTasks';
import { useState } from 'react';
import './index.css';
import { 
  toggleTask,
  removeTask,
  calculateBlocks,
  calculateCompletedBlocks,
  calculateMinutes,
  addTasks
} from './utils/workspaceLogic';
import { StatsPanel } from './components/StatsPanel';
import { TaskList } from './components/TaskList';
import { TaskForm } from './components/TaskForm';
import 'flowbite';

function App() {
const [tasks, setTasks] = useState(initialTasks);

function handleToggle(id) {
setTasks(prevState => 
  toggleTask(prevState, id)
)
}

function handleDelete(id) {
setTasks(prevState => 
  removeTask(prevState, id)
)
}

function handleAddTasks(newTaskData){
setTasks(prevState => addTasks(prevState, newTaskData));
}

return (
  <div className="min-h-screen bg-slate-50 py-10 px-4">
    <div className="mx-auto max-w-6xl flex flex-col gap-6">
      <StatsPanel
        completedBlocks={calculateBlocks(tasks)}
        totalMinutes={calculateMinutes(tasks)}
        progress={calculateCompletedBlocks(tasks)}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-6">
          <TaskForm onAddTask={handleAddTasks} />
        </div>
      </div>
    </div>
  </div>
);
}

export default App
