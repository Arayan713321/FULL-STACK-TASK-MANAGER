import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskSchema } from '../utils/validationSchemas';
import { taskService } from '../services/taskService';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import Modal from '../components/Modal';
import Input from '../components/Input';
import Button from '../components/Button';
import { Plus, Search, Filter } from 'lucide-react';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [filters, setFilters] = useState({ status: '', priority: '', search: '' });

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
    } = useForm({
        resolver: zodResolver(taskSchema),
    });

    useEffect(() => {
        fetchTasks();
    }, [filters]);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await taskService.getTasks(filters);
            setTasks(response.data);
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            if (editingTask) {
                await taskService.updateTask(editingTask._id, data);
            } else {
                await taskService.createTask(data);
            }
            fetchTasks();
            handleCloseModal();
        } catch (error) {
            console.error('Failed to save task:', error);
        }
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setValue('title', task.title);
        setValue('description', task.description || '');
        setValue('status', task.status);
        setValue('priority', task.priority);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await taskService.deleteTask(id);
                fetchTasks();
            } catch (error) {
                console.error('Failed to delete task:', error);
            }
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTask(null);
        reset();
    };

    const handleFilterChange = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            <Navbar />

            <div className="container-custom py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">My Tasks</h1>
                    <p className="text-slate-600">Organize and track your tasks efficiently</p>
                </div>

                {/* Filters and Search */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="input pl-10 w-full"
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2">
                        <select
                            className="input"
                            value={filters.status}
                            onChange={(e) => handleFilterChange('status', e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value="todo">To Do</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>

                        <select
                            className="input"
                            value={filters.priority}
                            onChange={(e) => handleFilterChange('priority', e.target.value)}
                        >
                            <option value="">All Priority</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>

                        <Button onClick={() => setIsModalOpen(true)} className="whitespace-nowrap">
                            <Plus size={20} className="inline mr-1" />
                            New Task
                        </Button>
                    </div>
                </div>

                {/* Task Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                        <div className="text-sm text-blue-600 font-medium mb-1">To Do</div>
                        <div className="text-3xl font-bold text-blue-700">
                            {tasks.filter((t) => t.status === 'todo').length}
                        </div>
                    </div>
                    <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
                        <div className="text-sm text-yellow-600 font-medium mb-1">In Progress</div>
                        <div className="text-3xl font-bold text-yellow-700">
                            {tasks.filter((t) => t.status === 'in-progress').length}
                        </div>
                    </div>
                    <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                        <div className="text-sm text-green-600 font-medium mb-1">Completed</div>
                        <div className="text-3xl font-bold text-green-700">
                            {tasks.filter((t) => t.status === 'completed').length}
                        </div>
                    </div>
                </div>

                {/* Tasks List */}
                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                    </div>
                ) : tasks.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-slate-400 mb-4">
                            <Filter size={64} className="mx-auto" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-700 mb-2">No tasks found</h3>
                        <p className="text-slate-500 mb-4">Create your first task to get started!</p>
                        <Button onClick={() => setIsModalOpen(true)}>
                            <Plus size={20} className="inline mr-1" />
                            Create Task
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tasks.map((task) => (
                            <TaskCard
                                key={task._id}
                                task={task}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Task Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingTask ? 'Edit Task' : 'Create New Task'}
            >
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Input
                        label="Title"
                        {...register('title')}
                        error={errors.title?.message}
                        placeholder="Enter task title"
                    />

                    <div className="mb-4">
                        <label className="label">Description</label>
                        <textarea
                            {...register('description')}
                            className="input min-h-[100px] resize-none"
                            placeholder="Enter task description (optional)"
                        />
                        {errors.description && (
                            <p className="error-text">{errors.description.message}</p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label className="label">Status</label>
                        <select {...register('status')} className="input">
                            <option value="todo">To Do</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    <div className="mb-6">
                        <label className="label">Priority</label>
                        <select {...register('priority')} className="input">
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div className="flex gap-3">
                        <Button type="submit" className="flex-1">
                            {editingTask ? 'Update Task' : 'Create Task'}
                        </Button>
                        <Button type="button" variant="secondary" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Dashboard;
