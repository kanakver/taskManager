import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { taskAPI } from '../../services/api';
import toast from 'react-hot-toast';

const ViewTaskDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending'
    });
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        fetchTask();
    }, [id]);

    const fetchTask = async () => {
        try {
            setLoading(true);
            const response = await taskAPI.getTask(id);
            setTask(response);
            setFormData({
                title: response.title,
                description: response.description || '',
                status: response.status
            });
        } catch (error) {
            toast.error('Failed to fetch task details');
            console.error('Error fetching task:', error);
            navigate('/tasks');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = async () => {
        if (!formData.title.trim()) {
            toast.error('Title is required');
            return;
        }

        setSaving(true);
        try {
            await taskAPI.updateTask(id, formData);
            toast.success('Task updated successfully!');
            setEditing(false);
            fetchTask();
        } catch (error) {
            toast.error('Failed to update task');
            console.error('Error updating task:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        setDeleting(true);
        try {
            await taskAPI.deleteTask(id);
            toast.success('Task deleted successfully!');
            navigate('/tasks');
        } catch (error) {
            toast.error('Failed to delete task');
            console.error('Error deleting task:', error);
        } finally {
            setDeleting(false);
        }
    };

    const handleStatusToggle = async () => {
        const newStatus = formData.status === 'pending' ? 'done' : 'pending';
        setFormData({ ...formData, status: newStatus });
        
        try {
            await taskAPI.updateTask(id, { status: newStatus });
            toast.success('Task status updated!');
            fetchTask();
        } catch (error) {
            toast.error('Failed to update task status');
            console.error('Error updating task status:', error);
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

    if (!task) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="max-w-3xl mx-auto py-6 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900">Task not found</h1>
                        <Link to="/tasks" className="text-blue-600 hover:text-blue-500">
                            Back to tasks
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-3xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="mb-6">
                        <Link
                            to="/tasks"
                            className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                        >
                            ← Back to tasks
                        </Link>
                    </div>

                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <div className="flex justify-between items-start">
                                <h1 className="text-2xl font-bold text-gray-900">
                                    {editing ? 'Edit Task' : 'Task Details'}
                                </h1>
                                <div className="flex space-x-2">
                                    {!editing ? (
                                        <>
                                            <button
                                                onClick={() => setEditing(true)}
                                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={handleStatusToggle}
                                                className={`px-4 py-2 rounded-md text-sm font-medium ${
                                                    task.status === 'done'
                                                        ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                                                        : 'bg-green-100 text-green-800 hover:bg-green-200'
                                                }`}
                                            >
                                                {task.status === 'done' ? 'Mark Pending' : 'Mark Done'}
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                onClick={() => setEditing(false)}
                                                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={handleSave}
                                                disabled={saving}
                                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50"
                                            >
                                                {saving ? 'Saving...' : 'Save'}
                                            </button>
                                        </>
                                    )}
                                    <button
                                        onClick={handleDelete}
                                        disabled={deleting}
                                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50"
                                    >
                                        {deleting ? 'Deleting...' : 'Delete'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-6 space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Title
                                </label>
                                {editing ? (
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    />
                                ) : (
                                    <p className="text-lg text-gray-900">{task.title}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Description
                                </label>
                                {editing ? (
                                    <textarea
                                        name="description"
                                        rows={4}
                                        value={formData.description}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    />
                                ) : (
                                    <p className="text-gray-900 whitespace-pre-wrap">
                                        {task.description || 'No description provided'}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Status
                                </label>
                                {editing ? (
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="done">Done</option>
                                    </select>
                                ) : (
                                    <span
                                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                            task.status === 'done'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                        }`}
                                    >
                                        {task.status}
                                    </span>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Created At
                                </label>
                                <p className="text-gray-900">
                                    {new Date(task.createdAt).toLocaleString()}
                                </p>
                            </div>

                            {task.updatedAt && task.updatedAt !== task.createdAt && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Last Updated
                                    </label>
                                    <p className="text-gray-900">
                                        {new Date(task.updatedAt).toLocaleString()}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewTaskDetails;