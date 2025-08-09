class AnimationManager {
    constructor() {
        this.isAnimating = false;
        this.animationQueue = [];
        this.particlesEnabled = true;
        this.soundEnabled = true;
        this.isMobile = this.detectMobile();
        this.performanceMode = this.isMobile ? 'mobile' : 'desktop';
    }

    detectMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
               window.innerWidth <= 768 || 
               ('ontouchstart' in window) ||
               (navigator.maxTouchPoints > 0);
    }

    // Ottimizza le performance in base al device
    optimizeForDevice() {
        if (this.isMobile) {
            // Riduci il numero di particelle su mobile
            this.particlesEnabled = false;
            
            // Imposta il corpo per ottimizzazioni touch
            document.body.style.touchAction = 'pan-x pan-y';
            document.body.style.webkitUserSelect = 'none';
            document.body.style.userSelect = 'none';
            
            console.log('🔧 Ottimizzazioni mobile attivate');
        }
    }

    async animateMove(fromSquare, toSquare, piece, pieceColor, duration = 400) {
        // Animazione ultra-smooth con durata dinamica ottimizzata per mobile
        return new Promise(resolve => {
            const pieceElement = fromSquare.querySelector('.piece');
            if (!pieceElement) {
                resolve();
                return;
            }

            // Ottieni posizioni per animazione fluida
            const fromRect = fromSquare.getBoundingClientRect();
            const toRect = toSquare.getBoundingClientRect();
            const deltaX = toRect.left - fromRect.left;
            const deltaY = toRect.top - fromRect.top;

            // Ottimizzazioni mobile per performance
            const optimizedDuration = this.isMobile ? Math.min(duration, 300) : duration;
            const easing = this.isMobile ? 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            const scale = this.isMobile ? 1.02 : 1.05; // Scala ridotta su mobile per fluidità

            // Applica animazione smooth al pezzo con ottimizzazioni mobile
            pieceElement.style.transition = `transform ${optimizedDuration}ms ${easing}`;
            pieceElement.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${scale})`;
            pieceElement.style.zIndex = '1000';
            
            // Attiva hardware acceleration su mobile
            if (this.isMobile) {
                pieceElement.style.willChange = 'transform';
            }

            // Aspetta l'animazione di movimento
            setTimeout(() => {
                // Completa il movimento
                fromSquare.innerHTML = '';
                toSquare.innerHTML = `<div class="piece" data-color="${pieceColor}">
                    <img src="${piece}" alt="${pieceColor} piece" draggable="false">
                </div>`;
                
                // Highlight rosso smooth che appare e scompare (ottimizzato per mobile)
                this.addSmoothRedHighlight(toSquare, optimizedDuration);
                
                // Animazione di atterraggio soddisfacente con durata proporzionale
                const newPiece = toSquare.querySelector('.piece');
                if (newPiece) {
                    const landingDuration = this.isMobile ? 
                        Math.max(optimizedDuration * 1.2, 200) : // Mobile: durata ridotta
                        Math.max(duration * 1.5, 300); // Desktop: durata normale
                    
                    const landingEasing = this.isMobile ? 
                        'cubic-bezier(0.25, 0.8, 0.25, 1)' : // Mobile: easing più semplice
                        'cubic-bezier(0.34, 1.56, 0.64, 1)'; // Desktop: easing elastico
                    
                    newPiece.style.animation = `landingSatisfying ${landingDuration}ms ${landingEasing}`;
                    
                    // Attiva hardware acceleration per il landing
                    if (this.isMobile) {
                        newPiece.style.willChange = 'transform';
                    }
                    
                    setTimeout(() => {
                        newPiece.style.animation = '';
                        if (this.isMobile) {
                            newPiece.style.willChange = 'auto'; // Rilascia hardware acceleration
                        }
                    }, landingDuration);
                }

                // Suono più delicato
                if (this.soundEnabled) {
                    this.playMoveSound();
                }

                // Rilascia hardware acceleration per il pezzo in movimento
                if (this.isMobile) {
                    setTimeout(() => {
                        pieceElement.style.willChange = 'auto';
                    }, 50);
                }

                resolve();
            }, optimizedDuration);
        });
    }

    highlightSquare(square, className = 'highlighted', duration = 1000) {
        // Sistema semplificato - solo aggiunge/rimuove classe
        square.classList.add(className);
        setTimeout(() => {
            square.classList.remove(className);
        }, duration);
    }

    highlightLastMove(fromSquare, toSquare) {
        // Sistema ultra-semplificato per last-move
        // Rimuovi evidenziazioni precedenti
        document.querySelectorAll('.last-move').forEach(sq => {
            sq.classList.remove('last-move');
        });

        // Evidenzia la mossa corrente per un breve momento
        fromSquare.classList.add('last-move');
        toSquare.classList.add('last-move');

        // Rimuovi dopo 2 secondi
        setTimeout(() => {
            fromSquare.classList.remove('last-move');
            toSquare.classList.remove('last-move');
        }, 2000);
    }

    createMoveParticles(square) {
        // Particelle semplificate - solo flash
        return;
    }

    playMoveSound() {
        try {
            // Suono soddisfacente tipo "plop"
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            const filterNode = audioContext.createBiquadFilter();

            oscillator.connect(filterNode);
            filterNode.connect(gainNode);
            gainNode.connect(audioContext.destination);

            // Frequenza che crea un suono soddisfacente
            oscillator.frequency.setValueAtTime(1200, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.15);
            oscillator.type = 'sine';

            // Filtro per suono più caldo
            filterNode.type = 'lowpass';
            filterNode.frequency.setValueAtTime(2000, audioContext.currentTime);
            filterNode.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.15);

            // Envelope soddisfacente
            gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.15);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.15);
        } catch (e) {
            // Silenzioso se audio non disponibile
        }
    }

    createBackgroundParticles() {
        const particlesContainer = document.getElementById('particles');
        
        const createParticle = () => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const startX = Math.random() * window.innerWidth;
            const animationDuration = 6;
            
            particle.style.cssText = `
                left: ${startX}px;
                animation-duration: ${animationDuration}s;
            `;
            
            particlesContainer.appendChild(particle);
            
            // Rimuovi la particella dopo l'animazione
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, animationDuration * 1000);
        };

        // Crea particelle ogni tanto
        setInterval(() => {
            if (this.particlesEnabled && particlesContainer.children.length < 10) {
                createParticle();
            }
        }, 2000);
    }

    toggleParticles() {
        this.particlesEnabled = !this.particlesEnabled;
        const particlesContainer = document.getElementById('particles');
        
        if (!this.particlesEnabled) {
            particlesContainer.innerHTML = '';
        } else {
            this.createBackgroundParticles();
        }
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
    }

    // Animazione per l'evidenziazione di mosse possibili
    showPossibleMoves(possibleMoves, board) {
        // Rimuovi evidenziazioni precedenti
        document.querySelectorAll('.possible-move').forEach(sq => {
            sq.classList.remove('possible-move');
        });

        possibleMoves.forEach(move => {
            const square = board.children[move.row * 8 + move.col];
            square.classList.add('possible-move');
        });
    }

    hidePossibleMoves() {
        // Sistema ultra-semplificato
        document.querySelectorAll('.possible-move').forEach(sq => {
            sq.classList.remove('possible-move');
        });
    }

    addSmoothRedHighlight(square, baseDuration = 400) {
        // Aggiunge classe per highlight rosso smooth (ottimizzato per mobile)
        square.classList.add('move-highlight');
        
        // Durata ottimizzata per mobile (più breve per evitare lag)
        const highlightDuration = this.isMobile ? 
            Math.max(baseDuration * 2, 500) : // Mobile: durata ridotta
            Math.max(baseDuration * 3, 800); // Desktop: durata normale
        
        // Attiva hardware acceleration per highlight su mobile
        if (this.isMobile) {
            square.style.willChange = 'background-color, box-shadow';
        }
        
        // Rimuove automaticamente con fade CSS
        setTimeout(() => {
            square.classList.remove('move-highlight');
            if (this.isMobile) {
                square.style.willChange = 'auto';
            }
        }, highlightDuration);
    }

    // Nuovo metodo per animazione cattura con durata dinamica (ottimizzato per mobile)
    async animateCapture(fromSquare, toSquare, piece, pieceColor, duration = 400) {
        return new Promise(resolve => {
            const pieceElement = fromSquare.querySelector('.piece');
            const capturedPiece = toSquare.querySelector('.piece');
            
            if (!pieceElement) {
                resolve();
                return;
            }

            // Durate ottimizzate per mobile
            const explodeDuration = this.isMobile ? 
                Math.max(duration * 0.6, 120) : // Mobile: più veloce
                Math.max(duration * 0.75, 150); // Desktop: normale
            const moveDuration = this.isMobile ? 
                Math.max(duration * 0.8, 150) : // Mobile: più veloce
                Math.max(duration * 0.9, 200); // Desktop: normale
            const slamDuration = this.isMobile ? 
                Math.max(duration * 1.1, 200) : // Mobile: meno elaborato
                Math.max(duration * 1.25, 300); // Desktop: normale

            // Animazione cattura più drammatica
            if (capturedPiece) {
                // Easing semplificato per mobile
                const captureEasing = this.isMobile ? 
                    'cubic-bezier(0.25, 0.8, 0.25, 1)' : 
                    'cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                
                // Attiva hardware acceleration
                if (this.isMobile) {
                    capturedPiece.style.willChange = 'transform, opacity';
                }
                
                // Pezzo catturato "esplode" con durata dinamica
                capturedPiece.style.animation = `captureExplode ${explodeDuration}ms ${captureEasing}`;
                setTimeout(() => {
                    toSquare.innerHTML = '';
                }, explodeDuration);
            }

            // Ottieni posizioni per animazione
            const fromRect = fromSquare.getBoundingClientRect();
            const toRect = toSquare.getBoundingClientRect();
            const deltaX = toRect.left - fromRect.left;
            const deltaY = toRect.top - fromRect.top;

            // Movimento ottimizzato per mobile
            const moveEasing = this.isMobile ? 
                'cubic-bezier(0.25, 0.8, 0.25, 1)' : 
                'cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            const moveScale = this.isMobile ? 1.05 : 1.1; // Scala ridotta su mobile
            
            // Attiva hardware acceleration
            if (this.isMobile) {
                pieceElement.style.willChange = 'transform';
            }

            // Movimento più aggressivo per cattura con durata dinamica
            pieceElement.style.transition = `transform ${moveDuration}ms ${moveEasing}`;
            pieceElement.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${moveScale})`;
            pieceElement.style.zIndex = '1000';

            setTimeout(() => {
                // Completa il movimento
                fromSquare.innerHTML = '';
                toSquare.innerHTML = `<div class="piece" data-color="${pieceColor}">
                    <img src="${piece}" alt="${pieceColor} piece" draggable="false">
                </div>`;
                
                // Highlight rosso più intenso per catture (ottimizzato per mobile)
                const highlightDuration = this.isMobile ? 
                    Math.max(duration * 2.5, 600) : // Mobile: durata ridotta
                    Math.max(duration * 4, 1000); // Desktop: durata normale
                
                // Attiva hardware acceleration per highlight su mobile
                if (this.isMobile) {
                    toSquare.style.willChange = 'background-color, box-shadow';
                }
                
                toSquare.classList.add('capture-highlight');
                setTimeout(() => {
                    toSquare.classList.remove('capture-highlight');
                    if (this.isMobile) {
                        toSquare.style.willChange = 'auto';
                    }
                }, highlightDuration);
                
                // Animazione atterraggio più potente con durata dinamica
                const newPiece = toSquare.querySelector('.piece');
                if (newPiece) {
                    const slamEasing = this.isMobile ? 
                        'cubic-bezier(0.25, 0.8, 0.25, 1)' : 
                        'cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                    
                    // Attiva hardware acceleration
                    if (this.isMobile) {
                        newPiece.style.willChange = 'transform';
                    }
                    
                    newPiece.style.animation = `captureSlam ${slamDuration}ms ${slamEasing}`;
                    setTimeout(() => {
                        newPiece.style.animation = '';
                        if (this.isMobile) {
                            newPiece.style.willChange = 'auto';
                        }
                    }, slamDuration);
                }

                // Suono cattura più incisivo
                if (this.soundEnabled) {
                    this.playCaptureSound();
                }

                // Rilascia hardware acceleration
                if (this.isMobile) {
                    setTimeout(() => {
                        pieceElement.style.willChange = 'auto';
                    }, 50);
                }

                resolve();
            }, moveDuration);
        });
    }

    playCaptureSound() {
        try {
            // Suono cattura più drammatico
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            // Frequenza più alta e discendente per cattura
            oscillator.frequency.setValueAtTime(1800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.2);
            
            gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);
            
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.2);
        } catch (error) {
            // Silently fail se audio non supportato
        }
    }

    highlightGameState(gameState, kingSquare = null) {
        console.log(`🎨 highlightGameState chiamata: status=${gameState.status}, kingSquare:`, kingSquare);
        
        // Rimuovi highlights precedenti da TUTTE le caselle
        document.querySelectorAll('.square').forEach(sq => {
            sq.classList.remove('check-highlight', 'checkmate-highlight', 'stalemate-highlight');
        });

        if (!kingSquare) {
            console.log('❌ Nessun kingSquare fornito!');
            return;
        }

        // Assicurati che l'elemento sia valido
        if (!kingSquare.classList) {
            console.log('❌ kingSquare non è un elemento DOM valido!');
            return;
        }

        switch (gameState.status) {
            case 'check':
                kingSquare.classList.add('check-highlight');
                console.log('👑 Check evidenziato! Classi:', kingSquare.className);
                
                // Forza il reflow per assicurarsi che l'animazione parta
                kingSquare.offsetHeight;
                
                // Rimuovi l'evidenziazione dopo 5 secondi
                setTimeout(() => {
                    kingSquare.classList.remove('check-highlight');
                }, 5000);
                break;
                
            case 'checkmate':
                kingSquare.classList.add('checkmate-highlight');
                console.log('💀 Checkmate evidenziato! Classi:', kingSquare.className);
                
                // Forza il reflow per assicurarsi che l'animazione parta
                kingSquare.offsetHeight;
                
                // Per checkmate, mantieni l'animazione più a lungo
                setTimeout(() => {
                    kingSquare.classList.remove('checkmate-highlight');
                }, 8000);
                break;
                
            case 'stalemate':
                kingSquare.classList.add('stalemate-highlight');
                console.log('🤝 Stalemate evidenziato! Classi:', kingSquare.className);
                
                // Forza il reflow per assicurarsi che l'animazione parta
                kingSquare.offsetHeight;
                
                // Rimuovi l'evidenziazione dopo 5 secondi
                setTimeout(() => {
                    kingSquare.classList.remove('stalemate-highlight');
                }, 5000);
                break;
                
            default:
                console.log(`🤷 Stato sconosciuto: ${gameState.status}`);
        }
    }

    async animateBoardReset() {
        console.log('🔄 Iniziando animazione reset della scacchiera...');
        
        return new Promise(resolve => {
            const squares = document.querySelectorAll('.square');
            const pieces = document.querySelectorAll('.piece');
            
            // Crea array di pezzi con ordine randomico per effetto pop casuale
            const piecesArray = Array.from(pieces);
            const shuffledPieces = piecesArray.sort(() => Math.random() - 0.5);
            
            // Fase 1: Effetto pop randomico per ogni pezzo
            shuffledPieces.forEach((piece, index) => {
                const delay = index * 40; // Delay leggermente più lungo per apprezzare l'effetto random
                setTimeout(() => {
                    piece.style.transition = 'all 0.35s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                    piece.style.transform = `scale(0) rotate(${Math.random() * 360}deg)`;
                    piece.style.opacity = '0';
                }, delay);
            });

            // Fase 2: Rimuovi tutti i pezzi e pulisci highlights
            setTimeout(() => {
                squares.forEach(square => {
                    square.innerHTML = '';
                    square.classList.remove('last-move', 'move-highlight', 'capture-highlight', 'check-highlight', 'checkmate-highlight', 'stalemate-highlight');
                });
                console.log('🧹 Scacchiera pulita!');
            }, shuffledPieces.length * 40 + 200);

            // Fase 3: Animazione ultra-smooth di "pulse" della scacchiera
            setTimeout(() => {
                const chessboard = document.getElementById('chessboard');
                chessboard.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                chessboard.style.transform = 'scale(0.985)';
                
                setTimeout(() => {
                    chessboard.style.transform = 'scale(1)';
                }, 400);
            }, shuffledPieces.length * 40 + 300);

            // Risolvi la promise dopo che tutte le animazioni sono complete
            setTimeout(() => {
                console.log('✅ Animazione reset completata!');
                resolve();
            }, shuffledPieces.length * 40 + 1200);
        });
    }

    async animateBoardSetup(gameBoard) {
        console.log('⚡ Iniziando animazione setup nuova partita...');
        
        return new Promise(resolve => {
            const squares = document.querySelectorAll('.square');
            const piecesToPlace = [];
            
            // Raccogli tutti i pezzi da piazzare
            for (let row = 0; row < 8; row++) {
                for (let col = 0; col < 8; col++) {
                    const piece = gameBoard[row][col];
                    if (piece) {
                        piecesToPlace.push({
                            piece,
                            square: squares[row * 8 + col],
                            row,
                            col
                        });
                    }
                }
            }
            
            // Mescola l'ordine per apparizione casuale
            const shuffledPieces = piecesToPlace.sort(() => Math.random() - 0.5);
            
            // Piazza i pezzi con apparizione centrata nei quadrati
            shuffledPieces.forEach((item, index) => {
                const delay = index * 80; // Delay per effetto cascata casuale
                
                setTimeout(() => {
                    const pieceImagePath = this.getPieceImagePath(item.piece.type, item.piece.color);
                    const pieceElement = document.createElement('div');
                    pieceElement.className = 'piece';
                    pieceElement.setAttribute('data-color', item.piece.color);
                    
                    const pieceImg = document.createElement('img');
                    pieceImg.src = pieceImagePath;
                    pieceImg.alt = `${item.piece.color} ${item.piece.type}`;
                    pieceImg.draggable = false;
                    pieceElement.appendChild(pieceImg);
                    
                    // Inizia invisibile e piccolo, centrato nel quadrato
                    pieceElement.style.transform = 'scale(0)';
                    pieceElement.style.opacity = '0';
                    pieceElement.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                    
                    item.square.appendChild(pieceElement);
                    
                    // Anima l'apparizione con effetto pop
                    setTimeout(() => {
                        pieceElement.style.transform = 'scale(1)';
                        pieceElement.style.opacity = '1';
                    }, 30);
                    
                }, delay);
            });
            
            // Risolvi quando tutti i pezzi sono stati piazzati
            setTimeout(() => {
                console.log('✅ Setup nuova partita completato!');
                resolve();
            }, shuffledPieces.length * 80 + 500);
        });
    }

    async showGameResult(gameInfo, result = null) {
        console.log('🏆 Applicando effetto frantumazione...');
        
        return new Promise(resolve => {
            // Determina il risultato se non fornito
            if (!result) {
                result = {
                    type: 'completed',
                    winner: null,
                    message: 'Risultato indefinito'
                };
            }
            
            // Se c'è scacco matto, frantuma il nome del perdente
            if (result.type === 'checkmate' && result.winner) {
                const loser = result.winner === 'white' ? 'black' : 'white';
                this.shatterPlayerName(loser);
            }
            
            // Risolvi immediatamente senza mostrare overlay
            setTimeout(() => {
                resolve();
            }, 2500); // Tempo per vedere la frantumazione
        });
    }

    shatterPlayerName(playerColor) {
        console.log(`💥 Frantumando nome giocatore ${playerColor}...`);
        
        const playerElement = document.getElementById(playerColor === 'white' ? 'whitePlayerName' : 'blackPlayerName');
        if (!playerElement) return;

        const textElement = playerElement.querySelector('.player-text');
        if (!textElement) return;

        const originalText = textElement.textContent;
        
        // Applica effetto frantumazione al contenitore
        playerElement.classList.add('player-name-shatter');
        
        // Crea frammenti volanti
        this.createTextFragments(textElement, originalText);
        
        // Ripristina dopo l'animazione
        setTimeout(() => {
            playerElement.classList.remove('player-name-shatter');
            // Pulisci i frammenti
            document.querySelectorAll('.player-name-fragment').forEach(fragment => {
                fragment.remove();
            });
        }, 2000);
    }

    createTextFragments(element, text) {
        const fragments = text.split('');
        const rect = element.getBoundingClientRect();
        
        fragments.forEach((char, index) => {
            if (char.trim() === '') return; // Salta spazi
            
            const fragment = document.createElement('div');
            fragment.className = 'player-name-fragment';
            fragment.textContent = char;
            fragment.style.color = element.style.color || '#e5e5e5';
            
            // Posizione iniziale del frammento
            fragment.style.left = `${rect.left + (index * 12)}px`;
            fragment.style.top = `${rect.top}px`;
            
            // Variabili CSS per animazione casuale
            const randomX = (Math.random() - 0.5) * 200;
            const randomY = (Math.random() - 0.5) * 200;
            const randomRotation = (Math.random() - 0.5) * 720;
            
            fragment.style.setProperty('--random-x', `${randomX}px`);
            fragment.style.setProperty('--random-y', `${randomY}px`);
            fragment.style.setProperty('--random-rotation', `${randomRotation}deg`);
            
            document.body.appendChild(fragment);
            
            // Rimuovi dopo l'animazione
            setTimeout(() => {
                if (fragment.parentNode) {
                    fragment.remove();
                }
            }, 1500);
        });
    }

    getPieceImagePath(pieceType, pieceColor) {
        const pieces = {
            'white': {
                'king': 'whitepieces/whiteking.png',
                'queen': 'whitepieces/whitequeen.png',
                'rook': 'whitepieces/whiterook.png',
                'bishop': 'whitepieces/whitebishop.png',
                'knight': 'whitepieces/whiteknight.png',
                'pawn': 'whitepieces/whitepawn.png'
            },
            'black': {
                'king': 'blackpieces/blackking.png',
                'queen': 'blackpieces/blackqueen.png',
                'rook': 'blackpieces/blackrook.png',
                'bishop': 'blackpieces/blackbishop.png',
                'knight': 'blackpieces/blackknight.png',
                'pawn': 'blackpieces/blackpawn.png'
            }
        };
        return pieces[pieceColor] && pieces[pieceColor][pieceType] ? pieces[pieceColor][pieceType] : '';
    }
}

// Aggiungi stili CSS per le animazioni aggiuntive
const additionalStyles = `
@keyframes landingEffect {
    0% { transform: scale(1.3) rotate(-5deg); }
    50% { transform: scale(0.9) rotate(2deg); }
    100% { transform: scale(1) rotate(0deg); }
}

.possible-move {
    background: radial-gradient(circle, rgba(34, 197, 94, 0.3) 0%, transparent 70%) !important;
    animation: possibleMovePulse 2s infinite;
}

@keyframes possibleMovePulse {
    0%, 100% { box-shadow: inset 0 0 0 2px rgba(34, 197, 94, 0.5); }
    50% { box-shadow: inset 0 0 0 2px rgba(34, 197, 94, 0.8); }
}

.move-particle {
    background: radial-gradient(circle, white 0%, transparent 70%);
}
`;

// Aggiungi gli stili al documento
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
