'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function DhikrPage() {
    const [count, setCount] = useState(0);
    const [goal, setGoal] = useState(33);
    const [selectedDhikr, setSelectedDhikr] = useState('');
    const [dhikrList, setDhikrList] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch dhikr collection from database
    useEffect(() => {
        async function fetchDhikr() {
            const supabase = createClient();
            const { data, error } = await supabase
                .from('dhikr_collection')
                .select('*')
                .order('id', { ascending: true });

            if (data && data.length > 0) {
                setDhikrList(data);
                setSelectedDhikr(data[0].title_english);
                setGoal(data[0].recommended_count || 33);
            }
            setLoading(false);
        }
        fetchDhikr();
    }, []);

    const currentDhikr = dhikrList.find(d => d.title_english === selectedDhikr) || dhikrList[0];
    const progress = Math.min((count / goal) * 100, 100);

    const handleIncrement = () => {
        setCount(count + 1);
    };

    const handleReset = () => {
        setCount(0);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4 md:p-8 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">📿</div>
                    <p className="text-gray-600">Loading dhikr collection...</p>
                </div>
            </div>
        );
    }

    if (dhikrList.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4 md:p-8">
                <div className="max-w-2xl mx-auto text-center">
                    <a href="/" className="inline-block text-green-600 hover:text-green-700 mb-4">
                        ← Back to Home
                    </a>
                    <div className="text-6xl mb-4">📿</div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Dhikr Counter</h1>
                    <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
                        <p className="text-gray-700">No dhikr found. Please import seed data.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4 md:p-8">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <a href="/" className="inline-block text-green-600 hover:text-green-700 mb-4">
                        ← Back to Home
                    </a>
                    <div className="text-5xl mb-4">📿</div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        Dhikr Counter
                    </h1>
                    <p className="text-gray-600">
                        Digital Tasbih - Count your dhikr
                    </p>
                </div>

                {/* Dhikr Selection */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Select Dhikr:
                    </label>
                    <select
                        value={selectedDhikr}
                        onChange={(e) => {
                            setSelectedDhikr(e.target.value);
                            const newDhikr = dhikrList.find(d => d.title_english === e.target.value);
                            if (newDhikr) {
                                setGoal(newDhikr.recommended_count || 33);
                                setCount(0);
                            }
                        }}
                        className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:outline-none text-lg"
                    >
                        {dhikrList.map((dhikr) => (
                            <option key={dhikr.id} value={dhikr.title_english}>
                                {dhikr.title_english} - {dhikr.arabic_text}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Current Dhikr Display */}
                {currentDhikr && (
                    <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 mb-6 border-2 border-green-200 text-center">
                        <p className="text-5xl font-arabic text-green-700 mb-3 leading-loose">
                            {currentDhikr.arabic_text}
                        </p>
                        <p className="text-lg font-semibold text-gray-800 mb-1">
                            {currentDhikr.title_english}
                        </p>
                        {currentDhikr.english_transliteration && (
                            <p className="text-sm italic text-gray-600 mb-2">
                                {currentDhikr.english_transliteration}
                            </p>
                        )}
                        <p className="text-sm text-gray-600">
                            {currentDhikr.translation_english}
                        </p>
                        {currentDhikr.benefits_english && (
                            <div className="mt-4 pt-4 border-t border-green-200">
                                <p className="text-xs text-green-700">
                                    <strong>Benefits:</strong> {currentDhikr.benefits_english}
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Counter */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <div className="text-center mb-6">
                        <p className="text-sm text-gray-500 mb-2">Current Count</p>
                        <p className="text-8xl font-bold text-green-700 mb-4">{count}</p>
                        <p className="text-gray-600">
                            Goal: <span className="font-semibold">{goal}</span>
                        </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-6">
                        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-green-500 to-green-600 h-full transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <p className="text-center text-sm text-gray-600 mt-2">
                            {progress.toFixed(0)}% Complete
                        </p>
                    </div>

                    {/* Counter Button */}
                    <button
                        onClick={handleIncrement}
                        className="w-full h-32 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-2xl text-2xl font-bold shadow-lg active:scale-95 transition-transform mb-4"
                    >
                        TAP TO COUNT
                    </button>

                    {/* Controls */}
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={handleReset}
                            className="py-3 bg-gray-200 hover:bg-gray-300 rounded-xl font-semibold text-gray-700"
                        >
                            Reset
                        </button>
                        <button
                            onClick={() => {
                                const newGoal = prompt('Enter new goal:', goal.toString());
                                if (newGoal && !isNaN(parseInt(newGoal))) {
                                    setGoal(parseInt(newGoal));
                                }
                            }}
                            className="py-3 bg-green-100 hover:bg-green-200 rounded-xl font-semibold text-green-700"
                        >
                            Set Goal
                        </button>
                    </div>
                </div>

                {/* Reference */}
                {currentDhikr?.reference_english && (
                    <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200 mb-4">
                        <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                            <span>📚</span>
                            <span>Reference</span>
                        </h3>
                        <p className="text-sm text-gray-700">
                            {currentDhikr.reference_english}
                        </p>
                    </div>
                )}

                {/* Tip */}
                <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
                    <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                        <span>💡</span>
                        <span>Tip</span>
                    </h3>
                    <p className="text-sm text-gray-700">
                        The Prophet Muhammad (ﷺ) said: "Two words are light on the tongue, heavy on the Scale, and beloved to the Most Merciful: SubhanAllah wa bihamdihi, SubhanAllahil-Azeem."
                    </p>
                </div>
            </div>
        </div>
    );
}
