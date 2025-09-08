import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { User, Mail, Camera, Save, Edit3, X } from 'lucide-react';
import { authAPI, taskAPI } from '../../services/api';
import toast from 'react-hot-toast';

const Profile = () => {
    const { user, setUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        profileImageUrl: ''
    });
    const [stats, setStats] = useState({ total: 0, done: 0, pending: 0, inProgress: 0 });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                profileImageUrl: user.profileImageUrl || ''
            });
            // Fetch account statistics
            (async () => {
                try {
                    const response = await taskAPI.getTasks({ limit: 1 });
                    if (response?.stats) {
                        setStats(response.stats);
                    }
                } catch (e) {
                    // ignore stats errors silently
                }
            })();
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = async () => {
        if (!formData.name.trim()) {
            toast.error('Name is required');
            return;
        }

        setLoading(true);
        try {
            const response = await authAPI.updateProfile(formData);
            setUser(response);
            toast.success('Profile updated successfully!');
            setIsEditing(false);
        } catch (error) {
            toast.error('Failed to update profile');
            console.error('Error updating profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            name: user.name || '',
            email: user.email || '',
            profileImageUrl: user.profileImageUrl || ''
        });
        setIsEditing(false);
    };

    if (!user) {
        return (
            <div className="min-h-screen gradient-bg flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#522B5B]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen gradient-bg">
            <Navbar />
            <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-[#190019] mb-2">Profile Settings</h1>
                    <p className="text-[#522B5B]/80">Manage your account information and preferences</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Picture & Basic Info */}
                    <div className="lg:col-span-1">
                        <Card className="glass-effect border-0">
                            <CardHeader className="text-center">
                                <div className="relative mx-auto w-32 h-32 mb-4">
                                    {user.profileImageUrl ? (
                                        <img
                                            src={user.profileImageUrl}
                                            alt="Profile"
                                            className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-r from-[#522B5B] to-[#854F6C] rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                                            <span className="text-4xl font-bold text-white">
                                                {user.name?.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                    <button className="absolute bottom-2 right-2 w-8 h-8 bg-[#522B5B] text-white rounded-full flex items-center justify-center hover:bg-[#2B124C] transition-colors">
                                        <Camera className="w-4 h-4" />
                                    </button>
                                </div>
                                <CardTitle className="text-2xl text-[#190019]">{user.name}</CardTitle>
                                <CardDescription className="text-[#522B5B]">{user.email}</CardDescription>
                            </CardHeader>
                            <CardContent className="text-center">
                                <div className="space-y-2 text-sm text-[#522B5B]/80">
                                    <p>Member since {new Date(user.createdAt).toLocaleDateString()}</p>
                                    <p>Last updated {new Date(user.updatedAt).toLocaleDateString()}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Profile Form */}
                    <div className="lg:col-span-2">
                        <Card className="glass-effect border-0">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-2xl text-[#190019]">Personal Information</CardTitle>
                                        <CardDescription className="text-[#522B5B]">
                                            Update your account details
                                        </CardDescription>
                                    </div>
                                    {!isEditing ? (
                                        <Button
                                            onClick={() => setIsEditing(true)}
                                            variant="outline"
                                            className="flex items-center space-x-2"
                                        >
                                            <Edit3 className="w-4 h-4" />
                                            <span>Edit</span>
                                        </Button>
                                    ) : (
                                        <div className="flex space-x-2">
                                            <Button
                                                onClick={handleCancel}
                                                variant="outline"
                                                size="sm"
                                                className="flex items-center space-x-2"
                                            >
                                                <X className="w-4 h-4" />
                                                <span>Cancel</span>
                                            </Button>
                                            <Button
                                                onClick={handleSave}
                                                disabled={loading}
                                                size="sm"
                                                className="flex items-center space-x-2"
                                            >
                                                <Save className="w-4 h-4" />
                                                <span>{loading ? 'Saving...' : 'Save'}</span>
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[#190019] flex items-center space-x-2">
                                            <User className="w-4 h-4" />
                                            <span>Full Name</span>
                                        </label>
                                        {isEditing ? (
                                            <Input
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Enter your full name"
                                            />
                                        ) : (
                                            <div className="p-3 bg-[#FBE4D8]/50 rounded-lg text-[#190019]">
                                                {user.name}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[#190019] flex items-center space-x-2">
                                            <Mail className="w-4 h-4" />
                                            <span>Email Address</span>
                                        </label>
                                        {isEditing ? (
                                            <Input
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="Enter your email"
                                            />
                                        ) : (
                                            <div className="p-3 bg-[#FBE4D8]/50 rounded-lg text-[#190019]">
                                                {user.email}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[#190019]">
                                        Profile Image URL
                                    </label>
                                    {isEditing ? (
                                        <Input
                                            name="profileImageUrl"
                                            value={formData.profileImageUrl}
                                            onChange={handleChange}
                                            placeholder="Enter image URL"
                                        />
                                    ) : (
                                        <div className="p-3 bg-[#FBE4D8]/50 rounded-lg text-[#190019]">
                                            {user.profileImageUrl || 'No image URL provided'}
                                        </div>
                                    )}
                                </div>

                                {!isEditing && (
                                    <div className="pt-6 border-t border-[#DFB6B2]/30">
                                        <h3 className="text-lg font-semibold text-[#190019] mb-4">Account Statistics</h3>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            <div className="text-center p-4 bg-gradient-to-r from-[#DFB6B2] to-[#FBE4D8] rounded-lg">
                                                <div className="text-2xl font-bold text-[#522B5B]">{stats.total}</div>
                                                <div className="text-sm text-[#522B5B]/80">Total Tasks</div>
                                            </div>
                                            <div className="text-center p-4 bg-gradient-to-r from-[#DFB6B2] to-[#FBE4D8] rounded-lg">
                                                <div className="text-2xl font-bold text-[#522B5B]">{stats.done}</div>
                                                <div className="text-sm text-[#522B5B]/80">Completed</div>
                                            </div>
                                            <div className="text-center p-4 bg-gradient-to-r from-[#DFB6B2] to-[#FBE4D8] rounded-lg">
                                                <div className="text-2xl font-bold text-[#522B5B]">{stats.pending}</div>
                                                <div className="text-sm text-[#522B5B]/80">Pending</div>
                                            </div>
                                            <div className="text-center p-4 bg-gradient-to-r from-[#DFB6B2] to-[#FBE4D8] rounded-lg">
                                                <div className="text-2xl font-bold text-[#522B5B]">{stats.inProgress}</div>
                                                <div className="text-sm text-[#522B5B]/80">In Progress</div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
