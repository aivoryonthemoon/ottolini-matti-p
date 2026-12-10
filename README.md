# Matti P. — Mauro Ottolini

Sito per musicisti: due versioni audio (piano e corno, piano solo), cinque spartiti leggibili nella pagina, zoom e download. Copertina fornita da Lorenzo, con Mauro Ottolini al trombone. Crediti e dedica ripresi dalla partitura.

## Aprire il sito

Aprire `dist/index.html` in Brave, oppure eseguire `npm run dev` e visitare http://127.0.0.1:5193. Non servono dipendenze npm.

Gli MP3, i cinque PDF e il loro ZIP sono inclusi nel repository. I due WAV originali sono allegati alla release `v1.0.0`. Dopo il clone, scaricarli nella posizione prevista dai pulsanti del sito:

```sh
gh release download v1.0.0 --repo aivoryonthemoon/ottolini-matti-p --pattern 'M.P.PIANO.E.CORNO.wav' --output 'dist/files/M.P. PIANO E CORNO.wav'
gh release download v1.0.0 --repo aivoryonthemoon/ottolini-matti-p --pattern 'M.P.PIANO.SOLO.wav' --output 'dist/files/M.P. PIANO SOLO.wav'
```

Il repository e gli allegati della release sono pubblici. Sito online: https://aivoryonthemoon.github.io/ottolini-matti-p/

## Modifiche

- `dist/style.css`: stile e disposizione.
- `dist/app.js`: ascolto, scelta dello spartito e zoom.
- `render.py`: genera HTML e indice degli spartiti; `python3 render.py` riutilizza le pagine già renderizzate.
- `build.py`: rigenera i file derivati. Richiede Python 3, FFmpeg e Poppler (`pdftoppm`). Prima recuperare i WAV dalla release, poi eseguire `python3 build.py`; oppure indicare una cartella sorgente con `--source`.

Lo spartito scorre manualmente. Nessuna sincronizzazione automatica o evidenziazione delle note.

## Repertorio aggiunto

- Buster Keaton Blues: PDF di 15 pagine e cinque parti separate, con ascolto YouTube indicato da Mauro. Credito pubblicato: Mauro Ottolini.
- Noche de Rumba: PDF corretto completo di 11 pagine e cinque parti separate; nella parte singola della tuba le pagine seguono la numerazione 1, 2, 3.
- Presentazione di Mauro e crediti della registrazione di Matti P.: Giulio Scaramella al pianoforte, Nilo Caracristi al corno in Fa.

`prepare_repertoire.py` rigenera le nuove anteprime e `repertoire.json` usando PyMuPDF. Gli originali sono già in `dist/files`; i percorsi Desktop sono solo un fallback per la prima importazione. Poi eseguire `python3 render.py`.
Il logo Marco Pierobon non è incluso, come richiesto.

- LISA: PDF completo di 11 pagine e parti di flugelhorn, tromba, corno, trombone e tuba.
