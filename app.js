class ChessLoFiApp {
    constructor() {
        this.game = new ChessGame();
        this.animationManager = new AnimationManager();
        this.isAutoPlaying = false;
        this.autoPlaySpeed = 1500; // milliseconds
        this.autoPlayTimeout = null;
        this.selectedSquare = null;
        this.famousGames = new FamousGamesDatabase();
        
        this.init();
    }

    async init() {
        this.createBoard();
        this.setupEventListeners();
        this.updateGameInfo();
        
        // Ottimizza performance in base al device
        this.animationManager.optimizeForDevice();
        
        // Crea particelle solo se non mobile
        if (!this.animationManager.isMobile) {
            this.animationManager.createBackgroundParticles();
        }
        
        // Assicurati che l'audio sia attivo by default
        this.ensureAudioIsActive();
        
        // Inizializza con una partita random e mostra info
        this.famousGames.initializeRandom();
        this.showGameInfo();
        
        // Avvia automaticamente il gioco
        setTimeout(() => {
            this.startAutoPlay();
        }, 1000);
    }

    ensureAudioIsActive() {
        // Assicurati che l'audio sia attivo by default
        const soundToggle = document.getElementById('soundToggle');
        if (soundToggle) {
            // Sincronizza lo stato del checkbox con l'AnimationManager
            soundToggle.checked = true;
            this.animationManager.soundEnabled = true;
            
            console.log('🔊 Audio attivato by default');
        }
    }

    showGameInfo() {
        const gameInfo = this.famousGames.getGameInfo();
        console.log(`\n🎭 === NUOVA PARTITA ===`);
        console.log(`🎯 ${gameInfo.name}`);
        console.log(`👥 ${gameInfo.white} vs ${gameInfo.black} (${gameInfo.year})`);
        console.log(`🏆 ${gameInfo.event}`);
        console.log(`📖 ${gameInfo.description}`);
        console.log(`📊 Mosse totali: ${gameInfo.totalMoves}`);
        console.log(`========================\n`);
    }



    createBoard() {
        const chessboard = document.getElementById('chessboard');
        chessboard.innerHTML = '';

        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const square = document.createElement('div');
                square.className = `square ${(row + col) % 2 === 0 ? 'light' : 'dark'}`;
                square.dataset.row = row;
                square.dataset.col = col;

                const piece = this.game.board[row][col];
                if (piece) {
                    const pieceElement = document.createElement('div');
                    pieceElement.className = 'piece';
                    pieceElement.setAttribute('data-color', piece.color);
                    
                    const pieceImg = document.createElement('img');
                    pieceImg.src = this.game.getPieceSymbol(piece);
                    pieceImg.alt = `${piece.color} ${piece.type}`;
                    pieceImg.draggable = false;
                    pieceElement.appendChild(pieceImg);
                    
                    square.appendChild(pieceElement);
                }

                // Aggiungi event listener per l'interazione manuale (opzionale)
                square.addEventListener('click', (e) => this.handleSquareClick(e, row, col));

                chessboard.appendChild(square);
            }
        }
    }

    handleSquareClick(e, row, col) {
        // Interazione manuale (pausa l'auto-play temporaneamente)
        if (this.isAutoPlaying) {
            this.pauseAutoPlay();
            setTimeout(() => this.startAutoPlay(), 5000); // Riprende dopo 5 secondi
        }

        const square = e.currentTarget;
        const piece = this.game.board[row][col];

        if (this.selectedSquare) {
            // Tentativo di mossa
            const fromRow = parseInt(this.selectedSquare.dataset.row);
            const fromCol = parseInt(this.selectedSquare.dataset.col);

            if (fromRow === row && fromCol === col) {
                // Deseleziona se si clicca sulla stessa casella
                this.deselectSquare();
                return;
            }

            const success = this.game.makeMove(fromRow, fromCol, row, col);
            if (success) {
                this.executeMove(this.selectedSquare, square);
            }
            this.deselectSquare();
        } else if (piece && piece.color === this.game.currentPlayer) {
            // Selezione di un pezzo
            this.selectSquare(square, row, col);
        }
    }

    selectSquare(square, row, col) {
        this.deselectSquare();
        this.selectedSquare = square;
        square.classList.add('selected');
        
        // Mostra le mosse possibili
        const possibleMoves = this.game.getPossibleMoves(row, col);
        this.animationManager.showPossibleMoves(possibleMoves, document.getElementById('chessboard'));
    }

    deselectSquare() {
        if (this.selectedSquare) {
            this.selectedSquare.classList.remove('selected');
            this.selectedSquare = null;
        }
        this.animationManager.hidePossibleMoves();
    }

    async executeMove(fromSquare, toSquare, animationDuration = 400) {
        const piece = fromSquare.querySelector('.piece');
        if (piece) {
            const pieceImg = piece.querySelector('img');
            const pieceSymbol = pieceImg ? pieceImg.src : '';
            const pieceColor = piece.getAttribute('data-color');
            
            // Evidenzia la mossa
            this.animationManager.highlightLastMove(fromSquare, toSquare);
            
            // Anima il movimento con il colore corretto e durata dinamica
            await this.animationManager.animateMove(fromSquare, toSquare, pieceSymbol, pieceColor, animationDuration);
            
            // Aggiorna le informazioni del gioco
            this.updateGameInfo();
        }
    }

    async makeAutoMove() {
        if (!this.game.isGameActive || !this.isAutoPlaying) return;

        try {
            console.log('🎯 makeAutoMove: Iniziando...');
            
            const move = await this.getSmartMove(); // Ora è async
            if (!move) {
                console.log('🎯 makeAutoMove: Nessuna mossa trovata');
                // Non chiamare pauseAutoPlay qui, endFamousGame gestisce tutto
                return;
            }

            console.log('🎯 makeAutoMove: Mossa trovata', move);

            const fromSquare = this.getSquareElement(move.from.row, move.from.col);
            const toSquare = this.getSquareElement(move.to.row, move.to.col);
            
            // Controlla se è una cattura PRIMA di fare la mossa
            const isCapture = toSquare.querySelector('.piece') !== null;
            
            // Per partite famose, usiamo la mossa con validazione
            const success = this.game.makeForcedMove(
                move.from.row, move.from.col,
                move.to.row, move.to.col
            );

            console.log('🎯 makeAutoMove: Mossa eseguita in logica', success);

            if (success) {
                // Calcola la durata dell'animazione basata sulla velocità
                const animationDuration = this.calculateAnimationDuration();
                console.log(`⚡ Velocità: ${this.autoPlaySpeed}ms → Animazione: ${animationDuration}ms`);
                
                try {
                    // Determina il tipo di mossa e usa l'animazione appropriata
                    if (move.piece.type === 'king' && Math.abs(move.to.col - move.from.col) === 2) {
                        console.log('🏰 Eseguendo arrocco...');
                        await this.handleCastlingAnimation(move.from.row, move.from.col, move.to.row, move.to.col, animationDuration);
                    } else if (isCapture) {
                        console.log('⚔️ Eseguendo cattura...');
                        const pieceSymbol = this.getPieceSymbol(move.piece.type, move.piece.color);
                        await this.animationManager.animateCapture(fromSquare, toSquare, pieceSymbol, move.piece.color, animationDuration);
                    } else {
                        console.log('🚶 Eseguendo movimento normale...');
                        const pieceSymbol = this.getPieceSymbol(move.piece.type, move.piece.color);
                        await this.animationManager.animateMove(fromSquare, toSquare, pieceSymbol, move.piece.color, animationDuration);
                    }
                    
                    console.log('✅ Animazione completata');
                } catch (animError) {
                    console.error('❌ Errore nell\'animazione:', animError);
                }
                
                // Controlla e evidenzia stato del gioco PRIMA di aggiornare la board
                // (perché il giocatore corrente è ancora quello che ha appena mosso)
                this.checkAndHighlightGameState();
                
                // Aggiorna la scacchiera per riflettere tutte le mosse speciali
                // Facciamo questo DOPO per non interferire con le animazioni di stato
                setTimeout(() => {
                    this.updateBoardDisplay();
                }, 300);
                
                // Programma la prossima mossa
                if (this.isAutoPlaying) {
                    // Intervallo regolare per partite famose
                    const interval = Math.max(this.autoPlaySpeed, 600);
                    console.log(`⏰ Prossima mossa in ${interval}ms`);
                    this.autoPlayTimeout = setTimeout(() => {
                        this.makeAutoMove();
                    }, interval);
                }
            } else {
                console.log('❌ makeAutoMove: Mossa fallita - salto alla prossima');
                // Se la mossa fallisce, prova la prossima automaticamente
                if (this.isAutoPlaying) {
                    this.autoPlayTimeout = setTimeout(() => {
                        this.makeAutoMove();
                    }, 100); // Prova subito la prossima mossa
                }
            }
        } catch (error) {
            console.error('⚠️ Errore durante la mossa automatica:', error);
            // Riprova con un delay maggiore
            if (this.isAutoPlaying) {
                this.autoPlayTimeout = setTimeout(() => {
                    this.makeAutoMove();
                }, 2000);
            }
        }
    }

    async getSmartMove() {
        try {
            // Usa partite famose
            const nextMove = this.famousGames.getNextMove();
            
            if (!nextMove) {
                // Partita finita, inizia la prossima con animazione
                console.log('🎯 Partita completata! Avvio transizione alla prossima...');
                await this.endFamousGame();
                return null;
            }

            const move = this.famousGames.algebraicToCoordinates(nextMove);
            if (move) {
                // Verifica che le coordinate siano valide
                if (move.from.row < 0 || move.from.row > 7 || move.from.col < 0 || move.from.col > 7 ||
                    move.to.row < 0 || move.to.row > 7 || move.to.col < 0 || move.to.col > 7) {
                    console.log(`⚠️ Coordinate fuori dal tabellone: ${nextMove}`);
                    return this.getSmartMove();
                }
                
                const piece = this.game.board[move.from.row][move.from.col];
                const gameInfo = this.famousGames.getGameInfo();
                
                console.log(`🎭 Mossa ${gameInfo.moveNumber}/${gameInfo.totalMoves}: ${nextMove}`);
                console.log(`   Da: [${move.from.row},${move.from.col}] A: [${move.to.row},${move.to.col}]`);
                console.log(`   Pezzo: ${piece ? piece.type + ' ' + piece.color : 'NESSUNO'}`);
                console.log(`   Turno attuale: ${this.game.currentPlayer}`);
                
                if (piece) {
                    return {
                        from: move.from,
                        to: move.to,
                        piece: piece
                    };
                } else {
                    console.log(`⚠️ Nessun pezzo nella posizione di partenza!`);
                }
            } else {
                console.log(`⚠️ Mossa ${nextMove} non convertibile in coordinate`);
            }

            // Se la mossa non è valida, prova la prossima
            console.log(`⚠️ Mossa non valida: ${nextMove}, salto alla prossima`);
            return this.getSmartMove();
        } catch (error) {
            console.error('❌ Errore in getSmartMove:', error);
            // In caso di errore, termina la partita
            await this.endFamousGame();
            return null;
        }
    }

    calculateAnimationDuration() {
        // Converti velocità slider (100-2000ms) in durata animazione (50-400ms)
        const sliderValue = this.autoPlaySpeed;
        
        console.log(`🔍 Debug: sliderValue = ${sliderValue}`);
        
        // Semplificata: usa direttamente un mapping più semplice
        let animationDuration;
        if (sliderValue <= 200) {
            animationDuration = 100;  // Molto veloce
        } else if (sliderValue <= 500) {
            animationDuration = 200;  // Veloce
        } else if (sliderValue <= 1000) {
            animationDuration = 300;  // Normale
        } else {
            animationDuration = 400;  // Lento
        }
        
        console.log(`🔍 Debug: animationDuration = ${animationDuration}`);
        return animationDuration;
    }

    async handleCastlingAnimation(fromRow, fromCol, toRow, toCol, animationDuration = 400) {
        console.log('🏰 Gestendo animazione arrocco...');
        
        // Determina se è arrocco corto o lungo
        const isKingSide = toCol > fromCol;
        let rookFromCol, rookToCol;
        
        if (isKingSide) {
            rookFromCol = 7;
            rookToCol = 5;
        } else {
            rookFromCol = 0;
            rookToCol = 3;
        }

        // Anima il re e la torre
        const kingFromSquare = this.getSquareElement(fromRow, fromCol);
        const kingToSquare = this.getSquareElement(toRow, toCol);
        const rookFromSquare = this.getSquareElement(fromRow, rookFromCol);
        const rookToSquare = this.getSquareElement(fromRow, rookToCol);
        
        // Ottieni i pezzi per l'animazione
        const king = this.game.board[toRow][toCol];
        const rook = this.game.board[fromRow][rookToCol];
        
        const kingSymbol = this.getPieceSymbol(king.type, king.color);
        const rookSymbol = this.getPieceSymbol(rook.type, rook.color);
        
        // Esegui entrambe le animazioni in parallelo con durata dinamica
        await Promise.all([
            this.animationManager.animateMove(kingFromSquare, kingToSquare, kingSymbol, king.color, animationDuration),
            this.animationManager.animateMove(rookFromSquare, rookToSquare, rookSymbol, rook.color, animationDuration)
        ]);
        
        console.log('🏰 Arrocco completato visivamente!');
    }

    async endFamousGame() {
        // Ferma l'autoplay
        this.pauseAutoPlay();
        
        // Ottieni informazioni sulla partita appena finita
        const gameInfo = this.famousGames.getGameInfo();
        console.log(`🏁 "${gameInfo.name}" completata!`);
        console.log(`🎭 ${gameInfo.white} vs ${gameInfo.black} (${gameInfo.year})`);
        
        try {
            // Determina il risultato della partita
            const gameState = this.game.getGameState();
            let result = null;
            
            if (gameState.status === 'checkmate') {
                result = {
                    type: 'checkmate',
                    winner: gameState.winner,
                    message: `${gameState.winner === 'white' ? 'Bianco' : 'Nero'} vince!`
                };
            } else if (gameState.status === 'stalemate') {
                result = {
                    type: 'stalemate',
                    winner: null,
                    message: 'Pareggio per stallo'
                };
            } else {
                // Per partite famose completate normalmente
                result = {
                    type: 'completed',
                    winner: this.determineHistoricalWinner(gameInfo),
                    message: 'Partita storica completata'
                };
            }
            
            // Mostra il risultato della partita (3 secondi)
            console.log('🏆 Mostrando risultato...');
            await this.animationManager.showGameResult(gameInfo, result);
            
            // Animazione di reset della scacchiera (2.5 secondi)
            console.log('🔄 Avvio animazione reset...');
            await this.animationManager.animateBoardReset();
            
            // Prepara la prossima partita
            this.famousGames.nextGame();
            this.showGameInfo();
            this.game.reset(); // Reset logico senza creare la board visualmente
            this.updatePlayerNames();
            
            // Pausa aggiuntiva di 1 secondo
            console.log('⏳ Pausa prima della nuova partita...');
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Animazione di setup della nuova partita
            console.log('⚡ Avvio setup nuova partita...');
            await this.animationManager.animateBoardSetup(this.game.board);
            
            // Avvia la nuova partita
            console.log('🎮 Avvio nuova partita!');
            setTimeout(() => {
                this.startAutoPlay();
            }, 500);
            
        } catch (error) {
            console.error('❌ Errore durante la transizione tra partite:', error);
            // Fallback al metodo precedente in caso di errore
            this.resetGame();
            this.updatePlayerNames();
            setTimeout(() => {
                this.startAutoPlay();
            }, 1000);
        }
    }

    // Determina il vincitore storico basato sui nomi dei giocatori noti
    determineHistoricalWinner(gameInfo) {
        // Database di risultati storici basato sui nomi delle partite famose - TUTTE con scacco matto
        const historicalResults = {
            "Kasparov vs Topalov 1999": "white", // Kasparov vince (scacco matto)
            "Fischer vs Byrne 1956": "black",   // Fischer (nero) vince (scacco matto)
            "Morphy vs Duke of Brunswick 1858": "white", // Morphy vince (scacco matto)
            "Anderssen vs Kieseritzky 1851": "white", // Anderssen vince (scacco matto - Immortal Game)
            "Legall vs Saint Brie 1750": "white", // Legall vince (scacco matto - Legall's Mate)
            "Philidor vs NN 1750": "white", // Philidor vince (scacco matto - Smothered Mate)
            "Reti vs Tartakower 1910": "white", // Reti vince (scacco matto)
            "Steinitz vs Von Bardeleben 1895": "white", // Steinitz vince (scacco matto)
            "Rotlewi vs Rubinstein 1907": "black", // Rubinstein vince (scacco matto)
            "Greco vs NN 1620": "white" // Greco vince (scacco matto - Greco's Mate)
        };
        
        const winner = historicalResults[gameInfo.name];
        
        // Se non troviamo risultato nel database, verifica se la partita è finita con scacco matto
        if (!winner) {
            const gameState = this.game.getGameState();
            if (gameState.status === 'checkmate') {
                return gameState.winner;
            } else if (gameState.status === 'stalemate') {
                return null; // Pareggio per stallo
            }
            // Per altre partite senza risultato noto, assumiamo pareggio
            return null;
        }
        
        return winner;
    }

    getSimpleAIMove() {
        const allMoves = this.game.getAllPossibleMoves();
        if (allMoves.length === 0) return null;

        // AI semplice ma efficace per un'esperienza rilassante
        const scoredMoves = allMoves.map(move => ({
            ...move,
            score: this.evaluateMove(move)
        }));

        // Ordina per punteggio con un po' di casualità per varietà
        scoredMoves.sort((a, b) => {
            const scoreDiff = b.score - a.score;
            // Aggiungi un po' di casualità per rendere il gioco più interessante
            return scoreDiff + (Math.random() - 0.5) * 0.3;
        });

        // Scegli tra le migliori 3 mosse per varietà
        const topMoves = scoredMoves.slice(0, 3);
        return topMoves[Math.floor(Math.random() * topMoves.length)];
    }

    evaluateMove(move) {
        let score = 0;
        const board = this.game.board;
        const targetPiece = board[move.to.row][move.to.col];

        // Punteggio per catture
        if (targetPiece) {
            const pieceValues = {
                'pawn': 1, 'knight': 3, 'bishop': 3,
                'rook': 5, 'queen': 9, 'king': 100
            };
            score += pieceValues[targetPiece.type] || 0;
        }

        // Punteggio per controllo del centro
        const centerDistance = Math.abs(move.to.row - 3.5) + Math.abs(move.to.col - 3.5);
        score += (7 - centerDistance) * 0.1;

        // Punteggio per sviluppo dei pezzi (fase di apertura)
        if (this.game.moveCount < 10) {
            if (move.piece.type === 'knight' || move.piece.type === 'bishop') {
                score += 0.5;
            }
            if (move.from.row === (move.piece.color === 'white' ? 7 : 0)) {
                score += 0.3; // Sviluppa pezzi dalla prima riga
            }
        }

        // Evita mosse pericolose per il re
        if (move.piece.type === 'king') {
            score -= 0.5;
        }

        // Punteggio per avanzamento dei pedoni
        if (move.piece.type === 'pawn') {
            const direction = move.piece.color === 'white' ? -1 : 1;
            const advancement = (move.to.row - move.from.row) * direction;
            score += advancement * 0.2;
        }

        return score;
    }

    getSquareElement(row, col) {
        const chessboard = document.getElementById('chessboard');
        return chessboard.children[row * 8 + col];
    }

    updateGameInfo() {
        document.getElementById('currentPlayer').textContent = 
            `TURN: ${this.game.currentPlayer === 'white' ? 'WHITE' : 'BLACK'}`;
        document.getElementById('moveCount').textContent = 
            `MOVES: ${this.game.moveCount}`;
        document.getElementById('gamePhase').textContent = 
            `PHASE: ${this.game.getGamePhase().toUpperCase()}`;
        document.getElementById('lastMoveText').textContent = 
            this.game.getLastMoveNotation();

        // Aggiorna i nomi dei giocatori
        this.updatePlayerNames();
    }

    getPieceSymbol(pieceType, pieceColor) {
        // Percorsi delle immagini PNG per i pezzi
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

    updatePlayerNames() {
        const gameInfo = this.famousGames.getGameInfo();
        
        // Aggiorna nome giocatore nero (sopra)
        const blackPlayerEl = document.getElementById('blackPlayerName');
        if (blackPlayerEl) {
            const textEl = blackPlayerEl.querySelector('.player-text');
            if (textEl) {
                textEl.textContent = gameInfo.black;
            }
        }
        
        // Aggiorna nome giocatore bianco (sotto)
        const whitePlayerEl = document.getElementById('whitePlayerName');
        if (whitePlayerEl) {
            const textEl = whitePlayerEl.querySelector('.player-text');
            if (textEl) {
                textEl.textContent = gameInfo.white;
            }
        }
    }

    updateBoardDisplay() {
        // Aggiorna completamente la scacchiera per riflettere lo stato del gioco
        // Questo è importante per mosse speciali come en passant che rimuovono pezzi
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const square = this.getSquareElement(row, col);
                const piece = this.game.board[row][col];
                
                if (piece) {
                    const pieceImagePath = this.game.getPieceSymbol(piece);
                    square.innerHTML = `<div class="piece" data-color="${piece.color}">
                        <img src="${pieceImagePath}" alt="${piece.color} ${piece.type}" draggable="false">
                    </div>`;
                } else {
                    square.innerHTML = '';
                }
            }
        }
    }

    checkAndHighlightGameState() {
        const gameState = this.game.getGameState();
        console.log(`🔍 Debug checkAndHighlightGameState: status = ${gameState.status}, player = ${this.game.currentPlayer}`);
        
        // Trova la posizione del re del giocatore che deve muovere (quello attualmente sotto controllo)
        let kingSquare = null;
        let targetPlayer = this.game.currentPlayer; // Il giocatore che deve muovere ora
        
        if (gameState.status === 'check' || gameState.status === 'checkmate') {
            // Per check/checkmate, il re da evidenziare è quello del giocatore corrente (che deve muovere)
            const kingPos = this.game.findKingPosition(targetPlayer);
            console.log(`👑 Re ${targetPlayer} trovato in posizione:`, kingPos);
            if (kingPos) {
                kingSquare = this.getSquareElement(kingPos.row, kingPos.col);
                console.log(`👑 Elemento DOM del re:`, kingSquare);
            }
        } else if (gameState.status === 'stalemate') {
            // Per stalemate, evidenziamo il re che non può muoversi
            const kingPos = this.game.findKingPosition(targetPlayer);
            console.log(`👑 Re stalemate ${targetPlayer} trovato in posizione:`, kingPos);
            if (kingPos) {
                kingSquare = this.getSquareElement(kingPos.row, kingPos.col);
            }
        }
        
        // Evidenzia lo stato con delay per permettere alle animazioni di movimento di completarsi
        setTimeout(() => {
            console.log(`⚡ Avviando animazione per stato: ${gameState.status}`);
            console.log(`⚡ KingSquare passato:`, kingSquare);
            if (kingSquare) {
                console.log(`⚡ Classi attuali del re:`, kingSquare.className);
            }
            this.animationManager.highlightGameState(gameState, kingSquare);
        }, 400); // Aumentato delay per essere sicuri che l'animazione movimento sia finita
        
        // Log per debug
        if (gameState.status !== 'normal') {
            console.log(`🎯 Stato gioco: ${gameState.status} - ${gameState.message}`);
        }
    }

    endGame(gameState) {
        this.pauseAutoPlay();
        this.game.isGameActive = false;
        
        // Mostra overlay fine partita
        const overlay = document.getElementById('gameOverOverlay');
        const title = document.getElementById('gameOverTitle');
        const message = document.getElementById('gameOverMessage');
        
        if (gameState.status === 'checkmate') {
            title.textContent = 'Scacco Matto!';
            message.textContent = `${gameState.winner === 'white' ? 'Bianco' : 'Nero'} vince la partita!`;
        } else if (gameState.status === 'stalemate') {
            title.textContent = 'Patta!';
            message.textContent = 'Partita terminata per stallo.';
        }
        
        overlay.style.display = 'flex';
        
        console.log('🏁 Partita terminata:', gameState.message);
    }

    startAutoPlay() {
        if (this.isAutoPlaying) return;
        
        this.isAutoPlaying = true;
        this.game.isGameActive = true;
        document.getElementById('playBtn').style.opacity = '0.5';
        document.getElementById('pauseBtn').style.opacity = '1';
        
        console.log('🎮 Auto-play avviato! Speed:', this.autoPlaySpeed);
        
        this.makeAutoMove();
    }

    pauseAutoPlay() {
        this.isAutoPlaying = false;
        if (this.autoPlayTimeout) {
            clearTimeout(this.autoPlayTimeout);
            this.autoPlayTimeout = null;
        }
        
        document.getElementById('playBtn').style.opacity = '1';
        document.getElementById('pauseBtn').style.opacity = '0.5';
    }

    resetGame() {
        this.pauseAutoPlay();
        this.game.reset();
        this.createBoard();
        this.updateGameInfo();
        this.deselectSquare();
        
        // Riavvia automaticamente dopo il reset
        setTimeout(() => {
            this.startAutoPlay();
        }, 1000);
    }

    setSpeed(speed) {
        this.autoPlaySpeed = speed;
    }

    startNewGame() {
        // Nascondi overlay
        document.getElementById('gameOverOverlay').style.display = 'none';
        
        // Reset del gioco
        this.resetGame();
        
        // Passa alla partita successiva
        this.famousGames.nextGame();
        this.showGameInfo();
        
        console.log('🆕 Nuova partita famosa iniziata!');
    }

    setupEventListeners() {
        // Controlli del gioco
        document.getElementById('playBtn').addEventListener('click', () => {
            this.startAutoPlay();
        });

        document.getElementById('pauseBtn').addEventListener('click', () => {
            this.pauseAutoPlay();
        });

        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetGame();
        });

        // Controllo velocità
        document.getElementById('speedSlider').addEventListener('input', (e) => {
            this.setSpeed(parseInt(e.target.value));
        });

        // Controlli atmosfera
        document.getElementById('soundToggle').addEventListener('change', (e) => {
            this.animationManager.toggleSound();
            console.log(`🔊 Suono ${this.animationManager.soundEnabled ? 'attivato' : 'disattivato'}`);
        });

        document.getElementById('particlesToggle').addEventListener('change', (e) => {
            this.animationManager.toggleParticles();
        });

        // Nuova partita
        document.getElementById('newGameBtn').addEventListener('click', () => {
            this.startNewGame();
        });

        // Gestione finestra (per widget desktop)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAutoPlay();
            } else if (this.game.isGameActive) {
                setTimeout(() => this.startAutoPlay(), 1000);
            }
        });
    }
}

