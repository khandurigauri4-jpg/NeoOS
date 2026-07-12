const progressBar = document.getElementById("progressBar");

const percentage = document.getElementById("percentage");

const status = document.getElementById("bootStatus");

const task1 = document.getElementById("task1");
const task2 = document.getElementById("task2");
const task3 = document.getElementById("task3");
const task4 = document.getElementById("task4");

let progress = 0;

const loading = setInterval(() => {

    progress++;

    progressBar.style.width = progress + "%";

    percentage.textContent = progress + "%";

    if(progress===20){

        task1.innerHTML="✅ Loading Kernel";

    }

    if(progress===45){

        task2.innerHTML="✅ Starting Services";

    }

    if(progress===70){

        task3.innerHTML="✅ Connecting Workspace";

    }

    if(progress===90){

        task4.innerHTML="✅ Preparing Desktop";

    }

    if(progress>=100){

        clearInterval(loading);

        status.textContent="Launching Workspace...";

        setTimeout(()=>{

            window.location.href="desktop.html";

        },1500);

    }

},40);