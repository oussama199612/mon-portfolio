import React, { useState, useEffect } from 'react';
import { Home, User, Briefcase, Code, Mail, Moon, Sun } from 'lucide-react';

export default function Navigation() {
    const [darkMode, setDarkMode] = useState(false);
    const [active, setActive] = useState('home');

    useEffect(() => {
        // Check initial theme preference
        if (document.documentElement.classList.contains('dark')) {
            setDarkMode(true);
        }
    }, []);

    const toggleTheme = () => {
        if (darkMode) {
            document.documentElement.classList.remove('dark');
            setDarkMode(false);
        } else {
            document.documentElement.classList.add('dark');
            setDarkMode(true);
        }
    };

    const navItems = [
        { id: 'home', icon: Home, href: '#home' },
        { id: 'about', icon: User, href: '#about' },
        { id: 'services', icon: Briefcase, href: '#services' },
        { id: 'portfolio', icon: Code, href: '#portfolio' },
        { id: 'contact', icon: Mail, href: '#contact' }
    ];

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/80 dark:bg-navy/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-gray-100 dark:border-gray-800 flex items-center gap-6 transition-colors duration-300">
            {navItems.map((item) => {
                const Icon = item.icon;
                return (
                    <a
                        key={item.id}
                        href={item.href}
                        onClick={() => setActive(item.id)}
                        className={`p-2 rounded-full transition-all duration-300 ${active === item.id
                                ? 'bg-mainColor text-white shadow-[0_0_15px_rgba(242,140,40,0.5)] scale-110'
                                : 'text-gray-500 dark:text-gray-400 hover:text-mainColor dark:hover:text-mainColor hover:scale-110'
                            }`}
                    >
                        <Icon size={20} />
                    </a>
                );
            })}

            <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-2"></div>

            <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:text-mainColor dark:hover:text-mainColor transition-all duration-300 hover:scale-110"
                aria-label="Toggle Theme"
            >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
        </nav>
    );
}
