const MESSAGE_WORDS = ["HAPPIEST", "BIRTHDAY", "RIDDHI"]; // ahiya peter, riddhi ,rid aava joiye
const puzzleBoard = document.getElementById("puzzle-board");
const scatteredArea = document.getElementById("scattered-area");
let totalSlots = 0;
let filledSlots = 0;

function startLetterPuzzle() {
    goToStage("stage-puzzle");
    puzzleBoard.innerHTML = "";
    scatteredArea.innerHTML = "";
    totalSlots = 0;
    filledSlots = 0;

    const allLetters = [];

    //1. Build target rows and empty slots
    MESSAGE_WORDS.forEach((Word) => {
        const row = document.createElement("div");
        row.className = "word-row";

        for(const char of Word){
            const slot = document.createElement("div");
            slot.className = "letter-slot";
            slot.dataset.expected = char;
            row.appendChild(slot);

            allLetters.push(char);
            totalSlots++;
        }
        puzzleBoard.appendChild(row);
    });

    //2. shufflr letters and scatter them around screen edges(avoiding center board)
    allLetters.sort(() => Math.random() - 0.5);

    allLetters.forEach((char) => {
        const tile = document.createElement("div");
        tile.className = "scattered-tile";
        tile.textContent = char;

        //Place along top or bottom safe zones so center board stays clear
        const isTopZone = Math.random() > 0.5;
        const x = 8 + Math.random() * 78; //8vw to 86vw
        const y = isTopZone ? 10 + Math.random() * 16 : 72 + Math.random() * 16; //top or bottom band
        const tilt = -20 + Math.random() * 40;

        tile.style.left = `${x}vw` ;
        tile.style.top = `${y}dvh` ;
        tile.style.transform = `rotate(${tilt}deg)`;

        enableTileInteraction(tile, char);
        scatteredArea.appendChild(tile);
    });
}

//3. support both mobile drag-and-drop and instant tap-to-place
function enableTileInteraction(tile, char){
    let isDragging = false;
    let moved = false;
    let offsetX = 0;
    let offsetY = 0;

    tile.addEventListener("pointerdown", (e) => {
        isDragging = true;
        moved = false;
        tile.setPointerCapture(e.pointerId);
        const rect = tile.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
    });


tile.addEventListener("pointermove", (e) => {
    if(!isDragging) return;
    moved = true;
    tile.style.left = `${e.clientX - offsetX}px`;
    tile.style.top = `${e.clientY - offsetY}px`;
});

tile.addEventListener("pointerup", (e) => {
    if(!isDragging) return;
    isDragging = false;
    tile.releasePointerCapture(e.pointerId);

    //if she just tapped it withoit dragging, auto-place into first matching empty slot!
    if(!moved) {
        const matchingSlot = document.querySelector(
            `.letter-slot:not(.filled)[data-expected="${char}"]`
        );
        if(matchingSlot) lockLetterIntoSlot(tile, matchingSlot, char);
        return;
    }

    //otherwise check if she dragged it over any matching empty slot
    const tileRect = tile.getBoundingClientRect();
    const centerX = tileRect.left + tileRect.width / 2;
    const centerY = tileRect.top + tileRect.height / 2;

    const emptyMatchingSlots = document.querySelectorAll(
        `.letter-slot:not(.filled)[data-expected="${char}"]`
    );

    for(const slot of emptyMatchingSlots) {
        const sRect = slot.getBoundingClientRect();
        if(
            centerX >= sRect.left -15 &&
            centerX <= sRect.right+ 15 &&
            centerY >= sRect.top - 15 &&
            centerY <= sRect.bottom + 15
        ) {
            lockLetterIntoSlot(tile, slot, char);
            break;
            }
        }
    });
}


function lockLetterIntoSlot(tile, slot, char) {
    slot.textContent = char;
    slot.classList.add("filled");
    tile.remove();
    filledSlots++;

    //check if all letters are solved
    if(filledSlots === totalSlots) {
        puzzleBoard.classList.add("solved");
        setTimeout(() => {
            startCakeStage();
        }, 1500);
    }
}


//font and fonr-weight needs to be fixed

