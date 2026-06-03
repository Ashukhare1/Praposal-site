document.addEventListener('DOMContentLoaded', function() {
    // Background and loading setup
    const loadingOverlay = document.getElementById('loadingOverlay');
    const container = document.querySelector('.container');
    const revealBtn = document.getElementById('revealBtn');
    const specialBtn = document.getElementById('specialBtn');
    const heart = document.getElementById('heart');
    const musicBtn = document.getElementById('musicBtn');
    const nameModal = document.getElementById('nameModal');
    const closeModal = document.getElementById('closeModal');
    const nameInput = document.getElementById('nameInput'); // This ID is correct based on your HTML
    const submitName = document.getElementById('submitName');
    const messageModal = document.getElementById('messageModal');
    const closeMessageModal = document.getElementById('closeMessageModal');
    const personalMessage = document.getElementById('personalMessage');
    const loveButton = document.getElementById('loveButton');
    const countdownContainer = document.getElementById('countdownContainer');
    const countdown = document.getElementById('countdown');
    const polaroid = document.getElementById('polaroid');
    const Frame = document.querySelector('.frame');
    const heading = document.querySelector('h1');
    const subtitle = document.querySelector('.subtitle');
    const btnContainer = document.querySelector('.btn-container');
    
    // Custom cursor setup
    const customCursor = document.getElementById('customCursor');
    const innerCursor = document.getElementById('innerCursor');
    
    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';
        innerCursor.style.left = e.clientX + 'px';
        innerCursor.style.top = e.clientY + 'px';
    });
    
    document.addEventListener('mousedown', () => {
        customCursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
        innerCursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });
    
    document.addEventListener('mouseup', () => {
        customCursor.style.transform = 'translate(-50%, -50%) scale(1)';
        innerCursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
    
    // Hover effect for buttons
    const buttons = document.querySelectorAll('.btn, .music-btn, .modal-btn, .close-modal');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            customCursor.style.width = '40px';
            customCursor.style.height = '40px';
            customCursor.style.borderColor = '#4de8ff';
            customCursor.style.boxShadow = '0 0 20px #4de8ff';
            innerCursor.style.background = '#4de8ff';
        });
        
        button.addEventListener('mouseleave', () => {
            customCursor.style.width = '20px';
            customCursor.style.height = '20px';
            customCursor.style.borderColor = '#ff2d75';
            customCursor.style.boxShadow = '0 0 15px #ff2d75';
            innerCursor.style.background = '#ff2d75';
        });
    });
    
    // Get the audio element from HTML
    const audio = document.getElementById('backgroundMusic'); 

    // Simulate loading
    setTimeout(() => {
        gsap.to(loadingOverlay, {
            opacity: 0,
            duration: 1,
            delay: 1, // Stay for 1 second
            onComplete: () => {
                loadingOverlay.style.display = 'none';
                
                // Show nameModal immediately after loading is complete
                nameModal.style.display = 'flex';
                gsap.fromTo(nameModal, { opacity: 0 }, { opacity: 1, duration: 0.5 });
                gsap.fromTo(nameModal.querySelector('.modal-content'), {
                    y: -100,
                    opacity: 0
                }, {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    ease: "back.out(1.7)"
                });
                
                // Initial animations for main content (will be hidden until 'yes' is typed)
                // These are now only for initial setup, their visibility will be controlled later
                gsap.set([heading, subtitle, btnContainer], { opacity: 0, display: 'none' });
                gsap.to(musicBtn, { opacity: 1, duration: 1, delay: 0.5 });
                gsap.to(Frame, { opacity: 1, duration: 1, delay: 1 });
            }
        });
    }, 2000); // Initial delay for loading overlay
    
    // Close name modal (if user clicks 'x')
    closeModal.addEventListener('click', () => {
        gsap.to(nameModal.querySelector('.modal-content'), {
            y: 100,
            opacity: 0,
            duration: 0.5,
            ease: "back.in(1.7)",
            onComplete: () => {
                nameModal.style.display = 'none';
                terminateProgram(); // Terminate if modal is closed
            }
        });
    });
    
    // Handle user input for 'yes' or 'no'
    submitName.addEventListener('click', () => {
        const userInput = nameInput.value.trim().toLowerCase();
        
        if (userInput === 'yes') {
            gsap.to(nameModal.querySelector('.modal-content'), {
                y: 100,
                opacity: 0,
                duration: 0.5,
                ease: "back.in(1.7)",
                onComplete: () => {
                    nameModal.style.display = 'none';
                    
                    // Make main content visible and animate it in
                    gsap.to([heading, subtitle, btnContainer], {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: "power2.out",
                        onStart: () => {
                            heading.style.display = 'block';
                            subtitle.style.display = 'block';
                            btnContainer.style.display = 'flex';
                        }
                    });

                    // Auto-play music
                    const playPromise = audio.play();
                    if (playPromise !== undefined) {
                        playPromise.then(() => {
                            musicBtn.classList.add('playing');
                            musicBtn.textContent = '♫';
                        }).catch(error => {
                            console.error('Music auto-play failed:', error);
                            // Inform user to click if autoplay failed
                            const musicPrompt = document.createElement('div');
                            musicPrompt.style.cssText = `
                                position: fixed;
                                top: 50%;
                                left: 50%;
                                transform: translate(-50%, -50%);
                                background-color: rgba(77, 232, 255, 0.9);
                                color: #050711;
                                padding: 15px;
                                border-radius: 8px;
                                z-index: 1001;
                                font-size: 1rem;
                                box-shadow: 0 0 15px rgba(77, 232, 255, 0.7);
                                text-align: center;
                            `;
                            musicPrompt.textContent = "Music autoplay blocked. Click the ♪ button to play!";
                            document.body.appendChild(musicPrompt);
                            gsap.fromTo(musicPrompt, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
                            setTimeout(() => {
                                gsap.to(musicPrompt, { opacity: 0, y: -20, duration: 0.5, onComplete: () => {
                                    if (document.body.contains(musicPrompt)) {
                                        document.body.removeChild(musicPrompt);
                                    }
                                }});
                            }, 3000);
                        });
                    }
                    // Initialize canvas and background elements after 'yes'
                    initCanvas();
                    createBackgroundElements();
                }
            });
        } else if (userInput === 'no') {
            gsap.to(nameModal.querySelector('.modal-content'), {
                y: 100,
                opacity: 0,
                duration: 0.5,
                ease: "back.in(1.7)",
                onComplete: () => {
                    nameModal.style.display = 'none';
                    terminateProgram(); // Terminate program
                }
            });
        } else {
            // Invalid input
            nameInput.value = ''; // Clear the input field
            const feedbackMessage = document.createElement('div');
            feedbackMessage.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background-color: rgba(255, 45, 117, 0.9);
                color: white;
                padding: 20px;
                border-radius: 10px;
                z-index: 1000;
                font-size: 1.2rem;
                box-shadow: 0 0 20px rgba(255, 45, 117, 0.7);
                text-align: center;
            `;
            feedbackMessage.textContent = "Please type 'yes' or 'no'.";
            document.body.appendChild(feedbackMessage);

            gsap.fromTo(feedbackMessage, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3 });
            setTimeout(() => {
                gsap.to(feedbackMessage, { opacity: 0, scale: 0.8, duration: 0.3, onComplete: () => {
                    if (document.body.contains(feedbackMessage)) {
                        document.body.removeChild(feedbackMessage);
                    }
                }});
            }, 2000); // Show for 2 seconds
        }
    });
    
    // Close message modal
    closeMessageModal.addEventListener('click', () => {
        gsap.to(messageModal.querySelector('.modal-content'), {
            y: 100,
            opacity: 0,
            duration: 0.5,
            ease: "back.in(1.7)",
            onComplete: () => {
                messageModal.style.display = 'none';
            }
        });
    });
    
    // Love button click effect
    loveButton.addEventListener('click', () => {
        gsap.to(messageModal.querySelector('.modal-content'), {
            y: 100,
            opacity: 0,
            duration: 0.5,
            ease: "back.in(1.7)",
            onComplete: () => {
                messageModal.style.display = 'none';
                
                // Show lots of hearts
                for (let i = 0; i < 20; i++) {
                    createFloatingHeart();
                }
            }
        });
    });
    
    // Special message button
    specialBtn.addEventListener('click', function() {
        console.log('Special Message button clicked!'); // Added for debugging
        this.classList.add('clicked');
        
        // Show the message modal
        messageModal.style.display = 'flex';
        gsap.fromTo(messageModal.querySelector('.modal-content'), {
            y: -100,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.7)"
        });
    });
    
    // Reveal button logic (now triggers countdown directly)
    revealBtn.addEventListener('click', function() {
        this.classList.add('clicked');
        
        // Show hearts and magical text effects
        showMagicEffects();
        
        // Hide reveal button and show countdown
        gsap.to([revealBtn, specialBtn], { // Hide both buttons
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                revealBtn.style.display = 'none';
                specialBtn.style.display = 'none';
                countdownContainer.style.display = 'flex';
                gsap.fromTo(countdownContainer, {
                    opacity: 0,
                    scale: 0.8
                }, {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5
                });
                startCountdown();
            }
        });
    });
    
    // Music button functionality
    musicBtn.addEventListener('click', function() {
        if (audio.paused) {
            const playPromise = audio.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    musicBtn.classList.add('playing');
                    musicBtn.textContent = '♫';
                }).catch(error => {
                    console.error('Playback failed (Autoplay prevented):', error);
                    // Inform user to click to play if autoplay failed
                    const musicPrompt = document.createElement('div');
                    musicPrompt.style.cssText = `
                        position: fixed;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        background-color: rgba(77, 232, 255, 0.9);
                        color: #050711;
                        padding: 15px;
                        border-radius: 8px;
                        z-index: 1001;
                        font-size: 1rem;
                        box-shadow: 0 0 15px rgba(77, 232, 255, 0.7);
                        text-align: center;
                    `;
                    musicPrompt.textContent = "Music autoplay blocked. Click the ♪ button to play!";
                    document.body.appendChild(musicPrompt);
                    gsap.fromTo(musicPrompt, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
                    setTimeout(() => {
                        gsap.to(musicPrompt, { opacity: 0, y: -20, duration: 0.5, onComplete: () => {
                            if (document.body.contains(musicPrompt)) {
                                document.body.removeChild(musicPrompt);
                            }
                        }});
                    }, 3000);
                });
            }
        } else {
            audio.pause();
            this.classList.remove('playing');
            this.textContent = '♪';
        }
    });
    
    function startCountdown() {
        let count = 5;
        countdown.textContent = count;
        const timer = setInterval(() => {
            count--;
            countdown.textContent = count;
            
            if (count <= 0) {
                clearInterval(timer);
                gsap.to(countdownContainer, {
                    opacity: 0,
                    scale: 0.5,
                    duration: 1,
                    ease: "power2.in",
                    onComplete: () => {
                        countdownContainer.style.display = 'none';
                        // Show polaroid
                        polaroid.style.display = 'block';
                        gsap.fromTo(polaroid, {
                            opacity: 0,
                            scale: 0.8,
                            rotation: -10
                        }, {
                            opacity: 1,
                            scale: 1,
                            rotation: 0,
                            duration: 0.5,
                            ease: "elastic.out(1, 0.3)",
                            onComplete: () => {
                                // Show special message button instantly
                                specialBtn.style.display = 'block';
                                specialBtn.style.opacity = '1';
                                specialBtn.style.transform = 'translateY(0)';
                                
                                // Set timeout for redirect - COMMENTED OUT TO ALLOW MESSAGE TO BE SEEN
                                setTimeout(function() {
                                    window.location.href = 'propose.html';
                                }, 16000); // Give user time to see the polaroid and special button
                            }
                        });
                    }
                });
            }
        }, 1000);
    }

    function showMagicEffects() {
        // Display heart in center
        heart.style.visibility = 'visible';
        heart.style.opacity = '1';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.transform = 'translate(-50%, -50%) scale(1.5)';
        
        // Animate the heart
        gsap.to(heart, {
            scale: 2,
            opacity: 0,
            duration: 1.5,
            onComplete: function() {
                heart.style.visibility = 'hidden';
                heart.style.opacity = '0';
                heart.style.transform = 'translate(-50%, -50%) scale(1)';
            }
        });
        
        // Create floating magic texts
        for (let i = 0; i < 5; i++) {
            createMagicText();
        }
        
        // Create additional floating hearts
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                createFloatingHeart();
            }, i * 300);
        }
    }
    
    // Function to create magic floating text
    function createMagicText() {
        const magicTexts = ['Love', 'Forever', 'Together', 'Soulmate', 'Heart', 'Dream', 'Magic', 'Cherish'];
        const randomText = magicTexts[Math.floor(Math.random() * magicTexts.length)];
        
        const text = document.createElement('div');
        text.classList.add('magic-text');
        text.textContent = randomText;
        document.body.appendChild(text);
        
        // Set random position
        const xPos = Math.random() * window.innerWidth;
        const yPos = Math.random() * window.innerHeight;
        
        text.style.left = `${xPos}px`;
        text.style.top = `${yPos}px`;
        text.style.opacity = '0';
        
        // Animate the text
        gsap.to(text, {
            opacity: 0.8,
            duration: 0.5,
            onComplete: function() {
                gsap.to(text, {
                    y: -100,
                    opacity: 0,
                    duration: 3,
                    ease: "power1.out",
                    delay: 1,
                    onComplete: function() {
                        if (document.body.contains(text)) { // Check if element exists before removing
                            document.body.removeChild(text);
                        }
                    }
                });
            }
        });
    }
    
    // Function to create floating hearts
    function createFloatingHeart() {
        const floatingHeart = document.createElement('div');
        floatingHeart.classList.add('heart');
        document.body.appendChild(floatingHeart);
        
        // Set random position
        const xPos = Math.random() * window.innerWidth;
        const yPos = window.innerHeight + 100;
        
        floatingHeart.style.left = `${xPos}px`;
        floatingHeart.style.top = `${yPos}px`;
        floatingHeart.style.opacity = '0';
        floatingHeart.style.transform = `scale(${0.3 + Math.random() * 0.5})`;
        floatingHeart.style.visibility = 'visible';
        
        // Animate the heart
        gsap.to(floatingHeart, {
            opacity: 0.8,
            duration: 0.5,
            onComplete: function() {
                gsap.to(floatingHeart, {
                    y: -window.innerHeight - 200,
                    x: (Math.random() - 0.5) * 200,
                    rotation: Math.random() * 360,
                    opacity: 0,
                    duration: 5 + Math.random() * 5,
                    ease: "power1.out",
                    onComplete: function() {
                        if (document.body.contains(floatingHeart)) { // Check if element exists before removing
                            document.body.removeChild(floatingHeart);
                        }
                    }
                });
            }
        });
    }
    
    // Canvas background animation
    function initCanvas() {
        const canvas = document.getElementById('bgCanvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Particles
        const particles = [];
        const particleCount = 100;
        
        // Create particles
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2 + 1,
                color: getRandomColor(),
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
        
        function getRandomColor() {
            const colors = ['#ff2d75', '#4de8ff', '#c26eff', '#ffeb3b'];
            return colors[Math.floor(Math.random() * colors.length)];
        }
        
        // Animation loop
        function animate() {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update and draw particles
            for (let i = 0; i < particleCount; i++) {
                const p = particles[i];
                
                // Move particles
                p.x += p.speedX;
                p.y += p.speedY;
                
                // Wrap around edges
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
                
                // Draw particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.opacity;
                ctx.fill();
                ctx.globalAlpha = 1;
            }
            
            // Draw connecting lines between nearby particles
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.lineWidth = 0.5;
            
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.globalAlpha = 0.1 * (1 - distance / 100);
                        ctx.stroke();
                        ctx.globalAlpha = 1;
                    }
                }
            }
        }
        
        animate();
        
        // Resize canvas when window size changes
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
    
    // Create background lines and circles
    function createBackgroundElements() {
        // Create horizontal lines
        for (let i = 0; i < 15; i++) {
            const line = document.createElement('div');
            line.classList.add('bg-line');
            line.style.top = Math.random() * window.innerHeight + 'px';
            line.style.animationDelay = Math.random() * 5 + 's';
            document.body.appendChild(line);
            
            // Animate line
            gsap.to(line, {
                x: window.innerWidth,
                repeat: -1,
                duration: 10 + Math.random() * 10,
                ease: "none",
                opacity: 0.1 + Math.random() * 0.4
            });
        }
        
        // Create circles
        for (let i = 0; i < 8; i++) {
            const circle = document.createElement('div');
            circle.classList.add('circle');
            
            const size = 50 + Math.random() * 200;
            const colors = ['#ff2d75', '#4de8ff', '#c26eff'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            circle.style.width = size + 'px';
            circle.style.height = size + 'px';
            circle.style.borderColor = color;
            circle.style.boxShadow = `0 0 20px ${color}`;
            circle.style.left = Math.random() * window.innerWidth + 'px';
            circle.style.top = Math.random() * window.innerHeight + 'px';
            
            document.body.appendChild(circle);
            
            // Animate circle
            gsap.to(circle, {
                scale: 1.5,
                opacity: 0.1,
                duration: 5 + Math.random() * 5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }
    }

    // Function to terminate the program
    function terminateProgram() {
        if (!audio.paused) { // Check if music is playing before pausing
            audio.pause(); 
        }
        document.body.innerHTML = "<div style='display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100vh; background-color: #050711; color: #ff5ebc; font-size: 3rem; text-align: center; text-shadow: 0 0 10px #ff5ebc;'>💔 Oh no! Maybe another time...</div>";
        // Optionally remove other elements that might linger
        document.querySelectorAll('.star, .particle, .custom-cursor, .inner-cursor, .bg-line, .circle, .magic-text').forEach(el => el.remove());
        gsap.globalTimeline.clear(); // Clear all active GSAP animations
    }
});