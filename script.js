// Floating hearts, cats & paw prints
function createFloatingElement() {
    const container = document.getElementById('floating-elements');
    const el = document.createElement('div');
    const items = ['❤️','💕','💖','🐱','😻','🐾','✨','💞'];
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.position = 'absolute';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.bottom = '-80px';
    el.style.fontSize = Math.random() * 40 + 25 + 'px';
    el.style.opacity = Math.random() * 0.8 + 0.3;
    el.style.transition = `all ${Math.random() * 22 + 16}s linear`;
    container.appendChild(el);

    setTimeout(() => {
        el.style.transform = `translateY(-${window.innerHeight + 300}px) rotate(${Math.random() * 900 - 450}deg)`;
    }, 100);
    setTimeout(() => el.remove(), 30000);
}

// Soft particles
function createParticle() {
    const p = document.createElement('div');
    p.textContent = Math.random() > 0.5 ? '💗' : '🐾';
    p.style.position = 'fixed';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = Math.random() * 80 + 'vh';
    p.style.fontSize = '16px';
    p.style.opacity = '0.3';
    document.getElementById('particles').appendChild(p);

    setTimeout(() => {
        p.style.transition = 'all 30s linear';
        p.style.opacity = '0';
        p.style.transform = `translate(${Math.random()*300-150}px, -${Math.random()*400+100}px)`;
    }, 300);
    setTimeout(() => p.remove(), 35000);
}

// Timers
function updateTimers() {
    const birth = new Date('2005-05-11');
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    if (days < 0) { months--; days += 30; }
    if (months < 0) { years--; months += 12; }

    document.getElementById('age-timer').innerHTML = `My Bangaram has blessed this world for <strong>${years} years, ${months} months & ${days} days</strong> ✨`;
const loveStart = new Date('2023-10-03');
const loveDays = Math.floor((now - loveStart) / 86400000);

document.getElementById('days-left').innerHTML =
`We have been in love for <strong>${loveDays} days</strong> 💕`;
}

// Love Meter
let loveLevel = 90;
function increaseLove() {
    if (loveLevel < 100) {
        loveLevel += Math.random() * 2 + 1; // increases slowly (1–3%)
    }

    if (loveLevel > 100) loveLevel = 100;

    document.getElementById('love-fill').style.width = loveLevel + '%';
    document.getElementById('love-percentage').textContent = Math.floor(loveLevel) + '%';

    if (loveLevel >= 100) {
        alert("My love for you is infinite ❤️🐱");
    }

    launchConfetti();
}

// Birthday Cake
function blowCandles() {
    const candles = document.querySelector('.candles');
    const message = document.getElementById('cake-message');
    candles.style.transition = 'all 1.5s';
    candles.style.opacity = '0';
    setTimeout(() => {
        message.classList.remove('hidden');
        launchConfetti();
    }, 800);
}

// Gift Box
function openGift() {
    const box = document.getElementById('gift-box');
    const msg = document.getElementById('gift-message');
    box.style.transition = 'transform 1.2s';
    box.style.transform = 'scale(0.1) rotate(720deg)';
    setTimeout(() => {
        box.style.display = 'none';
        msg.classList.remove('hidden');
        launchConfetti();
    }, 900);
}

// Affirmations (cat themed)
const affirmations = [
    "You are my favorite reason to smile every day 🐱",
    "Your love is sweeter than Chicken Biryani ❤️",
    "I fall in love with you more every time you talk about cats",
    "You make my world complete, my beautiful Bujji",
    "Forever grateful for the day you became mine on 3 Oct 2023"
];

function changeAffirmation() {
    const aff = document.getElementById('affirmation');
    let i = 0;
    setInterval(() => {
        aff.style.opacity = 0;
        setTimeout(() => {
            i = (i + 1) % affirmations.length;
            aff.textContent = `"${affirmations[i]}"`;
            aff.style.opacity = 1;
        }, 700);
    }, 5500);
}

// Kiss & Sparkle
function kissAndSparkle() {
    const title = document.querySelector('.main-title');
    title.style.transform = 'scale(1.4) rotate(15deg)';
    setTimeout(() => title.style.transform = 'scale(1)', 800);
    launchConfetti();
}

// Love Explosion
function bigLoveExplosion() {
    for (let i = 0; i < 3; i++) {
        setTimeout(launchConfetti, i * 400);
    }
}

