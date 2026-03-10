import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Portfolio from './sections/Portfolio';
import Contact from './sections/Contact';
import { ChevronUp } from 'lucide-react';

function App() {
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        // Default to dark mode
        document.documentElement.classList.add('dark');

        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#050d1a] text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans selection:bg-mainColor selection:text-white">
            <Navigation />

            <main>
                <Hero />
                <About />
                <Services />
                <Portfolio />
                <Contact />
            </main>

            {/* Footer */}
            <footer className="py-8 px-6 border-t border-gray-100 dark:border-gray-800 text-center">
                <p className="text-sm text-gray-400">
                    © {new Date().getFullYear()} <span className="text-mainColor font-semibold">Oussama Bensahla</span>. All rights reserved.
                </p>
            </footer>

            {/* Scroll to top button */}
            <button
                onClick={scrollToTop}
                className={`fixed bottom-8 right-8 w-12 h-12 bg-mainColor text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-orange-500 hover:scale-110 hover:shadow-[0_10px_25px_rgba(242,140,40,0.4)] ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                    }`}
                aria-label="Scroll to top"
            >
                <ChevronUp size={22} />
            </button>
        </div>
    );
}

export default App;
