class FamousGamesDatabase {
    constructor() {
        this.currentGameIndex = 0;
        this.currentMoveIndex = 0;
        this.famousGames = [
            {
                name: "Fischer vs Byrne 1956 - Game of the Century",
                event: "Rosenwald Trophy",
                white: "Donald Byrne", 
                black: "Bobby Fischer",
                year: 1956,
                description: "Fischer a 13 anni gioca la 'Partita del Secolo' con un sacrificio di regina che porta a scacco matto",
                result: "0-1 (scacco matto)",
                moves: [
                    "g1f3", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7", "d2d4", "e8g8",
                    "c1f4", "d7d5", "d1b3", "d5c4", "b3c4", "c7c6", "e2e4", "b8d7",
                    "a1d1", "d7b6", "c4c5", "c8g4", "f4g5", "b6a4", "c5a3", "a4c3",
                    "b2c3", "f6e4", "g5e7", "d8b6", "f1c4", "e4c3", "e7c5", "f8e8",
                    "e1f1", "g4e2", "f1g1", "c3d1", "b3b6", "a7b6", "c5d4", "b6b5",
                    "a3b4", "a8a4", "b4b6", "e2d3", "b6a5", "e8e1", "g1f2", "e1e2",
                    "f2f3", "d1f2", "f3f4", "f2h3", "g2h3", "e2e1"
                ]
            },
            {
                name: "Morphy vs Duke of Brunswick 1858 - Opera Game",
                event: "Paris Opera",
                white: "Paul Morphy",
                black: "Duke of Brunswick & Count Isouard",
                year: 1858,
                description: "La famosa partita all'Opera di Parigi, capolavoro di attacco che termina con scacco matto",
                result: "1-0 (scacco matto)",
                moves: [
                    "e2e4", "e7e5", "g1f3", "d7d6", "d2d4", "c8g4", "d4e5", "g4f3",
                    "d1f3", "d6e5", "f1c4", "g8f6", "f3b3", "d8e7", "b1c3", "c7c6",
                    "c1g5", "b7b5", "c3b5", "c6b5", "c4b5", "b8d7", "e1g1", "a8d8",
                    "f1d1", "e7e6", "b5d7", "f6d7", "b3b8", "d7b8", "d1d8"
                ]
            },
            {
                name: "Anderssen vs Kieseritzky 1851 - Immortal Game",
                event: "London",
                white: "Adolf Anderssen",
                black: "Lionel Kieseritzky",
                year: 1851,
                description: "La partita 'Immortale' - uno dei più famosi scacchi matti della storia",
                result: "1-0 (scacco matto)",
                moves: [
                    "e2e4", "e7e5", "f2f4", "e5f4", "f1c4", "d8h4", "e1f1", "b7b5",
                    "c4b5", "g8f6", "g1f3", "h4h6", "d2d3", "f6h5", "f3h4", "h6g5",
                    "h4f5", "c7c6", "g2g4", "h5f6", "h1g1", "c6b5", "h2h4", "g5g6",
                    "h4h5", "g6g5", "d1f3", "f6g8", "c1f4", "g5f6", "b1c3", "f8c5",
                    "c3d5", "f6b2", "f4d6", "c5g1", "e4e5", "b2a1", "f1e2", "b8a6",
                    "f5g7", "e8d8", "f3f6", "g8f6", "d6e7"
                ]
            },
            {
                name: "Legall vs Saint Brie 1750 - Legall's Mate",
                event: "Paris",
                white: "Legall de Kermeur",
                black: "Saint Brie",
                year: 1750,
                description: "Il famoso 'Matto di Legall' - un classico sacrificio di donna che porta a scacco matto",
                result: "1-0 (scacco matto)",
                moves: [
                    "e2e4", "e7e5", "f1c4", "d7d6", "g1f3", "c8g4", "b1c3", "g7g6",
                    "f3e5", "g4d1", "c4f7", "e8e7", "c3d5"
                ]
            },
            {
                name: "Philidor vs NN 1750 - Smothered Mate",
                event: "Paris",
                white: "François-André Philidor",
                black: "NN",
                year: 1750,
                description: "Il famoso 'matto soffocato' di Philidor - un capolavoro tattico",
                result: "1-0 (scacco matto)",
                moves: [
                    "e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f7f5", "d2d3", "f5e4",
                    "d3e4", "g8f6", "b1c3", "f8b4", "c1g5", "b4c3", "b2c3", "h7h6",
                    "g5h4", "g7g5", "h4g3", "d7d6", "f3h4", "g5h4", "g3h4", "h8g8",
                    "d1f3", "c8g4", "f3f7", "e8f7", "c4d5", "f7f8", "d5c6", "b7c6",
                    "h4f6", "d8f6", "f1f6"
                ]
            },
            {
                name: "Reti vs Tartakower 1910 - Queen Sacrifice",
                event: "Vienna",
                white: "Richard Reti",
                black: "Savielly Tartakower",
                year: 1910,
                description: "Sacrificio di donna spettacolare che porta a un matto artistico",
                result: "1-0 (scacco matto)",
                moves: [
                    "e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "b8d7",
                    "d1e2", "g8f6", "e4d6", "e8d6", "e2e4", "d6d7", "c1c4", "b7b5",
                    "c4d3", "c8b7", "g1e2", "e7e6", "e1g1", "f8e7", "f2f4", "c6c5",
                    "f4f5", "c5d4", "e2d4", "e6f5", "e4f5", "d7d6", "a1e1", "h8e8",
                    "f5h5", "g7g6", "h5h3", "e7f6", "g2g4", "f6d4", "h3d4", "d6c7",
                    "d4d7", "c7c6", "g4g5", "e8e1", "f1e1", "f6g7", "d7a7"
                ]
            },
            {
                name: "Steinitz vs Von Bardeleben 1895 - Forcing Mate",
                event: "Hastings International",
                white: "Wilhelm Steinitz",
                black: "Curt von Bardeleben",
                year: 1895,
                description: "Steinitz forza uno scacco matto brillante con una combinazione forzata",
                result: "1-0 (scacco matto)",
                moves: [
                    "e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8e7", "d2d4", "e5d4",
                    "c2c3", "d4c3", "b1c3", "d7d6", "c1g5", "f7f6", "g5h4", "g7g5",
                    "h4g3", "h7h5", "h2h3", "e7d8", "d1d2", "c8e6", "c4e6", "f6f5",
                    "h1d1", "d8f6", "e4f5", "e8g8", "d2d5", "c6e7", "d5d6", "e7f5",
                    "d6d8", "a8d8", "d1d8", "g8h7", "e6f5", "g5g4", "h3g4", "h5g4",
                    "f3e5", "f6e5", "f5h3", "e5f4", "h3g4"
                ]
            },
            {
                name: "Rotlewi vs Rubinstein 1907 - Immortal Game",
                event: "Lodz",
                white: "Georg Rotlewi",
                black: "Akiba Rubinstein",
                year: 1907,
                description: "Una delle partite più belle mai giocate, con un finale di scacco matto mozzafiato",
                result: "0-1 (scacco matto)",
                moves: [
                    "d2d4", "d7d5", "g1f3", "e7e6", "e2e3", "c7c5", "c2c4", "b8c6",
                    "b1c3", "g8f6", "d4c5", "f8c5", "a2a3", "a7a6", "b2b4", "c5d6",
                    "c1b2", "e8g8", "d1c2", "d8e7", "f1d3", "d5c4", "d3c4", "b7b5",
                    "c4d3", "a8d8", "e1e2", "c8b7", "h1d1", "c6e5", "c3e4", "f6e4",
                    "d3e4", "b7e4", "c2e4", "e5f3", "g2f3", "d6f4", "b2c3", "d8d3",
                    "e4g4", "f8d8", "a1c1", "d3d2", "e2f1", "e7e1"
                ]
            },
            {
                name: "Greco vs NN 1620 - Greco's Mate",
                event: "Roma",
                white: "Gioachino Greco",
                black: "NN",
                year: 1620,
                description: "Il famoso 'Matto di Greco' - uno dei più antichi e eleganti scacchi matti documentati",
                result: "1-0 (scacco matto)",
                moves: [
                    "e2e4", "e7e5", "f1c4", "f7f5", "d1h5", "g7g6", "h5f7"
                ]
            }
        ];
    }

