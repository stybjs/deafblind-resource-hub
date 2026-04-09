const homeSection = document.getElementById("homeSection");
const resourcesSection = document.getElementById("resourcesSection");
const teamSection = document.getElementById("teamSection");
const customSection = document.getElementById("customSection");
const categorySection = document.getElementById("categorySection");
const categoryTitle = document.getElementById("categoryTitle");
const logoImage = document.querySelector(".logo img");
const mainNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");
const DEFAULT_FONT_SIZE = "22px";

let activeCategory = "Education";

const resourcesByCategory = {
  Education: [
    { name: "Perkins School for the Blind", url: "https://www.perkins.org" },
    { name: "Maryland School for the Blind", url: "https://www.marylandschoolfortheblind.org" },
    { name: "Hawai School for the Deaf and the Blind", url: "https://www.hsdb.k12.hi.us/" },
    { name: "DeafPlus for DeafBlind Studenst at RIT", url: "https://www.rit.edu/deafplus/" },
    { name: "Western Pennsylvania School for Blind Children", url: "https://www.wpsbc.org/" },
    { name: "Virginia School for the Deaf and the Blind", url: "https://www.vsdb.k12.va.us/" },
    { name: "Florida School for the Deaf and the Blind (FSDB)", url: "https://www.fsdbk12.org/" },
    {name: "St. Francis de Sales School for the Deaf", url: "https://sfdesales.org/"},
    {name : "Alabama Institute for Deaf and Blind	", url: "https://aIDB.org/"},
    { name: "Arkansas School for the Deaf and Blind	", url: "https://asbvi.ade.arkansas.gov/" },
  ],
  Services: [
    { name: "Vispero", url: "https://www.vispero.com/" },
    { name: "Deaf Shalom Zone", url: "https://www.deafshalomzone.org/" },
    { name: "National Center on DeafBlindness	", url: "https://nationaldb.org/" },
    { name: "Helen Keller National Center for DeafBlind Youths and Adults", url: "https://www.helenkeller.org/hknc" },
    { name: "DeafBlind Service Center", url: "https://www.deafblindservicecenter.org/" },
    { name: "California DeafBlind Services	", url: "https://cadeafblind.org/" },
    { name: "Apoyo a Padres de Ninos con Impedimentos", url: "https://apnipr.org/sordo-ceguera/" },
    { name: "Columbia Lighthouse For the Blind	", url: "https://www.clb.org/" },
    { name: "The Protactile Language Interpreting National Education Program", url: "https://www.protactile.org/" },
    { name: "iCanConnect", url: "https://www.icanconnect.org/" },
    { name: "American Association of the DeafBlind", url: "https://www.aadb.org/" },
    { name: "FAVI Deaf-Blind Collaborative", url: "https://deafblind.ufl.edu/" },
  ],
  International: [
    { name: "DeafBlind International", url: "https://www.deafblindinternational.org/" },
    { name: "Sense (Great Britain)", url: "https://www.sense.org.uk/" },
    { name: "Canadian Deafblind Association", url: "https://cdba.ca/" },
    { name: "The World Federation of the Deafblind (HQ in Belgium - EU)", url: "https://wfdb.eu/" },
    { name: "Deafblind UK", url: "https://deafblind.org.uk/" },
    { name: "AGTB - Working Group of Institutions and Services for Deaf-Blind People", url: "https://www.agtb.de/" },
    { name: "Deutsches Taubblindenwerk", url: "https://www.taubblindenwerk.de/" },
    { name: "Spanish Federation of Deafblindness (FESOCE)", url: "https://fesoce.org/" },
    { name: "deafPlus", url: "https://deafplus.org/" },
    { name: "Sense India", url: "https://www.senseintindia.org/" },
    { name: "Lampang Education for the Blind School", url: "https://www.facebook.com/schoolfortheblind.lampang/" }
  ],
  Creators: [
    { name: "Riss Leitzke", url: "https://www.instagram.com/riss.leitzke/?hl=en" },
    { name: "Haben Girma", url: "https://www.instagram.com/habengirma/" },
    { name: "Ronnie McKenzie", url: "https://www.instagram.com/kingron4l/" },
    { name: "Molly Watt Talks", url: "https://www.instagram.com/mollywatttalks/" },
    { name: "Kelvin Crosby", url: "https://www.instagram.com/deafblindpotter/" },
    { name: "Ethan Ettienne", url: "https://www.instagram.com/deafblind_usa_thrower/" },
    { name: "Loni Friedmann", url: "https://www.instagram.com/thatdeafblindartist" },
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

function toggleMenu(){
  if(!mainNav || !menuToggle) return;

  mainNav.classList.toggle("open");
  const expanded = mainNav.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
}

function closeMenu(){
  if(!mainNav || !menuToggle) return;

  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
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
  updateLogo();
}

/* LOAD SETTINGS */
window.onload = ()=>{
  const size = localStorage.getItem("fontSize");
  const theme = localStorage.getItem("theme");

  if(size){
    document.body.style.fontSize = size;
  } else {
    document.body.style.fontSize = DEFAULT_FONT_SIZE;
  }
  if(theme === "dark") document.body.classList.add("dark-theme");
  updateLogo();
};

// Change the logo based on customization "white" background or "black" background
function updateLogo(){
  if(!logoImage) return;
  const theme = localStorage.getItem("theme");

  if(theme === "dark"){
    logoImage.src = "src/img/dark_logo.jpeg";
  } else {
    logoImage.src = "src/img/logo.png";
  }
}

// Listen for theme changes to update the logo
window.addEventListener("storage", (e) => {
  if(e.key === "theme"){
    updateLogo();
  }
});

window.addEventListener("resize", () => {
  if(window.innerWidth > 767){
    closeMenu();
  }
});

// Initial logo update on page load
updateLogo();


