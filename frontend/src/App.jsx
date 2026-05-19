import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { Activity, LogOut } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/tasks` : 'http://localhost:5000/tasks';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return children;
};

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(API_URL);
        setTasks(res.data);
      } catch (error) {
        console.error('Error fetching tasks', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const addTask = async (taskData) => {
    try {
      const res = await axios.post(API_URL, taskData);
      setTasks([res.data, ...tasks]);
    } catch (error) {
      console.error('Error adding task', error);
    }
  };

  const toggleComplete = async (id, completed) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, { completed });
      setTasks(tasks.map(task => task._id === id ? res.data : task));
    } catch (error) {
      console.error('Error updating task', error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      console.error('Error deleting task', error);
    }
  };

  const totalTasks = tasks.length;
  const highPriority = tasks.filter(t => t.priority === 'High').length;
  const mediumPriority = tasks.filter(t => t.priority === 'Medium').length;
  const lowPriority = tasks.filter(t => t.priority === 'Low').length;
  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <div className="min-h-screen bg-base-200 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 bg-base-100 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <Activity size={40} className="text-error" />
            <div>
              <h1 className="text-2xl font-bold">Obstetric Triage</h1>
              <p className="text-sm text-base-content/70">Welcome, {user?.displayName || 'Provider'}</p>
            </div>
          </div>
          
          <button 
            className="btn btn-outline btn-error rounded-full"
            onClick={logout}
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </header>

        <TaskForm addTask={addTask} />

        <div className="flex flex-wrap gap-2 mb-6">
          <div className={`badge badge-lg cursor-pointer p-4 ${filter === 'All' ? 'badge-neutral' : 'badge-ghost'}`} onClick={() => setFilter('All')}>
            Total: {totalTasks}
          </div>
          <div className={`badge badge-lg cursor-pointer p-4 badge-error ${filter === 'High' ? '' : 'badge-outline'}`} onClick={() => setFilter('High')}>
            High: {highPriority}
          </div>
          <div className={`badge badge-lg cursor-pointer p-4 badge-warning ${filter === 'Medium' ? '' : 'badge-outline'}`} onClick={() => setFilter('Medium')}>
            Medium: {mediumPriority}
          </div>
          <div className={`badge badge-lg cursor-pointer p-4 badge-success ${filter === 'Low' ? '' : 'badge-outline'}`} onClick={() => setFilter('Low')}>
            Low: {lowPriority}
          </div>
          <div className="badge badge-lg p-4 ml-auto badge-ghost">
            Completed: {completedTasks}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center p-12">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        ) : (
          <TaskList 
            tasks={tasks} 
            toggleComplete={toggleComplete} 
            deleteTask={deleteTask}
            filter={filter}
          />
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-center" />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
