/**
 * Dinorriture
 * 
 * @author Philippe Fauchon
 * 
 * @type {HTMLCanvasElement}
 * 
 */

let oCanvas = document.querySelector("#scene");
let oCtx = oCanvas.getContext("2d");


/********************DIMENSIONS-DU-CANVAS********************/
//Dimensions du canvas
const oDimCanvas = {
    largeur: oCanvas.width,
    hauteur: oCanvas.height,
    centre: oCanvas.width / 2,
    milieu: oCanvas.height / 2
};


/**************************IMAGES**************************/
//Image fond de l'intro du jeu
const oImgFond = new Image();
oImgFond.src = "assets/images/decor-intro-jeu.jpg";

//Image fond du niveau 1
const oImgFondNiv1 = new Image();
oImgFondNiv1.src = "assets/images/fond-niveau-1.jpg";

//Image fond du niveau 2
const oImgFondNiv2 = new Image();
oImgFondNiv2.src = "assets/images/fond-niveau-2.jpg";

//Image fond du niveau 3
const oImgFondNiv3 = new Image();
oImgFondNiv3.src = "assets/images/fond-niveau-3.png";

//Image fond du niveau 4
const oImgFondNiv4 = new Image();
oImgFondNiv4.src = "assets/images/fond-niveau-4.jpg";

//Image fond du niveau 5
const oImgFondNiv5 = new Image();
oImgFondNiv5.src = "assets/images/fond-niveau-5.jpg";

//Image fond de la fin du jeu
const oImgFondFin = new Image();
oImgFondFin.src = "assets/images/fond-fin-jeu.jpg";

//Image de la cage
const oImgCage = new Image();
oImgCage.src = "assets/images/cage.png";

//Image du tyrex
const oImgTyrex = new Image();
oImgTyrex.src = "assets/images/tyrex.png";

//Image du triceratops
const oImgTriceratops = new Image();
oImgTriceratops.src = "assets/images/triceratops.png";

//Image du brachiosaure
const oImgBrachiosaure = new Image();
oImgBrachiosaure.src = "assets/images/brachiosaure.webp";

//Image du mosasaure
const oImgMosasaure = new Image();
oImgMosasaure.src = "assets/images/mosasaure.png";

//Image du velociraptor
const oImgVelociraptor = new Image();
oImgVelociraptor.src = "assets/images/velociraptor.png";

//Images des aliments
const oImgViande = new Image();
oImgViande.src = "assets/images/viande.webp";

const oImgHerbe = new Image();
oImgHerbe.src = "assets/images/herbe.webp";

const oImgPoisson = new Image();
oImgPoisson.src = "assets/images/poisson.webp";

//Image du vomi
const oImgVomit = new Image();
oImgVomit.src = "assets/images/vomit.png";

//Image des coeurs
const oImgCoeur = new Image();
oImgCoeur.src = "assets/images/coeur.webp";


/**********************SONS******************************/
//Musique du jeu
const oMusique = new Audio("assets/audio/musique.m4a");
oMusique.loop = true;
oMusique.volume = 0.7;

//Son du clic
const oClic = new Audio("assets/audio/click.m4a");

//Son du miam
const oMiam = new Audio("assets/audio/miam.m4a");

//Son du vomit
const oVomit = new Audio("assets/audio/vomit.m4a");

//Son de la vie
const oVie = new Audio("assets/audio/vie.m4a");


/***************************DÉCLARATION-DES-VARIABLES***********************/
//Initialiser l'état du jeu
let sEtat = "";

//Initialiser la boucle du jeu
let nIdMinuterie;

//Position initiale du texte en Y pour l'écran d'introduction
let nPosYTexte = -200;

//Clignotement des texte d'instruction
let nCligno = 0;
let bClignoter = true;

//Initialiser le score
let nScoreTotal = 0;

//Initialiser le nombre d'essais des niveaux
let nEssaisNiveau = 0;

//Initialiser le niveau suivant
let sEtatSuivant = "";

