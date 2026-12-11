import Link from 'next/link';
import { Metadata } from 'next';
import { SITE_URL, BRAND_NAME, LOGO_PATH } from '@/lib/constants';

export const metadata: Metadata = {
  title: { absolute: 'W88 Blog - Guides, Reviews & Tips for Pakistan 2026' },
  description:
    'W88 blog for Pakistan: bonuses, sports, cricket, payments, KYC, mobile access, troubleshooting and beginner guides. 21+ only.',
  keywords: [
    'W88 blog',
    'W88 guide',
    'W88 review',
    'W88 Pakistan',
    'W88 deposit',
    'W88 withdraw',
    'W88 bonus',
    'W88 cricket',
    'W88 KYC',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: 'W88 Blog - Guides, Reviews & Tips 2026',
    description: 'Official W88 Pakistan guides for joining, payments, sports, bonuses and safe play.',
    url: `${SITE_URL}/blog`,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}${LOGO_PATH}`,
        width: 1200,
        height: 630,
        alt: 'W88 Blog',
      },
    ],
  },
};

const posts = [
  {
    slug: 'w88-app-review-2026',
    title: 'W88 App Review 2026',
    description:
      'Honest review: CEZA licence, live casino, sports, PKR support, pros, cons and responsible play for Pakistan.',
    readTime: '10 min read',
    featured: true,
  },
  {
    slug: 'how-to-join-w88-pakistan',
    title: 'How to Join W88 Pakistan',
    description: 'Step-by-step guide to joining through the official referral link and registering safely.',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'create-w88-account-and-login',
    title: 'Create a W88 Account and Login',
    description: 'Registration fields, password rules, and fixes for common login problems.',
    readTime: '7 min read',
    featured: false,
  },
  {
    slug: 'w88-deposit-guide-pakistan',
    title: 'W88 Deposit Guide for Pakistan',
    description: 'Add funds via the Cashier or bank transfer, keep receipts, and fix delays.',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-withdraw-money-guide',
    title: 'W88 Withdraw Money Guide',
    description: 'Cash out steps, documents that may be requested, and why requests get delayed.',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'is-w88-safe-legal-pakistan',
    title: 'Is W88 Safe and Legal in Pakistan?',
    description: 'Licence, SSL, scam warnings, 21+ rules and responsible gaming tips.',
    readTime: '9 min read',
    featured: false,
  },
  {
    slug: 'how-to-use-w88-pakistan-guide',
    title: 'How to Use W88 in Pakistan: Beginner Guide',
    description: 'End-to-end: join, deposit, play, claim offers, withdraw and stay in control.',
    readTime: '10 min read',
    featured: false,
  },
  {
    slug: 'w88-grab-a-member-referral',
    title: 'W88 Grab A Member Referral',
    description: 'Earn USD 10 when a friend deposits USD 88+, up to 5 referrals, with full terms explained.',
    readTime: '7 min read',
    featured: false,
  },
  {
    slug: 'w88-bonuses-promotions-pakistan',
    title: 'W88 Bonuses & Promotions Explained',
    description: 'Understand W88 welcome offers, reload bonuses, cashback and wagering rules for Pakistan. How rollover works, what counts, and when to skip…',
    readTime: '9 min read',
    featured: false,
  },
  {
    slug: 'w88-free-bet-first-deposit-offer',
    title: 'W88 Free Bet & First Deposit Offer Guide',
    description: 'How to claim a W88 first deposit or free-bet style offer in Pakistan: eligibility, opt-in steps, rollover, expiry and common claim…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-sports-betting-guide-pakistan',
    title: 'W88 Sports Betting Guide',
    description: 'Beginner sportsbook guide for W88 Pakistan: popular markets, odds types, singles vs parlays, live betting basics and bankroll tips.…',
    readTime: '10 min read',
    featured: false,
  },
  {
    slug: 'w88-cricket-betting-tips-beginners',
    title: 'W88 Cricket Betting Tips for Beginners',
    description: 'Beginner cricket betting on W88 for Pakistan fans: T20, ODI and Test markets, singles vs parlays, and simple bankroll rules.…',
    readTime: '9 min read',
    featured: false,
  },
  {
    slug: 'w88-payment-methods-pakistan',
    title: 'W88 Payment Methods',
    description: 'Payment methods for W88 Pakistan: Bank Transfer, JazzCash, EasyPaisa in Banking Details, and crypto if shown in Cashier. Limits can change.…',
    readTime: '9 min read',
    featured: false,
  },
  {
    slug: 'w88-kyc-verification-guide',
    title: 'W88 KYC / Verification Guide',
    description: 'Complete W88 KYC in Pakistan: ID document tips, proof of address, selfie checks, common rejection reasons and how to resubmit.…',
    readTime: '9 min read',
    featured: false,
  },
  {
    slug: 'w88-mobile-app-vs-mobile-site',
    title: 'W88 Mobile App vs Mobile Site',
    description: 'Compare W88 mobile web lobby vs app-style access for Pakistan: Android and iOS options, install tips, and when the browser site is enough.…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-common-errors-fixes',
    title: 'W88 Common Errors & Fixes',
    description: 'Fix common W88 issues in Pakistan: deposit pending, withdrawal stuck, login lockouts, geo/VPN problems and bonus not credited.…',
    readTime: '10 min read',
    featured: false,
  },
  {
    slug: 'w88-live-casino-guide',
    title: 'W88 Live Casino Guide',
    description: 'How to use W88 Live Casino from Pakistan: table limits, popular games, chat etiquette, connection tips and responsible play.…',
    readTime: '9 min read',
    featured: false,
  },
  {
    slug: 'w88-slots-rng-games-overview',
    title: 'W88 Slots & RNG Games Overview for Beginners',
    description: 'Beginner guide to W88 slots and RNG games for Pakistan: providers, RTP basics, volatility, demos and bankroll tips.…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-minimum-deposit-withdrawal-limits',
    title: 'W88 Minimum Deposit & Withdrawal Limits',
    description: 'How to read W88 min/max deposit and withdrawal limits for Pakistan, possible fees, and typical processing factors by method.…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-customer-support-guide',
    title: 'W88 Customer Support Guide',
    description: 'Contact W88 support from Pakistan: live chat tips, support email, what evidence to prepare, and how to escalate deposit or withdrawal…',
    readTime: '7 min read',
    featured: false,
  },
  {
    slug: 'w88-promo-code-referral-code-guide',
    title: 'W88 Promo Code / Referral Code Guide',
    description: 'Where to enter W88 promo or referral codes in Pakistan, what usually does not stack, and how Grab A Member differs from deposit codes.…',
    readTime: '7 min read',
    featured: false,
  },
  {
    slug: 'w88-vip-loyalty-program',
    title: 'W88 VIP / Loyalty Program Explained',
    description: 'How W88 VIP or loyalty-style rewards typically work for Pakistan players: tiers, points, benefits and realistic expectations.…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-vs-other-platforms-pakistan',
    title: 'W88 vs Other Platforms',
    description: 'Side-by-side style comparison framework: how W88 stacks up for Pakistan on payments, live casino, sports, support and responsible tools.…',
    readTime: '9 min read',
    featured: false,
  },
  {
    slug: 'best-w88-games-low-stakes-pkr',
    title: 'Best W88 Games for Low Stakes (PKR Budgets)',
    description: 'Pick W88 games that fit a small PKR bankroll: low table limits, slot bet sizing, and beginner-friendly product picks.…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-odds-format-guide',
    title: 'W88 Odds Format Guide – Decimal, Malay & Indo',
    description: 'Learn W88 sports odds formats used by Pakistan players: decimal, Malay and Indonesian odds, plus how to switch views.…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-responsible-gaming-tools',
    title: 'W88 Responsible Gaming Tools',
    description: 'Use W88 responsible gaming controls: deposit limits, session reality checks, cool-off and self-exclusion mindset for Pakistan players.…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-taxes-winnings-pakistan',
    title: 'W88 Taxes & Winnings Reality Check',
    description: 'Informal FAQ on W88 winnings and tax questions in Pakistan. Not legal or tax advice — verify with qualified professionals and official…',
    readTime: '7 min read',
    featured: false,
  },
  {
    slug: 'w88-account-security-checklist',
    title: 'W88 Account Security Checklist',
    description: 'Secure your W88 account in Pakistan: strong passwords, 2FA if available, phishing link warnings and device hygiene.…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-esports-betting-guide',
    title: 'W88 Esports Betting Guide',
    description: 'How esports betting works on W88 when Esports markets are available: common markets, live risks and beginner tips for Pakistan.…',
    readTime: '8 min read',
    featured: false,
  },
  {
    slug: 'w88-change-currency-pkr',
    title: 'How to Change Currency / Switch to PKR on W88',
    description: 'Select PKR Pakistani Rupee at W88 signup, what to do if currency is locked after registration, and wallet tips for Pakistan players.…',
    readTime: '7 min read',
    featured: false,
  },
  {
    slug: 'w88-weekend-seasonal-promo-calendar',
    title: 'W88 Weekend & Seasonal Promo Calendar Patterns',
    description: 'Typical W88 promo patterns Pakistan players watch for: weekend reloads, sports specials, seasonal events and how to verify dates in-lobby.…',
    readTime: '7 min read',
    featured: false,
  },
  {
    slug: 'w88-banking-hours-withdrawal-cutoff',
    title: 'W88 Banking Hours & Cut-off Times for PK Withdrawals',
    description: 'Why W88 Pakistan withdrawals can wait on bank cut-offs, weekends and verification queues — and how to time cash-out requests.…',
    readTime: '7 min read',
    featured: false,
  },
  {
    slug: 'w88-faq-pakistani-players',
    title: 'W88 FAQi Players',
    description: 'Short answers to the top W88 questions from Pakistan: join, PKR, JazzCash, EasyPaisa, bonuses, KYC, app access and safety.…',
    readTime: '11 min read',
    featured: false,
  },
] as const;

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-accent">W88 Blog</h1>
      <p className="text-gray-300 mb-8 text-lg">
        Guides, payments, sports, bonuses and responsible gaming for W88 players in Pakistan
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div
            key={post.slug}
            className="bg-secondary border border-gray-800 rounded-2xl p-6 hover:border-accent/40 transition-colors flex flex-col"
          >
            {'featured' in post && post.featured ? (
              <span className="text-xs font-bold text-accent mb-2 uppercase tracking-wide">Featured</span>
            ) : null}
            <h2 className="text-2xl font-bold mb-4 text-white">{post.title}</h2>
            <p className="text-gray-400 mb-4 flex-grow">{post.description}</p>
            <p className="text-sm text-gray-500 mb-4">{post.readTime}</p>
            <Link href={`/blog/${post.slug}`} className="text-accent hover:underline font-semibold">
              Read guide →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
