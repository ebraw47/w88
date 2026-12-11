import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-common-errors-fixes";
const TITLE = "W88 Common Errors & Fixes \u2013 Deposit Pending, Withdrawal Stuck, Login Lock";
const DESCRIPTION = "Fix common W88 issues in Pakistan: deposit pending, withdrawal stuck, login lockouts, geo/VPN problems and bonus not credited. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 error", "W88 deposit pending", "W88 withdrawal stuck", "W88 login problem", "W88 fix Pakistan"],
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
    q: "Deposit shows success in JazzCash but not on W88?",
    a: "Collect SMS/receipt and open live chat \u2014 do not re-deposit blindly.",
  },
  {
    q: "Why was my withdrawal rejected?",
    a: "Common causes: name mismatch, incomplete KYC, or bonus restrictions.",
  },
  {
    q: "Site will not load \u2014 what first?",
    a: "Try another network, clear cache, and reopen the official link.",
  },
  {
    q: "Can support ask for remote access apps?",
    a: "No \u2014 refuse and stay on official chat.",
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
        <span className="text-gray-300">Errors & Fixes</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Common Errors & Fixes for Pakistan Players</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Fix common W88 issues in Pakistan: deposit pending, withdrawal stuck, login lockouts, geo/VPN problems and bonus not credited. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Deposit pending or missing</h2>
        <p>
          Wait a few minutes, refresh history, confirm the exact amount and reference, and verify you used the latest Cashier details. Then contact support with the receipt — do not send a second payment immediately.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Withdrawal stuck</h2>
        <p>
          Check for unfinished wagering, pending KYC, mismatched bank name, or open bets. Confirm the request status in history. Gather request ID and screenshots before chatting to support.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Login lock or password errors</h2>
        <p>
          Reset via official forgot-password flow, ensure Caps Lock is off, and try another browser. Avoid repeated guesses that may trigger temporary locks.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Geo / access issues</h2>
        <p>
          Use a normal network without risky public Wi-Fi. If a VPN causes lobby errors, disable it and retry on a stable connection. Always open the official referral URL.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Bonus not credited</h2>
        <p>
          Confirm opt-in, deposit amount, and eligibility. Check Promotions history. If still missing, message support with timestamps.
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