//Initialiser la nourriture choisie
let sNourriture = "";

//Vies initiales du joueur
let nVies = 3;

//Paramètres du tableau
const nPosXTableau = 1200;
const nPosYTableau = 380;
const nMarge = 200;

/**
 * J'ai créé les tableaux suivants afin de réduire mes lignes de code et
 * de rendre le touts plus compréhensible
 */

//Tableau des appâts
const aAppats = [
    {
        nom: "viande",
        x: 150,
        y: 200,
        animation: false
    },

    {
        nom: "herbe",
        x: 740,
        y: 200,
        animation: false
    },

    {
        nom: "poisson",
        x: 1350,
        y: 200,
        animation: false
    }
];

//Tableau des dinosaures
const aDinos = [
    {
        etat: "tyrex",
        imgFond: oImgFondNiv1,
        img: oImgTyrex,
        x: 750,
        y: 550,
        w: 400,
        h: 200,
        fiche: "aTyrex",
        boucheX: -50,
        boucheY: 2,
        bonneNourriture: "viande",
        texte: "Attire le Tyrannosaurus Rex dans la cage avec le bon appât pour le sauver!"
    },

    {
        etat: "triceratops",
        imgFond: oImgFondNiv2,
        img: oImgTriceratops,
        x: 750,
        y: 550,
        w: 400,
        h: 200,
        fiche: "aTriceratops",
        boucheX: -50,
        boucheY: 60,
        bonneNourriture: "herbe",
        texte: "Attire le Tricératops dans la cage avec le bon appât pour le sauver!"
    },

    {
        etat: "brachiosaure",
        imgFond: oImgFondNiv3,
        img: oImgBrachiosaure,
        x: 800,
        y: 550,
        w: 350,
        h: 200,
        fiche: "aBrachiosaure",
        boucheX: -90,
        boucheY: -30,
        bonneNourriture: "herbe",
        texte: "Attire le Brachiosaure dans la cage avec le bon appât pour le sauver!"
    },

    {
        etat: "mosasaure",
        imgFond: oImgFondNiv4,
        img: oImgMosasaure,
        x: 800,
        y: 550,
        w: 350,
        h: 200,
        fiche: "aMosasaure",
        boucheX: -50,
        boucheY: 120,
        bonneNourriture: "poisson",
        texte: "Attire le Mosasaure dans la cage avec le bon appât pour le sauver!"
    },

    {
        etat: "velociraptor",
        imgFond: oImgFondNiv5,
        img: oImgVelociraptor,
        x: 800,
        y: 500,
        w: 300,
        h: 300,
        fiche: "aVelociraptor",
        boucheX: -50,
        boucheY: 90,
        bonneNourriture: "viande",
        texte: "Attire le Vélociraptor dans la cage avec le bon appât pour le sauver!"
    }
];

//Initialisation des composantes pour l'animation du dino dans la cage
let bAnimationDino = false;
let nPosXDino = 0;
let nPosYDino = 0;
const nPosFinalXDino = 460;
const nVitesseDino = 4;

//Initialisation des composantes pour l'animation du dino qui vomit
let oDinoActuel = null;
let bAnimationVomit = false;
let nVomitImg = 0;
const nVomitDuree = 120;

//Initialisation des messages à l'écran
let sMessage = "";
let nMessageMinuterie = 0;
const nMessageDuree = 240;

/**
 * J'ai dû me créé plusieurs protections car souvent,
 * un problème menait à un autre et donc afin de remédier à ce problème
 * j'ai créé les protections suivantes
 */

//Protection pour empêcher plusieurs clics d'appâts par niveau
let bAppatChoisi = false;

//Protection d'attente que l'animation soit terminée
let bAnimationTerminee = false;

//Protection d'attente que le message s'affiche
let bAttenteMessage = false;

//Protection pour empêcher que le changement d’écran se fasse trop tôt
let bTransition = false;

//Initialisation des messages de fin
let sMessageFin = "";
let sMessageFinSuite = "";


