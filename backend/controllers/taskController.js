const Task = require('../models/Tasks');

// Create a new task
const createTask = async (req, res) => {
    try {
        const { title, description, status = 'pending', priority } = req.body;
        const userId = req.user.id;

        const task = await Task.create({
            title,
            description,
            status,
            ...(priority ? { priority } : {}),
            assignedTo: userId
        });

        res.status(201).json({
            message: 'Task created successfully',
            task
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get all tasks for the authenticated user
const getTasks = async (req, res) => {
    try {
        const userId = req.user.id;
        const { page = 1, limit = 10, search = '', status = '' } = req.query;

        // Build query
        let query = { assignedTo: userId };
        
        // Add search functionality
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // Add status filter
        if (status && status !== 'all') {
            query.status = status;
        }

        // Calculate pagination
        const skip = (page - 1) * limit;

        const tasks = await Task.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const totalTasks = await Task.countDocuments(query);
        const totalPages = Math.ceil(totalTasks / limit);

        // Get stats for all tasks (not filtered)
        const allTasksQuery = { assignedTo: userId };
        const totalPending = await Task.countDocuments({ ...allTasksQuery, status: 'pending' });
        const totalInProgress = await Task.countDocuments({ ...allTasksQuery, status: 'in_progress' });
        const totalDone = await Task.countDocuments({ ...allTasksQuery, status: 'done' });
        const totalAll = await Task.countDocuments(allTasksQuery);

        res.json({
            tasks,
            pagination: {
                currentPage: parseInt(page),
                totalPages,
                totalTasks,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            },
            stats: {
                total: totalAll,
                pending: totalPending,
                inProgress: totalInProgress,
                done: totalDone
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Get a single task
const getTask = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const task = await Task.findOne({ _id: id, assignedTo: userId });
        
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Update a task
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const { title, description, status, progress, priority } = req.body;

        const task = await Task.findOne({ _id: id, assignedTo: userId });
        
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Update fields
        if (title) task.title = title;
        if (description !== undefined) task.description = description;
        if (priority) task.priority = priority;
        
        // Handle progress and status updates
        if (progress !== undefined) {
            task.progress = Math.max(0, Math.min(100, progress));
            
            // Auto-update status based on progress
            if (task.progress === 0) {
                task.status = 'pending';
            } else if (task.progress > 0 && task.progress < 100) {
                task.status = 'in_progress';
            } else if (task.progress === 100) {
                task.status = 'done';
            }
        }
        
        if (status) task.status = status;

        const updatedTask = await task.save();

        res.json({
            message: 'Task updated successfully',
            task: updatedTask
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

// Delete a task
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const task = await Task.findOne({ _id: id, assignedTo: userId });
        
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await Task.findByIdAndDelete(id);

        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask
};
