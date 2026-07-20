
    <script>
        // 1. Music Playback Controls
        let isMusicPlaying = false;
        const audioFile = document.getElementById("squad-song");

        function toggleMusicPlayback() {
            const toggleBtn = document.getElementById("music-toggle-btn");
            const musicIcon = document.getElementById("music-icon");
            const statusLabel = document.getElementById("music-status");
            const trackLabel = document.getElementById("music-track");

            if (!audioFile) return;

            if (isMusicPlaying) {
                audioFile.pause();
                isMusicPlaying = false;
                musicIcon.className = "fa-solid fa-play text-sm pl-0.5";
                toggleBtn.classList.remove("spin-slow");
                statusLabel.innerText = "Music: OFF 🎵";
                trackLabel.innerText = "Click to play track";
            } else {
                audioFile.play().then(() => {
                    isMusicPlaying = true;
                    musicIcon.className = "fa-solid fa-pause text-sm";
                    toggleBtn.classList.add("spin-slow");
                    statusLabel.innerText = "Music: ON 💜";
                    trackLabel.innerText = "Playing Sweet Vibes...";
                }).catch(e => {
                    console.log("Audio failed to load:", e);
                });
            }
        }

        // 2. Interactive Polaroid Scrapbook Slide Logic
        let activeZIndex = 4; // Tracks the highest z-index

        function slideNextMemory() {
            const deck = document.getElementById("polaroidDeck");
            const cards = deck.getElementsByClassName("polaroid-card");
            if (cards.length === 0) return;

            // Find the topmost card (with the highest z-index)
            let topmostCard = null;
            let highestZ = -999;
            for (let card of cards) {
                let z = parseInt(card.style.zIndex) || 0;
                if (z > highestZ) {
                    highestZ = z;
                    topmostCard = card;
                }
            }

            if (topmostCard) {
                // Apply a slide-out transition
                topmostCard.style.transform = "translateX(320px) rotate(15deg) scale(0.9)";
                topmostCard.style.opacity = "0";

                // Play soft pop sound
                playNostalgiaPop();

                // Once slide-out transition finishes, send it to the bottom
                setTimeout(() => {
                    // Update z-indexes: decrement everything, set the slid card to the lowest (1)
                    for (let card of cards) {
                        let currentZ = parseInt(card.style.zIndex) || 0;
                        if (card !== topmostCard) {
                            card.style.zIndex = currentZ + 1;
                        } else {
                            card.style.zIndex = 1;
                        }
                    }

                    // Reset positioning and rotation of the slide-out card gracefully
                    const randRotate = (Math.random() * 8 - 4).toFixed(1); // random rotate between -4 and 4 deg
                    topmostCard.style.transform = `rotate(${randRotate}deg) scale(1)`;
                    topmostCard.style.opacity = "1";
                }, 500);
            }
        }

        // 3. Nostalgia "Remember When" Generator
        const nostalgiaPrompts = [
            "\"Remember when we laughed so hard in a super quiet place and everyone turned to look at us?\" 🤫😹",
            "\"Remember when we had a chika session that started with 'light talk' but ended up as a deep talk at 3 AM?\" ☕💜",
            "\"Remember when we went on that spontaneous food trip because one of us got bored?\" 🍟🚙",
            "\"Remember when we saw an old picture of ourselves and got embarrassed by our old outfit choices?\" 💀🎀",
            "\"Remember when we promised that no matter where life takes us, we will always have each other's back?\" 💫🌸",
            "\"Remember when we spent hours just talking about our future dreams and where we'd travel together?\" ✈️🪐",
            "\"Remember when we sent each other brainrot memes during stressful classes just to survive the day?\" 🧸🤡"
        ];

        function generateNostalgia() {
            const box = document.getElementById("nostalgia-box");
            const currentText = box.innerText;
            
            // Filter out the current text to avoid repeating it back-to-back
            const filteredPrompts = nostalgiaPrompts.filter(p => p !== currentText);
            const randomMsg = filteredPrompts[Math.floor(Math.random() * filteredPrompts.length)];
            
            box.innerText = randomMsg;
            playNostalgiaPop();
        }

        // 4. Synthesized soft bubble pop audio (Web Audio API)
        function playNostalgiaPop() {
            try {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(400, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.12);
                gain.gain.setValueAtTime(0.1, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start();
                osc.stop(ctx.currentTime + 0.12);
            } catch (e) {}
        }

        // 5. Spawns interactive floating elements when clicking empty spaces
        document.addEventListener('click', function(e) {
            // Prevent spawning when clicking buttons, polaroids or widgets
            if (e.target.closest('button') || e.target.closest('.polaroid-card') || e.target.closest('#music-player-widget')) {
                return;
            }
            
            const emojis = ['💜', '💖', '✨', '🌸', '🎀', '🎈', '🪐', '💫'];
            const randEmoji = emojis[Math.floor(Math.random() * emojis.length)];
            
            const heart = document.createElement('span');
            heart.className = 'floating-heart text-2xl';
            heart.style.left = (e.clientX - 12) + 'px';
            heart.style.top = (e.clientY - 12) + 'px';
            heart.innerText = randEmoji;
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 1800);
        });
    </script>