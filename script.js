// Pre-defined Turing Machine Programs
const TM_PROGRAMS = {
    '0n1n': {
        name: '0^n 1^n Recognizer',
        states: ['q0', 'q1', 'q2', 'q3', 'q4', 'q_accept', 'q_reject'],
        alphabet: ['0', '1', 'X', 'Y', '_'],
        startState: 'q0',
        acceptState: 'q_accept',
        rejectState: 'q_reject',
        blankSymbol: '_',
        transitions: {
            // Find 0, mark as X, move right
            'q0': {
                '0': { write: 'X', move: 'R', next: 'q1' },
                'Y': { write: 'Y', move: 'R', next: 'q3' },
                '_': { write: '_', move: 'R', next: 'q_accept' } // Empty string
            },
            // Move right past 0s and Ys
            'q1': {
                '0': { write: '0', move: 'R', next: 'q1' },
                'Y': { write: 'Y', move: 'R', next: 'q1' },
                '1': { write: 'Y', move: 'L', next: 'q2' } // Find 1, mark as Y, move left
            },
            // Move left past 0s and Ys back to X
            'q2': {
                '0': { write: '0', move: 'L', next: 'q2' },
                'Y': { write: 'Y', move: 'L', next: 'q2' },
                'X': { write: 'X', move: 'R', next: 'q0' } // Found X, back to q0
            },
            // Ensure no more 0s or 1s
            'q3': {
                'Y': { write: 'Y', move: 'R', next: 'q3' },
                '_': { write: '_', move: 'R', next: 'q_accept' }
            }
        }
    },
    'palindrome': {
        name: 'Binary Palindrome',
        states: ['q0', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q_accept', 'q_reject'],
        alphabet: ['0', '1', '_'],
        startState: 'q0',
        acceptState: 'q_accept',
        rejectState: 'q_reject',
        blankSymbol: '_',
        transitions: {
            'q0': {
                '0': { write: '_', move: 'R', next: 'q1' },
                '1': { write: '_', move: 'R', next: 'q2' },
                '_': { write: '_', move: 'R', next: 'q_accept' } // empty or 1 char left
            },
            // Moving right looking for end (saw 0)
            'q1': {
                '0': { write: '0', move: 'R', next: 'q1' },
                '1': { write: '1', move: 'R', next: 'q1' },
                '_': { write: '_', move: 'L', next: 'q3' }
            },
            // Moving right looking for end (saw 1)
            'q2': {
                '0': { write: '0', move: 'R', next: 'q2' },
                '1': { write: '1', move: 'R', next: 'q2' },
                '_': { write: '_', move: 'L', next: 'q4' }
            },
            // Match 0 at end
            'q3': {
                '0': { write: '_', move: 'L', next: 'q5' },
                '_': { write: '_', move: 'R', next: 'q_accept' } // Single 0 left
            },
            // Match 1 at end
            'q4': {
                '1': { write: '_', move: 'L', next: 'q5' },
                '_': { write: '_', move: 'R', next: 'q_accept' } // Single 1 left
            },
            // Move left back to start
            'q5': {
                '0': { write: '0', move: 'L', next: 'q5' },
                '1': { write: '1', move: 'L', next: 'q5' },
                '_': { write: '_', move: 'R', next: 'q0' }
            }
        }
    },
    'bin2dec': {
        name: 'Binary to Decimal Converter',
        states: ['q0', 'q_setup1', 'q_setup2', 'q_find_bin_end', 'q_dec_bin', 'q_rewind_to_dec', 'q_inc_dec', 'q_cleanup', 'q_erase_bin', 'q_accept', 'q_reject'],
        alphabet: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '$', '_'],
        startState: 'q0',
        acceptState: 'q_accept',
        rejectState: 'q_reject',
        blankSymbol: '_',
        transitions: {
            'q0': {
                '0': { write: '0', move: 'L', next: 'q_setup1' },
                '1': { write: '1', move: 'L', next: 'q_setup1' },
                '_': { write: '0', move: 'R', next: 'q_accept' }
            },
            'q_setup1': {
                '_': { write: '$', move: 'L', next: 'q_setup2' }
            },
            'q_setup2': {
                '_': { write: '0', move: 'R', next: 'q_find_bin_end' }
            },
            'q_find_bin_end': {
                '0': { write: '0', move: 'R', next: 'q_find_bin_end' },
                '1': { write: '1', move: 'R', next: 'q_find_bin_end' },
                '2': { write: '2', move: 'R', next: 'q_find_bin_end' },
                '3': { write: '3', move: 'R', next: 'q_find_bin_end' },
                '4': { write: '4', move: 'R', next: 'q_find_bin_end' },
                '5': { write: '5', move: 'R', next: 'q_find_bin_end' },
                '6': { write: '6', move: 'R', next: 'q_find_bin_end' },
                '7': { write: '7', move: 'R', next: 'q_find_bin_end' },
                '8': { write: '8', move: 'R', next: 'q_find_bin_end' },
                '9': { write: '9', move: 'R', next: 'q_find_bin_end' },
                '$': { write: '$', move: 'R', next: 'q_find_bin_end' },
                '_': { write: '_', move: 'L', next: 'q_dec_bin' }
            },
            'q_dec_bin': {
                '0': { write: '1', move: 'L', next: 'q_dec_bin' },
                '1': { write: '0', move: 'L', next: 'q_rewind_to_dec' },
                '$': { write: '_', move: 'R', next: 'q_erase_bin' }
            },
            'q_rewind_to_dec': {
                '0': { write: '0', move: 'L', next: 'q_rewind_to_dec' },
                '1': { write: '1', move: 'L', next: 'q_rewind_to_dec' },
                '$': { write: '$', move: 'L', next: 'q_inc_dec' }
            },
            'q_inc_dec': {
                '0': { write: '1', move: 'R', next: 'q_find_bin_end' },
                '1': { write: '2', move: 'R', next: 'q_find_bin_end' },
                '2': { write: '3', move: 'R', next: 'q_find_bin_end' },
                '3': { write: '4', move: 'R', next: 'q_find_bin_end' },
                '4': { write: '5', move: 'R', next: 'q_find_bin_end' },
                '5': { write: '6', move: 'R', next: 'q_find_bin_end' },
                '6': { write: '7', move: 'R', next: 'q_find_bin_end' },
                '7': { write: '8', move: 'R', next: 'q_find_bin_end' },
                '8': { write: '9', move: 'R', next: 'q_find_bin_end' },
                '9': { write: '0', move: 'L', next: 'q_inc_dec' },
                '_': { write: '1', move: 'R', next: 'q_find_bin_end' }
            },
            'q_erase_bin': {
                '0': { write: '_', move: 'R', next: 'q_erase_bin' },
                '1': { write: '_', move: 'R', next: 'q_erase_bin' },
                '_': { write: '_', move: 'L', next: 'q_accept' }
            }
        }
    }
};

