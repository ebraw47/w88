import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-free-bet-first-deposit-offer";
const TITLE = "W88 Free Bet / First Deposit Offer Guide \u2013 Claim, Rollover & Expiry";
const DESCRIPTION = "How to claim a W88 first deposit or free-bet style offer in Pakistan: eligibility, opt-in steps, rollover, expiry and common claim mistakes. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 free bet", "W88 first deposit", "W88 welcome offer", "W88 claim bonus", "W88 offer expiry"],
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
    q: "Is the $50 100% welcome related to first deposit?",
    a: "W88 often highlights a $50 100% Welcome Bonus on signup screens. Confirm the live wording and rollover in Promotions before you opt in.",
  },
  {
    q: "Can I withdraw a free bet stake?",
    a: "Usually no \u2014 free bets credit winnings after the stake is settled under the promo rules.",
  },
  {
    q: "What if my bonus did not credit?",
    a: "Refresh, check Promotions history, confirm you opted in and met the deposit amount, then contact support with username, amount and time.",
  },
  {
    q: "Should beginners always claim first deposit offers?",
    a: "Only if you understand the rollover. Many beginners prefer a small cash deposit with no bonus.",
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
        <span className="text-gray-300">Free Bet / First Deposit</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Free Bet & First Deposit Offer Guide for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          How to claim a W88 first deposit or free-bet style offer in Pakistan: eligibility, opt-in steps, rollover, expiry and common claim mistakes. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Eligibility before you claim</h2>
        <p>
          You typically need a verified adult account (21+), a completed registration, and a first qualifying deposit within the amount range shown. Some offers are for new members only and will not apply to existing accounts.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">How to claim step by step</h2>
        <p>
          Join via the official referral lobby, finish registration, open Promotions or the signup banner, read the terms, opt in if required, then deposit the minimum shown. Confirm the bonus or free-bet credit appears in your wallet or promotions panel.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Rollover and free-bet rules</h2>
        <p>
          Free bets and deposit matches almost always carry wagering. Free-bet winnings may exclude the stake. Deadlines matter — unused offers expire. Max cash-out caps can apply on free-bet winnings.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Expiry and cancellation</h2>
        <p>
          Offers expire after a set number of days or hours. Leaving an unused bonus attached can still restrict withdrawals. If you no longer want it, check whether you can forfeit the bonus in the lobby or via support.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Common claim mistakes</h2>
        <p>
          Depositing before opting in, using a third-party payment account, missing the minimum deposit, or playing excluded games can void the offer. Keep screenshots of the terms and your transaction.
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
