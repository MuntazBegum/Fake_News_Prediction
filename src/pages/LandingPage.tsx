import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Shield, Activity, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Globe as Globe3D } from '../components/3d/Globe';
import { OrbitControls } from '@react-three/drei';

const LandingPage = () => {
    return (
        <div className="relative min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="z-10"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            AI-Powered Truth Detection
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-slate-400">
                            Detect Truth <br />
                            <span className="text-blue-500">in Real-Time</span>
                        </h1>

                        <p className="text-slate-400 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
                            VeriCheck AI uses advanced neural networks to analyze news sources, social media, and articles to identify misinformation instantly.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link to="/analyze">
                                <button className="glass-button flex items-center gap-2 group">
                                    <span>Try VeriCheck Free</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </Link>
                            <button className="px-6 py-3 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors">
                                View Live Demo
                            </button>
                        </div>

                        <div className="mt-12 flex items-center gap-8 text-slate-500">
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-white">99.8%</span>
                                <span className="text-sm">Accuracy Rate</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-white">50k+</span>
                                <span className="text-sm">Articles Analyzed</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* 3D Visualization */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="relative h-[600px] w-full hidden md:block"
                    >
                        <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full" />
                        <Canvas camera={{ position: [0, 0, 4] }}>
                            <ambientLight intensity={0.5} />
                            <directionalLight position={[2, 5, 2]} />
                            <Globe3D />
                            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                        </Canvas>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-slate-900/30 backdrop-blur-sm">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Trust VeriCheck?</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">Our multi-layered AI approach ensures the highest accuracy in detecting fake news, utilizing NLP, sentiment analysis, and source credibility checking.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Shield className="w-8 h-8 text-blue-400" />,
                                title: "Source Verification",
                                desc: "Cross-references thousands of credible sources to validate the origin of information."
                            },
                            {
                                icon: <Zap className="w-8 h-8 text-purple-400" />,
                                title: "Real-Time Analysis",
                                desc: "Get instant results as you browse. Our API processes content in milliseconds."
                            },
                            {
                                icon: <Globe className="w-8 h-8 text-teal-400" />,
                                title: "Global Coverage",
                                desc: "Supports 50+ languages and tracks misinformation trends worldwide."
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="glass-panel p-8 hover:bg-slate-800/60 transition-colors"
                            >
                                <div className="mb-6 p-4 rounded-xl bg-slate-800/50 w-fit">{feature.icon}</div>
                                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
