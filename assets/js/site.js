"use strict";

document.documentElement.classList.add("js-enabled");

const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");

if (menu && nav) {
  menu.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(isOpen));
    menu.querySelector("span").textContent = isOpen ? "−" : "+";
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.querySelector("span").textContent = "+";
      menu.focus();
    }
  });
}

const printCV = document.querySelector("#print-cv");

if (printCV) {
  printCV.addEventListener("click", () => {
    window.print();
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const papers = document.querySelectorAll(".pub");

if (filterButtons.length && papers.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });

      const selectedFilter = button.dataset.filter;

      papers.forEach((paper) => {
        const text = paper.textContent.toLowerCase();

        const isCulturalHeritage =
          /diaolou|cultural heritage|migrant worker|heritage/.test(text);

        const isEmbodiedAI =
          /embodied|robot|human-robot|eye tracking|vr|llm|ai-enhanced/.test(
            text
          );

        const shouldShow =
          selectedFilter === "all" ||
          (selectedFilter === "heritage" && isCulturalHeritage) ||
          (selectedFilter === "embodied-ai" && isEmbodiedAI);

        paper.hidden = !shouldShow;
      });
    });
  });
}
