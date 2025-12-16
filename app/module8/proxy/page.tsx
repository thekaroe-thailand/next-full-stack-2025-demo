"use client";

import { useState } from "react";

export default function ProxyPage() {
    const [results, setResults] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const checkApi = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/users");
            const status = res.status;
            const text = status === 200 ? "OK" : status === 429 ? "Too Many Requests" : "Error";

            setResults((prev) => [
                `${new Date().toLocaleTimeString()} - Status: ${status} (${text})`,
                ...prev,
            ]);
        } catch (error) {
            setResults((prev) => [
                `${new Date().toLocaleTimeString()} - Network Error`,
                ...prev,
            ]);
        } finally {
            setLoading(false);
        }
    };

    const checkMultiple = async () => {
        setLoading(true);
        for (let i = 0; i < 7; i++) {
            await checkApi();
        }
        setLoading(false);
    };

    const clearResults = () => setResults([]);

    return (
        <div className="flex min-h-screen flex-col items-center p-8 bg-gray-50">
            <h1 className="mb-6 text-3xl font-bold text-gray-800">Rate Limit Test</h1>

            <div className="mb-8 flex gap-4">
                <button
                    onClick={checkApi}
                    disabled={loading}
                    className="rounded-lg bg-blue-600 px-6 py-2 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                >
                    Check API (1x)
                </button>
                <button
                    onClick={checkMultiple}
                    disabled={loading}
                    className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition hover:bg-purple-700 disabled:opacity-50"
                >
                    Trigger Limit (7x)
                </button>
                <button
                    onClick={clearResults}
                    className="rounded-lg bg-gray-200 px-6 py-2 font-semibold text-gray-700 transition hover:bg-gray-300"
                >
                    Clear
                </button>
            </div>

            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
                <h2 className="mb-4 text-xl font-semibold text-gray-700">Results</h2>
                <div className="h-64 overflow-y-auto rounded-lg bg-gray-100 p-4 font-mono text-sm">
                    {results.length === 0 ? (
                        <p className="text-gray-400">No requests yet...</p>
                    ) : (
                        results.map((result, index) => (
                            <div key={index} className="mb-2 border-b border-gray-200 pb-1 last:border-0 last:pb-0">
                                <span className={result.includes("429") ? "text-red-500 font-bold" : "text-green-600"}>
                                    {result}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
