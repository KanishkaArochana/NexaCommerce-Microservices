interface TrustItem {
    id: string;
    title: string;
    subtitle: string;
    icon: 'shipping' | 'returns' | 'security' | 'support';
}

const TRUST_ITEMS: TrustItem[] = [
    {
        id: 'shipping',
        title: 'Free Shipping',
        subtitle: 'On orders over $50',
        icon: 'shipping',
    },
    {
        id: 'returns',
        title: 'Easy Returns',
        subtitle: '30-day hassle free',
        icon: 'returns',
    },
    {
        id: 'security',
        title: 'Secure Payments',
        subtitle: '100% safe & secure',
        icon: 'security',
    },
    {
        id: 'support',
        title: '24/7 Support',
        subtitle: "We're always here",
        icon: 'support',
    },
];

function TrustIcon({ type }: { type: TrustItem['icon'] }) {
    switch (type) {
        case 'shipping':
            return (
                <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2h2.586a2 2 0 0 1 1.414.586l2.414 2.414A2 2 0 0 1 23 11.414V17a2 2 0 0 1-2 2h-1.05a3 3 0 0 1-5.9 0H9.95a3 3 0 0 1-5.9 0H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h0zm13 4v4h5v-1.586L18.586 9H16zM7 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
                </svg>
            );
        case 'returns':
            return (
                <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12a9 9 0 0 0-15.5-6.36L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M3 12a9 9 0 0 0 15.5 6.36L21 16" />
                    <path d="M21 21v-5h-5" />
                </svg>
            );
        case 'security':
            return (
                <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.25c.3 0 .6.06.87.18l7.5 3.25A2 2 0 0 1 21.5 7.5v4.4c0 5.38-3.85 9.16-9.03 10.76a1.75 1.75 0 0 1-.94 0C6.35 21.06 2.5 17.28 2.5 11.9V7.5a2 2 0 0 1 1.13-1.82l7.5-3.25c.27-.12.57-.18.87-.18zm2.78 7.47a.75.75 0 0 0-1.06-1.06L11 11.38l-1.22-1.22a.75.75 0 0 0-1.06 1.06l1.75 1.75a.75.75 0 0 0 1.06 0l3.25-3.26z" />
                </svg>
            );
        case 'support':
            return (
                <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
                    <rect x="2" y="12" width="4" height="6" rx="2" />
                    <rect x="18" y="12" width="4" height="6" rx="2" />
                    <path d="M20 18a4 4 0 0 1-4 4h-3" />
                </svg>
            );
    }
}

export default function TrustStrip() {
    return (
        <section
            aria-label="Store benefits"
            className="rounded-2xl bg-white border border-slate-200/80 shadow-sm px-4 sm:px-6 py-3 sm:py-4 mb-8"
        >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-0 lg:divide-x divide-slate-200/80">
                {TRUST_ITEMS.map((item, index) => (
                    <div
                        key={item.id}
                        className={`flex items-center gap-2.5 sm:gap-4 py-1 ${
                            index === 0 ? 'lg:pr-6' : index === TRUST_ITEMS.length - 1 ? 'lg:pl-8' : 'lg:px-8'
                        }`}
                    >
                        <div className="flex h-9 w-9 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-blue-50/90">
                            <TrustIcon type={item.icon} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                                {item.title}
                            </p>
                            <p className="text-[11px] sm:text-sm text-slate-500 leading-snug truncate">
                                {item.subtitle}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}