/********************TABLEAUX-INFORMATIONS-DINOSAURES********************/
const oFichesDinosaures = {
    aTyrex: [
        "Le Tyrannosaurus Rex vivait à la fin du Crétacé.",
        "Sa morsure était l'une des plus puissantes de tous les temps.",
        "Il avait une vision 13 fois plus claire que nous.",
        "Il était un carnivore.",
        "Il pesait entre 7 et 8 tonnes.",
        "Les tyrex en croissances gagnaient jusqu'à 5 livres par jour.",
        "Il était un excellent nageur."
    ],

    aTriceratops: [
        "Le Tricératops possédait trois grandes cornes.",
        "Il vivait à l'époque du Crétacé.",
        "Il était un herbivore.",
        "Son bec ressemblait à celui d'un perroquet.",
        "Il pouvait mesurer jusqu'à 9 mètres de long.",
        "Il est aussi lourd qu'un éléphant d'Afrique.",
        "Il avait un bouclier sur la tête."
    ],

    aBrachiosaure: [
        "Le Brachiosaure avait un coup qui mesurait plus de 9 mètres.",
        "Il était un herbivore.",
        "Il avait un très long cou.",
        "Il vivait au Jurassique.",
        "Ses pattes avants étaient plus longues que ses pattes arrières.",
        "Il avait un système circulatoire surpuissant.",
        "Il adorait se tenir près de l'eau.",
    ],

    aMosasaure: [
        "Le Mosasaure vivait dans les mers.",
        "Il raffolait des poissons.",
        "Il n'est pas un dinosaure, mais un reptile marin.",
        "Il mesurait jusqu'à 18 mètres de long.",
        "Il pouvait atteindre les 50 km/h en moins d'une seconde.",
        "Il avait un sens de l'odorat extrêmement développé.",
        "Sa mâchoire était surpuissante."
    ],

    aVelociraptor: [
        "Le Vélociraptor est un descendant du T-Rex.",
        "Il était un petit carnivore.",
        "Il était probablement couvert de plumes.",
        "Il vivait au Crétacé.",
        "Il possédait 6 énormes griffes rétractiles.",
        "Il chassait majoritairement en meute",
        "Il mesurait en moyenne 1,80 mètres de long."
    ]
};


/********************GESTION-DES-ÉVENEMENTS********************/
//Chargement de la page
window.addEventListener("load", demarrer);

//Déclencher le niveau du tyrex et la musique lorsque la barre d'espace est pressée
document.addEventListener("keydown", function (evt) {
    if (sEtat == "intro" && evt.code == "Space") {
        sEtat = "tyrex";
        oMusique.play();
    }
});

//Évènement clic afin de pouvoir cliquer sur les aliments
/**
 * Gère le clic sur le canvas pour sélectionner un appât
 * @param {MouseEvent} evt Événement de clic de la souris
 * @returns {void} Interrompt la fonction si le joueur n'a plus de vies ou si une animation ou une transition est en cours
 */

oCanvas.addEventListener("click", function (evt) {

    if (nVies <= 0)
        return;

    if (bAppatChoisi == true || bTransition == true || bAnimationVomit == true)
        return;
        const x = evt.offsetX;
        const y = evt.offsetY;

    //Détecter le clic sur les appâts seulement pendant les niveaux
    if (sEtat == "tyrex" || sEtat == "triceratops" || sEtat == "brachiosaure" || sEtat == "mosasaure" || sEtat == "velociraptor") {

        //Viande
        if (x > 150 && x < 320 && y > 200 && y < 370) {
            sNourriture = "viande";
            bAppatChoisi = true;
            aAppats[0].animation = true;
        }

        //Herbe
        if (x > 740 && x < 910 && y > 200 && y < 370) {
            sNourriture = "herbe";
            bAppatChoisi = true;
            aAppats[1].animation = true;
        }

        //Poisson
        if (x > 1350 && x < 1520 && y > 200 && y < 370) {
            sNourriture = "poisson";
            bAppatChoisi = true;
            aAppats[2].animation = true;
        }

        //Jouer le son du clic
        if (bAppatChoisi == true) {
            oClic.play();
            nEssaisNiveau++;
        }
    }
});