class TuringMachine {
    constructor(config) {
        this.config = config;
        this.reset("");
    }

    reset(inputString) {
        this.tape = {}; // Sparse array object, key is index
        this.headIndex = 0;
        this.currentState = this.config.startState;
        this.status = 'READY'; // READY, RUNNING, ACCEPT, REJECT
        this.stepCount = 0;
        
        // Initialize tape
        for (let i = 0; i < inputString.length; i++) {
            this.tape[i] = inputString[i];
        }
    }

    read() {
        return this.tape[this.headIndex] || this.config.blankSymbol;
    }

    write(symbol) {
        this.tape[this.headIndex] = symbol;
    }

    step() {
        if (this.status === 'ACCEPT' || this.status === 'REJECT') return null;

        this.status = 'RUNNING';
        let currentSymbol = this.read();
        
        let stateTransitions = this.config.transitions[this.currentState];
        if (!stateTransitions) {
            this.status = 'REJECT';
            return { error: 'No transition for state' };
        }

        let transition = stateTransitions[currentSymbol];
        if (!transition) {
            // Implicit reject if no transition defined
            if (this.currentState === this.config.acceptState) {
                this.status = 'ACCEPT';
            } else {
                this.status = 'REJECT';
            }
            return null;
        }

        let oldState = this.currentState;
        this.write(transition.write);
        
        // Move head
        if (transition.move === 'R') this.headIndex++;
        else if (transition.move === 'L') this.headIndex--;

        this.currentState = transition.next;
        this.stepCount++;

        if (this.currentState === this.config.acceptState) {
            this.status = 'ACCEPT';
        } else if (this.currentState === this.config.rejectState) {
            this.status = 'REJECT';
        }

        return {
            fromState: oldState,
            readSymbol: currentSymbol,
            writeSymbol: transition.write,
            moveDirection: transition.move,
            toState: this.currentState
        };
    }
}

class Renderer {
    constructor(canvas, tm) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.tm = tm;
        
        this.cellSize = 70;
        this.cellSpacing = 10;
        
