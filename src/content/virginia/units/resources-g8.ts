import type { Unit } from "../../types";
import { bankUnit } from "../own";

export const RESOURCES_8: Unit = bankUnit({
  id: "va-g8-resources",
  title: "World Resources",
  emoji: "⛏️",
  blurb: "Natural, human and capital resources shape land use and economies.",
  parentNote:
    "Natural, human and capital resources around the world: where major resources are found, how they shape economic activity and land use, and how people disagree about using them.",
  standards: ["WG.2", "the distribution of natural, human and capital resources, their influence on economic activity and land use, and perspectives on resource use"],
  items: [
    ["A natural resource is…", "something from nature that people use", ["a factory building", "a company logo"], "Oil, timber, water and soil are examples."],
    ["Human resources are…", "people's skills, knowledge and labor", ["only machines", "only rivers"], "Workers and their training."],
    ["Capital resources are…", "tools, machines and buildings used to make goods and services", ["only rain", "only forests"], "Factories and equipment."],
    ["Oil and natural gas are concentrated in places such as…", "the Persian Gulf region and parts of Russia and North America", ["Antarctica's ice only", "every village equally"], "Resources are unevenly distributed."],
    ["Many of the world's tropical rainforests are in…", "the Amazon Basin and parts of Central Africa and Southeast Asia", ["the Sahara Desert", "Greenland only"], "Warm, wet regions."],
    ["Freshwater for farms and cities is scarce in…", "many dry regions such as the Sahara and Arabian Peninsula", ["every rainforest", "the wettest parts of Southeast Asia"], "Climate shapes water supply."],
    ["Iron ore and coal helped heavy industry grow near…", "places with those minerals and good transport", ["only coral reefs", "only deserts with no roads"], "Industry follows resources and shipping."],
    ["Which site connects the inland mine to ships?", "the harbor", ["the hill farm", "the reservoir"], "The map shows the railway running east from the mine to the coast.", undefined, {
      type: "map", title: "Resource routes around a coastal town", rows: [
        [{ emoji: "🌾", label: "Hill farm" }, null, { emoji: "💧", label: "Reservoir" }],
        [{ emoji: "⛏️", label: "Mine" }, { emoji: "🚆", label: "Railway" }, { emoji: "⚓", label: "Harbor" }],
      ],
    }],
    ["Farming is common where land has…", "fertile soil, enough water and a suitable climate", ["only steep ice", "no sunlight ever"], "Land use follows resources."],
    ["Ranching and herding often fit…", "grasslands where crops are harder to grow", ["dense rainforests only", "city downtowns"], "Different land, different uses."],
    ["Mining towns grow near…", "valuable mineral deposits", ["places with no rocks", "only museums"], "People move toward the resource."],
    ["A port city thrives when it has…", "a good harbor and links to inland resources and markets", ["no roads or ships", "only mountains blocking trade"], "Location and capital matter."],
    ["Tourism can be an economic activity based on…", "natural scenery, beaches or cultural sites", ["hiding all landmarks", "banning visitors always"], "People visit valued places."],
    ["When a region has skilled engineers and universities, that is mainly a…", "human resource advantage", ["natural oil well", "capital building only"], "Skills are human resources."],
    ["Building a factory, railroad or irrigation system uses…", "capital resources", ["only opinions", "only clouds"], "Tools and infrastructure."],
    ["Clearing forest for farms changes…", "land use from woodland to agriculture", ["the moon's orbit", "ocean tides only"], "People reshape the land."],
    ["A hydroelectric dam uses a natural resource (a river) plus…", "capital (the dam) and human skills to run it", ["only paintings", "only deserts"], "All three resource types can work together."],
    ["One perspective on cutting forests for timber is that it…", "creates jobs and wood products", ["has no economic effect", "creates oil wells"], "Supporters stress benefits."],
    ["Another perspective on cutting forests is that it…", "can harm wildlife, soil and climate if done carelessly", ["always improves air instantly", "has no environmental effect"], "Critics stress costs."],
    ["People who live near a proposed mine may worry about…", "pollution, noise and damage to land or water", ["too much silence only", "losing the moon"], "Local perspectives matter."],
    ["A company may support a mine because it…", "expects profits, jobs and useful minerals", ["wants to end all trade", "dislikes all resources"], "Economic incentives.", true],
    ["Why do nations trade resources they lack?", "resources are unevenly distributed around the world", ["every country has the same resources", "trade is never useful"], "WG.2 starts with distribution.", true],
    ["Irrigation in a dry region shows resources shaping land use because…", "scarce water is moved so crops can grow", ["rain becomes unnecessary forever", "soil disappears"], "People adapt land to available water.", true],
    ["Which district can grow more grain than it needs but must import fuel?", "River district", ["Coastal district", "Hill district"], "Look for a grain surplus and a fuel shortage in the same row.", true, {
      type: "table", title: "Resources in three example districts",
      headers: ["District", "Grain", "Fuel"], rows: [["River", "Surplus", "Shortage"], ["Coastal", "Shortage", "Surplus"], ["Hill", "Enough", "Surplus"]],
    }],
    ["Recycling programs reflect a perspective that…", "resources should be conserved and reused", ["resources never run low", "waste has no cost"], "Views on use differ.", true],
    ["Which site uses existing paved land and has its own rail stop?", "the former factory", ["the riverside meadow", "the wetland"], "Look for a site with both paved land and a rail stop.", true, {
      type: "table", title: "Proposed warehouse sites", headers: ["Site", "Land", "Rail stop"],
      rows: [["Former factory", "Paved", "Yes"], ["Riverside meadow", "Grass", "Yes"], ["Wetland", "Marsh", "No"]],
    }],
    ["Human capital rises when…", "people gain education and job skills", ["machines replace all learning", "forests grow taller"], "Skills are a resource.", true],
    ["Debates over drilling in a wildlife refuge are really debates about…", "priorities for how natural resources should be used", ["whether maps exist", "renaming oceans"], "Perspectives on resource use.", true],
  ],
});
