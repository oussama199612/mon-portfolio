import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: 'E-Commerce Fashion Store',
        category: 'E-COMMERCE',
        description: 'A full-stack Shopify store with custom theme and conversion optimization.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 2,
        title: 'SaaS Dashboard',
        category: 'WEB APP',
        description: 'A modern analytics dashboard built with React and complex data visualization.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 3,
        title: 'Restaurant Mobile App',
        category: 'MOBILE APP',
        description: 'A cross-platform ordering app for a restaurant chain with real-time updates.',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 4,
        title: 'Corporate Website',
        category: 'WEB DESIGN',
        description: 'A sleek, multi-page corporate website with a modern design and SEO optimization.',
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
];

export default function Portfolio() {
    const [hoveredId, setHoveredId] = useState(null);

    return (
        <section id="portfolio" className="py-24 px-6 bg-white dark:bg-navy/30">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-navy dark:text-white mb-4">
                            My Projects
                        </h2>
                        <div className="w-20 h-1.5 bg-mainColor rounded-full"></div>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 max-w-xs text-right hidden md:block">
                        A selection of projects I have had the pleasure of working on.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="group relative overflow-hidden rounded-3xl aspect-[4/3] cursor-pointer shadow-lg"
                            onMouseEnter={() => setHoveredId(project.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Category Badge */}
                            <div className="absolute top-5 left-5 bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/30">
                                {project.category}
                            </div>

                            {/* Hover Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent flex flex-col justify-end p-8 transition-opacity duration-400 ${hoveredId === project.id ? 'opacity-100' : 'opacity-0'}`}>
                                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-gray-300 text-sm mb-5">{project.description}</p>
                                <button className="flex items-center gap-2 text-mainColor font-semibold text-sm hover:gap-3 transition-all">
                                    View Project <ExternalLink size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        href="#contact"
                        className="inline-block bg-mainColor hover:bg-orange-500 text-white font-semibold px-10 py-4 rounded-2xl transition-all hover:shadow-[0_10px_30px_rgba(242,140,40,0.4)] hover:-translate-y-1"
                    >
                        Start a Project Together
                    </a>
                </div>
            </div>
        </section>
    );
}