        // Smooth camera position
        this.cameraX = 0;
        this.targetCameraX = 0;
        this.droneX = 0;
        this.droneY = 0;
        
        this.stars = [];
        this.floatingTexts = [];
        this.particles = [];

        this.resize();
        window.addEventListener('resize', () => this.resize());

        for(let i=0; i<250; i++) {
            this.stars.push({
                x: Math.random() * 2500, // Large area to wrap around
                y: Math.random() * 2500,
                s: Math.random() * 1.8,
                a: Math.random() * Math.PI * 2,
                speed: Math.random() * 0.03 + 0.005
            });
        }
    }

    addFloatingText(text, x, y) {
        this.floatingTexts.push({ text: text, x: x, y: y, life: 1.0, vy: -1 });
    }

    addParticle(x, y) {
        let hue = Math.floor(Math.random() * 360);
        this.particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 2 + 1, // move downwards
            size: Math.random() * 4 + 3,
            life: 1.0,
            color: `hsl(${hue}, 100%, 65%)`
        });
    }

    resize() {
        let container = this.canvas.parentElement;
        if (container) {
            this.canvas.width = container.clientWidth;
            this.canvas.height = container.clientHeight;
        } else {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
    }

    draw() {
        const ctx = this.ctx;
        
        // Deep space gradient background
        let bgGradient = ctx.createRadialGradient(
            this.canvas.width / 2, this.canvas.height / 2, 0,
            this.canvas.width / 2, this.canvas.height / 2, this.canvas.width
        );
        bgGradient.addColorStop(0, '#1e1b4b'); // deep indigo
        bgGradient.addColorStop(0.5, '#0f172a'); // slate mid
        bgGradient.addColorStop(1, '#020617'); // slate dark

        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw twinkling stars
        this.stars.forEach(star => {
            star.a += star.speed;
            let alpha = (Math.sin(star.a) + 1) * 0.4 + 0.1; // 0.1 to 0.9 opacity
            ctx.fillStyle = `rgba(248, 250, 252, ${alpha})`;
            ctx.beginPath();
            
            // wrap around logic
            let sx = star.x % this.canvas.width;
            let sy = star.y % this.canvas.height;
            if (sx < 0) sx += this.canvas.width;
            if (sy < 0) sy += this.canvas.height;

            ctx.arc(sx, sy, star.s, 0, Math.PI*2);
            ctx.fill();
        });

        let cy = this.canvas.height / 2; // Tape vertical position
        let cx = this.canvas.width / 2;

        // Smooth camera follow
        let targetIndex = this.tm.headIndex;
        let cellTotalWidth = this.cellSize + this.cellSpacing;
        this.targetCameraX = -targetIndex * cellTotalWidth;
        this.cameraX += (this.targetCameraX - this.cameraX) * 0.15;

        // Draw Tape Cells
        let startIndex = Math.floor((-this.cameraX - cx) / cellTotalWidth) - 2;
        let endIndex = Math.floor((-this.cameraX + cx) / cellTotalWidth) + 2;

        for (let i = startIndex; i <= endIndex; i++) {
            let symbol = this.tm.tape[i] || this.tm.config.blankSymbol;
            let x = cx + this.cameraX + i * cellTotalWidth;
            
            // Very subtle anti-gravity bobbing
            let bobY = Math.sin(Date.now() * 0.001 + i) * 3;
            let y = cy + bobY;

            let isActive = (i === targetIndex);

            // Cell background
            ctx.fillStyle = isActive ? '#1e293b' : 'rgba(30, 41, 59, 0.6)';
            ctx.strokeStyle = isActive ? '#38bdf8' : '#334155';
            ctx.lineWidth = isActive ? 2 : 1;
            
            ctx.beginPath();
            ctx.roundRect(x - this.cellSize/2, y - this.cellSize/2, this.cellSize, this.cellSize, 8);
            ctx.fill();
            ctx.stroke();

            // Symbol text
            ctx.fillStyle = isActive ? '#38bdf8' : '#f8fafc';
            ctx.font = '500 28px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(symbol, x, y);
            
            // Index text below cell
            ctx.fillStyle = '#94a3b8';
            ctx.font = '12px Inter, sans-serif';
            ctx.fillText(i, x, y + this.cellSize/2 + 20);
        }

        // Draw Drone (Bubble Head)
        let dx = cx + this.cameraX + targetIndex * cellTotalWidth;
        this.droneX += (dx - this.droneX) * 0.15;
        let droneBob = Math.sin(Date.now() * 0.005) * 5;
        let dy = cy - 90 + droneBob; // Hover above the cell

        // Spawn square particles if running
        if (this.tm && this.tm.status === 'RUNNING' && Math.random() > 0.4) {
            this.addParticle(this.droneX + (Math.random()-0.5)*15, dy + 15);
        }

        // Update and draw square particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            let p = this.particles[i];
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x - p.size/2, p.y - p.size/2, p.size, p.size);
            
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.04;
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
        ctx.globalAlpha = 1.0;

        // Drone body
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.droneX, dy, 20, 0, Math.PI*2);
        ctx.fill();
        ctx.stroke();

        // Inner eye (changes color based on status)
        let eyeColor = '#38bdf8';
        if (this.tm && this.tm.status === 'ACCEPT') eyeColor = '#10b981';
        if (this.tm && this.tm.status === 'REJECT') eyeColor = '#ef4444';
        
        ctx.fillStyle = eyeColor;
        ctx.beginPath();
        ctx.arc(this.droneX, dy, 8, 0, Math.PI*2);
        ctx.fill();

        // Floating Action Texts
        for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
            let ft = this.floatingTexts[i];
            ctx.globalAlpha = ft.life;
            ctx.fillStyle = '#10b981'; // match the modern green success color
            ctx.font = '600 16px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(ft.text, ft.x, ft.y);
            ft.y += ft.vy;
            ft.life -= 0.02;
            if (ft.life <= 0) {
                this.floatingTexts.splice(i, 1);
            }
        }
        ctx.globalAlpha = 1.0;
    }
}

