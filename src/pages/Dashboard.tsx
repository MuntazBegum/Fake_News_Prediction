import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ShieldCheck, AlertTriangle, Activity, TrendingUp } from 'lucide-react';

const data = [
    { name: 'Mon', real: 4000, fake: 2400 },
    { name: 'Tue', real: 3000, fake: 1398 },
    { name: 'Wed', real: 2000, fake: 9800 },
    { name: 'Thu', real: 2780, fake: 3908 },
    { name: 'Fri', real: 1890, fake: 4800 },
    { name: 'Sat', real: 2390, fake: 3800 },
    { name: 'Sun', real: 3490, fake: 4300 },
];

const Dashboard = () => {
    return (
        <div className="container mx-auto px-6 pt-24 pb-12">
            <h1 className="text-3xl font-bold mb-8">User Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[
                    { title: "Total Analyzed", value: "1,204", icon: <Activity />, color: "text-blue-400" },
                    { title: "Fake Detected", value: "324", icon: <AlertTriangle />, color: "text-red-400" },
                    { title: "Verified Real", value: "880", icon: <ShieldCheck />, color: "text-green-400" },
                    { title: "Avg Confidence", value: "94%", icon: <TrendingUp />, color: "text-purple-400" },
                ].map((stat, idx) => (
                    <div key={idx} className="glass-panel p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 rounded-lg bg-slate-800/50">
                                <span className={stat.color}>{stat.icon}</span>
                            </div>
                            <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">+12% this week</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                        <p className="text-slate-400 text-sm">{stat.title}</p>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-panel p-6">
                    <h2 className="text-xl font-bold mb-6">Activity Trends</h2>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorFake" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                <XAxis dataKey="name" stroke="#64748b" />
                                <YAxis stroke="#64748b" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
                                    itemStyle={{ color: '#e2e8f0' }}
                                />
                                <Area type="monotone" dataKey="real" stroke="#3b82f6" fillOpacity={1} fill="url(#colorReal)" />
                                <Area type="monotone" dataKey="fake" stroke="#ef4444" fillOpacity={1} fill="url(#colorFake)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel p-6">
                    <h2 className="text-xl font-bold mb-6">Recent Scans</h2>
                    <div className="space-y-4">
                        {[
                            { title: "Mars Colonization Plan Leaked...", status: "Fake", date: "2 mins ago" },
                            { title: "Tech Giant Unveils New AI...", status: "Real", date: "15 mins ago" },
                            { title: "Unknown Virus Spreading in...", status: "High Risk", date: "1 hour ago" },
                            { title: "Stock Market Crash Prediction...", status: "Fake", date: "3 hours ago" },
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer group">
                                <div>
                                    <p className="font-medium truncate w-40 text-sm group-hover:text-blue-400 transition-colors">{item.title}</p>
                                    <p className="text-xs text-slate-500">{item.date}</p>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full border ${item.status === 'Real' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                                        item.status === 'Fake' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                                            'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                                    }`}>
                                    {item.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
