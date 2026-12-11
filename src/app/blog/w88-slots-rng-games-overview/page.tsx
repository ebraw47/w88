import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-slots-rng-games-overview";
const TITLE = "W88 Slots & RNG Games Overview \u2013 Providers, RTP & Volatility";
const DESCRIPTION = "Beginner guide to W88 slots and RNG games for Pakistan: providers, RTP basics, volatility, demos and bankroll tips. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 slots", "W88 RNG", "W88 RTP", "W88 slot providers", "W88 casino slots Pakistan"],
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
    q: "Do slots have a pattern I can predict?",
    a: "No. Treating spins as predictable is a common myth.",
  },
  {
    q: "Should I use max bet always?",
    a: "No. Bet within your budget; max bet is optional.",
  },
  {
    q: "Can I practise first?",
    a: "Some titles offer demo/fun modes when enabled \u2014 use them to learn features.",
  },
  {
    q: "Do slots count for bonus wagering?",
    a: "Often yes at a high percentage, but always check the specific promo terms.",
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
        <span className="text-gray-300">Slots & RNG</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Slots & RNG Games Overview for Beginners</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Beginner guide to W88 slots and RNG games for Pakistan: providers, RTP basics, volatility, demos and bankroll tips. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">What RNG means</h2>
        <p>
          RNG (random number generator) games — including most slots — produce random outcomes. Past spins do not guarantee future wins.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Providers in the lobby</h2>
        <p>
          W88 lists multiple slot providers. Browse by provider or category, then open a game info panel when available for rules and features.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">RTP basics</h2>
        <p>
          RTP (return to player) is a long-run statistical average, not a promise for your session. A 96% RTP game can still lose in the short term.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Volatility for beginners</h2>
        <p>
          Low volatility tends to give smaller, more frequent hits. High volatility can swing harder. Beginners often prefer lower stakes on medium or lower volatility titles.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Bankroll tips for slots</h2>
        <p>
          Set a loss limit, choose bet sizes that allow many spins, and walk away after a win target or loss limit. Bonus wagering may weight slots differently than other games.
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
