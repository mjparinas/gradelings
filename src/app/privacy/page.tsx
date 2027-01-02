import type { Metadata } from "next";
import Link from "@/components/PublicLink";
import { LegalPage, Section } from "@/components/site/Legal";
import { DELETE_GRACE_DAYS } from "@/lib/accountDeletion";
import { ACTIVITY_DAYS } from "@/lib/accountActivity";
import { APP_NAME, CONTACT_EMAIL, LEGAL_NAME, MAILING_ADDRESS } from "@/lib/brand";
import { CONSENT_NOTICE } from "@/lib/coppa";
import { REGISTRY } from "@/content/registry";
import { pageMeta } from "@/lib/pageMeta";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: `How ${APP_NAME} handles your family’s information: what we collect, why, who sees it, and how to export or delete everything.`,
  path: "/privacy/",
});

export default async function PrivacyPage() {
  // Each region's school-law paragraph is in its own folder (`schools` in its manifest), in the registry's order.
  const schools = (await Promise.all(REGISTRY.map((m) => m.schools?.()))).filter((n) => n !== undefined);
  return (
    <LegalPage
      title="Privacy policy"
      intro={`${APP_NAME} is built for children, so we collect as little as we can. This page explains, in plain words, what we keep, why, and how you stay in control. ${LEGAL_NAME} ("we", "us") runs ${APP_NAME}.`}
    >
      <Section title="The short version">
        <ul>
          <li>We show no ads and never sell or rent your family’s information.</li>
          <li>We measure visits to our public website, and our email provider tells us when an email we send you is opened or a link in it is clicked. See “Who we share it with” below.</li>
          <li>We keep a child’s first name or nickname, grade, an optional birth year, an avatar and their practice results. Nothing else about them.</li>
          <li>Children don’t upload photos. In Grades 5 to 9 they may type a short answer on some closed questions (a word or short phrase matched to a known right answer); on a miss we may keep that answer up to 30 characters with the practice result. There is no chat, journal or free-form writing. If you turn on “answer out loud” for a child (off unless you do), their voice is understood on the device while they answer: it is never sent to us or anyone else, never saved, and never used for a class student account.</li>
          <li>You can export or delete everything yourself, at any time, from the Parent area.</li>
        </ul>
      </Section>

      <Section title="Who this applies to">
        <p>
          {APP_NAME} is used by children, but it is set up and paid for by a parent or guardian. By creating an account or adding a child, you confirm that you are that child’s parent or legal guardian (or have their permission) and agree to this policy on their behalf. Children are never asked to create accounts, enter an email address or buy anything. Your agreement is our consent to collect a child’s information, and you can withdraw it at any time by deleting the child’s profile or your account.
        </p>
        <p>
          {APP_NAME} is built for families. Where a school or teacher uses {APP_NAME} with a class, see “Schools and classes” below. A teacher should not enrol students through a family account.
        </p>
      </Section>

      <Section title="What we collect">
        <p>
          <strong>About you (the parent):</strong>
        </p>
        <ul>
          <li>Your email address and a password. Passwords are stored only as a salted scrypt hash, never in readable form.</li>
          <li>Subscription details: your plan, billing interval, renewal date and the amounts paid (when you delete your account, the amounts stay in our totals with nothing linking them to you). Payments are handled by Stripe, so we never see or store your card number.</li>
          <li>Gift plans: if you buy a gift, Stripe takes your payment and email; we keep the gift code we made, the Stripe checkout id and whether the code was used. The code is emailed to you, and we do not ask for or store the recipient’s name or email.</li>
          <li>Which kind of app your family uses (the website, the Android app or the iPhone and iPad app), as the last time each one synced, and whether the app showed a locked part to you or your child (a unit the free plan keeps closed, or a members-only part of the reports), as a count of days for each of the two kinds. We use it to see how the apps are used and where the plan is unclear. It names no child, unit or answer, and is deleted with your account.</li>
          <li>How your family signed up (the email form after a lesson, the sign-up form or Google), as one word kept with your family. We use it to see which way of signing up works. It names no child, unit or answer, and is deleted with your account.</li>
          <li>Referrals: a referral code for your family, and, if you signed up through a friend’s link, which family’s code you used. A parent can’t see who used their code, only how many families joined and how many free months that earned.</li>
          <li>A record of important changes on your account: signing in and out, a new password, adding, changing or removing a child, inviting or removing another adult, US permission, and deleting the account. Each entry has the date, which adult was signed in and the kind of device (such as “iPad”), never where you were. We use it to answer “who changed this?” and keep it for {ACTIVITY_DAYS} days. It is deleted with your account.</li>
          <li>If you make an assistant token (Parent area, teacher account or admin panel), we keep a one-way scramble of that token, which kind of account it is for, whether it can make changes (only our own staff can make one that does), when it was made and last used, and when it expires (90 days). We never keep the token itself. It is deleted when you stop it, when you delete the account, and, for a parent token, when a US parent withdraws consent.</li>
        </ul>
        <p>
          <strong>About each child (up to four per family):</strong>
        </p>
        <ul>
          <li>A first name or nickname, grade, an avatar and, if you choose, a birth year (used only to suggest a grade).</li>
          <li>Practice activity: which questions were answered, whether they were right, when, and for tap and typed questions a missed one’s right answer and what was answered instead (only when your family’s account has this switched on), and how long a lesson took. From this we work out progress, levels, trophies and your reports.</li>
          <li>Settings you choose, such as daily goal, timers, game time, sound, read-aloud, reading font and colour, a focus unit and calm options, and the name you give a reward (type only what you would say to your own child).</li>
          <li>A note when your child taps “Ask a grown-up to help”: which unit and when. It shows only on your Overview and is deleted with the child.</li>
        </ul>
        <p>
          <strong>If you report a problem with a question:</strong> we keep the question as it was shown (its picture, answer choices and right answer), the province or state it was set for, the reason you picked from a fixed list and the date, linked to your family so we can follow up.
        </p>
        <p>
          <strong>If you send us feedback in the app:</strong> we keep your rating, the line you wrote and its topic, and the date. If you are signed in it is linked to your account so it is deleted with it, and we use your email to reply only when you tick “OK to email me back”. Please don’t put a child’s name in it.
        </p>
        <p>
          <strong>If you write to us through the contact page:</strong> your name if you give it, your email address, the topic you pick and your message. They are emailed to our inbox through Resend so we can reply; we don’t copy them into our database. The same goes for anything you email us directly. To answer faster, we may send your message to Anthropic so its AI model, Claude, can suggest a first draft of our reply; a person reads and edits every reply before it is sent, and nothing is answered automatically.
        </p>
        <p>
          <strong>On your device:</strong> the app saves progress on the device first, so it works offline, using the browser’s local storage and IndexedDB. Your Parent area PIN is stored there too, salted and hashed, and your read-aloud voice choice is kept per device. If you never sign in, your children’s progress stays on that device and is not sent to us. To count how many devices are being played without an account, once a day the app on such a device sends a random code it made for itself; we keep only a one-way scramble of that code and the date, for 35 days at most, and nothing about the children, their names, grade or results. This is not done in the United States, where a parent’s consent comes first, or for class student accounts.
        </p>
        <p>
          <strong>Automatically:</strong> our servers keep ordinary technical logs (such as IP address, browser type and the time of a request) for security and to keep the service running. To block repeated guessing of passwords, we also keep a short-lived counter of sign-in, sign-up and reset attempts for each IP address. We also measure visits to our website and whether our emails are opened and clicked; see “Who we share it with” below.
        </p>
      </Section>

      <Section title="Schools and classes">
        <p>
          A teacher can use {APP_NAME} with a class in two ways. A parent can link their own child to a class with the class code, which is the parent’s choice and can be undone at any time. Or the teacher can add students by first name or nickname, and each student signs in with their own login code. Students added by a teacher have no email address and no password.
        </p>
        <p>
          <strong>Importing a roster:</strong> a teacher can instead bring a class in from Google Classroom, Clever or ClassLink. The teacher signs in with that service, and we read the names of their classes and each student’s first name and the service’s ID for the student, once, to make the class. We do not ask for or read email addresses, family names or anything else about students, and we do not keep the service’s sign-in token. The classes read are held for up to half an hour while the teacher chooses, then deleted. The service’s ID for each student stays on the student’s account, so importing again does not add the same student twice, and is deleted with it. The service learns that the teacher signed in to {APP_NAME}, under its own privacy policy. Students still sign in with their login codes.
        </p>
        <p>
          <strong>What we keep about a student a teacher added:</strong> the first name or nickname the teacher typed, the class’s grade and curriculum, an avatar, comfort settings and practice results (including, in Grades 5 to 9, a short typed answer on a closed question when missed, up to 30 characters). Nothing else: no email, birth year, surname, photo, voice, chat or free-form writing. These accounts have no parent area and no billing, and a student’s sign-in works only for their own play.
        </p>
        <p>
          <strong>Who sees it:</strong> the teacher who owns the class sees each student’s first name, avatar, grade and practice results on the units they assigned. The owner can invite other teachers by email to co-teach the class, and each invited teacher has to accept first. Co-teachers see the same information and can assign units, add students and print login cards; only the owner can close the class, delete a student or manage co-teachers, and a co-teacher can leave at any time. Teachers can also ask the class a live multiple-choice question; we keep which answer each student tapped for one day, so the teacher can see the answers come in, and it never counts toward practice results. A teacher can also turn on a Monday email about their classes, sent only to their own confirmed address: the same first names and results on the assigned units, as homework done and not started and students to check in with. If a teacher makes an assistant token, the assistant they connect can read those same class results. Class join codes and student login codes are never included. Nobody else, including other teachers and other students, sees it. We send no email to student accounts, show no ads and never use their information for anything but running {APP_NAME}.
        </p>
        <p>
          <strong>Deleting it:</strong> when a teacher removes a student or closes a class, the related students’ accounts and practice history are deleted from our live systems straight away. When the owner of a class deletes their account, the account is locked straight away, the class’s students can’t sign in, and the class and its students are erased {DELETE_GRACE_DAYS} days later, unless the class has a co-teacher: then the class passes to the co-teacher who has taught it longest, who could already see everything in it, and the students keep their accounts. A student’s device is cleared when they sign out.
        </p>
        <p>
          Classes with no sign-in by the owner, a co-teacher, a linked family or a class student for 11 months receive a warning email to the owner and co-teachers. After 12 months without a sign-in, we delete the class, its assignments and class-account student data (and the co-teacher links) automatically. A parent-linked child is unlinked, but their family account and practice history stay. Backups expire on the database provider’s schedule.
        </p>
        <p>
          <strong>Responsibility:</strong> a school or teacher decides whether to use {APP_NAME} with students and is responsible for telling families and getting any consent its own rules require, including the duties of public schools in British Columbia under the Freedom of Information and Protection of Privacy Act (FIPPA) of Ontario schools and of Alberta schools under their own privacy laws. For those uses we handle students’ information only to run the service for the school. If a breach affects a school’s students we will tell the school promptly so it can meet its own duties. Schools or districts that need a signed data agreement or privacy answers for a privacy impact assessment can email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </Section>

      <Section title="How we use it">
        <ul>
          <li>To run the app: choose questions, keep score, and show your child’s progress.</li>
          <li>To sync progress between your devices once you’ve signed in.</li>
          <li>To show you reports, including how practice lines up with report-card levels. These reflect practice only; they are not a school mark.</li>
          <li>To manage your subscription and send you important account messages (for example a password reset or a billing notice).</li>
          <li>To keep the service secure and fix problems.</li>
        </ul>
        <p>
          If you choose, we also send a short weekly progress email (it includes each child’s first name and practice totals, and nothing else about them), and you can create a read-only link to a child’s report. Anyone with that link can see that child’s name, grade and the practice totals in the report, until it expires after 30 days or you stop sharing it. You can also share a milestone card (such as “Grew into a Tree in Fractions” or “100 questions right on the first try”); it shows only that milestone and, for a topic, the grade and subject, never your child’s name, and we keep no record of it. With the weekly email on, you also get one year-in-review email in June with each child’s first name and practice totals for the school year. You can also invite another adult (a co-parent, grandparent or tutor) by email to share your family under their own sign-in. They see and can change your children’s first names, reports and settings, but not billing; you can remove them at any time, they can leave at any time, and deleting their own account removes only their sign-in. The invitation link works for 7 days. You opt in to the weekly email yourself, after confirming your email address, and you can stop it at any time in the Parent area or with the unsubscribe link in each email. You can also opt in to a gentle practice reminder, sent only to you (never to your child) after a few quiet days and at most once a week; it includes only a child’s first name and how many days it has been, and has its own unsubscribe link. Account and billing messages are not marketing and are sent as long as you have an account. If you switch on notifications for a device in the Parent area (for yourself or for one of your children), we keep that browser’s push address and keys, and the day we last sent to it, until you switch it off or delete your account. A notification is a short sentence and a link (for example that the weekly summary is ready, or that homework from a teacher is waiting) and never a child’s results, and it is delivered through the push service of the device’s browser maker (Google, Apple or Mozilla). We send at most one a day to a device. If you make an assistant token in the Parent area, the assistant you connect can read the same practice reports you already see (a child’s first name, grade and practice). We do not send that information to Anthropic or any other assistant ourselves; the assistant you choose receives it because you gave it the token. You can stop a token at any time. Class student accounts cannot make a token.
        </p>
        <p>
          Once your email is confirmed, we may now and then send you news and tips: new features, ideas to try at home, or an offer. These can greet your child by first name, are sent only to you, and you can turn them off at any time under Account &amp; sync or with the unsubscribe link in each one. For each email we send to your account we keep a short record of which kind it was, when it went and whether it was delivered, bounced or marked as spam (reported to us by our email provider), never its contents, so we can stop emailing an address that doesn’t work. Our email provider also records whether each email was opened and which links in it were clicked (it adds a tiny image to the email and sends links through its own address first), and we use that to see which emails are useful. Turning off images in your email app stops the open count. If you email us, our email provider keeps your message and we keep only whether we have answered it.
        </p>
        <p>
          When you ask us for help, or something looks broken, one of the few people who run {APP_NAME} may open your account to see what you see, including your children’s progress. They can only look: nothing can be changed that way. They have to write down why, each time is recorded, and while it is open it shows in your list of signed-in devices as “Our support team (view only)”.
        </p>
        <p>We don’t use children’s information for advertising or to build profiles for any other purpose.</p>
      </Section>

      <Section title="Who we share it with">
        <p>We share information only with service providers that help us run {APP_NAME}, and only what they need:</p>
        <ul>
          <li>
            <strong>Stripe</strong>, to take payments and manage subscriptions. Stripe receives your email and payment details under its own privacy policy.
          </li>
          <li>
            <strong>Resend</strong>, to deliver the emails we send you (such as email confirmation, password resets and the weekly report). It receives your email address and the message, which can include a child’s first name and practice totals. It also records when an email is opened and which links are clicked, along with the time, the device’s IP address and the email app or browser used.
          </li>
          <li>
            <strong>Google</strong>, only if you choose “Continue with Google” to sign in. We ask Google for your email address and its permanent ID for your Google account, and save them with your account so you can sign in the same way next time. Nothing else is read from your Google account. Google learns that you signed in to {APP_NAME}, under its own privacy policy. It is not offered for children or class student accounts, and we load nothing from Google on our pages.
          </li>
          <li>
            <strong>Anthropic</strong>, to suggest a first draft when we answer a message you sent us. It receives that message, your name and email address as written in it, and nothing else about your account or your children. Under Anthropic’s commercial terms it doesn’t use it to train its models.
          </li>
          <li>
            <strong>Sentry</strong>, to tell us when the app crashes or runs slowly. Error reports, and timing reports (which route ran and how long it took), are stripped of names, email addresses, cookies and what was typed or tapped before they leave your device or our server, and are not used for anything else.
          </li>
          <li>
            <strong>Vercel Web Analytics and Speed Insights</strong>, to count anonymous page views and measure how fast our public website loads, such as which pages are visited, from which country, how quickly they appear and how often their buttons to try or subscribe are pressed. It sets no cookies. It is switched off in the kids’ app, the parent area, shared reports, shared milestones and account pages.
          </li>
          <li>
            <strong>Our hosting and database providers</strong>, which store the account and progress data described above on our behalf. Our servers and our database are in Virginia, United States. Some other service providers above, such as Stripe, Resend, Anthropic and Sentry, may also process limited information outside Canada.
          </li>
          <li>
            <strong>GitHub Actions and Cloudflare R2</strong> help us recover lost data. A temporary GitHub runner reads account and practice records and encrypts the backup before storing it in a private Cloudflare bucket in North America. We keep the recovery key separately. Backup copies expire within 90 days.
          </li>
        </ul>
        <p>
          We may also disclose information if the law requires it, or to protect the safety of a child or our service. If {APP_NAME} is ever sold or merged, your information would stay protected by this policy unless you agree to a change.
        </p>
      </Section>

      <Section title="Families in the United States" id="united-states">
        <p>
          This section is our notice to parents in the United States under the Children’s Online Privacy Protection Act (COPPA). A family is treated as a US family when the first child added follows a US state’s curriculum. Everything else in this policy applies too.
        </p>
        <p>
          <strong>What we collect from children, and why.</strong> {CONSENT_NOTICE.collect} {CONSENT_NOTICE.why} We collect no more than the app needs, and a child can use every part of it without giving more.
        </p>
        <p>
          <strong>What we don’t do.</strong> {CONSENT_NOTICE.never} Children can’t make their information public or send it to anyone.
        </p>
        <p>
          <strong>How you give consent.</strong> Before your children’s information is synced to our servers, the Parent area shows you this notice and asks you to tick that you agree. Until you do, their progress stays on your device only. When you agree, we email you a confirmation, and we email you again a day or more later, each time with a link to withdraw (the “email plus” method). If you subscribe to a paid plan, the payment also counts as your consent.
        </p>
        <p>
          <strong>How long we keep it.</strong> We keep a child’s information while your account is open and it is needed to run the app for your family. When you delete a child or withdraw consent, we delete the children’s information from our live systems straight away. When you delete your account, we lock it straight away and erase it {DELETE_GRACE_DAYS} days later. Read-only report links you create expire after 30 days. Classes with no sign-in for 12 months are deleted, as described under “Schools and classes”. Copies in our backups are gone within 90 days.
        </p>
        <p>
          <strong>Your rights as a parent.</strong> You can review your children’s information (download it as a file from the Parent area under Account), have it deleted (delete a child, or your account), and refuse further collection or use at any time by withdrawing consent in the Parent area or with the link in our confirmation emails. Withdrawing deletes the children’s information from our servers and stops syncing; the app keeps working on your device. You can also email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <p>
          <strong>Where it is stored.</strong> Our servers and our database are in Virginia, United States. The service providers listed under “Who we share it with” may process limited information in the United States or elsewhere.
        </p>
        <p>
          <strong>Operator.</strong> {LEGAL_NAME} operates {APP_NAME} and is the only operator collecting children’s information through it. Contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {MAILING_ADDRESS ? `, ${MAILING_ADDRESS}` : ""}. If you believe we haven’t followed COPPA, you can also complain to the US Federal Trade Commission at reportfraud.ftc.gov.
        </p>
        {schools.map((n) => (
          <p key={n.heading}>
            <strong>{n.heading}</strong> {n.text}
          </p>
        ))}
        <p>
          <strong>Health data.</strong> We don’t collect consumer health data as defined in Washington’s My Health My Data Act, or any other health information. The calm and focus options in Settings (calmer motion, quieter sounds, hidden timers) are presentation preferences a parent chooses; we never ask why, and they say nothing about a child’s health.
        </p>
      </Section>

      <Section title="Cookies and similar storage">
        <p>
          We use one essential, HttpOnly cookie to keep you signed in to your parent account. We also use your browser’s local storage and a service worker to save progress, settings and app files so {APP_NAME} works offline. We don’t use advertising or analytics cookies (our website analytics are cookieless), so there is no cookie banner to dismiss.
        </p>
      </Section>

      <Section title="Your choices and rights">
        <p>
          Everything below is in the Parent area under <strong>Privacy</strong>:
        </p>
        <ul>
          <li>
            <strong>Export:</strong> download all of your family’s data as a JSON file.
          </li>
          <li>
            <strong>Erase this device:</strong> remove everything saved on the device you’re using.
          </li>
          <li>
            <strong>Delete your account:</strong> we lock your account straight away, and {DELETE_GRACE_DAYS} days later we permanently erase it, your children’s profiles and all of their progress from our servers. If you change your mind within those {DELETE_GRACE_DAYS} days, write to us and we’ll bring it back. To have it erased sooner, write to us too.
          </li>
        </ul>
        <p>
          You can also ask to see, correct or delete your information, or withdraw your consent, by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We will answer within 30 days. Depending on where you live, you may have further rights under privacy laws such as Canada’s PIPEDA, British Columbia’s PIPA, or US state laws; we will honour them. If you’re unhappy with how we’ve handled a request, you can complain to us first, and you can contact the Office of the Privacy Commissioner of Canada (priv.gc.ca) or the Office of the Information and Privacy Commissioner for British Columbia (oipc.bc.ca).
        </p>
      </Section>

      <Section title="How long we keep it">
        <p>
          We keep account and progress data while your account is open, and we don’t keep a child’s information once it is no longer needed for that purpose. When you delete your account, we lock it straight away, so nobody can sign in and nothing is synced or shared, and we erase your family’s data from our live systems {DELETE_GRACE_DAYS} days later. The wait is there so an account deleted by mistake, or by someone else, can be brought back. Attempt counters for sign-in expire within minutes, and error reports are kept by Sentry for a short period under its own settings. Stripe keeps its payment records under its own policy, and deleting your account stops a paid subscription from renewing. Copies in our backups are gone within 90 days, and billing records may be kept for as long as tax and accounting law requires.
        </p>
      </Section>

      <Section title="Security">
        <p>
          Data is encrypted in transit (HTTPS). Passwords are hashed with scrypt, sign-in sessions are stored hashed, and the Parent area is behind a PIN on the device. No system is perfectly secure, but we limit what we collect so there is less to protect. If a breach puts your information at real risk of significant harm, we will tell you and the Office of the Privacy Commissioner of Canada as the law requires, and we keep a record of every breach.
        </p>
      </Section>

      <Section title="Where your information is stored">
        <p>
          Our providers may store and process data in Canada, the United States or other countries, where privacy laws can differ, and courts or authorities there may be able to ask for access to it. We choose providers that protect data to a high standard and we only send them what’s needed.
        </p>
      </Section>

      <Section title="Changes to this policy">
        <p>
          If we change this policy in a way that matters, we’ll update the date at the top and tell account holders by email or in the app before the change takes effect.
        </p>
      </Section>

      <Section title="Contact us">
        <p>
          {LEGAL_NAME} is responsible for the personal information it holds. Questions, requests or complaints go to our privacy contact at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {MAILING_ADDRESS ? ` or ${MAILING_ADDRESS}` : ""}. See also our <Link href="/terms/">terms of use</Link>.
        </p>
      </Section>
    </LegalPage>
  );
}
