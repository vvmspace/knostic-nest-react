import React, { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Moon, Sun, LayoutGrid, Package } from 'lucide-react';

export const Layout: React.FC = () => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-surface transition-colors duration-300">
            <nav className="bg-primary dark:bg-dark-bg text-white p-4 shadow-lg sticky top-0 z-50">
                <div className="container mx-auto flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
                        <div className="w-3 h-8 bg-primary-light skew-x-[-15deg]"></div>
                        <div className="w-3 h-8 bg-primary skew-x-[-15deg]"></div>
                        <div className="w-3 h-8 bg-danger skew-x-[-15deg]"></div>
                        <span className="ml-2">TinyInventory</span>
                    </Link>

                    <div className="flex items-center gap-6">
                        <Link to="/stores" className="hover:text-primary-light transition flex items-center gap-1">
                            <LayoutGrid size={18} /> Stores
                        </Link>
                        <Link to="/products" className="hover:text-primary-light transition flex items-center gap-1">
                            <Package size={18} /> Products
                        </Link>

                        <button
                            onClick={() => setIsDark(!isDark)}
                            className="p-2 rounded-full hover:bg-white/10 transition"
                            aria-label="Toggle Theme"
                        >
                            {isDark ? <Sun size={20} className="text-accent" /> : <Moon size={20} />}
                        </button>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto p-6">
                <Outlet />
            </main>
        </div>
    );
};
