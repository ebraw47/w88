import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-odds-format-guide";
const TITLE = "W88 Odds Format Guide \u2013 Decimal vs Malay vs Indo & How to Switch";
const DESCRIPTION = "Learn W88 sports odds formats used by Pakistan players: decimal, Malay and Indonesian odds, plus how to switch views. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 odds", "Malay odds", "Indo odds", "decimal odds W88", "W88 odds format"],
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
    q: "Which format is best for beginners?",
    a: "Decimal is usually clearest.",
  },
  {
    q: "Does changing format change payout?",
    a: "No \u2014 it is a display change.",
  },
  {
    q: "Why do odds look \u2018smaller\u2019 in Malay?",
    a: "Different scale \u2014 convert before comparing.",
  },
  {
    q: "Can live odds change format mid-bet?",
    a: "Your accepted bet uses the price you took; the board can still move after.",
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
        <span className="text-gray-300">Odds Formats</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Odds Format Guide – Decimal, Malay & Indo</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Learn W88 sports odds formats used by Pakistan players: decimal, Malay and Indonesian odds, plus how to switch views. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Why formats matter</h2>
        <p>
          The same probability can display as decimal, Malay or Indo odds. Switching formats does not change the true price — only the number style.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Decimal odds</h2>
        <p>
          Decimal shows total return including stake. Example: 2.00 returns 2 units for 1 unit staked if the bet wins.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Malay odds</h2>
        <p>
          Malay odds can be positive or negative and are familiar to many Asian sportsbooks. Learn the conversion before staking large amounts.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Indonesian (Indo) odds</h2>
        <p>
          Indo odds also use positive/negative styles tied to stake-to-win relationships. Use a calculator until you are fluent.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">How to switch on W88</h2>
        <p>
          Open sports settings or the odds format control in the sportsbook UI (wording varies). Pick the format you understand best and stick to it for a session.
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
