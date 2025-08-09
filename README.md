# ♟️ Chess LoFi - Scacchiera Rilassante

Una scacchiera moderna e rilassante che gioca da sola, perfetta come widget antistress da tenere sullo schermo mentre si fa altro.

## ✨ Caratteristiche

- **🎮 Gioco Automatico**: L'IA gioca da sola con mosse intelligenti e variegate
- **🎨 Design Moderno**: Interfaccia glassmorphism con gradienti fluidi
- **⚡ Animazioni Smooth**: Transizioni fluide e effetti particellari
- **🎵 Atmosfera Rilassante**: Suoni sintetici e particelle di sfondo
- **🎛️ Controlli Intuitivi**: Play/Pause, velocità regolabile, reset
- **📱 Responsive**: Ottimizzato per desktop e dispositivi mobili
- **🪟 Widget-Ready**: Perfetto come finestra secondaria o widget desktop

## 🚀 Come Usare

1. **Apri** `index.html` nel tuo browser
2. **Il gioco inizia automaticamente** dopo 1 secondo
3. **Controlla la velocità** con lo slider nella barra superiore
4. **Pausa/Riprendi** con i pulsanti di controllo
5. **Interagisci manualmente** cliccando sui pezzi (pausa temporaneamente l'auto-play)
6. **Personalizza l'atmosfera** con i toggle per suoni e particelle

## 🎯 Perfetto Per

- **Pause di lavoro** - Guardare qualche mossa durante le pause
- **Background** - Tenere aperto su uno schermo secondario
- **Relax** - Effetto antistress con animazioni fluide
- **Apprendimento** - Osservare strategie di gioco senza pressione

## 🎨 Caratteristiche Visive

- **Glassmorphism Design** con effetti di sfocatura
- **Animazioni Cubiche** per movimenti naturali
- **Particelle Fluttuanti** per atmosfera rilassante
- **Evidenziazione Mosse** con effetti luminosi
- **Palette Colori Moderna** con gradienti soft

## ⚙️ Controlli Disponibili

- **▶️ Play**: Avvia l'auto-play
- **⏸️ Pause**: Mette in pausa il gioco
- **🔄 Reset**: Ricomincia una nuova partita
- **🎚️ Velocità**: Regola l'intervallo tra le mosse (500ms - 3s)
- **🔊 Suoni**: Attiva/disattiva i suoni delle mosse
- **✨ Particelle**: Attiva/disattiva le particelle di sfondo

## 🎮 Interazione

- **Click su pezzo**: Selezione manuale (pausa temporaneamente l'AI)
- **Mosse evidenziate**: Visualizza le mosse possibili
- **Hover effects**: Effetti visivi sui pezzi e caselle
- **Auto-resume**: Riprende l'auto-play dopo 5 secondi di inattività

## 🛠️ Tecnologie

- **HTML5** - Struttura semantica
- **CSS3** - Animazioni e effetti moderni
- **Vanilla JavaScript** - Logica di gioco e animazioni
- **Web Audio API** - Generazione suoni sintetici
- **CSS Grid** - Layout responsive della scacchiera

## 📁 Struttura File

```
Chess LoFi/
├── index.html          # Struttura principale
├── style.css           # Stili e animazioni
├── chess-logic.js      # Logica del gioco degli scacchi
├── animation.js        # Sistema di animazioni
├── app.js             # Applicazione principale e AI
├── manifest.json      # Configurazione PWA
└── README.md          # Documentazione
```

## 🌟 Caratteristiche AI

L'intelligenza artificiale implementata:

- **Valutazione Posizionale**: Preferisce il controllo del centro
- **Sviluppo Pezzi**: Priorità allo sviluppo nell'apertura
- **Catture Intelligenti**: Valuta il valore dei pezzi catturati
- **Variabilità**: Aggiunge casualità per partite sempre diverse
- **Sicurezza Re**: Evita mosse pericolose per il re

## 🎨 Personalizzazione

Modifica facilmente:

- **Velocità default**: Cambia `autoPlaySpeed` in `app.js`
- **Colori tema**: Modifica i gradienti in `style.css`
- **Simboli pezzi**: Cambia gli Unicode in `chess-logic.js`
- **Effetti particelle**: Personalizza in `animation.js`

## 🔧 Ottimizzazioni Widget

- **Gestione visibilità**: Pausa automatica quando la finestra è nascosta
- **Performance**: Animazioni ottimizzate per CPU
- **Memoria**: Pulizia automatica delle particelle
- **Responsive**: Si adatta a diverse dimensioni finestra

---

**Buon relax con Chess LoFi! ♟️✨**
