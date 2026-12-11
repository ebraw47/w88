import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-weekend-seasonal-promo-calendar";
const TITLE = "W88 Weekend / Seasonal Promo Calendar \u2013 Recurring Offer Patterns";
const DESCRIPTION = "Typical W88 promo patterns Pakistan players watch for: weekend reloads, sports specials, seasonal events and how to verify dates in-lobby. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 promo calendar", "W88 weekend bonus", "W88 seasonal offer", "W88 events", "W88 promotions schedule"],
  alternates: { canonical: `${SITE_URL}/blog/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/blog/${SLUG}`,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}${LOGO_PATH}`, width: 1200, height: 630, alt: TITLE }],
  },
};

const faqs = [
  {
    q: "Do you publish exact weekly coupons here?",
    a: "No \u2014 live Promotions override blog examples.",
  },
  {
    q: "Are weekend offers automatic?",
    a: "Sometimes opt-in is required.",
  },
  {
    q: "Can seasonal promos stack?",
    a: "Often no.",
  },
  {
    q: "What if a promo ends while I deposit?",
    a: "The timestamp and terms at opt-in/deposit matter \u2014 keep proof.",
  }
];

export default function Page() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <article className="container mx-auto px-4 py-12 max-w-3xl">
      <BlogPostSchema title={TITLE} description={DESCRIPTION} slug={SLUG} datePublished="2026-11-03" dateModified="2026-11-03" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <nav className="text-sm text-gray-400 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:text-accent">Blog</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-300">Promo Calendar</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Weekend & Seasonal Promo Calendar Patterns</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Typical W88 promo patterns Pakistan players watch for: weekend reloads, sports specials, seasonal events and how to verify dates in-lobby. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Recurring patterns (not guarantees)</h2>
        <p>
          Many lobbies rotate weekend reloads, midweek cashback, sports specials around big cricket events, and seasonal festivals. Treat this as a pattern guide — not a fixed public calendar.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Where to confirm dates</h2>
        <p>
          Open Promotions inside the official W88 lobby for start/end times, eligible games and expiry. Screenshots help if terms are updated.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Sports-driven spikes</h2>
        <p>
          Major series and derbies often bring enhanced odds or parlays. Read settlement rules before entering.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Seasonal events</h2>
        <p>
          Holiday campaigns can include deposit matches or mission-style rewards. Opt in only after reading wagering.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">How to use a calendar mindset</h2>
        <p>
          Plan your entertainment budget weekly. Do not deposit simply because a banner is red and flashing.
        </p>

        <p>
          Related guides:{' '}
          <Link href="/blog/how-to-join-w88-pakistan" className="text-accent hover:underline">join W88</Link>,{' '}
          <Link href="/blog/w88-deposit-guide-pakistan" className="text-accent hover:underline">deposit</Link>,{' '}
          <Link href="/blog/w88-withdraw-money-guide" className="text-accent hover:underline">withdraw</Link>,{' '}
          <Link href="/blog/is-w88-safe-legal-pakistan" className="text-accent hover:underline">safety</Link>,{' '}
          <Link href="/blog" className="text-accent hover:underline">all posts</Link>.
        </p>
        <p className="text-base text-gray-400">
          Need help? Use in-lobby live chat or email {SUPPORT_EMAIL}. Gambling involves risk, is restricted to adults
          ({MIN_AGE}+), and should never be treated as income.
        </p>
      </div>

      <div className="mt-10 text-center">
        <DownloadButton size="lg" label="JOIN W88 NOW" />
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-4">Frequently asked questions</h2>
        <FaqList faqs={faqs} />
      </section>

      <div className="mt-12 text-center">
        <DownloadButton size="lg" label="OPEN OFFICIAL W88 LOBBY" />
        <p className="text-sm text-gray-500 mt-4">Official Pakistan lobby · Play responsibly · {MIN_AGE}+ only</p>
      </div>
    </article>
  );
}
