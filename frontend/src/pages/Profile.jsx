import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema } from '../utils/validationSchemas';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { User } from 'lucide-react';

const Profile = () => {
    const [loading, setLoading] = useState(false);
    const { user, updateUser } = useAuth();
    const { success, error: showError } = useToast();

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm({
        resolver: zodResolver(profileSchema),
    });

    useEffect(() => {
        if (user) {
            setValue('name', user.name);
            setValue('email', user.email);
        }
    }, [user, setValue]);

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            const updateData = {
                name: data.name,
                email: data.email,
            };

            if (data.password) {
                updateData.password = data.password;
            }

            const response = await authService.updateProfile(updateData);
            updateUser(response.data);
            success('Profile updated successfully!');
        } catch (err) {
            showError(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            <Navbar />
            <div className="container-custom py-8">
                <div className="max-w-2xl mx-auto">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">Profile Settings</h1>
                        <p className="text-slate-600">Manage your account information</p>
                    </div>

                    <Card>
                        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-200">
                            <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center">
                                <User size={32} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-slate-900">{user?.name}</h2>
                                <p className="text-slate-600">{user?.email}</p>
                            </div>
                        </div>

                        {message.text && (
                            <div className={`mb-4 p-4 rounded-lg ${message.type === 'success'
                                ? 'bg-green-50 border border-green-200 text-green-700'
                                : 'bg-red-50 border border-red-200 text-red-700'
                                }`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Input
                                label="Full Name"
                                {...register('name')}
                                error={errors.name?.message}
                            />

                            <Input
                                label="Email Address"
                                type="email"
                                {...register('email')}
                                error={errors.email?.message}
                            />

                            <Input
                                label="New Password (leave blank to keep current)"
                                type="password"
                                {...register('password')}
                                error={errors.password?.message}
                                placeholder="••••••••"
                            />

                            <Button type="submit" loading={loading} className="w-full">
                                Update Profile
                            </Button>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Profile;
