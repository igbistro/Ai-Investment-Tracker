"use client";

import { PageWrapper } from "@/components/layout/PageWrapper";
import { ReportsList } from "@/components/reports/ReportsList";
import { useQuery, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";

export default function Reports() {
    const reports = useQuery(api.reports.getReports);
    const generateReport = useAction(api.reports.generateReport);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateReport = async () => {
        setIsGenerating(true);
        setError(null);

        try {
            await generateReport({});
        } catch (err) {
            console.error("Error generating report:", err);
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to generate report. Please try again."
            );
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <PageWrapper
            title="AI Reports"
            subtitle="View AI-generated investment insights and recommendations"
        >
            {/* Generate Report Button */}
            <div className="mb-6 flex justify-between items-center">
                <button
                    onClick={handleGenerateReport}
                    disabled={isGenerating}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors ${isGenerating
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
                >
                    {isGenerating ? (
                        <span className="flex items-center">
                            <svg
                                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                            </svg>
                            Generating Report...
                        </span>
                    ) : (
                        "Generate Report"
                    )}
                </button>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start">
                        <svg
                            className="w-5 h-5 text-red-600 mt-0.5 mr-3"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                            />
                        </svg>
                        <div>
                            <h3 className="text-sm font-medium text-red-800">
                                Error generating report
                            </h3>
                            <p className="text-sm text-red-700 mt-1">{error}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Loading State */}
            {reports === undefined && (
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="mt-4 text-gray-500">Loading reports...</p>
                </div>
            )}

            {/* Reports List */}
            {reports !== undefined && <ReportsList reports={reports} />}
        </PageWrapper>
    );
}
