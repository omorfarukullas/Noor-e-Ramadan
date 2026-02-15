import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

export default async function MosquesPage() {
    // Fetch all mosques from database
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);

    const { data: mosques, error } = await supabase
        .from('mosques')
        .select('*')
        .eq('is_verified', true)
        .order('name_english', { ascending: true });

    const totalMosques = mosques?.length || 0;

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <a href="/" className="inline-block text-green-600 hover:text-green-700 mb-4">
                        ← Back to Home
                    </a>
                    <div className="text-5xl mb-4">🕌</div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        Mosque Finder
                    </h1>
                    <p className="text-gray-600">
                        {totalMosques} mosques in Bangladesh
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 border-2 border-red-200 text-red-700 rounded-xl p-4 mb-6">
                        <p className="font-semibold">Error loading mosques</p>
                        <p className="text-sm">{error.message}</p>
                    </div>
                )}

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <FeatureCard
                        icon="🗺️"
                        title="Interactive Map"
                        description="Browse mosques with GPS coordinates"
                    />
                    <FeatureCard
                        icon="📍"
                        title="Detailed Info"
                        description="Prayer times, facilities, and contact information"
                    />
                    <FeatureCard
                        icon="🕌"
                        title="Historical Sites"
                        description="Discover UNESCO heritage mosques"
                    />
                    <FeatureCard
                        icon="⭐"
                        title="Save Favorites"
                        description="Bookmark your frequently visited mosques"
                    />
                </div>

                {/* All Mosques */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                        Famous Mosques in Bangladesh
                    </h3>

                    {mosques && mosques.length > 0 ? (
                        <div className="space-y-4">
                            {mosques.map((mosque: any) => (
                                <div
                                    key={mosque.id}
                                    className="p-6 rounded-xl border-2 border-gray-200 hover:border-green-300 hover:shadow-md transition-all"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="text-4xl flex-shrin k-0">🕌</div>
                                        <div className="flex-1">
                                            {/* Name */}
                                            <h4 className="font-bold text-gray-800 text-lg mb-1">
                                                {mosque.name_english}
                                            </h4>
                                            {mosque.name_bangla && (
                                                <p className="text-green-600 mb-2">{mosque.name_bangla}</p>
                                            )}

                                            {/* Description */}
                                            {mosque.description_english && (
                                                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                                    {mosque.description_english}
                                                </p>
                                            )}

                                            {/* Location */}
                                            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                                                <span className="flex items-center gap-1">
                                                    📍 {mosque.address_english}
                                                </span>
                                                {mosque.phone && (
                                                    <span className="flex items-center gap-1">
                                                        📞 {mosque.phone}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Prayer Times */}
                                            {(mosque.iftar_time || mosque.taraweeh_time) && (
                                                <div className="flex flex-wrap gap-4 text-xs text-green-700 bg-green-50 p-2 rounded-lg mb-3">
                                                    {mosque.iftar_time && (
                                                        <span>🌙 Iftar: {mosque.iftar_time}</span>
                                                    )}
                                                    {mosque.taraweeh_time && (
                                                        <span>🕌 Taraweeh: {mosque.taraweeh_time}</span>
                                                    )}
                                                </div>
                                            )}

                                            {/* Facilities */}
                                            {mosque.facilities && (
                                                <div className="flex flex-wrap gap-2 mt-2">
                                                    {mosque.facilities.parking && (
                                                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">🚗 Parking</span>
                                                    )}
                                                    {mosque.facilities.ac && (
                                                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">❄️ AC</span>
                                                    )}
                                                    {mosque.facilities.wudu_area && (
                                                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">💧 Wudu</span>
                                                    )}
                                                    {mosque.facilities.womens_section && (
                                                        <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded">👩 Women's Section</span>
                                                    )}
                                                    {mosque.facilities.wheelchair_accessible && (
                                                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">♿ Accessible</span>
                                                    )}
                                                </div>
                                            )}

                                            {/* GPS Coordinates */}
                                            {mosque.latitude && mosque.longitude && (
                                                <div className="text-xs text-gray-400 mt-2">
                                                    📌 GPS: {mosque.latitude.toFixed(6)}, {mosque.longitude.toFixed(6)}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-500">No mosques found. Please import seed data.</p>
                        </div>
                    )}

                    {totalMosques > 0 && (
                        <p className="text-center text-gray-500 text-sm mt-6 pt-4 border-t">
                            {totalMosques} verified mosques across Bangladesh
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
    return (
        <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
            <div className="text-4xl mb-3">{icon}</div>
            <h3 className="font-bold text-gray-800 mb-2">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
        </div>
    );
}
