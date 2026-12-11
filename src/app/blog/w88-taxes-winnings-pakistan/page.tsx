import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-taxes-winnings-pakistan";
const TITLE = "W88 Taxes / Winnings in Pakistan \u2013 Informal FAQ (Not Legal Advice)";
const DESCRIPTION = "Informal FAQ on W88 winnings and tax questions in Pakistan. Not legal or tax advice \u2014 verify with qualified professionals and official rules. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 tax", "W88 winnings Pakistan", "gambling tax Pakistan", "W88 withdraw tax"],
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
    q: "Does W88 pay my taxes for me?",
    a: "Do not assume that. Confirm with a professional.",
  },
  {
    q: "Is this legal advice?",
    a: "No.",
  },
  {
    q: "Should tipster channels guide my taxes?",
    a: "No.",
  },
  {
    q: "What if support asks for source-of-funds documents?",
    a: "That can be a compliance check \u2014 provide honest documents via official upload channels only.",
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
        <span className="text-gray-300">Taxes & Winnings</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Taxes & Winnings Reality Check for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Informal FAQ on W88 winnings and tax questions in Pakistan. Not legal or tax advice — verify with qualified professionals and official rules. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Important disclaimer</h2>
        <p>
          This page is general information only — not legal, tax or accounting advice. Pakistan rules can be complex and change. Speak to a qualified professional about your situation.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Winnings are not ‘salary’</h2>
        <p>
          Treat gambling results as uncertain entertainment outcomes. Do not budget rent or family expenses against expected wins.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Records to keep</h2>
        <p>
          If you need personal records, store deposit/withdrawal confirmations and lobby history exports where available. Clear books help any professional review.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Platform fees vs government tax</h2>
        <p>
          Payment fees or conversion spreads are not the same as personal tax obligations. Read Cashier notices separately from tax law questions.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Practical takeaway</h2>
        <p>
          Play only what you can afford. For tax treatment of any income or gains, rely on official guidance and licensed advisors — not tip groups.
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
