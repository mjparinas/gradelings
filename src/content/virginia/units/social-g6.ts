import type { Unit } from "../../types";
import { bankUnit } from "../own";

export const SOCIAL_6: Unit[] = [
  bankUnit({
    id: "va-g6-changing-america",
    title: "A Changing America",
    emoji: "📡",
    blurb: "New technology, culture and business reshape life in the United States.",
    parentNote:
      "How advances in science and technology, changes in American culture (music, art, media and communication), and changes in banking, business and industry have shaped life in the United States since the mid-1900s.",
    standards: ["USII.9", "advances in science and technology, changes in American culture, and advancements in banking, business and industry"],
    items: [
      ["Which technology let families across the country watch the same news and shows at home by the 1950s?", "television", ["the telegraph only", "the steam engine"], "TV sets spread quickly after World War II."],
      ["The first artificial satellite, Sputnik (1957), started…", "the space race", ["the Civil War", "the Great Depression"], "The United States and the Soviet Union raced to lead in space."],
      ["In 1969, the United States was first to…", "land people on the moon", ["build a railroad", "invent radio"], "Apollo 11."],
      ["Personal computers and the Internet mainly changed work and school by…", "making information and communication faster", ["ending all factories", "stopping travel"], "Email, search and online tools."],
      ["Cell phones and smartphones mainly changed daily life by…", "letting people talk, text and get information almost anywhere", ["replacing all books overnight", "ending electricity use"], "Communication became portable."],
      ["GPS helps people and businesses by…", "finding locations and planning routes", ["making food taste better", "printing money"], "Satellites track position."],
      ["Medical advances such as new vaccines and imaging machines…", "helped people live longer, healthier lives", ["ended all disease at once", "replaced doctors"], "Science improved care."],
      ["Rock and roll in the 1950s and later styles such as hip-hop show how…", "music tastes and youth culture change over time", ["music never changes", "only classical music exists"], "New styles spread on radio, records and later streaming."],
      ["Television, movies and later streaming services shaped culture by…", "sharing stories, ads and ideas with huge audiences", ["banning all art", "ending newspapers only"], "Mass media reaches millions."],
      ["Social media changed communication by…", "letting people share news and opinions instantly with many others", ["stopping all private talk", "replacing spoken language"], "Posts and messages travel fast."],
      // Pop art context: https://www.moma.org/collection/terms/pop-art/consumer-goods-mass-media-and-popular-culture
      ["What did American Pop artists often use as subjects in the 1960s?", "consumer goods and images from ads or comics", ["only scenes from classical mythology", "only landscapes copied from nature"], "Pop artists drew from the images people saw every day."],
      ["After World War II, many Americans moved to…", "suburbs outside big cities", ["only Antarctica", "underground bunkers"], "New highways and housing helped."],
      ["Shopping malls and later online stores changed the economy by…", "changing where and how people buy goods", ["ending all trade", "banning credit"], "Retail adapted."],
      ["Credit cards made it easier to…", "buy now and pay later", ["print money at home", "avoid all bills"], "Borrowing grew with consumer banking."],
      ["Franchises such as national restaurant chains show…", "business models that spread the same brand to many places", ["only one shop in the world", "government-run farms only"], "A proven plan is copied."],
      ["Service jobs in health care, education and tech grew as…", "manufacturing's share of jobs changed and new industries rose", ["farming disappeared overnight", "trade ended"], "The mix of jobs shifts."],
      ["Globalization means…", "economies, people and ideas are more connected across countries", ["each country makes everything alone", "trade is illegal"], "Goods and information cross borders."],
      ["Outsourcing some factory work overseas often…", "lowered costs for companies but cost some local manufacturing jobs", ["created only farming jobs", "ended all imports"], "There are trade-offs."],
      ["Container shipping and air freight helped industry by…", "moving goods around the world more cheaply and quickly", ["stopping ocean travel", "ending trucks"], "Trade sped up."],
      ["Silicon Valley and other tech hubs grew because…", "companies clustered where skilled workers and investment were", ["oil was discovered there only", "farming bans forced it"], "Place and talent matter."],
      ["An ATM and online banking changed banking by…", "letting people move money without visiting a teller every time", ["ending all banks", "removing passwords"], "Self-service banking.", true],
      ["Why did color TV and later high-definition screens matter culturally?", "shared images shaped fashion, news and entertainment tastes", ["they ended reading forever", "they banned music"], "Seeing the same shows links people.", true],
      ["A patent protects…", "an inventor's right to an invention for a time", ["a sports team only", "a city's name forever"], "It rewards new ideas.", true],
      ["Why might a company invest in research and development?", "to invent products that can win customers", ["to avoid all change", "to stop hiring"], "Innovation can bring profit.", true],
      ["Streaming music replaced many CD sales. This shows…", "new technology can disrupt older industries", ["people stopped listening to music", "radios never existed"], "Businesses adapt or shrink.", true],
      ["Remote work tools spread widely in the 2020s. One effect was…", "more jobs could be done from home when needed", ["all offices closed forever worldwide", "the Internet shut down"], "Technology changed where work happens.", true],
      ["A 1960s painting copies the look of a comic strip. What does this illustrate?", "mass media influenced American art", ["artists stopped using images", "American art shifted entirely to portraits"], "Pop art brought styles and images from mass media into galleries.", true],
      ["A factory adds computer-guided machines. Which change could follow?", "output rises and more workers need training in equipment maintenance", ["each item takes longer because all work must now be done by hand", "workers switch from maintaining equipment to printing currency"], "Automation can change both how much a factory makes and the skills it needs.", true],
    ],
  }),
];
