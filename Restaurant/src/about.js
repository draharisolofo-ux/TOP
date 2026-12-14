import { createElement } from "./shared.js";

export const aboutSection = () => {
  const id = "about-title";
  const section = createElement("section", null, { "aria-labelledby": id });
  const h2 = createElement("h2", "Our story", { id: id });
  const p = createElement(
    "p",
    "Since 2012, our team has been serving simple, generous food made with ingredients sourced from local producers.",
  );
  section.append(h2, p);
  return section;
};
