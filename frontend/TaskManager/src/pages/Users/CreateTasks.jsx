import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { taskAPI } from '../../services/api';
import { 
    Plus, 
    Save, 
    ArrowLeft, 
    FileText, 
    Flag, 
    Calendar,
    AlertCircle,
    CheckCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const CreateTasks = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium'
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.title.trim()) {
            toast.error('Title is required');
            return;
        }

        setLoading(true);

        try {
            await taskAPI.createTask(formData);
            toast.success('Task created successfully!');
            navigate('/tasks');
        } catch (error) {
            toast.error('Failed to create task');
            console.error('Error creating task:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen gradient-bg">
            <Navbar />
            <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center space-x-4 mb-4">
                        <Button
                            variant="ghost"
                            onClick={() => navigate('/tasks')}
                            className="flex items-center space-x-2 text-[#522B5B] hover:text-[#2B124C]"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back to Tasks</span>
                        </Button>
                    </div>
                    <h1 className="text-4xl font-bold text-[#190019] mb-2">Create New Task</h1>
                    <p className="text-[#522B5B]/80">Add a new task to your task list and stay organized</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form */}
                    <div className="lg:col-span-2">
                        <Card className="glass-effect border-0">
                            <CardHeader>
                                <CardTitle className="flex items-center space-x-2">
                                    <Plus className="w-5 h-5 text-[#522B5B]" />
                                    <span>Task Details</span>
                                </CardTitle>
                                <CardDescription>
                                    Fill in the details for your new task
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <label htmlFor="title" className="text-sm font-medium text-[#190019] flex items-center space-x-2">
                                            <FileText className="w-4 h-4" />
                                            <span>Task Title *</span>
                                        </label>
                                        <Input
                                            id="title"
                                            name="title"
                                            required
                                            value={formData.title}
                                            onChange={handleChange}
                                            placeholder="Enter a descriptive title for your task"
                                            className="text-lg"
                                        />
                                        {formData.title && formData.title.length < 3 && (
                                            <p className="text-xs text-red-500 flex items-center space-x-1">
                                                <AlertCircle className="w-3 h-3" />
                                                <span>Title must be at least 3 characters long</span>
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="description" className="text-sm font-medium text-[#190019]">
                                            Description
                                        </label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            rows={4}
                                            value={formData.description}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg border-2 border-[#DFB6B2] focus:border-[#522B5B] focus:ring-2 focus:ring-[#522B5B]/20 transition-all duration-300 bg-white/50 resize-none"
                                            placeholder="Add more details about your task (optional)"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label htmlFor="status" className="text-sm font-medium text-[#190019] flex items-center space-x-2">
                                                <CheckCircle className="w-4 h-4" />
                                                <span>Status</span>
                                            </label>
                                            <select
                                                id="status"
                                                name="status"
                                                value={formData.status}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border-2 border-[#DFB6B2] focus:border-[#522B5B] focus:ring-2 focus:ring-[#522B5B]/20 transition-all duration-300 bg-white/50"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="done">Done</option>
                                            </select>
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="priority" className="text-sm font-medium text-[#190019] flex items-center space-x-2">
                                                <Flag className="w-4 h-4" />
                                                <span>Priority</span>
                                            </label>
                                            <select
                                                id="priority"
                                                name="priority"
                                                value={formData.priority}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border-2 border-[#DFB6B2] focus:border-[#522B5B] focus:ring-2 focus:ring-[#522B5B]/20 transition-all duration-300 bg-white/50"
                                            >
                                                <option value="low">Low Priority</option>
                                                <option value="medium">Medium Priority</option>
                                                <option value="high">High Priority</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex justify-end space-x-4 pt-6 border-t border-[#DFB6B2]/30">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => navigate('/tasks')}
                                            className="flex items-center space-x-2"
                                        >
                                            <ArrowLeft className="w-4 h-4" />
                                            <span>Cancel</span>
                                        </Button>
                                        <Button
                                            type="submit"
                                            disabled={loading || formData.title.length < 3}
                                            className="flex items-center space-x-2"
                                        >
                                            {loading ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    <span>Creating...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Save className="w-4 h-4" />
                                                    <span>Create Task</span>
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Tips Sidebar */}
                    <div className="space-y-6">
                        <Card className="glass-effect border-0">
                            <CardHeader>
                                <CardTitle className="text-lg text-[#190019]">💡 Tips</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-start space-x-3">
                                    <div className="w-2 h-2 bg-[#522B5B] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-sm text-[#522B5B]/80">
                                        Use clear, descriptive titles that help you quickly identify the task
                                    </p>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <div className="w-2 h-2 bg-[#522B5B] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-sm text-[#522B5B]/80">
                                        Add detailed descriptions to provide context and requirements
                                    </p>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <div className="w-2 h-2 bg-[#522B5B] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-sm text-[#522B5B]/80">
                                        Set appropriate priorities to help you focus on what matters most
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="glass-effect border-0">
                            <CardHeader>
                                <CardTitle className="text-lg text-[#190019]">📊 Quick Stats</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-[#522B5B]/80">Character Count</span>
                                        <span className="text-sm font-medium text-[#190019]">
                                            {formData.title.length}/100
                                        </span>
                                    </div>
                                    <div className="w-full bg-[#DFB6B2]/30 rounded-full h-2">
                                        <div 
                                            className="bg-gradient-to-r from-[#522B5B] to-[#854F6C] h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${Math.min((formData.title.length / 100) * 100, 100)}%` }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-[#522B5B]/80">Description Length</span>
                                        <span className="text-sm font-medium text-[#190019]">
                                            {formData.description.length} characters
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateTasks;