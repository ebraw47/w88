import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-account-security-checklist";
const TITLE = "W88 Account Security Checklist \u2013 Password, 2FA & Phishing Warnings";
const DESCRIPTION = "Secure your W88 account in Pakistan: strong passwords, 2FA if available, phishing link warnings and device hygiene. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 security", "W88 2FA", "W88 phishing", "W88 password", "W88 scam warning"],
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
    q: "Can W88 staff ask for my password?",
    a: "Never.",
  },
  {
    q: "Are QR codes in chats safe for login?",
    a: "Treat unexpected QR logins as suspicious.",
  },
  {
    q: "Should I use public Wi-Fi for cashier?",
    a: "Prefer trusted networks for deposits and withdrawals.",
  },
  {
    q: "Is sharing OTP with an \u2018agent\u2019 okay?",
    a: "No \u2014 OTPs are for you only.",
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
        <span className="text-gray-300">Account Security</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Account Security Checklist for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Secure your W88 account in Pakistan: strong passwords, 2FA if available, phishing link warnings and device hygiene. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Password basics</h2>
        <p>
          Use a unique password for W88 — not your email or JazzCash password. Longer passphrases beat short complex codes you reuse everywhere.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Two-factor authentication</h2>
        <p>
          If the lobby offers 2FA or OTP extra locks, enable them. Protect the phone number and email tied to your account.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Phishing and fake links</h2>
        <p>
          Scammers clone deposit pages and send ‘agent’ links. Only open your bookmarked official referral lobby. Check the domain before logging in.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Device hygiene</h2>
        <p>
          Keep OS/browser updated, avoid jailbreak/root sideload stores, and do not save passwords on shared cafés or family phones without a lock screen.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">If you suspect a breach</h2>
        <p>
          Change your password immediately, contact official support, review transaction history, and secure your email inbox first.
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
