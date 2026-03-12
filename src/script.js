const homeSection = document.getElementById("homeSection");
const resourcesSection = document.getElementById("resourcesSection");
const teamSection = document.getElementById("teamSection");
const customSection = document.getElementById("customSection");
const categorySection = document.getElementById("categorySection");
const categoryTitle = document.getElementById("categoryTitle");

let activeCategory = "Education";

const resourcesByCategory = {
  Education: [
    { name: "Perkins School for the Blind", url: "https://www.perkins.org" },
    { name: "Maryland School for the Blind", url: "https://www.marylandschoolfortheblind.org" },
    { name: "Accessible Learning Tools", url: "https://example.com/accessible-learning-tools" }
  ],
  Services: [
    { name: "Intervener Services", url: "https://example.com/intervener-services" },
    { name: "Orientation and Mobility Training", url: "https://example.com/orientation-mobility" },
    { name: "Communication Support Services", url: "https://example.com/communication-support" }
  ],
  Community: [
    { name: "Community DeafBlind Alliance", url: "https://example.com/deafblind-alliance" },
    { name: "Local Peer Support Group", url: "https://example.com/peer-support" },
    { name: "Family Community Events", url: "https://example.com/family-events" }
  ],
  Creators: [
    { name: "Accessible Media Creators", url: "https://example.com/accessible-creators" },
    { name: "Recreation Without Limits", url: "https://example.com/recreation-without-limits" },
    { name: "DeafBlind Storytelling Collective", url: "https://example.com/storytelling-collective" }
  ]
};

function hideAll(){
  document.querySelectorAll(".content").forEach(sec => sec.classList.add("hidden"));
}

function showHome(){
  hideAll();
  homeSection.classList.remove("hidden");
}

function showResources(){
  hideAll();
  resourcesSection.classList.remove("hidden");
}

function showTeam(){
  hideAll();
  teamSection.classList.remove("hidden");
}

function showCustomization(){
  hideAll();
  customSection.classList.remove("hidden");
}

function openCategory(name){
  hideAll();
  categorySection.classList.remove("hidden");
  categoryTitle.textContent = name;
  activeCategory = name;
  generateAlphabet();
  generateBoxes("All");
}

/* A-Z FILTER */
function generateAlphabet(){
  const alphabet = document.getElementById("alphabet");
  alphabet.innerHTML = "";

  const letters = ["All",..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

  letters.forEach(letter=>{
    const div = document.createElement("div");
    div.className = "letter";
    div.textContent = letter;

    div.onclick = ()=>{
      document.querySelectorAll(".letter").forEach(l=>l.classList.remove("active"));
      div.classList.add("active");
      generateBoxes(letter);
    };

    alphabet.appendChild(div);
  });

  alphabet.firstChild.classList.add("active");
}

function generateBoxes(letter){
  const container = document.getElementById("listBoxes");
  container.innerHTML = "";

  let items;

  if (resourcesByCategory[activeCategory]) {
    items = resourcesByCategory[activeCategory];
  } else {
    items = [];
  }

  const filtered = letter === "All"
    ? items
    : items.filter(item => item.name.startsWith(letter));

    filtered.forEach(item => {
    const box = document.createElement("div");
    box.className = "listBox";
    box.innerHTML = `<a href="${item.url}" target="_blank">${item.name}</a>`;
    container.appendChild(box);
  });
}

/* TEXT SIZE */
function setTextSize(size){
  document.body.style.fontSize = size;
  localStorage.setItem("fontSize", size);
}

/* THEME */
function setTheme(theme){
  if(theme === "dark"){
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }
  localStorage.setItem("theme", theme);
}

/* LOAD SETTINGS */
window.onload = ()=>{
  const size = localStorage.getItem("fontSize");
  const theme = localStorage.getItem("theme");

  if(size) document.body.style.fontSize = size;
  if(theme === "dark") document.body.classList.add("dark-theme");
};

