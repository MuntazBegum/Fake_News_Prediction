import React, { useState } from 'react';
import { Search, Globe, AlertTriangle, ShieldCheck, CornerDownRight, Zap, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import NeuralNetwork from '../components/3d/NeuralNetwork';

interface AnalysisResult {
    score: number;
    verdict: 'Real' | 'Fake';
    confidence: number;
    reasoning: string[];
}

const AnalysisPage = () => {
    const [input, setInput] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);

    const handleAnalyze = () => {
        if (!input.trim()) return;

        setIsAnalyzing(true);
        setResult(null);

        // Simulate AI Analysis
        setTimeout(() => {
            const isFake = input.toLowerCase().includes('alien') ||
                input.toLowerCase().includes('conspiracy') ||
                input.toLowerCase().includes('secret') ||
                input.length < 20;

            setResult({
                score: isFake ? 85 : 92,
                verdict: isFake ? 'Fake' : 'Real',
                confidence: isFake ? 0.85 : 0.92,
                reasoning: isFake ? [
                    'Suspicious keywords detected ("conspiracy", "secret")',
                    'Lack of credible source citations',
                    'Emotional manipulation in headline'
                ] : [
                    'Cross-referenced with 5 major credible sources',
                    'Neutral tone maintained throughout',
                    'Author has verified track record'
                ]
            });
            setIsAnalyzing(false);
        }, 3000);
    };

    return (
        <div className="container mx-auto px-6 pt-28 pb-12 min-h-screen">
            <div className="max-w-4xl mx-auto">
                {/* Input Section */}
                <div className="glass-panel p-8 mb-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-50" />

                    <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <Zap className="w-6 h-6 text-yellow-400" />
                        AI Analysis Engine
                    </h1>

                    <div className="relative mb-6">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Paste news article, headline, or social media post here..."
                            className="w-full h-40 bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                        />
                        <div className="absolute bottom-4 right-4 text-xs text-slate-500">
                            {input.length} chars
                        </div>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="flex gap-4 text-sm text-slate-400">
                            <button className="hover:text-blue-400 transition-colors flex items-center gap-1">
                                <Globe className="w-4 h-4" /> Import URL
                            </button>
                            <button className="hover:text-blue-400 transition-colors flex items-center gap-1">
                                <Search className="w-4 h-4" /> Check Source
                            </button>
                        </div>
                        <button
                            onClick={handleAnalyze}
                            disabled={isAnalyzing || !input}
                            className="glass-button min-w-[140px] flex justify-center items-center"
                        >
                            {isAnalyzing ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Analyzing...
                                </span>
                            ) : (
                                "Analyze Now"
                            )}
                        </button>
                    </div>
                </div>

                {/* Analysis Visualization / Results */}
                <AnimatePresence>
                    {(isAnalyzing || result) && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid md:grid-cols-2 gap-8"
                        >
                            {/* Visualizer Placeholder (Representing Brain/Battlefield) */}
                            <div className="glass-panel h-[400px] relative overflow-hidden group">
                                <div className="absolute inset-0 bg-slate-900/50 z-0">
                                    <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
                                        <ambientLight intensity={0.5} />
                                        <NeuralNetwork analyzing={isAnalyzing} result={result?.verdict || null} />
                                    </Canvas>
                                </div>

                                <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                                    {isAnalyzing ? (
                                        <div className="space-y-2">
                                            <div className="text-blue-400 font-mono text-sm tracking-widest animate-pulse bg-slate-900/80 inline-block px-3 py-1 rounded">
                                                SCANNING NEURAL PATTERNS...
                                            </div>
                                        </div>
                                    ) : result && (
                                        <div className="bg-slate-900/80 inline-block px-6 py-2 rounded-xl backdrop-blur-md border border-slate-700">
                                            <h2 className={`text-2xl font-bold ${result.verdict === 'Real' ? 'text-blue-400' : 'text-red-500'
                                                }`}>
                                                {result.verdict.toUpperCase()}
                                            </h2>
                                            <p className="text-slate-400 text-sm">Confidence: {(result.confidence * 100).toFixed(0)}%</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Detailed Breakdown */}
                            {result && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="space-y-4"
                                >
                                    <div className="glass-panel p-6 border-l-4 border-l-blue-500">
                                        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                                            <Activity className="w-5 h-5 text-blue-400" />
                                            Analysis Breakdown
                                        </h3>
                                        <ul className="space-y-3">
                                            {result.reasoning.map((item, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
                                                    <CornerDownRight className="w-4 h-4 mt-1 text-slate-500 shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="glass-panel p-4 text-center">
                                            <div className="text-sm text-slate-400 mb-1">Sentiment</div>
                                            <div className="font-semibold text-lg">Neutral</div>
                                        </div>
                                        <div className="glass-panel p-4 text-center">
                                            <div className="text-sm text-slate-400 mb-1">Source Credibility</div>
                                            <div className="font-semibold text-lg text-green-400">High</div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AnalysisPage;
