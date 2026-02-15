import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ReactNode } from 'react';
import { BottomNav } from '@/components/navigation/BottomNav';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';

type Props = {
    children: ReactNode;
    params: { locale: string };
};

export function generateStaticParams() {
    return [{ locale: 'bn' }, { locale: 'en' }];
}

export default async function LocaleLayout({
    children,
    params: { locale }
}: Props) {
    // Validate that the incoming `locale` parameter is valid
    if (locale !== 'bn' && locale !== 'en') {
        notFound();
    }

    // Providing all messages to the client side is the easiest way to get started
    const messages = await getMessages();

    return (
        <NextIntlClientProvider messages={messages}>
            <div className="min-h-screen pb-16">
                {/* Header with Language Switcher */}
                <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
                    <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                        <h1 className="text-xl font-bold text-primary-700 dark:text-primary-400 font-bengali">
                            নূর এ রমজান
                        </h1>
                        <LanguageSwitcher />
                    </div>
                </header>

                {/* Main Content */}
                <main>{children}</main>

                {/* Bottom Navigation */}
                <BottomNav />
            </div>
        </NextIntlClientProvider>
    );
}
