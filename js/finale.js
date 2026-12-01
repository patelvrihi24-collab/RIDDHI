const LANE_1_MEMORIES = [
    {src: "assests/images/1.jpeg", caption: "Unparalled Beauty!"},
    {src: "assests/images/2.jpeg", caption: "mine"},
    {src: "assests/images/3.jpeg", caption: "Aesthetic Huhh!"},
    {src: "assests/images/4.jpeg", caption: "Even prettier!!"},
];

const LANE_2_MEMORIES = [
    {src: "assests/images/5.jpeg", caption: "Ahhhh"},
    {src: "assests/images/6.jpeg", caption: "MINE"},
    {src: "assests/images/7.jpeg", caption: "PRECIOUS"},
    {src: "assests/images/8.jpeg", caption: "Innocent"},
];

const lane1 = document.getElementById("lane-1");
const lane2 = document.getElementById("lane-2");
const toLetterBtn = document.getElementById("to-letter-btn");
const envelopeWrapper = document.getElementById("envelope-wrapper");
const envelope = document.getElementById("envelope");
const letterPaper = document.getElementById("letter-paper");
const revealPsBtn = document.getElementById("reveal-ps-btn");
const psText = document.getElementById("ps-text");

function populateLane(container, items){
    container.innerHTML = "";
    //Duplicate array once so the CSS marqueeloops seamlessly
    [...items, ...items].forEach((items)=> {
        const card = document.createElement("div");
        card.className = "polaroid";
        card.innerHTML = `
        <img src="${items.src}" alt = "${items.caption}" loading = "lazy">
        <span>${items.caption}</span>
        `;
        container.appendChild(card);
    });
}

function startMemoryLane() {
    populateLane(lane1, LANE_1_MEMORIES);
    populateLane(lane2, LANE_2_MEMORIES);
    goToStage("stage-memory");
}

//transition from memory lane to the sealed envelope
toLetterBtn.addEventListener("click", () => {
    goToStage("stage-letter");
});

//open 3D envelope & expand heartfelt letter
envelope.addEventListener("click", ()=> {
    if(envelope.classList.contains("opened")) return;
    envelope.classList.add("opened");

    setTimeout(()=> {
        envelopeWrapper.classList.add("fade-away");
        letterPaper.classList.remove("hidden");
    },950);
});

//reveal the witty ps
revealPsBtn.addEventListener("click", ()=> {
    psText.classList.remove("hidden");
    revealPsBtn.style.display = "none";
});