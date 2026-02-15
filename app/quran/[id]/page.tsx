import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Fetch verses from Quran API
async function fetchSurahVerses(surahNumber: number) {
    try {
        // Fetch Arabic text
        const arabicRes = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`);
        const arabicData = await arabicRes.json();

        // Fetch English translation
        const englishRes = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/en.asad`);
        const englishData = await englishRes.json();

        // Fetch Bangla translation  
        const banglaRes = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/bn.bengali`);
        const banglaData = await banglaRes.json();

        if (arabicData.code === 200 && englishData.code === 200 && banglaData.code === 200) {
            const verses = arabicData.data.ayahs.map((ayah: any, index: number) => ({
                number: ayah.numberInSurah,
                arabic: ayah.text,
                english: englishData.data.ayahs[index]?.text || '',
                bangla: banglaData.data.ayahs[index]?.text || ''
            }));
            return verses;
        }

        return [];
    } catch (error) {
        console.error('Error fetching verses:', error);
        return [];
    }
}

export default async function SurahDetailPage({ params }: { params: { id: string } }) {
    const surahNumber = parseInt(params.id);

    if (isNaN(surahNumber) || surahNumber < 1 || surahNumber > 114) {
        notFound();
    }

    const cookieStore = cookies();
    const supabase = createClient(cookieStore);

    // Fetch the specific surah from database
    const { data: surah, error } = await supabase
        .from('quran_surahs')
        .select('*')
        .eq('number', surahNumber)
        .single();

    if (error || !surah) {
        notFound();
    }

    // Fetch verses from API
    const verses = await fetchSurahVerses(surahNumber);

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <Link href="/quran" className="inline-block text-green-600 hover:text-green-700 mb-4">
                        ← Back to All Surahs
                    </Link>
                </div>

                {/* Surah Header */}
                <div className="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-2xl p-8 mb-6 text-center">
                    <div className="mb-4">
                        <div className="inline-block bg-white bg-opacity-20 rounded-full px-4 py-2">
                            <span className="text-sm font-semibold">Surah {surah.number}</span>
                        </div>
                    </div>
                    <h1 className="text-5xl font-arabic mb-3 leading-loose">
                        {surah.name_arabic}
                    </h1>
                    <h2 className="text-3xl font-bold mb-2">{surah.name_transliteration}</h2>
                    <p className="text-xl text-green-100 mb-4">{surah.name_english}</p>
                    <div className="flex items-center justify-center gap-6 text-sm">
                        <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">
                            {surah.total_ayahs} Verses
                        </span>
                        <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">
                            {surah.revelation_type}
                        </span>
                    </div>
                </div>

                {/* Description */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">About This Surah</h3>

                    {/* English Description */}
                    {surah.description_english && (
                        <div className="mb-4 p-4 bg-gray-50 rounded-xl">
                            <p className="text-gray-700 leading-relaxed">{surah.description_english}</p>
                        </div>
                    )}

                    {/* Bangla Description */}
                    {surah.description_bangla && (
                        <div className="p-4 bg-green-50 rounded-xl">
                            <p className="text-gray-700 leading-relaxed">{surah.description_bangla}</p>
                        </div>
                    )}
                </div>

                {/* Bismillah (except for Surah 9) */}
                {surahNumber !== 1 && surahNumber !== 9 && (
                    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 text-center">
                        <p className="text-4xl font-arabic text-green-700 leading-loose">
                            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                            Bismillahir Rahmanir Raheem
                        </p>
                        <p className="text-xs text-gray-500">
                            In the name of Allah, the Most Gracious, the Most Merciful
                        </p>
                    </div>
                )}

                {/* Verses */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center justify-between">
                        <span>Verses ({verses.length})</span>
                        {verses.length > 0 && (
                            <span className="text-sm font-normal text-green-600">
                                ✓ Loaded from API
                            </span>
                        )}
                    </h3>

                    {verses.length > 0 ? (
                        <div className="space-y-6">
                            {verses.map((verse: any) => (
                                <div key={verse.number} className="border-b last:border-b-0 pb-6 last:pb-0">
                                    {/* Verse Number */}
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                                                {verse.number}
                                            </div>
                                            <span className="text-sm text-gray-500">Ayah {verse.number}</span>
                                        </div>
                                    </div>

                                    {/* Arabic Text */}
                                    <div className="mb-4 p-6 bg-gradient-to-br from-green-50 to-white rounded-xl border-2 border-green-100">
                                        <p className="text-3xl font-arabic text-right text-green-800 leading-loose">
                                            {verse.arabic}
                                        </p>
                                    </div>

                                    {/* English Translation */}
                                    <div className="mb-3 p-4 bg-blue-50 rounded-xl">
                                        <p className="text-xs font-semibold text-blue-700 mb-2">English Translation:</p>
                                        <p className="text-gray-700 leading-relaxed">
                                            {verse.english}
                                        </p>
                                    </div>

                                    {/* Bangla Translation */}
                                    <div className="p-4 bg-purple-50 rounded-xl">
                                        <p className="text-xs font-semibold text-purple-700 mb-2">বাংলা অনুবাদ:</p>
                                        <p className="text-gray-700 leading-relaxed">
                                            {verse.bangla}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <div className="text-5xl mb-4">⏳</div>
                            <p className="text-gray-600">Loading verses...</p>
                            <p className="text-sm text-gray-500 mt-2">Fetching from Quran API</p>
                        </div>
                    )}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                    {surah.number > 1 ? (
                        <Link
                            href={`/quran/${surah.number - 1}`}
                            className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors"
                        >
                            ← Previous Surah
                        </Link>
                    ) : (
                        <div />
                    )}

                    {surah.number < 114 && (
                        <Link
                            href={`/quran/${surah.number + 1}`}
                            className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors"
                        >
                            Next Surah →
                        </Link>
                    )}
                </div>

                {/* Source Attribution */}
                <div className="mt-6 text-center text-xs text-gray-500">
                    <p>Verses fetched from Al-Quran Cloud API</p>
                    <p className="mt-1">Arabic text • English translation (Muhammad Asad) • Bangla translation</p>
                </div>
            </div>
        </div>
    );
}
