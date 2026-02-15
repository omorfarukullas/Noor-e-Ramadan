import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

export default async function DuasPage() {
    // Fetch all duas from database
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);

    const { data: duas, error } = await supabase
        .from('duas')
        .select('*')
        .order('display_order', { ascending: true });

    // Group duas by category
    const duasByCategory = duas?.reduce((acc: any, dua) => {
        const category = dua.category_english;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(dua);
        return acc;
    }, {}) || {};

    const categories = Object.keys(duasByCategory).map(category => ({
        name: category,
        nameBangla: duasByCategory[category][0]?.category_bangla || category,
        count: duasByCategory[category].length,
        duas: duasByCategory[category]
    }));

    const totalDuas = duas?.length || 0;

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <a href="/" className="inline-block text-green-600 hover:text-green-700 mb-4">
                        ← Back to Home
                    </a>
                    <div className="text-5xl mb-4">🤲</div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        Duas Collection
                    </h1>
                    <p className="text-gray-600">
                        {totalDuas} authentic duas for every occasion
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 border-2 border-red-200 text-red-700 rounded-xl p-4 mb-6">
                        <p className="font-semibold">Error loading duas</p>
                        <p className="text-sm">{error.message}</p>
                    </div>
                )}

                {/* Categories */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Dua Categories</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {categories.map((category, index) => {
                            const colors = [
                                'from-orange-50 to-yellow-50 border-orange-200',
                                'from-green-50 to-emerald-50 border-green-200',
                                'from-purple-50 to-indigo-50 border-purple-200',
                                'from-blue-50 to-cyan-50 border-blue-200',
                                'from-pink-50 to-rose-50 border-pink-200',
                                'from-gray-50 to-slate-50 border-gray-200',
                            ];
                            const icons = ['🌅', '🙏', '🌙', '🤲', '💚', '📖', '🛡️'];

                            return (
                                <div
                                    key={category.name}
                                    className={`bg-gradient-to-br ${colors[index % colors.length]} p-6 rounded-xl border-2 hover:shadow-md transition-all`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="text-3xl">{icons[index % icons.length]}</span>
                                            <div>
                                                <h3 className="font-semibold text-gray-800">{category.name}</h3>
                                                <p className="text-sm text-gray-600">{category.count} duas</p>
                                            </div>
                                        </div>
                                        <span className="text-gray-400">→</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* All Duas */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">
                        All Duas
                    </h3>

                    {duas && duas.length > 0 ? (
                        <div className="space-y-8">
                            {categories.map((category) => (
                                <div key={category.name} className="border-b last:border-b-0 pb-6 last:pb-0">
                                    <h4 className="text-lg font-semibold text-green-700 mb-4 flex items-center gap-2">
                                        <span>{category.name}</span>
                                        <span className="text-sm font-normal text-gray-500">
                                            ({category.count})
                                        </span>
                                    </h4>

                                    <div className="space-y-4">
                                        {category.duas.map((dua: any, index: number) => (
                                            <div key={dua.id} className="p-6 rounded-xl bg-gradient-to-br from-green-50 to-white border-2 border-green-100 hover:border-green-300 transition-all">
                                                {/* Title */}
                                                <div className="flex items-start justify-between mb-3">
                                                    <h5 className="font-semibold text-gray-800 text-lg">
                                                        {dua.title_english}
                                                    </h5>
                                                    {dua.title_arabic && (
                                                        <p className="text-sm font-arabic text-green-600">
                                                            {dua.title_arabic}
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Arabic Text */}
                                                <p className="text-3xl text-right font-arabic text-green-700 mb-4 leading-loose">
                                                    {dua.dua_arabic}
                                                </p>

                                                {/* Transliteration */}
                                                <p className="text-sm italic text-gray-600 mb-3 bg-white p-3 rounded-lg">
                                                    <strong>Transliteration:</strong> {dua.dua_english_transliteration}
                                                </p>

                                                {/* Translation */}
                                                <p className="text-sm text-gray-700 mb-3">
                                                    <strong>Translation:</strong> {dua.translation_english}
                                                </p>

                                                {/* Reference & Benefits */}
                                                <div className="flex flex-wrap gap-4 text-xs text-gray-500 mt-4 pt-3 border-t border-gray-200">
                                                    {dua.reference_english && (
                                                        <span className="flex items-center gap-1">
                                                            <span className="font-semibold">📚 Reference:</span>
                                                            {dua.reference_english}
                                                        </span>
                                                    )}
                                                    {dua.benefits_english && (
                                                        <span className="flex items-center gap-1">
                                                            <span className="font-semibold">✨ Benefits:</span>
                                                            {dua.benefits_english}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-500">No duas found. Please import seed data.</p>
                        </div>
                    )}
                </div>

                {/* Features */}
                <div className="mt-8 grid md:grid-cols-3 gap-4">
                    <div className="bg-green-50 p-4 rounded-xl text-center border-2 border-green-200">
                        <div className="text-3xl mb-2">🔊</div>
                        <p className="text-sm font-semibold text-gray-700">Audio Pronunciation</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-xl text-center border-2 border-green-200">
                        <div className="text-3xl mb-2">⭐</div>
                        <p className="text-sm font-semibold text-gray-700">Save Favorites</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-xl text-center border-2 border-green-200">
                        <div className="text-3xl mb-2">📤</div>
                        <p className="text-sm font-semibold text-gray-700">Share as Image</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
