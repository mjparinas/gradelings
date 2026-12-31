/**
 * The "What's new" daily posts, written for parents and teachers: what changed and what got fixed, in plain words.
 * No code, file names or internals. One entry per day that had changes a family or class would notice; newest first.
 * See docs/WHATS_NEW.md for how to add a day.
 */
export type NewsItem = {
  kind: "new" | "fixed" | "teachers";
  title: string;
  body: string;
};

export type NewsDay = {
  /** ISO day, e.g. 2026-11-01. Used in the URL. */
  day: string;
  headline: string;
  items: NewsItem[];
};

export const NEWS_KIND_LABEL: Record<NewsItem["kind"], string> = {
  new: "New",
  fixed: "Fixed",
  teachers: "For teachers",
};

export const WHATS_NEW: NewsDay[] = [
  {
    day: "2026-12-30",
    headline: "Links to our other sites in the footer",
    items: [
      {
        kind: "new",
        title: "Other sites in the footer",
        body: "The footer on the Gradelings website now has an \"Other sites\" row. It links to Everydaypane, Liftsmith, Jet Siege, Today We Could and Tuned.",
      },
    ],
  },
  {
    day: "2026-12-29",
    headline: "Clearer place-value hints and a harder Grade 8 French unit",
    items: [
      {
        kind: "fixed",
        title: "Place-value hints are now accurate",
        body: "Hints for questions like \"10 000 less than 300 623\" no longer say only one digit changes when more than one does. When several digits change, the hint now helps children count the place instead, for example how many ten thousands are in the number. This applies in the Grade 2 to 5 place-value units in BC, Alberta, Ontario and Washington.",
      },
      {
        kind: "fixed",
        title: "Big answers match the way the question is written",
        body: "When an answer is revealed, large numbers now use the same grouping as the question. Canadian questions show 290 623, and US questions show 290,623.",
      },
      {
        kind: "fixed",
        title: "Grade 8 Core French, Asking questions, is less of a guessing game",
        body: "The easiest level now shows at least three choices instead of two, and the hardest level shows four. The wrong answers are better too, including a \"librairie\" trap in the library question.",
      },
    ],
  },
  {
    day: "2026-12-27",
    headline: "Fewer stuck screens on school networks",
    items: [
      {
        kind: "fixed",
        title: "The app no longer gets stuck loading behind some school filters",
        body: "If a school web filter or proxy damages part of the app as it loads, Gradelings now shows the \"This network blocked part of the app\" screen instead of staying stuck on loading. Tapping Try again downloads fresh copies of the app and reloads it.",
      },
    ],
  },
  {
    day: "2026-12-26",
    headline: "A clearer periodic table question",
    items: [
      {
        kind: "fixed",
        title: "Periodic table group numbers are explained",
        body: "A science question about periodic table groups now says it uses the modern 1 to 18 numbering and explains the answer step by step, including how older tables label the same groups.",
      },
    ],
  },
  {
    day: "2026-12-22",
    headline: "Clearer dot plots, pattern tables and question wording",
    items: [
      {
        kind: "fixed",
        title: "Dot plots look like dot plots",
        body: "Data questions in Grade 6 and Alberta Grade 3 now show dots stacked above a number line instead of rows of dot symbols. The range question is also reworded to be easier to follow.",
      },
      {
        kind: "fixed",
        title: "Pattern tables show skipped steps",
        body: "In Grade 3 and Grade 6 pattern tables that skip some inputs, a row of dots now shows where the gap is, so it is clearer that numbers are missing.",
      },
      {
        kind: "fixed",
        title: "Clearer word sorting and coordinate grid questions",
        body: "The Grade 6 word-feeling sort now uses two full word families, so words like \"house\" and \"smell\" have something neutral to compare with. The four-quadrant distance question has clearer wording and a grid showing points A and B.",
      },
      {
        kind: "fixed",
        title: "Clearer wording in a few questions",
        body: "We made the wording easier to understand in mixed-number questions, and in questions about Clan Mothers, Constitution Day and the steps for a federal bill.",
      },
    ],
  },
  {
    day: "2026-12-17",
    headline: "Progress is safer, and assigned units open for everyone",
    items: [
      {
        kind: "fixed",
        title: "Progress is better protected on every device",
        body: "We tightened how practice is saved and shared between devices, so a child's progress is kept even when storage is tight or the connection drops partway through.",
      },
      {
        kind: "fixed",
        title: "Homework units open on the free plan",
        body: "A unit your child's teacher assigned now opens for them even past the free first units.",
      },
      {
        kind: "fixed",
        title: "Safer sign-in and consent",
        body: "Resetting a password on an account with two-step sign-in now asks you to sign in, and only the family owner can withdraw a US child's data consent from the Parent area.",
      },
      {
        kind: "fixed",
        title: "Smoother lessons and reports",
        body: "Lessons, the home screen and reports do less work in the background, so they feel quicker on older tablets and phones.",
      },
    ],
  },
  {
    day: "2026-12-15",
    headline: "Members-only modes stay members-only, and a round of smaller fixes",
    items: [
      {
        kind: "fixed",
        title: "Members-only modes show a clear note on the free plan",
        body: "Arcade, Speed Run and the other members-only modes now show a friendly membership note on the free plan, instead of opening by mistake.",
      },
      {
        kind: "fixed",
        title: "Your free trial days are kept when you subscribe",
        body: "Subscribing during the free trial keeps the days you have left, and an unfinished checkout no longer counts as a paid plan. In the Android and iPhone apps, the Subscription page now uses wording that fits those apps.",
      },
      {
        kind: "fixed",
        title: "Daily challenges and reports follow your own day",
        body: "The Daily Challenge and the day-by-day numbers in reports now follow the calendar day where you are, so they change at your midnight.",
      },
      {
        kind: "fixed",
        title: "Typing a decimal that starts with a point",
        body: "Typing a point first in a decimal answer now shows 0. so the answer is easier to read.",
      },
      {
        kind: "fixed",
        title: "Explorer trophy counts the four main subjects",
        body: "The Explorer trophy now counts only the four main subjects, so French or Spanish practice no longer fills it early.",
      },
      {
        kind: "fixed",
        title: "Removing a child cleans up their reminders",
        body: "When a child is removed or reset, their saved reminders and any unfinished lesson are cleared too.",
      },
      {
        kind: "fixed",
        title: "Sign-in security",
        body: "We tightened account sign-in security.",
      },
      {
        kind: "teachers",
        title: "Monday class email skips homework that has not started",
        body: "The Monday class email now leaves out homework scheduled for a later date, so it only covers what students can already see.",
      },
    ],
  },
  {
    day: "2026-12-11",
    headline: "Fewer errors from brief connection drops and keyboard glitches",
    items: [
      {
        kind: "fixed",
        title: "Steadier during brief connection drops",
        body: "If the connection to our servers drops for a moment, Gradelings now tries again once instead of showing an error. Devices waiting for a live class activity also carry on checking, so they are less likely to get stuck.",
      },
      {
        kind: "fixed",
        title: "Typing with autofill and on-screen keyboards",
        body: "Autofill and some on-screen keyboards no longer cause an error while a child is typing.",
      },
    ],
  },
  {
    day: "2026-12-10",
    headline: "Read-aloud now underlines each word as it is spoken",
    items: [
      {
        kind: "new",
        title: "Follow along with the spoken word",
        body: "When a lesson is read aloud, the word being spoken now gets a green wavy underline. It shows in the question and in the answer choices, including hints, story lines, passages and a tapped answer, and it clears when reading stops. This helps children follow along and connect the spoken word to the written one.",
      },
      {
        kind: "fixed",
        title: "Underline keeps up with the voice",
        body: "If read-aloud stalls for a moment, the underline now jumps to the word being spoken instead of racing through the words it missed. It then carries on at the speaking pace.",
      },
    ],
  },
  {
    day: "2026-12-09",
    headline: "Pause your subscription, and see how the free trial works",
    items: [
      {
        kind: "new",
        title: "Pause instead of cancelling",
        body: "On the Subscription page you can now pause your plan for 1 or 3 months instead of cancelling. Billing stops while you are paused, your children's progress stays safe, and you can resume whenever you are ready without signing up again.",
      },
      {
        kind: "new",
        title: "See how the free trial works",
        body: "The pricing page and the Subscription page now show a simple timeline of your free trial: what happens today, when you get a mid-trial check-in, and what happens on the last day. There is no card needed to start, and you are only charged if you choose to subscribe.",
      },
    ],
  },
  {
    day: "2026-12-08",
    headline: "Big-number answers are easier to type",
    items: [
      {
        kind: "fixed",
        title: "Large numbers can be typed with commas or spaces",
        body: "When a question has a big whole-number answer, your child can now type it with commas or spaces, like 196,361 or 196 361, and it counts as the same answer.",
      },
      {
        kind: "fixed",
        title: "A clearer rock question in Grade 5 science",
        body: "We reworded a question about which rock limestone becomes so it is easier to understand what it is asking.",
      },
    ],
  },
  {
    day: "2026-12-06",
    headline: "A livelier home page, and more state practice with Indigenous peoples and nations",
    items: [
      {
        kind: "new",
        title: "Try Gradelings right on the home page",
        body: "The sample questions on our home page now react as you answer: the character cheers when you get one right, shows the XP you would earn, and gives a kind score at the end. You can also try a quick round of some of the games, meet the buddies and see how they grow, and watch the sample report climb. Around holidays the page dresses up too, and a polite moose may stroll past if you pause for a while.",
      },
      {
        kind: "new",
        title: "More units about Native nations, today",
        body: "Connecticut Grade 9 has a new unit on Tribal Nations and the state, Rhode Island Grade 8 has one on the Narragansett Nation, Delaware Grade 4 covers its tribes today, and Nebraska Grade 4 covers Tribal governments today. Each has a short lesson.",
      },
      {
        kind: "new",
        title: "New Utah and Virginia units",
        body: "Utah gets new science units in Grades 7 to 9 and new social studies units in Grades 2, 3 and 9. Virginia gets new math units in Grades 4 to 8.",
      },
      {
        kind: "fixed",
        title: "A clearer equal-fractions question",
        body: "We reworded an equal-fractions question so it is easier to understand what it is asking.",
      },
    ],
  },
  {
    day: "2026-12-05",
    headline: "Typed short answers for Grades 5 to 9, and more state and province practice",
    items: [
      {
        kind: "new",
        title: "Type a short answer in Grades 5 to 9",
        body: "Some Grade 5 to 9 language and science questions now ask your child to type a word or phrase on the keyboard. Capital letters, extra spaces and Canadian, US or British spelling all count as the same answer, and the typed text stays put after a miss so your child can fix it and try again.",
      },
      {
        kind: "new",
        title: "More practice for Utah, South Dakota, North Dakota and South Carolina",
        body: "Utah Grade 8 gets new climate and carbon cycle units and Grade 3 gets First Amendment and taxes units. South Dakota Grade 6 geography now covers Africa, the Middle East, Asia, Oceania, Latin America and Canada. North Dakota Grade 9 math and Grade 4 writing have new practice, and South Carolina Grade 9 adds evidence, economics and ecosystems questions.",
      },
      {
        kind: "new",
        title: "New units for Virginia, Indiana, Vermont, Hawaiʻi and North Carolina",
        body: "Virginia families get more US history, world geography, earth science and math. Indiana gets Algebra I and Grades 7 to 9 social studies practice. Vermont Grade 6 adds a trade sources unit, Hawaiʻi Grade 8 adds math on lines, inequalities and circles, and North Carolina adds coordinate geometry and a Kindergarten position words unit.",
      },
      {
        kind: "new",
        title: "Saskatchewan French listening and reading strategies",
        body: "Grade 5 French Immersion has a new listening practice unit, and Core French Level 5 has a new reading strategies unit.",
      },
      {
        kind: "fixed",
        title: "Clearer box drawings and a spelling fix",
        body: "On box net questions, the measurements now sit beside the edges they describe. US children now see \"sulfur\" instead of \"sulphur\".",
      },
    ],
  },
  {
    day: "2026-12-04",
    headline: "More practice for many states, and clearer history questions",
    items: [
      {
        kind: "new",
        title: "More practice that follows your state's curriculum",
        body: "We added new units and more questions for many US states, including Arkansas, Illinois, Maryland, Massachusetts, Missouri, Nebraska, New Hampshire, Pennsylvania, Tennessee and West Virginia, as well as New Brunswick. They cover topics such as government, geography, science, personal finance and Grade 9 geometry, so units stay fresh for longer.",
      },
      {
        kind: "fixed",
        title: "Two history year questions now ask for a year",
        body: "Two California Grade 5 explorer questions, about Columbus and Champlain, didn't say they wanted a year. They now ask \"In what year\" and the hints help narrow down the era.",
      },
    ],
  },
  {
    day: "2026-12-03",
    headline: "Lots of new practice for Arkansas, Iowa, Florida and more, plus a clearer Grade 8 box question",
    items: [
      {
        kind: "new",
        title: "Arkansas gets more math, science and social studies",
        body: "Arkansas families will find new practice from Kindergarten to Algebra I, including shapes, perimeter, elapsed time, fractions, radicals and graph reading. There are also new science topics such as habitats, weather and the water cycle. New social studies topics cover currency, flag etiquette and citizenship.",
      },
      {
        kind: "new",
        title: "New reading units for Arkansas Grades 6–9",
        body: "Students in Grades 6 to 9 can now practise reading world, American and Arkansas regional literature. Each unit uses original passages written for Gradelings.",
      },
      {
        kind: "new",
        title: "New Iowa science, social studies and Grade 9 history",
        body: "Iowa students in the middle grades get new science units, and Grades 3 to 8 get new social studies practice, including Grade 8 financial literacy. Grade 9 students can now practise high school US and world history.",
      },
      {
        kind: "new",
        title: "More Florida practice from Grade 2 to Grade 9",
        body: "New practice covers writing craft in Grades 5 to 9, how science works in Grades 2 to 5, and the human body in Grade 9. Grade 9 also adds new topics in several social studies areas.",
      },
      {
        kind: "new",
        title: "Michigan: public issues and population maps",
        body: "Michigan Grade 3 students can practise reading simple tables and graphs about public issues. Grade 6 students can practise reading population pyramids and climographs.",
      },
      {
        kind: "new",
        title: "Colorado Grade 9 US history and geography",
        body: "Colorado Grade 9 students can now practise US history since Reconstruction. They can also practise the geography of migration and settlement.",
      },
      {
        kind: "new",
        title: "Delaware Grade 9 personal finance and more",
        body: "Grade 9 students get personal finance practice built around Delaware's financial literacy standards, covering payment options, insurance trade-offs and consumer protection. There is also new Grade 9 practice on weighing evidence and revising, and Grade 3 practice on learning from historical artifacts.",
      },
      {
        kind: "fixed",
        title: "Grade 8 box surface-area question is clearer",
        body: "A child told us this question was confusing. It now says it is a closed box and reminds students to count all 6 faces, and the hint lists each face. We also moved the width label next to the edge it belongs to on every box drawing.",
      },
      {
        kind: "fixed",
        title: "Delaware details corrected",
        body: "We corrected Richard Allen's birthplace in Delaware content. The Delaware state test window information now matches the state's calendar.",
      },
      {
        kind: "teachers",
        title: "Alberta Immersion Grades 7–9 linked to specific outcomes",
        body: "Every Alberta Immersion practice unit in Grades 7 to 9 now points to the specific program-of-studies outcomes it supports. This makes it easier to see what each unit covers.",
      },
      {
        kind: "teachers",
        title: "Iowa guides use the state's new level names",
        body: "Iowa's state test and report card guides now use the achievement level names the State Board adopted in November. Practice in the app still uses its own step names.",
      },
    ],
  },
  {
    day: "2026-12-01",
    headline: "Games and other screens open more reliably",
    items: [
      {
        kind: "fixed",
        title: "Screens that download on first open load more reliably",
        body: "Some screens in the kids' app, such as the arcade games, are downloaded the first time they are opened. We fixed a loading problem that could leave one of them stuck or flickering, so they now open smoothly the first time.",
      },
    ],
  },
  {
    day: "2026-11-30",
    headline: "Sample questions on the home page now chime for right answers",
    items: [
      {
        kind: "new",
        title: "A chime for right answers in the home page preview",
        body: "When you pick the right choice in the sample question on the home page, you now hear the same cheerful chime as in practice. Wrong choices stay quiet, and the chime doesn't repeat if you tap again after answering.",
      },
    ],
  },
  {
    day: "2026-11-29",
    headline: "A home page you can try, and clearer measurement questions",
    items: [
      {
        kind: "new",
        title: "Try a sample question on the home page",
        body: "The practice preview at the top of the home page now works. Tap a choice to get a hint or see the right answer. The example progress report is now marked as an illustration and names the region and grade it is based on.",
      },
      {
        kind: "new",
        title: "A simpler, easier-to-scan home page",
        body: "Plans now appear earlier on the page, and the games list shows four with a \"See more\" button for the rest. Province and state lists fold away until you open them, and the teachers section is now a short link.",
      },
      {
        kind: "fixed",
        title: "Clearer \"which unit fits best\" questions",
        body: "Some measurement questions about choosing the best unit were hard to picture, so we reworded them to make the size of each object obvious without giving away the answer. This covers shared Grades 3 to 6 math and several provincial and state lessons on time, length and measuring.",
      },
    ],
  },
  {
    day: "2026-11-28",
    headline: "Fixes for sign-up, speed runs and class exports",
    items: [
      {
        kind: "fixed",
        title: "Adding a child during sign-up no longer sends the form early",
        body: "On the Account page, the button for adding a first child could submit the sign-up form by mistake. It now only does what it says.",
      },
      {
        kind: "fixed",
        title: "Speed runs no longer count a question twice",
        body: "Tapping an answer a second time before the next question appeared could record the same question twice. Each question now counts once.",
      },
      {
        kind: "teachers",
        title: "Correct dates in the class export",
        body: "Due dates and last-active dates in the exported class file now show the right day for your time zone. Some due dates used to appear a day late.",
      },
    ],
  },
  {
    day: "2026-11-27",
    headline: "Clearer messages when progress can't upload",
    items: [
      {
        kind: "fixed",
        title: "Syncing no longer breaks when your device is low on space",
        body: "Fixed a problem where progress syncing could fail with an error when a device ran low on storage, the app was sent to the background, or a private tab was in use.",
      },
      {
        kind: "new",
        title: "A kinder message when a sync doesn't go through",
        body: "If progress can't upload, the Account page now explains that it is safe and will upload on the next try. It also suggests freeing up space, leaving private browsing, or closing and reopening the app.",
      },
      {
        kind: "fixed",
        title: "Fewer unexpected stops",
        body: "We made the app steadier when something goes wrong behind the scenes, so a hiccup shows a friendly screen with a way to try again rather than stopping.",
      },
    ],
  },
  {
    day: "2026-11-26",
    headline: "Gradelings emails look better everywhere",
    items: [
      {
        kind: "new",
        title: "Friendlier, more colourful emails",
        body: "Our emails now have a colourful stripe, app screenshots and short feature highlights, so it is easier to see what Gradelings can do for your child and where to find it.",
      },
      {
        kind: "fixed",
        title: "Emails hold their look in Outlook and dark mode",
        body: "Emails no longer come out squashed in Outlook for Windows, buttons keep their full size, and the page and card colours stay put when Gmail switches to dark mode.",
      },
    ],
  },
  {
    day: "2026-11-25",
    headline: "Easier to save progress and get started",
    items: [
      {
        kind: "new",
        title: "Add your child while you wait for the confirmation email",
        body: "After you create an account, you no longer have to wait for the email before getting started. A short \"While you wait, add your child\" card asks for a first name and grade, then opens their first Adventure right away. Their progress joins your account once you open the confirmation link on the same device.",
      },
      {
        kind: "new",
        title: "A gentle reminder to save progress comes a little sooner",
        body: "If your child plays without an account, a quiet \"For grown-ups\" card now appears after their second and fifth lessons as well. It only asks for an email, so you can save their progress and get the weekly report.",
      },
    ],
  },
  {
    day: "2026-11-24",
    headline: "Easier to find your curriculum, and a clearer start for teachers",
    items: [
      {
        kind: "new",
        title: "Find your child's province or state first",
        body: "The curriculum page now asks where your child goes to school. You can search for a province or state, and Canadian provinces are listed up front. Gradelings remembers where you left off, so you can pick up where you stopped.",
      },
      {
        kind: "new",
        title: "Grades first, then subjects",
        body: "Opening a province or state now shows its grades, and each grade then opens its subjects. Unit pages end with a clear \"Ready to try\" button that takes your child straight into play.",
      },
      {
        kind: "teachers",
        title: "A simpler teachers page",
        body: "The teachers page now shows a short demo and a clear Create free account button. You can search for your curriculum, look through popular picks, or browse every region. Each grade page also explains how Gradelings can work in your class.",
      },
      {
        kind: "new",
        title: "A fresh look for the About page",
        body: "The About page now shows a preview of the app, with example questions and progress levels, so you can see what children will use. It has clear \"Try it free\" buttons, and the story of why Gradelings was made is shorter and gentler.",
      },
    ],
  },
  {
    day: "2026-11-23",
    headline: "Fewer error screens after an update",
    items: [
      {
        kind: "fixed",
        title: "Grades now load smoothly after an app update",
        body: "If Gradelings was updated while a tab was left open, opening a grade could sometimes show an error or an offline message. The page now refreshes itself once and carries on, so children can keep playing without having to reload by hand.",
      },
    ],
  },
  {
    day: "2026-11-20",
    headline: "A lighter, easier curriculum page",
    items: [
      {
        kind: "new",
        title: "The curriculum page loads faster and is easier to scan",
        body: "Each region on the curriculum page now shows its grades and how many units it covers, with one link to browse that region's grades. The page is much lighter, so it opens faster, especially on phones and slower connections. Every grade is still just a couple of clicks away.",
      },
    ],
  },
  {
    day: "2026-11-19",
    headline: "A clearer picture for slice questions",
    items: [
      {
        kind: "new",
        title: "See the cut on \"what shape is the slice?\" questions",
        body: "When a question asks what shape you get when a solid is cut, your child now sees the solid with the cutting plane drawn on it, so they can picture the slice instead of guessing from words.",
      },
    ],
  },
  {
    day: "2026-11-18",
    headline: "New guides for the Android app",
    items: [
      {
        kind: "new",
        title: "Pictures for questions that need one",
        body: "Many math and science questions now come with a drawing made from the question's own numbers: floor plans for area, maps with compass roses, graphs and data, angles, triangles and polygons, protractors, thermometers, slides, flips and turns, solids and nets for volume and surface area, and circuits, cells, the Moon, the seasons and day and night in science. Your child no longer has to picture it from words alone.",
      },
      {
        kind: "new",
        title: "A home for the Android app on the website",
        body: "There is now a page about the Gradelings Android app, with a Get it on Google Play button, and short guides on setting it up, learning offline on car rides and flights, and using it with a class. You will also find the Google Play button on the pricing, help and teacher pages.",
      },
    ],
  },
  {
    day: "2026-11-17",
    headline: "Quick-recall Math Facts, skills inside units, and an easier start for new families and classes",
    items: [
      {
        kind: "new",
        title: "Math Facts now build quick recall",
        body: "Math Facts now notices which facts your child knows by heart and which they still need a moment for. Quick facts come back now and then to stay sharp, and right-but-slow ones come up until they are quick. There is no timer on screen, and nothing about speed is shown to your child.",
      },
      {
        kind: "new",
        title: "Practise one skill inside a Grade 3 math unit",
        body: "In Grade 3 math, a unit now lists smaller skills, such as one kind of fractions question, that your child can practise on their own. It all still counts toward the unit's level, and Reports show how each skill is going. Each skill also has its own free printable worksheet.",
      },
      {
        kind: "new",
        title: "Ready for the next grade? Free math checks",
        body: "New free ten-question math checks for Grades 2 to 9 show how ready your child is for the next grade, with a kind result and worksheets for any skills worth a look. No sign-up, and nothing is saved.",
      },
      {
        kind: "new",
        title: "Try sample questions right on a unit page",
        body: "On a unit's page you can now answer the sample questions straight away. After a few, you see how it went and a link to keep practising that unit in the app.",
      },
      {
        kind: "new",
        title: "Adding your first child is quicker",
        body: "After you confirm your email, Gradelings asks for your child's first name, grade and province or state, then starts their first question straight away. The parent PIN is asked for the next time you open the parent area. The form begins on the province or state of the last curriculum page you read.",
      },
      {
        kind: "new",
        title: "What's new in the parent area",
        body: "The parent area now has a What's new page with the last few weeks of updates, so you can see what changed without leaving the app.",
      },
      {
        kind: "teachers",
        title: "Set up your first class in one step",
        body: "A new teacher can now create a class and type in students' first names in a single form, then print login cards or copy the note home from a \"Your class is ready\" panel.",
      },
      {
        kind: "teachers",
        title: "Set up your class before confirming your email",
        body: "You can create a class and add students before confirming your email. Students can sign in, and parents can join, once the email is confirmed.",
      },
      {
        kind: "new",
        title: "A warmer 3-days-left trial email",
        body: "The email sent shortly before a free trial ends now names each child, thanks your family and links to pricing, with no rush.",
      },
    ],
  },
  {
    day: "2026-11-16",
    headline: "Simpler parent settings, take-home slips for teachers, and a friendlier weekly email",
    items: [
      {
        kind: "new",
        title: "Parent settings are simpler",
        body: "Each child's Settings now shows just the main choices: Subjects, Read aloud, Easier reading, Calm mode, Arcade games and Sounds. The finer options sit under \"More reading options\" and \"Customize calm mode\", and the extra tools on the Overview (weekly goal, focus unit, goal plan and reward) are tucked under \"Ways to help (optional)\". Anything you set before keeps working.",
      },
      {
        kind: "new",
        title: "A warmer weekly email",
        body: "The weekly progress email now opens with a friendly line about how many days your child practised, and, for a family with one child, its subject line names them.",
      },
      {
        kind: "teachers",
        title: "Send home is easier to use",
        body: "The Send home note now has a share button, a friendlier message, and printable take-home slips you can cut up and send with students.",
      },
      {
        kind: "new",
        title: "More practice questions",
        body: "The First Farmers unit in social studies has 28 more questions, so it stays fresh for longer.",
      },
    ],
  },
  {
    day: "2026-11-13",
    headline: "Gradelings is now an app on Google Play",
    items: [
      {
        kind: "new",
        title: "The Gradelings Android app is here",
        body: "Gradelings now has an Android app for phones and tablets, with practice for Pre-K to Grade 9. Find it on Google Play at https://play.google.com/store/apps/details?id=com.gradelings.app and sign in with your family account. It is the same Gradelings you know, so your children, progress and settings are already there. The iPhone and iPad app is coming soon.",
      },
      {
        kind: "new",
        title: "Everything your child practises, in one app",
        body: "Math, language arts, science and social studies for your province, territory or state, with French Immersion and Core French where they are taught. Adventure mode picks questions just for your child, short lessons explain how it works, and a wrong answer gets a hint and another try. Math Facts, stories to read along with, arcade games that teach something, and trophies, stickers and a buddy that grows are all included, with no ads.",
      },
      {
        kind: "new",
        title: "Works without a connection",
        body: "Once a grade has downloaded, lessons and progress keep working offline and sync when you are back online. The natural read-aloud voice also works offline once it has downloaded.",
      },
      {
        kind: "new",
        title: "Read-aloud and speaking answers for little ones",
        body: "Questions can be read aloud, in French too. Younger children can answer some Pre-K to Grade 1 questions out loud, such as naming a picture or counting. Speech is recognised on the device, and the audio is never sent or saved. A parent can turn it off for each child.",
      },
      {
        kind: "new",
        title: "Help when a child is stuck",
        body: "After a second miss, members can watch a short captioned video that explains the idea, then try one more.",
      },
      {
        kind: "new",
        title: "A parent area that stays with you",
        body: "Reports in your province's own report-card levels, the weekly progress email, a printable conversation sheet for parent-teacher interviews, up to 5 children and calm mode, a dyslexia-friendly font and high contrast options. The parent area is behind a PIN. Reports show practice, not a report-card mark.",
      },
      {
        kind: "teachers",
        title: "Classes work in the app too",
        body: "Students can sign in to the app with the login code from their teacher, with no email or password, and see the units their teacher assigned.",
      },
    ],
  },
  {
    day: "2026-11-09",
    headline: "Little ones can answer out loud, and teachers see who is doing really well",
    items: [
      {
        kind: "new",
        title: "Answering out loud for Pre-K to Grade 1",
        body: "Children in Pre-K to Grade 1 can now say some answers out loud, like naming a picture or counting. Voice practice is on by default. Their device listens and never saves or sends the audio. The listening file can download in the background on Wi-Fi, and parents can turn voice practice off in Settings.",
      },
      {
        kind: "teachers",
        title: "Celebrate who is doing really well",
        body: "The class view now highlights students who are doing really well. The Monday class email carries a short high-five line too.",
      },
    ],
  },
  {
    day: "2026-11-08",
    headline: "Answer out loud in the early years, a warm weekly highlight for parents, and shorter free trials",
    items: [
      {
        kind: "new",
        title: "Children in Pre-K to Grade 1 can answer out loud",
        body: "Some questions, such as naming a picture or counting, can now be answered by speaking. It is switched on for Pre-K to Grade 1, and a parent can turn it off for any child in Settings. The listening happens on the device, and nothing a child says is sent or saved.",
      },
      {
        kind: "new",
        title: "A warm highlight for each child on the Overview",
        body: "Each child's card now opens with a short, kind summary of their last seven days and one small next step, such as the lesson that is closest to growing a level. A quiet week gets a gentle note, never a scolding.",
      },
      {
        kind: "new",
        title: "More Explore cards and a web page for each one",
        body: "Eight new Explore cards for children in Pre-K to Grade 1. Every Explore card and article also has its own page on the website, so families can read them together without signing in.",
      },
      {
        kind: "new",
        title: "The free trial is now 14 days",
        body: "New families get 14 days with everything open and no card needed. After that, the first 2 units of every course stay free.",
      },
      {
        kind: "fixed",
        title: "Printable worksheets fit on one page",
        body: "Each worksheet's questions now fit on a single printed page, with the answer key on page 2.",
      },
      {
        kind: "new",
        title: "Many more practice questions",
        body: "Manitoba language arts (Kindergarten to Grade 8), Grade 7 and 8 social studies in Alberta, Grade 8 social studies in Ontario, Grade 7 science units and Grade 9 science and social studies have many more questions, along with several US state social studies courses, so units stay fresh for longer.",
      },
      {
        kind: "teachers",
        title: "See who is doing really well",
        body: "The class view and the Monday class email now point out students who are doing especially well, not only the ones who could use a check-in, so there is someone to give a high five to.",
      },
    ],
  },
  {
    day: "2026-11-07",
    headline: "Many more questions to practise, new things to read, and a fix for school networks",
    items: [
      {
        kind: "new",
        title: "More practice questions in language, science and French",
        body: "Grade 8 and Grade 9 language arts, Grade 8 science, Grade 5, 6 and 7 Core French and Kindergarten French Immersion have many more questions, so a unit stays fresh for longer. Grade 9 language arts is also deeper in Manitoba, and Washington and South Dakota social studies have more questions too.",
      },
      {
        kind: "new",
        title: "More articles and Explore cards",
        body: "Twelve new short articles and 48 new Explore cards, on science and our world topics families often ask about. They are read along, and nothing is scored or saved.",
      },
      {
        kind: "fixed",
        title: "Lessons no longer get stuck on some school networks",
        body: "On a few school networks, a web filter could block part of the app and leave a child on a loading screen. The app now says plainly that the network blocked something, and Try again works.",
      },
      {
        kind: "new",
        title: "Free Spanish pages for Grades 3 to 9",
        body: "Anyone can now look at what a beginner Spanish course covers, grade by grade and unit by unit, with sample questions. The Spanish course in the app itself is not switched on yet.",
      },
    ],
  },
  {
    day: "2026-11-06",
    headline: "A clearer refund promise, a nudge to save progress, and more Ontario practice",
    items: [
      {
        kind: "new",
        title: "Our refund promise, where you decide",
        body: "When you look at the plans, you now see that any payment is refunded in full if you ask within 14 days, no reason needed. It shows beside the plan buttons on Subscription and in the upgrade banner.",
      },
      {
        kind: "new",
        title: "A reminder to save your child's progress",
        body: "On a device with no account, a quiet card at the end of a lesson now also appears after the third and seventh lessons, asking for an email so you can get progress reports. It only asks for an email, and you can ignore it.",
      },
      {
        kind: "new",
        title: "Free trial note on practice question pages",
        body: "Sample questions on our public unit pages now say that the app is free for 30 days with everything open and no card needed.",
      },
      {
        kind: "new",
        title: "More Ontario practice questions",
        body: "Ontario Grade 7, 8 and 9 language units (grammar, writing, punctuation and more) and Grade 8 social studies have many more questions, so practice stays fresh for longer.",
      },
      {
        kind: "new",
        title: "More to read and wonder about",
        body: "Twelve new short articles and 48 new Explore cards, on topics families often search for, are now in the app.",
      },
      {
        kind: "new",
        title: "More practice in French and language arts",
        body: "French Immersion, Core French and language arts units from Kindergarten to Grade 9, plus some social studies and Grade 8 science units, have many more questions, so practice stays fresh for longer.",
      },
      {
        kind: "fixed",
        title: "No more endless loading on school networks",
        body: "When a school's web filter blocks part of the app, it now says so and offers Try again, instead of waiting forever.",
      },
    ],
  },
  {
    day: "2026-11-05",
    headline: "New things to read, puzzle over and print, plus a second grown-up on your family",
    items: [
      {
        kind: "new",
        title: "Brain breaks, rhymes, explore cards, story problems and articles",
        body: "Five new ways to learn without a score. Brain breaks are short puzzles for a rest between lessons. Rhymes are read along line by line. Explore cards are quick \"did you know\" facts about science and our world. Story problems give five fresh word problems each round. Articles are short non-fiction reading with two questions. Nothing is scored or saved, so they never count as practice. Little kids find them in My Treasures and older kids on the home screen.",
      },
      {
        kind: "new",
        title: "Add a second grown-up to your family",
        body: "A co-parent, grandparent or tutor can now sign in with their own password and see the same children and reports. You stay in charge of the plan and payments. Find it under Account.",
      },
      {
        kind: "new",
        title: "Printable activity packs",
        body: "Free 30-day practice calendars, math games that need only dice or cards, a reading log and conversation cards for every age group. Find them from the Help at home pages.",
      },
      {
        kind: "new",
        title: "Short how-to videos for parents",
        body: "The first time you use a part of the parent area, a short video explains it. You can watch any of them again from the Training videos list.",
      },
      {
        kind: "new",
        title: "More practice questions",
        body: "Many French Immersion, Core French and social studies units (Nunavut, New Brunswick, Manitoba, PEI and several US states) have more questions, so practice stays fresh for longer. Many fractions, decimals, percents, integers and Grade 6 to 9 language arts and science units also mix in new kinds of questions, such as matching pairs and finding the mistake.",
      },
      {
        kind: "fixed",
        title: "A full device now says so",
        body: "When a phone or tablet has no storage left, the app now shows a friendly note asking a grown-up to free up some space, instead of failing quietly.",
      },
    ],
  },
  {
    day: "2026-11-04",
    headline: "Help at home pages, quicker live questions and teacher how-to videos",
    items: [
      {
        kind: "new",
        title: "Help at home pages",
        body: "For each grade from Pre-K to Grade 9, three quick no-supplies ideas each for math, reading and writing, science and social studies, plus what children usually work on that year. They are free for anyone and suit every province and state.",
      },
      {
        kind: "new",
        title: "New kinds of questions",
        body: "Practice now includes more ways to answer: matching pairs, picking every right answer, spotting the mistake, filling in blanks, tapping words and building answers from tiles. They appear gradually in the units where they fit.",
      },
      {
        kind: "new",
        title: "More questions in Pre-K, French and social studies",
        body: "Pre-K science and social studies, Nova Scotia and PEI social studies, and Grade 5 Core French all have many more questions to practise with.",
      },
      {
        kind: "teachers",
        title: "Live questions arrive in about a second",
        body: "When you ask a live question, children's devices now get it almost at once instead of after a short wait.",
      },
      {
        kind: "teachers",
        title: "Training videos for teachers",
        body: "Short narrated videos show how to set up a class, add students, give homework, check progress and run live questions. Each plays once the first time you use that part, and you can watch them again any time from Training videos.",
      },
    ],
  },
  {
    day: "2026-11-03",
    headline: "Free math facts pages and printable worksheets for every grade",
    items: [
      {
        kind: "new",
        title: "Math facts pages",
        body: "Addition, subtraction, times tables and division each have a page with the strategies we teach in the app, a few questions to try, a chart where it helps, and answers to common questions. Anyone can use them, no account needed.",
      },
      {
        kind: "new",
        title: "Free printable math worksheets",
        body: "Pick a grade, then a skill such as fractions, and print a sheet of 10 questions with an answer key. They are the same for every province and state, so they suit any family.",
      },
      {
        kind: "new",
        title: "An invite line in the weekly email",
        body: "On the first Sunday of the month, a weekly email for a week with practice adds one line with your invite link. A family that joins through it earns you a free month.",
      },
    ],
  },
  {
    day: "2026-11-02",
    headline: "More holidays, friendlier buddies, and certificates for the fridge",
    items: [
      {
        kind: "new",
        title: "Lunar New Year, Diwali and Eid al-Fitr",
        body: "For two weeks before each one, the app gets a festive look and every character wears a matching hat. There is a limited-time keepsake for My Room too.",
      },
      {
        kind: "new",
        title: "Buddies with more personality",
        body: "Characters now hop, tilt and stretch when they have nothing to do, the next question slides in, and praise is warmer and more varied. Calm mode and reduced motion keep everything still.",
      },
      {
        kind: "new",
        title: "Streak days, graduations and fun facts",
        body: "Big streaks get a celebration, a child who moves up a grade gets a little graduation, and each lesson can end with a short \u201cDid you know?\u201d.",
      },
      {
        kind: "new",
        title: "Printable certificates",
        body: "Parents can print a certificate when a child finishes a grade or grows a unit into a Tree or a Star. It is labelled as practice, not a report-card mark.",
      },
    ],
  },
  {
    day: "2026-11-01",
    headline: "Goal plans, holiday looks, Pre-K in more places, and safer sign-in links",
    items: [
      {
        kind: "new",
        title: "A festive look for the holidays",
        body: "For a couple of weeks before Valentine’s Day, St. Patrick’s Day, Easter, Halloween, Thanksgiving and Christmas, the kids’ app and parent area get a festive tint and every character wears a matching hat or ears. Nothing changes the rest of the year.",
      },
      {
        kind: "new",
        title: "Short help videos for members",
        body: "After a second miss on a question, members can watch a short captioned video that explains the idea, then try one more. There are 36 for math, from Grade 1 to Grade 9, and they also play without a connection once watched.",
      },
      {
        kind: "new",
        title: "Pre-K in more places",
        body: "Pre-K, the year before Kindergarten, is now available for more provinces and states, with picture-only questions and read-aloud.",
      },
      {
        kind: "fixed",
        title: "No more stuck “Getting ready” in Safari",
        body: "On some Safari devices the app could sit on “Getting ready” and never open. It now carries on after a few seconds.",
      },
      {
        kind: "new",
        title: "Goal plans on the family plan",
        body: "Set a goal like “Get ready for Grade 5” in one subject, or “Catch up on a few units”, with a date. We spread the units over the weeks, show this week’s units and a progress bar on your child’s Overview card, and mention it in the weekly email. It is practice, not a report-card mark.",
      },
      {
        kind: "fixed",
        title: "Safer “Email me a sign-in link”",
        body: "We tightened how sign-in links work for accounts whose email was never confirmed, so only the person who owns the email keeps access.",
      },
    ],
  },
  {
    day: "2026-10-31",
    headline: "Finish a lesson later, a Math Facts chart, and homework for parents",
    items: [
      {
        kind: "new",
        title: "Finish your lesson",
        body: "If a child stops partway through a lesson, the home screen offers “Finish your lesson?” for the next 48 hours, picking up at the next question with earlier answers still counted.",
      },
      {
        kind: "new",
        title: "A 10 × 10 chart for Math Facts",
        body: "Adding and times-table sets now open as a chart. A known fact shows its answer, a fact being practised shows a dot, and new facts stay blank, so kids can see what they have already learned.",
      },
      {
        kind: "new",
        title: "Homework in the parent area and a fuller weekly email",
        body: "If your child is in a class, you can see the teacher’s current homework, how far along each unit is and when it is due. The weekly email now also shows Math Facts progress, stories read and one “try at home” idea.",
      },
      {
        kind: "teachers",
        title: "Schedule assignments ahead",
        body: "Give a unit a start date, up to a year ahead. Until that day it stays out of sight for students and parents, so you can plan a week at a time.",
      },
      {
        kind: "new",
        title: "More regions get a Pre-K year",
        body: "Pre-K (the year before Kindergarten) is now in many more provinces, territories and states, with picture-only questions and read-aloud.",
      },
    ],
  },
  {
    day: "2026-10-30",
    headline: "Bug fixes, and Pre-K in more places",
    items: [
      {
        kind: "fixed",
        title: "Practice no longer breaks behind a school web filter",
        body: "On some school networks, a filter replaced part of the app with a web page, which stopped it loading. The app now ignores those replacements, so it keeps working at home afterwards.",
      },
      {
        kind: "fixed",
        title: "Rare saving error on devices",
        body: "A few devices could lose their connection to the place where practice is saved on the device until the page was reloaded. The app now reconnects by itself.",
      },
      {
        kind: "new",
        title: "Pre-K reaches eight more states",
        body: "More families can now pick Pre-K for a four-year-old.",
      },
    ],
  },
  {
    day: "2026-10-29",
    headline: "A weekly “you grew” recap and the first Pre-K year",
    items: [
      {
        kind: "new",
        title: "Weekly “you grew” recap for kids",
        body: "Each week kids can look back at last week: days practised, questions, minutes, lessons that grew a level, new stickers, stories read and trophies earned. It only says what happened, never what didn’t, and shows nothing for a week without practice.",
      },
      {
        kind: "new",
        title: "Pre-K",
        body: "A new year for four-year-olds, with 26 picture-only lessons in math, language, science and social studies. It starts in the first regions and is rolling out to the rest. Pre-K has no report card; levels are practice steps only.",
      },
    ],
  },
  {
    day: "2026-10-28",
    headline: "Five more US places",
    items: [
      {
        kind: "new",
        title: "North Dakota, Vermont, South Dakota, Washington, DC and Wyoming",
        body: "Each follows its own state standards for Kindergarten to Grade 9, with US spelling, parent guides, report-card pages and teacher pages.",
      },
    ],
  },
  {
    day: "2026-10-27",
    headline: "Faster taps, a level for each subject, and more states",
    items: [
      {
        kind: "new",
        title: "Every tap answers right away",
        body: "Buttons now respond at once, with a progress bar while a bigger screen loads and a spinner on “Play free” links. Less waiting on older tablets.",
      },
      {
        kind: "new",
        title: "A level for each subject",
        body: "After the placement test, a parent can let a child practise one subject at a different grade, such as Grade 4 math while staying in Grade 3 for everything else. Progress is kept, and you can switch back any time.",
      },
      {
        kind: "new",
        title: "New Mexico, West Virginia, Hawaiʻi, New Hampshire, Montana, Delaware and Rhode Island",
        body: "Each follows its own state standards for Kindergarten to Grade 9.",
      },
    ],
  },
  {
    day: "2026-10-26",
    headline: "Six more US states",
    items: [
      {
        kind: "new",
        title: "Mississippi, Kansas, Connecticut, Iowa, Nebraska and Idaho",
        body: "Practice, parent guides, report-card pages and teacher pages for Kindergarten to Grade 9, matched to each state’s own standards.",
      },
    ],
  },
  {
    day: "2026-10-25",
    headline: "A better read-aloud voice, festivals and more US states",
    items: [
      {
        kind: "new",
        title: "A natural read-aloud voice that works offline",
        body: "Questions are read in a clearer voice (Amy for English, Siwis for French) that downloads once and then works without internet. A parent can switch voices under Account.",
      },
      {
        kind: "new",
        title: "More US states",
        body: "Virginia, Missouri, North Carolina, Massachusetts, Maryland, South Carolina, Wisconsin, Tennessee, Michigan, Louisiana, Oklahoma, Kentucky, Utah and Nevada now follow their own standards from Kindergarten to Grade 9.",
      },
      {
        kind: "new",
        title: "Seasonal festivals and mystery boxes",
        body: "Four festivals a year, based on the seasons rather than holidays, each with its own page of stickers to find. After about one lesson in three, kids can tap open a mystery box with coins or a surprise sticker. Boxes are earned only by learning and never cost anything.",
      },
    ],
  },
  {
    day: "2026-10-24",
    headline: "Math Facts, a Story Library, and a Monday email for teachers",
    items: [
      {
        kind: "new",
        title: "Math Facts",
        body: "Typed practice for each fact on its own: addition and subtraction to 10 and 20, then times tables and division to 10 × 10. Missed facts come back most often, and “Show me another way” opens a short strategy lesson. Parent reports show how many facts your child knows in each set.",
      },
      {
        kind: "new",
        title: "Story Library",
        body: "Short original read-along stories in five reading levels, with a picture on every page, “Read to me” that lights up each sentence, and a few questions after. Stories help us find the right reading level for your child.",
      },
      {
        kind: "new",
        title: "School-year prompts and a year in review",
        body: "In late summer the Overview asks “Is Maya starting Grade 5?” with one tap to move up. In June you get a printable year in review for each child. Both are about practice, never a report-card mark.",
      },
      {
        kind: "teachers",
        title: "A Monday email for teachers",
        body: "Turn on a short Monday email that tells you how many students practised last week, current homework, units worth reteaching and students to check in with.",
      },
      {
        kind: "fixed",
        title: "Devices stay in step after a data restore",
        body: "If we ever have to restore our database from a backup, families’ devices now catch up on their own.",
      },
      {
        kind: "new",
        title: "Six more US states",
        body: "Pennsylvania, Colorado, Ohio, Georgia, New Jersey and Indiana now follow their own standards from Kindergarten to Grade 9.",
      },
    ],
  },
  {
    day: "2026-10-23",
    headline: "Exit tickets, easier sign-in, and feedback from inside the app",
    items: [
      {
        kind: "new",
        title: "Tell us what you think from inside the app",
        body: "Parents and teachers can now send feedback without leaving the app.",
      },
      {
        kind: "new",
        title: "Signing in is easy to find",
        body: "Every public page has a Sign in button, and the first screen of the kids’ app offers “Already have an account? Sign in”. A device a parent has used before says “Welcome back!” first.",
      },
      {
        kind: "teachers",
        title: "Exit tickets and larger-print login cards",
        body: "Ask 3 to 5 questions back to back at the end of a lesson and see each question’s results, each student’s score and who to check in with. Login cards can be printed in larger type, and a class summary with many units prints sideways.",
      },
      {
        kind: "new",
        title: "Illinois",
        body: "Illinois now follows its own standards from Kindergarten to Grade 9.",
      },
    ],
  },
  {
    day: "2026-10-18",
    headline: "Sign-in links, a class-wide goal, and number-line questions",
    items: [
      {
        kind: "new",
        title: "“Email me a sign-in link”",
        body: "Parents and teachers can sign in with a link sent to their email, with no password to remember.",
      },
      {
        kind: "teachers",
        title: "A class-wide weekly goal",
        body: "Set a question target for the whole class. Students see one shared progress bar, with counts only and no names or rankings.",
      },
      {
        kind: "new",
        title: "Tap-the-parts and number-line questions",
        body: "Grades 2, 5, 6 and 7 math now include questions where kids tap equal parts of a shape or place a marker on a number line.",
      },
      {
        kind: "fixed",
        title: "Sign-in link and billing messages",
        body: "Sign-in links now say clearly when an account is blocked and show your account once you are in. The Manage panel explains what to do when billing can’t be opened.",
      },
      {
        kind: "fixed",
        title: "The moose’s “Sorry!” bubble",
        body: "The bubble was cut off at the top of the screen. It now fits.",
      },
    ],
  },
  {
    day: "2026-10-17",
    headline: "Reading-level matching, Continue with Google, and Florida",
    items: [
      {
        kind: "new",
        title: "Reading passages that fit your child",
        body: "In Language Arts, practice now picks passages that read closest to your child’s level, worked out from their answers. The parent Reports page shows the estimate in one quiet line.",
      },
      {
        kind: "new",
        title: "Continue with Google",
        body: "Parents and teachers can sign in with their Google account. Class students never use it.",
      },
      {
        kind: "new",
        title: "A focus unit, rewards, and an “Ask a grown-up” button",
        body: "Pick one unit for your child to work on and name a real-world reward to earn with coins. When a child is stuck, they can ask a grown-up for help, and the Overview shows what they asked about. There is also a dyslexia-friendly font and page tint in Settings.",
      },
      {
        kind: "teachers",
        title: "Live questions get a desk per student, and you can try a unit as a student",
        body: "Live class questions now give each student a desk, the class timer stays on top during a question, and “Try it” lets you play an assigned unit the way a student sees it, with nothing saved.",
      },
      {
        kind: "fixed",
        title: "Dropdowns on touch screens",
        body: "Scrolling a dropdown list on a tablet or phone no longer picks an item by accident.",
      },
      {
        kind: "new",
        title: "Florida",
        body: "Florida now follows its own standards from Kindergarten to Grade 9.",
      },
    ],
  },
  {
    day: "2026-10-16",
    headline: "A big day for teachers",
    items: [
      {
        kind: "teachers",
        title: "Live class questions",
        body: "Ask a multiple-choice question from any unit and it appears on students’ screens. Preview the next question or swap it, show a class timer on every screen, see a recap of the day’s questions, and use a projector view and read-aloud.",
      },
      {
        kind: "teachers",
        title: "One code per student",
        body: "Each student you add gets a single ten-character login code. Scan the QR code on a printed login card to sign in.",
      },
      {
        kind: "teachers",
        title: "Homework, assignments and more",
        body: "Give homework a question goal, assign a unit to chosen students, assign several units at once with due-date shortcuts, teach a class split across two grades, and see which questions students missed most.",
      },
      {
        kind: "teachers",
        title: "Easier class management",
        body: "Sort and filter the progress table, download it as a CSV, rename a class, start the next school year in two taps, take bulk actions on students, hide classes you don’t need, and follow a getting-started checklist. Classes are now split into tabs.",
      },
      {
        kind: "new",
        title: "The teacher sign-up page opens faster",
        body: "The create-account form shows at once, without waiting for the rest of the page.",
      },
    ],
  },
  {
    day: "2026-10-15",
    headline: "Arkansas, and shared links that look better",
    items: [
      {
        kind: "new",
        title: "Arkansas",
        body: "Arkansas now follows its own standards from Kindergarten to Grade 9. Alaska’s content gaps were also closed.",
      },
      {
        kind: "new",
        title: "Nicer shared links",
        body: "Links to units, guides and grades now show a sharper preview with a sample question, such as “Can your Grade 4 solve this?”. Parents can also share a good week.",
      },
      {
        kind: "new",
        title: "The Gradelings name in emails",
        body: "Our emails now show the name in its own lettering instead of plain text.",
      },
    ],
  },
  {
    day: "2026-10-14",
    headline: "Seven more US states, 14-day refunds, and the US version of the app",
    items: [
      {
        kind: "new",
        title: "Alabama, Arizona, Alaska, Minnesota, Texas, New York and Maine",
        body: "Each follows its own state standards from Kindergarten to Grade 9. California gained units for every standard a child can practise, including Grade 9 chemistry and physics.",
      },
      {
        kind: "new",
        title: "US English for US families",
        body: "The kids’ app, the parent area and progress emails now use US spelling and wording for US children, and chemical safety lessons use the US labels.",
      },
      {
        kind: "new",
        title: "14-day refunds, a status page and a trust centre",
        body: "Any payment is refunded in full if you ask within 14 days. Prices say “plus tax”. We added a live status page and a trust centre explaining our security and privacy controls in plain words.",
      },
      {
        kind: "new",
        title: "Lessons for every subject",
        body: "Every unit in every subject now has a short “How it works” lesson, not just math. Grade guides also explain each report-card level.",
      },
      {
        kind: "new",
        title: "Buddies read their speech bubbles aloud",
        body: "Each speech bubble has a 🔊 button.",
      },
      {
        kind: "fixed",
        title: "Read-aloud in sorting questions",
        body: "The first item to sort is now read aloud right after the question.",
      },
    ],
  },
  {
    day: "2026-10-13",
    headline: "Washington, Oregon and California launch, and the iPhone and iPad app",
    items: [
      {
        kind: "new",
        title: "Washington, Oregon and California",
        body: "Our first US states are open, with US dollar prices, US spelling and the parental consent notice US families need.",
      },
      {
        kind: "new",
        title: "The iPhone and iPad app",
        body: "Gradelings now has an app for iPhone and iPad. It works offline once loaded.",
      },
      {
        kind: "new",
        title: "Printable sheets and an About page",
        body: "Each grade guide has a gallery of printable practice sheets. We also added an About page and a contact form.",
      },
      {
        kind: "new",
        title: "Sales and clearer pricing",
        body: "Pricing now leads with the cost per child. Seasonal sales show a banner with a code and a countdown.",
      },
      {
        kind: "fixed",
        title: "Sale banner stays in view",
        body: "Opening a page from the menu no longer scrolls the sale banner away.",
      },
    ],
  },
  {
    day: "2026-10-12",
    headline: "A calmer parent area, six new games and fifteen new buddies",
    items: [
      {
        kind: "new",
        title: "A simpler parent area",
        body: "Six tabs and about eight settings per child on first view. Two timer settings became one “Timers in lessons” choice, and the PIN can be typed on a keyboard.",
      },
      {
        kind: "new",
        title: "Six new games, fifteen buddies and fourteen celebrations",
        body: "New arcade games unlock as kids level up, with more rounds for Grades 6 to 9. The shop has 15 new buddies and 14 new celebrations, and My Room has more to buy.",
      },
      {
        kind: "new",
        title: "A calmer home screen for Kindergarten and Grade 1",
        body: "Fewer cards and three big picture tiles: Lessons, Games and Treasures.",
      },
      {
        kind: "new",
        title: "Keyboard access and high contrast",
        body: "Every page has a skip link, every screen works with the keyboard, and the app follows Windows high-contrast mode.",
      },
      {
        kind: "new",
        title: "Invite friends and redeem codes",
        body: "Parents can invite friends and earn a reward. A code under Subscription gives free access or a discount.",
      },
      {
        kind: "new",
        title: "Newfoundland and Labrador, and more of Nunavut",
        body: "Newfoundland and Labrador is now available. Nunavut Kindergarten to Grade 3 units now match its new curriculum.",
      },
      {
        kind: "fixed",
        title: "Safer, and kinder to batteries",
        body: "Fixes from a full security review, and idle devices no longer sync every few seconds. Letter sounds read aloud more naturally, and the Number Munchers goal is read aloud each round.",
      },
    ],
  },
  {
    day: "2026-10-11",
    headline: "Nova Scotia, New Brunswick, Yukon and the Northwest Territories",
    items: [
      {
        kind: "new",
        title: "Four more regions",
        body: "Nova Scotia, New Brunswick, Yukon and the Northwest Territories are now available, along with Nunavut and Saskatchewan French (Core and Immersion). Manitoba gained units for outcomes that were still missing.",
      },
      {
        kind: "new",
        title: "Three children per family plan",
        body: "The family plan covers up to three children, and subscribing is easier to find before the trial ends.",
      },
      {
        kind: "fixed",
        title: "Read-aloud voices on Android Chrome",
        body: "Device voices now work properly on Android Chrome.",
      },
    ],
  },
  {
    day: "2026-10-10",
    headline: "Alberta, Saskatchewan and Manitoba, sticker books, My Room and an Android app",
    items: [
      {
        kind: "new",
        title: "Alberta, Saskatchewan and Manitoba",
        body: "All three are available from Kindergarten to Grade 9, with French where each province teaches it.",
      },
      {
        kind: "new",
        title: "Sticker Book and My Room",
        body: "Kids earn a sticker for every lesson they grow in, and spend coins on walls, floors, plants and toys in My Room. Their buddy now grows with their level.",
      },
      {
        kind: "new",
        title: "Easy, regular or stretch goals",
        body: "Kids can pick a lighter or stretch daily goal. The home screen shows the lesson closest to its next level, and units your child knew well but left for two weeks offer a quick refresher.",
      },
      {
        kind: "new",
        title: "More for parents",
        body: "A weekly practice goal with kind notes you can send, a month summary in the weekly email, an “Is it working?” panel in Reports, trial recap emails, and an invite for a partner or grandparent to see reports.",
      },
      {
        kind: "new",
        title: "Student accounts and teacher tools",
        body: "Teachers can add students who sign in with a code, and every math unit has a “How it works” lesson. A printable conversation sheet helps with parent-teacher meetings. Teacher pages on the site and an Android app for phones and tablets also arrived.",
      },
      {
        kind: "new",
        title: "Now called Gradelings",
        body: "The app has a new name and a new look.",
      },
      {
        kind: "fixed",
        title: "Taps that did nothing",
        body: "“Try this lesson” and other home cards now respond when tapped, and the iPad no longer bounces when you scroll.",
      },
    ],
  },
  {
    day: "2026-10-09",
    headline: "The first day: accounts, French, Ontario and classrooms",
    items: [
      {
        kind: "new",
        title: "Accounts and the parent area",
        body: "Parents can create an account, confirm their email, sign in on several devices and have progress sync between them.",
      },
      {
        kind: "new",
        title: "Ontario, plus French Immersion and Core French",
        body: "Ontario follows its own curriculum from Kindergarten to Grade 9, with a province switch for each child and parent guides. French Immersion and Core French were added for British Columbia.",
      },
      {
        kind: "new",
        title: "Grades 8 and 9, a placement test and parent guides",
        body: "British Columbia now goes to Grade 9. An adaptive placement test finds the right starting grade in math and language, and there are parent guides, practice sheets and comparison pages.",
      },
      {
        kind: "teachers",
        title: "Classroom mode",
        body: "Teachers can create classes, share join codes and assign units. Assigned units show on children’s home screens.",
      },
      {
        kind: "new",
        title: "More rewards and a few surprises",
        body: "Longer-term trophies, light vibration on taps, and some hidden easter eggs for kids to find.",
      },
      {
        kind: "fixed",
        title: "Spelling and security",
        body: "Grade 7 science now uses Canadian spelling (“sulphur”), and we hardened sign-in, sessions and payments.",
      },
    ],
  },
  {
    day: "2026-10-08",
    headline: "The very first version",
    items: [
      {
        kind: "new",
        title: "Practice for Kindergarten to Grade 7 in British Columbia",
        body: "The app began as a Grade 2 practice site and grew the same day to Kindergarten through Grade 7, following the BC curriculum. Kids earn XP, coins, trophies and daily quests, and every wrong answer gets a hint and another try.",
      },
      {
        kind: "new",
        title: "Works offline, with a parent area",
        body: "Practice keeps working without internet and syncs across devices later. Parents get reports on each child’s progress, written as practice and never as a report-card mark.",
      },
      {
        kind: "new",
        title: "Read-aloud and calm options",
        body: "Questions can be read aloud in the most natural voice on the device, and parents can choose a different voice. Per-child calm and focus options reduce motion, noise and time pressure.",
      },
      {
        kind: "new",
        title: "Privacy policy and terms",
        body: "Plain-language privacy and terms pages went up from the start.",
      },
    ],
  },
];

/** "Sunday, November 1, 2026" */
export function dayLabel(day: string): string {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export const newsDay = (day: string): NewsDay | undefined => WHATS_NEW.find((d) => d.day === day);
