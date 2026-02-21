
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useMutation } from '@tanstack/react-query';
import { 
  User as UserIcon, 
  Mail,
  RefreshCw,
  Save,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import api from '../../api/client';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const SettingsPage: React.FC = () => {
  const { user, updateUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  const mutation = useMutation({
    mutationFn: (data: ProfileFormValues) => api.put('/auth/profile', data),
    onSuccess: (response) => {
      updateUser(response.data.user || response.data);
      alert('Profile updated successfully!');
    },
    onError: (error: any) => {
      console.error('Profile update error:', error);
      alert(`Failed to update profile: ${error.response?.data?.message || error.message || 'Unknown error'}`);
    }
  });

  const onSubmit = (data: ProfileFormValues) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account information and preferences.</p>
      </header>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center space-x-2">
          <UserIcon size={18} className="text-indigo-600" />
          <h3 className="font-bold text-slate-800">Profile Information</h3>
        </div>
        
        <div className="p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="flex flex-col items-center mb-8">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-3xl font-bold text-indigo-700 border-4 border-white shadow-md">
                  {user?.name?.[0] || 'U'}
                </div>
                <div className="absolute -bottom-1 -right-1 p-1.5 bg-emerald-500 rounded-full border-2 border-white shadow-sm text-white">
                  <CheckCircle2 size={14} />
                </div>
              </div>
              <p className="mt-3 text-sm font-medium text-slate-500">Personal Account</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center">
                  <UserIcon size={14} className="mr-1" /> Full Name
                </label>
                <input 
                  type="text" 
                  {...register('name')}
                  className={`w-full px-4 py-2.5 rounded-lg border focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all ${
                    errors.name ? 'border-rose-300 bg-rose-50' : 'border-slate-200 focus:border-indigo-500'
                  }`}
                  placeholder="Your full name"
                />
                {errors.name && <p className="text-rose-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center">
                  <Mail size={14} className="mr-1" /> Email Address
                </label>
                <input 
                  type="email" 
                  {...register('email')}
                  className={`w-full px-4 py-2.5 rounded-lg border focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all ${
                    errors.email ? 'border-rose-300 bg-rose-50' : 'border-slate-200 focus:border-indigo-500'
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                disabled={mutation.isPending}
                className="w-full md:w-auto px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {mutation.isPending ? (
                  <RefreshCw size={18} className="animate-spin" />
                ) : (
                  <Save size={18} />
                )}
                <span>Update Profile</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex items-start space-x-4">
        <div className="p-2 bg-white rounded-lg border border-slate-200 text-slate-400">
          <RefreshCw size={20} />
        </div>
        <div>
          <h4 className="font-bold text-slate-800">Automatic Sync</h4>
          <p className="text-sm text-slate-500 leading-relaxed">
            Your profile changes are automatically synchronized across all your devices. 
            We use secure encryption to ensure your personal data remains private.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
