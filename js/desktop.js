function updateClock(){

const now=new Date();

let hours=now.getHours();

let minutes=now.getMinutes();

let ampm=hours>=12?"PM":"AM";

hours=hours%12||12;

minutes=minutes<10?"0"+minutes:minutes;

document.getElementById("clock").textContent=
hours+":"+minutes+" "+ampm;

}

updateClock();

setInterval(updateClock,1000);
// ---------------- START MENU ----------------



const startButton = document.querySelector(".start-btn");

const startMenu = document.getElementById("startMenu");

// Open / Close menu

startButton.addEventListener("click", (event) => {

    event.stopPropagation();

    startMenu.classList.toggle("show");

});

// Prevent closing when clicking inside the menu

startMenu.addEventListener("click", (event) => {

    event.stopPropagation();

});

// Close when clicking anywhere else

document.addEventListener("click", () => {

    startMenu.classList.remove("show");

});

// Close with Escape key

document.addEventListener("keydown", (event) => {

    if(event.key === "Escape"){

        startMenu.classList.remove("show");

    }

});
// ================= NOTES WINDOW =================

// Select elements

const openNotes = document.getElementById("openNotes");

const notesWindow = document.getElementById("notesWindow");

const closeNotes = document.getElementById("closeNotes");


// Open Notes

openNotes.addEventListener("click", () => {

    // Close Start Menu
    startMenu.classList.remove("show");

    // Show Notes Window
    notesWindow.classList.add("show");

});


// Close Notes

closeNotes.addEventListener("click", () => {

    notesWindow.classList.remove("show");

});
// ================= NOTES STORAGE =================

const notesArea = document.getElementById("notesArea");

const saveButton = document.getElementById("saveNotes");

const clearButton = document.getElementById("clearNotes");

const charCount = document.getElementById("charCount");


// ---------------- LOAD SAVED NOTE ----------------

const savedNote = localStorage.getItem("neoNotes");

if(savedNote){

    notesArea.value = savedNote;

    charCount.textContent =
        "Characters : " + savedNote.length;

}


// ---------------- CHARACTER COUNTER ----------------

notesArea.addEventListener("input",()=>{

    charCount.textContent =
        "Characters : " + notesArea.value.length;

});


// ---------------- SAVE ----------------

saveButton.addEventListener("click",()=>{

    localStorage.setItem(

        "neoNotes",

        notesArea.value

    );

    alert("Notes Saved Successfully!");

});


// ---------------- CLEAR ----------------

clearButton.addEventListener("click",()=>{

    notesArea.value="";

    localStorage.removeItem("neoNotes");

    charCount.textContent="Characters : 0";

});
// ================= CALCULATOR WINDOW =================

const openCalculator = document.getElementById("openCalculator");

const calculatorWindow = document.getElementById("calculatorWindow");

const closeCalculator = document.getElementById("closeCalculator");

openCalculator.addEventListener("click", () => {

    startMenu.classList.remove("show");

    calculatorWindow.classList.add("show");

});

closeCalculator.addEventListener("click", () => {

    calculatorWindow.classList.remove("show");

});
// ================= CALCULATOR LOGIC =================

const display = document.getElementById("calcDisplay");

const calcButtons = document.querySelectorAll(".calculator-grid button");

calcButtons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        if(value === "AC"){

            display.value = "";

        }

        else if(value === "DEL"){

            display.value = display.value.slice(0, -1);

        }

        else if(value === "="){

            try{

                display.value = eval(display.value);

            }

            catch{

                display.value = "Error";

            }

        }

        else{

            display.value += value;

        }

    });

});
// ================= SETTINGS =================

const openSettings = document.getElementById("openSettings");

const settingsWindow = document.getElementById("settingsWindow");

const closeSettings = document.getElementById("closeSettings");

openSettings.addEventListener("click", () => {

    startMenu.classList.remove("show");

    settingsWindow.classList.add("show");

});

closeSettings.addEventListener("click", () => {

    settingsWindow.classList.remove("show");

});
// ================= PROFILE =================

const profileName = document.getElementById("profileName");

const profileUsername = document.getElementById("profileUsername");

const profileEmail = document.getElementById("profileEmail");

const saveProfile = document.getElementById("saveProfile");

const resetProfile = document.getElementById("resetProfile");

const profileMessage = document.getElementById("profileMessage");


// -------- LOAD DATA --------

