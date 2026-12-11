import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-sports-betting-guide-pakistan";
const TITLE = "W88 Sports Betting Guide Pakistan \u2013 Markets, Odds & Live Betting";
const DESCRIPTION = "Beginner sportsbook guide for W88 Pakistan: popular markets, odds types, singles vs parlays, live betting basics and bankroll tips. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 sports", "W88 sports betting", "W88 live betting", "W88 odds Pakistan", "W88 sportsbook"],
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
    q: "Can I bet sports on mobile?",
    a: "Yes \u2014 the W88 Pakistan lobby works in mobile browsers on Android and iOS.",
  },
  {
    q: "What is a parlay?",
    a: "A parlay (accumulator) combines multiple selections; all must win for the ticket to pay.",
  },
  {
    q: "Are live odds delayed?",
    a: "Displays can lag behind the real event. Use caution with last-second bets.",
  },
  {
    q: "Where do winnings go?",
    a: "Settled bets credit your W88 wallet according to the sportsbook rules.",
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
        <span className="text-gray-300">Sports Betting</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Sports Betting Guide for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Beginner sportsbook guide for W88 Pakistan: popular markets, odds types, singles vs parlays, live betting basics and bankroll tips. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Finding Sports in the W88 lobby</h2>
        <p>
          Open the Sports menu from the main lobby. You will see featured matches, leagues and markets. Availability can vary by region and event schedule.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Common market types</h2>
        <p>
          Match winner (1X2), handicaps, totals (over/under), and player or special markets are typical. Always read the market description before you stake.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Odds basics</h2>
        <p>
          Odds show potential return relative to stake. Higher odds mean lower implied probability. Learn how to switch formats in the odds format guide if decimal, Malay or Indo views feel unfamiliar.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Live betting basics</h2>
        <p>
          In-play markets update as the match unfolds. Odds can move quickly and bets may be suspended during major events. Start with small stakes until you understand latency and cash-out options if shown.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Bankroll for sports</h2>
        <p>
          Decide a session budget, prefer singles over large parlays at first, and never chase a losing ticket. Treat sports betting as entertainment, not income.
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
