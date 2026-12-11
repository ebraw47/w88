import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-payment-methods-pakistan";
const TITLE = "W88 Payment Methods Pakistan \u2013 JazzCash, EasyPaisa, Bank & Crypto";
const DESCRIPTION = "Payment methods for W88 Pakistan: Bank Transfer, JazzCash, EasyPaisa in Banking Details, and crypto if shown in Cashier. Limits can change. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 JazzCash", "W88 EasyPaisa", "W88 bank transfer", "W88 crypto", "W88 payment methods Pakistan"],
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
    q: "Which method is fastest?",
    a: "It depends on banks and queues. Many local transfers are quick, but always allow time for verification.",
  },
  {
    q: "Can I use someone else\u2019s JazzCash?",
    a: "No \u2014 third-party payments risk rejection.",
  },
  {
    q: "Where do I bind wallets?",
    a: "Banking Details in the official lobby.",
  },
  {
    q: "Do methods change?",
    a: "Yes. The Cashier and Banking Details on your screen are authoritative.",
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
        <span className="text-gray-300">Payment Methods</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Payment Methods in Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Payment methods for W88 Pakistan: Bank Transfer, JazzCash, EasyPaisa in Banking Details, and crypto if shown in Cashier. Limits can change. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Methods Pakistan players look for</h2>
        <p>
          In Banking Details you can bind Bank Account, EasyPaisa Phone Number and JazzCash Phone Number (up to 5 each). Deposit often starts with Bank Transfer after registration. A crypto account may also be created when offered.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">JazzCash & EasyPaisa</h2>
        <p>
          Add your own wallet numbers in Banking Details before withdrawing. Names must match your W88 profile. Never send funds to a personal number shared in chat.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Bank transfer</h2>
        <p>
          Follow the exact receiving details shown for each deposit request. Keep the receipt and reference. Do not reuse old account numbers from a previous ticket.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Crypto (if offered)</h2>
        <p>
          If a crypto deposit or wallet appears in your Cashier, use only the address shown for that request, send the correct network, and wait for confirmations.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Safety checklist</h2>
        <p>
          Own-name payments only, official Cashier only, start small, keep screenshots, and contact support with proof if credit is delayed.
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