profileName.value = localStorage.getItem("neoName") || "";

profileUsername.value = localStorage.getItem("neoUsername") || "";

profileEmail.value = localStorage.getItem("neoEmail") || "";


// -------- SAVE --------

saveProfile.addEventListener("click",()=>{

    localStorage.setItem("neoName",profileName.value);

    localStorage.setItem("neoUsername",profileUsername.value);

    localStorage.setItem("neoEmail",profileEmail.value);

    profileMessage.textContent="✅ Profile Saved Successfully";

});


// -------- RESET --------

resetProfile.addEventListener("click",()=>{

    profileName.value="";

    profileUsername.value="";

    profileEmail.value="";

    localStorage.removeItem("neoName");

    localStorage.removeItem("neoUsername");

    localStorage.removeItem("neoEmail");

    profileMessage.textContent="Profile Reset";

});

// ================= APPEARANCE =================

const themeButtons = document.querySelectorAll(".theme-btn");

const root = document.documentElement;

// Load saved color
const savedColor = localStorage.getItem("neoAccent");

if(savedColor){

    root.style.setProperty("--accent-color", savedColor);

}

themeButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const color = button.dataset.color;

        root.style.setProperty("--accent-color", color);

        localStorage.setItem("neoAccent", color);

    });

});
// ================= NOTIFICATIONS =================

const desktopNotifications =
document.getElementById("desktopNotifications");

const soundNotifications =
document.getElementById("soundNotifications");

const welcomeNotifications =
document.getElementById("welcomeNotifications");

// ---------- LOAD SAVED SETTINGS ----------

desktopNotifications.checked =
localStorage.getItem("desktopNotifications") === "true";

soundNotifications.checked =
localStorage.getItem("soundNotifications") === "true";

welcomeNotifications.checked =
localStorage.getItem("welcomeNotifications") === "true";

// ---------- SAVE SETTINGS ----------

desktopNotifications.addEventListener("change",()=>{

    localStorage.setItem(
        "desktopNotifications",
        desktopNotifications.checked
    );

});

soundNotifications.addEventListener("change",()=>{

    localStorage.setItem(
        "soundNotifications",
        soundNotifications.checked
    );

});

welcomeNotifications.addEventListener("change",()=>{

    localStorage.setItem(
        "welcomeNotifications",
        welcomeNotifications.checked
    );

});
// ================= PRIVACY =================

const rememberLogin = document.getElementById("rememberLogin");

const shareData = document.getElementById("shareData");

const clearNotes = document.getElementById("clearNotes");

// ---------- LOAD SAVED SETTINGS ----------

rememberLogin.checked =
localStorage.getItem("rememberLogin") === "true";

shareData.checked =
localStorage.getItem("shareData") === "true";

clearNotes.checked =
localStorage.getItem("clearNotes") === "true";

// ---------- SAVE SETTINGS ----------

rememberLogin.addEventListener("change",()=>{

    localStorage.setItem(
        "rememberLogin",
        rememberLogin.checked
    );

});

shareData.addEventListener("change",()=>{

    localStorage.setItem(
        "shareData",
        shareData.checked
    );

});

clearNotes.addEventListener("change",()=>{

    localStorage.setItem(
        "clearNotes",
        clearNotes.checked
    );

});
// ================= ABOUT =================

// Browser Name
document.getElementById("browserName").textContent =
navigator.userAgent;

// Local Storage Support
if(typeof(Storage) !== "undefined"){

    document.getElementById("storageStatus").textContent =
    "Supported ✅";

}
else{

    document.getElementById("storageStatus").textContent =
    "Not Supported ❌";

}

// Current Date
const today = new Date();

document.getElementById("currentDate").textContent =
today.toLocaleDateString();

// Live Clock
function updateTime(){

    const now = new Date();

    document.getElementById("currentTime").textContent =
    now.toLocaleTimeString();

}

updateTime();

setInterval(updateTime,1000);
// ================= FILE EXPLORER =================

const openExplorer = document.getElementById("openExplorer");

const explorerWindow = document.getElementById("explorerWindow");

const closeExplorer = document.getElementById("closeExplorer");

openExplorer.addEventListener("click",()=>{

    startMenu.classList.remove("show");

    explorerWindow.classList.add("show");

});

closeExplorer.addEventListener("click",()=>{

    explorerWindow.classList.remove("show");

});
// ================= EXPLORER FOLDERS =================

