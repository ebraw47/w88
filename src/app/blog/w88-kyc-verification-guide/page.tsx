import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-kyc-verification-guide";
const TITLE = "W88 KYC Verification Guide \u2013 ID, Address, Selfie & Rejection Fixes";
const DESCRIPTION = "Complete W88 KYC in Pakistan: ID document tips, proof of address, selfie checks, common rejection reasons and how to resubmit. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 KYC", "W88 verification", "W88 ID upload", "W88 documents", "W88 account verify Pakistan"],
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
    q: "Can I withdraw without KYC?",
    a: "Sometimes small cash-outs work first, but verification is commonly required before larger payouts.",
  },
  {
    q: "Is CNIC accepted?",
    a: "Follow the document list shown in your verification form \u2014 use what the lobby requests.",
  },
  {
    q: "How long does KYC take?",
    a: "It varies. Submit clear files once to avoid repeats.",
  },
  {
    q: "Who sees my documents?",
    a: "Use only the official lobby upload \u2014 never send IDs to random chat contacts.",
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
        <span className="text-gray-300">KYC Verification</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 KYC / Verification Guide for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Complete W88 KYC in Pakistan: ID document tips, proof of address, selfie checks, common rejection reasons and how to resubmit. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Why W88 asks for KYC</h2>
        <p>
          Verification protects accounts, confirms you are 21+, and helps match banking details to the profile name. Withdrawals can pause until checks finish.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Documents often requested</h2>
        <p>
          A clear government ID, sometimes proof of address, and a selfie holding the ID. Banking screenshots may be requested if deposits need review.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">How to submit clean photos</h2>
        <p>
          Use good lighting, no crop of edges, readable text, original colours, and no filters. File size and format should match the upload form instructions.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Common rejection reasons</h2>
        <p>
          Blurry images, mismatched names, expired ID, edited screenshots, or details that do not match Banking Details. Fix the exact issue noted by support, then resubmit.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">After approval</h2>
        <p>
          Keep using the same legal name on wallets and banks. Re-verification can happen again for larger withdrawals or security triggers.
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
