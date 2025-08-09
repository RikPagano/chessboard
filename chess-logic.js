class ChessGame {
    constructor() {
        this.board = this.initializeBoard();
        this.currentPlayer = 'white';
        this.moveCount = 0;
        this.gameHistory = [];
        this.isGameActive = true;
        
        // Posizioni iniziali dei pezzi con immagini PNG
        this.pieces = {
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
    }

    initializeBoard() {
        // Crea scacchiera 8x8 vuota
        const board = Array(8).fill(null).map(() => Array(8).fill(null));
        
        // Posiziona i pezzi bianchi
        board[7] = [
            { type: 'rook', color: 'white' },
            { type: 'knight', color: 'white' },
            { type: 'bishop', color: 'white' },
            { type: 'queen', color: 'white' },
            { type: 'king', color: 'white' },
            { type: 'bishop', color: 'white' },
            { type: 'knight', color: 'white' },
            { type: 'rook', color: 'white' }
        ];
        
        // Pedoni bianchi
        for (let i = 0; i < 8; i++) {
            board[6][i] = { type: 'pawn', color: 'white' };
        }
        
        // Posiziona i pezzi neri
        board[0] = [
            { type: 'rook', color: 'black' },
            { type: 'knight', color: 'black' },
            { type: 'bishop', color: 'black' },
            { type: 'queen', color: 'black' },
            { type: 'king', color: 'black' },
            { type: 'bishop', color: 'black' },
            { type: 'knight', color: 'black' },
            { type: 'rook', color: 'black' }
        ];
        
        // Pedoni neri
        for (let i = 0; i < 8; i++) {
            board[1][i] = { type: 'pawn', color: 'black' };
        }
        
        return board;
    }

    getPieceSymbol(piece) {
        if (!piece) return '';
        return this.pieces[piece.color][piece.type];
    }

    isValidPosition(row, col) {
        return row >= 0 && row < 8 && col >= 0 && col < 8;
    }

    getPossibleMoves(row, col) {
        const piece = this.board[row][col];
        if (!piece || piece.color !== this.currentPlayer) return [];

        const moves = [];
        
        switch (piece.type) {
            case 'pawn':
                moves.push(...this.getPawnMoves(row, col, piece.color));
                break;
            case 'rook':
                moves.push(...this.getRookMoves(row, col, piece.color));
                break;
            case 'knight':
                moves.push(...this.getKnightMoves(row, col, piece.color));
                break;
            case 'bishop':
                moves.push(...this.getBishopMoves(row, col, piece.color));
                break;
            case 'queen':
                moves.push(...this.getQueenMoves(row, col, piece.color));
                break;
            case 'king':
                moves.push(...this.getKingMoves(row, col, piece.color));
                break;
        }

        return moves.filter(move => this.isValidPosition(move.row, move.col));
    }

    getPawnMoves(row, col, color) {
        const moves = [];
        const direction = color === 'white' ? -1 : 1;
        const startRow = color === 'white' ? 6 : 1;

        // Movimento in avanti
        if (this.isValidPosition(row + direction, col) && !this.board[row + direction][col]) {
            moves.push({ row: row + direction, col });
            
            // Doppio movimento dalla posizione iniziale
            if (row === startRow && !this.board[row + 2 * direction][col]) {
                moves.push({ row: row + 2 * direction, col });
            }
        }

        // Catture diagonali
        [-1, 1].forEach(offset => {
            const newCol = col + offset;
            if (this.isValidPosition(row + direction, newCol)) {
                const target = this.board[row + direction][newCol];
                if (target && target.color !== color) {
                    moves.push({ row: row + direction, col: newCol });
                }
            }
        });

        return moves;
    }

    getRookMoves(row, col, color) {
        const moves = [];
        const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

        directions.forEach(([deltaRow, deltaCol]) => {
            for (let i = 1; i < 8; i++) {
                const newRow = row + deltaRow * i;
                const newCol = col + deltaCol * i;
                
                if (!this.isValidPosition(newRow, newCol)) break;
                
                const target = this.board[newRow][newCol];
                if (!target) {
                    moves.push({ row: newRow, col: newCol });
                } else {
                    if (target.color !== color) {
                        moves.push({ row: newRow, col: newCol });
                    }
                    break;
                }
            }
        });

        return moves;
    }

    getKnightMoves(row, col, color) {
        const moves = [];
        const knightMoves = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1]
        ];

        knightMoves.forEach(([deltaRow, deltaCol]) => {
            const newRow = row + deltaRow;
            const newCol = col + deltaCol;
            
            if (this.isValidPosition(newRow, newCol)) {
                const target = this.board[newRow][newCol];
                if (!target || target.color !== color) {
                    moves.push({ row: newRow, col: newCol });
                }
            }
        });

        return moves;
    }

    getBishopMoves(row, col, color) {
        const moves = [];
        const directions = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

        directions.forEach(([deltaRow, deltaCol]) => {
            for (let i = 1; i < 8; i++) {
                const newRow = row + deltaRow * i;
                const newCol = col + deltaCol * i;
                
                if (!this.isValidPosition(newRow, newCol)) break;
                
                const target = this.board[newRow][newCol];
                if (!target) {
                    moves.push({ row: newRow, col: newCol });
                } else {
                    if (target.color !== color) {
                        moves.push({ row: newRow, col: newCol });
                    }
                    break;
                }
            }
        });

        return moves;
    }

    getQueenMoves(row, col, color) {
        return [
            ...this.getRookMoves(row, col, color),
            ...this.getBishopMoves(row, col, color)
        ];
    }

    getKingMoves(row, col, color) {
        const moves = [];
        const directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1],           [0, 1],
            [1, -1],  [1, 0],  [1, 1]
        ];

        directions.forEach(([deltaRow, deltaCol]) => {
            const newRow = row + deltaRow;
            const newCol = col + deltaCol;
            
            if (this.isValidPosition(newRow, newCol)) {
                const target = this.board[newRow][newCol];
                if (!target || target.color !== color) {
                    moves.push({ row: newRow, col: newCol });
                }
            }
        });

        return moves;
    }

    makeMove(fromRow, fromCol, toRow, toCol) {
        const piece = this.board[fromRow][fromCol];
        if (!piece || piece.color !== this.currentPlayer) return false;

        // Validazione con logica interna
        const possibleMoves = this.getPossibleMoves(fromRow, fromCol);
        const isValidMove = possibleMoves.some(move => move.row === toRow && move.col === toCol);
        if (!isValidMove) return false;

        // Salva la mossa nella cronologia
        const capturedPiece = this.board[toRow][toCol];
        const moveNotation = this.getMoveNotation(fromRow, fromCol, toRow, toCol, piece, capturedPiece);

        return this.executeMoveLogic(fromRow, fromCol, toRow, toCol, piece, capturedPiece, moveNotation);
    }

    // Metodo per partite famose - con validazione ma più permissiva
    makeForcedMove(fromRow, fromCol, toRow, toCol) {
        console.log(`🔨 makeForcedMove: [${fromRow},${fromCol}] → [${toRow},${toCol}]`);
        
        const piece = this.board[fromRow][fromCol];
        if (!piece) {
            console.log(`❌ Nessun pezzo in [${fromRow},${fromCol}]`);
            return false;
        }

        // Verifica che il pezzo appartenga al giocatore corrente
        if (piece.color !== this.currentPlayer) {
            console.log(`❌ Pezzo del colore sbagliato: ${piece.color}, turno: ${this.currentPlayer}`);
            return false;
        }

        console.log(`✅ Mossa validata: ${piece.type} ${piece.color}`);

        // Validazione base del movimento (senza check dopo la mossa)
        if (!this.isValidMoveForPiece(fromRow, fromCol, toRow, toCol, piece)) {
            console.log(`❌ Mossa illegale per ${piece.type}: [${fromRow},${fromCol}] → [${toRow},${toCol}]`);
            return false;
        }

        // Salva la mossa nella cronologia
        const capturedPiece = this.board[toRow][toCol];
        const moveNotation = this.getMoveNotation(fromRow, fromCol, toRow, toCol, piece, capturedPiece);

        return this.executeMoveLogic(fromRow, fromCol, toRow, toCol, piece, capturedPiece, moveNotation);
    }

    // Logica condivisa per eseguire la mossa
    executeMoveLogic(fromRow, fromCol, toRow, toCol, piece, capturedPiece, moveNotation) {
        
        this.gameHistory.push({
            from: { row: fromRow, col: fromCol },
            to: { row: toRow, col: toCol },
            piece: piece,
            captured: capturedPiece,
            moveNumber: this.moveCount + 1,
            notation: moveNotation
        });

        // Esegui la mossa base
        this.board[toRow][toCol] = piece;
        this.board[fromRow][fromCol] = null;

        // Gestione mosse speciali
        this.handleSpecialMoves(fromRow, fromCol, toRow, toCol, piece, moveNotation);

        // Cambia turno
        this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white';
        this.moveCount++;

        return true;
    }

    handleSpecialMoves(fromRow, fromCol, toRow, toCol, piece, moveNotation) {
        // 1. ARROCCO
        if (piece.type === 'king' && Math.abs(toCol - fromCol) === 2) {
            console.log('🏰 Arrocco rilevato!');
            this.handleCastling(fromRow, fromCol, toRow, toCol, piece.color);
        }

        // 2. EN PASSANT
        if (piece.type === 'pawn' && toCol !== fromCol && !this.board[toRow][toCol]) {
            console.log('👻 En passant rilevato!');
            this.handleEnPassant(fromRow, fromCol, toRow, toCol, piece.color);
        }

        // 3. PROMOZIONE PEDONE
        if (piece.type === 'pawn' && (toRow === 0 || toRow === 7)) {
            console.log('👑 Promozione rilevata!');
            this.handlePromotion(toRow, toCol, piece.color, moveNotation);
        }
    }

    handleCastling(fromRow, fromCol, toRow, toCol, color) {
        // Determina se è arrocco corto (O-O) o lungo (O-O-O)
        const isKingSide = toCol > fromCol; // Arrocco corto se il re va a destra
        
        let rookFromCol, rookToCol;
        
        if (isKingSide) {
            // Arrocco corto: torre da H a F
            rookFromCol = 7;
            rookToCol = 5;
        } else {
            // Arrocco lungo: torre da A a D
            rookFromCol = 0;
            rookToCol = 3;
        }

        // Sposta la torre
        const rook = this.board[fromRow][rookFromCol];
        if (rook && rook.type === 'rook') {
            this.board[fromRow][rookToCol] = rook;
            this.board[fromRow][rookFromCol] = null;
            console.log(`🏰 Torre spostata da [${fromRow},${rookFromCol}] a [${fromRow},${rookToCol}]`);
        }
    }

    handleEnPassant(fromRow, fromCol, toRow, toCol, color) {
        // En passant: rimuovi il pedone catturato
        const capturedRow = fromRow; // Il pedone catturato è sulla stessa riga di partenza
        this.board[capturedRow][toCol] = null;
        console.log(`👻 Pedone catturato en passant in [${capturedRow},${toCol}]`);
    }

    handlePromotion(toRow, toCol, color, moveNotation) {
        // Determina il pezzo di promozione dalla notazione
        let promotionPiece = 'queen'; // Default
        
        if (moveNotation.includes('=')) {
            const promotionChar = moveNotation.slice(-1).toLowerCase();
            switch (promotionChar) {
                case 'q': promotionPiece = 'queen'; break;
                case 'r': promotionPiece = 'rook'; break;
                case 'b': promotionPiece = 'bishop'; break;
                case 'n': promotionPiece = 'knight'; break;
            }
        }
        
        this.board[toRow][toCol] = { type: promotionPiece, color: color };
        console.log(`👑 Pedone promosso a ${promotionPiece}`);
    }

    // Trova la posizione del re di un determinato colore
    findKingPosition(color) {
        console.log(`🔍 Cercando re ${color}...`);
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece && piece.type === 'king' && piece.color === color) {
                    console.log(`👑 Re ${color} trovato in [${row},${col}]`);
                    return { row, col };
                }
            }
        }
        console.log(`❌ Re ${color} NON trovato!`);
        return null;
    }

    getMoveNotation(fromRow, fromCol, toRow, toCol, piece, capturedPiece) {
        const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
        const fromSquare = files[fromCol] + (8 - fromRow);
        const toSquare = files[toCol] + (8 - toRow);
        
        let notation = '';
        
        // Simbolo del pezzo (non per i pedoni)
        if (piece.type !== 'pawn') {
            notation += piece.type.charAt(0).toUpperCase();
        }
        
        // Cattura
        if (capturedPiece) {
            if (piece.type === 'pawn') {
                notation += files[fromCol]; // File di partenza per cattura di pedone
            }
            notation += 'x';
        }
        
        notation += toSquare;
        
        // Promozione (semplificata)
        if (piece.type === 'pawn' && (toRow === 0 || toRow === 7)) {
            notation += '=Q';
        }
        
        return notation;
    }

    // Validazione base di movimento per le partite famose
    isValidMoveForPiece(fromRow, fromCol, toRow, toCol, piece) {
        // Controlla che la destinazione sia valida
        if (!this.isValidPosition(toRow, toCol)) {
            return false;
        }

        // Non può catturare il proprio pezzo
        const targetPiece = this.board[toRow][toCol];
        if (targetPiece && targetPiece.color === piece.color) {
            return false;
        }

        // Validazione specifica per tipo di pezzo
        switch (piece.type) {
            case 'pawn':
                return this.isValidPawnMove(fromRow, fromCol, toRow, toCol, piece.color);
            case 'rook':
                return this.isValidRookMove(fromRow, fromCol, toRow, toCol);
            case 'knight':
                return this.isValidKnightMove(fromRow, fromCol, toRow, toCol);
            case 'bishop':
                return this.isValidBishopMove(fromRow, fromCol, toRow, toCol);
            case 'queen':
                return this.isValidQueenMove(fromRow, fromCol, toRow, toCol);
            case 'king':
                return this.isValidKingMove(fromRow, fromCol, toRow, toCol);
            default:
                return false;
        }
    }

    isValidPawnMove(fromRow, fromCol, toRow, toCol, color) {
        const direction = color === 'white' ? -1 : 1;
        const startRow = color === 'white' ? 6 : 1;
        const rowDiff = toRow - fromRow;
        const colDiff = Math.abs(toCol - fromCol);

        // Movimento in avanti
        if (colDiff === 0) {
            if (rowDiff === direction && !this.board[toRow][toCol]) {
                return true; // Un passo avanti
            }
            if (fromRow === startRow && rowDiff === 2 * direction && !this.board[toRow][toCol]) {
                return true; // Due passi dalla posizione iniziale
            }
        }
        // Cattura diagonale
        else if (colDiff === 1 && rowDiff === direction && this.board[toRow][toCol]) {
            return true;
        }

        return false;
    }

    isValidRookMove(fromRow, fromCol, toRow, toCol) {
        // Movimento orizzontale o verticale
        if (fromRow !== toRow && fromCol !== toCol) return false;

        // Verifica che il percorso sia libero
        return this.isPathClear(fromRow, fromCol, toRow, toCol);
    }

    isValidKnightMove(fromRow, fromCol, toRow, toCol) {
        const rowDiff = Math.abs(toRow - fromRow);
        const colDiff = Math.abs(toCol - fromCol);
        return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);
    }

    isValidBishopMove(fromRow, fromCol, toRow, toCol) {
        // Movimento diagonale
        if (Math.abs(toRow - fromRow) !== Math.abs(toCol - fromCol)) return false;

        // Verifica che il percorso sia libero
        return this.isPathClear(fromRow, fromCol, toRow, toCol);
    }

    isValidQueenMove(fromRow, fromCol, toRow, toCol) {
        return this.isValidRookMove(fromRow, fromCol, toRow, toCol) || 
               this.isValidBishopMove(fromRow, fromCol, toRow, toCol);
    }

    isValidKingMove(fromRow, fromCol, toRow, toCol) {
        const rowDiff = Math.abs(toRow - fromRow);
        const colDiff = Math.abs(toCol - fromCol);
        
        // Movimento normale del re (una casella)
        if (rowDiff <= 1 && colDiff <= 1) {
            return true;
        }
        
        // Arrocco (movimento di due caselle orizzontalmente)
        if (rowDiff === 0 && colDiff === 2) {
            // Per ora permettiamo l'arrocco nelle partite famose
            return true;
        }

        return false;
    }

    isPathClear(fromRow, fromCol, toRow, toCol) {
        const rowStep = toRow > fromRow ? 1 : (toRow < fromRow ? -1 : 0);
        const colStep = toCol > fromCol ? 1 : (toCol < fromCol ? -1 : 0);
        
        let currentRow = fromRow + rowStep;
        let currentCol = fromCol + colStep;
        
        while (currentRow !== toRow || currentCol !== toCol) {
            if (this.board[currentRow][currentCol] !== null) {
                return false; // Percorso bloccato
            }
            currentRow += rowStep;
            currentCol += colStep;
        }
        
        return true;
    }

    getAllPossibleMoves(color = this.currentPlayer) {
        const moves = [];
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece && piece.color === color) {
                    const pieceMoves = this.getPossibleMoves(row, col);
                    pieceMoves.forEach(move => {
                        moves.push({
                            from: { row, col },
                            to: { row: move.row, col: move.col },
                            piece: piece
                        });
                    });
                }
            }
        }
        
        return moves;
    }

    getRandomMove() {
        const possibleMoves = this.getAllPossibleMoves();
        if (possibleMoves.length === 0) return null;
        
        return possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
    }

    getGamePhase() {
        if (this.moveCount < 10) return 'opening';
        if (this.moveCount < 30) return 'middlegame';
        return 'endgame';
    }

    getLastMoveNotation() {
        if (this.gameHistory.length === 0) return '-';
        
        const lastMove = this.gameHistory[this.gameHistory.length - 1];
        const fromSquare = this.getSquareNotation(lastMove.from.row, lastMove.from.col);
        const toSquare = this.getSquareNotation(lastMove.to.row, lastMove.to.col);
        const pieceSymbol = this.getPieceSymbol(lastMove.piece);
        
        return `${pieceSymbol} ${fromSquare} → ${toSquare}`;
    }

    getSquareNotation(row, col) {
        const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
        const rank = 8 - row;
        return files[col] + rank;
    }

    isInCheck(color = this.currentPlayer) {
        // Trova il re del colore specificato
        let kingPos = null;
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece && piece.type === 'king' && piece.color === color) {
                    kingPos = { row, col };
                    break;
                }
            }
            if (kingPos) break;
        }

        if (!kingPos) return false; // Re non trovato

        // Controlla se qualche pezzo avversario può catturare il re
        const enemyColor = color === 'white' ? 'black' : 'white';
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece && piece.color === enemyColor) {
                    const moves = this.getPossibleMoves(row, col);
                    if (moves.some(move => move.row === kingPos.row && move.col === kingPos.col)) {
                        return true;
                    }
                }
            }
        }

        return false;
    }

    isCheckmate(color = this.currentPlayer) {
        if (!this.isInCheck(color)) return false;

        // Controlla se esistono mosse legali che salvino dal scacco
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece && piece.color === color) {
                    const moves = this.getPossibleMoves(row, col);
                    for (const move of moves) {
                        // Simula la mossa
                        const originalPiece = this.board[move.row][move.col];
                        this.board[move.row][move.col] = piece;
                        this.board[row][col] = null;

                        // Controlla se il re è ancora sotto scacco
                        const stillInCheck = this.isInCheck(color);

                        // Ripristina la posizione
                        this.board[row][col] = piece;
                        this.board[move.row][move.col] = originalPiece;

                        if (!stillInCheck) {
                            return false; // Trovata una mossa salvifica
                        }
                    }
                }
            }
        }

        return true; // Nessuna mossa può salvare dal scacco
    }

    isStalemate(color = this.currentPlayer) {
        if (this.isInCheck(color)) return false; // Non può essere stallo se sotto scacco

        // Controlla se esistono mosse legali
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece && piece.color === color) {
                    const moves = this.getPossibleMoves(row, col);
                    for (const move of moves) {
                        // Simula la mossa
                        const originalPiece = this.board[move.row][move.col];
                        this.board[move.row][move.col] = piece;
                        this.board[row][col] = null;

                        // Controlla se la mossa è legale (non mette il re sotto scacco)
                        const wouldBeInCheck = this.isInCheck(color);

                        // Ripristina la posizione
                        this.board[row][col] = piece;
                        this.board[move.row][move.col] = originalPiece;

                        if (!wouldBeInCheck) {
                            return false; // Trovata una mossa legale
                        }
                    }
                }
            }
        }

        return true; // Nessuna mossa legale disponibile
    }

    getGameState() {
        console.log(`🔍 Controllo stato del gioco per: ${this.currentPlayer}`);
        
        const isCheck = this.isInCheck(this.currentPlayer);
        console.log(`👑 Il ${this.currentPlayer} è sotto scacco: ${isCheck}`);
        
        if (this.isCheckmate(this.currentPlayer)) {
            const winner = this.currentPlayer === 'white' ? 'black' : 'white';
            console.log(`💀 CHECKMATE rilevato! Vince: ${winner}`);
            return { 
                status: 'checkmate', 
                winner: winner,
                message: `Scacco Matto! ${winner === 'white' ? 'Bianco' : 'Nero'} vince!`
            };
        }

        if (this.isStalemate(this.currentPlayer)) {
            console.log(`🤝 STALEMATE rilevato!`);
            return { 
                status: 'stalemate', 
                winner: null,
                message: 'Patta per Stallo!'
            };
        }

        if (isCheck) {
            console.log(`👑 CHECK rilevato per ${this.currentPlayer}!`);
            return { 
                status: 'check', 
                winner: null,
                message: `${this.currentPlayer === 'white' ? 'Bianco' : 'Nero'} sotto Scacco!`
            };
        }

        return { 
            status: 'normal', 
            winner: null,
            message: null
        };
    }

    calculateMaterialBalance() {
        const pieceValues = {
            'pawn': 1,
            'knight': 3,
            'bishop': 3,
            'rook': 5,
            'queen': 9,
            'king': 0
        };

        let whiteScore = 0;
        let blackScore = 0;
        const whiteCaptured = [];
        const blackCaptured = [];

        // Calcola materiale sulla scacchiera
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece) {
                    const value = pieceValues[piece.type] || 0;
                    if (piece.color === 'white') {
                        whiteScore += value;
                    } else {
                        blackScore += value;
                    }
                }
            }
        }

        // Aggiungi pezzi catturati dalla cronologia
        this.gameHistory.forEach(move => {
            if (move.captured) {
                const capturedSymbol = this.getPieceSymbol(move.captured);
                if (move.piece.color === 'white') {
                    // Bianco ha catturato un pezzo nero
                    blackCaptured.push(capturedSymbol);
                } else {
                    // Nero ha catturato un pezzo bianco
                    whiteCaptured.push(capturedSymbol);
                }
            }
        });

        return {
            white: whiteScore,
            black: blackScore,
            balance: whiteScore - blackScore,
            whiteCaptured,
            blackCaptured
        };
    }

    reset() {
        this.board = this.initializeBoard();
        this.currentPlayer = 'white';
        this.moveCount = 0;
        this.gameHistory = [];
        this.isGameActive = true;
    }
}
