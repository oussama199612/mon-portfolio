import React from 'react';

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mainColor/5 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
                {/* Left: Profile Card */}
                <div className="relative group perspective">
                    <div className="bg-white dark:bg-navy border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-2xl relative z-10 transform transition-transform duration-500 hover:rotate-y-[-5deg] hover:rotate-x-[5deg]">
                        <div className="bg-mainColor/10 dark:bg-mainColor/20 text-mainColor text-sm font-semibold rounded-full px-4 py-1.5 inline-block mb-6 border border-mainColor/20">
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                OPEN TO WORK
                            </span>
                        </div>

                        <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 bg-gray-100 dark:bg-gray-800">
                            <img
                                src="/profile.jpg"
                                alt="Oussama Bensahla"
                                className="w-full h-full object-cover object-top transition-all duration-700"
                            />
                        </div>

                        <h2 className="text-2xl font-bold dark:text-white mb-2">Oussama Bensahla</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">Expert en création d'expériences digitales modernes qui performent et convertissent.</p>

                        <div className="flex gap-4">
                            <a href="#contact" className="flex-1 bg-mainColor hover:bg-orange-500 text-white text-center py-3 rounded-xl font-medium transition-colors">
                                Hire Me
                            </a>
                            <button className="px-5 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center dark:text-white">
                                CV
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right: Big Text & Badges */}
                <div className="space-y-8 relative z-10">
                    <h1 className="text-[5rem] md:text-[7rem] leading-[0.9] font-black tracking-tighter uppercase text-navy dark:text-white">
                        <span className="text-mainColor block">Web</span>
                        Designer
                    </h1>

                    <p className="text-xl text-gray-500 dark:text-gray-400 max-w-md">
                        I help businesses elevate their brand and grow through custom web design and development.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <div className="bg-white dark:bg-navy border border-gray-100 dark:border-gray-800 rounded-2xl p-4 shadow-lg flex-1 min-w-[140px]">
                            <div className="text-3xl font-bold text-mainColor mb-1">+4</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Years Experience</div>
                        </div>
                        <div className="bg-white dark:bg-navy border border-gray-100 dark:border-gray-800 rounded-2xl p-4 shadow-lg flex-1 min-w-[140px]">
                            <div className="text-3xl font-bold text-mainColor mb-1">+30</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Projects Completed</div>
                        </div>
                        <div className="bg-white dark:bg-navy border border-gray-100 dark:border-gray-800 rounded-2xl p-4 shadow-lg flex-1 min-w-[140px]">
                            <div className="text-3xl font-bold text-mainColor mb-1">+25</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Happy Clients</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
