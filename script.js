const song1 = document.getElementById("song1");
const song2 = document.getElementById("song2");
const shayariBtn = document.getElementById("shayariBtn");
const unlockBtn = document.getElementById("unlockBtn");
const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const heartContainer = document.getElementById("heartBackground");

/* Floating Hearts */
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (14 + Math.random() * 18) + "px";
    heart.style.animationDuration = (8 + Math.random() * 6) + "s";
    heartContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 20000);
}
setInterval(createHeart, 450);

/* Shayari */
const shayariList = [
    "Teri baahon mein sukoon milta hai,\nDil ko jeene ka junoon milta hai,\nJab tu paas hoti hai mere,\nHar pal mein ek naya noor milta hai.",
    "Teri muskaan meri pehchaan ban gayi,\nTeri khushi meri jaan ban gayi,\nKitna pyaar hai tujhse kaise batayein,\nTu meri zindagi ka armaan ban gayi. 💕",
    "Teri yaadon ka diya jalta rehta hai,\nDil har pal tujhse milta rehta hai,\nChahe dooriyan kitni bhi ho darmiyaan,\nYeh pyaar kabhi kam nahi hota rehta hai.",
    "Chand se bhi haseen chehra tera,\nDil ko chhoo jaaye lehja tera,\nRab se bas itni si iltija hai,\nHar janam mile saath tera. ✨",
    "Teri aankhon mein khud ko paaya hai,\nHar khwab mein tujhe sajaya hai,\nTere bina adhoora sa hoon main,\nTune hi mujhe jeena sikhaya hai. ❤️",
    "Ishq tera meri aadat ban gaya,\nTu meri chahat, meri ibadat ban gaya,\nHar pal bas tera hi khayal rehta hai,\nTu meri zindagi ki zarurat ban gaya.",
    "Tere naam se shuru meri kahani hai,\nTu hi meri sabse badi nishani hai,\nTujhse hi hai meri har khushi,\nTu hi meri duniya suhani hai. 💖",
    "Teri hansi se mehke yeh jahaan,\nTere bina sab lage veeraan,\nDil chahta hai bas itna sa,\nHar pal rahe tu mere paas yahaan.",
    "Tujhse hi meri subah hoti hai,\nTujhse hi meri shaam hoti hai,\nJahan dekhu bas tu hi tu hai,\nTujhse hi meri pehchaan hoti hai.",
    "Dil ki har dhadkan tera naam le,\nHar dua mein tera hi zikr rahe,\nMile har janam tera hi saath,\nBas itni si meri takdeer rahe. 💞"
];

shayariBtn.addEventListener("click", () => {
    song1.play();
    unlockBtn.classList.remove("hidden");
    const container = document.getElementById("shayariContainer");
    container.innerHTML = "";
    shayariList.forEach(text => {
        const div = document.createElement("div");
        div.className = "shayari";
        div.innerText = text;
        div.style.left = Math.random() * 80 + "vw";
        div.style.top = Math.random() * 70 + "vh";
        container.appendChild(div);
    });
});

/* Unlock Screen */
unlockBtn.addEventListener("click", () => {
    song1.pause();
    song2.play();
    screen1.classList.add("hidden");
    screen2.classList.remove("hidden");
    typePoetry();
});

/* Poetry Typing */
const poetryContent = `
Tum meri chahat, tum meri jaan ho,
Har dhadkan ka bas ek hi armaan ho,
Duniya chahe samjhe ya na samjhe,
Mere liye tum hi meri pehchaan ho.

Tumhari aankhon ka jo nasha hai,
Woh har jaam se zyada gehra hai,
Ek baar jo dil mein utar jaaye,
Phir har raasta tum tak hi thehra hai.

Tum door jao toh saansein ruk si jaati hain,
Raaton ki neendein bhi chhut si jaati hain,
Sach kahun toh darr lagta hai mujhe,
Kahin meri duniya tumse toot si jaati hai.

Main tumhe sirf pyaar nahi karta,
Main tumpe apni rooh vaar deta hoon,
Jo likha hai meri taqdeer mein,
Woh har lafz tumhare naam kar deta hoon.

Agar kabhi waqt humein aazmaaye,
Ya kismat humse rooth jaaye,
Yaad rakhna ek baat hamesha —
Mera pyaar kabhi kam na ho paaye. ❤️
`;

function typePoetry() {
    const element = document.getElementById("poetryText");
    const photoBtn = document.getElementById("photoBtn");
    let i = 0;

    function typing() {
        if (i < poetryContent.length) {
            element.innerHTML += poetryContent.charAt(i);
            i++;
            setTimeout(typing, 30);
        } else {
            photoBtn.classList.remove("hidden");
        }
    }
    typing();
}

/* Photo Quotes */
const photoQuotes = [
    "Every moment with you feels like a beautiful dream come true. 💕",
    "Your smile lights up my world brighter than any star. ✨",
    "In your eyes, I found my home, my peace, my everything. ❤️",
    "You are the melody my heart has been searching for. 💖",
    "With you, every day feels like Valentine's Day. 💞",
    "You are my today and all of my tomorrows. 💗"
];

/* Show Gallery */
const photoBtn = document.getElementById("photoBtn");
const photoGallery = document.getElementById("photoGallery");

photoBtn.addEventListener("click", () => {
    photoGallery.classList.remove("hidden");
    photoGallery.style.display = "flex";
    
    // Populate quotes on each photo card
    const memoryCards = document.querySelectorAll(".memory-card");
    memoryCards.forEach((card, index) => {
        const quoteText = card.querySelector(".quote-text");
        if (quoteText && photoQuotes[index]) {
            quoteText.textContent = photoQuotes[index];
        }
    });
});
