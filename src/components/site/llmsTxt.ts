import { COMPETITORS } from "@/content/compare";
import { FRAMEWORKS, UPCOMING_FRAMEWORKS, type Framework } from "@/content/frameworks";
import { gradeName, localeOf } from "@/content/locale";
import { CORE_SUBJECTS, SUBJECTS } from "@/content/subjects";
import { APP_NAME, CONTACT_EMAIL, REPLY_TIME } from "@/lib/brand";
import { FREE_UNITS_PER_COURSE, MAX_CHILDREN, money, perChildMonthly, PRICES_BY_CURRENCY, REFUND_DAYS, TAX_NOTE, TRIAL_DAYS } from "@/lib/plan";
import { absolute, SITE_URL } from "@/lib/site";
import { offersUsd, provinceCoverage, regionSummary, regionWord, siteCurrencies, subjectList } from "./provinces";

// A curated markdown overview of the public site, served at /llms.txt (https://llmstxt.org/).
// Names, prices, trial length and regions are read from the same sources as the public pages, so a new
// province, a price change or a renamed brand shows up here without a second copy of the copy.

function joinAnd(items: readonly string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function item(title: string, path: string, note?: string): string {
  const url = path.startsWith("http") ? path : absolute(path);
  return note ? `- [${title}](${url}): ${note}` : `- [${title}](${url})`;
}

function siteGradeRange(frameworks: readonly Framework[]): string {
  const coverage = provinceCoverage(frameworks);
  if (!coverage.range) return "the grades each region offers";
  const from = coverage.range.from === "pk" ? "Pre-K" : gradeName(coverage.range.from, "en-CA");
  const to = gradeName(coverage.range.to, "en-CA");
  return `${from} to ${to}`;
}

function frameworkGradeSpan(framework: Framework): string {
  const first = framework.grades[0];
  const last = framework.grades[framework.grades.length - 1];
  const locale = localeOf(framework);
  const start =
    first === "pk" ? (framework.preKName ?? (locale === "en-US" ? "pre-K" : "Pre-K")) : first === "k" && locale === "en-US" ? "kindergarten" : gradeName(first, locale);
  const end = gradeName(last, locale);
  return locale === "en-US" ? `${start} through ${end}` : `${start} to ${end}`;
}

function languageNote(framework: Framework): string {
  const languages = SUBJECTS.filter((s) => s.language && framework.subjects.includes(s.id)).map((s) => s.seoTitle);
  return languages.length ? ` Opt-in: ${languages.join(" and ")}.` : "";
}

function priceLines(frameworks: readonly Framework[]): string[] {
  return siteCurrencies(frameworks).map((currency) => {
    const prices = PRICES_BY_CURRENCY[currency];
    const tax = TAX_NOTE[currency].short;
    const perChild = money(perChildMonthly(currency, "year"), currency);
    const dollars = currency === "USD" ? "US dollars" : "Canadian dollars";
    return `- ${dollars}: ${prices.month.label} or ${prices.year.label} (${prices.year.note}), ${tax}, for up to ${MAX_CHILDREN} children. From ${perChild} a month per child with ${MAX_CHILDREN} children on the yearly plan.`;
  });
}

/** The markdown body of /llms.txt. */
export function llmsTxt(frameworks: readonly Framework[] = FRAMEWORKS): string {
  const range = siteGradeRange(frameworks);
  const regions = regionSummary(frameworks);
  const place = regionWord(frameworks);
  const subjects = subjectList(CORE_SUBJECTS);
  const languageSubjects = SUBJECTS.filter((s) => s.language).map((s) => s.seoTitle);
  const upcoming = UPCOMING_FRAMEWORKS.filter((f) => !frameworks.some((live) => live.id === f.id));

  const lines = [
    `# ${APP_NAME}`,
    "",
    `> ${APP_NAME} is curriculum-matched practice, learning games and parent reports for ${range}. Kids practise; parents choose it, set it up and pay. It is offered in ${regions}.`,
    "",
    `Base URL: ${SITE_URL}/`,
    "",
    `${APP_NAME} follows each ${place}'s own curriculum. Progress is shown in the same words as that region's report card, with a plain note on what it means at home. Reports describe practice, not a report-card mark: the teacher decides proficiency.`,
    "",
    `Core subjects are ${subjects}. ${joinAnd(languageSubjects)} are opt-in. French is offered where a region teaches it. Spanish is a shared course for Grades 3 to 9. A wrong answer gets a hint and another try. There are no ads, and family information is never sold. Kids cannot buy anything.`,
    "",
    `The family plan is free for ${TRIAL_DAYS} days with no card. After the trial, the first ${FREE_UNITS_PER_COURSE} units of every course stay free. Any payment is refunded in full if a parent asks within ${REFUND_DAYS} days.`,
    "",
    ...priceLines(frameworks),
    "",
    `Questions go to ${CONTACT_EMAIL}. A person replies within ${REPLY_TIME}.`,
    "",
    `The kids' app (/play/), parent area (/parents/), teacher classroom (/teachers/), account pages (/account/), shared reports (/shared/) and the API (/api/) are private. Prefer the public pages below. The full list of public URLs is in the sitemap.`,
    ...(upcoming.length ? ["", `These regions are not offered yet: ${upcoming.map((f) => f.region).join(", ")}.`] : []),
    ...(offersUsd(frameworks) ? ["", 'US pages use US English ("4th grade", "practice"). Canadian pages keep Canadian spelling.'] : []),
    "",
    "## Start here",
    "",
    item("Home", "/", `${APP_NAME} for families: how practice, games and reports work.`),
    item("About", "/about/", `Why ${APP_NAME} exists and what it believes.`),
    item("Pricing", "/pricing/", `Free for ${TRIAL_DAYS} days, then the family plan.`),
    item("Help", "/help/", "Getting started, scoring, calm options, plans and billing."),
    item("Contact", "/contact/", `Message the team or email ${CONTACT_EMAIL}.`),
    item("For teachers", "/for-teachers/", "Classes, homework and progress, matched to the curriculum."),
    item("Android app", "/android/", "The same web app on Android phones and tablets."),
    "",
    "## Curriculum, guides and report cards",
    "",
    "Each region has its own curriculum pages, parent guides and a report-card explainer. Unit pages show sample questions and the standards they match.",
    "",
    item("Curriculum", "/curriculum/", `Every unit from ${range}, by ${place}, grade and subject.`),
    item("Parent guides", "/guides/", "What each grade learns, how to help at home, and local tests."),
    item("Report cards explained", "/report-cards/", "What each proficiency level means, by region."),
    "",
    ...frameworks.flatMap((f) => [
      item(`${f.region} curriculum`, `/curriculum/${f.slug}/`, `${f.curriculumName[0].toUpperCase()}${f.curriculumName.slice(1)}, ${frameworkGradeSpan(f)}.${languageNote(f)}`),
      item(`${f.region} parent guides`, `/guides/${f.slug}/`, `Plain-language guides for ${f.region} families.`),
      item(`${f.region} report card`, `/report-cards/${f.slug}/`, `${f.reportCard.title}.`),
    ]),
    "",
    "## Free practice and printables",
    "",
    item("Worksheets", "/worksheets/", `Printable sheets for ${range}, each with an answer key.`),
    item("Math facts", "/math-facts/", "Addition, subtraction, times tables and division facts."),
    item("Help at home", "/help-at-home/", `Short coaching tips for parents, ${range}.`),
    item("Activities", "/activities/", "Printable calendars, math games, a reading log and talk cards."),
    item("Fun facts and short reading", "/learn/", "Science and our-world reading for kids, with a quick question."),
    item("Math readiness checks", "/ready/", "Untimed checks of last year's math, Grades 2 to 9."),
    item("Spanish", "/spanish/", "Beginner Spanish practice for Grades 3 to 9, in every region."),
    "",
    "## Compare",
    "",
    item(`Compare learning apps`, "/compare/", `How ${APP_NAME} differs from other practice apps.`),
    ...COMPETITORS.map((c) => item(`${APP_NAME} vs ${c.name}`, `/compare/${c.slug}/`, c.summary)),
    "",
    "## Trust and policies",
    "",
    item("Trust centre", "/trust/", "Security and privacy controls for families and classes."),
    item("Privacy policy", "/privacy/", "What is collected, why, and how to export or delete it."),
    item("Terms of use", "/terms/", "The family plan, trial, cancelling and rules of use."),
    item("Accessibility", "/accessibility/", "What has been tested for every child, and what has not."),
    item("What's new", "/whats-new/", "Day-by-day notes on updates and fixes."),
    item("Service status", "/status/", "A live check of the app, sign-in and syncing."),
    "",
    "## Optional",
    "",
    item("Sitemap", "/sitemap.xml", "Every public page, grouped by kind."),
    item("Robots", "/robots.txt", "Which paths crawlers should leave alone."),
    "",
  ];

  return `${lines.join("\n").trimEnd()}\n`;
}