class App {
    constructor() {
        this.tm = null;
        this.renderer = null;
        this.autoRunInterval = null;
        this.runSpeed = 500; // ms per step

        this.ui = {
            select: document.getElementById('example-select'),
            inputStr: document.getElementById('tape-input'),
            btnLoad: document.getElementById('btn-load'),
            btnStep: document.getElementById('btn-step'),
            btnPlay: document.getElementById('btn-play'),
            btnPause: document.getElementById('btn-pause'),
            btnReset: document.getElementById('btn-reset'),
            speedSlider: document.getElementById('speed-slider'),
            traceLog: document.getElementById('trace-log'),
            traceState: document.getElementById('trace-state'),
            traceSymbol: document.getElementById('trace-symbol'),
            machineStatus: document.getElementById('machine-status'),
            infoStates: document.getElementById('info-states'),
            infoAlphabet: document.getElementById('info-alphabet'),
            infoStart: document.getElementById('info-start'),
            infoAccept: document.getElementById('info-accept'),
            resultOverlay: document.getElementById('result-overlay'),
            resultText: document.getElementById('result-text')
        };

        this.setupEvents();
        this.loadMachine(); // Load default
        this.loop();
    }

    setupEvents() {
        this.ui.select.addEventListener('change', () => this.updateInfo());
        this.ui.btnLoad.addEventListener('click', () => this.loadMachine());
        this.ui.btnReset.addEventListener('click', () => this.resetMachine());
        
        this.ui.btnStep.addEventListener('click', () => this.step());
        this.ui.btnPlay.addEventListener('click', () => this.play());
        this.ui.btnPause.addEventListener('click', () => this.pause());
        
        this.ui.speedSlider.addEventListener('input', (e) => {
            let val = parseInt(e.target.value); // 1 to 10
            // Map 1(slow) to 1500ms, 10(fast) to 50ms
            this.runSpeed = 1500 - (val - 1) * 160;
            if (this.autoRunInterval) {
                this.pause();
                this.play(); // restart interval with new speed
            }
        });

        // Guide Modal Events
        let btnGuide = document.getElementById('btn-guide');
        let guideModal = document.getElementById('guide-modal');
        let btnCloseGuide = document.getElementById('btn-close-guide');

        if (btnGuide && guideModal && btnCloseGuide) {
            btnGuide.addEventListener('click', () => {
                guideModal.style.display = 'flex';
            });
            btnCloseGuide.addEventListener('click', () => {
                guideModal.style.display = 'none';
            });
            guideModal.addEventListener('click', (e) => {
                if (e.target === guideModal) {
                    guideModal.style.display = 'none';
                }
            });
        }
    }

    updateInfo() {
        let progKey = this.ui.select.value;
        let config = TM_PROGRAMS[progKey];
        this.ui.infoStates.innerText = `{${config.states.join(', ')}}`;
        this.ui.infoAlphabet.innerText = `{${config.alphabet.join(', ')}}`;
        this.ui.infoStart.innerText = config.startState;
        this.ui.infoAccept.innerText = config.acceptState;
    }