//Redémarrer le jeu si la touche R est pressée
document.addEventListener("keypress", function (evt) {
    if (evt.key == "r" || evt.key == "R") {
        redemarrerJeu();
    }
});


/**************************************************************************FONCTIONS*******************************************************/
//Démarrer le jeu
function demarrer() {
    sEtat = "intro";
    nIdMinuterie = setInterval(boucleJeu, 1000 / 120);
    //console.log("Identifiant de la minuterie : ", nIdMinuterie);
}

//Redémarrer le jeu sans avoir à recharger la page seulement pendant l`écran de fin
function redemarrerJeu() {
    if (sEtat == "fin") {

        //État du jeu
        sEtat = "tyrex";
        sEtatSuivant = "";

        //Score et vies
        nScoreTotal = 0;
        nVies = 3;

        //Reset de niveau
        nEssaisNiveau = 0;
        sNourriture = "";
        bAnimationDino = false;
        bAnimationVomit = false;
        bAnimationTerminee = false;
        bTransition = false;
        bAppatChoisi = false;
        bAttenteMessage = false;

        //Messages
        sMessage = "";
        sMessageFin = "";
        sMessageFinSuite = "";

        //Clignotement
        nCligno = 0;
        bClignoter = true;

        //Reset appâts
        resetAppats();
    }
}

//Faire les boucles du jeu et mettre dans le bon ordre les évènements
/**
 * Je suis resté bloqué sur cette partie longtemps 
 * car il fallait vraiment que je mette tous les éléments
 * dans le bon ordre afin que ma fonction fonctionne
 */
function boucleJeu() {
    oCtx.clearRect(0, 0, oDimCanvas.largeur, oDimCanvas.hauteur);

    animerAppats();
    animerDinoCage();

    if (sEtat == "intro") {
        introJeu();
    }

    if (sEtat === "tyrex") {
        niveauDino(aDinos[0]);
    }

    else if (sEtat === "triceratops") {
        niveauDino(aDinos[1]);
    }

    else if (sEtat === "brachiosaure") {
        niveauDino(aDinos[2]);
    }

    else if (sEtat === "mosasaure") {
        niveauDino(aDinos[3]);
    }

    else if (sEtat === "velociraptor") {
        niveauDino(aDinos[4]);
    }

    else if (sEtat == "fin") {
        finJeu();
    }

    animerDinoVomit();
    afficherMessage();
    dessinerVies();
    afficherScore();
}


/*******************INTRO*********************/
//Écran 1 : intro animée
function introJeu() {

    //Image de fond
    oCtx.drawImage(oImgFond, 0, 0, oDimCanvas.largeur, oDimCanvas.hauteur);

    //Détails du texte principal animé
    oCtx.fillStyle = "yellow";
    oCtx.font = "200px Trebuchet";
    oCtx.textAlign = "center";
    oCtx.textBaseline = "middle";
    oCtx.strokeStyle = "black";
    oCtx.lineWidth = 8;
    oCtx.strokeText("Dinorriture", oDimCanvas.centre, nPosYTexte);
    oCtx.fillText("Dinorriture", oDimCanvas.centre, nPosYTexte);

    //Détails du texte du but du jeu
    oCtx.font = "50px Arial";
    oCtx.lineWidth = 5;
    oCtx.strokeText("Sauve les dinosaures du DANGEREUX volcan!!!", oDimCanvas.centre, oDimCanvas.milieu - 350);
    oCtx.fillText("Sauve les dinosaures du DANGEREUX volcan!!!", oDimCanvas.centre, oDimCanvas.milieu - 350);

    //Ajouter le pas jusqu'à atteindre la position souhaitée
    if (nPosYTexte < oDimCanvas.milieu) {
        nPosYTexte += 5;
    }

    //Instruction de commencement du jeu animé
    else {
        nCligno++;

        //Alterne toutes les 60 frames
        if (nCligno > 60) {
            bClignoter = !bClignoter;
            nCligno = 0;
        }

        //Affiche le texte seulement quand bClignoter est vrai
        if (bClignoter == true) {
            oCtx.strokeText("Appuie sur ESPACE pour commencer le jeu.", oDimCanvas.centre, oDimCanvas.milieu + 150);
            oCtx.fillText("Appuie sur ESPACE pour commencer le jeu.", oDimCanvas.centre, oDimCanvas.milieu + 150);
        }
    }
}


