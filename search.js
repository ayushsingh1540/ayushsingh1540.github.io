const form = document.getElementById("search-form");
const query = document.getElementById("query");
const result = document.getElementById("result");
const notes = Array.from(document.querySelectorAll("#notes dt"), (term) => ({
  title: term.textContent,
  passage: term.nextElementSibling.textContent
}));

function words(text) {
  return new Set(text.toLowerCase().match(/[a-z0-9]+/g) || []);
}

form.hidden = false;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const terms = words(query.value);
  let highestScore = 0;
  let match;
  for (const note of notes) {
    const title = words(note.title);
    const passage = words(note.passage);
    let score = 0;
    for (const term of terms) {
      if (title.has(term)) score += 2;
      if (passage.has(term)) score += 1;
    }
    if (score > highestScore) {
      highestScore = score;
      match = note;
    }
  }
  if (!match) {
    result.textContent = terms.size
      ? "No matching note. Try “rollback”, “coverage”, or “migration”."
      : "Enter a keyword such as “migration”.";
    return;
  }
  const source = document.createElement("small");
  source.textContent = "Release handbook · " + match.title;
  const quote = document.createElement("p");
  quote.textContent = "“" + match.passage + "”";
  result.replaceChildren(source, quote);
});
