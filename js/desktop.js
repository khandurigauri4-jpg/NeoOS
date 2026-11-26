// Validate backend session; desktop is available only after API login.
(async()=>{if(!sessionStorage.getItem('neoosToken')){location.replace('login.html');return}try{await NeoOSAPI.get('/auth/me')}catch(e){NeoOSAPI.logout();location.replace('login.html')}})();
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
const signedInUser=JSON.parse(sessionStorage.getItem("neoosUser")||"{}");
const welcomeLine=startMenu?.querySelector(".menu-header p"); if(welcomeLine&&signedInUser.name) welcomeLine.textContent="Welcome, "+signedInUser.name+" 👋";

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
// ================= NOTES STORAGE (MongoDB) =================
const notesArea=document.getElementById('notesArea'),saveButton=document.getElementById('saveNotes'),clearButton=document.getElementById('clearNotes'),charCount=document.getElementById('charCount');let currentNoteId=null;
async function loadNoteFromDB(){try{const r=await NeoOSAPI.get('/notes'),n=(r.notes||[])[0];currentNoteId=n?n._id:null;notesArea.value=n?n.content||'':'';charCount.textContent='Characters : '+notesArea.value.length}catch(e){console.error(e);alert('Notes could not load: '+e.message)}}
loadNoteFromDB();notesArea.addEventListener('input',()=>charCount.textContent='Characters : '+notesArea.value.length);
saveButton.addEventListener('click',async()=>{try{const body={title:'My Notes',content:notesArea.value,pinned:false},r=currentNoteId?await NeoOSAPI.put('/notes/'+currentNoteId,body):await NeoOSAPI.post('/notes',body);currentNoteId=r.note._id;alert('Notes saved to MongoDB!')}catch(e){alert('Save failed: '+e.message)}});
clearButton.addEventListener('click',async()=>{notesArea.value='';charCount.textContent='Characters : 0';if(currentNoteId){try{await NeoOSAPI.delete('/notes/'+currentNoteId);currentNoteId=null}catch(e){alert('Clear failed: '+e.message)}}});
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


// Profile reads/writes through the backend; username is stored in user settings.
async function loadProfileAPI(){try{const p=await NeoOSAPI.get('/profile'),sett=await NeoOSAPI.get('/settings');profileName.value=p.profile.name||'';profileEmail.value=p.profile.email||'';profileUsername.value=(sett.settings||{}).username||''}catch(e){profileMessage.textContent='Profile load failed: '+e.message}}
loadProfileAPI();saveProfile.addEventListener('click',async()=>{try{await NeoOSAPI.put('/profile',{name:profileName.value});const d=await NeoOSAPI.get('/settings'),settings=d.settings||{};settings.username=profileUsername.value;await NeoOSAPI.put('/settings',settings);profileMessage.textContent='✅ Profile saved to database'}catch(e){profileMessage.textContent='Save failed: '+e.message}});
resetProfile.addEventListener('click',async()=>{profileName.value='';profileUsername.value='';profileEmail.value='';try{await NeoOSAPI.put('/profile',{name:''});const d=await NeoOSAPI.get('/settings'),settings=d.settings||{};settings.username='';await NeoOSAPI.put('/settings',settings);profileMessage.textContent='Profile reset'}catch(e){profileMessage.textContent='Reset failed: '+e.message}});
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
        syncSetting("accent",color);

    });

});
// ================= NOTIFICATIONS =================

const desktopNotifications =
document.getElementById("desktopNotifications");

const soundNotifications =
document.getElementById("soundNotifications");

const welcomeNotifications =
document.getElementById("welcomeNotifications");

async function loadBackendSettings(){try{const r=await NeoOSAPI.get('/settings'),v=r.settings||{};for(const k of ['desktopNotifications','soundNotifications','welcomeNotifications','rememberLogin','shareData','clearNotes'])if(typeof v[k]==='boolean'){const el=document.getElementById(k);if(el)el.checked=v[k];localStorage.setItem(k,String(v[k]))}if(v.accent){document.documentElement.style.setProperty('--accent-color',v.accent);localStorage.setItem('neoAccent',v.accent)}}catch(e){console.warn('Settings API unavailable:',e.message)}}
async function syncSetting(key,value){try{const r=await NeoOSAPI.get('/settings'),v=r.settings||{};v[key]=value;await NeoOSAPI.put('/settings',v)}catch(e){console.warn('Settings save failed:',e.message)}}
loadBackendSettings();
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
    syncSetting('desktopNotifications', desktopNotifications.checked);

});

soundNotifications.addEventListener("change",()=>{

    localStorage.setItem(
        "soundNotifications",
        soundNotifications.checked
    );
    syncSetting('soundNotifications', soundNotifications.checked);

});

welcomeNotifications.addEventListener("change",()=>{

    localStorage.setItem(
        "welcomeNotifications",
        welcomeNotifications.checked
    );
    syncSetting('welcomeNotifications', welcomeNotifications.checked);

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
    syncSetting('rememberLogin', rememberLogin.checked);

});

shareData.addEventListener("change",()=>{

    localStorage.setItem(
        "shareData",
        shareData.checked
    );
    syncSetting('shareData', shareData.checked);

});

clearNotes.addEventListener("change",()=>{

    localStorage.setItem(
        "clearNotes",
        clearNotes.checked
    );
    syncSetting('clearNotes', clearNotes.checked);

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
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.shiftKey&&e.key.toLowerCase()==='q'){NeoOSAPI.logout();location.href='login.html'}});
