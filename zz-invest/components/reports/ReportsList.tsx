"use client";

import { ReportCard } from "./ReportCard";
import { Id } from "@/convex/_generated/dataModel";

interface Report {
    _id: Id<"reports">;
    title: string;
    summary: string;
    generatedAt: number;
    status: "Active" | "Bullish" | "Bearish" | "Neutral" | "High Risk";
    metrics: {
        totalGainLoss: number;
        totalGainLossPercent: number;
        diversificationScore: number;
        riskLevel: "Low" | "Medium" | "High";
    };
    topPerformers: Array<{
        ticker: string;
        gainPercent: number;
    }>;
    underPerformers: Array<{
        ticker: string;
        lossPercent: number;
    }>;
    recommendations: string[];
}

interface ReportsListProps {
    reports: Report[];
}

export function ReportsList({ reports }: ReportsListProps) {
    // Empty state
    if (reports.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                    <svg
                        className="w-8 h-8 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No reports yet
                </h3>
                <p className="text-gray-500 mb-4">
                    Generate your first portfolio report to see insights and recommendations.
                </p>
            </div>
        );
    }

    // Display reports in grid
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report) => (
                <ReportCard key={report._id} report={report} />
            ))}
        </div>
    );
}