/********************NIVEAUX*******************/
/**
 * J'ai créé cet objet afin de me faciliter la tâche dans mon code
 * Aussi je m'excuse pour le w (width) et h (height) qui sont des anglicismes que vous détester.
 * Pour ma défense j'ai travailler sur mon jeu après un long cours de Mise en Page Web
 * et je me suis mélanger.
 */

function niveauDino(oDino) {
    oDinoActuel = oDino;
    afficherNiveau(oDino.imgFond, oDino.img, oDino.x, oDino.y, oDino.w, oDino.h, oDino.fiche, oDino.bonneNourriture, oDino.texte);
}


/*******************FONCTIONS-COMMUNES-NIVEAUX*******************/
function afficherNiveau(imgFond, imgDino, x, y, w, h, fiche, nourriture, texte) {

    //Image de fond
    oCtx.drawImage(imgFond, 0, 0, oDimCanvas.largeur, oDimCanvas.hauteur);

    // Position du dino
    if (bAnimationDino == false && bTransition == false) {
        nPosXDino = x;
        nPosYDino = y;
    }

    //Image du dinosaure
    oCtx.drawImage(imgDino, nPosXDino, nPosYDino, w, h);

    //Fiche éducative
    dessinerTableau();
    afficherFiche(fiche);

    //Logique du niveau
    niveauGeneral(sEtat, nourriture, texte);
}

/**
 * Gère la logique principale d'un niveau
 * @param {string} sEtatActif État actuel du niveau
 * @param {string} sBonneNourriture Nourriture correcte pour le dinosaure
 * @param {string} sTexte Texte d'instruction du niveau
 * @returns {void} Quitte la fonction après avoir déclenché l'animation de vomi en cas de mauvais appât
 */

function niveauGeneral(sEtatActif, sBonneNourriture, sTexte) {
    oCtx.fillStyle = "black";
    oCtx.font = "40px Arial";
    oCtx.fillText(sTexte, oDimCanvas.centre, oDimCanvas.milieu - 380);

    dessinerBoutons();
    dessinerCage();

    //Si le joueur a cliqué sur un appat et que c'est le bon
    if (sEtat == sEtatActif && bAnimationTerminee == true && bTransition == true && sNourriture == sBonneNourriture && bAnimationDino == false) {
        bAnimationDino = true;
        oMiam.play();
    }

    //Si le joueur a cliqué sur un appât mais que ce n'est pas le bon
    if (sEtat == sEtatActif && bAnimationTerminee == true && bTransition == true && sNourriture !== "" && sNourriture !== sBonneNourriture && bAnimationVomit == false) {
        //console.log("Oups, mauvais appât!");
        bAnimationVomit = true;
        oVomit.play();
        bAppatChoisi = true;
        return;
    }
}

function resetNiveau(oDino) {

    //Reset position du dino
    nPosXDino = oDino.x;
    nPosYDino = oDino.y;

    //Reset logique
    bAnimationDino = false;
    bAnimationVomit = false;
    bAnimationTerminee = false;
    bTransition = false;
    bAppatChoisi = false;
    bAttenteMessage = false;

    //Reset nourriture
    sNourriture = "";

    //Reset les essais
    nEssaisNiveau = 0;

    //Reset appâts
    resetAppats();
}


