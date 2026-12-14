export const createElement = (elem, content, attr_value) => {
  const element = document.createElement(elem);
  element.textContent = content ?? "";
  if (attr_value) {
    for (let [key, value] of Object.entries(attr_value)) {
      console.log({ key, value });
      element.setAttribute(key, value);
    }
  }
  return element;
};

export { createHero } from "./hero-title.js";
export { aboutSection } from "./about.js";
export { menuTitle } from "./menu.js";