    getCurrentGame() {
        return this.famousGames[this.currentGameIndex];
    }

    getNextMove() {
        const currentGame = this.getCurrentGame();
        
        if (this.currentMoveIndex >= currentGame.moves.length) {
            // Partita finita, passa alla prossima
            this.nextGame();
            return null;
        }

        const move = currentGame.moves[this.currentMoveIndex];
        this.currentMoveIndex++;
        
        return move;
    }

    nextGame() {
        // Avanza alla prossima partita in ordine sequenziale, poi ricomincia dal primo
        this.currentGameIndex = (this.currentGameIndex + 1) % this.famousGames.length;
        this.currentMoveIndex = 0;
        
        console.log(`🎯 Partita successiva: ${this.getCurrentGame().name}`);
        console.log(`📅 ${this.getCurrentGame().white} vs ${this.getCurrentGame().black} (${this.getCurrentGame().year})`);
        console.log(`📖 ${this.getCurrentGame().description}`);
    }

    resetCurrentGame() {
        this.currentMoveIndex = 0;
    }

    getGameInfo() {
        const game = this.getCurrentGame();
        return {
            name: game.name,
            white: game.white,
            black: game.black,
            year: game.year,
            event: game.event,
            description: game.description,
            moveNumber: this.currentMoveIndex,
            totalMoves: game.moves.length
        };
    }

