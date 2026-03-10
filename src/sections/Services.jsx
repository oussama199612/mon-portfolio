import React from 'react';
import { Layout, Smartphone, Search, Server, ShoppingCart, Code2, PenTool } from 'lucide-react';

const servicesList = [
    {
        id: '01',
        title: 'UI/UX Design',
        description: 'Wireframing, prototyping, and designing beautiful interfaces that offer the best user experience.',
        icon: PenTool
    },
    {
        id: '02',
        title: 'Front-End Development',
        description: 'Building responsive, fast, and accessible websites using modern frameworks like React and Tailwind CSS.',
        icon: Layout
    },
    {
        id: '03',
        title: 'Back-End Development',
        description: 'Creating robust server-side logic, APIs, and database structures to power your applications.',
        icon: Server
    },
    {
        id: '04',
        title: 'E-Commerce Solutions',
        description: 'Setting up and customizing online stores on Shopify or building custom e-commerce platforms.',
        icon: ShoppingCart
    },
    {
        id: '05',
        title: 'Mobile App Development',
        description: 'Developing high-performance cross-platform mobile applications for iOS and Android.',
        icon: Smartphone
    },
    {
        id: '06',
        title: 'SEO Optimization',
        description: 'Improving your websites visibility on search engines to drive more organic traffic to your business.',
        icon: Search
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 px-6 relative">
            <div className="max-w-4xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-navy dark:text-white mb-4">
                        My Services
                    </h2>
                    <div className="w-20 h-1.5 bg-mainColor rounded-full"></div>
                </div>

                <div className="space-y-4">
                    {servicesList.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={service.id}
                                className="group bg-white dark:bg-navy border border-gray-100 dark:border-gray-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 shadow-sm hover:shadow-xl hover:border-mainColor/30 dark:hover:border-mainColor/30 transition-all duration-300 relative overflow-hidden cursor-pointer"
                            >
                                {/* Hover effect background */}
                                <div className="absolute inset-0 bg-gradient-to-r from-mainColor/0 via-mainColor/[0.03] to-mainColor/[0.05] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>

                                <div className="flex items-center gap-6 w-full md:w-1/3 shrink-0 relative z-10">
                                    <span className="text-3xl font-black text-gray-200 dark:text-gray-800 group-hover:text-mainColor/40 transition-colors">
                                        {service.id}
                                    </span>
                                    <div className="w-12 h-12 bg-gray-50 dark:bg-gray-800 group-hover:bg-mainColor group-hover:text-white rounded-xl flex items-center justify-center text-mainColor transition-colors">
                                        <Icon size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold dark:text-white group-hover:text-mainColor transition-colors">
                                        {service.title}
                                    </h3>
                                </div>

                                <div className="relative z-10 text-gray-500 dark:text-gray-400 md:pl-8 md:border-l border-gray-100 dark:border-gray-800">
                                    {service.description}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
