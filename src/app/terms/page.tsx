import type { Metadata } from "next";
import Link from "@/components/PublicLink";
import { LegalPage, Section } from "@/components/site/Legal";
import { DELETE_GRACE_DAYS } from "@/lib/accountDeletion";
import { APP_NAME, CONTACT_EMAIL, LEGAL_NAME, MAILING_ADDRESS } from "@/lib/brand";
import { CURRENCY_NAME, FREE_UNITS_PER_COURSE, MAX_CHILDREN, PRICES, PRICES_BY_CURRENCY, REFUND_DAYS, TAX_NOTE, TRIAL_DAYS } from "@/lib/plan";
import { pageMeta } from "@/lib/pageMeta";

export const metadata: Metadata = pageMeta({
  title: "Terms of use",
  description: `The terms for using ${APP_NAME}: your account, the family plan, free trial, cancelling, and the rules for using the service.`,
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      intro={`These terms are the agreement between you and ${LEGAL_NAME} ("we", "us") for using ${APP_NAME}. Please read them. By creating an account or using ${APP_NAME}, you agree to them.`}
    >
      <Section title="Who can use it">
        <p>
          {APP_NAME} is for children from Pre-K to Grade 9, used with a parent or guardian. You must be at least 18, or the age of majority where you live, to create an account. You confirm that you are the parent or legal guardian of any child you add, or have their parent’s permission. How we handle information is described in our <Link href="/privacy/">privacy policy</Link>.
        </p>
      </Section>

      <Section title="Your account">
        <ul>
          <li>Give us accurate information and keep your password and Parent area PIN private.</li>
          <li>You’re responsible for activity on your account. Tell us at once if you think someone else has accessed it.</li>
          <li>One family account can have up to {MAX_CHILDREN} children.</li>
        </ul>
      </Section>

      <Section title="Free trial, free content and the family plan">
        <ul>
          <li>New accounts get a {TRIAL_DAYS}-day free trial with everything switched on. No card is needed to start.</li>
          <li>After the trial, the first {FREE_UNITS_PER_COURSE} units of every course stay free.</li>
          <li>
            The family plan unlocks everything for up to {MAX_CHILDREN} children and costs {PRICES.month.label} or {PRICES.year.label} ({PRICES.month.currency}), {TAX_NOTE.CAD.long}. Tax is shown at checkout before you pay.
          </li>
          <li>When the trial ends we don’t charge you. You keep the free units unless you choose to subscribe.</li>
          <li>You can subscribe at any time, including during the trial, and you don’t have to start the trial first. If you subscribe during the trial, your card is saved at checkout and your first payment is taken when the trial ends, so you keep the days left. If you cancel before then, you pay nothing. If fewer than about two days of the trial are left, or you had a paid plan before, you’re charged at checkout and the paid plan starts that day.</li>
          <li>Features and prices can change. We’ll tell you by email before a price change affects your subscription, and you can cancel before it takes effect.</li>
        </ul>
      </Section>

      <Section title="Billing, renewal and cancelling">
        <ul>
          <li>Payments are processed by Stripe. Your subscription renews automatically each month or year at the price shown when you subscribe, and your card is charged at the start of each period, until you cancel.</li>
          <li>You can cancel at any time in the Parent area under Subscription. You keep access until the end of the period you’ve paid for, and you won’t be charged again. Cancelling is as easy as subscribing: no call or email is needed.</li>
          <li>You can pause instead of cancelling: billing stops for one or three months after the period you’ve paid for, your family stays on the free plan, and you can resume from Subscription (or Stripe resumes at the end of the pause when payment succeeds). Progress is kept either way.</li>
          <li>Deleting your account also stops a paid subscription from renewing, so you won’t be charged again.</li>
          <li>If you ask within {REFUND_DAYS} days of any payment, including a renewal, we refund that payment in full. Email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the <Link href="/contact/">contact form</Link>; you don’t need to give a reason. The plan then ends and your family goes back to the free plan, with all progress kept. After {REFUND_DAYS} days, payments aren’t refunded, except where the law says otherwise, but if something went wrong with a charge, tell us and we’ll make it right where we reasonably can. Consumer protection laws, including British Columbia’s Business Practices and Consumer Protection Act, may give you cancellation or refund rights that these terms don’t take away.</li>
          <li>Children can’t buy anything. Coins and rewards are earned only by learning and have no cash value.</li>
        </ul>
      </Section>

      <Section title="Teachers and classes">
        <ul>
          <li>Teacher tools are for people who work at a school or teach students. If you add students to a class, you confirm that you are allowed to and that your school’s rules and privacy laws allow it.</li>
          <li>Add a student by first name or nickname only. Don’t type surnames, student numbers, email addresses or other details into a name.</li>
          <li>Keep student login cards private, and ask for a new code if one is shared by mistake.</li>
          <li>An owner can invite other teachers to co-teach a class. The owner is responsible for inviting only colleagues who are allowed to see the class’s students, and for removing them when that stops being true.</li>
          <li>Classes are free for now. If that changes we will tell teachers well before it does.</li>
          <li>Removing a student or closing a class deletes the students’ accounts and practice history straight away, and this can’t be undone. Deleting your account does the same {DELETE_GRACE_DAYS} days later.</li>
          <li>What we do with students’ information is described in the privacy policy under “Schools and classes”.</li>
        </ul>
      </Section>

      <Section title="What you can and can’t do">
        <p>Please use {APP_NAME} only for its intended purpose: learning at home. You agree not to:</p>
        <ul>
          <li>copy, resell, scrape or republish our lessons, questions or artwork, or build a competing product from them;</li>
          <li>try to break, overload, reverse engineer or get around the security or paywall of the service;</li>
          <li>share your account in a way that goes beyond one family; or</li>
          <li>use the service for anything unlawful or harmful.</li>
        </ul>
        <p>We may suspend or close accounts that break these rules.</p>
      </Section>

      <Section title="What we do and don’t promise">
        <ul>
          <li>
            {APP_NAME} is a practice and learning aid. It is matched to the published curriculum and uses report-card language, but its levels reflect practice in the app. They are not a school mark, and your child’s teacher decides proficiency.
          </li>
          <li>We work hard to keep content accurate, but we can’t promise it is free of mistakes, or that your child will reach a particular result.</li>
          <li>We aim to keep the service available, including offline, but we can’t promise it will always run without interruption or errors.</li>
          <li>{APP_NAME} is independent. It isn’t affiliated with, or endorsed by, any ministry of education or school.</li>
        </ul>
      </Section>

      <Section title="Our content and your data">
        <p>
          We own {APP_NAME}, including its lessons, questions, characters and design, and we give you a personal, non-transferable licence to use it for your family’s learning. Your children’s progress and information belong to you; you can export or delete them at any time, as described in the privacy policy.
        </p>
      </Section>

      <Section title="Limits on our responsibility">
        <p>
          {APP_NAME} is provided “as is” and “as available”. To the fullest extent the law allows, we are not responsible for indirect or consequential losses, and our total responsibility to you for any claim is limited to the amount you paid us in the 12 months before it arose (or C$100 if you’ve paid nothing). Nothing in these terms removes rights you have under consumer protection law that can’t be waived, or limits liability that can’t legally be limited.
        </p>
      </Section>

      <Section title="Ending your account">
        <p>
          You can stop using {APP_NAME} and delete your account at any time from the Parent area. A deleted account is locked straight away and erased {DELETE_GRACE_DAYS} days later; until then you can ask us to bring it back. We may suspend or end the service or your account if you break these terms or if we have to by law, and we’ll refund any unused prepaid time if we end your account for reasons other than your breach.
        </p>
      </Section>

      <Section title="Changes to these terms">
        <p>
          We may update these terms. If a change matters, we’ll tell account holders by email or in the app before it takes effect. If you don’t accept the new terms, you can cancel and delete your account before they take effect. Using {APP_NAME} after that means you accept them.
        </p>
      </Section>

      <Section title="Governing law">
        <p>These terms are governed by the laws of British Columbia and the federal laws of Canada that apply there. Disputes will be handled by the courts of British Columbia, unless consumer law where you live gives you the right to use your own courts.</p>
      </Section>

      <Section title="Families in the United States" id="united-states">
        <ul>
          <li>
            A family is billed in {CURRENCY_NAME.USD} when the first child added follows a US state’s curriculum. The family plan then costs {PRICES_BY_CURRENCY.USD.month.label} or {PRICES_BY_CURRENCY.USD.year.label}, plus sales tax where it applies. Tax depends on your billing address and is shown at checkout before you pay.
          </li>
          <li>Everything else above applies the same way: the free trial, the free units, renewal, cancelling and refunds.</li>
          <li>Before your children’s progress is saved on our servers, we ask for your consent as a parent, as US law requires. How that works is in the “Families in the United States” section of our <Link href="/privacy/#united-states">privacy policy</Link>.</li>
          <li>
            The governing law section above doesn’t take away the protection of the consumer laws of the state where you live, or your right to bring a claim in your own state’s courts where those laws give it. Nothing in these terms limits rights you have as a consumer that can’t be waived.
          </li>
        </ul>
      </Section>

      <Section title="Contact us">
        <p>
          Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {MAILING_ADDRESS ? ` or ${MAILING_ADDRESS}` : ""}.
        </p>
      </Section>
    </LegalPage>
  );
}
