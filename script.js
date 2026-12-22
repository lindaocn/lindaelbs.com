/* =========================================================
   Translations
   English is the text written in index.html; it is read from
   the page at start-up, so only German and French live here.
   ========================================================= */
const translations = {
    de: {
        "skip": "Zum Inhalt springen",
        "nav-home": "Startseite",
        "nav-about": "Über mich",
        "nav-work": "Meine Arbeit",
        "nav-contact": "Kontakt",
        "nav-map": "Karte",
        "lang-label": "Sprache:",
        "hero-title": "In den Bergen geboren,<br>am Ozean zu Hause.",
        "hero-lead": "Studentin der Webentwicklung in Bordeaux. Ich baue Technik, bei der der Mensch im Mittelpunkt steht.",
        "status": "Auf der Suche nach einem Werkstudentenjob in Webentwicklung oder KI",
        "hero-work": "Meine Arbeit ansehen",
        "hero-cv": "Lebenslauf herunterladen",
        "about-title": "Über mich",
        "about-lead": "Deutsche Studentin der Webentwicklung in Frankreich, begeistert von menschenzentrierten Technologien wie künstlicher Intelligenz.",
        "about-text": "Nach neun Monaten als Au-pair in Cherbourg bin ich nach Bordeaux gezogen, um die digitale Welt aus einer internationalen Perspektive kennenzulernen. Neben dem Programmieren und politischen Debatten surfe und skate ich und lerne gerne Menschen aus anderen Ländern kennen.",
        "lang-title": "Sprachen",
        "lang-de": "Deutsch",
        "lang-en": "Englisch",
        "lang-fr": "Französisch",
        "lang-es": "Spanisch",
        "lang-native": "Muttersprache",
        "place": "Ort:",
        "newtab": " (öffnet in neuem Tab)",
        "newtab-ig": " (Instagram, öffnet in neuem Tab)",
        "newtab-fr": " (auf Französisch, öffnet in neuem Tab)",
        "newtab-de": " (auf Deutsch, öffnet in neuem Tab)",
        "d-apr-jul-26": "April – Juli 2026",
        "d-may-jul-25": "Mai – Juli 2025",
        "d-jan-26": "Januar 2026",
        "d-oct-25": "Oktober 2025",
        "d-sep-25": "September 2025",
        "d-mar-26": "März 2026",
        "d-may-26": "Mai 2026",
        "city-athens": "Athen",
        "city-athens-gr": "Athen (GR)",
        "d-since-0925": "Seit 09/2025",
        "d-since-0226": "Seit 02/2026",
        "d-since-0426": "Seit 04/2026",
        "d-since-0126": "Seit 01/2026",
        "d-since-25": "Seit 2025",
        "d-since-26": "Seit 2026",
        "code-title": "Code, der Menschen hilft",
        "code-sub": "Webentwicklung, Studium und Praktika",
        "indiy-kicker": "Full-Stack-Webentwicklung",
        "indiy-text": "Erasmus-Praktikum in Full-Stack-Webentwicklung bei The Music Factory Group. In einem internationalen Team habe ich indiy.com, ihre Plattform für Musikdienste, neu gestaltet und von Grund auf neu aufgebaut: das Frontend mit React und TypeScript, das Backend mit Node und Firebase.",
        "indiy-btn": "indiy.com besuchen",
        "osuny-title": "Osuny-Websites · noesya",
        "osuny-kicker": "Frontend-Webentwicklung",
        "osuny-text": "Praktikum bei der Genossenschaft noesya. Ich habe Designs in Osuny integriert, ein Open-Source-CMS auf Basis von Ruby on Rails und Sass, das als digitales Gemeingut entwickelt wird, mit sauberem, barrierefreiem und ökologischem Code.",
        "osuny-btn": "noesya entdecken",
        "bachelor-title": "Bachelor Multimedia und Internet",
        "bachelor-text": "Technisches Universitätsinstitut (IUT) Bordeaux Montaigne. Schwerpunkt Webentwicklung und interaktive Geräte, mit Kenntnissen in User Experience und Design.",
        "opquast-title": "Opquast-Zertifikat · 750/1000",
        "opquast-text": "Zertifizierung „Qualität in Webprojekten beherrschen“, basierend auf 240 Best-Practice-Regeln für Websites: Barrierefreiheit, Datenschutz, Sicherheit, Performance, Öko-Design und SEO. Ich nutze sie als Checkliste in meinen Projekten, auch für diese Website.",
        "aki-text": "Eine mit Vue JS gebaute Anwendung für die Bacchus-Nacht im <a class=\"inline-link\" href=\"https://www.musba-bordeaux.fr\" target=\"_blank\" rel=\"noopener\">Museum der Schönen Künste in Bordeaux</a>. Die Spielenden wählen eine Figur aus mehreren Zeichnungen aus, und die Anwendung verrät lustige Fakten über sie.",
        "aki-btn": "Aki’tu penses spielen",
        "ai-title": "Neugierig auf KI und die Menschen, die sie nutzen",
        "ai-sub": "KI-Konferenzen, Interesse und Arbeit",
        "esn-title": "Chatbot für ESN-Freiwillige",
        "esn-text": "Als internationale Freiwillige im KI-Team von ESN International entwickle ich einen Chatbot mit einem Mistral-AI-Modell und Python, damit Freiwillige die Informationen finden, die sie brauchen.",
        "esn-btn": "ESN entdecken",
        "pan-text": "Auf diesem Tech- und Kunstfestival habe ich erlebt, wie Neurowissenschaft, Robotik und KI zusammenkommen, zum Beispiel beim Braintech-Startup Yneuro.",
        "pan-btn": "Panathenea entdecken",
        "data-title": "Datenanalyse (API, Datenbanken)",
        "data-text": "Analyse und Aufbereitung großer Datenmengen aus JSON- und Excel-Dateien sowie Visualisierung der Ergebnisse zur Frage: ‚Welchen Einfluss haben Chatbots auf die psychische Gesundheit junger Menschen?‘",
        "data-btn": "Zur Analyse",
        "ocean-title": "Ozeanliebhaberin, Geschichtenerzählerin",
        "ocean-sub": "Social Media, Surfen und Ökologie",
        "lac-title": "Sport- und Ökologie-Wochenende",
        "lac-text": "Ich habe eine Förderung der Uni eingeworben und 50 Studierende an die Küste gebracht: zum Strandputz mit <a class=\"inline-link\" href=\"https://wingsoftheocean.com\" target=\"_blank\" rel=\"noopener\">Wings of the Ocean</a> und <a class=\"inline-link\" href=\"https://www.initiativesoceanes.org\" target=\"_blank\" rel=\"noopener\">Initiatives Océanes</a>, bei dem wir 8,6 kg Müll gesammelt haben, und zum Surfen mit der <a class=\"inline-link\" href=\"https://www.ecole-surf-bodyboard-lacanau.fr\" target=\"_blank\" rel=\"noopener\">HCL Surf School</a>.",
        "lac-btn": "Video ansehen",
        "beach-title": "Studierende verbinden & unsere Ozeane schützen",
        "beach-text": "Ein Strandtag, den ich mit ESN Bordeaux und EuroPeers organisiert habe, rund um europäische Mobilitätsprogramme und Sport, mit einem Strandputz.",
        "social-title": "Social Media für junge Stimmen",
        "social-text": "Ich betreue den Instagram-Account und die interne Kommunikation der FCJ und unterstütze den Instagram-Account von EuroPeers Deutschland.",
        "social-btn": "Die FCJ auf Instagram",
        "voice-title": "Jungen Menschen eine Stimme geben",
        "voice-sub": "Jugendpolitik und mein Engagement für junge Menschen",
        "fcj-title": "Mitgründerin · Fédération des Conseils de Jeunes",
        "fcj-text": "Ein Dachverband, der mehr als 7.000 Jugendräte in ganz Frankreich vernetzt. Ich baue ihn mit studentischem Unternehmerstatus bei PEPITE ECA auf.",
        "fcj-btn": "Website der FCJ besuchen",
        "pdj-text": "Wir haben Vorschläge zu Demokratie, Desinformation und KI erarbeitet und sie beim Wirtschafts-, Sozial- und Umweltrat (CESE) in Paris vorgestellt.",
        "pdj-btn": "Abschlussbericht lesen",
        "jupa-title": "Wo alles begann · Jugendparlament Lindenberg",
        "jupa-text": "Zwei Jahre lang war ich für die Kommunikation verantwortlich: Website, Instagram und Pressearbeit. Nach meiner Wahl zur Präsidentin habe ich Projekte geleitet, Sitzungen mit dem Stadtrat geführt und Gruppenarbeiten und Schulbesuche in meiner Heimatstadt nahe dem Bodensee organisiert.",
        "jupa-btn": "JuPa entdecken",
        "dvbj-title": "Website des Dachverbands Bayerischer Jugendvertretungen",
        "dvbj-text": "Ich veröffentliche aktuelle Inhalte auf der Website des Dachverbands der bayerischen Jugendvertretungen und halte das WordPress-Design ansprechend und nutzerfreundlich. Mit zwei weiteren IT-Koordinatoren nehme ich an regelmäßigen Treffen teil und verbessere die Website laufend.",
        "dvbj-btn": "dvbj.de besuchen",
        "contact-title": "Kontakt",
        "contact-lead": "Ich suche einen Werkstudentenjob in Webentwicklung oder KI. Schreib mir gerne, ich freue mich auf den Austausch.",
        "contact-insta": "Schreib mir auf Instagram",
        "contact-linkedin": "Schreib mir auf LinkedIn",
        "contact-mail": "Schreib mir eine E-Mail",
        "map-title": "Von den Bergen bis zum Ozean",
        "map-sub": "Tippe auf eine Stadt, um zu sehen, woran ich dort gearbeitet habe.",
        "zoom-in": "Vergrößern",
        "zoom-out": "Verkleinern",
        "close": "Schließen",
        "related": "Verknüpfte Projekte",
        "rw-osuny": "Praktikum · Osuny-Websites",
        "rw-bachelor": "Bachelor Multimedia und Internet",
        "rw-beach": "Strandtag mit ESN & EuroPeers",
        "rw-fcj": "Mitgründerin · Dachverband der Jugendräte (FCJ)",
        "rw-jupa": "Jugendparlament Lindenberg",
        "rw-indiy": "Praktikum · Indiy.com",
        "rw-pan": "Konferenz · Panathenea Tech & Arts Festival",
        "footer-overview": "Schnellzugriff",
        "footer-copyright": "Copyright © Linda Elbs"
    },
    fr: {
        "skip": "Aller au contenu",
        "nav-home": "Accueil",
        "nav-about": "À propos",
        "nav-work": "Mes projets",
        "nav-contact": "Me contacter",
        "nav-map": "Carte",
        "lang-label": "Langue :",
        "hero-title": "Née à la montagne,<br>chez moi à l’océan.",
        "hero-lead": "Étudiante en développement web à Bordeaux, je crée des technologies qui placent l’humain au centre.",
        "status": "À la recherche d’un job étudiant en développement web ou en IA",
        "hero-work": "Voir mes projets",
        "hero-cv": "Télécharger mon CV",
        "about-title": "À propos",
        "about-lead": "Étudiante allemande en développement web en France, passionnée par les technologies centrées sur l’humain comme l’intelligence artificielle.",
        "about-text": "Après neuf mois comme fille au pair à Cherbourg, je suis venue à Bordeaux pour découvrir le monde du numérique avec un regard international. En dehors du code et des débats politiques, je surfe, je fais du skate et j’adore rencontrer des personnes d’autres pays.",
        "lang-title": "Langues",
        "lang-de": "Allemand",
        "lang-en": "Anglais",
        "lang-fr": "Français",
        "lang-es": "Espagnol",
        "lang-native": "Natif",
        "place": "Lieu :",
        "newtab": " (nouvel onglet)",
        "newtab-ig": " (Instagram, nouvel onglet)",
        "newtab-fr": " (en français, nouvel onglet)",
        "newtab-de": " (en allemand, nouvel onglet)",
        "d-apr-jul-26": "Avril – juillet 2026",
        "d-may-jul-25": "Mai – juillet 2025",
        "d-jan-26": "Janvier 2026",
        "d-oct-25": "Octobre 2025",
        "d-sep-25": "Septembre 2025",
        "d-mar-26": "Mars 2026",
        "d-may-26": "Mai 2026",
        "city-athens": "Athènes",
        "city-athens-gr": "Athènes (GR)",
        "d-since-0925": "Depuis 09/2025",
        "d-since-0226": "Depuis 02/2026",
        "d-since-0426": "Depuis 04/2026",
        "d-since-0126": "Depuis 01/2026",
        "d-since-25": "Depuis 2025",
        "d-since-26": "Depuis 2026",
        "code-title": "Du code au service des gens",
        "code-sub": "Développement web, études et stages",
        "indiy-kicker": "Développement web full-stack",
        "indiy-text": "Stage Erasmus en développement web full-stack chez The Music Factory Group. Au sein d’une équipe internationale, j’ai réalisé la refonte complète d’indiy.com, leur plateforme de services musicaux : le front-end avec React et TypeScript, le back-end avec Node et Firebase.",
        "indiy-btn": "Visiter indiy.com",
        "osuny-title": "Sites Osuny · noesya",
        "osuny-kicker": "Développement web front-end",
        "osuny-text": "Stage en développement web front-end dans la coopérative noesya. J’ai intégré des maquettes dans Osuny, un CMS open source développé avec Ruby on Rails et Sass et pensé comme un commun numérique, avec un code propre, accessible et écologique.",
        "osuny-btn": "Découvrir noesya",
        "bachelor-title": "BUT Métiers du Multimédia et de l’Internet",
        "bachelor-text": "IUT Bordeaux Montaigne, parcours développement web et dispositifs interactifs, avec des compétences en expérience utilisateur et en design.",
        "opquast-title": "Certification Opquast · 750/1000",
        "opquast-text": "Certification « Maîtrise de la qualité en projet web », basée sur 240 règles de bonnes pratiques pour les sites : accessibilité, données personnelles, sécurité, performance, écoconception et SEO. Je les utilise comme check-list dans mes projets, y compris pour ce site.",
        "aki-text": "Une application développée en Vue JS pour la Nuit Bacchus au <a class=\"inline-link\" href=\"https://www.musba-bordeaux.fr\" target=\"_blank\" rel=\"noopener\">musée des Beaux-Arts de Bordeaux</a>. Les joueurs choisissent un personnage parmi plusieurs dessins, et l’application dévoile des anecdotes amusantes sur lui.",
        "aki-btn": "Jouer à Aki’tu penses",
        "ai-title": "Curieuse de l’IA, et des humains qui l’utilisent",
        "ai-sub": "Conférences, intérêt et travail autour de l’IA",
        "esn-title": "Chatbot pour les bénévoles ESN",
        "esn-text": "Bénévole internationale dans la Team IA d’ESN International, je développe un chatbot avec un modèle Mistral AI et Python, pour que les bénévoles trouvent les informations dont ils ont besoin.",
        "esn-btn": "Découvrir ESN",
        "pan-text": "Dans ce festival de technologie et d’art, j’ai découvert comment les neurosciences, la robotique et l’IA se rencontrent, par exemple avec la startup braintech Yneuro.",
        "pan-btn": "Découvrir Panathenea",
        "data-title": "Analyse de données (API, bases de données)",
        "data-text": "Analyse et traitement de grandes bases de données en JSON et Excel, et visualisation des résultats autour de la question : « Quel impact les chatbots ont-ils sur la santé mentale des jeunes ? »",
        "data-btn": "Découvrir l’analyse",
        "ocean-title": "Amoureuse de l’océan, conteuse d’histoires",
        "ocean-sub": "Réseaux sociaux, surf et écologie",
        "lac-title": "Week-end sportif et écologique",
        "lac-text": "J’ai obtenu un financement de l’université et emmené 50 étudiants sur la côte pour un ramassage de déchets avec <a class=\"inline-link\" href=\"https://wingsoftheocean.com\" target=\"_blank\" rel=\"noopener\">Wings of the Ocean</a> et <a class=\"inline-link\" href=\"https://www.initiativesoceanes.org\" target=\"_blank\" rel=\"noopener\">Initiatives Océanes</a>, où nous avons collecté 8,6 kg de déchets, puis surfer avec <a class=\"inline-link\" href=\"https://www.ecole-surf-bodyboard-lacanau.fr\" target=\"_blank\" rel=\"noopener\">HCL Surf School</a>.",
        "lac-btn": "Voir la vidéo récap",
        "beach-title": "Connecter les étudiants & protéger nos océans",
        "beach-text": "Une journée à la plage que j’ai organisée avec ESN Bordeaux et EuroPeers autour des programmes de mobilité européenne et du sport, avec un ramassage de déchets.",
        "social-title": "Les réseaux sociaux pour les voix des jeunes",
        "social-text": "Je gère l’Instagram et la communication interne de la FCJ, et je soutiens l’Instagram d’EuroPeers Allemagne.",
        "social-btn": "La FCJ sur Instagram",
        "voice-title": "Donner la parole aux jeunes",
        "voice-sub": "Politique jeunesse et mon engagement pour les jeunes",
        "fcj-title": "Co-fondatrice · Fédération des Conseils de Jeunes",
        "fcj-text": "Un réseau qui relie plus de 7 000 conseils de jeunes en France, pour créer un lieu d’échange interrégional. Je le développe avec le statut d’étudiante-entrepreneuse (PEPITE ECA).",
        "fcj-btn": "Visiter le site de la FCJ",
        "pdj-text": "Nous avons rédigé des propositions d’actions autour de la démocratie, de la (dés)information et de l’IA, et les avons présentées au CESE à Paris.",
        "pdj-btn": "Lire le rapport final",
        "jupa-title": "Là où tout a commencé · Parlement des jeunes de Lindenberg",
        "jupa-text": "Pendant deux ans, j’étais responsable des médias : site web, compte Instagram et relations presse. Élue présidente, j’ai pris en charge la gestion de projets et d’événements, animé les réunions publiques avec le conseil municipal et organisé des travaux de groupe et des rencontres scolaires dans ma ville natale, près du lac de Constance.",
        "jupa-btn": "Découvrir le JuPa",
        "dvbj-title": "Site de la fédération bavaroise des jeunes",
        "dvbj-text": "Je publie des contenus d’actualité sur le site de la fédération des représentations de jeunes de Bavière et je garde son design WordPress attrayant et facile à utiliser. Avec deux autres coordinateurs informatiques, je participe à des réunions régulières et j’améliore le site en continu.",
        "dvbj-btn": "Visiter dvbj.de",
        "contact-title": "Me contacter",
        "contact-lead": "Je cherche un job étudiant en développement web ou en IA. Écrivez-moi, je serai ravie d’échanger.",
        "contact-insta": "Discuter avec moi sur Instagram",
        "contact-linkedin": "M’écrire sur LinkedIn",
        "contact-mail": "M’écrire un e-mail",
        "map-title": "De la montagne à l’océan",
        "map-sub": "Touchez une ville pour voir ce que j’y ai fait.",
        "zoom-in": "Zoomer",
        "zoom-out": "Dézoomer",
        "close": "Fermer",
        "related": "Projets liés",
        "rw-osuny": "Stage · Sites Osuny",
        "rw-bachelor": "BUT Métiers du Multimédia et de l’Internet",
        "rw-beach": "Journée plage avec ESN & EuroPeers",
        "rw-fcj": "Co-fondatrice · FCJ",
        "rw-jupa": "Parlement des jeunes de Lindenberg",
        "rw-indiy": "Stage · Indiy.com",
        "rw-pan": "Conférence · Panathenea Tech & Arts Festival",
        "footer-overview": "Accès rapide",
        "footer-copyright": "Copyright © Linda Elbs"
    }
};

