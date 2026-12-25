import technologies from "./technologies";
const technologiesMap = new Map(
  technologies.map((technology) => [technology.slug, technology]),
);

export default technologiesMap;
