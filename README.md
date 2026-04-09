# 📐 Flashcard — Rette in Geometria Analitica

App di studio interattiva con **100 flashcard** sul Capitolo 4 di *Matematica.blu 2.0 – Volume 3*: Piano cartesiano e retta.

**→ [Demo live su GitHub Pages](https://tuousername.github.io/flashcard-rette/)**

---

## Modalità

| Modalità | Descrizione |
|----------|-------------|
| **⬡ Studio** | Le card si girano al click/tocco. Segna ogni carta come "La so ✓" o "Da ripassare ↺". Filtra per paragrafo. |
| **⊞ Sfoglia** | Griglia di tutte le 100 carte, filtrabili per tipo. Click per rivelare la risposta. |
| **◎ Quiz** | Scegli numero di domande, tipo e paragrafo. 4 opzioni a scelta multipla con spiegazione. |

## Contenuto

100 flashcard distribuiti su 7 paragrafi:

| Paragrafo | Argomento |
|-----------|-----------|
| §1 | Punti e segmenti (distanza, punto medio) |
| §2 | Rette nel piano cartesiano (forma esplicita, pendenza, intercetta) |
| §3 | Posizione reciproca di due rette |
| §4 | Determinare l'equazione di una retta |
| §5 | Distanza di un punto da una retta |
| §6 | Luoghi geometrici e retta (asse, bisettrici) |
| §7 | Fasci di rette (proprio e improprio) |

Ogni paragrafo contiene domande di **Teoria**, **Esercizi** e **Ragionamento**.

## Struttura del progetto

```
flashcard-rette/
├── index.html   # App principale (single-page)
├── style.css    # Stile (dark navy/teal, DM typefaces)
├── cards.js     # Dataset 100 flashcard
├── app.js       # Logica delle tre modalità
└── README.md
```

## Pubblicazione su GitHub Pages

### Metodo 1 — Drag & drop (più semplice)

1. Crea un nuovo repository su [github.com/new](https://github.com/new), chiamalo `flashcard-rette`
2. Carica tutti e 4 i file (`index.html`, `style.css`, `cards.js`, `app.js`)
3. Vai in **Settings → Pages → Branch: main → / (root)** → **Save**
4. Dopo ~60 secondi l'app è live su `https://tuousername.github.io/flashcard-rette/`

### Metodo 2 — Git CLI

```bash
git init
git add .
git commit -m "Initial commit — 100 flashcard rette geometria analitica"
git branch -M main
git remote add origin https://github.com/TUOUSERNAME/flashcard-rette.git
git push -u origin main
```

Poi abilita GitHub Pages in **Settings → Pages → Branch: main**.

### Metodo 3 — GitHub CLI

```bash
gh repo create flashcard-rette --public --source=. --push
# Poi abilita Pages via Settings
```

## Tecnologie

- **HTML5 / CSS3 / Vanilla JS** — zero dipendenze, zero build step
- Font: [DM Serif Display + DM Sans + DM Mono](https://fonts.google.com/) (Google Fonts)
- Compatibile con tutti i browser moderni (Chrome, Firefox, Safari, Edge) e mobile

## Personalizzazione

Per aggiungere o modificare flashcard, edita `cards.js`. Ogni carta ha questo formato:

```js
{
  id:   1,           // numero univoco
  s:    1,           // paragrafo (1–7)
  type: "T",         // "T" Teoria | "E" Esercizio | "R" Ragionamento
  q:    "Domanda…",  // testo della domanda
  a:    "Risposta…", // spiegazione completa
  opts: ["A","B","C","D"], // 4 opzioni per il quiz
  ans:  2            // indice 0-based della risposta corretta
}
```

---

*Basato su Matematica.blu 2.0 – Volume 3 (nuova edizione) – Cap. 4 · Liceo Scientifico, Terzo anno*
