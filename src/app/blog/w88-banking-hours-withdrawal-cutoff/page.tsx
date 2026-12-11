import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-banking-hours-withdrawal-cutoff";
const TITLE = "W88 Banking Hours & Cut-off Times for Pakistan Withdrawals";
const DESCRIPTION = "Why W88 Pakistan withdrawals can wait on bank cut-offs, weekends and verification queues \u2014 and how to time cash-out requests. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 withdrawal time", "W88 banking hours", "W88 payout delay", "W88 cut off", "Pakistan withdrawal W88"],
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
    q: "Is an instant withdrawal guaranteed?",
    a: "No \u2014 \u2018pending\u2019 can be normal during bank windows.",
  },
  {
    q: "Do JazzCash payouts ignore bank holidays?",
    a: "Wallet rails can still experience delays \u2014 check your SMS and lobby status.",
  },
  {
    q: "Should I withdraw twice to speed up?",
    a: "No.",
  },
  {
    q: "What status should I screenshot?",
    a: "The withdrawal history entry with time and amount.",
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
        <span className="text-gray-300">Banking Hours</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Banking Hours & Cut-off Times for PK Withdrawals</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Why W88 Pakistan withdrawals can wait on bank cut-offs, weekends and verification queues — and how to time cash-out requests. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Why timing matters</h2>
        <p>
          Even when W88 processes a request, local banks and wallets may post on business-hour cycles. Weekends and public holidays can extend arrival times.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Cut-off mindset</h2>
        <p>
          Submitting near midnight or during peak evening hours can push completion to the next processing window. If you need funds on a specific day, request earlier.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Verification queues</h2>
        <p>
          First withdrawals and larger amounts may trigger KYC or banking checks that pause the clock until documents clear.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">What you can control</h2>
        <p>
          Correct Banking Details, matching names, finished wagering, and clear history statuses. Avoid cancelling and re-opening duplicate requests without guidance.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">How to follow up</h2>
        <p>
          Wait the expected window, then contact support with request ID, amount and method. Polite, complete tickets move faster than repeated empty chats.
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