// Inizializza l'applicazione quando il DOM è pronto
document.addEventListener('DOMContentLoaded', () => {
    window.chessApp = new ChessLoFiApp();
});

// Gestione del ridimensionamento per ottimizzazione widget
window.addEventListener('resize', () => {
    // Aggiungi logica per ridimensionamento se necessario
});

// Previeni il menu contestuale per un'esperienza più pulita
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Aggiungi stili per selezione e stati
const gameStyles = `
.square.selected {
    background: radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%) !important;
    box-shadow: inset 0 0 0 3px rgba(59, 130, 246, 0.8);
    animation: selectedPulse 1.5s infinite;
}

@keyframes selectedPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

.control-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.info-panel {
    transition: all 0.3s ease;
}

.info-panel:hover {
    background: rgba(255, 255, 255, 0.15);
}

/* Stili per animazioni fluide */
.piece {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.square {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Effetti hover minimal per immagini */
.square:hover .piece {
    transform: scale(1.03);
}

.square:hover .piece[data-color="white"] img {
    filter: brightness(1.15) contrast(1.05) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
}

.square:hover .piece[data-color="black"] img {
    filter: brightness(1.05) contrast(1.05) drop-shadow(0 1px 2px rgba(255, 255, 255, 0.2));
}
`;

const gameStyleSheet = document.createElement('style');
gameStyleSheet.textContent = gameStyles;
document.head.appendChild(gameStyleSheet);
