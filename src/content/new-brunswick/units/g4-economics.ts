import type { Visual } from "../../types";
import { bankUnit } from "../own";

const populations: Visual = {
  type: "table",
  title: "Example populations in three Canadian communities",
  headers: ["Community", "People"],
  rows: [["Harbour Town", 1200], ["Pine Lake", 450], ["River City", 3200]],
};

const jobs: Visual = {
  type: "table",
  title: "Example jobs at three Canadian workplaces",
  headers: ["Workplace", "Jobs"],
  rows: [["Farm", 12], ["Health centre", 30], ["Fish plant", 22]],
};

const routes: Visual = {
  type: "map",
  title: "Simplified transport map",
  rows: [
    [{ emoji: "🏝️", label: "Island" }, { emoji: "⛴️", label: "Ferry" }, { emoji: "🏠", label: "Mainland" }],
    [{ emoji: "🚜", label: "Farm" }, { emoji: "🛣️", label: "Road" }, { emoji: "🚉", label: "Rail station" }],
    [null, null, { emoji: "🛤️", label: "Railway" }],
    [null, null, { emoji: "🏙️", label: "City" }],
  ],
};

export const whereCanadiansLiveAndWork = bankUnit({
  id: "nb-where-canadians-live-and-work-4",
  title: "Where Canadians Live and Work",
  emoji: "🚆",
  blurb: "Use maps and tables to see how Canadian communities are connected.",
  parentNote: "Compare population patterns, jobs and the networks that move people, goods and messages across Canada.",
  standards: ["Economics: Systems", "population patterns, communication and transportation networks, and employment across Canada"],
  items: [
    ["In a map key, one dot stands for 100 people. How many people do 6 dots show?", "600", ["60", "100", "1000"], "Each of the six dots adds another 100 people."],
    ["Which community has the most people?", "River City", ["Harbour Town", "Pine Lake", "All have the same population."], "Look for the largest number in the People column.", undefined, populations],
    ["How many more people live in Harbour Town than Pine Lake?", "750", ["450", "1200", "1650"], "Subtract Pine Lake's population from Harbour Town's.", true, populations],
    ["Which workplace has the fewest jobs in the table?", "Farm", ["Health centre", "Fish plant", "All have the same number."], "Compare 12, 30 and 22 jobs.", undefined, jobs],
    ["How many jobs are at the farm and the fish plant combined?", "34", ["10", "42", "52"], "Add the two workplaces' job counts.", true, jobs],
    ["Which link on the map crosses from the island to the mainland?", "Ferry", ["Road", "Railway"], "Look for Island and Mainland on the same row.", undefined, routes],
    ["Which two links take goods from the farm to the city through the rail station?", "Road, then railway", ["Ferry, then railway", "Railway, then ferry", "Road, then ferry"], "Follow the farm row to the station, then look down its column to the city.", true, routes],
    ["What might help explain why towns grew near a navigable river?", "Boats could carry people and goods.", ["Rivers made the towns farther apart.", "All jobs required crossing a river.", "Goods could move only by plane."], "Navigable means boats can travel on the water."],
    ["Which worker helps move goods through a seaport?", "A crane operator who unloads ships", ["A cook in a school kitchen", "A librarian who checks out books", "A dentist who treats local patients"], "Cranes move cargo between boats and the shore."],
    ["Which route can carry grain in a line of freight cars?", "A railway", ["A bicycle path", "A ferry foot ramp", "A pipeline"], "Freight cars travel on rails."],
    ["A fisher sells fresh fish in a city. What helps the fish stay cold on the road?", "A refrigerated truck", ["A passenger bicycle", "A heated railcar", "A mail-sorting machine"], "Refrigeration keeps goods cool during transport."],
    ["What does a communications network carry between communities?", "Messages and information", ["Only people", "Only food", "Only building materials"], "Phones, radio and internet links move information."],
    ["Which network lets a clinic send an appointment reminder by text?", "A mobile phone network", ["A paved highway", "A freight railway", "A ferry route"], "Texts travel through communications networks."],
    ["What would a population map help a town find?", "Where groups of people live", ["How fast each train travels", "What each person earns", "Which road was built first"], "A population map shows where people are counted."],
    ["Two equal-sized map areas have 1000 and 100 people. Which is more densely populated?", "The area with 1000 people", ["The area with 100 people", "Both are equally dense.", "Density cannot use population."], "The areas are the same size, so compare their populations.", true],
    ["Most homes on a map are near two highway exits. Where are homes clustered?", "Near the two highway exits", ["Evenly across the whole map", "Only beyond the farthest exit", "Along every road equally"], "A cluster is a group close together."],
    ["Which route can bring urgent supplies to a community with no road or port?", "A cargo plane to its airstrip", ["A truck using the missing road", "A ship docking at the missing port", "A train with no track"], "An airstrip lets some communities receive supplies by air."],
    ["Which job is directly connected to growing crops?", "A worker who operates a seed planter", ["A worker who repairs harbour cranes", "A worker who loads passenger planes", "A worker who runs a city library"], "A seed planter puts seeds in the ground."],
    ["A bridge closes for repairs. What might help a delivery driver plan a new route?", "A map of open roads and crossings", ["A list of local radio stations", "A tally of jobs in the city", "A drawing of the town flag"], "Look for another route the driver can use."],
    ["Why might a factory choose a site beside a highway and a railway?", "It can use either link to ship goods.", ["The links show how many workers are hired.", "The roads make all shipping free.", "Products can only be sold close by."], "Factories need ways to bring in materials and send out products.", true],
    ["Which feature might make it easier for workers to reach a city health centre?", "A bus route with a stop near the entrance", ["A cargo ship route across the ocean", "A grain lift at a farm", "A water pipe under the sidewalk"], "The bus connects workers' neighbourhoods to the health centre."],
    ["One town has an internet link and a highway. Which link sends a job ad online?", "The internet link", ["The highway", "Both links carry online messages.", "An online ad needs a freight train."], "The internet moves information, while a highway lets vehicles travel."],
    ["What would help compare employment in farming and health care across two towns?", "A table of jobs by type and by town", ["A road map with distances only", "A chart showing rainfall by month", "A list of provinces in alphabetical order"], "Compare counts for the same job types in each town.", true],
    ["A small town and a large city each add 100 jobs. What do these counts alone show?", "Both places added the same number of jobs.", ["Both have the same total jobs.", "Both have the same population.", "The city grew faster as a percentage."], "The counts tell us the increase. A percentage also needs a starting number.", true],
  ],
});
