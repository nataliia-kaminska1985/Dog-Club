🐶 Dog Club – Landing page per i servizi ai cani

Una landing page responsive per un club di servizi per cani: passeggiate, toelettatura, alimentazione, addestramento. Il sito è fatto con HTML, SCSS e JavaScript, senza framework.

È un progetto che ho fatto da sola, dopo il corso di front-end.

🔗 Demo: https://nataliia-kaminska1985.github.io/Dog-Club/dog_club.html

✨ Funzionalità
Sezioni del sito: hero, "Less talk and more walk" (passeggiate), categorie di servizi, recensioni dei clienti, contatti, footer.
Design responsive per mobile, tablet e desktop.
Menu mobile che si apre e si chiude con JavaScript.
Finestra modale "Contact us" con un modulo.
Modulo di contatto con checkbox.
Carosello delle recensioni scritto da me in JavaScript, senza librerie:
frecce avanti / indietro;
puntini (dots) creati in automatico, uno per ogni card.
Card dei servizi: Grooming, Nutrition, Training, Bathing.
Pagina Nutrition (in sviluppo).
🛠️ Tecnologie
HTML5 – struttura della pagina
SCSS (Sass) – stili con variabili, breakpoint e file separati
Metodologia BEM – per i nomi delle classi (es. hero-section__image)
JavaScript – menu mobile, finestra modale, carosello
📁 Struttura del progetto
Dog-Club/
├── dog_club.html     # pagina principale
├── nutrition.html    # pagina Nutrition (in sviluppo)
├── css/              # CSS generato da SCSS
├── scss/
│   ├── main.scss     # file principale che importa tutto
│   ├── components/   # bottoni, card, input, checkbox, form…
│   ├── layouts/      # header, hero, servizi, recensioni, contatti, footer…
│   └── utils/        # variabili, font, breakpoint
├── js/
│   ├── mobile-menu.js
│   ├── modal.js
│   └── carousel.js
└── images/

Breakpoint (in scss/utils/_variables.scss):

Dispositivo	Larghezza
Mobile	da 480px
Tablet	da 768px
Desktop	da 1280px
▶️ Come vedere il progetto

Online: apri il link della demo qui sopra.

Sul tuo computer:

Scarica il progetto:
bash
git clone https://github.com/nataliia-kaminska1985/Dog-Club.git
Apri il file dog_club.html nel browser.

Per modificare gli stili, cambia i file in scss/ e compila in css/main.css (per esempio con l'estensione Live Sass Compiler di VS Code).

💡 Cosa ho imparato
Creare da sola una landing page completa, dal design al codice.
Scrivere un carosello in JavaScript senza librerie (frecce, puntini, card).
Organizzare gli stili in SCSS con componenti, layout e variabili.
Rendere la pagina responsive con i breakpoint.
👩‍💻 Autrice

Nataliia Kaminska – Front-end / Full Stack Developer (junior) GitHub: nataliia-kaminska1985
