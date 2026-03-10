import React from 'react';
import { Target, TrendingUp, MonitorSmartphone } from 'lucide-react';

export default function About() {
    return (
        <section id="about" className="py-24 px-6 bg-white dark:bg-navy/30 relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-navy dark:text-white mb-6">
                        Struggling to Fix or Improve <br />
                        <span className="text-mainColor">Your Website?</span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
                        A poorly designed website costs you clients. I build modern, fast, and high-converting digital experiences tailored to your business needs.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 items-center">
                    {/* Left Cards */}
                    <div className="space-y-6">
                        <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-mainColor/10 rounded-xl flex items-center justify-center text-mainColor mb-4">
                                <Target size={24} />
                            </div>
                            <h3 className="text-xl font-bold dark:text-white mb-2">Low Conversion Rates</h3>
                            <p className="text-gray-500 dark:text-gray-400">Visitors leave without contacting you or buying your products.</p>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-mainColor/10 rounded-xl flex items-center justify-center text-mainColor mb-4">
                                <MonitorSmartphone size={24} />
                            </div>
                            <h3 className="text-xl font-bold dark:text-white mb-2">Outdated Design</h3>
                            <p className="text-gray-500 dark:text-gray-400">Your site doesn't reflect the quality of your services or looks bad on mobile.</p>
                        </div>
                    </div>

                    {/* Center Image */}
                    <div className="relative group perspective hidden md:block">
                        <div className="bg-white dark:bg-navy border-8 border-white dark:border-navy shadow-2xl rounded-3xl overflow-hidden aspect-[3/4] transform transition-transform duration-500 rotate-2 group-hover:rotate-0">
                            <img
                                src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                                alt="Developer working"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-mainColor rounded-full blur-[50px] opacity-20 -z-10"></div>
                    </div>

                    {/* Right Cards */}
                    <div className="space-y-6">
                        <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-mainColor/10 rounded-xl flex items-center justify-center text-mainColor mb-4">
                                <TrendingUp size={24} />
                            </div>
                            <h3 className="text-xl font-bold dark:text-white mb-2">Slow Performance</h3>
                            <p className="text-gray-500 dark:text-gray-400">Pages take too long to load, hurting your SEO and annoying users.</p>
                        </div>

                        <div className="bg-mainColor text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
                            {/* Pattern overlay */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                            <h3 className="text-xl font-bold mb-2 relative z-10">The Solution</h3>
                            <p className="text-white/90 relative z-10 mb-6">Let's build a platform that attracts, engages, and converts.</p>
                            <a href="#services" className="inline-block bg-white text-mainColor font-medium px-6 py-2 rounded-xl text-sm hover:scale-105 transition-transform relative z-10">
                                See My Services
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
