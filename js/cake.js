const cakeContainer = document.getElementById("cake-container");
const cakePrompt = document.getElementById("cake-prompt");
const micBtn = document.getElementById("mic-btn");

let candlesBlown = false;
let audioContext = null;
let micStream = null;

function startCakeStage() {
    goToStage("stage-cake");
}

//1. Extinguish candles &triggers darh ocean + yellow overhead spotlight
function blowOutCandles() {
    if(candlesBlown) return;
    candlesBlown = true;

    cakeContainer.classList.add("blown-out");
    cakePrompt.textContent = "Wish made! ";
    micBtn.style.opacity = "0";
    micBtn.style.pointerEvents = "none";

    //stop microphone stream cleanly if it was active
    if(micStream) {
        micStream.getTracks().forEach((track) => track.stop()); 
    }

    //step A: Dim the ocean into twilight/night after 0.6s
    setTimeout(() => {
        document.body.classList.add("night-mode");
    },600);

    setTimeout(() => {
        document.body.classList.add("spotlight-on");
        startMemoryLane();
    }, 2200);
}

//2. tap/click fallback on cake
cakeContainer.addEventListener('click', blowOutCandles);

//3. web audio API microphone blow direction
micBtn.addEventListener("click", async () => {
    try {
        micStream = await navigator.mediaDevices.getUserMedia({audio: true});
        micBtn.textContent = "Blow into your mic now!";

        audioContext = new (window.AudioContext)();
        const source = audioContext.createMediaStreamSource(micStream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        function detectBlow() {
            if(candlesBlown) return;

            analyser.getByteFrequencyData(dataArray);
            //calculate average volume across frequencies
            let sum = 0;
            for(let i = 0; i < dataArray.length; i++){
                sum += dataArray[i];
            }
            const averageVolume = sum/ dataArray.length;

            //Treshold ~55 catches a steady breath blow without triggering on quiet room noise
            if(averageVolume > 55) {
                blowOutCandles();
                return;
            }
            requestAnimationFrame(detectBlow);
        } 
        detectBlow();
    } catch(err) {
        micBtn.textContent = "Tap the candles to blow them out!";
    }
});