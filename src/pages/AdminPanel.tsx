import React from 'react';
import { Users, FileText, AlertTriangle, Settings } from 'lucide-react';

const AdminPanel = () => {
    return (
        <div className="container mx-auto px-6 pt-24 pb-12">
            <h1 className="text-3xl font-bold mb-8">Admin Console</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="glass-panel p-6">
                    <Users className="w-8 h-8 text-blue-400 mb-4" />
                    <h3 className="text-2xl font-bold">14.2k</h3>
                    <p className="text-slate-400">Active Users</p>
                </div>
                <div className="glass-panel p-6">
                    <FileText className="w-8 h-8 text-green-400 mb-4" />
                    <h3 className="text-2xl font-bold">543</h3>
                    <p className="text-slate-400">Reports Today</p>
                </div>
                <div className="glass-panel p-6">
                    <AlertTriangle className="w-8 h-8 text-red-400 mb-4" />
                    <h3 className="text-2xl font-bold">12%</h3>
                    <p className="text-slate-400">Fake News Rate</p>
                </div>
                <div className="glass-panel p-6">
                    <Settings className="w-8 h-8 text-purple-400 mb-4" />
                    <h3 className="text-2xl font-bold">99.9%</h3>
                    <p className="text-slate-400">System Uptime</p>
                </div>
            </div>

            <div className="glass-panel p-8">
                <h2 className="text-xl font-bold mb-6">System Logs</h2>
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center justify-between py-3 border-b border-slate-700/50 last:border-0">
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="text-sm font-mono text-slate-400">LOG-00{i}</span>
                                <span className="text-sm">New user registration from IP 192.168.1.{i}</span>
                            </div>
                            <span className="text-xs text-slate-500">2 mins ago</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
