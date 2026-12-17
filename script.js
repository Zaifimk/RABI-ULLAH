/* ========================================================================
 * COPYRIGHT NOTICE & INTELLECTUAL PROPERTY RIGHTS
 * ========================================================================
 * Copyright (c) 2026 RABI ULLAH. All Rights Reserved.
 * 
 * This code and website design are the exclusive property of ZAIFI MK.
 * Unauthorized copying, modification, distribution, or customization of 
 * this file, via any medium, is strictly prohibited.
 * 
 * Authorized Customization Contact: RABI ULLAH
 * ======================================================================== */

/* ==========================================
   CONFIG & INSTANT PRELOAD CACHE
   ========================================== */
const PRELOAD_IMAGES = [
    'images/bg-welcome.jpg',
    'images/flowers1.png',
    'images/teddy1.png',
    'images/cake1.png',
    'images/ring1.png',
    'images/profile.jpg'
];

PRELOAD_IMAGES.forEach(src => {
    const img = new Image();
    img.src = src;
});

const CONFIG = {
    senderName: "RABI ULLAH",          
    receiverName: "Early wulan sifitri",       
    
    // Welcome Page Text
    welcomeText: "I planned a little digital surprise just for you. Are you ready?",
    
    // Special Letter Text
    letterText: "Dear Early wulan sifitri,\n\nHappy Birthday Early wulan sifitri! ❤️🎉 \nHappy birthday my love,Happy birthday my sunshine, my moon, my girlfriend my princess, my light, my peace, my bestfriend, my lily,my everything happy birthday my love today you turn one year old 19 years of shining and smiling it's not just the birthday it's the day when the most special person in my life came into the world  you make ordinary moment look so special On your special day I pray Allah gives you a long, healthy happy life lots of success and all the dreams you have in your heart and I pray I get to celebrateee every birthday with you  forever  and keep annoying you . i loveee you soooo soooo much enjoy your special day my love once again my love you are sooooooo special and soooooooo beautiful just keep smiling my love no matter what happens you should just smile from your hear❤️🎂\n\nWish from RABI ULLAH",
    
    // 4 GIFTS DATA
    giftsData: {
        flowers: {
            previewImg: 'images/flowers.png',
            wishText: "Wishing you a day as bright, colorful, and fresh as these beautiful flowers! May your life always bloom with happiness and grace. 🌸💐",
            image: 'images/flowers1.png'
        },
        teddy: {
            previewImg: 'images/teddy.png',
            wishText: "Sending you the warmest and softest teddy hugs! May you always feel cherished, comfortable, and loved today and forever. 🧸❤️",
            image: 'images/teddy1.png'
        },
        cake: {
            previewImg: 'images/cake.png',
            wishText: "May your birthday be as sweet, joyous, and delightful as a delicious cake! Here’s to a year filled with wonderful celebrations! 🎂✨",
            image: 'images/cake1.png'
        },
        ring: {
            previewImg: 'images/ring.png',
            wishText: "Like a precious diamond ring, may your sparkle never fade. Wishing you everlasting happiness and an unbeatable bond of love! 💍💎",
            image: 'images/ring1.png'
        }
    }
};

let selectedGiftType = null;

