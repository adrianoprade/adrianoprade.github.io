# Adriano Prade · Sito accademico

La cartella [docs](docs/) contiene il sito in inglese. I file sono statici e non richiedono un generatore, un database, dipendenze JavaScript o una procedura di compilazione. Questa guida resta fuori dalla cartella da servire con GitHub Pages.

## Vedere la pagina in locale

Dalla cartella del progetto, con Python 3 installato, esegui

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory docs
```

Apri [la pagina locale](http://127.0.0.1:3000/). Dopo ogni modifica salva il file e ricarica la pagina. Per fermare il server premi Ctrl+C. Servire solo `docs/` evita di esporre la cronologia Git e i file di lavoro.

## Aggiornare le informazioni

Apri [docs/index.html](docs/index.html) con un editor di testo. I commenti indicano l'inizio delle sezioni. Conserva gli identificatori come `id="talks"`, perché sono usati dai collegamenti del menu.

| Da aggiornare | Come fare |
| --- | --- |
| About | Cerca `id="about"` e modifica i due paragrafi `<p>`. Se cambi posizione o affiliazione aggiorna anche il titolo, la descrizione e i dati strutturati in testa al file. |
| Foto | Sostituisci `docs/assets/adriano-prade.jpg` con un JPEG quadrato. Verifica che non contenga posizione GPS o altri metadati privati e imposta `width` e `height` in pixel nel tag `img`. |
| Recapiti | Modifica l'elemento `address`. Per ogni email aggiorna sia il testo visibile sia il valore `mailto:`. Aggiorna anche il contatto nell'informativa. |
| Profili | Aggiorna i link nella lista `profiles` e gli URL corrispondenti in `sameAs` nei dati strutturati JSON. |
| CV | Sostituisci [docs/assets/cv.pdf](docs/assets/cv.pdf) con il nuovo PDF destinato al pubblico, usando lo stesso nome. Ricontrolla i dati personali, i metadati e i link prima di inviarlo. |
| Pubblicazioni | Copia un blocco da `<article>` a `</article>` sotto il relativo `<h3>`. Per un articolo accettato sposta il blocco e aggiorna stato, autori, rivista, anno, DOI e link. Togli i sottotitoli rimasti senza voci. |
| Talks e Organisation | Copia un elemento `<li>` nell'elenco adatto. Aggiorna la data visibile e l'attributo `datetime` nel formato `AAAA-MM`. |
| Teaching and mentoring | Inserisci una voce `<li>` nella lista appropriata. Conferma lo svolgimento di Linear Algebra prima di togliere “scheduled”. Evita nomi di studenti senza una base adeguata per pubblicarli. |
| Data di aggiornamento | Modifica “Last updated December 2026.” nel piè di pagina quando aggiorni i contenuti. La data è manuale. |

Per aggiungere una voce di seminario, adatta questa struttura sostituendo i testi fra parentesi quadre e la data.

```html
<li>
  <time datetime="2026-01">Jan 2026</time>
  <div><strong>[Seminar name]</strong><br>[Institution and location]</div>
</li>
```

I colori, le dimensioni e le regole per telefono sono in [docs/assets/site.css](docs/assets/site.css). Il menu e il tema sono gestiti da [docs/assets/site.js](docs/assets/site.js). Il carattere `sans-serif` dipende dal sistema del visitatore. Le icone e il disegno sono locali.

## Aggiungere una pagina

1. Crea un file HTML accanto a `index.html`, per esempio `research.html`. Riusa intestazione, foglio di stile, menu, script e piè di pagina.
2. Scrivi un titolo, una descrizione, un indirizzo canonico e un solo titolo principale pertinenti alla nuova pagina. Rimuovi i dati strutturati del profilo dalla copia se non sono pertinenti.
3. Per una pagina di testo puoi usare `<main class="wrap">`. Nella nuova pagina fai puntare nome, menu e collegamenti alla home a `index.html#about`, `index.html#talks` e così via. Fai puntare “Skip to content” al contenuto locale.
4. Aggiungi un collegamento alla nuova pagina dalla home e un elemento `<url>` in [docs/sitemap.xml](docs/sitemap.xml). Controlla il menu a larghezze intermedie se aggiungi nuove voci.

## Prima della pubblicazione

- Rileggi About, recapiti, stato degli articoli e insegnamenti futuri. Se cambia il recapito per le richieste di privacy, aggiornalo anche nel piè di pagina.
- Verifica l'[informativa e gli adempimenti](PRIVACY.md). Tutti i file in `docs/` potranno diventare pubblici. Un repository pubblico rende accessibili anche i file esterni a `docs/` e la cronologia.
- Tieni le bozze fuori dal repository. Solo `docs/assets/cv.pdf` fa eccezione alla regola che ignora i PDF. Verifica anche `git status --short` prima di inviare modifiche. I file già tracciati restano nella cronologia.
- Prova la pagina da telefono, con zoom al 200% e nei due temi. Con Tab controlla il collegamento iniziale, il menu, il tema e le pubblicazioni. Con Invio apri i link, con Esc chiudi il menu. Controlla che ogni titolo rimanga sotto la barra.
- Per questo progetto usa [Settings → Pages](https://github.com/adrianoprade/adrianoprade.github.io/settings/pages) → **Deploy from a branch → main → /docs → Save**. Il sito può essere pubblico anche se il repository rimane privato. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) richiede un piano compatibile con i repository privati, ad esempio GitHub Pro per un account personale. [GitHub Education](https://education.github.com/pack) offre Pro agli studenti idonei.
- Dopo l'attivazione, gli invii sul ramo configurato possono aggiornare automaticamente il sito. Vedi la [guida alle sorgenti di pubblicazione](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Come richiedere l'indicizzazione

1. Dopo la pubblicazione verifica, da una finestra privata senza login, che `https://adrianoprade.github.io/` sia raggiungibile in HTTPS. Apri anche `/robots.txt` e `/sitemap.xml`. Se scegli un altro dominio, correggi l'URL canonico, i dati strutturati, robots e sitemap.
2. In [Google Search Console](https://search.google.com/search-console/) aggiungi una proprietà **Prefisso URL** con `https://adrianoprade.github.io/`. Per la [verifica della proprietà](https://support.google.com/webmasters/answer/9008080?hl=it) puoi inserire il meta tag fornito da Google nel `<head>` della home oppure mettere il file HTML di verifica in `docs/`. Pubblica la modifica, verifica e mantieni il tag o il file. Non serve installare Google Analytics.
3. In **Sitemap** invia `https://adrianoprade.github.io/sitemap.xml`. In **Controllo URL** ispeziona la home, testa l'URL pubblicato e seleziona **Richiedi indicizzazione**. I frammenti `#talks` e simili sono parti della home e non vanno inviati singolarmente.
4. Se lo desideri, verifica il sito anche in [Bing Webmaster Tools](https://www.bing.com/webmasters/about) e invia la sitemap. Collegamenti dai tuoi profili accademici aiutano a trovare la pagina.

Il nome compare nel titolo, nel contenuto visibile e nei dati strutturati. I motori possono leggere il testo anche senza JavaScript. La [richiesta di scansione](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) non garantisce indicizzazione, tempi, posizione per il proprio nome, anteprima, risultati arricchiti o inclusione in Google Scholar. Ripetere la richiesta non accelera il processo.
