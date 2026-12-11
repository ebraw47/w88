import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "best-w88-games-low-stakes-pkr";
const TITLE = "Best W88 Games for Low Stakes PKR \u2013 Budget Tables & Slots Tips";
const DESCRIPTION = "Pick W88 games that fit a small PKR bankroll: low table limits, slot bet sizing, and beginner-friendly product picks. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 low stakes", "W88 PKR", "W88 cheap bets", "W88 beginner games", "W88 small bankroll"],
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
    q: "What is a good first deposit for testing?",
    a: "Whatever you can afford to lose while learning \u2014 keep it small.",
  },
  {
    q: "Do low stakes reduce house edge?",
    a: "No \u2014 they only control how fast you can lose.",
  },
  {
    q: "Are progressive jackpots good for tiny budgets?",
    a: "Usually poor fit \u2014 they often need higher bets.",
  },
  {
    q: "Can I find PKR tables specifically?",
    a: "Play in your account currency and read each table\u2019s min stake label.",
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
        <span className="text-gray-300">Low Stakes Games</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Best W88 Games for Low Stakes (PKR Budgets)</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Pick W88 games that fit a small PKR bankroll: low table limits, slot bet sizing, and beginner-friendly product picks. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Set a PKR session budget first</h2>
        <p>
          Decide the total you can lose today. Split it into small bets so you get more playtime instead of one risky spin or wager.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Live tables with lower seats</h2>
        <p>
          Sort or browse tables by minimum stake. Baccarat and roulette rooms often show a range — pick the lowest comfortable limit.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Slots bet sizing</h2>
        <p>
          Open the game’s bet controls and start at the minimum. Increase only if your budget still allows dozens of rounds.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Sports singles on small stakes</h2>
        <p>
          For sports/cricket, place small singles rather than large parlays so variance stays manageable.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Avoid bankroll killers</h2>
        <p>
          Skip high side bets, max-bet challenges and ‘all-in’ mindset. Walk away when the session budget is gone.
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
