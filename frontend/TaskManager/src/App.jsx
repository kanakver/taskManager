import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Auth/Login'
import SignUp from './pages/Auth/SignUp'
import Dashboard from './pages/Users/Dashboard'
import ManageTasks from './pages/Users/ManageTasks'
import CreateTasks from './pages/Users/CreateTasks'
import Tasks from './pages/Users/Tasks'
import ViewTaskDetails from './pages/Users/ViewTaskDetails'

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/manage-tasks" element={
            <ProtectedRoute>
              <ManageTasks />
            </ProtectedRoute>
          } />
          <Route path="/create-tasks" element={
            <ProtectedRoute>
              <CreateTasks />
            </ProtectedRoute>
          } />
          <Route path="/tasks" element={
            <ProtectedRoute>
              <Tasks />
            </ProtectedRoute>
          } />
          <Route path="/view-task-details/:id" element={
            <ProtectedRoute>
              <ViewTaskDetails />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App