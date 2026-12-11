import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-bonuses-promotions-pakistan";
const TITLE = "W88 Bonuses & Promotions Pakistan \u2013 Welcome, Reload, Cashback & Wagering";
const DESCRIPTION = "Understand W88 welcome offers, reload bonuses, cashback and wagering rules for Pakistan. How rollover works, what counts, and when to skip a promo. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 bonus", "W88 promotions", "W88 wagering", "W88 cashback", "W88 welcome bonus Pakistan"],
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
    q: "Do I have to take a W88 bonus?",
    a: "No. You can often deposit without claiming a promotion if you prefer simpler withdrawals.",
  },
  {
    q: "What is wagering?",
    a: "Wagering (rollover) is the amount of qualifying bets you must place before bonus funds or related winnings can be withdrawn.",
  },
  {
    q: "Do all games count toward rollover?",
    a: "No. Slots may count fully while some table or live games count partially or not at all. Check the promo terms.",
  },
  {
    q: "Can promotions change?",
    a: "Yes. Always read the current Promotions page in the official lobby.",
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
        <span className="text-gray-300">Bonuses & Promotions</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Bonuses & Promotions Explained for Pakistan Players</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Understand W88 welcome offers, reload bonuses, cashback and wagering rules for Pakistan. How rollover works, what counts, and when to skip a promo. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">What promotions W88 usually shows</h2>
        <p>
          Pakistan players often see a welcome or first-deposit style offer, reload or deposit match promotions, cashback or rebate-style rewards, and referral campaigns such as Grab A Member. Exact names and percentages change in the Promotions tab — always open the live terms.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">How wagering (rollover) works</h2>
        <p>
          Most bonuses require you to place qualifying bets equal to a multiple of the bonus (and sometimes the deposit). Until that rollover is met, withdrawals of bonus funds or related winnings can be blocked or reduced. Check which games contribute 100%, 50% or 0% toward wagering.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Welcome and reload offers</h2>
        <p>
          A welcome or first-deposit bonus boosts your starting bankroll. Reload offers may appear on later deposits. Opt in only if you plan to play through the rollover; otherwise deposit without a bonus for cleaner cash-outs.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Cashback and rebates</h2>
        <p>
          Cashback returns a portion of net losses over a period. Rebates may credit a small percentage of turnover. These usually have their own claim windows and caps — read the fine print before relying on them.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Smart promo habits</h2>
        <p>
          Set a budget first. Screenshot the terms before you opt in. Track remaining wagering in your account. Never chase losses to finish rollover. If a promo feels confusing, skip it and play with cash only.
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
