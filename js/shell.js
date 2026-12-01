const shoreWave = document.getElementById("shore-wave");
const shellWrapper = document.getElementById("shell-wrapper");
const seashell = document.getElementById("seashell");

//called right when the intro video finishes
function startOceanWaveSequence() {
    //oreWave.classList.add("wash-in");

    //At 1.4s (right when the wave peaks!), revea; the seashell on shore
    setTimeout(() => {
        shellWrapper.classList.remove("hidden");
    },1400);
}

//Handle tappiing the seashell
seashell.addEventListener("click", () => {
    if(seashell.classList.contains("opened")) return;

    seashell.classList.add("opened");

    //Wait 1.1s so she sees the shell hinge open & sparkle , then launch the letters
    setTimeout(() => {
        startLetterPuzzle();
    },1100);
});