/****************ANIMER-LES-APPATS************************/
/**
 * J'ai passé beaucoup de temps sur cette partie, 
 * je ne comprenait pas du tout les boucles, je me suis alors renseigner
 * et je me suis mis au défi de les utiliser pour animer mes appat afin de réduire mes lignes de codes
 * je crois avoir réussi mon défi
 */
function animerAppats() {
    for (let i = 0; i < aAppats.length; i++) {

        if (aAppats[i].animation == true) {

            if (aAppats[i].x > 460) {
                aAppats[i].x -= 5;
            }

            if (aAppats[i].x < 460) {
                aAppats[i].x += 5;
            }

            if (aAppats[i].y < 650) {
                aAppats[i].y += 5;
            }

            if (aAppats[i].x == 460 && aAppats[i].y == 650) {

                aAppats[i].animation = false;
                bAnimationTerminee = true;
                bTransition = true;
            }
        }
    }
}


/****************ANIMER-LES-DINOSAURES*********************/
//Animation : le dino glisse vers la cage quand le bon appât est utilisé
/**
 * Anime le dinosaure vers la cage lorsque le bon appât est choisi
 * @returns {void} Quitte la fonction si l'animation du dinosaure n'est pas active
 */

function animerDinoCage() {

    if (bAnimationDino == false)
        return;

    if (nPosXDino > nPosFinalXDino) {
        nPosXDino -= nVitesseDino;
    }

    //Quand le dino entre dans la cage
    if (nPosXDino <= nPosFinalXDino && bAttenteMessage == false) {

        //Calcul du score selon le nombre d'essais
        if (nEssaisNiveau == 1) {
            nScoreTotal += 200;
        }

        else if (nEssaisNiveau == 2) {
            nScoreTotal += 100;
        }

        else if (nEssaisNiveau >= 3) {
            nScoreTotal += 50;
        }

        //console.log("Score total :", nScoreTotal);

        sMessage = "FÉLICITATIONS ! Tu as sauvé le " + oDinoActuel.etat;

        nMessageMinuterie = 0;
        bAttenteMessage = true;

        //Déterminer le prochain état sans l'activer
        if (sEtat === "tyrex") {
            sEtatSuivant = "triceratops"
        }

        else if (sEtat === "triceratops") {
            sEtatSuivant = "brachiosaure"
        }

        else if (sEtat === "brachiosaure") {
            sEtatSuivant = "mosasaure"
        }

        else if (sEtat === "mosasaure") {
            sEtatSuivant = "velociraptor"
        }

        else if (sEtat === "velociraptor") {
            sEtatSuivant = "fin"
        };

        //Reset animations
        bAnimationDino = false;
    }
}

//Animation : le dino vomit quand le mauvais appât est utilisé
/**
 * Anime le dinosaure qui vomit lorsqu'un mauvais appât est choisi
 * @returns {void} Quitte la fonction si l'animation de vomi n'est pas active ou si aucun dinosaure n'est actif
 */

function animerDinoVomit() {

    if (bAnimationVomit == false)
        return;

    if (!oDinoActuel) return;

    nVomitImg++;

    //Dessiner le vomi à la bouche
    const nXVomit = nPosXDino + oDinoActuel.boucheX;
    const nYVomit = nPosYDino + oDinoActuel.boucheY;

    oCtx.drawImage(oImgVomit, nXVomit, nYVomit, 100, 100);

    if (nVomitImg >= nVomitDuree) {

        bAnimationVomit = false;
        nVomitImg = 0;

        //Punition APRÈS l’animation
        nVies--;
        oVie.play();

        if (nVies <= 0) {
            sMessage = "Tu n'as plus de vie, dommage";
        } 
        
        else {
            sMessage = "OUPS ! Mauvais appât, tu perds 1 vie";
        }
        //console.log("Il te reste", nVies, "vies.");

        // Reset état
        sNourriture = "";
        bAppatChoisi = false;
        bAnimationTerminee = false;
        bTransition = false;

        // Reset appâts
        resetAppats();
    }
}