const supportedLanguages = ['en', 'de', 'fr'];
const i18nNodes = document.querySelectorAll('[data-i18n]');

// English = the original markup
translations.en = {};
i18nNodes.forEach(el => {
    const key = el.dataset.i18n;
    if (!(key in translations.en)) translations.en[key] = el.innerHTML.replace(/\s+/g, ' ').trim();
});

function changeLanguage(lang) {
    if (!translations[lang]) lang = 'en';
    const dict = translations[lang];
    i18nNodes.forEach(el => {
        const value = dict[el.dataset.i18n] ?? translations.en[el.dataset.i18n];
        if (value !== undefined) el.innerHTML = value;
    });
    document.documentElement.lang = lang;
    document.getElementById('currentLang').textContent = lang.toUpperCase();
    renderLangMenu(lang);
    try { localStorage.setItem('preferredLanguage', lang); } catch (e) { /* private mode */ }
    closeLangMenu();
}

const langDropdown = document.querySelector('.lang-dropdown');
const langToggle = document.getElementById('langToggle');

function closeLangMenu() {
    langDropdown.classList.remove('open');
    langToggle.setAttribute('aria-expanded', 'false');
}

function renderLangMenu(currentLang) {
    const menu = document.getElementById('langMenu');
    menu.innerHTML = '';
    supportedLanguages.filter(l => l !== currentLang).forEach(lang => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lang-option';
        btn.lang = lang;
        btn.textContent = lang.toUpperCase();
        btn.addEventListener('click', () => changeLanguage(lang));
        menu.appendChild(btn);
    });
}

