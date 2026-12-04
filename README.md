# Golding Eventi — sito

Sito statico (HTML + CSS + JS vanilla). **Tutti i contenuti si modificano in un
solo file: `data.js`.** Non serve toccare `index.html`, `styles.css` o `app.js`.

## 1. Cosa sostituire SUBITO (in `data.js`)
Apri `data.js` e cambia le voci segnate con `SOSTITUIRE`:

| Dato | Dove | Note |
|---|---|---|
| **Telefono** | `contact.phoneDisplay` + `contact.whatsapp` | Lo STESSO numero in due formati. `whatsapp` = solo cifre con prefisso, es. `393331234567` |
| **Instagram / Facebook** | `social.instagram`, `social.facebook` | Solo l'handle, senza `@`. Lascia `""` per nascondere l'icona |
| **Coordinate mappa** | `contact.geo` | Lat/Lng esatti presi dalla scheda Google Maps |
| **Orari ufficio** | `hours.office` | Guidano l'indicatore "Ufficio aperto / Su appuntamento" |
| **Email / CAP** | `contact.email`, `contact.cap` | Verifica che siano corretti |

Cambiando **un solo numero di telefono** si aggiornano: pulsante "Chiama",
barra sticky, WhatsApp, link contatti e schema SEO.

> Il telefono e l'Instagram sono **placeholder**: finché non li sostituisci, i
> pulsanti "Chiama" e "WhatsApp" non puntano a un numero reale.

## 2. Dominio (SEO)
In `index.html` compaiono 3 URL assoluti con `https://goldingeventi.it/`
(`<link rel="canonical">`, `og:image`, `og:title`). In `data.js` → `seo.url`.
Se il dominio finale è diverso, aggiorna questi punti (e `robots.txt` +
`sitemap.xml`).

## 3. Deploy su GitHub Pages
```bash
cd golding
gh repo create golding --public --source=. --remote=origin --push
gh api --method POST repos/scintillaanselmo0-cell/golding/pages \
  -f source[branch]=main -f source[path]=/
```
Il file `.nojekyll` è già incluso: evita che GitHub scarti la cartella
`assets/` (video compreso). Per il dominio custom aggiungi un file `CNAME`
con dentro `goldingeventi.it` e imposta il DNS su Aruba.

## 4. Struttura file
```
index.html          markup + meta/OG (statici)
styles.css          stile (mobile-first 390px)
app.js              render da data.js, form→WhatsApp, orari, JSON-LD
data.js             >>> UNICA FONTE DI VERITÀ <<<
assets/img/         foto .webp, favicon, og-image
assets/media/       video hero
.nojekyll robots.txt sitemap.xml
```

## 5. Foto
Le 8 foto fornite erano a bassa risoluzione (≈425px, da Google). Quando hai
scatti in alta qualità, sostituiscili in `assets/img/` mantenendo gli stessi
nomi file, oppure aggiorna i percorsi e le dimensioni `w/h` in `data.gallery`.
