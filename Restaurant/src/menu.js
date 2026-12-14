import { createElement } from "./shared.js";

export const menuTitle = () => {
  const titles = [
    ["Roasted pumpkin soup", "Crème fraîche, toasted pumpkin seeds.", "$9"],
    ["Catch of the day", "Roasted vegetables, lemon butter sauce.", "$24"],
    ["Warm apple tart", "Vanilla ice cream, salted caramel.", "$8"],
  ];
  const section = createElement("section", null, {
    "aria-labelledby": "menu-title",
  });
  const h2 = createElement("h2", "Today's specials", { id: "menu-title" });
  section.appendChild(h2);
  for (let contents of titles) {
    section.append(createArticle(contents));
  }
  const a = createElement("a", "See the full menu", { href: "#" });
  section.appendChild(a);
  return section;
};

function createArticle(contents) {
  const [h3, c1, c2] = contents;
  const article = createElement("article", null);
  const h_3 = createElement("h3", h3);
  const p_1 = createElement("p", c1);
  const p_2 = createElement("p", c2);
  article.append(h_3, p_1, p_2);
  return article;
}