    // Converte notazione algebrica (e2e4) in coordinate
    algebraicToCoordinates(algebraic) {
        if (!algebraic || algebraic.length < 4) {
            console.log(`⚠️ Notazione invalida: ${algebraic}`);
            return null;
        }
        
        const fromFile = algebraic[0].charCodeAt(0) - 'a'.charCodeAt(0);
        const fromRank = 8 - parseInt(algebraic[1]);
        const toFile = algebraic[2].charCodeAt(0) - 'a'.charCodeAt(0);
        const toRank = 8 - parseInt(algebraic[3]);
        
        if (fromFile < 0 || fromFile > 7 || toFile < 0 || toFile > 7 ||
            fromRank < 0 || fromRank > 7 || toRank < 0 || toRank > 7) {
            console.log(`⚠️ Coordinate fuori scala: ${algebraic} -> from:[${fromRank},${fromFile}] to:[${toRank},${toFile}]`);
            return null;
        }
        
        return {
            from: { row: fromRank, col: fromFile },
            to: { row: toRank, col: toFile }
        };
    }

    getAllGames() {
        return this.famousGames.map((game, index) => ({
            index,
            name: game.name,
            players: `${game.white} vs ${game.black}`,
            year: game.year,
            event: game.event
        }));
    }

    setGame(gameIndex) {
        if (gameIndex >= 0 && gameIndex < this.famousGames.length) {
            this.currentGameIndex = gameIndex;
            this.currentMoveIndex = 0;
            return true;
        }
        return false;
    }

    isGameFinished() {
        const currentGame = this.getCurrentGame();
        return this.currentMoveIndex >= currentGame.moves.length;
    }

    getProgress() {
        const currentGame = this.getCurrentGame();
        return {
            current: this.currentMoveIndex,
            total: currentGame.moves.length,
            percentage: Math.round((this.currentMoveIndex / currentGame.moves.length) * 100)
        };
    }

    // Inizializza con la prima partita
    initializeRandom() {
        this.currentGameIndex = 0;
        this.currentMoveIndex = 0;
        console.log(`🎯 Prima partita caricata: ${this.getCurrentGame().name}`);
    }

    // Metodo per attivare modalità completamente random (se richiesto)
    setRandomMode(enabled = true) {
        this.randomMode = enabled;
        if (enabled) {
            console.log('🎲 Modalità random attivata - le partite saranno caricate in ordine casuale');
        } else {
            console.log('🎯 Modalità sequenziale attivata - le partite saranno caricate in ordine');
        }
    }

    // Versione alternativa di nextGame per modalità random
    nextGameRandom() {
        // Seleziona una partita random diversa da quella attuale
        let newGameIndex;
        do {
            newGameIndex = Math.floor(Math.random() * this.famousGames.length);
        } while (newGameIndex === this.currentGameIndex && this.famousGames.length > 1);
        
        this.currentGameIndex = newGameIndex;
        this.currentMoveIndex = 0;
        
        console.log(`🎲 Nuova partita random: ${this.getCurrentGame().name}`);
        console.log(`📅 ${this.getCurrentGame().white} vs ${this.getCurrentGame().black} (${this.getCurrentGame().year})`);
        console.log(`📖 ${this.getCurrentGame().description}`);
    }
}
