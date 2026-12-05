import type { Unit } from "../../types";
import { bankUnit } from "../own";

// Indiana Grade 8 social studies: the land behind the growth of the United States to 1877, its mountain ranges and river
// systems (8.G.2), its farming regions and how land was used (8.G.3), and maps of growth, development and migration
// (8.G.4). Reading maps and graphs of the country's resources (8.G.1, 8.G.7) is the adopted maps-graphs-8 unit.

export const SOCIAL_8: Unit[] = [
  bankUnit({
    id: "in-g8-land-and-growth",
    title: "Rivers, Mountains and a Growing Nation",
    emoji: "🏞️",
    blurb: "The land, the farms and the maps of a growing country",
    parentNote:
      "Practices the major mountain ranges and river systems of the United States and why they mattered (the Appalachians, the Rockies, the Ohio and Mississippi Rivers, the Erie Canal), how land was farmed in the South, the Midwest, New England and the Great Plains, and what maps show about growth, roads, railroads and migration up to 1877.",
    standards: ["8.G.2; 8.G.3; 8.G.4", "the major mountain ranges and river systems and their importance, agricultural regions and how land was used, and maps of growth, economic development and migration"],
    items: [
      ["The old mountain range that runs down the eastern United States is the…", "Appalachian Mountains", ["Rocky Mountains", "Andes Mountains", "Alps"], "It stretches from New England down to the Deep South."],
      ["In colonial times, the Appalachian Mountains slowed settlers moving…", "west from the Atlantic coast", ["north into the Arctic", "east toward Europe", "south into Mexico"], "The Proclamation of 1763 also told colonists not to settle beyond them."],
      ["Daniel Boone helped open the Wilderness Road through the Cumberland Gap, a pass in the…", "Appalachian Mountains", ["Rocky Mountains", "Black Hills", "Great Plains"], "A gap is a low place to cross the mountains."],
      ["A mountain pass is…", "a low place where people can cross mountains", ["the highest peak in a range", "a river that runs through a valley", "a toll paid at a bridge"], "Passes made travel over mountains possible."],
      ["The great mountain range of the western United States that settlers had to cross to reach the Pacific is the…", "Rocky Mountains", ["Appalachian Mountains", "Ural Mountains", "Smoky Mountains"], "Lewis and Clark crossed it in 1805."],
      ["The largest river system in the United States is the…", "Mississippi River system", ["Wabash River system", "Hudson River system", "Rio Grande system"], "The Missouri and Ohio Rivers flow into the Mississippi."],
      ["Farmers in Indiana and Kentucky in the early 1800s floated their crops down the Ohio and Mississippi Rivers to the port of…", "New Orleans", ["Boston", "Detroit", "Philadelphia"], "From New Orleans, goods went by ship to the East and to Europe."],
      ["The Ohio River forms Indiana's southern border with…", "Kentucky", ["Ohio", "Michigan", "Illinois"], "Evansville and Madison are on the Ohio River."],
      ["Lewis and Clark traveled up the… River on their way west.", "Missouri", ["Wabash", "Hudson", "Ohio"], "They started near St. Louis in 1804."],
      ["The Erie Canal, opened in 1825, linked the Great Lakes to…", "the Hudson River and New York City", ["the Pacific Ocean", "the Gulf of Mexico", "the Rocky Mountains"], "It cut the cost of shipping goods from the West to the East."],
      ["Why did many early towns grow up beside rivers?", "rivers carried people and goods before railroads", ["rivers kept people from trading", "settling elsewhere was against the law", "only river towns got sunlight"], "Boats were the cheapest way to move heavy goods."],
      ["The Rio Grande forms part of the border between the United States and…", "Mexico", ["Cuba", "Guatemala", "Spain"], "It became the border after the Mexican War."],
      ["Before the Civil War, large plantations in the South mostly grew…", "cotton, tobacco and rice", ["wheat and oats only", "apples and potatoes", "coffee and cocoa"], "These cash crops depended on the labor of enslaved people."],
      ["Cotton became the South's main crop after Eli Whitney invented the…", "cotton gin", ["steel plow", "reaper", "telegraph"], "It cleaned seeds from cotton much faster, in 1793."],
      ["In the 1800s, family farms in the Midwest, including Indiana, mostly grew…", "corn and wheat, and raised hogs", ["cotton and rice", "sugarcane", "coffee"], "Rich soil and rain made the region good for grain."],
      ["John Deere's steel plow of 1837 helped farmers…", "cut through the thick sod of the prairies", ["pick cotton by machine", "dig canals", "ship crops by sea"], "Iron plows got stuck in the sticky prairie soil."],
      ["Cyrus McCormick's mechanical reaper helped farmers…", "harvest grain much faster", ["plant cotton", "build railroads", "clear mountain passes"], "One machine could do the work of many people with scythes."],
      ["New England's rocky soil and short growing season led many people there to turn to…", "fishing, shipbuilding, trade and factories", ["large cotton plantations", "rice farming", "cattle drives"], "Its fast rivers also powered early textile mills."],
      ["After the Civil War, the Great Plains became known for…", "growing wheat and raising cattle", ["rice paddies", "cotton plantations", "fishing fleets"], "Cattle were driven to railroad towns and shipped east."],
      ["The Homestead Act of 1862 offered settlers…", "160 acres of public land if they farmed it for five years", ["free train tickets to the East", "a job in a factory", "a seat in Congress"], "It drew many families to the Great Plains."],
      ["The Land Ordinance of 1785 surveyed land in the Northwest Territory, including Indiana, into…", "square townships of 36 sections", ["round villages", "plantations of 1,000 acres", "states with no borders"], "That is why many Indiana roads run in a grid."],
      ["Compare maps of the United States in 1800 and 1804. The country is about twice as large because of the…", "Louisiana Purchase", ["Gadsden Purchase", "Erie Canal", "Missouri Compromise"], "The United States bought it from France in 1803."],
      ["The National Road, built westward in the early 1800s, crossed Indiana through…", "Richmond, Indianapolis and Terre Haute", ["Gary, Hammond and South Bend", "Evansville only", "Fort Wayne and Lake Michigan"], "Today much of US 40 follows it."],
      ["In the 1840s and 1850s, many immigrants came to the United States from…", "Ireland and Germany", ["Japan and Korea", "Brazil and Peru", "Australia and New Zealand"], "Many Irish families left during a famine."],
      ["Maps of the population of the United States from 1790 to 1870 show that the center of population moved…", "west", ["east", "south into Mexico", "nowhere"], "Each census found more people living farther west."],
      ["Why did western farmers want the United States to control New Orleans?", "it let them ship crops down the Mississippi to the sea", ["it was the capital of the country", "it was the only place to buy land", "it was in the Rocky Mountains"], "Whoever held New Orleans controlled the river trade.", true],
      ["Why did more Americans settle the Midwest than the Great Plains before 1860?", "the Midwest had more rain, rivers and timber for farming", ["the Great Plains was under the ocean", "the Midwest had no winters", "the Great Plains was already full of cities"], "The dry, treeless plains were harder to farm at first.", true],
      ["How did canals and railroads change where Midwest farmers sold their crops?", "farmers could ship crops east instead of only down the rivers", ["farmers stopped selling crops", "crops could only go to New Orleans", "farmers had to carry crops by hand"], "Grain moved by canal and rail to eastern cities.", true],
      ["Railroad maps of 1850 and 1860 show the most track being built in…", "the North and the Midwest", ["the far West", "the Southwest deserts", "the islands of the Gulf"], "This helped the North in the Civil War.", true],
      ["A map shows railroads reaching the Great Plains by 1870. What does it help explain?", "faster settlement and shipping cattle to eastern markets", ["why rivers dried up", "why farming ended", "why fewer people moved west"], "Railroads linked the plains to eastern cities.", true],
      ["Why did slavery spread west across the South in the early 1800s?", "planters moved to new land to grow more cotton", ["cotton could only grow in mountains", "the North asked them to move", "rivers in the East had dried up"], "Cotton wore out the soil, and demand kept growing.", true],
      ["The gold discovered in 1848 drew thousands of people…", "west to the Pacific coast", ["east to the Atlantic coast", "north to the Great Lakes", "south to the Gulf of Mexico"], "This was the California Gold Rush.", true],
    ],
  }),
];
