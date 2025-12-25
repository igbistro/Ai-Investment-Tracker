"use client";

import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState } from "react";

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

interface ReportCardProps {
    report: Report;
}

export function ReportCard({ report }: ReportCardProps) {
    const deleteReport = useMutation(api.reports.deleteReport);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this report?")) {
            return;
        }

        setIsDeleting(true);
        try {
            await deleteReport({ reportId: report._id });
        } catch (error) {
            console.error("Error deleting report:", error);
            alert("Failed to delete report. Please try again.");
        } finally {
            setIsDeleting(false);
        }
    };

    // Format date
    const date = new Date(report.generatedAt);
    const formattedDate = date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

    // Status badge colors
    const statusColors = {
        "Bullish": "bg-green-100 text-green-800 border-green-200",
        "Bearish": "bg-red-100 text-red-800 border-red-200",
        "Neutral": "bg-gray-100 text-gray-800 border-gray-200",
        "High Risk": "bg-orange-100 text-orange-800 border-orange-200",
        "Active": "bg-blue-100 text-blue-800 border-blue-200",
    };

    // Risk level colors
    const riskColors = {
        "Low": "text-green-600",
        "Medium": "text-yellow-600",
        "High": "text-red-600",
    };

    // Gain/loss color
    const gainLossColor = report.metrics.totalGainLossPercent >= 0
        ? "text-green-600"
        : "text-red-600";

    return (
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow relative">
            {/* Delete Button */}
            <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                title="Delete report"
            >
                {isDeleting ? (
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                )}
            </button>

            {/* Header */}
            <div className="flex justify-between items-start mb-4 pr-8">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                    <p className="text-sm text-gray-500">{formattedDate}</p>
                </div>
                <span
                    className={`px-3 py-1 rounded-full text-sm font-medium border ${statusColors[report.status]}`}
                >
                    {report.status}
                </span>
            </div>

            {/* Summary */}
            <p className="text-gray-700 mb-4">{report.summary}</p>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-200">
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        Gain/Loss
                    </p>
                    <p className={`text-lg font-semibold ${gainLossColor}`}>
                        {report.metrics.totalGainLossPercent >= 0 ? "+" : ""}
                        {report.metrics.totalGainLossPercent.toFixed(2)}%
                    </p>
                    <p className="text-xs text-gray-600">
                        ${report.metrics.totalGainLoss.toFixed(2)}
                    </p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        Diversification
                    </p>
                    <p className="text-lg font-semibold text-gray-900">
                        {report.metrics.diversificationScore.toFixed(0)}/100
                    </p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        Risk Level
                    </p>
                    <p className={`text-lg font-semibold ${riskColors[report.metrics.riskLevel]}`}>
                        {report.metrics.riskLevel}
                    </p>
                </div>
            </div>

            {/* Top Performers */}
            {report.topPerformers.length > 0 && (
                <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Top Performers
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {report.topPerformers.map((performer) => (
                            <span
                                key={performer.ticker}
                                className="px-2 py-1 bg-green-50 text-green-700 rounded text-sm"
                            >
                                {performer.ticker}: +{performer.gainPercent.toFixed(2)}%
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Recommendations */}
            {report.recommendations.length > 0 && (
                <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Recommendations
                    </h4>
                    <ul className="space-y-1">
                        {report.recommendations.map((rec, index) => (
                            <li key={index} className="text-sm text-gray-600 flex items-start">
                                <span className="text-blue-500 mr-2">•</span>
                                <span>{rec}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
