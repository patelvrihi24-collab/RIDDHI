//  goToStage() controller + mobile orientation & video playback logic)

//for ocean video auto play
//document.querySelector("#video").autoplay = false;

//1. Grab DOM Elements
const introStage = document.getElementById("intro-stage");
const introVideo = document.getElementById("intro-video");
const soundBtn = document.getElementById("sound-btn");
const skipBtn = document.getElementById("skip-btn");
const forceContinueBtn = document.getElementById("force-continue-btn");

//2. Resusable stage controller ( power of entire website!) 
function goToStage(stageId){
    document.querySelectorAll(".stage").forEach((stage) => {
        stage.classList.remove("active");
    });

    const targetStage = document.getElementById(stageId);
    if(targetStage) {
        targetStage.classList.add("active");
    } 
}

//3. Safe video play helper(handles mobile autoplay rules)
function attemptPlayIntro(){
    const playPromise = introVideo.play();

    if(playPromise !== undefined){
        playPromise.then(()=>{
            //Autoplay wiht sound suceeded! hide fallback button
            soundBtn.style.display = "none";
        })
        .catch(() => {
            //Browser blocked unmuted autoplay-show the tap button so user gesture unblock
            soundBtn.style.display = "block";
        });
    }
}

//4. Mobile orientation watcher
const landscapeQuery = window.matchMedia("(orientation: landscape)");

function handleOrientationChange() {
    if(document.body.classList.contains("intro-finished")) return;

    const isMobilePotrait = !landscapeQuery.matches && window.innerWidth <= 900;
    const isForced = document.body.classList.contains("force-potrait");

    if(isMobilePotrait && !isForced){
        introVideo.pause();
    }else {
        attemptPlayIntro();
    }
}

//5. Transition out of intro into ocean stage
function finishIntro() {
    if(document.body.classList.contains("intro-finished")) return;

    document.body.classList.add("intro-finished");
    introVideo.pause();
    introStage.classList.add("fade-out");

    //Wait for the 0.8s Css fade-out , then renove intro and activate stage 1
    setTimeout(() => {
        introStage.style.display = "none";
        goToStage("stage-shell");
        startOceanWaveSequence();
        }, 800);
}

//6. Event Listeners 
soundBtn.addEventListener("click", () => {
    introVideo.muted = false;
    attemptPlayIntro();
});

forceContinueBtn.addEventListener("click", () => {
    document.body.classList.add("force-portrait");
    attemptPlayIntro();
});

skipBtn.addEventListener("click", finishIntro);
introVideo.addEventListener("ended", finishIntro);
landscapeQuery.addEventListener("change", handleOrientationChange);

//kick off check as soon as page loads
handleOrientationChange();