    loadMachine() {
        this.pause();
        let progKey = this.ui.select.value;
        let config = TM_PROGRAMS[progKey];
        let initStr = this.ui.inputStr.value.trim();

        this.tm = new TuringMachine(config);
        this.tm.reset(initStr);
        
        let canvas = document.getElementById('universe-canvas');
        this.renderer = new Renderer(canvas, this.tm);
        
        this.updateInfo();
        this.ui.traceLog.innerHTML = '';
        this.clearOverlay();
        this.updateTraceUI();
        this.logMsg(`System Initialized: ${config.name}`);
        this.logMsg(`Input loaded: "${initStr}"`);
    }

    resetMachine() {
        this.pause();
        let initStr = this.ui.inputStr.value.trim();
        this.tm.reset(initStr);
        this.ui.traceLog.innerHTML = '';
        this.clearOverlay();
        this.updateTraceUI();
        this.logMsg(`System Reset. Tape restored.`);
    }

    step() {
        if (!this.tm || this.tm.status === 'ACCEPT' || this.tm.status === 'REJECT') return;
        
        let result = this.tm.step();
        if (result) {
            let dir = result.moveDirection === 'R' ? 'Right' : 'Left';
            this.logMsg(`δ(${result.fromState}, ${result.readSymbol}) → (${result.toState}, ${result.writeSymbol}, ${dir})`);
            
            if (this.renderer) {
                let cellTotalWidth = this.renderer.cellSize + this.renderer.cellSpacing;
                let cx = this.renderer.canvas.width / 2;
                let cy = this.renderer.canvas.height / 2;
                let headX = cx + this.renderer.cameraX + this.tm.headIndex * cellTotalWidth;
                this.renderer.addFloatingText(`Write '${result.writeSymbol}' ➔ Move ${dir}`, headX, cy - 60);
            }
        }
        
        this.updateTraceUI();
    }

    play() {
        if (this.tm.status === 'ACCEPT' || this.tm.status === 'REJECT') return;
        this.ui.btnPlay.style.display = 'none';
        this.ui.btnPause.style.display = 'inline-block';
        
        this.autoRunInterval = setInterval(() => {
            this.step();
            if (this.tm.status === 'ACCEPT' || this.tm.status === 'REJECT') {
                this.pause();
            }
        }, this.runSpeed);
    }

    pause() {
        this.ui.btnPlay.style.display = 'inline-block';
        this.ui.btnPause.style.display = 'none';
        if (this.autoRunInterval) {
            clearInterval(this.autoRunInterval);
            this.autoRunInterval = null;
        }
    }

    logMsg(msg) {
        let el = document.createElement('div');
        el.className = 'log-entry';
        el.innerText = `[${this.tm.stepCount}] ${msg}`;
        this.ui.traceLog.appendChild(el);
        this.ui.traceLog.scrollTop = this.ui.traceLog.scrollHeight;
    }

    updateTraceUI() {
        this.ui.traceState.innerText = this.tm.currentState;
        this.ui.traceSymbol.innerText = this.tm.read();
        
        let s = this.tm.status;
        this.ui.machineStatus.innerText = s;
        this.ui.machineStatus.className = 'trace-status ' + s.toLowerCase();

        if (s === 'ACCEPT') {
            let progKey = this.ui.select.value;
            if (progKey === 'bin2dec') {
                let keys = Object.keys(this.tm.tape).map(Number).sort((a,b) => a - b);
                let resultStr = "";
                for(let k of keys) {
                    let char = this.tm.tape[k];
                    if(char && char !== this.tm.config.blankSymbol) {
                        resultStr += char;
                    }
                }
                if (resultStr === "") resultStr = "0";
                this.showOverlay("DECIMAL: " + resultStr, 'show-accept');
                this.logMsg("Computation Halted: Decimal = " + resultStr);
            } else {
                this.showOverlay('ACCEPTED', 'show-accept');
                this.logMsg("Computation Halted: ACCEPT");
            }
        } else if (s === 'REJECT') {
            this.showOverlay('REJECTED', 'show-reject');
            this.logMsg("Computation Halted: REJECT");
        }
    }

    showOverlay(text, className) {
        this.ui.resultText.innerText = text;
        this.ui.resultOverlay.className = className;
    }

    clearOverlay() {
        this.ui.resultOverlay.className = '';
    }

    loop() {
        if (this.renderer) {
            this.renderer.draw();
        }
        requestAnimationFrame(() => this.loop());
    }
}

window.onload = () => {
    new App();
};
