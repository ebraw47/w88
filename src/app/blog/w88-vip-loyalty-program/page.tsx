import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-vip-loyalty-program";
const TITLE = "W88 VIP & Loyalty Program \u2013 Tiers, Points & How to Climb";
const DESCRIPTION = "How W88 VIP or loyalty-style rewards typically work for Pakistan players: tiers, points, benefits and realistic expectations. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 VIP", "W88 loyalty", "W88 W Signature Club", "W88 rewards", "W88 VIP tiers"],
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
    q: "Is VIP automatic?",
    a: "Often yes based on activity, but some perks need opt-in.",
  },
  {
    q: "Do all games earn VIP points?",
    a: "Not always \u2014 excluded products may not count.",
  },
  {
    q: "Can VIP waive wagering?",
    a: "Unlikely by default \u2014 read each offer.",
  },
  {
    q: "How do I contact a VIP host?",
    a: "Only through official lobby channels if one is assigned.",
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
        <span className="text-gray-300">VIP / Loyalty</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 VIP / Loyalty Program Explained</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          How W88 VIP or loyalty-style rewards typically work for Pakistan players: tiers, points, benefits and realistic expectations. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Where to find loyalty features</h2>
        <p>
          Look for Rewards, VIP, or W Signature Club style sections in the lobby menu. Names and benefits can change — the in-app page is the source of truth.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Tiers and points</h2>
        <p>
          Higher tiers usually unlock better reload offers, faster support routing, or enhanced cashback. Points generally accumulate from eligible play.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">How players climb</h2>
        <p>
          Consistent eligible activity moves you up over time. Artificial churn just to ‘grind VIP’ often violates responsible play — never deposit only to chase a tier.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Benefits to verify live</h2>
        <p>
          Check host support, birthday offers, higher limits, or exclusive promos if listed. Screenshot terms when you join a VIP campaign.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Realistic expectations</h2>
        <p>
          VIP is a loyalty layer, not guaranteed profit. You can still lose. Keep budgets first.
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
