import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';
import { 
    Home, 
    CheckSquare, 
    Plus, 
    User, 
    LogOut, 
    Menu, 
    X,
    Settings,
    BarChart3
} from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/tasks', label: 'Tasks', icon: CheckSquare },
        { path: '/create-tasks', label: 'Create', icon: Plus },
        { path: '/profile', label: 'Profile', icon: User },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="glass-effect border-b border-white/20 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link to="/dashboard" className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-[#522B5B] to-[#854F6C] rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">T</span>
                            </div>
                            <h1 className="text-xl font-bold text-[#190019] hidden sm:block">
                                Task Manager
                            </h1>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                                        isActive(item.path)
                                            ? 'bg-gradient-to-r from-[#522B5B] to-[#854F6C] text-white shadow-lg'
                                            : 'text-[#522B5B] hover:bg-[#DFB6B2]/20 hover:text-[#2B124C]'
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* User Menu */}
                    <div className="flex items-center space-x-4">
                        <div className="hidden sm:flex items-center space-x-3">
                            <div className="text-right">
                                <p className="text-sm font-medium text-[#190019]">{user?.name}</p>
                                <p className="text-xs text-[#522B5B]/60">{user?.email}</p>
                            </div>
                            <div className="w-8 h-8 bg-gradient-to-r from-[#DFB6B2] to-[#FBE4D8] rounded-full flex items-center justify-center">
                                <span className="text-[#522B5B] font-semibold text-sm">
                                    {user?.name?.charAt(0)}
                                </span>
                            </div>
                        </div>

                        <Button
                            onClick={handleLogout}
                            variant="outline"
                            size="sm"
                            className="hidden sm:flex items-center space-x-2"
                        >
                            <LogOut className="w-4 h-4" />
                            <span>Logout</span>
                        </Button>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 rounded-lg text-[#522B5B] hover:bg-[#DFB6B2]/20"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-white/20">
                        <div className="space-y-2">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                                            isActive(item.path)
                                                ? 'bg-gradient-to-r from-[#522B5B] to-[#854F6C] text-white'
                                                : 'text-[#522B5B] hover:bg-[#DFB6B2]/20'
                                        }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                            <div className="pt-4 border-t border-white/20">
                                <div className="flex items-center space-x-3 px-4 py-3">
                                    <div className="w-8 h-8 bg-gradient-to-r from-[#DFB6B2] to-[#FBE4D8] rounded-full flex items-center justify-center">
                                        <span className="text-[#522B5B] font-semibold text-sm">
                                            {user?.name?.charAt(0)}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-[#190019]">{user?.name}</p>
                                        <p className="text-xs text-[#522B5B]/60">{user?.email}</p>
                                    </div>
                                </div>
                                <Button
                                    onClick={handleLogout}
                                    variant="outline"
                                    className="w-full mt-2 flex items-center justify-center space-x-2"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span>Logout</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
