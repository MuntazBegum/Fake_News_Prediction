import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Activity, Menu } from 'lucide-react';
import { cn } from '../../lib/utils';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={cn(
            "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
            isScrolled ? "bg-slate-900/60 backdrop-blur-md border-slate-800" : "bg-transparent"
        )}>
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="relative">
                        <div className="absolute inset-0 bg-blue-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                        <ShieldCheck className="w-8 h-8 text-blue-500 relative z-10" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                        VeriCheck AI
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-slate-300 hover:text-white transition-colors">Features</Link>
                    <Link to="/" className="text-slate-300 hover:text-white transition-colors">How it Works</Link>
                    <Link to="/" className="text-slate-300 hover:text-white transition-colors">Pricing</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link to="/analyze" className="hidden md:flex items-center gap-2 px-6 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-all group">
                        <Activity className="w-4 h-4 group-hover:animate-pulse" />
                        <span>Launch App</span>
                    </Link>
                    <button className="md:hidden p-2 text-slate-300 hover:text-white">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
