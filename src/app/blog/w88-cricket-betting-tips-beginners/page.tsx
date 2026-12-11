import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-cricket-betting-tips-beginners";
const TITLE = "W88 Cricket Betting Tips for Beginners \u2013 Match Types, Parlays & Bankroll";
const DESCRIPTION = "Beginner cricket betting on W88 for Pakistan fans: T20, ODI and Test markets, singles vs parlays, and simple bankroll rules. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 cricket", "W88 cricket betting", "cricket tips Pakistan", "W88 T20", "W88 sports cricket"],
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
    q: "Can I bet cricket live on W88?",
    a: "When live markets are offered for a match, yes. Odds move quickly \u2014 stake carefully.",
  },
  {
    q: "Do rain delays void bets?",
    a: "Settlement depends on official match status and market rules. Read the sportsbook rules for abandoned matches.",
  },
  {
    q: "Is parlays better for beginners?",
    a: "Usually no \u2014 singles are easier to manage.",
  },
  {
    q: "Should I chase a bad cricket ticket?",
    a: "No. Chasing losses is a common way to overspend.",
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
        <span className="text-gray-300">Cricket Betting</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Cricket Betting Tips for Beginners in Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Beginner cricket betting on W88 for Pakistan fans: T20, ODI and Test markets, singles vs parlays, and simple bankroll rules. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Why cricket is popular on W88</h2>
        <p>
          Pakistan players often look for international and domestic cricket markets. Check the Sports lobby for live fixtures, series and match pages.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Match formats and markets</h2>
        <p>
          T20, ODI and Test matches offer different tempos. Common markets include match winner, totals, innings runs and popular specials. Read each market’s settlement rules.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Singles vs parlays</h2>
        <p>
          Singles are clearer for beginners. Parlays increase potential payout but one wrong leg loses the ticket. Build confidence with singles before combining selections.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Simple research habits</h2>
        <p>
          Check pitch and weather notes, recent form, and confirmed line-ups when available. Avoid betting only on favourite teams without looking at the price.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Bankroll basics</h2>
        <p>
          Risk a small fixed percentage of your cricket bankroll per bet. Stop when your session limit is hit — win or lose.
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