/* ==========================================
   DOM ELEMENTS & INITIALIZATION
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Inject Receiver & Sender Names
    document.querySelectorAll('.receiver-name').forEach(el => el.textContent = CONFIG.receiverName);
    document.querySelectorAll('.sender-name').forEach(el => el.textContent = CONFIG.senderName);
    
    // Stars & Balloons Effect
    createStars();
    createBalloons('welcome-balloons', 10);
    
    // Welcome Typewriter Effect
    const welcomeEl = document.getElementById('welcome-text');
    if (welcomeEl) {
        typeWriter(welcomeEl, CONFIG.welcomeText, 40);
    }

    // ==========================================
    // 1. 5-SECOND COUNTDOWN & OPEN SURPRISE FIX
    // ==========================================
    let count = 5;
    const bigNumElement = document.getElementById("big-number");
    const btnUnlock = document.getElementById("btn-unlock");
    const secCountdown = document.getElementById('sec-countdown');
    const secWelcome = document.getElementById('sec-welcome');

    const countdownInterval = setInterval(() => {
        count--;
        
        if (bigNumElement) {
            bigNumElement.style.animation = 'none';
            bigNumElement.offsetHeight; /* Trigger Reflow */
            
            if (count > 0) {
                bigNumElement.innerText = count;
                bigNumElement.style.animation = "neon3DPulse 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            } else {
                bigNumElement.innerText = "🎉";
                bigNumElement.style.animation = "neon3DPulse 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            }
        }

        if (count <= 0) {
            clearInterval(countdownInterval);
            
            if (btnUnlock) {
                btnUnlock.disabled = false;
                btnUnlock.removeAttribute("disabled");
                btnUnlock.innerText = "🔓 Open Surprise ✨";
                btnUnlock.style.cursor = "pointer";
                btnUnlock.style.pointerEvents = "auto";
                btnUnlock.classList.add("active");
            }
        }
    }, 1000);

    // OPEN SURPRISE CLICK HANDLER
    if (btnUnlock) {
        btnUnlock.addEventListener("click", function (e) {
            e.preventDefault();
            
            if (!this.hasAttribute("disabled")) {
                if (secCountdown) {
                    secCountdown.classList.remove('active');
                    secCountdown.classList.add('hidden');
                    secCountdown.style.display = 'none';
                }

                if (secWelcome) {
                    secWelcome.classList.remove('hidden');
                    secWelcome.classList.add('active');
                    secWelcome.style.display = 'flex';
                }
            }
        });
    }

    // ==========================================
    // 2. WELCOME -> GIFT PAGE
    // ==========================================
    const btnStart = document.getElementById('btn-start');
    const secGift = document.getElementById('sec-gift');
    const bgMusic = document.getElementById('bg-music');

    if (btnStart) {
        btnStart.addEventListener('click', () => {
            if (bgMusic) {
                bgMusic.volume = 0.5;
                bgMusic.play().catch(e => console.log("Music play deferred/blocked:", e));
            }
            
            if (secWelcome) {
                secWelcome.classList.remove('active');
                secWelcome.classList.add('hidden');
                secWelcome.style.display = 'none';
            }

            if (secGift) {
                secGift.classList.remove('hidden');
                secGift.classList.add('active');
                secGift.style.display = 'flex';
            }
        });
    }

    // ==========================================
    // 3. 3D GIFT BOX OPENING
    // ==========================================
    const giftBox = document.getElementById('the-gift');
    const btnToSelection = document.getElementById('btn-to-selection');

    if (giftBox) {
        giftBox.addEventListener('click', function() {
            if (this.classList.contains('open')) return;

            this.classList.add('shake');
            
            setTimeout(() => {
                this.classList.remove('shake');
                this.classList.add('open');
                createConfetti(80);
                
                setTimeout(() => {
                    if (btnToSelection) btnToSelection.classList.remove('hidden');
                }, 1000);
            }, 1200);
        });
    }

    // Gift -> Selection Page
    const secSelection = document.getElementById('sec-selection');
    if (btnToSelection) {
        btnToSelection.addEventListener('click', () => {
            switchSection(secGift, secSelection);
        });
    }

    // ==========================================
    // 4. GIFT SELECTION CARDS
    // ==========================================
    const giftCards = document.querySelectorAll('.gift-card');
    const giftDisplay = document.getElementById('gift-display');
    const giftImg = document.getElementById('gift-image');
    const selectionError = document.getElementById('selection-error');

    giftCards.forEach(card => {
        card.addEventListener('click', function() {
            giftCards.forEach(c => c.classList.remove('active-card'));
            this.classList.add('active-card');
            
            selectedGiftType = this.getAttribute('data-gift');
            const giftObj = CONFIG.giftsData[selectedGiftType];
            
            if (selectionError) selectionError.style.display = 'none';
            
            if (giftImg && giftObj && giftObj.previewImg) {
                giftImg.src = giftObj.previewImg;
                giftImg.style.display = 'block';
            }
            if (giftDisplay) giftDisplay.classList.remove('hidden');
        });
    });

    // Selection -> Wishes Page
    const btnToWishes = document.getElementById('btn-to-wishes');
    const secWishes = document.getElementById('sec-wishes');
    
    if (btnToWishes) {
        btnToWishes.addEventListener('click', function() {
            if (!selectedGiftType) {
                if (selectionError) selectionError.style.display = 'block';
                this.classList.add('shake');
                setTimeout(() => this.classList.remove('shake'), 600);
                return;
            }

            switchSection(secSelection, secWishes, () => {
                const wishesEl = document.getElementById('wishes-paragraph');
                const currentGiftData = CONFIG.giftsData[selectedGiftType];
                
                if (wishesEl && currentGiftData) {
                    typeWriter(wishesEl, currentGiftData.wishText, 35);
                }
                
                const imgEl = document.getElementById('slideshow-img');
                if (imgEl && currentGiftData && currentGiftData.image) {
                    imgEl.src = currentGiftData.image;
                    imgEl.style.opacity = 1;
                }

                createBalloons('effects-container', 15);
            });
        });
    }

    // ==========================================
    // 5. WISHES -> SPECIAL LETTER
    // ==========================================
    const btnToSpecial = document.getElementById('btn-to-special');
    const secLetter = document.getElementById('sec-letter');

    if (btnToSpecial) {
        btnToSpecial.addEventListener('click', () => {
            switchSection(secWishes, secLetter);
        });
    }

    // Envelope & Letter Click Logic
    const envelope = document.getElementById('envelope');
    const letterCard = document.getElementById('letter-card');
    const specialLetterText = document.getElementById('special-letter-text');
    const btnToFinale = document.getElementById('btn-to-finale');
    let letterOpened = false;

    if (envelope) {
        envelope.addEventListener('click', () => {
            if (letterOpened) return;
            letterOpened = true;
            
            if (letterCard) letterCard.classList.remove('hidden');
            if (specialLetterText) {
                typeWriter(specialLetterText, CONFIG.letterText, 35, () => {
                    if (btnToFinale) btnToFinale.classList.remove('hidden');
                    if (letterCard) letterCard.scrollTop = letterCard.scrollHeight;
                }, letterCard);
            }
        });
    }

    // ==========================================
    // 6. LETTER -> GRAND FINALE & REPLAY
    // ==========================================
    const secFinale = document.getElementById('sec-finale');

    if (btnToFinale) {
        btnToFinale.addEventListener('click', () => {
            switchSection(secLetter, secFinale, () => {
                triggerFireworks(); 
            });
        });
    }

    const btnReplay = document.getElementById('btn-replay');
    if (btnReplay) {
        btnReplay.addEventListener('click', () => {
            location.reload(); 
        });
    }
});

