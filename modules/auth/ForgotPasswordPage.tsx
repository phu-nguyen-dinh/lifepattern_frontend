
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, Mail, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import api from '../../api/client';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/auth/forgot-password', { email });
      setSubmitted(true);
    } catch (err) {
      setError('Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="mb-12 flex flex-col items-center">
        <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-xl mb-4">
          <BrainCircuit size={40} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">LifePattern AI</h1>
      </div>

      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        {!submitted ? (
          <div className="p-8 md:p-12 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-900">Reset Password</h2>
              <p className="text-slate-500">Enter your email and we'll send you a link to reset your password.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-rose-50 text-rose-700 rounded-lg text-sm font-medium border border-rose-100 text-center">
                  {error}
                </div>
              )}
              
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 text-center">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="email"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !email}
                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Send Reset Link</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>

            <Link to="/login" className="flex items-center justify-center space-x-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors">
              <ArrowLeft size={16} />
              <span>Back to login</span>
            </Link>
          </div>
        ) : (
          <div className="p-8 md:p-12 text-center space-y-8 animate-in zoom-in-95 duration-300">
            <div className="inline-flex p-4 bg-emerald-100 text-emerald-600 rounded-full">
              <CheckCircle2 size={48} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-900">Email Sent!</h2>
              <p className="text-slate-500 leading-relaxed">
                We've sent a password reset link to <br />
                <span className="font-bold text-slate-900">{email}</span>. <br />
                Please check your inbox and spam folder.
              </p>
            </div>
            <div className="pt-4">
              <Link
                to="/login"
                className="inline-flex items-center px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md"
              >
                Back to Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
