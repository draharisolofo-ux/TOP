import {
  aboutSection,
  createElement,
  createHero,
  menuTitle,
} from "./shared.js";
import "./style.css";

const buttons = document.querySelectorAll(".navigation");

buttons.forEach((btn) =>
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    buttons.forEach((b) => {
      if (b != e.currentTarget) b.classList.remove("active");
    });
    e.currentTarget.classList.toggle("active");
    const id = e.currentTarget.dataset.id;
    const elem = document.getElementById(id);
    if (elem)
      elem.scrollIntoView({
        behavior: "smooth",
      });
  }),
);

const container = document.getElementById("content");
const main = createElement("main", null);
const hero = createHero();
const about = aboutSection();
const menu = menuTitle();

main.append(hero, about, menu);
container.appendChild(main);
