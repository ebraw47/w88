import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-promo-code-referral-code-guide";
const TITLE = "W88 Promo Code & Referral Code Guide \u2013 Where to Enter & Stacking Rules";
const DESCRIPTION = "Where to enter W88 promo or referral codes in Pakistan, what usually does not stack, and how Grab A Member differs from deposit codes. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 promo code", "W88 referral code", "W88 affiliate code", "W88 coupon", "W88 invite code"],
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
    q: "Do I need a code to join W88?",
    a: "No \u2014 but using the official referral join link helps track your invite correctly.",
  },
  {
    q: "Can I add a code after registering?",
    a: "Often referral attribution is fixed at signup. Ask support only via official chat if unsure.",
  },
  {
    q: "Why was my code rejected?",
    a: "Expired, already used, region-limited, or incompatible with another active promo.",
  },
  {
    q: "Are social media codes safe?",
    a: "Only if they match what the official Promotions page shows.",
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
        <span className="text-gray-300">Promo & Referral Codes</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Promo Code / Referral Code Guide for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Where to enter W88 promo or referral codes in Pakistan, what usually does not stack, and how Grab A Member differs from deposit codes. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">Referral vs promo codes</h2>
        <p>
          A referral/affiliate track (such as this site’s join link) attributes your signup. A promo code may unlock a specific deposit offer. They are not always the same field.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Where codes appear</h2>
        <p>
          During registration you may see an affiliate or referral field. Later, Promotions may ask you to opt in rather than type a code. Follow the live form labels.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">What usually does not stack</h2>
        <p>
          Welcome offers, free bets and reload codes often cannot be combined. Taking one bonus can make you ineligible for another in the same period.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Grab A Member vs codes</h2>
        <p>
          Grab A Member pays the referrer when a friend meets deposit rules. That is separate from entering a random coupon from social media.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Safe code habits</h2>
        <p>
          Only use codes shown in the official lobby or your trusted referral link. Ignore DMs selling ‘guaranteed’ codes.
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
