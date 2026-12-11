import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-vs-other-platforms-pakistan";
const TITLE = "W88 vs Other Pakistan Gaming Platforms \u2013 Payments, Games & Support";
const DESCRIPTION = "Side-by-side style comparison framework: how W88 stacks up for Pakistan on payments, live casino, sports, support and responsible tools. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 comparison", "W88 vs", "best gaming app Pakistan", "W88 Pakistan review compare"],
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
    q: "Should I join multiple sites?",
    a: "If you do, keep separate budgets and passwords.",
  },
  {
    q: "Is a bigger bonus always better?",
    a: "No \u2014 heavy wagering can make \u2018big\u2019 offers worse.",
  },
  {
    q: "What matters most in Pakistan?",
    a: "Reliable local payments and honest support usually beat flashy ads.",
  },
  {
    q: "Is this financial advice?",
    a: "No \u2014 entertainment comparison only.",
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
        <span className="text-gray-300">W88 vs Others</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 vs Other Platforms for Pakistan Players</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Side-by-side style comparison framework: how W88 stacks up for Pakistan on payments, live casino, sports, support and responsible tools. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">How to compare fairly</h2>
        <p>
          Ignore hype screenshots. Compare payments you can actually use, game range, support quality, bonus fairness, and whether the lobby stays online on your phone.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Payments</h2>
        <p>
          W88 focuses on Banking Details for bank, JazzCash and EasyPaisa binding plus Cashier bank transfer — strong fit for many Pakistan users when those rails are live.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Games and sports</h2>
        <p>
          Look for live casino depth, slots providers, and sports/cricket coverage. W88’s lobby menu highlights Sports, Casino, Slots and more under one account.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Support and trust signals</h2>
        <p>
          Prefer platforms with clear live chat, documented banking help, and responsible gaming messaging. Avoid apps that push you to pay unknown personal accounts.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Who W88 fits</h2>
        <p>
          Players who want a full lobby (sports + live + slots) with local banking binding. Always test with a small deposit first on any platform.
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