const explorerGrid = document.getElementById("explorerGrid");

const explorerTitle = document.getElementById("explorerTitle");

const backExplorer = document.getElementById("backExplorer");

const folderCards = document.querySelectorAll(".folder-card");

const folderData = {

    Documents:[
        "Resume.pdf",
        "Research Paper.docx",
        "DSA Notes.pdf",
        "Assignments"
    ],

    Downloads:[
        "VSCode.dmg",
        "Chrome.dmg",
        "Wallpaper.png"
    ],

    Pictures:[
        "Vacation.jpg",
        "Friends.png",
        "College.jpeg"
    ],

    Music:[
        "Song One.mp3",
        "Song Two.mp3"
    ]

};

folderCards.forEach(card=>{

    card.addEventListener("click",()=>{

        const folder = card.dataset.folder;

        explorerTitle.textContent = folder;

        backExplorer.style.display = "inline-flex";

        explorerGrid.innerHTML = "";

        folderData[folder].forEach(file=>{

            explorerGrid.innerHTML += `

            <div class="folder-card">

                <i class="fa-solid fa-file"></i>

                <p>${file}</p>

            </div>

            `;

        });

    });

});

backExplorer.addEventListener("click",()=>{

    explorerTitle.textContent = "Folders";

    backExplorer.style.display = "none";

    explorerGrid.innerHTML = `

        <div class="folder-card" data-folder="Documents">
            <i class="fa-solid fa-folder"></i>
            <p>Documents</p>
        </div>

        <div class="folder-card" data-folder="Downloads">
            <i class="fa-solid fa-folder"></i>
            <p>Downloads</p>
        </div>

        <div class="folder-card" data-folder="Pictures">
            <i class="fa-solid fa-folder"></i>
            <p>Pictures</p>
        </div>

        <div class="folder-card" data-folder="Music">
            <i class="fa-solid fa-folder"></i>
            <p>Music</p>
        </div>

    `;

    attachFolderEvents();

});

function attachFolderEvents(){

    document.querySelectorAll(".folder-card").forEach(card=>{

        card.addEventListener("click",()=>{

            const folder = card.dataset.folder;

            explorerTitle.textContent = folder;

            backExplorer.style.display = "inline-flex";

            explorerGrid.innerHTML = "";

            folderData[folder].forEach(file=>{

                explorerGrid.innerHTML += `

                <div class="folder-card">

                    <i class="fa-solid fa-file"></i>

                    <p>${file}</p>

                </div>

                `;

            });

        });

    });

}
// ================= TERMINAL =================

const openTerminal=document.getElementById("openTerminal");
const terminalWindow=document.getElementById("terminalWindow");
const closeTerminal=document.getElementById("closeTerminal");

openTerminal.addEventListener("click",()=>{

    startMenu.classList.remove("show");

    terminalWindow.classList.add("show");

    terminalInput.focus();

});

closeTerminal.addEventListener("click",()=>{

    terminalWindow.classList.remove("show");

});
const terminalInput=document.getElementById("terminalInput");
const terminalOutput=document.getElementById("terminalOutput");

terminalInput.addEventListener("keydown",function(e){

    if(e.key!=="Enter") return;

    const command=this.value.trim();

    printLine("gauri@neoos:~$ "+command);

    runCommand(command);

    this.value="";

});
function printLine(text){

    const div=document.createElement("div");

    div.textContent=text;

    terminalOutput.appendChild(div);

    terminalOutput.scrollTop=terminalOutput.scrollHeight;

}

function runCommand(cmd){

    switch(cmd.toLowerCase()){

        case "help":

            printLine("Available Commands:");

            printLine("help");

            printLine("clear");

            printLine("date");

            printLine("time");

            printLine("about");

            printLine("whoami");

            printLine("projects");

            break;

        case "whoami":

            printLine("Gauri Khanduri");

            break;

        case "about":

            printLine("NeoOS v1.0");

            printLine("Built using HTML CSS JavaScript");

            break;

        case "projects":

            printLine("Personal OS");

            printLine("Calculator");

            printLine("Notes");

            printLine("File Explorer");

            break;

        case "date":

            printLine(new Date().toLocaleDateString());

            break;

        case "time":

            printLine(new Date().toLocaleTimeString());

            break;

        case "clear":

            terminalOutput.innerHTML="";

            break;

        case "":

            break;

        default:

            printLine("Command not found.");

    }

}