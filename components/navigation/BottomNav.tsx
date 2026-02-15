'use client';

import { Home, Book, Clock, MapPin, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

export function BottomNav() {
    const pathname = usePathname();
    const t = useTranslations('common');

    const getLocale = () => {
        if (pathname.startsWith('/bn')) return 'bn';
        if (pathname.startsWith('/en')) return 'en';
        return 'bn';
    };

    const locale = getLocale();

    const navItems = [
        { icon: Home, label: t('home'), href: `/${locale}` },
        { icon: Book, label: t('quran.quran'), href: `/${locale}/quran` },
        { icon: Clock, label: t('prayer.prayerTimes'), href: `/${locale}/prayer-times` },
        { icon: MapPin, label: t('mosque.mosques'), href: `/${locale}/mosques` },
        { icon: Menu, label: t('more'), href: `/${locale}/more` },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg z-50">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="flex justify-around items-center h-16">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${isActive
                                        ? 'text-primary-600 dark:text-primary-400'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-primary-500'
                                    }`}
                            >
                                <Icon className="w-6 h-6" />
                                <span className="text-xs mt-1 font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
