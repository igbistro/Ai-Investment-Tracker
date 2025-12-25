"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { label: "Dashboard", href: "/", icon: "📊" },
    { label: "Portfolio", href: "/portfolio", icon: "💼" },
    { label: "AI Reports", href: "/reports", icon: "📄" },
    { label: "Settings", href: "/settings", icon: "⚙️" },
];

export function Sidebar() {
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === "/") {
            return pathname === "/";
        }
        return pathname.startsWith(href);
    };

    return (
        <aside className="w-64 h-screen bg-[#0f1420] border-r border-gray-800 flex flex-col">
            {/* Logo */}
            <div className="p-6 border-b border-gray-800">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg">Z</span>
                    </div>
                    <span className="text-white font-semibold text-lg">ZZ// Invest</span>
                </div>
                <p className="text-gray-400 text-sm mt-1">AI Investment Tracker</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
                <ul className="space-y-2">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive(item.href)
                                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                                        : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                                    }`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Sign Out */}
            <div className="p-4 border-t border-gray-800">
                <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800/50 hover:text-white transition-colors w-full">
                    <span className="text-xl">🚪</span>
                    <span className="font-medium">Sign Out</span>
                </button>
            </div>
        </aside>
    );
}
