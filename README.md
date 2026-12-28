# DealRadar — sito starter

Sito statico in italiano, pronto per essere pubblicato gratuitamente con GitHub Pages.

## Cosa c'è già
- pagina responsive con ricerca;
- schede offerte alimentate da `data/offers.json`;
- nessun account o token necessario per vedere il sito;
- messaggio iniziale finché non vengono configurate fonti reali.

## Pubblicazione
1. Crea un account GitHub, se non ne hai già uno.
2. Crea un nuovo repository pubblico chiamato `dealradar`.
3. Carica tutti i file e le cartelle di questo progetto nel repository.
4. Vai in **Settings → Pages**.
5. In **Build and deployment**, seleziona **Deploy from a branch**, branch `main`, cartella `/ (root)`, poi Save.
6. Attendi la pubblicazione: GitHub mostrerà l'indirizzo del sito nella stessa pagina.

## Aggiungere offerte
Il sito legge `data/offers.json`. Ogni voce deve avere:
```json
[
  {
    "title": "Nome prodotto / offerta",
    "category": "Tecnologia",
    "description": "Descrizione verificata dell'offerta",
    "url": "https://negozio.example/prodotto"
  }
]
```
Usa solo dati e immagini che hai il diritto di ripubblicare e link diretti verificati. Non inventare sconti o prezzi. Controlla i termini delle fonti prima di automatizzare la raccolta.

## Monetizzazione
I link affiliati si possono inserire solo dopo l'accettazione nel relativo programma. Indica chiaramente quando un link è affiliato/pubblicitario e rispetta le regole del programma. Le commissioni non sono garantite.
