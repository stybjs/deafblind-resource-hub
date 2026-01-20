const resources = [
  { name: "Accessible Learning Center", url: "https://example.com" },
  { name: "Adaptive Education Network", url: "https://example.com" },
  { name: "Blind & Deaf Education Services", url: "https://example.com" },
  { name: "Inclusive School Program", url: "https://example.com" },
  { name: "Specialized Literacy Support", url: "https://example.com" },
  { name: "Community DeafBlind Alliance", url: "https://example.com" },
  { name: "Recreation Without Limits", url: "https://example.com" }
];

const alphabetNav = document.querySelector(".alphabet");
const list = document.getElementById("resource-list");
const title = document.getElementById("category-title");

/* OPTIONAL: dynamic title from URL */
const params = new URLSearchParams(window.location.search);
const type = params.get("type");
if (type) title.textContent = type.charAt(0).toUpperCase() + type.slice(1);

/* CREATE A–Z BUTTONS */
for (let i = 65; i <= 90; i++) {
  const letter = String.fromCharCode(i);
  const btn = document.createElement("button");
  btn.textContent = letter;
  btn.setAttribute("aria-label", `Show resources starting with ${letter}`);
  btn.onclick = () => filterList(letter);
  alphabetNav.appendChild(btn);
}

/* FILTER FUNCTION */
function filterList(letter) {
  list.innerHTML = "";

  const filtered = resources.filter(item =>
    item.name.toUpperCase().startsWith(letter)
  );

  if (filtered.length === 0) {
    const li = document.createElement("li");
    li.textContent = `No resources found for "${letter}"`;
    li.className = "placeholder";
    list.appendChild(li);
    return;
  }

  filtered.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${item.url}" target="_blank" rel="noopener">
      ${item.name}
    </a>`;
    list.appendChild(li);
  });
}