/****************RESET-APPATS*******************************/
function resetAppats() {
    aAppats[0].x = 150;
    aAppats[0].y = 200;
    aAppats[1].x = 740;
    aAppats[1].y = 200;
    aAppats[2].x = 1350;
    aAppats[2].y = 200;
}


/***************AFFICHER-FICHES-EDUCATIVES*****************/
/**Afficher le tableau*/
function dessinerTableau() {
    oCtx.fillStyle = "white";
    oCtx.strokeStyle = "black";
    oCtx.fillRect(1200, 470, 400, 400);
    oCtx.strokeRect(1200, 470, 400, 400);

    oCtx.fillStyle = "black";
    oCtx.font = "24px Arial";
    oCtx.fillText("INFORMATIONS", 1400, 510);
}

function afficherFiche(nomFiche) {

    const aFiche = oFichesDinosaures[nomFiche];

    oCtx.fillStyle = "black";
    oCtx.font = "14px Arial";

    // Boucler sur chaque ligne d'information
    for (let i = 0; i < aFiche.length; i++) {
        oCtx.fillText(
            aFiche[i],
            nPosXTableau + nMarge,
            nPosYTableau + nMarge + i * 40
        );
    }
}


/***********************MESSAGE-PARTIE*****************/
/**
 * Affiche un message temporaire à l'écran
 * @returns {void} Quitte la fonction si aucun message n'est à afficher ou si le jeu passe à l'écran de fin
 */

function afficherMessage() {
    if (sMessage == "")
        return;

    // Texte
    oCtx.fillStyle = "yellow";
    oCtx.strokeStyle = "black";
    oCtx.lineWidth = 6;
    oCtx.font = "60px Arial";
    oCtx.textAlign = "center";
    oCtx.textBaseline = "middle";

    oCtx.strokeText(sMessage, oDimCanvas.centre, oDimCanvas.milieu - 30);
    oCtx.fillText(sMessage, oDimCanvas.centre, oDimCanvas.milieu - 30);

    nMessageMinuterie++;

    if (nMessageMinuterie >= nMessageDuree) {

        sMessage = "";
        nMessageMinuterie = 0;

        if (nVies <= 0) {
            sEtat = "fin";
            return;
        }

        if (bAttenteMessage) {
            resetAppats();
            bTransition = false;
            bAnimationTerminee = false;
            bAppatChoisi = false;
            sNourriture = "";

            if (sEtatSuivant != "") {
                sEtat = sEtatSuivant;
                resetNiveau(oDinoActuel);
                sEtatSuivant = "";
                return;
            }

            bAttenteMessage = false;
        }
    }

}


/************************DESSINER-LES-COEURS*************************/
/**
 * Je continue à utiliser des boucles,
 * c'est très utile et cette partie m'a pratiqué beaucoup
 */
function dessinerVies() {
    if (sEtat !== "intro" && sEtat !== "fin") {
        for (let i = 0; i < nVies; i++) {
            oCtx.drawImage(oImgCoeur, 750 + i * 120, oDimCanvas.hauteur - 120, 70, 70);
        }
    }
}


/************************AFFICHER-LE-SCORE***********************/
/**
 * Affiche le score du joueur pendant les niveaux
 * @returns {void} Quitte la fonction si l'état du jeu est à l'introduction ou à la fin.
 */

function afficherScore() {

    // Afficher le score seulement pendant les niveaux
    if (sEtat === "intro" || sEtat === "fin")
        return;

    oCtx.fillStyle = "yellow";
    oCtx.strokeStyle = "black";
    oCtx.lineWidth = 4;
    oCtx.font = "40px Arial";

    oCtx.strokeText("Score : " + nScoreTotal, 115, 870);
    oCtx.fillText("Score : " + nScoreTotal, 115, 870);
}