langToggle.addEventListener('click', () => {
    const open = langDropdown.classList.toggle('open');
    langToggle.setAttribute('aria-expanded', String(open));
});

document.addEventListener('click', e => {
    if (!langDropdown.contains(e.target)) closeLangMenu();
});

/* =========================================================
   Map: zoom only (no panning). A pin opens its related works;
   a related work scrolls to its card on the page.
   ========================================================= */
(function initMap() {
    const frame = document.getElementById('mapFrame');
    const wrap = document.getElementById('mapWrap');
    if (!frame) return;
    const svg = document.getElementById('mapSvg');
    const pins = [...frame.querySelectorAll('.map-pin')];
    const zoomInBtn = document.getElementById('zoomIn');
    const zoomOutBtn = document.getElementById('zoomOut');
    const W = 1176, H = 971, MIN = 1, MAX = 4;
    let zoom = 1;
    // centre of all pins, so narrow screens still show every place
    const HOME = { x: 597, y: 576 };
    let focus = { ...HOME };
    let openPin = null;

    function view() {
        // The svg uses "slice", so on narrow frames only the middle is visible:
        // compute the visible box from the frame's aspect ratio.
        const fw = frame.clientWidth, fh = frame.clientHeight;
        const scale = Math.max(fw / W, fh / H) * zoom;
        const vw = fw / scale, vh = fh / scale;
        const x = Math.min(Math.max(focus.x - vw / 2, 0), W - vw);
        const y = Math.min(Math.max(focus.y - vh / 2, 0), H - vh);
        return { x, y, vw, vh, scale };
    }

    function render() {
        if (!frame.clientWidth || !frame.clientHeight) return;
        const v = view();
        svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.vw} ${v.vh}`);
        svg.setAttribute('preserveAspectRatio', 'none');
        pins.forEach(pin => {
            const px = (pin.dataset.x - v.x) * v.scale;
            const py = (pin.dataset.y - v.y) * v.scale;
            pin.style.left = px + 'px';
            pin.style.top = py + 'px';
            const outside = px < 0 || py < 0 || px > frame.clientWidth || py > frame.clientHeight;
            pin.hidden = outside;
        });
        zoomInBtn.disabled = zoom >= MAX;
        zoomOutBtn.disabled = zoom <= MIN;
        if (openPin) placePopup(openPin);
    }

    function setZoom(z, anchor) {
        zoom = Math.min(MAX, Math.max(MIN, z));
        if (anchor) focus = anchor;
        else if (openPin) focus = { x: +openPin.dataset.x, y: +openPin.dataset.y };
        if (zoom === MIN) focus = { ...HOME };
        render();
    }

    zoomInBtn.addEventListener('click', () => setZoom(zoom * 1.5));
    zoomOutBtn.addEventListener('click', () => setZoom(zoom / 1.5));

    // Trackpad pinch (ctrl + wheel) zooms the map, a normal wheel still scrolls the page
    frame.addEventListener('wheel', e => {
        if (!e.ctrlKey) return;
        e.preventDefault();
        setZoom(zoom * Math.exp(-e.deltaY / 200), pointToMap(e.clientX, e.clientY));
    }, { passive: false });

    // Two-finger pinch on touch screens; one finger keeps scrolling the page
    let pinchStart = null;
    const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    frame.addEventListener('touchstart', e => {
        if (e.touches.length === 2) {
            const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
            const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
            pinchStart = { d: dist(e.touches), z: zoom, anchor: pointToMap(cx, cy) };
        }
    }, { passive: true });
    frame.addEventListener('touchmove', e => {
        if (pinchStart && e.touches.length === 2) {
            e.preventDefault();
            setZoom(pinchStart.z * dist(e.touches) / pinchStart.d, pinchStart.anchor);
        }
    }, { passive: false });
    frame.addEventListener('touchend', () => { pinchStart = null; });

    function pointToMap(cx, cy) {
        const r = frame.getBoundingClientRect();
        const v = view();
        return { x: v.x + (cx - r.left) / v.scale, y: v.y + (cy - r.top) / v.scale };
    }

    function popupOf(pin) {
        return document.getElementById(pin.getAttribute('aria-controls'));
    }

    function placePopup(pin) {
        const pop = popupOf(pin);
        if (window.matchMedia('(max-width: 767.98px)').matches) {
            pop.style.left = pop.style.top = '';
            return;
        }
        const fw = frame.clientWidth, fh = frame.clientHeight;
        const px = parseFloat(pin.style.left), py = parseFloat(pin.style.top);
        const pw = pop.offsetWidth, ph = pop.offsetHeight;
        let left = px + 24;
        if (left + pw > fw - 16) left = px - pw - 24;
        let top = py - ph / 2;
        top = Math.min(Math.max(top, 16), fh - ph - 16);
        pop.style.left = Math.max(16, left) + 'px';
        pop.style.top = top + 'px';
    }

    function closePopup(returnFocus) {
        if (!openPin) return;
        popupOf(openPin).hidden = true;
        openPin.setAttribute('aria-expanded', 'false');
        if (returnFocus) openPin.focus();
        openPin = null;
    }

    function openPopup(pin) {
        if (openPin === pin) return closePopup(true);
        closePopup(false);
        openPin = pin;
        pin.setAttribute('aria-expanded', 'true');
        const pop = popupOf(pin);
        pop.hidden = false;
        placePopup(pin);
        pop.querySelector('a').focus({ preventScroll: !window.matchMedia('(max-width: 767.98px)').matches });
    }

    pins.forEach(pin => pin.addEventListener('click', () => openPopup(pin)));

    wrap.querySelectorAll('.popup-close').forEach(btn =>
        btn.addEventListener('click', () => closePopup(true)));

    wrap.addEventListener('keydown', e => {
        if (e.key === 'Escape') closePopup(true);
    });

    // A related work: close the popup, scroll to the card, highlight it
    wrap.querySelectorAll('.map-popup a').forEach(link => {
        link.addEventListener('click', () => {
            const target = document.querySelector(link.getAttribute('href'));
            closePopup(false);
            if (!target) return;
            const card = target.closest('.work-card, .feature-card') || target;
            card.classList.add('highlight');
            setTimeout(() => card.classList.remove('highlight'), 2500);
            card.setAttribute('tabindex', '-1');
            setTimeout(() => card.focus({ preventScroll: true }), 600);
        });
    });

    window.addEventListener('resize', render);
    render();
})();

document.addEventListener('DOMContentLoaded', () => {
    let saved = null;
    try { saved = localStorage.getItem('preferredLanguage'); } catch (e) { /* ignore */ }
    changeLanguage(saved || 'en');
});
