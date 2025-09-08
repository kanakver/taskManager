import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ManageTasks = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to tasks page
        navigate('/tasks', { replace: true });
    }, [navigate]);

    return null;
};

export default ManageTasks;