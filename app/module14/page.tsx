'use client';

import { useActionState } from 'react';
import { calculate, CalculatorState } from './action';

const initialState: CalculatorState = {
    result: null,
    error: null,
    number1: '',
    number2: '',
    operator: '+',
};

export default function CalculatorPage() {
    const [state, formAction, isPending] = useActionState(calculate, initialState);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
            <div className="w-full max-w-md bg-gray-800 p-8 rounded-lg shadow-xl">
                <h1 className="text-3xl font-bold mb-6 text-center text-blue-400">
                    Server Action Calculator
                </h1>

                <form action={formAction} className="space-y-4">
                    <div className="flex flex-col">
                        <label className="mb-1 text-sm text-gray-400">Number 1</label>
                        <input
                            name="number1"
                            type="number"
                            step="any"
                            defaultValue={state.number1}
                            required
                            className="p-3 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="Enter first number"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-1 text-sm text-gray-400">Operator</label>
                        <select
                            name="operator"
                            defaultValue={state.operator}
                            className="
                                p-3 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-blue-500 
                                transition-colors cursor-pointer"
                        >
                            <option value="+">+</option>
                            <option value="-">-</option>
                            <option value="*">×</option>
                            <option value="/">÷</option>
                        </select>
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-1 text-sm text-gray-400">Number 2</label>
                        <input
                            name="number2"
                            type="number"
                            step="any"
                            defaultValue={state.number2}
                            required
                            className="p-3 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="Enter second number"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="
                            w-full py-3 mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold 
                            rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isPending ? 'Calculating...' : 'Calculate'}
                    </button>
                </form>

                {state.error && (
                    <div className="mt-6 p-4 bg-red-900/50 border border-red-500 text-red-200 rounded text-center animate-pulse">
                        {state.error}
                    </div>
                )}

                {state.result !== null && (
                    <div className="mt-6 p-4 bg-green-900/50 border border-green-500 text-green-200 rounded text-center">
                        <span className="text-gray-400 text-sm block mb-1">Result</span>
                        <span className="text-3xl font-bold">{state.result}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
