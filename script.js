// DOM ELEMENTS
const promptInput = document.getElementById("prompt");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.querySelector(".clear-btn");
const gallery = document.querySelector(".image-gallery");
const counter = document.querySelector(".label-row span");

const selects = document.querySelectorAll("select");

const sizeSelect = selects[0];
const countSelect = selects[1];

const MAX_CHAR = 1000;

// CHARACTER COUNTER

promptInput.addEventListener("input", updateCounter);

function updateCounter() {

    if (promptInput.value.length > MAX_CHAR) {

        promptInput.value =
            promptInput.value.substring(0, MAX_CHAR);

    }

    counter.textContent =
        `${promptInput.value.length} / ${MAX_CHAR}`;

}
// CLEAR BUTTON

clearBtn.addEventListener("click", clearAll);

function clearAll() {

    promptInput.value = "";

    counter.textContent = `0 / ${MAX_CHAR}`;

    gallery.innerHTML = "";

    promptInput.focus();

}

// BUTTON LOADING

function setLoading(state) {

    generateBtn.disabled = state;

    if (state) {

        generateBtn.innerHTML = `
            <i class="fa-solid fa-spinner fa-spin"></i>
            Generating...
        `;

    }

    else {

        generateBtn.innerHTML = `
            <i class="fa-solid fa-wand-magic-sparkles"></i>
            Generate Image
        `;

    }

}

// GET IMAGE SIZE

function getImageSize() {

    const numbers =
        sizeSelect.value.match(/\d+/g);

    return {

        width: Number(numbers[0]),

        height: Number(numbers[1])

    };

}

// GET IMAGE COUNT

function getImageCount() {

    return parseInt(countSelect.value);

}

// LOADING CARDS

function showLoadingCards(count) {

    gallery.innerHTML = "";

    for (let i = 0; i < count; i++) {

        const card =
            document.createElement("div");

        card.className = "image-card";

        card.innerHTML = `

            <div class="loading-box">

                <i class="fa-solid fa-spinner fa-spin"></i>

                <p>Generating AI Image...</p>

            </div>

        `;

        gallery.appendChild(card);

    }

}

// GENERATE BUTTON

generateBtn.addEventListener(
    "click",
    generateImages
);

async function generateImages() {
    const prompt = promptInput.value.trim();

    if (prompt === "") {
        alert("Please enter image description.");
        promptInput.focus();
        return;
    }

    const size = getImageSize();
    const count = getImageCount();

    setLoading(true);
    showLoadingCards(count);

    const cards = document.querySelectorAll(".image-card");
    for (let i = 0; i < count; i++) {
        const uniqueSeed = Math.floor(Math.random() * 9999999) + (i * 123);

        try {
            await generateSingleImage(
                cards[i],
                prompt,
                size,
                uniqueSeed
            );
        } catch (error) {
            console.error("Error generating image index:", i, error);
        }
    }

    setLoading(false);
}
// GENERATE SINGLE IMAGE (FIXED)

async function generateSingleImage(card, prompt, size, seed) {
    return new Promise((resolve) => {
        const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${size.width}&height=${size.height}&seed=${seed}&nologo=true`;

        const img = new Image();
        img.src = imageUrl;

        img.onload = () => {
            card.innerHTML = `
                <img
                    src="${imageUrl}"
                    class="generated-image"
                    alt="AI Image"
                    onclick="openImage('${imageUrl}')"
                >
                <div class="image-overlay">
                    <span>AI Image</span>
                    <button
                        class="download-btn"
                        onclick="downloadImage('${imageUrl}')">
                        <i class="fa-solid fa-download"></i>
                    </button>
                </div>
            `;
            resolve(); 
        };

        img.onerror = () => {
            card.innerHTML = `
                <div class="loading-box">
                    <i class="fa-solid fa-circle-exclamation"></i>
                    <p>Generation Failed</p>
                    <button class="generate-btn retry-btn">
                        Retry
                    </button>
                </div>
            `;
            
            const retryBtn = card.querySelector(".retry-btn");
            if (retryBtn) {
                retryBtn.addEventListener("click", () => {
                    generateImages();
                });
            }

            resolve();
        };
    });
}

// DOWNLOAD IMAGE

async function downloadImage(url) {

    try {

        const response = await fetch(url);

        const blob = await response.blob();

        const objectURL = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = objectURL;

        link.download = `AI_Image_${Date.now()}.png`;

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(objectURL);

    }

    catch(error){

        window.open(url,"_blank");

    }

}

// OPEN IMAGE

function openImage(url){

    window.open(url,"_blank");

}
promptInput.addEventListener("keydown",(e)=>{

    if(e.ctrlKey && e.key==="Enter"){

        generateImages();
    }
});
// PAGE LOAD

window.addEventListener("load",()=>{

    counter.textContent=`0 / ${MAX_CHAR}`;

});

// CONSOLE MESSAGE

console.log("%cAI Image Generator Ready",
"color:#7c3aed;font-size:18px;font-weight:bold;");
// RANDOM PROMPTS

const samplePrompts = [

    "A futuristic city at sunset",

    "A cute cat wearing sunglasses",

    "A cyberpunk street in Tokyo",

    "A realistic lion in a forest",

    "Astronaut riding a horse on Mars",

    "Beautiful waterfall with rainbow",

    "Ancient temple in the clouds",

    "A dragon flying over mountains",

    "Luxury modern house at night",

    "Neon sports car on rainy road"

];

function randomPrompt(){

    const random = Math.floor(

        Math.random() * samplePrompts.length

    );

    promptInput.value = samplePrompts[random];

    updateCounter();

}
// DOUBLE CLICK FOR RANDOM PROMPT

promptInput.addEventListener("dblclick", () => {

    randomPrompt();

});
// COPY PROMPT

async function copyPrompt(){

    if(promptInput.value.trim()==""){

        alert("Prompt is empty.");

        return;

    }

    try{

        await navigator.clipboard.writeText(

            promptInput.value

        );

        alert("Prompt copied.");

    }

    catch{

        alert("Copy failed.");

    }

}
img.onerror = () => {

    card.innerHTML = `

        <div class="loading-box">

            <i class="fa-solid fa-circle-exclamation"></i>

            <p>Generation Failed</p>

            <button
                class="generate-btn retry-btn">

                Retry

            </button>

        </div>

    `;

    card.querySelector(".retry-btn")

    .addEventListener("click",()=>{

        generateImages();

    });

    resolve();

};