/* ==========================================
   HELPER FUNCTIONS
   ========================================== */
function typeWriter(element, text, speed, callback, containerToScroll = null) {
    if (!element) return;
    element.innerHTML = '';
    let i = 0;
    function type() {
        if (i < text.length) {
            if (text.charAt(i) === '\n') {
                element.innerHTML += '<br>';
            } else {
                element.innerHTML += text.charAt(i);
            }
            
            if (containerToScroll) {
                containerToScroll.scrollTop = containerToScroll.scrollHeight;
            }

            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

function switchSection(hideSec, showSec, callback) {
    if (!hideSec || !showSec) return;
    
    hideSec.classList.remove('active');
    hideSec.classList.add('hidden');
    
    setTimeout(() => {
        showSec.classList.remove('hidden');
        showSec.classList.add('active');
        if (callback) callback();
    }, 800);
}

function createStars() {
    const container = document.getElementById('stars-bg');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 40; i++) {
        let star = document.createElement('div');
        star.className = 'star';
        star.style.width = (Math.random() * 3 + 1) + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(star);
    }
}

function createBalloons(containerId, count) {
    const container = document.getElementById(containerId) || document.getElementById('effects-container');
    if (!container) return;
    const colors = ['#ff6b81', '#ff4757', '#7bed9f', '#70a1ff', '#eccc68'];
    
    for (let i = 0; i < count; i++) {
        let balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.style.left = Math.random() * 90 + 'vw';
        balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.animationDuration = (Math.random() * 5 + 7) + 's';
        balloon.style.animationDelay = (Math.random() * 3) + 's';
        container.appendChild(balloon);
    }
}

function createConfetti(count) {
    const container = document.getElementById('effects-container');
    if (!container) return;
    const colors = ['#f1c40f', '#e74c3c', '#9b59b6', '#2ecc71', '#3498db'];
    
    for (let i = 0; i < count; i++) {
        let conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(conf);
        
        setTimeout(() => conf.remove(), 4000);
    }
}

function triggerFireworks() {
    const container = document.getElementById('effects-container');
    if (!container) return;

    for (let i = 0; i < 50; i++) {
        let particle = document.createElement('div');
        particle.innerHTML = ['🎉', '✨', '💖', '🎂', '🌸'][Math.floor(Math.random() * 5)];
        particle.style.position = 'fixed';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = '-50px';
        particle.style.fontSize = (Math.random() * 20 + 20) + 'px';
        particle.style.zIndex = '999';
        particle.style.transition = `transform ${Math.random() * 3 + 2}s linear, opacity ${Math.random() * 3 + 2}s linear`;
        
        container.appendChild(particle);

        setTimeout(() => {
            particle.style.transform = `translateY(105vh) rotate(${Math.random() * 360}deg)`;
            particle.style.opacity = '0';
        }, 100);

        setTimeout(() => {
            particle.remove();
        }, 5000);
    }
}

/* ==========================================
   CODE PROTECTION & ANTI-INSPECT
   ========================================== */
document.addEventListener('contextmenu', (e) => e.preventDefault());

document.addEventListener('keydown', (e) => {
    if (e.key === 'F12') e.preventDefault();
    if (e.ctrlKey && (e.key === 'u' || e.key === 'U')) e.preventDefault();
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) e.preventDefault();
    if (e.ctrlKey && (e.key === 's' || e.key === 'S')) e.preventDefault();
});

document.addEventListener('selectstart', (e) => e.preventDefault());
document.addEventListener('copy', (e) => e.preventDefault());