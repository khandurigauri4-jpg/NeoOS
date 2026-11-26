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

async function loadBackendSettings(){try{const r=await NeoOSAPI.get('/settings'),v=r.settings||{};for(const k of ['desktopNotifications','soundNotifications','welcomeNotifications','rememberLogin','shareData','clearNotes'])if(typeof v[k]==='boolean'){const el=document.getElementById(k==='clearNotes'?'clearNotesOnLogout':k);if(el)el.checked=v[k];localStorage.setItem(k,String(v[k]))}if(v.accent){document.documentElement.style.setProperty('--accent-color',v.accent);localStorage.setItem('neoAccent',v.accent)}}catch(e){console.warn('Settings API unavailable:',e.message)}}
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

const clearNotesSetting = document.getElementById("clearNotesOnLogout");

// ---------- LOAD SAVED SETTINGS ----------

rememberLogin.checked =
localStorage.getItem("rememberLogin") === "true";

shareData.checked =
localStorage.getItem("shareData") === "true";

clearNotesSetting.checked =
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

clearNotesSetting.addEventListener("change",()=>{

    localStorage.setItem(
        "clearNotes",
        clearNotesSetting.checked
    );
    syncSetting('clearNotes', clearNotesSetting.checked);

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

// ===== Backend-powered File Manager =====
const cloudFilesGrid = document.getElementById('cloudFilesGrid');
const uploadFileButton = document.getElementById('uploadFileButton');
const uploadFileInput = document.getElementById('uploadFileInput');
const refreshFilesButton = document.getElementById('refreshFilesButton');
const toggleFileTrash = document.getElementById('toggleFileTrash');
let showingFileTrash = false;
function readableSize(bytes) { if (!bytes) return '0 B'; const units = ['B','KB','MB','GB']; let n = bytes, i = 0; while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; } return `${n.toFixed(i ? 1 : 0)} ${units[i]}`; }
async function loadCloudFiles() {
  if (!cloudFilesGrid) return;
  cloudFilesGrid.innerHTML = '<p class="cloud-file-status">Loading files…</p>';
  try {
    const result = await NeoOSAPI.get(showingFileTrash ? '/files/trash' : '/files');
    const list = result.files || []; cloudFilesGrid.innerHTML = '';
    if (!list.length) { cloudFilesGrid.innerHTML = `<p class="cloud-file-status">${showingFileTrash ? 'Trash is empty.' : 'No uploaded files yet. Use Upload File to add files to your account.'}</p>`; return; }
    list.forEach(file => {
      const card = document.createElement('div'); card.className = 'folder-card cloud-file-card';
      const icon = document.createElement('i'); icon.className = showingFileTrash ? 'fa-solid fa-trash-can' : 'fa-solid fa-file-arrow-down';
      const name = document.createElement('p'); name.textContent = file.originalName; name.title = file.originalName;
      const size = document.createElement('small'); size.textContent = readableSize(file.size);
      const actions = document.createElement('div'); actions.className = 'cloud-file-actions';
      const makeAction = (label, fn) => { const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);actions.appendChild(b); };
      if (!showingFileTrash) {
        makeAction('Download', async () => { try { const r = await fetch(`${NEOOS_API_BASE}/files/${file._id}/download`, { headers: { Authorization: `Bearer ${NeoOSAPI.token()}` } }); if (!r.ok) { let d={}; try{d=await r.json()}catch(_){} throw new Error(d.message||'Download failed'); } const blob=await r.blob(); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=file.originalName; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); } catch(e) { alert(e.message); } });
        makeAction('Rename', async () => { const next=prompt('Enter a new file name:',file.originalName); if(!next || !next.trim()) return; try { await NeoOSAPI.patch(`/files/${file._id}/rename`,{name:next.trim()}); await loadCloudFiles(); } catch(e){alert('Rename failed: '+e.message);} });
        makeAction('Delete', async () => { if(!confirm(`Move ${file.originalName} to Trash?`)) return; try { await NeoOSAPI.delete(`/files/${file._id}`); await loadCloudFiles(); } catch(e){alert('Delete failed: '+e.message);} });
      } else {
        makeAction('Restore', async () => { try { await NeoOSAPI.patch(`/files/${file._id}/restore`,{}); await loadCloudFiles(); } catch(e){alert('Restore failed: '+e.message);} });
        makeAction('Purge', async () => { if(!confirm(`Permanently delete ${file.originalName}? This cannot be undone.`))return;try{await NeoOSAPI.delete(`/files/${file._id}/purge`);await loadCloudFiles()}catch(e){alert('Delete failed: '+e.message)} });
      }
      card.append(icon,name,size,actions); cloudFilesGrid.appendChild(card);
    });
  } catch(e) { cloudFilesGrid.innerHTML = ''; const error=document.createElement('p'); error.className='cloud-file-status'; error.textContent='Files unavailable: '+e.message; cloudFilesGrid.appendChild(error); }
}
if (uploadFileButton && uploadFileInput) { uploadFileButton.addEventListener('click',()=>uploadFileInput.click()); uploadFileInput.addEventListener('change',async()=>{const file=uploadFileInput.files && uploadFileInput.files[0]; if(!file)return; if(file.size>20*1024*1024){alert('File exceeds 20 MB upload limit.');uploadFileInput.value='';return;} const form=new FormData();form.append('file',file);uploadFileButton.disabled=true;uploadFileButton.textContent='Uploading…';try{await NeoOSAPI.request('/files/upload',{method:'POST',body:form});showingFileTrash=false;if(toggleFileTrash)toggleFileTrash.textContent='Trash';await loadCloudFiles();alert('File uploaded successfully.');}catch(e){alert('Upload failed: '+e.message);}finally{uploadFileButton.disabled=false;uploadFileButton.textContent='Upload File';uploadFileInput.value='';}});}
if(refreshFilesButton) refreshFilesButton.addEventListener('click',loadCloudFiles);
if(toggleFileTrash) toggleFileTrash.addEventListener('click',()=>{showingFileTrash=!showingFileTrash;toggleFileTrash.textContent=showingFileTrash?'Back to Files':'Trash';if(uploadFileButton)uploadFileButton.style.display=showingFileTrash?'none':'';loadCloudFiles();});
if(openExplorer) openExplorer.addEventListener('click',loadCloudFiles);
loadCloudFiles();
// ===== Sign out =====
const neoLogout = document.getElementById('neoLogout');
if (neoLogout) neoLogout.addEventListener('click', async () => { startMenu.classList.remove('show'); if (localStorage.getItem('clearNotes') === 'true') { try { const r=await NeoOSAPI.get('/notes'); for(const n of (r.notes||[])) await NeoOSAPI.delete(`/notes/${n._id}`); } catch(_) {} } NeoOSAPI.logout(); location.href='login.html'; });


