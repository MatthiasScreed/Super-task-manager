import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import useTasks from "./hooks/useTasks";
import { countActiveTasks } from "./utils/helpers";

import './App.css'

function App() {
  const {
    tasks,
    filteredTasks,
    filter,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    setFilter,
  } = useTasks();

  const activeCount = countActiveTasks(tasks);
  const completedCount = tasks.filter((t) => t.completed).length;


  return (
      <div className="app">
        <div className="app-card">
          <header className="app-header">
            <h1 className="app-title">Task Manager</h1>
            <p className="app-subtitle">Reste focus. Une tâche à la fois.</p>
          </header>

          {/* Formulaire d'ajout */}
          <TaskForm onAdd={addTask} />

          {/* Barre de filtres — visible seulement s'il y a des tâches */}
          {tasks.length > 0 && (
              <FilterBar
                  activeFilter={filter}
                  onFilterChange={setFilter}
                  activeCount={activeCount}
                  completedCount={completedCount}
                  onClearCompleted={clearCompleted}
              />
          )}

          {/* Liste des tâches filtrées */}
          <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
          />
        </div>
      </div>

  )
}

export default App
