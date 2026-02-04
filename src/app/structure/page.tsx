'use client';

import React from 'react';
import Link from 'next/link';
import {
    Home,
    Building2,
    Snowflake,
    Zap,
    Sun,
    MapPin,
    Users,
    FileText,
    Hammer,
    Search,
    RotateCcw,
    Plus,
    Minus,
    LayoutGrid
} from 'lucide-react';

export default function StructurePage() {
    return (
        <div className="h-screen w-screen bg-[#F9F9F9] text-gray-900 font-sans overflow-hidden flex flex-col">

            {/* UI Chrome: Header - Matching Reference "Pioneer Service" Bar */}
            <header className="h-14 bg-white border-b border-gray-200 px-6 flex items-center justify-between shrink-0 z-50">
                <div className="flex items-center gap-4">
                    <Link href="/" className="font-bold text-sm flex items-center gap-2 text-gray-700">
                        <div className="w-6 h-6 bg-black text-white rounded flex items-center justify-center text-xs font-black">D</div>
                        DBN Interactive Canvas
                    </Link>
                    <div className="h-4 w-px bg-gray-300 mx-2"></div>
                    <span className="text-xs font-medium text-gray-400">Read-Only View</span>
                </div>
                <div className="flex items-center gap-3">
                    <button className="px-3 py-1.5 bg-black text-white text-xs font-medium rounded hover:bg-gray-800 transition-colors">Plan</button>
                    <button className="px-3 py-1.5 text-gray-500 text-xs font-medium hover:bg-gray-100 rounded transition-colors">Structure</button>
                    <button className="px-3 py-1.5 text-gray-500 text-xs font-medium hover:bg-gray-100 rounded transition-colors">Design</button>
                </div>
            </header>

            {/* Main Canvas Area */}
            <div className="flex-1 relative overflow-auto cursor-grab active:cursor-grabbing">

                {/* Graph Grid Background */}
                <div
                    className="absolute inset-0 z-0 pointer-events-none min-w-[2000px] min-h-[1200px]"
                    style={{
                        backgroundImage: 'linear-gradient(#E5E5E5 1px, transparent 1px), linear-gradient(90deg, #E5E5E5 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}
                ></div>

                {/* Canvas UI Badge */}
                <div className="absolute top-8 left-8 bg-white border border-gray-200 rounded-lg px-3 py-1.5 flex items-center gap-2 shadow-sm z-20">
                    <LayoutGrid size={14} className="text-gray-400" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Interactive Canvas</span>
                </div>

                {/* Zoom Controls (Bottom Left) */}
                <div className="fixed bottom-8 left-8 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center p-1 z-50">
                    <button className="p-2 hover:bg-gray-50 rounded text-gray-500"><Search size={14} /></button>
                    <button className="p-2 hover:bg-gray-50 rounded text-gray-500"><RotateCcw size={14} /></button>
                    <div className="w-px h-4 bg-gray-200 mx-1"></div>
                    <span className="px-2 text-xs font-mono text-gray-500">100%</span>
                </div>

                {/* THE TREE STRUCTURE */}
                <div className="relative min-w-[2400px] pt-32 pb-40 flex flex-col items-center z-10">

                    {/* Level 1: Root Node */}
                    <div className="relative z-20">
                        <div className="w-72 bg-white rounded-xl shadow-[0_4px_30px_rgba(0,0,0,0.08)] border border-gray-200 p-6 flex flex-col gap-4">
                            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                                <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center">
                                    <Home size={20} />
                                </div>
                                <div>
                                    <h1 className="font-bold text-lg text-gray-900">DBN Home</h1>
                                    <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">Global Index</p>
                                </div>
                            </div>
                            <div className="px-3 py-1 bg-gray-100 rounded text-[10px] font-bold text-gray-500 w-fit self-end">INDEX.TSX</div>
                        </div>
                        {/* Main vertical trunk */}
                        <div className="absolute top-full left-1/2 -translate-x-px w-[2px] h-20 bg-gray-200"></div>
                    </div>

                    {/* Level 2: The Massive Grid */}
                    <div className="mt-20 relative">
                        {/* Horizontal Connector */}
                        <div className="absolute top-0 left-32 right-32 h-[2px] bg-gray-200"></div>

                        <div className="flex justify-center gap-10 pt-10 px-20">

                            <Card
                                title="HVAC (Residential)"
                                icon={<Home size={16} />}
                                items={[
                                    'Maintenance Membership Plans',
                                    'Ductless Mini-Split Install', 'Ductless Mini-Split Repair',
                                    'Central Air Installation', 'AC Repair Services',
                                    'Heat Pump Installation', 'Heat Pump Repair',
                                    'Furnace Installation', 'Furnace Repair',
                                    'HVAC System Design'
                                ]}
                            />

                            {/* 2. Commercial */}
                            <Card
                                title="Commercial HVAC"
                                icon={<Building2 size={16} />}
                                items={[
                                    'Preventative Maintenance (PM)',
                                    'Comm. HVAC Repair', 'Comm. HVAC Install',
                                    'VRF / VRV Systems', 'Rooftop Units (RTU)', 'Cooling Towers',
                                    'Chiller Systems', 'Make-Up Air Units', 'Exhaust Systems'
                                ]}
                            />





                            {/* 5. Automation & Controls */}
                            <Card
                                title="Automation & Controls"
                                icon={<Zap size={16} />}
                                items={[
                                    'Building Management Systems', 'VRF/VRV Controls', 'Smart Thermostats',
                                    'Zoning Systems', 'Remote Access', 'Energy Management',
                                    'System Integration', 'Sensor Calibration'
                                ]}
                            />



                            {/* 7. Service Areas */}
                            <Card
                                title="Service Areas"
                                icon={<MapPin size={16} />}
                                items={[
                                    'Manhattan', 'Brooklyn', 'Queens',
                                    'The Bronx', 'Staten Island', 'Long Island',
                                    'Westchester', 'Jersey City', 'Hoboken'
                                ]}
                            />

                            <Card
                                title="About & Trust"
                                icon={<Users size={16} />}
                                items={[
                                    'About DBN', 'Our Team', 'Portfolio / Projects',
                                    'Licenses & Ins', 'Utility Rebates', 'Financing',
                                    'Testimonials', 'Careers', 'Contact / Book'
                                ]}
                            />

                            {/* 9. Legal */}
                            <Card
                                title="Legal / Utils"
                                icon={<FileText size={16} />}
                                items={[
                                    'Privacy Policy', 'Terms of Service', 'Cookie Policy',
                                    'Accessibility', 'CCPA Info', '404 Error',
                                    'Thank You Page', 'Sitemap.xml', 'Robots.txt'
                                ]}
                            />

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Sub-component for the Cards to ensure pixel-perfect repetition
function Card({ title, icon, items }: { title: string, icon: React.ReactNode, items: string[] }) {
    return (
        <div className="relative flex flex-col items-center w-60 shrink-0">
            {/* Connector from top */}
            <div className="absolute -top-10 left-1/2 -translate-x-px w-[2px] h-10 bg-gray-200"></div>

            <div className="w-full bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-default group">
                <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-100">
                    <div className="text-gray-600 group-hover:text-black transition-colors">{icon}</div>
                    <span className="font-bold text-sm text-gray-800">{title}</span>
                </div>

                <ul className="space-y-1.5">
                    {items.map((item, i) => (
                        <li key={i} className="text-[10px] font-medium text-gray-500 hover:text-blue-600 hover:bg-blue-50 px-2 py-1.5 rounded cursor-pointer transition-colors block truncate">
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