/***************FIN*****************/
function finJeu() {
    //console.log("Dans finJeu...");
    if (sEtat == "fin") {

        //Image de fond
        oCtx.drawImage(oImgFondFin, 0, 0, oDimCanvas.largeur, oDimCanvas.hauteur);

        //texte de fin
        oCtx.fillStyle = "yellow";
        oCtx.font = "100px Trebuchet";
        oCtx.textAlign = "center";
        oCtx.textBaseline = "middle";
        oCtx.strokeStyle = "black";
        oCtx.lineWidth = 5;
        oCtx.strokeText("Fin!", oDimCanvas.centre, 100);
        oCtx.fillText("Fin!", oDimCanvas.centre, 100);

        oCtx.font = "30px Arial";
        oCtx.strokeText("Développeur: Philippe Fauchon", 220, 30);
        oCtx.fillText("Développeur: Philippe Fauchon", 220, 30);
    }

    //Score final
    oCtx.font = "60px Arial";
    oCtx.strokeText("Score final : " + nScoreTotal + " points", oDimCanvas.centre, 300);
    oCtx.fillText("Score final : " + nScoreTotal + " points", oDimCanvas.centre, 300);

    //Message de fin selon le score
    if (nScoreTotal === 1000) {
        sMessageFin = "WOW, tu es un vrai expert du Jurassique! Tu les as tous sauvé!";
    }

    else if (nScoreTotal >= 700 && nScoreTotal <= 950) {
        sMessageFin = "Bravo, tu as sauvé beaucoup de dinosaures!";
        sMessageFinSuite = "Mais tu étais si près du perfect.";
    }

    else if (nScoreTotal >= 500 && nScoreTotal <= 650) {
        sMessageFin = "Ouf, c'était chaud mais tu as en as sauver plusieurs! Tu peux réessayer.";
    }

    else if (nScoreTotal >= 0 && nScoreTotal <= 450) {
        sMessageFin = "Oh non, tu n'as pas sauvé tous les dinosaures, ";
        sMessageFinSuite = "mais ce n'est pas grave, recommence!"
    }

    // Affichage du message de fin
    oCtx.font = "50px Arial";
    oCtx.strokeText(sMessageFin, oDimCanvas.centre, 600);
    oCtx.fillText(sMessageFin, oDimCanvas.centre, 600);

    oCtx.strokeText(sMessageFinSuite, oDimCanvas.centre, 650);
    oCtx.fillText(sMessageFinSuite, oDimCanvas.centre, 650);

    //Instruction de cliquer r pour recommencer
    nCligno++;
    if (nCligno > 60) {
        bClignoter = bClignoter == false;
        nCligno = 0;
    }

    if (bClignoter) {
        oCtx.font = "50px Arial";
        oCtx.strokeText("Clique sur R pour recommencer la partie", oDimCanvas.centre, oDimCanvas.milieu + 400);
        oCtx.fillText("Clique sur R pour recommencer la partie", oDimCanvas.centre, oDimCanvas.milieu + 400);
    }
}


/********************CAGE**********************/
//Fonction pour dessiner la cage
function dessinerCage() {

    //Image de la cage
    oCtx.drawImage(oImgCage, 370, 500, 300, 300);
}


/********************BOUTONS*******************/
//Fonction pour dessiner les boutons
function dessinerBoutons() {
    //Images des aliments/des boutons
    oCtx.fillStyle = "white";
    oCtx.fillRect(150, 200, 170, 170);
    oCtx.strokeRect(150, 200, 170, 170);

    oCtx.fillRect(740, 200, 170, 170);
    oCtx.strokeRect(740, 200, 170, 170);

    oCtx.fillRect(1350, 200, 170, 170);
    oCtx.strokeRect(1350, 200, 170, 170);

    oCtx.drawImage(oImgViande, aAppats[0].x, aAppats[0].y, 170, 170);
    oCtx.drawImage(oImgHerbe, aAppats[1].x, aAppats[1].y, 150, 150);
    oCtx.drawImage(oImgPoisson, aAppats[2].x, aAppats[2].y, 170, 170);
}