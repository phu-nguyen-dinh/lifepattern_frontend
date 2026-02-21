
import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { 
  AlertCircle, 
  TrendingDown, 
  TrendingUp, 
  Zap, 
  Clock, 
  ShieldAlert, 
  Sparkles, 
  RefreshCw,
  Calendar as CalendarIcon,
  X
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import api from '../../api/client';
import { AIAnalysis, TrendData } from '../../types';

const RiskBadge: React.FC<{ level: "LOW" | "MEDIUM" | "HIGH" }> = ({ level }) => {
  const styles = {
    LOW: "bg-emerald-100 text-emerald-700 border-emerald-200",
    MEDIUM: "bg-amber-100 text-amber-700 border-amber-200",
    HIGH: "bg-rose-100 text-rose-700 border-rose-200"
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[level]}`}>
      {level}
    </span>
  );
};

const DashboardPage: React.FC = () => {
  const [days, setDays] = useState<7 | 30 | 'custom'>(7);
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const queryClient = useQueryClient();

  const { data: analysis, isLoading: analysisLoading } = useQuery<AIAnalysis>({
    queryKey: ['analysis-latest'],
    queryFn: async () => (await api.get('/analysis/latest')).data
  });

  const { data: trends, isLoading: trendsLoading } = useQuery<TrendData[]>({
    queryKey: ['trends', days, startDate, endDate],
    queryFn: async () => {
      let url = `/analysis/trends?days=${days === 'custom' ? 0 : days}`;
      if (days === 'custom' && startDate && endDate) {
        url += `&start=${startDate}&end=${endDate}`;
      }
      return (await api.get(url)).data;
    }
  });

  const { data: logs } = useQuery({
    queryKey: ['logs'],
    queryFn: async () => (await api.get('/logs')).data
  });

  const regenerateMutation = useMutation({
    // mutationFn: async () => {
    //   const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    //   const currentLogs = queryClient.getQueryData<any[]>(['logs']) || [];
      
    //   const response = await ai.models.generateContent({
    //     model: 'gemini-3-pro-preview',
    //     contents: `You are a specialized health and productivity assistant. 
    //     Analyze the following user activity logs and determine the burnout risk score (0-100), 
    //     the risk level (LOW, MEDIUM, HIGH), and provide a concise coaching suggestion.
        
    //     User Logs: ${JSON.stringify(currentLogs)}
        
    //     Please return the response as a JSON object.`,
    //     config: {
    //       responseMimeType: "application/json",
    //       responseSchema: {
    //         type: Type.OBJECT,
    //         properties: {
    //           burnoutScore: { type: Type.NUMBER },
    //           riskLevel: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH"] },
    //           suggestionText: { type: Type.STRING },
    //         },
    //         required: ["burnoutScore", "riskLevel", "suggestionText"],
    //       },
    //     },
    //   });

    //   const result = JSON.parse(response.text || '{}');
    //   return { ...result, analyzedAt: new Date().toISOString() };
    // },

    mutationFn: async () => {
    // Gọi backend endpoint
      const response = await api.post('/analysis/regenerate');
      return response.data;
    },
    onSuccess: (newData) => {
      queryClient.setQueryData(['analysis-latest'], newData);
    }
  });

  const handleResetFilters = () => {
    setDays(7);
    setStartDate('');
    setEndDate('');
  };

  if (analysisLoading || trendsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const avgSleep = logs?.reduce((acc: number, log: any) => acc + log.sleepHours, 0) / (logs?.length || 1);
  const avgStress = logs?.reduce((acc: number, log: any) => acc + log.stressLevel, 0) / (logs?.length || 1);
  const overworkCount = logs?.filter((log: any) => log.workHours > 8).length || 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Your Well-being Dashboard</h1>
          <p className="text-slate-500 mt-1">Monitor your patterns and prevent burnout.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm w-full xl:w-auto">
          {/* Quick Selects */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => { setDays(7); setStartDate(''); setEndDate(''); }}
              className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${days === 7 ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              7D
            </button>
            <button 
              onClick={() => { setDays(30); setStartDate(''); setEndDate(''); }}
              className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${days === 30 ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              30D
            </button>
          </div>

          <div className="hidden sm:block w-px h-8 bg-slate-200 mx-2"></div>

          {/* Custom Date Range */}
          <div className="flex flex-1 sm:flex-none items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <CalendarIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input 
                type="date"
                value={startDate}
                onChange={(e) => { setStartDate(e.target.value); setDays('custom'); }}
                className="w-full sm:w-36 pl-9 pr-3 py-2 text-xs font-medium border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
              />
            </div>
            <span className="text-slate-400 text-xs font-bold">to</span>
            <div className="relative flex-1 sm:flex-none">
              <CalendarIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input 
                type="date"
                value={endDate}
                onChange={(e) => { setEndDate(e.target.value); setDays('custom'); }}
                className="w-full sm:w-36 pl-9 pr-3 py-2 text-xs font-medium border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
              />
            </div>
            {(startDate || endDate) && (
              <button 
                onClick={handleResetFilters}
                className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                title="Clear custom range"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Grid for Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Burnout Risk Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-700">Burnout Risk</h3>
            <ShieldAlert className="text-indigo-500" size={20} />
          </div>
          <div className="flex flex-col items-center justify-center py-2">
            <div className="relative w-32 h-32 md:w-36 md:h-36">
              <svg viewBox="0 0 128 128" className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
                <circle 
                  cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" 
                  strokeDasharray={364.4}
                  strokeDashoffset={364.4 - (364.4 * (analysis?.burnoutScore || 0)) / 100}
                  strokeLinecap="round"
                  className={`transition-all duration-1000 ease-out ${analysis?.riskLevel === 'HIGH' ? 'text-rose-500' : analysis?.riskLevel === 'MEDIUM' ? 'text-amber-500' : 'text-emerald-500'}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-slate-900">{analysis?.burnoutScore}%</span>
              </div>
            </div>
            <div className="mt-4">
              <RiskBadge level={analysis?.riskLevel || 'LOW'} />
            </div>
          </div>
        </div>

        {/* AI Insights Card */}
        <div className="md:col-span-2 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl shadow-xl p-6 text-white flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Sparkles size={20} />
              <h3 className="font-bold">AI Suggestion</h3>
            </div>
            <button 
              onClick={() => regenerateMutation.mutate()}
              disabled={regenerateMutation.isPending}
              className="p-2 hover:bg-white/10 rounded-full transition-colors disabled:opacity-50"
            >
              <RefreshCw size={18} className={regenerateMutation.isPending ? 'animate-spin' : ''} />
            </button>
          </div>
          <div className="flex-1 flex items-center">
            <p className="text-indigo-50 leading-relaxed text-lg italic">
              "{analysis?.suggestionText}"
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/10 text-xs text-indigo-200">
            Last analyzed: {new Date(analysis?.analyzedAt || Date.now()).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Avg Sleep', value: `${avgSleep.toFixed(1)}h`, icon: <Clock className="text-blue-500" />, sub: 'Optimal: 7.5h' },
          { label: 'Avg Stress', value: `${avgStress.toFixed(1)}/10`, icon: <AlertCircle className="text-amber-500" />, sub: 'Daily average' },
          { label: 'Overwork', value: overworkCount, icon: <TrendingUp className="text-rose-500" />, sub: '>8h work days' },
          { label: 'Energy', value: 'High', icon: <Zap className="text-yellow-500" />, sub: 'Self-reported' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start space-x-3">
            <div className="p-2 bg-slate-50 rounded-lg">{stat.icon}</div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-[10px] text-slate-400 font-medium">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-800">Health Trends</h3>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            {days === 'custom' ? 'Custom Range' : `${days} Day View`}
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="top" height={36}/>
              <Line 
                name="Sleep Hours" 
                type="monotone" 
                dataKey="sleep" 
                stroke="#4f46e5" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6 }} 
              />
              <Line 
                name="Stress Level" 
                type="monotone" 
                dataKey="stress" 
                stroke="#f43f5e" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#f43f5e', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
