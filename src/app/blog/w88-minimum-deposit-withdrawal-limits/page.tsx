import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-minimum-deposit-withdrawal-limits";
const TITLE = "W88 Minimum Deposit & Withdrawal Limits \u2013 Fees & Processing Times";
const DESCRIPTION = "How to read W88 min/max deposit and withdrawal limits for Pakistan, possible fees, and typical processing factors by method. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 minimum deposit", "W88 withdrawal limit", "W88 fees", "W88 processing time", "W88 limits Pakistan"],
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
    q: "Why can\u2019t I withdraw my full balance?",
    a: "Bonus locks, open bets, pending verification or method limits can restrict the available amount.",
  },
  {
    q: "Are limits the same for JazzCash and bank?",
    a: "Not always \u2014 check each method\u2019s on-screen range.",
  },
  {
    q: "Do you publish fixed PKR minimums here?",
    a: "No \u2014 live Cashier figures override any example numbers on blogs.",
  },
  {
    q: "What speeds up processing?",
    a: "Matching account names, complete KYC if asked, and clear receipts.",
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
        <span className="text-gray-300">Min Deposit & Withdrawal</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Minimum Deposit & Withdrawal Limits for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          How to read W88 min/max deposit and withdrawal limits for Pakistan, possible fees, and typical processing factors by method. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Where limits appear</h2>
        <p>
          Min and max amounts show in the Cashier before you confirm a deposit or withdrawal. They can differ by payment method and may change without notice on this page.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Deposit limits</h2>
        <p>
          Enter an amount inside the on-screen range. Going below minimum or above maximum will block submission. First-time deposits are best kept small to test the flow.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Withdrawal limits</h2>
        <p>
          Daily or per-transaction caps may apply. Unfinished bonus wagering, incomplete KYC or mismatched banking details can delay or reduce a payout.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Fees and FX</h2>
        <p>
          Some methods may include fees or currency conversion. Confirm the final amount shown before you submit. Keep records of both the lobby ticket and your wallet/bank SMS.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Processing times</h2>
        <p>
          Many requests finish quickly; bank hours, weekends, public holidays and security checks can add time. Pending is not the same as failed — wait and then contact support with proof.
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
