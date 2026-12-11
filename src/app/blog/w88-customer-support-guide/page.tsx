import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-customer-support-guide";
const TITLE = "W88 Customer Support Guide \u2013 Live Chat, Email & What to Prepare";
const DESCRIPTION = "Contact W88 support from Pakistan: live chat tips, support email, what evidence to prepare, and how to escalate deposit or withdrawal issues. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 support", "W88 live chat", "W88 customer service", "W88 help Pakistan", "W88 contact"],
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
    q: "What email should I use?",
    a: "support@w88.net.pk for official support and banking follow-ups from this site\u2019s constants.",
  },
  {
    q: "Can Facebook replace live chat?",
    a: "Use Facebook only as an official page reference \u2014 cashier problems belong in lobby chat/email.",
  },
  {
    q: "What language works?",
    a: "English is standard in the lobby; keep messages clear and short.",
  },
  {
    q: "Should I share my password?",
    a: "Never.",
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
        <span className="text-gray-300">Customer Support</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Customer Support Guide for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Contact W88 support from Pakistan: live chat tips, support email, what evidence to prepare, and how to escalate deposit or withdrawal issues. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Support channels</h2>
        <p>
          Use in-lobby live chat first for urgent cashier issues. Email support@w88.net.pk for tickets you need on record. Prefer official channels over social DMs from strangers.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">What to prepare before chatting</h2>
        <p>
          Username, registered email/mobile, approximate time (with timezone), amount, payment method, transaction ID or receipt screenshot, and a short description of what you already tried.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Deposit and withdrawal tickets</h2>
        <p>
          For missing deposits, attach the bank/JazzCash/EasyPaisa proof. For delayed withdrawals, note the request ID and status shown in history.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Response expectations</h2>
        <p>
          Chat is usually fastest for simple questions. Complex banking reviews take longer. Be polite, stick to facts, and avoid opening duplicate tickets that confuse the queue.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Red flags</h2>
        <p>
          Nobody from support should ask you to send money to a personal wallet to ‘unlock’ funds. Stay inside the official lobby.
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