// Confetti
function launchConfetti() {
    const emojis = ['❤️','💕','🐱','😻','💖','🐾','🎉'];
    for (let i = 0; i < 200; i++) {
        setTimeout(() => {
            const c = document.createElement('div');
            c.textContent = emojis[Math.floor(Math.random()*emojis.length)];
            c.style.position = 'fixed';
            c.style.left = Math.random() * 100 + 'vw';
            c.style.top = '-50px';
            c.style.fontSize = Math.random() * 35 + 20 + 'px';
            c.style.zIndex = '9999';
            document.body.appendChild(c);

            setTimeout(() => {
                c.style.transition = 'all 4s linear';
                c.style.transform = `translateY(${window.innerHeight + 250}px) rotate(${Math.random()*1500}deg)`;
                c.style.opacity = '0';
            }, 50);
            setTimeout(() => c.remove(), 4500);
        }, i * 6);
    }
}

// Initialize everything
window.onload = () => {
    setInterval(createFloatingElement, 250);
    for (let i = 0; i < 35; i++) createFloatingElement();

    setInterval(createParticle, 500);
    for (let i = 0; i < 18; i++) createParticle();

    updateTimers();

    // ✅ SET DEFAULT LOVE METER
    document.getElementById('love-fill').style.width = loveLevel + '%';
    document.getElementById('love-percentage').textContent = loveLevel + '%';

    changeAffirmation();

    const audio = document.getElementById('love-song');

    setTimeout(() => launchConfetti(), 1200);
};
// 💌 Unlock
function unlockLove() {
    const val = document.getElementById('secret-input').value.toLowerCase();
    if (val.includes('bujji') || val.includes('maa')) {
        document.getElementById('secret-message').classList.remove('hidden');
        launchConfetti();
    }
}

// 📸 Slideshow
const photos = ["photo1.jpg","photo2.jpg","photo3.jpg"];
let slide = 0;
setInterval(()=>{
    slide = (slide+1)%photos.length;
    document.getElementById('slideshow').src = photos[slide];
},3000);

// 🎤 Voice
function playVoice(){
    document.getElementById('voice-note').play();
}

// 🐱 Cat Game
setInterval(()=>{
    const cat = document.createElement('div');
    cat.className = 'cat';
    cat.textContent = '🐱';
    cat.style.left = Math.random()*90+'%';
    cat.style.top = Math.random()*150+'px';
    cat.onclick = ()=>{ cat.remove(); launchConfetti(); };
    document.getElementById('cat-area').appendChild(cat);
    setTimeout(()=>cat.remove(),2000);
},1000);

// 💞 Generator
const reasons = [
    "Because you love cats more than me 🥲🐱",
    "Because your smile fixes my day ❤️",
    "Because you are my peace 💖"
];
function generateLove(){
    document.getElementById('love-reason').textContent =
    reasons[Math.floor(Math.random()*reasons.length)];
}

// 🎁 Hidden
function showSurprise(){
    alert("Surprise! Biryani date soon 🍛❤️");
}

// 💛 Gold Mode
function toggleGold(){
    document.body.classList.toggle('gold-mode');
}

// 🎯 Quiz
function quiz(){
    const ans = prompt("What is your favorite food?");
    if(ans.toLowerCase().includes("biryani")){
        alert("Correct ❤️ You win my heart again!");
    } else {
        alert("Wrong 😝 but I still love you!");
    }
}

// ⭐ Wish
function makeWish(){
    document.getElementById('wish-msg').textContent =
    "Your wish will come true 💫 because I’m always with you ❤️";
}

// 🎉 Final
function finalSurprise(){
    launchConfetti();
    alert("I LOVE YOU MORE THAN 3000 TIMES❤️🐱");
}
// IMAGE CLICK → POPUP
const images = document.querySelectorAll('.her-memories img');
const popup = document.getElementById('image-popup');
const popupImg = document.getElementById('popup-img');
const closeBtn = document.getElementById('close-popup');

images.forEach(img => {
    img.addEventListener('click', () => {
        popup.style.display = 'flex';
        popupImg.src = img.src;
        launchHearts(); // extra effect
    });
});

// CLOSE POPUP
closeBtn.onclick = () => popup.style.display = 'none';
popup.onclick = (e) => {
    if (e.target === popup) popup.style.display = 'none';
};

// HEART EFFECT ON CLICK 💕
function launchHearts() {
    const hearts = ['💖','💛','💕','❤️','✨'];
    for (let i = 0; i < 40; i++) {
        const h = document.createElement('div');
        h.textContent = hearts[Math.floor(Math.random()*hearts.length)];
        h.style.position = 'fixed';
        h.style.left = Math.random() * 100 + 'vw';
        h.style.top = '100vh';
        h.style.fontSize = '25px';
        h.style.zIndex = '9999';
        document.body.appendChild(h);

        setTimeout(() => {
            h.style.transition = 'all 3s linear';
            h.style.transform = `translateY(-${window.innerHeight + 200}px)`;
            h.style.opacity = '0';
        }, 50);

        setTimeout(() => h.remove(), 3000);
    }
}