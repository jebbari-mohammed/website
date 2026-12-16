export default function Footer() {
  return (
    <footer className="editorial-footer">
      <div className="editorial-container">
        <div className="editorial-footer-grid">
          {/* Brand Col */}
          <div className="editorial-footer-brand">
            <a
              data-izem-brand-logo="true"
              href="/"
              aria-label="IZEM home"
              className="inline-flex items-center gap-2.5 mb-4 text-textPrimary no-underline"
            >
              <img
                data-izem-navigation-logo="true"
                src="/images/izem-app-logo-192.png"
                alt="IZEM app logo"
                width="64"
                height="64"
                loading="lazy"
                decoding="async"
                className="w-8 h-8 rounded-lg object-cover"
              />
              <span className="text-xl font-bold tracking-tight text-textPrimary">IZEM</span>
            </a>
            <p className="text-sm text-textSecondary leading-relaxed max-w-sm mb-4">
              Premium AI fitness coaching that connects adaptive workouts, practical nutrition, progress tools, and optional live voice coaching around one profile.
            </p>
            <p className="text-xs text-textSecondary/80 leading-normal">
              <strong>Location:</strong> Casablanca, Morocco<br />
              <strong>Entity:</strong> Consumer fitness app, not affiliated with youraicoach.ai.
            </p>
          </div>

          {/* Product Links */}
          <div className="editorial-footer-links">
            <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary/80 mb-4 font-sans">
              Product
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a href="#faq" className="text-textSecondary hover:text-primary transition-colors">
                  Questions about IZEM
                </a>
              </li>
              <li>
                <a href="/izem-ai-fitness-coach/" className="text-textSecondary hover:text-primary transition-colors">
                  AI Fitness Coach
                </a>
              </li>
              <li>
                <a href="/features/ai-workout-generator" className="text-textSecondary hover:text-primary transition-colors">
                  Workout Generator
                </a>
              </li>
              <li>
                <a href="/features/ai-meal-planner" className="text-textSecondary hover:text-primary transition-colors">
                  AI Meal Planner
                </a>
              </li>
              <li>
                <a href="/features/ai-voice-calls" className="text-textSecondary hover:text-primary transition-colors">
                  AI Voice Calls
                </a>
              </li>
              <li>
                <a href="/features/body-scanning" className="text-textSecondary hover:text-primary transition-colors">
                  Body Scanning
                </a>
              </li>
            </ul>
          </div>

          {/* Guides & Tools */}
          <div className="editorial-footer-links">
            <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary/80 mb-4 font-sans">
              Guides & Tools
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a href="/fitness-app-that-calls-you/" className="text-textSecondary hover:text-primary transition-colors">
                  Fitness App That Calls You
                </a>
              </li>
              <li>
                <a href="/best-ai-fitness-app" className="text-textSecondary hover:text-primary transition-colors">
                  Best AI Fitness Apps
                </a>
              </li>
              <li>
                <a href="/tools/" className="text-textSecondary hover:text-primary transition-colors">
                  Free Fitness Calculators
                </a>
              </li>
              <li>
                <a href="/workout-consistency-calculator/" className="text-textSecondary hover:text-primary transition-colors">
                  Consistency Calculator
                </a>
              </li>
              <li>
                <a href="/blog/" className="text-textSecondary hover:text-primary transition-colors">
                  Coaching Blog & Insights
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="editorial-footer-links">
            <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary/80 mb-4 font-sans">
              Trust & Company
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a href="/about" className="text-textSecondary hover:text-primary transition-colors">
                  About Mohammed Jebbari & IZEM
                </a>
              </li>
              <li>
                <a href="/editorial-policy" className="text-textSecondary hover:text-primary transition-colors">
                  Editorial Standards
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="text-textSecondary hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-textSecondary hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#delete" className="text-textSecondary hover:text-primary transition-colors">
                  Data Deletion
                </a>
              </li>
              <li>
                <a href="/support" className="text-textSecondary hover:text-primary transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="mailto:support@youraicoach.life" className="text-textSecondary hover:text-primary transition-colors">
                  support@youraicoach.life
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="editorial-footer-bottom">
          <p>© 2026 IZEM AI Fitness Coach. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="/privacy-policy" className="hover:text-textPrimary transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-textPrimary transition-colors">Terms</a>
            <a href="/editorial-policy" className="hover:text-textPrimary transition-colors">Editorial</a>
            <a href="/sitemap.xml" className="hover:text-textPrimary transition-colors">Sitemap</a>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://nicklaunches.com/products/izem/"
            target="_blank"
            rel="noopener nofollow sponsored"
            className="block w-fit max-w-full"
          >
            <img
              src="https://nicklaunches.com/badges/featured-dark.png"
              alt="IZEM on Nick Launches"
              width="244"
              height="56"
              loading="lazy"
            />
          </a>
          <a
            href="https://launchstag.com/p/izem"
            target="_blank"
            rel="noopener"
            className="block w-fit max-w-full"
          >
            <img
              src="https://launchstag.com/badge-light.svg"
              alt="Featured on Launchstag"
              width="198"
              height="62"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
