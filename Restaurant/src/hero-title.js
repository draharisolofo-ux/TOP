import { createElement } from "./shared.js";

export const createHero = () => {
  const section = createElement("section", null, {
    "aria-labelledby": "hero-title",
  });
  const h1 = createElement("h1", "Margaret's Kitchen", {
    key: "id",
    value: "hero-title",
  });
  const p = createElement(
    "p",
    "Seasonal cooking, local ingredients, a warm welcome.",
  );
  const a = createElement("a", "Book a table", { href: "#reservation" });

  section.append(h1, p, a);
  return section;
};
