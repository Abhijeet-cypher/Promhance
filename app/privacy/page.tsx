import type { Metadata } from "next";
import Link from "next/link";
import { isBillingPublic } from "@/lib/paypal";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Promhance collects, uses, stores, and protects your information and prompts when you use our AI prompt enhancement service.",
  alternates: {
    canonical: "https://www.promhance.com/privacy",
  },
};

const LAST_UPDATED = "December 23, 2026";

export default function PrivacyPolicyPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center overflow-hidden bg-[#0a0a0a] text-[#f5f5f5] pt-28">
      <div className="fixed inset-0 bg-grid-overlay pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-10 flex-grow pb-20">
        <header className="mb-10">
          <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-blue-400 mb-3">
            Legal
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#8c8c8c]">Last Updated: {LAST_UPDATED}</p>
        </header>

        <article className="prose prose-invert max-w-none prose-headings:text-white prose-headings:tracking-tight prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-base prose-h3:mt-6 prose-h3:mb-2 prose-p:text-[#a1a1a1] prose-li:text-[#a1a1a1] prose-strong:text-white prose-a:text-blue-400 prose-hr:border-[#2a2a2a] prose-blockquote:border-l-blue-500/40 prose-blockquote:text-[#a1a1a1]">
          <p>
            Welcome to Promhance (&ldquo;Promhance,&rdquo; &ldquo;we,&rdquo;
            &ldquo;us,&rdquo; or &ldquo;our&rdquo;). This Privacy Policy explains
            how we collect, use, store, and protect your information when you use
            our website and prompt enhancement services (the &ldquo;Service&rdquo;).
            Promhance is responsible for the Service and the handling of your
            information.
          </p>
          <p>
            By using Promhance, you agree to the collection and use of information
            in accordance with this policy.
          </p>

          <blockquote>
            <p>
              <strong>Business Information</strong>
            </p>
            <p>
              Promhance is responsible for the operation and management of the
              Promhance platform, including its services, subscriptions and
              payment processing.
            </p>
            <ul>
              <li>
                <strong>Product Name</strong>: Promhance
              </li>
              <li>
                <strong>Website</strong>:{" "}
                <a href="https://www.promhance.com">https://www.promhance.com</a>
              </li>
            </ul>
          </blockquote>

          <h2>1. Information We Collect</h2>

          <h3>1.1 Information You Provide</h3>
          <ul>
            <li>
              <strong>Account Information</strong>: When you create an account we
              collect your email address and password. Passwords are hashed and
              managed by our authentication provider — we never store them in
              plain text. If you sign in with Google, we receive basic profile
              information such as your name and email address from Google.
            </li>
            <li>
              <strong>Prompts</strong>: The text prompts you submit to be enhanced.
            </li>
            <li>
              <strong>Newsletter preference</strong>: Whether you have chosen to
              receive our newsletter. This preference is stored with your account
              (and is on by default when you create one). Every newsletter email
              we send includes a one-click unsubscribe link, and you can change
              your preference at any time on the{" "}
              <Link href="/unsubscribe">unsubscribe page</Link> or directly from
              the site footer.
            </li>
            <li>
              <strong>Communications</strong>: Information you provide when you
              contact us for support or feedback.
            </li>
          </ul>
          <h3>1.3 Subscription and Payment Information</h3>
          <p>
            Promhance offers a free tier and paid Pro and Power subscription
            plans (see our <Link href="/terms">Terms of Service</Link>).
            {isBillingPublic() ? " For paid plans:" : " Paid plans are not available yet. Once they are:"}
          </p>
          <ul>
            <li>
              <strong>Payments are handled by PayPal.</strong> You enter your card or other payment details
              directly with the processor. We never see or store your full card
              number or security code.
            </li>
            <li>
              <strong>What we keep</strong>: your plan, subscription status,
              billing period dates, the processor&apos;s customer and
              subscription identifiers, and records of charges and refunds, so we
              can give you the right plan and handle billing questions and
              refunds.
            </li>
            <li>
              Billing records may be kept for as long as tax, accounting, or other
              legal obligations require, even after you delete your account.
            </li>
            {!isBillingPublic() && (
              <li>
                Until paid plans launch, we do not collect any payment information.
              </li>
            )}
          </ul>

          <h3>1.2 Information Collected Automatically</h3>
          <ul>
            <li>
              <strong>Device Identifier (anonymous)</strong>: Before you create an
              account, we assign your browser a random, pseudonymous identifier
              that is stored in your browser&apos;s local storage. This lets you
              view and reuse your prompt history on that device without signing
              in. You can remove it at any time by clearing your browser storage,
              which will also clear the anonymous history tied to it.
            </li>
            <li>
              <strong>Usage Data</strong>: Pages visited, features used, time
              spent on the Service, and interaction patterns.
            </li>
            <li>
              <strong>Agreement Records</strong>: When you agree to our Terms of
              Service and Privacy Policy (by ticking the box when you sign up, or
              by using the tool after the notice beside the Enhance button), we
              record the version, the date and time, your IP address, your browser details (user agent), and your
              account or anonymous device identifier. We keep this as proof of
              your agreement and to handle disputes.
            </li>
            <li>
              <strong>Usage Counters and Limits</strong>: To apply the monthly
              usage limits of each plan, we keep running counts of how many
              enhancements, refinements, Deep Research runs, and PromAI messages
              are used in a period. For signed-in users the count is tied to your account; for
              visitors who are not signed in it is tied to the anonymous device
              identifier and, to prevent abuse, to your IP address. These
              counters contain numbers only, not the content of your prompts.
            </li>
            <li>
              <strong>Device and Log Data</strong>: IP address, browser type,
              operating system, device identifiers, and access timestamps.
            </li>
            <li>
              <strong>Cookies and Similar Technologies</strong>: We use cookies and
              similar technologies to maintain sessions, remember preferences, and
              analyze usage (for example, through Google Analytics and Vercel
              Analytics on our live website). You can control cookies through
              your browser settings. Advertising cookies are described in
              Section 1.4.
            </li>
          </ul>

          <h3 id="advertising">1.4 Advertising</h3>
          <p>
            To keep the free tier free, we may show ads from Google AdSense to
            visitors and Free plan users. Pro and Power subscribers do not see
            ads. Where ads are shown:
          </p>
          <ul>
            <li>
              Third-party vendors, including Google, use cookies and similar
              technologies to serve ads based on your prior visits to this
              website or other websites.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners
              to serve ads to you based on your visits to this and other sites,
              and to measure how ads perform. This involves data such as your IP
              address, cookie or device identifiers, and the page you are viewing.
              See{" "}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
                how Google uses information from sites that use its services
              </a>
              .
            </li>
            <li>
              You can turn off personalized ads in{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              , or opt out of some other vendors&apos; personalized ads at{" "}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
                aboutads.info
              </a>
              .
            </li>
            <li>
              Where the law requires it, including in the European Economic Area,
              the UK, and Switzerland, you are asked for your consent before
              personalized ads are shown.
            </li>
            <li>We do not give your prompts to advertisers.</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide, operate, and maintain the Service, including enhancing your prompts.</li>
            <li>Create and manage your account.</li>
            <li>
              Apply usage limits, manage subscriptions, process payments, and
              handle refunds and billing questions.
            </li>
            <li>Improve, personalize, and expand the Service.</li>
            <li>Communicate with you, including customer support, updates, and marketing (with opt-out options).</li>
            <li>
              Send you our newsletter and product updates where you have opted
              in. You can unsubscribe at any time using the link in any email or
              on the <Link href="/unsubscribe">unsubscribe page</Link>, and we
              will stop sending you newsletter emails.
            </li>
            <li>Monitor and analyze usage trends to improve performance and user experience.</li>
            <li>Detect, prevent, and address technical issues, fraud, or abuse.</li>
            <li>Comply with legal obligations.</li>
          </ul>

          <h2>3. How We Use Your Prompts</h2>
          <p>
            Your prompts are central to how our Service works, and we treat them
            with care:
          </p>
          <ul>
            <li>
              <strong>We do NOT sell your prompts</strong> to any third party,
              under any circumstances.
            </li>
            <li>
              <strong>We do NOT use your prompts to train</strong> any AI models
              that Promhance owns or operates.
            </li>
            <li>
              Prompts are processed solely to deliver the enhancement feature you
              requested and, where applicable, to maintain your prompt history
              within your account for your own reference.
            </li>
            <li>
              Prompts may be transmitted to third-party AI providers (currently
              DeepSeek) strictly to generate the enhanced output. Those
              providers process the data under their own data handling terms, and
              where our agreements with them provide for it, they are restricted
              from using your prompts beyond fulfilling the request. We recommend
              not including sensitive personal information in your prompts.
            </li>
            <li>
              <strong>Deep Research (beta)</strong>: If you turn on Deep Research,
              your prompt is sent to the same AI provider for an additional
              research step before the final prompt is written. The research
              notes are shown to you in the result and are not saved. We do
              record that Deep Research was used for that prompt, and count the
              run toward your monthly allowance.
            </li>
          </ul>

          <h2>4. Data Sharing and Disclosure</h2>
          <p>
            We do not sell your prompts, and we do not sell your personal data for
            money. Some privacy laws treat sharing data for personalized
            advertising as a &ldquo;sale&rdquo; or &ldquo;sharing&rdquo;; the{" "}
            <a href="#advertising">Advertising section</a> explains what is
            involved and how to opt out. We may share information only in the
            following circumstances:
          </p>
          <ul>
            <li>
              <strong>Service Providers</strong>: With trusted third-party vendors
              who help us operate the Service (e.g., hosting providers, analytics
              tools, underlying AI/LLM providers, and, once paid plans are
              available, our payment processor), under confidentiality
              obligations.
            </li>
            <li>
              <strong>Advertising Partners</strong>: With Google and its
              advertising partners, when ads are shown to you, as described in
              the <a href="#advertising">Advertising section</a>.
            </li>
            <li>
              <strong>Legal Requirements</strong>: If required by law, regulation,
              legal process, or governmental request.
            </li>
            <li>
              <strong>Business Transfers</strong>: In connection with a merger,
              acquisition, or sale of assets (including a transfer of the
              Promhance platform), where user information may be transferred as
              part of that transaction, subject to standard confidentiality
              protections.
            </li>
            <li>
              <strong>With Your Consent</strong>: In any other case where you have
              given explicit permission.
            </li>
          </ul>

          <h2>5. Data Storage and Security</h2>
          <ul>
            <li>
              Your data, including account details and prompts, is stored on secure
              servers with industry-standard security measures (encryption in
              transit, access controls, etc.).
            </li>
            <li>
              While we take reasonable steps to protect your data, no method of
              transmission or storage is 100% secure, and we cannot guarantee
              absolute security.
            </li>
            <li>
              We retain your data for as long as your account is active or as
              needed to provide the Service, comply with legal obligations,
              resolve disputes, and enforce agreements.
            </li>
            <li>
              Billing and refund records are retained for as long as tax,
              accounting, and other legal obligations require.
            </li>
          </ul>

          <h2>6. Your Rights and Choices</h2>
          <p>
            Depending on your location, you may have the right to:
          </p>
          <ul>
            <li>Access the personal data we hold about you.</li>
            <li>Request correction or deletion of your data.</li>
            <li>Object to or restrict certain processing of your data.</li>
            <li>Request a copy of your data in a portable format.</li>
            <li>Withdraw consent (where processing is based on consent) at any time.</li>
            <li>Opt out of marketing communications at any time via the unsubscribe link or by contacting us.</li>
          </ul>
          <p>
            To exercise these rights, contact us at{" "}
            <a href="mailto:admin@promhance.com">admin@promhance.com</a>.
          </p>

          <h2>7. Children&apos;s Privacy</h2>
          <p>
            The Service is not directed to, and is not intended for use by,
            children under the age of 13 (or the minimum age required in your
            jurisdiction). We do not knowingly collect personal data from
            children. If you are a parent or guardian and believe your child has
            provided us with personal data, please contact us and we will take
            steps to delete it.
          </p>

          <h2>8. International Data Transfers</h2>
          <p>
            If you access the Service from outside the country where our servers
            are located, your information may be transferred internationally. We
            take steps to ensure appropriate safeguards are in place for such
            transfers, consistent with applicable law.
          </p>

          <h2>9. Third-Party Links</h2>
          <p>
            Our Service may contain links to third-party websites or services. We
            are not responsible for the privacy practices of these third parties.
            We encourage you to review their privacy policies separately.
          </p>

          <h2>10. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of any material changes by posting the new policy on this page and
            updating the &ldquo;Last Updated&rdquo; date. Continued use of the
            Service after changes constitutes acceptance of the revised policy.
          </p>

          <h2>11. Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy or our
            data practices, please contact us at:
          </p>
          <ul>
            <li>
              <strong>Product</strong>: Promhance
            </li>
            <li>
              <strong>Email</strong>:{" "}
              <a href="mailto:admin@promhance.com">admin@promhance.com</a>
            </li>
            <li>
              <strong>Website</strong>:{" "}
              <a href="https://www.promhance.com">https://www.promhance.com</a>
            </li>
          </ul>

          <hr />
          <p>
            See also our <Link href="/terms">Terms of Service</Link>.
          </p>
        </article>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Privacy Policy",
            url: "https://www.promhance.com/privacy",
            description:
              "How Promhance collects, uses, stores, and protects your information and prompts.",
            dateModified: "2026-12-23",
          }),
        }}
      />

      <Footer />
    </main>
  );
}
