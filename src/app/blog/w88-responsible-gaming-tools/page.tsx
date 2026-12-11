import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-responsible-gaming-tools";
const TITLE = "W88 Responsible Gaming Tools \u2013 Deposit Limits, Cool-Off & Self-Exclusion";
const DESCRIPTION = "Use W88 responsible gaming controls: deposit limits, session reality checks, cool-off and self-exclusion mindset for Pakistan players. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 responsible gaming", "W88 deposit limit", "W88 self exclusion", "W88 cool off", "play safe W88"],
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
    q: "Can I reverse a cool-off instantly?",
    a: "Often no \u2014 that is the point. Check the tool\u2019s rules.",
  },
  {
    q: "Is responsible gaming only for addicts?",
    a: "No \u2014 every player should use budgets.",
  },
  {
    q: "What age is required?",
    a: "Adults 21+ only on this W88 Pakistan site.",
  },
  {
    q: "Where can I read more on safety?",
    a: "See our safety guide: Is W88 Safe and Legal in Pakistan?",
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
        <span className="text-gray-300">Responsible Gaming</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Responsible Gaming Tools for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Use W88 responsible gaming controls: deposit limits, session reality checks, cool-off and self-exclusion mindset for Pakistan players. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Why tools matter</h2>
        <p>
          Gambling can become harmful. Limits help you stick to entertainment spending. W88 messaging and account tools support cooler decisions — use them early, not after a crisis.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Deposit and loss limits</h2>
        <p>
          If the lobby offers deposit, loss or stake limits, set them to your monthly budget. Do not raise limits while emotional.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Cool-off periods</h2>
        <p>
          A short cool-off pauses play so you can reset. Use it after a big win or loss when impulses run high.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Self-exclusion mindset</h2>
        <p>
          If gambling harms your finances or relationships, stop and seek help. Self-exclusion is for serious breaks — take it seriously and do not open new accounts to bypass it.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Practical habits</h2>
        <p>
          21+ only, never chase losses, keep entertainment money separate from rent/food, and talk to someone if play feels compulsory.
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