// ===== Desktop dashboard widgets (local clock, date, greeting, weather and shortcuts) =====
(function initNeoDashboard(){
    const timeEl=document.getElementById('dashboardTime');
    const dateEl=document.getElementById('dashboardDate');
    const greetingEl=document.getElementById('dashboardGreeting');
    const userEl=document.getElementById('dashboardUser');
    if(!timeEl||!dateEl||!greetingEl) return;

    function renderDashboardClock(){
        const now=new Date();
        timeEl.textContent=now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
        dateEl.textContent=now.toLocaleDateString([], {weekday:'long',month:'long',day:'numeric'});
        const h=now.getHours();
        greetingEl.textContent=h<12?'Good morning':h<17?'Good afternoon':'Good evening';
        const user=JSON.parse(sessionStorage.getItem('neoosUser')||'{}');
        userEl.textContent=user.name ? `Welcome back, ${user.name}` : 'Welcome back to NeoOS';
    }
    renderDashboardClock();
    setInterval(renderDashboardClock,30000);

    const quotes=[
        'Make space for the things that matter.',
        'Small steps every day create big change.',
        'Focus on progress, not perfection.',
        'Your next great idea starts here.',
        'Create a day you are proud of.'
    ];
    const quoteEl=document.getElementById('dashboardQuote');
    if(quoteEl) quoteEl.textContent=quotes[new Date().getDate()%quotes.length];

    document.querySelectorAll('.quick-launch[data-launch]').forEach(btn=>{
        btn.addEventListener('click',()=>{
            const target=document.getElementById(btn.dataset.launch);
            if(target) target.click();
        });
    });

    async function loadWeather(){
        const temp=document.getElementById('weatherTemp');
        const desc=document.getElementById('weatherDescription');
        const wind=document.getElementById('weatherWind');
        const humidity=document.getElementById('weatherHumidity');
        const icon=document.querySelector('.weather-icon i');
        try{
            const response=await fetch('https://api.open-meteo.com/v1/forecast?latitude=30.3165&longitude=78.0322&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Asia%2FKolkata');
            if(!response.ok) throw new Error('Weather service unavailable');
            const data=await response.json();
            const current=data.current;
            temp.textContent=Math.round(current.temperature_2m)+'°C';
            wind.textContent=Math.round(current.wind_speed_10m);
            humidity.textContent=current.relative_humidity_2m;
            const code=current.weather_code;
            let label='Clear sky', iconClass='fa-sun';
            if(code===0){label='Clear sky';iconClass='fa-sun'}
            else if([1,2].includes(code)){label='Partly cloudy';iconClass='fa-cloud-sun'}
            else if(code===3){label='Overcast';iconClass='fa-cloud'}
            else if([45,48].includes(code)){label='Foggy';iconClass='fa-smog'}
            else if([51,53,55,56,57].includes(code)){label='Drizzle';iconClass='fa-cloud-rain'}
            else if([61,63,65,66,67,80,81,82].includes(code)){label='Rain';iconClass='fa-cloud-showers-heavy'}
            else if([71,73,75,77,85,86].includes(code)){label='Snow';iconClass='fa-snowflake'}
            else if([95,96,99].includes(code)){label='Thunderstorm';iconClass='fa-cloud-bolt'}
            desc.textContent=label;
            if(icon) icon.className='fa-solid '+iconClass;
        }catch(error){
            desc.textContent='Weather unavailable right now';
            temp.textContent='--°';
            wind.textContent='--';
            humidity.textContent='--';
        }
    }
    loadWeather();
})();
