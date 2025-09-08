import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { taskAPI } from '../../services/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        done: 0
    });

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await taskAPI.getTasks({ limit: 5 });
            setTasks(response.tasks);
            
            // Use stats from API response
            if (response.stats) {
                setStats(response.stats);
            } else {
                // Fallback to calculating from current page
                const totalTasks = response.pagination.totalTasks;
                const pendingTasks = response.tasks.filter(task => task.status === 'pending').length;
                const doneTasks = response.tasks.filter(task => task.status === 'done').length;
                
                setStats({
                    total: totalTasks,
                    pending: pendingTasks,
                    done: doneTasks
                });
            }
        } catch (error) {
            toast.error('Failed to fetch tasks');
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusToggle = async (taskId, currentStatus) => {
        try {
            const newStatus = currentStatus === 'pending' ? 'done' : 'pending';
            await taskAPI.updateTask(taskId, { status: newStatus });
            toast.success('Task status updated');
            fetchTasks();
        } catch (error) {
            toast.error('Failed to update task status');
        }
    };

    if (loading) {
  return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
                    
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                                            <span className="text-white font-bold">T</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Total Tasks
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {stats.total}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                                            <span className="text-white font-bold">P</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Pending Tasks
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {stats.pending}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                                            <span className="text-white font-bold">D</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Completed Tasks
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {stats.done}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Tasks */}
                    <div className="bg-white shadow overflow-hidden sm:rounded-md">
                        <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                            <h3 className="text-lg leading-6 font-medium text-gray-900">
                                Recent Tasks
                            </h3>
                            <Link
                                to="/tasks"
                                className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                            >
                                View all tasks
                            </Link>
                        </div>
                        <ul className="divide-y divide-gray-200">
                            {tasks.length === 0 ? (
                                <li className="px-4 py-5 sm:px-6">
                                    <div className="text-center text-gray-500">
                                        No tasks found. <Link to="/create-tasks" className="text-blue-600 hover:text-blue-500">Create your first task</Link>
                                    </div>
                                </li>
                            ) : (
                                tasks.map((task) => (
                                    <li key={task._id} className="px-4 py-4 sm:px-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                                <h4 className="text-sm font-medium text-gray-900">
                                                    {task.title}
                                                </h4>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    {task.description || 'No description'}
                                                </p>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    Created: {new Date(task.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span
                                                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                        task.status === 'done'
                                                            ? 'bg-green-100 text-green-800'
                                                            : 'bg-yellow-100 text-yellow-800'
                                                    }`}
                                                >
                                                    {task.status}
                                                </span>
                                                <button
                                                    onClick={() => handleStatusToggle(task._id, task.status)}
                                                    className={`px-3 py-1 text-xs font-medium rounded-md ${
                                                        task.status === 'done'
                                                            ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                                                            : 'bg-green-100 text-green-800 hover:bg-green-200'
                                                    }`}
                                                >
                                                    {task.status === 'done' ? 'Mark Pending' : 'Mark Done'}
                                                </button>
                                                <Link
                                                    to={`/view-task-details/${task._id}`}
                                                    className="text-blue-600 hover:text-blue-500 text-sm"
                                                >
                                                    View
                                                </Link>
                                            </div>
                                        </div>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-8">
                        <div className="flex space-x-4">
                            <Link
                                to="/create-tasks"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                            >
                                Create New Task
                            </Link>
                            <Link
                                to="/tasks"
                                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                            >
                                View All Tasks
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;