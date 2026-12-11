import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-change-currency-pkr";
const TITLE = "How to Change Currency to PKR on W88 Pakistan";
const DESCRIPTION = "Select PKR Pakistani Rupee at W88 signup, what to do if currency is locked after registration, and wallet tips for Pakistan players. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 PKR", "W88 currency", "W88 Pakistani Rupee", "change currency W88", "W88 signup PKR"],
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
    q: "Can I hold two currencies?",
    a: "Usually one wallet currency per account \u2014 confirm in lobby.",
  },
  {
    q: "Does PKR guarantee JazzCash deposits?",
    a: "You still must use methods shown in Cashier/Banking Details.",
  },
  {
    q: "Is USDT the same as PKR?",
    a: "No \u2014 different rails if crypto is offered.",
  },
  {
    q: "Where is the selector?",
    a: "On the registration form currency field.",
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
        <span className="text-gray-300">Switch to PKR</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">How to Change Currency / Switch to PKR on W88</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Select PKR Pakistani Rupee at W88 signup, what to do if currency is locked after registration, and wallet tips for Pakistan players. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Choose PKR at registration</h2>
        <p>
          During signup, open the currency selector and choose PKR Pakistani Rupee when listed. This is the cleanest moment to set your wallet currency.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">After registration</h2>
        <p>
          Many platforms lock currency once the account is created or funded. If you cannot switch, contact official support — do not create duplicate accounts to bypass rules.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Why PKR helps</h2>
        <p>
          Local currency simplifies thinking in JazzCash/EasyPaisa amounts and reduces surprise conversion confusion when PKR rails are used.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">If you picked the wrong currency</h2>
        <p>
          Stop depositing, message live chat with your username, and ask whether a correction is possible before you fund the wallet.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Mobile +92 reminder</h2>
        <p>
          Pakistan players also enter a +92 mobile on the register form — keep profile details accurate for banking checks.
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
