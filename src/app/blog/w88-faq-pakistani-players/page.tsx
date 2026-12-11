import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-faq-pakistani-players";
const TITLE = "W88 FAQ for Pakistani Players \u2013 Top Questions Answered";
const DESCRIPTION = "Short answers to the top W88 questions from Pakistan: join, PKR, JazzCash, EasyPaisa, bonuses, KYC, app access and safety. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 FAQ", "W88 Pakistan FAQ", "W88 questions", "W88 help Pakistan", "W88 JazzCash FAQ"],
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
    q: "How do I join W88 Pakistan?",
    a: "Use the official join/referral button on this site and complete registration in the lobby.",
  },
  {
    q: "Can I use JazzCash?",
    a: "Yes \u2014 bind your number in Banking Details and follow Cashier steps.",
  },
  {
    q: "Can I use EasyPaisa?",
    a: "Yes \u2014 same Banking Details flow with your own wallet.",
  },
  {
    q: "Is there a welcome bonus?",
    a: "Often promoted (for example a $50 100% style welcome) \u2014 confirm live terms.",
  },
  {
    q: "What is the minimum age?",
    a: "21+ only.",
  },
  {
    q: "Is W88 on Google Play?",
    a: "Access is via official lobby/download flows rather than relying on store search.",
  },
  {
    q: "How do I verify my account?",
    a: "Upload clear ID/selfie files when the KYC form asks.",
  },
  {
    q: "Why is my withdrawal pending?",
    a: "Bank windows, KYC or bonus wagering unfinished are common reasons.",
  },
  {
    q: "Can I play on iPhone?",
    a: "Yes via mobile browser lobby when available.",
  },
  {
    q: "Who do I contact for help?",
    a: "In-lobby live chat or support@w88.net.pk.",
  },
  {
    q: "Are winnings guaranteed?",
    a: "No.",
  },
  {
    q: "Should I share OTP with agents?",
    a: "Never.",
  },
  {
    q: "Can I change currency later?",
    a: "Often locked after signup \u2014 choose PKR carefully at registration.",
  },
  {
    q: "Do referrals pay me?",
    a: "Grab A Member pays when conditions are met \u2014 read that guide.",
  },
  {
    q: "Where are full deposit steps?",
    a: "See the W88 Deposit Guide for Pakistan.",
  },
  {
    q: "Where are withdraw steps?",
    a: "See the W88 Withdraw Money Guide.",
  },
  {
    q: "Is gambling risk-free?",
    a: "No \u2014 only use spare money.",
  },
  {
    q: "What if a deposit is missing?",
    a: "Send receipt details to support; do not re-pay blindly.",
  },
  {
    q: "Can I open multiple accounts?",
    a: "Duplicate accounts usually violate terms.",
  },
  {
    q: "Where is the blog hub?",
    a: "Visit /blog for all Pakistan guides.",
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
        <span className="text-gray-300">Pakistan FAQ</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 FAQ for Pakistani Players</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Short answers to the top W88 questions from Pakistan: join, PKR, JazzCash, EasyPaisa, bonuses, KYC, app access and safety. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Account & access</h2>
        <p>
          Join via the official referral lobby, register with accurate details, choose PKR when available, and log in on mobile browser or PC. Keep 21+.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Money in and out</h2>
        <p>
          Bind bank/JazzCash/EasyPaisa in Banking Details, deposit through Cashier/Bank Transfer instructions, withdraw to your own accounts, and keep receipts.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Bonuses & referrals</h2>
        <p>
          Read wagering before opting in. Grab A Member is a referral reward with its own rules. Codes and welcome offers often do not stack.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Safety & support</h2>
        <p>
          Use official links only, enable strong passwords, complete KYC with clear documents, and contact live chat/email with full evidence when something fails.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">More deep guides</h2>
        <p>
          Use the linked articles below for step-by-step deposit, withdraw, join, and safety walkthroughs.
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
