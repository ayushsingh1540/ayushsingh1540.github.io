"use strict";

const demo = document.getElementById("folio-demo");
const frameHost = document.getElementById("folio-frame");
let opener;

for (const link of document.querySelectorAll("[data-open-folio]")) {
  link.setAttribute("aria-controls", demo.id);
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    if (!frameHost.firstElementChild) {
      const frame = document.createElement("iframe");
      frame.title = "Folio PDF question-answering assistant";
      frame.src = link.href;
      frameHost.append(frame);
    }
    demo.hidden = false;
    document.getElementById("demo-title").focus({preventScroll: true});
    demo.scrollIntoView({block: "start", behavior: "instant"});
  });
}

document.getElementById("close-demo").addEventListener("click", () => {
  demo.hidden = true;
  opener.focus();
});