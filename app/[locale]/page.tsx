import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { getPrayerTimesByCity } from '@/lib/prayer-times';
import { PrayerDashboard } from '@/components/prayer/PrayerDashboard';

export default async function HomePage({ params }: { params: { locale: string } }) {
    const t = useTranslations();

    // Fetch prayer times for home dashboard
    let prayerData;
    try {
        prayerData = await getPrayerTimesByCity('Dhaka', 'Bangladesh');
    } catch (error) {
        console.error('Failed to fetch prayer times:', error);
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-800">
            <div className="container mx-auto px-4 py-6 max-w-2xl">
                {/* Welcome Header */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-primary-700 dark:text-primary-400 mb-2 font-bengali">
                        {t('welcome')}! 🤲
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                        {t('tagline')}
                    </p>
                </div>

                {/* Prayer Times Dashboard */}
                {prayerData && (
                    <div className="mb-8">
                        <PrayerDashboard
                            timings={prayerData.timings}
                            hijriDate={prayerData.date.hijri.date}
                        />
                    </div>
                )}

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <QuickActionCard
                        icon="📖"
                        title={t('quran.readQuran')}
                        href={`/${params.locale}/quran`}
                    />
                    <QuickActionCard
                        icon="🗺️"
                        title={t('mosque.findMosque')}
                        href={`/${params.locale}/mosques`}
                    />
                    <QuickActionCard
                        icon="🤲"
                        title={t('duas.duas')}
                        href={`/${params.locale}/duas`}
                    />
                    <QuickActionCard
                        icon="📊"
                        title={t('tracker.worshipTracker')}
                        href={`/${params.locale}/tracker`}
                    />
                </div>

                {/* Features Overview */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
                        {t('appName')}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                        Your comprehensive Islamic companion for daily worship, Quran reading, finding mosques, tracking prayers, and more.
                    </p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <FeatureBadge icon="✅" text="Prayer Times" />
                        <FeatureBadge icon="✅" text="Digital Quran" />
                        <FeatureBadge icon="🚧" text="Mosque Finder" />
                        <FeatureBadge icon="🚧" text="Duas Collection" />
                        <FeatureBadge icon="🚧" text="Worship Tracker" />
                        <FeatureBadge icon="🚧" text="Dhikr Counter" />
                        <FeatureBadge icon="🚧" text="Namaz Guide" />
                        <FeatureBadge icon="🚧" text="Islamic Calendar" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function QuickActionCard({ icon, title, href }: { icon: string; title: string; href: string }) {
    return (
        <Link
            href={href}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 hover:shadow-lg transition-all text-center"
        >
            <div className="text-4xl mb-2">{icon}</div>
            <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">{title}</div>
        </Link>
    );
}

function FeatureBadge({ icon, text }: { icon: string; text: string }) {
    return (
        <div className="flex items-center gap-2">
            <span>{icon}</span>
            <span className="text-gray-700 dark:text-gray-300">{text}</span>
        </div>
    );
}
