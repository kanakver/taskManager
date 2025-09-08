import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { taskAPI } from '../../services/api';
import { 
    Search, 
    Filter, 
    Plus, 
    CheckCircle, 
    Clock, 
    Edit, 
    Trash2, 
    Eye,
    Calendar,
    Flag,
    MoreHorizontal
} from 'lucide-react';
import toast from 'react-hot-toast';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState({});
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        fetchTasks();
    }, [currentPage, search, statusFilter]);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const params = {
                page: currentPage,
                limit: 10,
                search: search,
                status: statusFilter
            };
            const response = await taskAPI.getTasks(params);
            setTasks(response.tasks);
            setPagination(response.pagination);
        } catch (error) {
            toast.error('Failed to fetch tasks');
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        setCurrentPage(1); // Reset to first page when searching
    };

    const handleStatusFilter = (e) => {
        setStatusFilter(e.target.value);
        setCurrentPage(1); // Reset to first page when filtering
    };

    const handleStatusToggle = async (taskId, currentStatus) => {
        try {
            const newStatus = currentStatus === 'pending' ? 'in_progress' : currentStatus === 'in_progress' ? 'done' : 'pending';
            await taskAPI.updateTask(taskId, { status: newStatus });
            toast.success('Task status updated');
            fetchTasks();
        } catch (error) {
            toast.error('Failed to update task status');
        }
    };

    const handleDelete = async (taskId) => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            setDeletingId(taskId);
            await taskAPI.deleteTask(taskId);
            toast.success('Task deleted successfully');
            fetchTasks();
        } catch (error) {
            toast.error('Failed to delete task');
        } finally {
            setDeletingId(null);
        }
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'bg-red-100 text-red-800 border-red-200';
            case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'low': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'done': return 'bg-green-100 text-green-800';
            case 'in_progress': return 'bg-blue-100 text-blue-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) {
  return (
            <div className="min-h-screen gradient-bg">
                <Navbar />
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#522B5B]"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen gradient-bg">
            <Navbar />
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-[#190019] mb-2">All Tasks</h1>
                        <p className="text-[#522B5B]/80">Manage and organize your tasks efficiently</p>
                    </div>
                    <Link to="/create-tasks">
                        <Button className="flex items-center space-x-2">
                            <Plus className="w-4 h-4" />
                            <span>Create Task</span>
                        </Button>
                    </Link>
                </div>

                {/* Search and Filter */}
                <Card className="glass-effect border-0 mb-8">
                    <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#522B5B]/60 w-4 h-4" />
                                    <Input
                                        type="text"
                                        placeholder="Search by title or description..."
                                        value={search}
                                        onChange={handleSearch}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant={statusFilter === 'all' ? 'default' : 'outline'}
                                    onClick={() => handleStatusFilter({ target: { value: 'all' } })}
                                    size="sm"
                                >
                                    All
                                </Button>
                                <Button
                                    variant={statusFilter === 'pending' ? 'default' : 'outline'}
                                    onClick={() => handleStatusFilter({ target: { value: 'pending' } })}
                                    size="sm"
                                    className="flex items-center space-x-1"
                                >
                                    <Clock className="w-3 h-3" />
                                    <span>Pending</span>
                                </Button>
                                <Button
                                    variant={statusFilter === 'in_progress' ? 'default' : 'outline'}
                                    onClick={() => handleStatusFilter({ target: { value: 'in_progress' } })}
                                    size="sm"
                                    className="flex items-center space-x-1"
                                >
                                    <Clock className="w-3 h-3" />
                                    <span>In Progress</span>
                                </Button>
                                <Button
                                    variant={statusFilter === 'done' ? 'default' : 'outline'}
                                    onClick={() => handleStatusFilter({ target: { value: 'done' } })}
                                    size="sm"
                                    className="flex items-center space-x-1"
                                >
                                    <CheckCircle className="w-3 h-3" />
                                    <span>Done</span>
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Tasks Grid */}
                {tasks.length === 0 ? (
                    <Card className="glass-effect border-0">
                        <CardContent className="text-center py-12">
                            <div className="w-16 h-16 bg-gradient-to-r from-[#DFB6B2] to-[#FBE4D8] rounded-full flex items-center justify-center mx-auto mb-4">
                                <Plus className="w-8 h-8 text-[#522B5B]" />
                            </div>
                            <h3 className="text-lg font-semibold text-[#190019] mb-2">No tasks found</h3>
                            <p className="text-[#522B5B]/80 mb-4">
                                {search || statusFilter !== 'all' 
                                    ? 'Try adjusting your search or filter criteria'
                                    : 'Get started by creating your first task'
                                }
                            </p>
                            <Link to="/create-tasks">
                                <Button className="flex items-center space-x-2">
                                    <Plus className="w-4 h-4" />
                                    <span>Create Task</span>
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {tasks.map((task) => (
                            <Card key={task._id} className="glass-effect border-0 hover:scale-105 transition-transform duration-300 group">
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <CardTitle className="text-lg text-[#190019] line-clamp-2">
                                                {task.title}
                                            </CardTitle>
                                            <CardDescription className="text-[#522B5B]/80 mt-1">
                                                {task.description || 'No description'}
                                            </CardDescription>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}
                                            >
                                                {task.status}
                                            </span>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-0">
                                    <div className="space-y-3">
                                        {/* Priority */}
                                        {task.priority && (
                                            <div className="flex items-center space-x-2">
                                                <Flag className="w-4 h-4 text-[#522B5B]/60" />
                                                <span
                                                    className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}
                                                >
                                                    {task.priority} Priority
                                                </span>
                                            </div>
                                        )}

                                        {/* Created Date */}
                                        <div className="flex items-center space-x-2 text-sm text-[#522B5B]/60">
                                            <Calendar className="w-4 h-4" />
                                            <span>Created {new Date(task.createdAt).toLocaleDateString()}</span>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center justify-between pt-3 border-t border-[#DFB6B2]/30">
                                            <div className="flex items-center space-x-2">
                                                <Button
                                                    onClick={() => handleStatusToggle(task._id, task.status)}
                                                    variant="outline"
                                                    size="sm"
                                                    className="text-xs"
                                                >
                                                    {task.status === 'pending' ? 'Mark In Progress' : task.status === 'in_progress' ? 'Mark Done' : 'Mark Pending'}
                                                </Button>
                                                <Link to={`/view-task-details/${task._id}`}>
                                                    <Button variant="ghost" size="sm">
                                                        <Eye className="w-4 h-4" />
                                                    </Button>
                                                </Link>
                                            </div>
                                            <Button
                                                onClick={() => handleDelete(task._id)}
                                                disabled={deletingId === task._id}
                                                variant="ghost"
                                                size="sm"
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                            >
                                                {deletingId === task._id ? (
                                                    <div className="w-4 h-4 border-2 border-red-300 border-t-red-600 rounded-full animate-spin" />
                                                ) : (
                                                    <Trash2 className="w-4 h-4" />
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                    <Card className="glass-effect border-0 mt-8">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-[#522B5B]/80">
                                    Showing page <span className="font-medium text-[#190019]">{currentPage}</span> of{' '}
                                    <span className="font-medium text-[#190019]">{pagination.totalPages}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={!pagination.hasPrevPage}
                                        variant="outline"
                                        size="sm"
                                    >
                                        Previous
                                    </Button>
                                    <Button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={!pagination.hasNextPage}
                                        variant="outline"
                                        size="sm"
                                    >
                                        Next
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default Tasks;