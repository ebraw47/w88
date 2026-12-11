import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BlogPostSchema from '@/components/BlogPostSchema';
import FaqList from '@/components/FaqList';
import { SITE_URL, BRAND_NAME, LOGO_PATH, SUPPORT_EMAIL, MIN_AGE } from '@/lib/constants';

const SLUG = "w88-mobile-app-vs-mobile-site";
const TITLE = "W88 Mobile App vs Mobile Site \u2013 Android, iOS & When to Use Each";
const DESCRIPTION = "Compare W88 mobile web lobby vs app-style access for Pakistan: Android and iOS options, install tips, and when the browser site is enough. 21+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["W88 app", "W88 mobile", "W88 APK", "W88 iOS", "W88 mobile site Pakistan"],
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
    q: "Is W88 on the App Store / Play Store?",
    a: "Access is primarily via the official web lobby or lobby Download options \u2014 not relying on store listings.",
  },
  {
    q: "Can I use the same account on phone and PC?",
    a: "Yes. One account; log in on either.",
  },
  {
    q: "Why is my mobile lobby slow?",
    a: "Weak network, outdated browser or too many tabs. Try Wi-Fi and a refresh.",
  },
  {
    q: "Is a home-screen icon safe?",
    a: "Yes if created from the official site you already trust.",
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
        <span className="text-gray-300">App vs Mobile Site</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">W88 Mobile App vs Mobile Site for Pakistan</h1>
      <p className="text-gray-400 text-sm mb-8">Updated November 2026 · W88 Pakistan guide · {MIN_AGE}+ only</p>

      <div className="relative w-full max-w-xs mx-auto mb-10 rounded-xl overflow-hidden border border-gray-800 bg-secondary p-6">
        <Image src={LOGO_PATH} alt={TITLE} width={320} height={320} className="w-full h-auto object-contain" priority />
      </div>

      <div className="prose prose-invert max-w-none space-y-5 text-gray-300 leading-relaxed text-lg">
        <p>
          Compare W88 mobile web lobby vs app-style access for Pakistan: Android and iOS options, install tips, and when the browser site is enough. This guide is for adult players and mirrors what you will see in the official lobby.
        </p>

        <div className="text-center py-2">
          <DownloadButton size="lg" label="OPEN W88 LOBBY" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-8">What most Pakistan players use</h2>
        <p>
          W88 is commonly accessed as a mobile browser lobby (PWA-style) on Android and iPhone. A dedicated Download section may appear in the menu when offered.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Mobile site advantages</h2>
        <p>
          No sideload needed, quick updates, works on both Android and iOS browsers, and easy access via your official referral bookmark.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">When an app/download helps</h2>
        <p>
          If W88 offers an installable shortcut or app package, it can feel faster to reopen. Only install from the official lobby Download flow — never from random APK sites.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">iOS notes</h2>
        <p>
          iPhone users typically stay on Safari/Chrome mobile web or add a home-screen shortcut when the site supports it. Follow on-screen install prompts only from the official domain.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8">Practical recommendation</h2>
        <p>
          Bookmark the official referral lobby, keep your browser updated, and use the same account on phone or PC browser. Clear cache if the lobby looks stuck on an old page.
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
