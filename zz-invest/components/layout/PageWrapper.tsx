import { ReactNode } from "react";

interface PageWrapperProps {
    title: string;
    subtitle?: string;
    children: ReactNode;
}

export function PageWrapper({ title, subtitle, children }: PageWrapperProps) {
    return (
        <div className="flex-1 overflow-auto">
            <div className="p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white">{title}</h1>
                    {subtitle && <p className="mt-2 text-gray-400">{subtitle}</p>}
                </div>
                {children}
            </div>
        </div>
    );
}
