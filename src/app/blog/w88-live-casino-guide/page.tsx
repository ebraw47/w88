import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-live-casino-guide";
const TITLE = "W88 Live Casino Guide \u2013 Tables, Limits, Etiquette & Popular Games";
const DESCRIPTION = "How to use W88 Live Casino from Pakistan: table limits, popular games, chat etiquette, connection tips and responsible play. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 live casino", "W88 baccarat", "W88 roulette", "W88 live dealer", "W88 casino Pakistan"],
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
    q: "Is live casino fair?",
    a: "Live games are run by licensed studio providers with real dealers. Still, outcomes are random \u2014 you can lose.",
  },
  {
    q: "Can I play live casino on phone?",
    a: "Yes via the mobile lobby when the product is available in your session.",
  },
  {
    q: "What if I disconnect mid-hand?",
    a: "Bets already placed usually follow table rules; reconnect quickly and check history.",
  },
  {
    q: "Are side bets good for beginners?",
    a: "Often higher house edge \u2014 master the main bet first.",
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
        <span className="text-gray-300">Live Casino</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Live Casino Guide for Pakistan Players</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          How to use W88 Live Casino from Pakistan: table limits, popular games, chat etiquette, connection tips and responsible play. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Opening Live Casino</h2>
        <p>
          From the lobby choose Casino or Live Casino. You will see dealer tables with limits and player counts. Pick a table that matches your bankroll.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Popular live games</h2>
        <p>
          Baccarat, roulette, blackjack and game-show style titles are common. Each has its own betting clock and side bets — learn the base rules before adding side bets.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Limits and seating</h2>
        <p>
          Min and max stakes appear on the table tile or inside the room. If a seat is full, watch-only or multi-play modes may be available depending on the provider.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Etiquette and chat</h2>
        <p>
          Be polite in chat, do not spam, and never share personal payment details. Dealers and hosts follow studio rules; respect decisions and timers.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Connection tips</h2>
        <p>
          Use stable Wi-Fi or strong 4G/5G. Close heavy apps. If video lags, lower quality settings if offered or switch tables.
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
