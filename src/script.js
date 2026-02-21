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

  const items = [
    "Accessible Learning Tools",
    "Braille Resources",
    "Communication Strategies",
    "Disability Rights Education",
    "Educational Technology",
    "Financial Aid Information",
    "Guide to Independent Living",
    "Health and Wellness",
    "Inclusive Classroom Practices",
    "Job Training Programs"
  ];

  const filtered = letter === "All"
    ? items
    : items.filter(item => item.startsWith(letter));

  filtered.forEach(text=>{
    const box = document.createElement("div");
    box.className = "listBox";
    box.textContent = text;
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

