import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import Link from 'next/link';

export default async function QuranPage() {
    // Fetch all surahs from database
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);

    const { data: surahs, error } = await supabase
        .from('quran_surahs')
        .select('*')
        .order('number', { ascending: true });

    const totalSurahs = surahs?.length || 0;
    const totalVerses = surahs?.reduce((sum, surah) => sum + (surah.total_ayahs || 0), 0) || 0;

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block text-green-600 hover:text-green-700 mb-4">
                        ← Back to Home
                    </Link>
                    <div className="text-5xl mb-4">📖</div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        Al-Quran Al-Kareem
                    </h1>
                    <p className="text-2xl text-green-600 font-arabic mb-2">
                        القرآن الكريم
                    </p>
                    <p className="text-gray-600">
                        Read the Holy Quran - {totalSurahs} Surahs, {totalVerses} Verses
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 border-2 border-red-200 text-red-700 rounded-xl p-4 mb-6">
                        <p className="font-semibold">Error loading surahs</p>
                        <p className="text-sm">{error.message}</p>
                    </div>
                )}

                {/* All Surahs */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center justify-between">
                        <span>All Surahs</span>
                        <span className="text-sm font-normal text-gray-500">{totalSurahs} Total</span>
                    </h3>

                    <div className="space-y-2 max-h-[600px] overflow-y-auto">
                        {surahs && surahs.length > 0 ? (
                            surahs.map((surah) => (
                                <Link
                                    key={surah.id}
                                    href={`/quran/${surah.number}`}
                                    className="block p-4 rounded-lg border-2 border-gray-200 hover:border-green-400 hover:bg-green-50 hover:shadow-md transition-all group"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-green-600 group-hover:bg-green-700 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 transition-colors">
                                                {surah.number}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-800 group-hover:text-green-700 transition-colors">
                                                    {surah.name_transliteration}
                                                </h4>
                                                <p className="text-sm text-gray-500">{surah.name_english}</p>
                                                {surah.description_english && (
                                                    <p className="text-xs text-gray-400 mt-1 line-clamp-1">
                                                        {surah.description_english}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-arabic text-green-700">{surah.name_arabic}</p>
                                            <p className="text-xs text-gray-500">
                                                {surah.total_ayahs} verses · {surah.revelation_type}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-500">No surahs found. Please import seed data.</p>
                            </div>
                        )}
                    </div>

                    {totalSurahs > 0 && (
                        <div className="mt-6 text-center text-gray-500 pt-4 border-t">
                            <p className="font-semibold">{totalSurahs} Surahs · {totalVerses} Total Verses</p>
                            <p className="text-sm mt-1">Complete Quran Al-Kareem</p>
                        </div>
                    )}
                </div>

                {/* Features Coming */}
                <div className="mt-8 grid md:grid-cols-2 gap-4">
                    <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                        <div className="text-3xl mb-2">🔊</div>
                        <h3 className="font-bold text-gray-800 mb-1">Audio Recitation</h3>
                        <p className="text-sm text-gray-600">Listen to beautiful Quran recitation</p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                        <div className="text-3xl mb-2">🔖</div>
                        <h3 className="font-bold text-gray-800 mb-1">Bookmarks</h3>
                        <p className="text-sm text-gray-600">Save your reading progress</p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                        <div className="text-3xl mb-2">🌐</div>
                        <h3 className="font-bold text-gray-800 mb-1">Bangla Translation</h3>
                        <p className="text-sm text-gray-600">Read in your native language</p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
                        <div className="text-3xl mb-2">🔍</div>
                        <h3 className="font-bold text-gray-800 mb-1">Search</h3>
                        <p className="text-sm text-gray-600">Search verses and topics</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
