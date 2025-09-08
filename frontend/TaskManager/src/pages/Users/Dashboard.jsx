import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { taskAPI } from '../../services/api';
import { 
    CheckCircle, 
    Clock, 
    Plus, 
    TrendingUp, 
    Calendar,
    BarChart3,
    PieChart,
    Activity
} from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        inProgress: 0,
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
                const inProgressTasks = response.tasks.filter(task => task.status === 'in_progress').length;
                
                setStats({
                    total: totalTasks,
                    pending: pendingTasks,
                    inProgress: inProgressTasks,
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

    // Chart data
    const pieData = [
        { name: 'Completed', value: stats.done, color: '#10B981' },
        { name: 'In Progress', value: stats.inProgress, color: '#3B82F6' },
        { name: 'Pending', value: stats.pending, color: '#F59E0B' }
    ];

    const weeklyData = [
        { name: 'Mon', completed: stats.done, pending: stats.pending },
        { name: 'Tue', completed: stats.done, pending: stats.pending },
        { name: 'Wed', completed: stats.done, pending: stats.pending },
        { name: 'Thu', completed: stats.done, pending: stats.pending },
        { name: 'Fri', completed: stats.done, pending: stats.pending },
        { name: 'Sat', completed: stats.done, pending: stats.pending },
        { name: 'Sun', completed: stats.done, pending: stats.pending }
    ];

    const priorityData = (() => {
        const counts = tasks.reduce((acc, t) => {
            acc[t.priority || 'medium'] = (acc[t.priority || 'medium'] || 0) + 1;
            return acc;
        }, {});
        return [
            { name: 'High', value: counts.high || 0, color: '#EF4444' },
            { name: 'Medium', value: counts.medium || 0, color: '#F59E0B' },
            { name: 'Low', value: counts.low || 0, color: '#10B981' }
        ];
    })();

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
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-[#190019] mb-2">Dashboard</h1>
                    <p className="text-[#522B5B]/80">Welcome back! Here's what's happening with your tasks.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="glass-effect border-0 hover:scale-105 transition-transform duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#522B5B]/80">Total Tasks</p>
                                    <p className="text-3xl font-bold text-[#190019]">{stats.total}</p>
                                </div>
                                <div className="w-12 h-12 bg-gradient-to-r from-[#522B5B] to-[#854F6C] rounded-lg flex items-center justify-center">
                                    <Activity className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass-effect border-0 hover:scale-105 transition-transform duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#522B5B]/80">Pending</p>
                                    <p className="text-3xl font-bold text-[#190019]">{stats.pending}</p>
                                </div>
                                <div className="w-12 h-12 bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-lg flex items-center justify-center">
                                    <Clock className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass-effect border-0 hover:scale-105 transition-transform duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#522B5B]/80">Completed</p>
                                    <p className="text-3xl font-bold text-[#190019]">{stats.done}</p>
                                </div>
                                <div className="w-12 h-12 bg-gradient-to-r from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center">
                                    <CheckCircle className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass-effect border-0 hover:scale-105 transition-transform duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#522B5B]/80">Completion Rate</p>
                                    <p className="text-3xl font-bold text-[#190019]">
                                        {stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0}%
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] rounded-lg flex items-center justify-center">
                                    <TrendingUp className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Task Distribution Pie Chart */}
                    <Card className="glass-effect border-0">
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <PieChart className="w-5 h-5 text-[#522B5B]" />
                                <span>Task Distribution</span>
                            </CardTitle>
                            <CardDescription>Overview of your task status</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RechartsPieChart>
                                        <Pie
                                            data={pieData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={120}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </RechartsPieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex justify-center space-x-6 mt-4">
                                {pieData.map((item, index) => (
                                    <div key={index} className="flex items-center space-x-2">
                                        <div 
                                            className="w-3 h-3 rounded-full" 
                                            style={{ backgroundColor: item.color }}
                                        />
                                        <span className="text-sm text-[#522B5B]">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Weekly Progress Bar Chart */}
                    <Card className="glass-effect border-0">
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <BarChart3 className="w-5 h-5 text-[#522B5B]" />
                                <span>Weekly Progress</span>
                            </CardTitle>
                            <CardDescription>Your productivity over the past week</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={weeklyData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#DFB6B2" />
                                        <XAxis dataKey="name" stroke="#522B5B" />
                                        <YAxis stroke="#522B5B" />
                                        <Tooltip 
                                            contentStyle={{
                                                backgroundColor: '#FBE4D8',
                                                border: '1px solid #DFB6B2',
                                                borderRadius: '8px'
                                            }}
                                        />
                                        <Bar dataKey="completed" fill="#10B981" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="pending" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Tasks */}
                <Card className="glass-effect border-0">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="flex items-center space-x-2">
                                    <Calendar className="w-5 h-5 text-[#522B5B]" />
                                    <span>Recent Tasks</span>
                                </CardTitle>
                                <CardDescription>Your latest task updates</CardDescription>
                            </div>
                            <Link to="/tasks">
                                <Button variant="outline" size="sm">
                                    View All
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {tasks.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 bg-gradient-to-r from-[#DFB6B2] to-[#FBE4D8] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Plus className="w-8 h-8 text-[#522B5B]" />
                                </div>
                                <h3 className="text-lg font-semibold text-[#190019] mb-2">No tasks yet</h3>
                                <p className="text-[#522B5B]/80 mb-4">Get started by creating your first task</p>
                                <Link to="/create-tasks">
                                    <Button className="flex items-center space-x-2">
                                        <Plus className="w-4 h-4" />
                                        <span>Create Task</span>
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {tasks.map((task) => (
                                    <div 
                                        key={task._id} 
                                        className="p-4 bg-white/50 rounded-lg border border-white/20 hover:bg-white/70 transition-colors"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                                <h4 className="font-semibold text-[#190019] mb-1">
                                                    {task.title}
                                                </h4>
                                                <p className="text-sm text-[#522B5B]/80 mb-2">
                                                    {task.description || 'No description'}
                                                </p>
                                                <p className="text-xs text-[#522B5B]/60">
                                                    Created {new Date(task.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                        task.status === 'done'
                                                            ? 'bg-green-100 text-green-800'
                                                            : 'bg-yellow-100 text-yellow-800'
                                                    }`}
                                                >
                                                    {task.status}
                                                </span>
                                                <Button
                                                    onClick={() => handleStatusToggle(task._id, task.status)}
                                                    variant="outline"
                                                    size="sm"
                                                >
                                                    {task.status === 'done' ? 'Mark Pending' : 'Mark Done'}
                                                </Button>
                                                <Link to={`/view-task-details/${task._id}`}>
                                                    <Button variant="ghost" size="sm">
                                                        View
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;