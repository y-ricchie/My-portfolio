(() => {
    "use strict";

    const SAVE_PREFIX = "touchline.phase1.save.";
    const SETTINGS_KEY = "touchline.phase1.settings";
    const SLOT_COUNT = 3;
    const INITIAL_SQUAD_SIZE = 24;
    const EUR_TO_GBP = .86;
    const p = (name, position, rating, age, foot = "Right") => ({ name, position, rating, age, foot });
    const CLUBS = {
        arsenal: {
            name: "Arsenal", short: "ARS", league: "Premier League", ground: "Emirates Stadium",
            capacity: "60,704", expectation: "Challenge for the title", confidence: 72, budget: 55, wage: 2.4, strength: 84, leagueKey: "england",
            players: [
                p("David Raya", "GK", 84, 30), p("William Saliba", "CB", 87, 25), p("Gabriel Magalhães", "CB", 86, 28, "Left"),
                p("Jurrien Timber", "RB", 84, 25), p("Riccardo Calafiori", "LB", 82, 24, "Left"), p("Declan Rice", "DM", 88, 27),
                p("Martin Ødegaard", "AM", 88, 27, "Left"), p("Mikel Merino", "CM", 83, 30, "Left"), p("Bukayo Saka", "RW", 89, 25, "Left"),
                p("Gabriel Martinelli", "LW", 84, 25), p("Viktor Gyökeres", "ST", 86, 28), p("Leandro Trossard", "LW", 83, 31, "Left"),
                p("Kai Havertz", "ST", 85, 27, "Left"), p("Myles Lewis-Skelly", "LB", 78, 20, "Left"), p("Ethan Nwaneri", "AM", 77, 19, "Left"),
                p("Kepa Arrizabalaga", "GK", 77, 32)
            ]
        },
        city: {
            name: "Manchester City", short: "MCI", league: "Premier League", ground: "Etihad Stadium",
            capacity: "53,400", expectation: "Win the league", confidence: 78, budget: 65, wage: 2.8, strength: 87, leagueKey: "england",
            players: [
                p("Gianluigi Donnarumma", "GK", 87, 27), p("Rúben Dias", "CB", 87, 29), p("Joško Gvardiol", "CB", 86, 24, "Left"),
                p("Manuel Akanji", "CB", 83, 31), p("Nathan Aké", "LB", 83, 31, "Left"), p("Rodri", "DM", 91, 30),
                p("Nico González", "DM", 79, 24, "Left"), p("Tijjani Reijnders", "CM", 85, 28), p("Bernardo Silva", "AM", 87, 32, "Left"),
                p("Phil Foden", "RW", 89, 26, "Left"), p("Erling Haaland", "ST", 91, 26, "Left"), p("Jérémy Doku", "LW", 84, 24),
                p("Omar Marmoush", "ST", 84, 27, "Left"), p("Savinho", "RW", 83, 22, "Left"), p("Mateo Kovačić", "CM", 83, 32),
                p("James Trafford", "GK", 76, 23)
            ]
        },
        liverpool: {
            name: "Liverpool", short: "LIV", league: "Premier League", ground: "Anfield",
            capacity: "61,276", expectation: "Challenge for the title", confidence: 74, budget: 50, wage: 2.3, strength: 85, leagueKey: "england",
            players: [
                p("Alisson Becker", "GK", 89, 33), p("Virgil van Dijk", "CB", 88, 35, "Right"), p("Ibrahima Konaté", "CB", 85, 27),
                p("Jeremie Frimpong", "RB", 84, 25), p("Milos Kerkez", "LB", 83, 22, "Left"), p("Alexis Mac Allister", "CM", 86, 27, "Right"),
                p("Ryan Gravenberch", "DM", 85, 24), p("Florian Wirtz", "AM", 89, 23), p("Mohamed Salah", "RW", 90, 34, "Left"),
                p("Cody Gakpo", "LW", 85, 27, "Right"), p("Hugo Ekitiké", "ST", 84, 24), p("Dominik Szoboszlai", "CM", 85, 25),
                p("Curtis Jones", "CM", 82, 25), p("Conor Bradley", "RB", 79, 23), p("Federico Chiesa", "RW", 81, 29, "Left"),
                p("Giorgi Mamardashvili", "GK", 83, 26)
            ]
        },
        chelsea: {
            name: "Chelsea", short: "CHE", league: "Premier League", ground: "Stamford Bridge",
            capacity: "40,341", expectation: "Qualify for Europe", confidence: 70, budget: 60, wage: 2.5, strength: 83, leagueKey: "england",
            players: [
                p("Robert Sánchez", "GK", 80, 28), p("Reece James", "RB", 84, 26), p("Levi Colwill", "CB", 82, 23, "Left"),
                p("Tosin Adarabioyo", "CB", 79, 28), p("Marc Cucurella", "LB", 82, 28, "Left"), p("Moisés Caicedo", "DM", 86, 24),
                p("Enzo Fernández", "CM", 85, 25), p("Cole Palmer", "AM", 88, 24, "Left"), p("Pedro Neto", "RW", 83, 26, "Left"),
                p("Alejandro Garnacho", "LW", 82, 22, "Left"), p("João Pedro", "ST", 84, 25), p("Liam Delap", "ST", 79, 23),
                p("Roméo Lavia", "DM", 80, 22), p("Andrey Santos", "CM", 78, 22), p("Jorrel Hato", "LB", 78, 20, "Left"),
                p("Filip Jörgensen", "GK", 77, 24)
            ]
        },
        tottenham: {
            name: "Tottenham Hotspur", short: "TOT", league: "Premier League", ground: "Tottenham Hotspur Stadium",
            capacity: "62,850", expectation: "Qualify for Europe", confidence: 68, budget: 45, wage: 2.0, strength: 81, leagueKey: "england",
            players: [
                p("Guglielmo Vicario", "GK", 82, 30), p("Pedro Porro", "RB", 84, 27), p("Cristian Romero", "CB", 85, 28),
                p("Micky van de Ven", "CB", 84, 25, "Left"), p("Destiny Udogie", "LB", 82, 24, "Left"), p("Yves Bissouma", "DM", 80, 30),
                p("Pape Matar Sarr", "CM", 81, 24), p("James Maddison", "AM", 83, 30, "Left"), p("Dejan Kulusevski", "RW", 83, 26, "Left"),
                p("Mohammed Kudus", "RW", 84, 26, "Left"), p("Dominic Solanke", "ST", 82, 29), p("Richarlison", "ST", 81, 29, "Left"),
                p("Brennan Johnson", "RW", 81, 25), p("Lucas Bergvall", "CM", 79, 20), p("Kevin Danso", "CB", 79, 28),
                p("Antonín Kinský", "GK", 75, 23)
            ]
        },
        newcastle: {
            name: "Newcastle United", short: "NEW", league: "Premier League", ground: "St James' Park",
            capacity: "52,305", expectation: "Qualify for Europe", confidence: 70, budget: 48, wage: 2.1, strength: 82, leagueKey: "england",
            players: [
                p("Nick Pope", "GK", 82, 34), p("Kieran Trippier", "RB", 81, 36), p("Sven Botman", "CB", 83, 26, "Left"),
                p("Fabian Schär", "CB", 82, 34), p("Lewis Hall", "LB", 80, 22, "Left"), p("Bruno Guimarães", "CM", 87, 28),
                p("Sandro Tonali", "DM", 85, 26), p("Joelinton", "CM", 82, 30, "Left"), p("Anthony Gordon", "LW", 84, 25, "Right"),
                p("Harvey Barnes", "LW", 82, 28, "Left"), p("Nick Woltemade", "ST", 82, 24, "Left"), p("Yoane Wissa", "ST", 81, 30),
                p("Jacob Murphy", "RW", 78, 31), p("Tino Livramento", "RB", 81, 24), p("Dan Burn", "CB", 79, 34, "Left"),
                p("Aaron Ramsdale", "GK", 80, 28)
            ]
        },
        astonvilla: {
            name: "Aston Villa", short: "AVL", league: "Premier League", ground: "Villa Park",
            capacity: "42,918", expectation: "Qualify for Europe", confidence: 69, budget: 42, wage: 1.9, strength: 81, leagueKey: "england",
            players: [
                p("Emiliano Martínez", "GK", 87, 34), p("Matty Cash", "RB", 80, 29), p("Ezri Konsa", "CB", 83, 29),
                p("Pau Torres", "CB", 83, 29, "Left"), p("Lucas Digne", "LB", 80, 33, "Left"), p("Amadou Onana", "DM", 83, 25),
                p("Youri Tielemans", "CM", 84, 29), p("John McGinn", "CM", 82, 32, "Left"), p("Morgan Rogers", "AM", 84, 24),
                p("Leon Bailey", "RW", 81, 29, "Left"), p("Ollie Watkins", "ST", 84, 30), p("Jadon Sancho", "LW", 82, 26),
                p("Donyell Malen", "ST", 82, 27), p("Boubacar Kamara", "DM", 82, 27), p("Ian Maatsen", "LB", 79, 24, "Left"),
                p("Marco Bizot", "GK", 77, 35)
            ]
        },
        manunited: {
            name: "Manchester United", short: "MUN", league: "Premier League", ground: "Old Trafford",
            capacity: "74,310", expectation: "Qualify for Europe", confidence: 68, budget: 52, wage: 2.6, strength: 82, leagueKey: "england",
            players: [
                p("André Onana", "GK", 82, 30), p("Diogo Dalot", "RB", 82, 27), p("Matthijs de Ligt", "CB", 83, 27),
                p("Lisandro Martínez", "CB", 83, 28, "Left"), p("Luke Shaw", "LB", 81, 31, "Left"), p("Casemiro", "DM", 82, 34),
                p("Bruno Fernandes", "AM", 88, 32, "Left"), p("Kobbie Mainoo", "CM", 82, 21), p("Bryan Mbeumo", "RW", 84, 27, "Left"),
                p("Matheus Cunha", "AM", 84, 27), p("Benjamin Šeško", "ST", 84, 23), p("Amad Diallo", "RW", 83, 24, "Left"),
                p("Manuel Ugarte", "DM", 80, 25), p("Harry Maguire", "CB", 80, 33), p("Patrick Dorgu", "LB", 78, 22, "Left"),
                p("Senne Lammens", "GK", 76, 24)
            ]
        },
        madrid: {
            name: "Real Madrid", short: "RMA", league: "La Liga", ground: "Santiago Bernabéu",
            capacity: "78,297", expectation: "Win the league", confidence: 80, budget: 70, wage: 3.1, strength: 88, leagueKey: "spain",
            players: [
                p("Thibaut Courtois", "GK", 89, 34), p("Dani Carvajal", "RB", 83, 34), p("Antonio Rüdiger", "CB", 87, 33),
                p("Éder Militão", "CB", 85, 28), p("Ferland Mendy", "LB", 82, 31, "Left"), p("Aurélien Tchouaméni", "DM", 86, 26),
                p("Federico Valverde", "CM", 89, 28), p("Jude Bellingham", "AM", 91, 23), p("Rodrygo", "RW", 87, 25, "Left"),
                p("Vinícius Júnior", "LW", 91, 26, "Right"), p("Kylian Mbappé", "ST", 92, 28, "Left"), p("Arda Güler", "AM", 82, 21, "Left"),
                p("Eduardo Camavinga", "CM", 85, 24, "Left"), p("Dean Huijsen", "CB", 81, 21), p("Franco Mastantuono", "RW", 78, 19, "Left"),
                p("Andriy Lunin", "GK", 80, 27)
            ]
        },
        barcelona: {
            name: "Barcelona", short: "FCB", league: "La Liga", ground: "Spotify Camp Nou",
            capacity: "99,354", expectation: "Win the league", confidence: 78, budget: 45, wage: 3.2, strength: 87, leagueKey: "spain",
            players: [
                p("Joan García", "GK", 83, 25), p("Marc-André ter Stegen", "GK", 86, 34),
                p("Pau Cubarsí", "CB", 84, 19), p("Ronald Araújo", "CB", 85, 27), p("Jules Koundé", "RB", 86, 28),
                p("Alejandro Balde", "LB", 84, 23, "Left"), p("Eric García", "CB", 80, 25), p("Andreas Christensen", "CB", 82, 30),
                p("Pedri", "CM", 89, 23), p("Gavi", "CM", 85, 22), p("Frenkie de Jong", "CM", 87, 29),
                p("Marc Casadó", "DM", 80, 23), p("Marc Bernal", "DM", 78, 19, "Left"), p("Fermín López", "AM", 84, 23),
                p("Dani Olmo", "AM", 86, 28), p("Raphinha", "RW", 88, 29, "Left"), p("Lamine Yamal", "RW", 91, 19, "Left"),
                p("Robert Lewandowski", "ST", 87, 38, "Left"), p("Ferran Torres", "LW", 82, 26, "Left"),
                p("Marcus Rashford", "LW", 84, 29, "Right"), p("Roony Bardghji", "RW", 76, 20, "Left"),
                p("Wojciech Szczęsny", "GK", 79, 36), p("Gerard Martín", "LB", 78, 24, "Left"),
                p("Héctor Fort", "RB", 74, 20), p("Pau Víctor", "ST", 76, 24)
            ]
        },
        psg: {
            name: "Paris Saint-Germain", short: "PSG", league: "Ligue 1", ground: "Parc des Princes",
            capacity: "47,929", expectation: "Win the league", confidence: 82, budget: 110, wage: 3.5, strength: 88, leagueKey: "france",
            players: [
                p("Matvey Safonov", "GK", 84, 27), p("Lucas Chevalier", "GK", 83, 25),
                p("Marquinhos", "CB", 86, 32), p("Willian Pacho", "CB", 85, 25, "Left"),
                p("Ilya Zabarnyi", "CB", 82, 24), p("Lucas Beraldo", "CB", 80, 22, "Left"),
                p("Lucas Hernández", "LB", 82, 30, "Left"), p("Nuno Mendes", "LB", 87, 24, "Left"),
                p("Achraf Hakimi", "RB", 88, 28), p("Vitinha", "DM", 88, 26),
                p("João Neves", "CM", 87, 22), p("Warren Zaïre-Emery", "CM", 84, 20),
                p("Fabián Ruiz", "CM", 84, 30, "Left"), p("Senny Mayulu", "AM", 78, 20),
                p("Lee Kang-in", "AM", 83, 25, "Left"), p("Désiré Doué", "RW", 86, 21, "Left"),
                p("Ousmane Dembélé", "RW", 88, 29, "Left"), p("Bradley Barcola", "LW", 86, 24, "Right"),
                p("Khvicha Kvaratskhelia", "LW", 89, 25, "Right"), p("Gonçalo Ramos", "ST", 83, 25),
                p("Ibrahim Mbaye", "RW", 74, 18, "Left"), p("Quentin Ndjantou", "LW", 72, 19),
                p("Alessandro Longoni", "GK", 68, 18), p("David Boly", "RB", 68, 17)
            ]
        },
        bayern: {
            name: "Bayern Munich", short: "BAY", league: "Bundesliga", ground: "Allianz Arena",
            capacity: "75,024", expectation: "Win the league", confidence: 80, budget: 75, wage: 3.4, strength: 88, leagueKey: "germany",
            players: [
                p("Manuel Neuer", "GK", 86, 40), p("Jonas Urbig", "GK", 78, 23), p("Sven Ulreich", "GK", 73, 38),
                p("Dayot Upamecano", "CB", 86, 28), p("Jonathan Tah", "CB", 85, 30), p("Min-jae Kim", "CB", 84, 29),
                p("Hiroki Ito", "CB", 80, 27, "Left"), p("Alphonso Davies", "LB", 87, 26, "Left"),
                p("Raphaël Guerreiro", "LB", 81, 32, "Left"), p("Josip Stanišić", "RB", 82, 26),
                p("Sacha Boey", "RB", 79, 26), p("Joshua Kimmich", "DM", 89, 31),
                p("Aleksandar Pavlović", "DM", 82, 22), p("Leon Goretzka", "CM", 83, 31),
                p("Konrad Laimer", "CM", 83, 29), p("Tom Bischof", "CM", 78, 21, "Left"),
                p("Jamal Musiala", "AM", 90, 23), p("Lennart Karl", "AM", 76, 18, "Left"),
                p("Michael Olise", "RW", 88, 24, "Left"), p("Serge Gnabry", "RW", 83, 31),
                p("Luis Díaz", "LW", 87, 29, "Right"), p("Kingsley Coman", "LW", 83, 30),
                p("Harry Kane", "ST", 92, 33), p("Nicolas Jackson", "ST", 82, 25)
            ]
        }
    };
    const LEAGUES = {
        england: [
            ["Arsenal", "ARS", 84], ["Manchester City", "MCI", 87], ["Liverpool", "LIV", 85], ["Chelsea", "CHE", 83],
            ["Tottenham Hotspur", "TOT", 81], ["Newcastle United", "NEW", 82], ["Aston Villa", "AVL", 81], ["Manchester United", "MUN", 82],
            ["Brighton & Hove Albion", "BHA", 79], ["West Ham United", "WHU", 78], ["Brentford", "BRE", 77], ["Crystal Palace", "CRY", 77],
            ["Fulham", "FUL", 77], ["Everton", "EVE", 75], ["AFC Bournemouth", "BOU", 78], ["Nottingham Forest", "NFO", 77],
            ["Wolverhampton Wanderers", "WOL", 75], ["Leicester City", "LEI", 74], ["Ipswich Town", "IPS", 71], ["Southampton", "SOU", 72]
        ],
        spain: [
            ["Real Madrid", "RMA", 88], ["Barcelona", "FCB", 87], ["Atlético Madrid", "ATM", 85], ["Athletic Club", "ATH", 82],
            ["Real Sociedad", "RSO", 81], ["Villarreal CF", "VIL", 82], ["Real Betis", "BET", 80], ["Sevilla FC", "SEV", 78],
            ["Valencia CF", "VAL", 77], ["Girona FC", "GIR", 77], ["CA Osasuna", "OSA", 76], ["Getafe CF", "GET", 74],
            ["RCD Mallorca", "MAL", 75], ["RC Celta de Vigo", "CEL", 76], ["Rayo Vallecano", "RAY", 75], ["RCD Espanyol", "ESP", 74],
            ["Deportivo Alavés", "ALA", 73], ["Real Valladolid", "VLD", 72], ["CD Leganés", "LEG", 72], ["UD Las Palmas", "LPA", 73]
        ],
        france: [
            ["Paris Saint-Germain", "PSG", 88], ["Olympique de Marseille", "OM", 84], ["AS Monaco", "MON", 82],
            ["LOSC Lille", "LIL", 81], ["Olympique Lyonnais", "OL", 80], ["OGC Nice", "NIC", 79],
            ["RC Lens", "RCL", 79], ["Stade Rennais", "REN", 79], ["RC Strasbourg", "RCS", 77],
            ["Toulouse FC", "TFC", 75], ["Stade Brestois 29", "BRE", 77], ["FC Nantes", "NAN", 74],
            ["AJ Auxerre", "AUX", 73], ["Montpellier HSC", "MPL", 73], ["Le Havre AC", "HAC", 72],
            ["FC Lorient", "LOR", 73], ["FC Metz", "MET", 72], ["Angers SCO", "ANG", 72]
        ],
        germany: [
            ["Bayern Munich", "FCB", 88], ["Bayer 04 Leverkusen", "B04", 85], ["Borussia Dortmund", "BVB", 84],
            ["RB Leipzig", "RBL", 83], ["VfB Stuttgart", "VFB", 82], ["Eintracht Frankfurt", "SGE", 81],
            ["SC Freiburg", "SCF", 78], ["TSG Hoffenheim", "TSG", 77], ["VfL Wolfsburg", "WOB", 77],
            ["1. FSV Mainz 05", "M05", 77], ["FC Augsburg", "FCA", 75], ["Werder Bremen", "SVW", 77],
            ["1. FC Union Berlin", "FCU", 76], ["Borussia Mönchengladbach", "BMG", 77],
            ["Hamburger SV", "HSV", 75], ["1. FC Köln", "KOE", 75], ["FC St. Pauli", "STP", 74],
            ["1. FC Heidenheim", "FCH", 73]
        ]
    };
    Object.values(CLUBS).forEach((club) => {
        club.players = club.players.slice(0, INITIAL_SQUAD_SIZE);
        const depthPositions = ["GK", "CB", "CB", "RB", "LB", "DM", "CM", "ST"];
        for (let index = club.players.length; index < INITIAL_SQUAD_SIZE; index += 1) {
            const depthIndex = index - 16;
            const position = depthPositions[depthIndex % depthPositions.length];
            club.players.push({
                ...p(`${club.short} Academy Prospect ${depthIndex + 1}`, position, 62 + depthIndex % 6, 17 + depthIndex % 4,
                    position === "LB" ? "Left" : "Right"),
                generatedProspect: true
            });
        }
    });
    const INITIAL_NEWS = [
        { icon: "✦", title: "The board welcomes its new manager", detail: "Your appointment is official. The club is looking forward to the season.", time: "Today" },
        { icon: "↗", title: "Pre-season schedule confirmed", detail: "Your opening fixtures are ready to review.", time: "Today" },
        { icon: "◎", title: "Squad returns for pre-season", detail: "The first team has reported back and is available for selection.", time: "Today" }
    ];
    const TRAINING_FOCUSES = ["Balanced", "Recovery", "Attacking", "Defending", "Technical", "Fitness", "Match Preparation"];
    const TRAINING_INTENSITIES = ["Light", "Normal", "High"];
    const CLUB_OBJECTIVES = ["Win the league", "Challenge for the title", "Qualify for Europe", "Finish in top half", "Develop young players"];
    const FACILITY_INFO = {
        training: { label: "Training facilities", description: "Improves player development and the fitness gained from recovery work.", baseCost: 2.5 },
        youth: { label: "Youth academy", description: "Helps younger players progress toward their potential during the season.", baseCost: 2.2 },
        scouting: { label: "Scouting network", description: "Reduces report costs and turnaround time, and supports more concurrent assignments.", baseCost: 1.8 },
        stadium: { label: "Stadium operations", description: "Improves matchday revenue and the club's ability to serve supporters.", baseCost: 3.5 }
    };
    const STAFF_ROLES = {
        headCoach: { label: "Head coach", weeklyWage: 52000, hireCost: .45, description: "Improves the quality of team training." },
        fitnessCoach: { label: "Fitness coach", weeklyWage: 36000, hireCost: .3, description: "Improves recovery and reduces heavy-session fatigue." },
        scout: { label: "Recruitment scout", weeklyWage: 28000, hireCost: .25, description: "Adds one available scouting assignment." },
        youthCoach: { label: "Youth coach", weeklyWage: 30000, hireCost: .25, description: "Improves development for younger players." },
        commercialDirector: { label: "Commercial director", weeklyWage: 42000, hireCost: .35, description: "Increases recurring commercial income." }
    };
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    let activeSlot = null;
    let career = null;
    let toastTimer = 0;
    let matchClockTimer = null;
    let matchLastTickAt = 0;
    let matchAutosaveElapsed = 0;
    let matchVisualElapsed = 0;
    let settings = { density: "comfortable", reduceMotion: false, accent: "lime" };

    function safeRead(key, fallback) {
        try {
            const value = localStorage.getItem(key);
            return value === null ? fallback : JSON.parse(value);
        } catch (error) {
            console.error("Touchline could not read browser storage.", error);
            return fallback;
        }
    }

    function storageAvailable() {
        try {
            const testKey = "touchline.storage.test";
            localStorage.setItem(testKey, "ok");
            localStorage.removeItem(testKey);
            return true;
        } catch (error) {
            console.error("Touchline browser storage is unavailable.", error);
            return false;
        }
    }

    function initials(name) {
        return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    }

    function getClub(key) {
        return CLUBS[key] || CLUBS.arsenal;
    }

    function getLeagueTable(clubKey) {
        const club = getClub(clubKey);
        const league = LEAGUES[club.leagueKey];
        return league.map(([name, short, rating]) => ({
            name, short, rating, played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0
        }));
    }

    function createDomesticCup(table, clubKey, season) {
        const userClubName = getClub(clubKey).name;
        const ranked = table.slice().sort((a, b) => b.rating - a.rating)
            .map((team) => ({ ...team, isUser: team.name === userClubName }));
        const bracketSize = 2 ** Math.floor(Math.log2(ranked.length));
        const preliminaryTieCount = Math.max(0, ranked.length - bracketSize);
        const byeTeamCount = ranked.length - preliminaryTieCount * 2;
        const byeTeams = ranked.slice(0, byeTeamCount);
        const preliminaryTeams = ranked.slice(byeTeamCount);
        const fixtures = [];
        for (let index = 0; index < preliminaryTeams.length; index += 2) {
            fixtures.push({
                home: preliminaryTeams[index],
                away: preliminaryTeams[index + 1],
                played: false
            });
        }
        const cup = { season, stage: "Preliminary round", status: "active", champion: "", byeTeams, fixtures, results: [] };
        simulateCupAiFixtures(cup);
        advanceDomesticCup(cup);
        return cup;
    }

    function resolveCupTie(fixture, homeGoals, awayGoals) {
        let winner;
        if (homeGoals === awayGoals) {
            winner = Math.random() < .5 ? fixture.home : fixture.away;
            fixture.decidedBy = "penalties";
        } else {
            winner = homeGoals > awayGoals ? fixture.home : fixture.away;
        }
        fixture.homeGoals = homeGoals;
        fixture.awayGoals = awayGoals;
        fixture.winner = winner;
        fixture.played = true;
        return winner;
    }

    function simulateCupAiFixtures(cup) {
        cup.fixtures.forEach((fixture) => {
            if (fixture.played || fixture.home.isUser || fixture.away.isUser) return;
            const [homeGoals, awayGoals] = quickResult(fixture.home, fixture.away);
            resolveCupTie(fixture, homeGoals, awayGoals);
        });
    }

    function advanceDomesticCup(cup) {
        while (cup.status === "active") {
            simulateCupAiFixtures(cup);
            if (cup.fixtures.some((fixture) => !fixture.played)) return;
            cup.results.push({
                season: cup.season,
                stage: cup.stage,
                fixtures: cup.fixtures.map((fixture) => ({
                    home: fixture.home.name, away: fixture.away.name,
                    homeGoals: fixture.homeGoals, awayGoals: fixture.awayGoals,
                    winner: fixture.winner.name, decidedBy: fixture.decidedBy || ""
                }))
            });
            if (cup.stage === "Final") {
                cup.champion = cup.fixtures[0].winner.name;
                cup.status = "complete";
                return;
            }
            const winners = cup.stage === "Preliminary round"
                ? [...cup.byeTeams, ...cup.fixtures.map((fixture) => fixture.winner)]
                : cup.fixtures.map((fixture) => fixture.winner);
            const nextStage = cup.stage === "Preliminary round" ? "Round of 16"
                : cup.stage === "Round of 16" ? "Quarter-finals"
                    : cup.stage === "Quarter-finals" ? "Semi-finals" : "Final";
            cup.stage = nextStage;
            cup.fixtures = [];
            for (let index = 0; index < winners.length; index += 2) {
                cup.fixtures.push({ home: winners[index], away: winners[index + 1], played: false });
            }
        }
    }

    function buildPlayerDatabase(clubKey) {
        return getClub(clubKey).players.map((source, index) => {
            const rating = source.rating;
            const variation = (index % 5) - 2;
            const position = source.position;
            const statSet = {
                GK: [Math.round(rating * .68), Math.round(rating * .28), Math.round(rating * .79), Math.round(rating * .63), Math.round(rating * .91), Math.round(rating * .75), Math.round(rating * .8)],
                DEF: [Math.round(rating * .91), Math.round(rating * .48), Math.round(rating * .77), Math.round(rating * .64), Math.round(rating * .91), Math.round(rating * .86), Math.round(rating * .8)],
                CB: [Math.round(rating * .79), Math.round(rating * .44), Math.round(rating * .74), Math.round(rating * .62), Math.round(rating * .94), Math.round(rating * .91), Math.round(rating * .78)],
                RB: [Math.round(rating * .96), Math.round(rating * .55), Math.round(rating * .79), Math.round(rating * .82), Math.round(rating * .82), Math.round(rating * .83), Math.round(rating * .81)],
                LB: [Math.round(rating * .96), Math.round(rating * .55), Math.round(rating * .79), Math.round(rating * .82), Math.round(rating * .82), Math.round(rating * .83), Math.round(rating * .81)],
                DM: [Math.round(rating * .78), Math.round(rating * .65), Math.round(rating * .86), Math.round(rating * .76), Math.round(rating * .8), Math.round(rating * .88), Math.round(rating * .86)],
                CM: [Math.round(rating * .81), Math.round(rating * .71), Math.round(rating * .88), Math.round(rating * .81), Math.round(rating * .72), Math.round(rating * .84), Math.round(rating * .87)],
                AM: [Math.round(rating * .83), Math.round(rating * .85), Math.round(rating * .89), Math.round(rating * .9), Math.round(rating * .46), Math.round(rating * .71), Math.round(rating * .88)],
                RW: [Math.round(rating * .96), Math.round(rating * .83), Math.round(rating * .78), Math.round(rating * .89), Math.round(rating * .42), Math.round(rating * .73), Math.round(rating * .82)],
                LW: [Math.round(rating * .96), Math.round(rating * .83), Math.round(rating * .78), Math.round(rating * .89), Math.round(rating * .42), Math.round(rating * .73), Math.round(rating * .82)],
                ST: [Math.round(rating * .88), Math.round(rating * .94), Math.round(rating * .68), Math.round(rating * .84), Math.round(rating * .38), Math.round(rating * .86), Math.round(rating * .8)]
            }[position] || [rating, rating, rating, rating, rating, rating, rating];
            const [pace, shooting, passing, dribbling, defending, physical, technique] = statSet.map((value, statIndex) =>
                Math.max(35, Math.min(99, value + variation + ((index + statIndex) % 3)))
            );
            const potentialBonus = source.age < 22 ? 12 : source.age < 25 ? 8 : source.age < 29 ? 4 : source.age < 32 ? 1 : 0;
            return {
                ...source,
                id: `${clubKey}-${index}`,
                preferredFoot: source.foot || "Right",
                potential: Math.min(99, rating + potentialBonus),
                pace, shooting, passing, dribbling, defending, physical, technique,
                mental: Math.max(40, Math.min(99, rating + (index % 7) - 3)),
                value: Math.max(1, Math.round((rating - 50) * (source.age < 24 ? 1.05 : .72))),
                marketValueEUR: Number.isFinite(source.marketValueEUR) ? source.marketValueEUR : null,
                marketValueSource: Number.isFinite(source.marketValueEUR) ? "Transfermarkt" : "Game estimate",
                salary: Math.max(18000, Math.round(rating * rating * 18)),
                contractYears: 2 + (index % 4),
                fitness: 100,
                morale: 72 + (index % 5) * 4,
                form: 6 + (index % 3),
                status: index < 11 ? "Starting XI" : index < 15 ? "Bench" : "Reserves",
                role: defaultRole(position),
                duty: "Support",
                individualInstruction: "Balanced",
                trainingFocus: "Balanced"
            };
        });
    }

    function defaultRole(position) {
        return ({
            GK: "Goalkeeper", CB: "Central defender", RB: "Full-back", LB: "Full-back", DM: "Ball-winning midfielder",
            CM: "Box-to-box midfielder", AM: "Advanced playmaker", RW: "Winger", LW: "Inside forward", ST: "Complete forward"
        })[position] || "Balanced";
    }

    function createTrainingState() {
        return { focus: "Balanced", intensity: "Normal", lastSessionWeek: -1, matchPrepWeek: -1, sessions: 0 };
    }

    function createClubManagementState(club) {
        return {
            objective: club.expectation,
            facilities: { training: 1, youth: 1, scouting: 1, stadium: 1 },
            staff: { headCoach: 1, fitnessCoach: 1, scout: 1, youthCoach: 0, commercialDirector: 0 },
            developmentPoints: 0
        };
    }

    function weeklyWageBill(players = career.players) {
        const playerWages = players.reduce((total, player) => total + (Number(player.salary) || 0), 0);
        const staff = career?.clubManagement?.staff || {};
        const staffWages = Object.entries(staff).reduce((total, [role, level]) =>
            total + (STAFF_ROLES[role]?.weeklyWage || 0) * level, 0);
        return (playerWages + staffWages) / 1000000;
    }

    function createFinanceState(club, players) {
        return {
            balance: Math.round((club.budget * 1.6 + 20) * 10) / 10,
            commercialIncome: Math.round(club.wage * .75 * 100) / 100,
            operatingCosts: .65,
            lastIncome: 0,
            lastExpenses: 0
        };
    }

    function tacticalPositionGroup(position) {
        if (["LB", "RB", "CB"].includes(position)) return "DEF";
        if (["DM", "CM", "AM"].includes(position)) return "MID";
        if (["LW", "RW", "ST"].includes(position)) return "FWD";
        return position;
    }

    function orderPlayersForFormation(players, formation) {
        const remaining = [...players];
        const ordered = [];
        (FORMATION_SLOTS[formation] || FORMATION_SLOTS["4-3-3"]).forEach((slot) => {
            if (!remaining.length) return;
            remaining.sort((a, b) => {
                const score = (player) => (player.position === slot ? 0
                    : tacticalPositionGroup(player.position) === tacticalPositionGroup(slot) ? 4 : 20) - player.rating * .015;
                return score(a) - score(b);
            });
            ordered.push(remaining.shift());
        });
        return [...ordered, ...remaining];
    }

    function createTacticsState(players) {
        const starters = players.filter((player) => player.status === "Starting XI");
        const available = starters.length >= 11 ? starters : [
            ...starters,
            ...players.filter((player) => player.status !== "Starting XI" && !player.injured)
                .sort((a, b) => b.rating - a.rating).slice(0, 11 - starters.length)
        ];
        const lineupIds = orderPlayersForFormation(available.slice(0, 11), "4-3-3").slice(0, 11).map((player) => player.id);
        const selected = lineupIds.map((id) => players.find((player) => player.id === id)).filter(Boolean);
        const captain = [...selected].sort((a, b) => b.mental - a.mental || b.rating - a.rating)[0];
        const cornerTakers = [...selected].sort((a, b) => b.passing - a.passing);
        const freeKickTaker = [...selected].sort((a, b) => b.technique - a.technique)[0];
        const penaltyTaker = [...selected].sort((a, b) => b.shooting - a.shooting)[0];
        return {
            formation: "4-3-3",
            mentality: "Balanced",
            lineupIds,
            positions: Object.fromEntries(lineupIds.map((id, index) => {
                const point = FORMATIONS["4-3-3"][index];
                return [id, { x: point[0], y: point[1] }];
            })),
            attackingWidth: "Balanced",
            tempo: "Standard",
            passingDirectness: "Mixed",
            buildUp: "Play Out of Defence",
            finalThird: "Work Ball Into Box",
            transition: "Counter",
            pressing: "Standard",
            pressingTrap: "Balanced",
            defensiveLine: "Standard",
            defensiveWidth: "Standard",
            tackling: "Normal",
            marking: "Zonal",
            focusPlay: "Balanced",
            goalkeeperDistribution: "Mixed",
            counterPress: true,
            offsideTrap: false,
            overlapLeft: false,
            overlapRight: false,
            underlap: false,
            timeWasting: "Never",
            setPieces: {
                captain: captain?.id || players[0]?.id || "",
                leftCorner: cornerTakers[0]?.id || players[0]?.id || "",
                rightCorner: cornerTakers[1]?.id || cornerTakers[0]?.id || players[0]?.id || "",
                freeKick: freeKickTaker?.id || players[0]?.id || "",
                penalty: penaltyTaker?.id || players[0]?.id || ""
            }
        };
    }

    function migrateCareer(save, slot) {
        const previousVersion = Number(save.version) || 1;
        const club = getClub(save.clubKey);
        const realTeams = getLeagueTable(save.clubKey);
        const savedTable = Array.isArray(save.table) ? save.table : [];
        save.table = realTeams.map((team) => {
            const oldTeam = savedTable.find((candidate) => candidate.name === team.name);
            const sameLeague = oldTeam && oldTeam.short === team.short;
            return sameLeague ? { ...team, ...oldTeam, short: team.short, rating: team.rating } : team;
        });
        if (!Array.isArray(save.players) || !save.players.length) save.players = buildPlayerDatabase(save.clubKey);
        const playerDatabase = buildPlayerDatabase(save.clubKey);
        save.players = save.players.map((player, index) => {
            const base = playerDatabase.find((candidate) => candidate.name === player.name);
            return base ? { ...base, ...player, id: player.id || base.id } : {
                ...playerDatabase[index % club.players.length],
                ...player,
                id: player.id || `${save.clubKey}-legacy-${index}`
            };
        });
        save.players = save.players.map((player, index) => {
            const base = playerDatabase.find((candidate) => candidate.name === player.name) || playerDatabase[index % playerDatabase.length];
            return !Number.isFinite(player.salary) || player.salary < 10000
                ? { ...player, salary: base.salary }
                : player;
        });
        save.players.forEach((player) => {
            player.goals = Number.isInteger(player.goals) && player.goals >= 0 ? player.goals : 0;
            player.assists = Number.isInteger(player.assists) && player.assists >= 0 ? player.assists : 0;
            player.trainingSessions = Number.isInteger(player.trainingSessions) && player.trainingSessions >= 0 ? player.trainingSessions : 0;
            player.lastTrainingWeek = Number.isInteger(player.lastTrainingWeek) ? player.lastTrainingWeek : -1;
            const base = playerDatabase.find((candidate) => candidate.name === player.name);
            player.value = Number.isFinite(player.value) && player.value >= 0 ? player.value : base?.value || 1;
            player.marketValueEUR = Number.isFinite(player.marketValueEUR) && player.marketValueEUR > 0
                ? player.marketValueEUR : null;
            player.marketValueSource = player.marketValueEUR ? "Transfermarkt" : "Game estimate";
        });
        const previouslySoldPlayer = Array.isArray(save.transferHistory)
            && save.transferHistory.some((deal) => deal.type === "sold");
        if (previousVersion < 8 && !previouslySoldPlayer && save.players.length < INITIAL_SQUAD_SIZE) {
            const existingIds = new Set(save.players.map((player) => player.id));
            const existingNames = new Set(save.players.map((player) => player.name));
            playerDatabase.filter((player) => !existingIds.has(player.id) && !existingNames.has(player.name))
                .slice(0, INITIAL_SQUAD_SIZE - save.players.length)
                .forEach((player) => save.players.push({ ...player, status: "Reserves" }));
        }
        save.saleNegotiation = save.saleNegotiation && typeof save.saleNegotiation.playerId === "string"
            && save.players.some((player) => player.id === save.saleNegotiation.playerId)
            && CLUBS[save.saleNegotiation.buyerClubKey] && Number.isFinite(save.saleNegotiation.currentOffer)
            ? save.saleNegotiation : null;
        save.slot = slot;
        save.transferBudget = Number.isFinite(save.transferBudget) ? save.transferBudget : club.budget;
        save.wageBudget = Number.isFinite(save.wageBudget) ? save.wageBudget : club.wage;
        save.confidence = Number.isFinite(save.confidence) ? save.confidence : club.confidence;
        save.news = Array.isArray(save.news) ? save.news : [...INITIAL_NEWS];
        save.inbox = Number.isInteger(save.inbox) ? save.inbox : save.news.length;
        save.history = Array.isArray(save.history) ? save.history : [];
        save.fixtureResults = Array.isArray(save.fixtureResults)
            ? save.fixtureResults.filter((result) => result && Number.isInteger(result.season)
                && Number.isInteger(result.week) && typeof result.home === "string" && typeof result.away === "string"
                && Number.isFinite(result.homeGoals) && Number.isFinite(result.awayGoals)).slice(-1000)
            : [];
        save.transferHistory = Array.isArray(save.transferHistory) ? save.transferHistory : [];
        save.scouting = save.scouting && typeof save.scouting === "object" ? save.scouting : {};
        save.scouting.shortlist = Array.isArray(save.scouting.shortlist)
            ? [...new Set(save.scouting.shortlist.filter((id) => typeof id === "string"))] : [];
        save.scouting.assignments = Array.isArray(save.scouting.assignments)
            ? save.scouting.assignments.filter((entry) => entry && typeof entry.playerId === "string"
                && Number.isInteger(entry.weeksRemaining) && entry.weeksRemaining > 0
                && entry.attributes && typeof entry.attributes === "object") : [];
        save.scouting.reports = Array.isArray(save.scouting.reports)
            ? save.scouting.reports.filter((report) => report && typeof report.playerId === "string"
                && Array.isArray(report.strengths)) : [];
        save.training = save.training && typeof save.training === "object" ? save.training : createTrainingState();
        if (!TRAINING_FOCUSES.includes(save.training.focus)) save.training.focus = "Balanced";
        if (!TRAINING_INTENSITIES.includes(save.training.intensity)) save.training.intensity = "Normal";
        save.training.lastSessionWeek = Number.isInteger(save.training.lastSessionWeek) ? save.training.lastSessionWeek : -1;
        save.training.matchPrepWeek = Number.isInteger(save.training.matchPrepWeek) ? save.training.matchPrepWeek : -1;
        save.training.sessions = Number.isInteger(save.training.sessions) && save.training.sessions >= 0 ? save.training.sessions : 0;
        save.clubManagement = save.clubManagement && typeof save.clubManagement === "object"
            ? save.clubManagement : createClubManagementState(club);
        if (!CLUB_OBJECTIVES.includes(save.clubManagement.objective)) save.clubManagement.objective = club.expectation;
        const managementDefaults = createClubManagementState(club);
        save.clubManagement.facilities = { ...managementDefaults.facilities, ...save.clubManagement.facilities };
        Object.keys(FACILITY_INFO).forEach((key) => {
            const level = Number(save.clubManagement.facilities[key]);
            save.clubManagement.facilities[key] = Number.isInteger(level) ? Math.max(1, Math.min(5, level)) : 1;
        });
        save.clubManagement.staff = { ...managementDefaults.staff, ...save.clubManagement.staff };
        Object.keys(STAFF_ROLES).forEach((key) => {
            const level = Number(save.clubManagement.staff[key]);
            save.clubManagement.staff[key] = Number.isInteger(level) ? Math.max(0, Math.min(3, level)) : 0;
        });
        save.clubManagement.developmentPoints = Number.isInteger(save.clubManagement.developmentPoints)
            ? Math.max(0, save.clubManagement.developmentPoints) : 0;
        const validCup = save.cup && save.cup.season === save.season && ["active", "complete"].includes(save.cup.status)
            && Array.isArray(save.cup.byeTeams) && Array.isArray(save.cup.fixtures) && Array.isArray(save.cup.results)
            && save.cup.fixtures.every((fixture) => fixture && fixture.home?.name && fixture.away?.name);
        save.cup = validCup
            ? save.cup : createDomesticCup(save.table, save.clubKey, save.season);
        save.activeMatch = save.activeMatch && typeof save.activeMatch === "object" ? save.activeMatch : null;
        save.finance = save.finance && Number.isFinite(save.finance.balance) ? save.finance : createFinanceState(club, save.players);
        if (!save.tactics || typeof save.tactics !== "object") save.tactics = createTacticsState(save.players);
        const validPlayerIds = new Set(save.players.map((player) => player.id));
        if (!Array.isArray(save.tactics.lineupIds)) {
            save.tactics.lineupIds = save.players.filter((player) => player.status === "Starting XI").slice(0, 11).map((player) => player.id);
        }
        save.tactics.lineupIds = [...new Set(save.tactics.lineupIds.filter((id) => validPlayerIds.has(id)))].slice(0, 11);
        save.players.forEach((player) => {
            if (typeof player.duty !== "string") player.duty = "Support";
            if (!INDIVIDUAL_INSTRUCTIONS.includes(player.individualInstruction)) player.individualInstruction = "Balanced";
        });
        const defaults = createTacticsState(save.players);
        save.tactics = { ...defaults, ...save.tactics, setPieces: { ...defaults.setPieces, ...save.tactics.setPieces } };
        Object.keys(save.tactics.setPieces).forEach((key) => {
            if (!validPlayerIds.has(save.tactics.setPieces[key])) save.tactics.setPieces[key] = defaults.setPieces[key];
        });
        save.tactics.formation = FORMATIONS[save.tactics.formation] ? save.tactics.formation : "4-3-3";
        save.tactics.positions = save.tactics.positions && typeof save.tactics.positions === "object" ? save.tactics.positions : {};
        save.tactics.lineupIds = save.tactics.lineupIds.filter((id) => !save.players.find((player) => player.id === id)?.injured);
        save.players.filter((player) => !player.injured && !save.tactics.lineupIds.includes(player.id))
            .sort((a, b) => b.rating - a.rating)
            .slice(0, Math.max(0, 11 - save.tactics.lineupIds.length))
            .forEach((player) => save.tactics.lineupIds.push(player.id));
        if (!TACTIC_OPTIONS.mentality.includes(save.tactics.mentality)) save.tactics.mentality = defaults.mentality;
        Object.entries(TACTIC_OPTIONS).forEach(([key, options]) => {
            if (key !== "mentality" && !options.includes(save.tactics[key])) save.tactics[key] = defaults[key];
        });
        ["counterPress", "offsideTrap", "overlapLeft", "overlapRight", "underlap"].forEach((key) => {
            save.tactics[key] = Boolean(save.tactics[key]);
        });
        save.tactics.lineupIds.forEach((id, index) => {
            if (!save.tactics.positions[id]) {
                const point = FORMATIONS[save.tactics.formation][index];
                save.tactics.positions[id] = { x: point[0], y: point[1] };
            }
        });
        save.tactics.lineupIds.forEach((id) => {
            const player = save.players.find((candidate) => candidate.id === id);
            if (player) player.status = "Starting XI";
        });
        save.players.forEach((player) => {
            if (!save.tactics.lineupIds.includes(player.id) && player.status === "Starting XI") player.status = "Bench";
        });
        if (save.activeMatch && !save.activeMatch.tactics) {
            save.activeMatch.tactics = { ...save.tactics, setPieces: { ...save.tactics.setPieces } };
        }
        if (save.activeMatch) {
            const match = save.activeMatch;
            match.lineup = Array.isArray(match.lineup) ? match.lineup.filter((id) => validPlayerIds.has(id)) : save.tactics.lineupIds.slice();
            match.formation = FORMATIONS[match.formation] ? match.formation : save.tactics.formation;
            match.mentality = TACTIC_OPTIONS.mentality.includes(match.mentality) ? match.mentality : save.tactics.mentality;
            match.competition = match.competition === "Domestic Cup" ? "Domestic Cup" : "League";
            match.minute = Number.isFinite(match.minute) ? Math.max(0, Math.min(90, match.minute)) : 0;
            match.substitutions = Number.isInteger(match.substitutions) ? Math.max(0, Math.min(5, match.substitutions)) : 0;
            match.positions = match.positions && typeof match.positions === "object" ? match.positions : {};
            match.ball = match.ball && Number.isFinite(match.ball.x) && Number.isFinite(match.ball.y) ? match.ball : { x: 50, y: 50 };
            match.ballTarget = match.ballTarget && Number.isFinite(match.ballTarget.x) && Number.isFinite(match.ballTarget.y)
                ? match.ballTarget : { ...match.ball };
            match.formationPositions = match.formationPositions && typeof match.formationPositions === "object"
                ? match.formationPositions : Object.fromEntries(match.lineup.map((id) =>
                    [id, match.positions[id] || { x: 50, y: 50 }]));
            match.clockRemainder = Number.isFinite(match.clockRemainder)
                ? Math.max(0, Math.min(.999, match.clockRemainder)) : 0;
            match.simulationSpeed = [1, 2, 4].includes(match.simulationSpeed) ? match.simulationSpeed : 1;
            match.isPaused = Boolean(match.isPaused);
            match.possessionTeam = match.possessionTeam === "opponent" ? "opponent" : "user";
            match.ballCarrierTeam = match.possessionTeam;
            match.ballCarrierId = validPlayerIds.has(match.ballCarrierId) ? match.ballCarrierId : "";
            match.ballCarrierOpponentIndex = Number.isInteger(match.ballCarrierOpponentIndex)
                ? Math.max(0, Math.min(10, match.ballCarrierOpponentIndex)) : 6;
            match.passRemainder = Number.isFinite(match.passRemainder) ? Math.max(0, match.passRemainder) : 0;
            match.playedIds = Array.isArray(match.playedIds) ? match.playedIds.filter((id) => validPlayerIds.has(id)) : match.lineup.slice();
            match.events = Array.isArray(match.events) ? match.events : [];
            match.lastEventCount = Number.isInteger(match.lastEventCount) ? match.lastEventCount : match.events.length;
            match.stats = {
                userShots: 0, opponentShots: 0, userOnTarget: 0, opponentOnTarget: 0,
                userPossession: 0, opponentPossession: 0, userPasses: 0, userTackles: 0,
                userInterceptions: 0, userCorners: 0, opponentCorners: 0, userFouls: 0,
                opponentFouls: 0, userPenalties: 0, opponentPenalties: 0, userOffsides: 0, opponentOffsides: 0,
                ...match.stats
            };
            match.tactics = { ...save.tactics, ...match.tactics, setPieces: { ...save.tactics.setPieces, ...match.tactics?.setPieces } };
        }
        save.version = 10;
        const leagueTeamNames = new Set(realTeams.map((team) => team.name));
        save.results = Array.isArray(save.results) ? save.results.filter((result) => leagueTeamNames.has(result.opponent)) : [];
        return save;
    }

    function slotKey(slot) {
        return `${SAVE_PREFIX}${slot}`;
    }

    function loadSettings() {
        const stored = safeRead(SETTINGS_KEY, {});
        settings = { ...settings, ...stored };
        applySettings();
        $("#density-setting").value = settings.density;
        $("#motion-setting").checked = settings.reduceMotion;
        $("#accent-setting").value = settings.accent;
    }

    function applySettings() {
        document.body.classList.toggle("compact-ui", settings.density === "compact");
        document.body.classList.toggle("reduce-motion", settings.reduceMotion);
        document.body.dataset.accent = settings.accent === "sky" || settings.accent === "amber" ? settings.accent : "lime";
    }

    function persistSettings() {
        settings = {
            density: $("#density-setting").value,
            reduceMotion: $("#motion-setting").checked,
            accent: $("#accent-setting").value
        };
        applySettings();
        try {
            localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
            $("#settings-message").textContent = "Preferences saved in this browser.";
        } catch (error) {
            $("#settings-message").textContent = "Could not save preferences. Check this browser's storage settings.";
            console.error("Touchline could not save preferences.", error);
        }
    }

    function readSlot(slot) {
        const save = safeRead(slotKey(slot), null);
        return isValidCareer(save) ? migrateCareer(save, slot) : null;
    }

    function isValidCareer(save) {
        return Boolean(save && [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].includes(save.version) && save.manager && CLUBS[save.clubKey]
            && Number.isInteger(save.week) && save.week >= 0
            && Array.isArray(save.results) && Array.isArray(save.table));
    }

    function refreshSaveCount() {
        const count = Array.from({ length: SLOT_COUNT }, (_, index) => readSlot(index + 1)).filter(Boolean).length;
        $("#save-count").textContent = `${count} ${count === 1 ? "save" : "saves"}`;
    }

    function showMenuScreen(name) {
        $("#main-menu").hidden = name !== "menu";
        $("#career-setup").hidden = name !== "setup";
        $("#game-shell").hidden = name !== "game";
        refreshSaveCount();
        if (name === "setup") {
            const available = Array.from({ length: SLOT_COUNT }, (_, index) => index + 1).find((slot) => !readSlot(slot));
            if (available) $("#career-slot").value = String(available);
            $("#manager-name").focus();
        }
    }

    function createCareer(managerName, clubKey, slot) {
        const club = getClub(clubKey);
        const players = buildPlayerDatabase(clubKey);
        const table = getLeagueTable(clubKey);
        const start = new Date(2026, 7, 1, 12);
        career = {
            version: 9,
            manager: managerName.trim(),
            clubKey,
            slot,
            season: 2026,
            week: 0,
            startedAt: start.toISOString(),
            confidence: club.confidence,
            transferBudget: club.budget,
            wageBudget: club.wage,
            results: [],
            fixtureResults: [],
            table,
            fixtureResults: [],
            cup: createDomesticCup(table, clubKey, 2026),
            players,
            history: [],
            tactics: createTacticsState(players),
            transferHistory: [],
            saleNegotiation: null,
            scouting: { shortlist: [], assignments: [], reports: [] },
            training: createTrainingState(),
            clubManagement: createClubManagementState(club),
            activeMatch: null,
            finance: createFinanceState(club, players),
            news: [...INITIAL_NEWS],
            inbox: 3
        };
        activeSlot = slot;
        saveCareer(false);
        renderDashboard();
        showMenuScreen("game");
        notify(`${club.name} have appointed ${career.manager}. Career started.`);
    }

    function saveCareer(showToast = true) {
        if (!career || !activeSlot) return false;
        career.updatedAt = new Date().toISOString();
        career.slot = activeSlot;
        try {
            localStorage.setItem(slotKey(activeSlot), JSON.stringify(career));
            const savedAt = new Date(career.updatedAt);
            $("#last-saved").textContent = `Saved ${savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
            refreshSaveCount();
            if (showToast) notify(`Career saved to slot ${activeSlot}.`);
            return true;
        } catch (error) {
            console.error("Touchline could not save the career.", error);
            $("#dashboard-notice").hidden = false;
            $("#dashboard-notice").textContent = "Autosave failed. Browser storage may be full or disabled; export/backup is not available in Phase 1.";
            if (showToast) notify("Save failed. Check this browser's storage settings.");
            return false;
        }
    }

    function openCareer(slot) {
        const save = readSlot(slot);
        if (!save) {
            $("#load-message").textContent = `Career slot ${slot} is empty or could not be read.`;
            return;
        }
        career = save;
        activeSlot = slot;
        saveCareer(false);
        $("#load-dialog").close();
        renderDashboard();
        showMenuScreen("game");
        notify(`Loaded ${career.manager}'s ${getClub(career.clubKey).name} career.`);
    }

    function openLoadDialog() {
        const list = $("#save-list");
        list.replaceChildren();
        let found = false;
        for (let slot = 1; slot <= SLOT_COUNT; slot += 1) {
            const save = readSlot(slot);
            const item = document.createElement("article");
            item.className = `save-slot${save ? "" : " empty"}`;
            const details = document.createElement("div");
            if (save) {
                found = true;
                const title = document.createElement("strong");
                title.textContent = `${getClub(save.clubKey).name} · ${save.manager}`;
                const meta = document.createElement("span");
                meta.textContent = `Slot ${slot} · Season ${save.season}/${String(save.season + 1).slice(-2)} · Week ${save.week + 1}`;
                details.append(title, meta);
                const load = document.createElement("button");
                load.type = "button";
                load.textContent = "Load";
                load.addEventListener("click", () => openCareer(slot));
                item.append(details, load);
            } else {
                details.textContent = `Career slot ${slot} · Empty`;
                item.append(details);
            }
            list.append(item);
        }
        $("#load-message").textContent = found ? "Choose a saved career to continue." : "No career saves yet. Start a new career to create your first save.";
        $("#load-dialog").showModal();
    }

    function buildClubOptions() {
        const container = $("#club-options");
        Object.entries(CLUBS).forEach(([key, club], index) => {
            const wrapper = document.createElement("div");
            wrapper.className = "club-option";
            const input = document.createElement("input");
            input.type = "radio";
            input.name = "club";
            input.id = `club-${key}`;
            input.value = key;
            input.checked = index === 0;
            const label = document.createElement("label");
            label.htmlFor = input.id;
            const crest = document.createElement("span");
            crest.className = "mini-crest";
            crest.textContent = club.short;
            const text = document.createElement("span");
            const name = document.createElement("strong");
            name.textContent = club.name;
            const details = document.createElement("small");
            details.textContent = `${club.expectation} · ${club.strength} OVR · £${club.budget}m budget estimate`;
            text.append(name, details);
            label.append(crest, text);
            wrapper.append(input, label);
            container.append(wrapper);
        });
    }

    function formatDate(date) {
        return date.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    }

    function currentDate() {
        const start = new Date(career.startedAt);
        start.setFullYear(career.season);
        start.setDate(start.getDate() + career.week * 7);
        return start;
    }

    function sortedTable() {
        const currentName = getClub(career.clubKey).name;
        return [...career.table].sort((a, b) =>
            b.points - a.points
            || (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst)
            || b.goalsFor - a.goalsFor
            || a.name.localeCompare(b.name)
        ).map((team, index) => ({ ...team, position: index + 1, isUser: team.name === currentName }));
    }

    function findTeam(name) {
        return career.table.find((team) => team.name === name);
    }

    function getScheduledRound(week) {
        const teams = career.table;
        const rotating = teams.slice(1);
        const round = week % rotating.length;
        const reverseLeg = Math.floor(week / rotating.length) % 2 === 1;
        const rotation = [teams[0], ...rotating.map((_, index) =>
            rotating[(index - round + rotating.length) % rotating.length])];
        const fixtures = [];
        for (let index = 0; index < rotation.length / 2; index += 1) {
            let home = rotation[index];
            let away = rotation[rotation.length - 1 - index];
            if ((round + index + Number(reverseLeg)) % 2 === 1) [home, away] = [away, home];
            fixtures.push({ home, away });
        }
        return fixtures;
    }

    function renderTable() {
        const body = $("#league-table");
        const sorted = sortedTable();
        const teams = sorted.slice(0, 4);
        const userTeam = sorted.find((team) => team.isUser);
        if (userTeam && !teams.some((team) => team.isUser)) teams.push(userTeam);
        body.replaceChildren(...teams.map((team) => {
            const row = document.createElement("tr");
            if (team.isUser) row.className = "is-user-team";
            const values = [String(team.position).padStart(2, "0"), team.name, String(team.played), String(team.goalsFor - team.goalsAgainst), String(team.points)];
            values.forEach((value, index) => {
                const cell = document.createElement("td");
                cell.textContent = value;
                if (index === 0 && team.position === 1) cell.textContent = `★ ${value}`;
                row.append(cell);
            });
            return row;
        }));
    }

    function upcomingOpponent(index) {
        const club = getClub(career.clubKey);
        const fixture = getScheduledRound(index).find((match) =>
            match.home.name === club.name || match.away.name === club.name);
        if (!fixture) throw new Error(`No league fixture was generated for ${club.name} in week ${index + 1}.`);
        return {
            ...(fixture.home.name === club.name ? fixture.away : fixture.home),
            isHome: fixture.home.name === club.name
        };
    }

    function renderFixtures() {
        const container = $("#upcoming-fixtures");
        container.replaceChildren();
        for (let offset = 0; offset < 3; offset += 1) {
            const opponent = upcomingOpponent(career.week + offset);
            const date = currentDate();
            date.setDate(date.getDate() + offset * 7);
            const row = document.createElement("div");
            row.className = "fixture-row";
            const when = document.createElement("div");
            when.className = "fixture-date";
            const day = document.createElement("strong");
            day.textContent = date.toLocaleDateString(undefined, { day: "2-digit", month: "short" }).toUpperCase();
            const time = document.createElement("span");
            time.textContent = "15:00";
            when.append(day, time);
            const opponentInfo = document.createElement("div");
            opponentInfo.className = "fixture-opponent";
            const badge = document.createElement("span");
            badge.className = "fixture-mini-badge";
            badge.textContent = opponent.short;
            const details = document.createElement("span");
            const name = document.createElement("strong");
            name.textContent = opponent.name;
            const ground = document.createElement("small");
            ground.textContent = `${opponent.isHome ? "Home" : "Away"} · League`;
            details.append(name, ground);
            opponentInfo.append(badge, details);
            const comp = document.createElement("span");
            comp.className = "fixture-comp";
            comp.textContent = "LEAGUE";
            row.append(when, opponentInfo, comp);
            container.append(row);
        }
    }

    function renderSquad() {
        const club = getClub(career.clubKey);
        const featured = $("#featured-players");
        const players = career.players || buildPlayerDatabase(career.clubKey);
        featured.replaceChildren(...players.slice(0, 3).map((player) => {
            const card = document.createElement("div");
            card.className = "featured-player";
            const position = document.createElement("span");
            position.textContent = `${player.position} · AGE ${player.age}`;
            const name = document.createElement("strong");
            name.textContent = player.name;
            const rating = document.createElement("small");
            rating.textContent = `${player.rating} OVR`;
            card.append(position, name, rating);
            return card;
        }));
        $("#squad-count").textContent = String(players.length);
        const starters = players.filter((player) => player.status === "Starting XI");
        const average = starters.length
            ? Math.round(starters.reduce((sum, player) => sum + player.rating, 0) / starters.length)
            : club.strength;
        $("#squad-strength").innerHTML = `${average} <small>OVR · ${starters.length} XI</small>`;
        const injuredCount = players.filter((player) => player.injured).length;
        $("#player-availability").textContent = injuredCount
            ? `${injuredCount} player${injuredCount === 1 ? "" : "s"} unavailable`
            : "All players available";
    }

    function renderNews() {
        const container = $("#news-list");
        container.replaceChildren(...career.news.slice(0, 4).map((item) => {
            const row = document.createElement("div");
            row.className = "news-item";
            const symbol = document.createElement("span");
            symbol.className = "news-symbol";
            symbol.textContent = item.icon;
            const details = document.createElement("span");
            const title = document.createElement("strong");
            title.textContent = item.title;
            const detail = document.createElement("small");
            detail.textContent = item.detail;
            details.append(title, detail);
            const time = document.createElement("time");
            time.textContent = item.time;
            row.append(symbol, details, time);
            return row;
        }));
        $("#inbox-count").textContent = String(career.inbox);
    }

    function renderResults() {
        const container = $("#recent-results");
        const results = career.results.slice(-4).reverse();
        if (results.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-results";
            empty.textContent = "No results yet. Your first league fixture is waiting.";
            container.replaceChildren(empty);
            $("#form-indicator").textContent = "— — — — —";
            return;
        }
        container.replaceChildren(...results.map((result) => {
            const row = document.createElement("div");
            row.className = "result-row";
            const fixture = document.createElement("span");
            fixture.textContent = `${result.home ? "vs" : "at"} ${result.opponent}`;
            const score = document.createElement("strong");
            score.textContent = `${result.goalsFor} – ${result.goalsAgainst}`;
            score.className = result.outcome === "W" ? "result-win" : result.outcome === "D" ? "result-draw" : "result-loss";
            const date = document.createElement("span");
            date.textContent = result.date;
            row.append(fixture, score, date);
            return row;
        }));
        $("#form-indicator").textContent = career.results.slice(-5).map((result) => result.outcome).join("  ") || "—";
    }

    function renderDashboard() {
        if (!career) return;
        const club = getClub(career.clubKey);
        const initialsValue = initials(career.manager);
        $("#sidebar-badge").textContent = club.short;
        $("#sidebar-club-name").textContent = club.name;
        $("#sidebar-season").textContent = `Season ${career.season}/${String(career.season + 1).slice(-2)}`;
        $("#current-date").textContent = formatDate(currentDate());
        $("#welcome-manager").textContent = career.manager.split(/\s+/)[0];
        $("#welcome-copy").textContent = career.week === 0
            ? "The board is ready to hear your vision. Let's make this season count."
            : `Week ${career.week + 1} of the season. Your next fixture is on the calendar.`;
        $("#club-title").textContent = club.name;
        $("#large-crest").textContent = club.short;
        $("#club-league").textContent = club.league;
        $("#club-ground").textContent = `${club.ground} · ${club.capacity} capacity`;
        $("#board-confidence").textContent = `${career.confidence}%`;
        $("#confidence-bar").style.width = `${career.confidence}%`;
        $("#club-objective").textContent = career.clubManagement.objective;
        $("#objective-subtitle").textContent = "Board expectation";
        $("#profile-avatar").textContent = initialsValue;
        $("#manager-avatar").textContent = initialsValue;
        $("#profile-name").textContent = career.manager;
        $("#career-started").textContent = new Date(career.startedAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
        $("#profile-season").textContent = `${career.season}/${String(career.season + 1).slice(-2)}`;
        $("#transfer-budget").textContent = `£${career.transferBudget.toFixed(1)}m`;
        $("#wage-budget").textContent = `£${weeklyWageBill().toFixed(2)}m / £${career.wageBudget.toFixed(1)}m / week`;
        $("#wage-bar").style.width = `${Math.min(100, weeklyWageBill() / career.wageBudget * 100)}%`;
        $("#season-projection").textContent = career.finance.balance > 0 ? "Stable" : "In deficit";
        $("#page-title").textContent = "Overview";
        $("#dashboard-page").hidden = false;
        $("#section-page").hidden = true;
        $$(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.page === "overview"));
        renderTable();
        renderFixtures();
        renderSquad();
        renderNews();
        renderResults();
        const updated = career.updatedAt ? new Date(career.updatedAt) : null;
        $("#last-saved").textContent = updated
            ? `Saved ${updated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
            : "Autosave enabled";
    }

    function showSection(page) {
        if (!career) return;
        if (page === "overview") {
            renderDashboard();
            return;
        }
        const titles = {
            squad: "Squad overview", tactics: "Tactics & team selection", matches: "Matchday & tactics",
            transfers: "Transfer market", scouting: "Scouting centre", training: "Training & development",
            competitions: "Competitions", finances: "Club finances", "club-management": "Club management"
        };
        $("#page-title").textContent = titles[page] || "Overview";
        $("#dashboard-page").hidden = true;
        $("#section-page").hidden = false;
        $$(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.page === page));
        const section = $("#section-page");
        section.replaceChildren();
        const kicker = document.createElement("span");
        kicker.className = "kicker";
        kicker.textContent = page === "squad" ? "FIRST TEAM" : page === "tactics" ? "TACTICAL CENTRE"
            : page === "matches" ? "MATCH CENTRE" : page === "transfers" ? "TRANSFER WINDOW"
                : page === "scouting" ? "RECRUITMENT NETWORK" : page === "training" ? "PLAYER DEVELOPMENT"
                    : page === "competitions" ? "LEAGUE CENTRE" : page === "club-management" ? "BOARD & FACILITIES" : "CLUB OPERATIONS";
        const heading = document.createElement("h1");
        heading.textContent = titles[page];
        const intro = document.createElement("p");
        intro.textContent = page === "squad"
            ? "Review player attributes, choose the matchday group, and manage each player's role and squad status."
            : page === "tactics"
                ? "Choose your XI, assign roles and duties, build a formation, and define the team's approach in and out of possession."
                : page === "matches"
                ? "Set your shape, move players on the pitch, make live substitutions, and play every league fixture through to the final whistle."
                : page === "transfers"
                    ? "Scout estimated market values, submit transfer or loan offers, and build your squad within the club's fee and wage limits."
                    : page === "scouting"
                        ? "Search players across the available clubs, shortlist targets, and assign scouts to build a detailed recruitment report over the next two matchweeks."
                        : page === "training"
                            ? "Set a first-team weekly programme, manage session intensity, and give individual players extra development work."
                            : page === "competitions"
                                ? "Follow the full league table, review every club's fixtures and results, and track your squad's scorers and assists."
                                : page === "club-management"
                                    ? "Set board objectives, improve facilities, and build the staff team while keeping an eye on recurring costs."
                    : "Track cash flow, wages, transfer spending, contract renewals, and completed deals. All amounts are illustrative career estimates.";
        section.append(kicker, heading, intro);
        if (page === "squad") renderSquadSection(section);
        if (page === "tactics") renderTacticsSection(section);
        if (page === "matches") renderMatchesSection(section);
        if (page === "transfers") renderTransfersSection(section);
        if (page === "scouting") renderScoutingSection(section);
        if (page === "training") renderTrainingSection(section);
        if (page === "competitions") renderCompetitionsSection(section);
        if (page === "club-management") renderClubManagementSection(section);
        if (page === "finances") renderFinancesSection(section);
    }

    function makePanel(title, content) {
        const panel = document.createElement("article");
        panel.className = "panel";
        const panelTitle = document.createElement("h2");
        panelTitle.textContent = title;
        panel.append(panelTitle, content);
        return panel;
    }

    function renderSquadSection(section) {
        const club = getClub(career.clubKey);
        const players = career.players;
        const starters = players.filter((player) => player.status === "Starting XI");
        const grid = document.createElement("div");
        grid.className = "section-grid";
        const selected = document.createElement("div");
        selected.className = "section-stat";
        const selectedLabel = document.createElement("span");
        selectedLabel.textContent = "Starting XI";
        const selectedValue = document.createElement("strong");
        selectedValue.textContent = `${starters.length} / 11 selected`;
        selected.append(selectedLabel, selectedValue);
        const average = document.createElement("div");
        average.className = "section-stat";
        const averageLabel = document.createElement("span");
        averageLabel.textContent = "Starting XI average";
        const averageValue = document.createElement("strong");
        averageValue.textContent = `${starters.length ? Math.round(starters.reduce((sum, player) => sum + player.rating, 0) / starters.length) : club.strength} OVR`;
        average.append(averageLabel, averageValue);
        const depth = document.createElement("div");
        depth.className = "section-stat";
        const depthLabel = document.createElement("span");
        depthLabel.textContent = "Squad depth";
        const depthValue = document.createElement("strong");
        depthValue.textContent = `${players.filter((player) => player.status === "Bench").length} substitutes`;
        depth.append(depthLabel, depthValue);
        grid.append(selected, average, depth);
        section.append(makePanel("Squad status", grid));

        const filters = document.createElement("div");
        filters.className = "squad-filters";
        const searchLabel = document.createElement("label");
        searchLabel.className = "squad-filter";
        searchLabel.textContent = "Search players";
        const search = document.createElement("input");
        search.type = "search";
        search.id = "squad-search";
        search.placeholder = "Name or position";
        searchLabel.append(search);
        const positionLabel = document.createElement("label");
        positionLabel.className = "squad-filter";
        positionLabel.textContent = "Position";
        const positionFilter = document.createElement("select");
        positionFilter.id = "position-filter";
        [["all", "All positions"], ["GK", "Goalkeepers"], ["DEF", "Defenders"], ["MID", "Midfielders"], ["FWD", "Forwards"]].forEach(([value, label]) => {
            positionFilter.add(new Option(label, value));
        });
        positionLabel.append(positionFilter);
        const note = document.createElement("span");
        note.className = "ratings-note";
        note.textContent = "Club identities and player names are real; ratings, attributes, contracts, and valuations are game estimates.";
        const rowCount = document.createElement("span");
        rowCount.className = "ratings-note squad-row-count";
        rowCount.id = "squad-row-count";
        filters.append(searchLabel, positionLabel, rowCount, note);
        section.append(filters);

        const list = document.createElement("div");
        list.className = "table-wrap squad-table-wrap";
        const table = document.createElement("table");
        table.className = "league-table squad-table";
        const head = document.createElement("thead");
        head.innerHTML = "<tr><th>POS</th><th>PLAYER</th><th>AGE</th><th>FOOT</th><th>OVR / POT</th><th>FIT</th><th>ROLE</th><th>SQUAD STATUS</th></tr>";
        const body = document.createElement("tbody");
        body.id = "squad-player-rows";
        table.append(head, body);
        list.append(table);
        section.append(makePanel(`${club.name} · First-team roster`, list));
        renderPlayerRows();

        const refreshRows = () => renderPlayerRows(search.value, positionFilter.value);
        search.addEventListener("input", refreshRows);
        positionFilter.addEventListener("change", refreshRows);
    }

    function renderIndividualTrainingPanel(section) {
        const training = document.createElement("article");
        training.className = "panel training-panel";
        const title = document.createElement("h2");
        title.textContent = "Individual development";
        const description = document.createElement("p");
        description.textContent = "Give one available player a focused extra session each matchweek. Development is limited by fitness, age, facilities, and potential.";
        const controls = document.createElement("div");
        controls.className = "training-controls";
        const playerLabel = document.createElement("label");
        playerLabel.className = "squad-filter";
        playerLabel.textContent = "Player";
        const playerSelect = document.createElement("select");
        playerSelect.id = "training-player-select";
        career.players.forEach((player) => playerSelect.add(new Option(`${player.name} · ${player.position}`, player.id)));
        playerLabel.append(playerSelect);
        const focusLabel = document.createElement("label");
        focusLabel.className = "squad-filter";
        focusLabel.textContent = "Training focus";
        const focusSelect = document.createElement("select");
        focusSelect.id = "training-focus-select";
        [["pace", "Pace"], ["shooting", "Shooting"], ["passing", "Passing"], ["dribbling", "Dribbling"],
            ["defending", "Defending"], ["physical", "Physical"], ["technique", "Technique"], ["mental", "Mental"]]
            .forEach(([value, label]) => focusSelect.add(new Option(label, value)));
        focusLabel.append(focusSelect);
        const train = document.createElement("button");
        train.className = "primary-button train-player-button";
        train.type = "button";
        train.textContent = "Train player";
        controls.append(playerLabel, focusLabel, train);
        const status = document.createElement("p");
        status.id = "training-status";
        status.className = "training-status";
        status.setAttribute("aria-live", "polite");
        status.textContent = "One individual session per player is available each matchweek.";
        training.append(title, description, controls, status);
        section.append(training);
    }

    function renderTrainingSection(section) {
        const training = career.training;
        const management = career.clubManagement;
        const focusStats = {
            "Attacking": "Shooting", "Defending": "Defending", "Technical": "Technique",
            "Fitness": "Physical", "Match Preparation": "Mental"
        };
        const stats = document.createElement("div");
        stats.className = "section-grid training-stats";
        const planned = training.focus === "Balanced" ? "Balanced development" : training.focus;
        const sessionStatus = training.lastSessionWeek === career.week ? "Completed this matchweek" : "Ready this matchweek";
        [
            ["Weekly programme", planned],
            ["Session intensity", training.intensity],
            ["Team sessions", String(training.sessions)],
            ["Next session", sessionStatus]
        ].forEach(([label, value]) => {
            const item = document.createElement("div");
            item.className = "section-stat";
            const name = document.createElement("span");
            name.textContent = label;
            const amount = document.createElement("strong");
            amount.textContent = value;
            item.append(name, amount);
            stats.append(item);
        });
        section.append(stats);

        const programme = document.createElement("article");
        programme.className = "panel training-panel";
        const title = document.createElement("h2");
        title.textContent = "First-team weekly programme";
        const description = document.createElement("p");
        const focusAttribute = focusStats[training.focus];
        description.textContent = focusAttribute
            ? `${training.focus} work develops ${focusAttribute.toLowerCase()} over repeated sessions. Training-centre and coaching levels improve the development rate.`
            : training.focus === "Recovery"
                ? "Recovery work restores fitness. Fitness staff and training facilities improve the recovery benefit."
                : training.focus === "Match Preparation"
                    ? "Match preparation sharpens the squad mentally and gives a small performance boost in the next fixture."
                    : "A balanced week rotates technical, physical, and passing development while protecting the squad's fitness.";
        const controls = document.createElement("div");
        controls.className = "training-controls weekly-training-controls";
        controls.append(makeSelectControl("Team focus", "team-training-focus", TRAINING_FOCUSES, training.focus));
        controls.append(makeSelectControl("Intensity", "team-training-intensity", TRAINING_INTENSITIES, training.intensity));
        const run = document.createElement("button");
        run.className = "primary-button";
        run.type = "button";
        run.dataset.action = "team-training";
        run.textContent = training.lastSessionWeek === career.week ? "Weekly session complete" : "Run team session";
        run.disabled = training.lastSessionWeek === career.week || Boolean(career.activeMatch);
        const note = document.createElement("p");
        note.className = "training-status";
        note.textContent = career.activeMatch
            ? "Team sessions are unavailable during a live match."
            : training.lastSessionWeek === career.week
                ? "You have already run this week's team session. Individual sessions remain available."
                : `Intensity: ${training.intensity.toLowerCase()}. Fitness coaches: ${management.staff.fitnessCoach}.`;
        controls.append(run);
        programme.append(title, description, controls, note);
        section.append(programme);

        const calendar = document.createElement("div");
        calendar.className = "timeline-list";
        [
            ["Matchweek start", "Set the programme and intensity for the week."],
            ["Team session", "Develop the squad or prioritise recovery once per matchweek."],
            ["Individual work", "One extra focused session per player per matchweek."],
            ["Matchday", career.activeMatch ? "A fixture is currently in progress." : `Next fixture: ${upcomingOpponent(career.week).name}.`]
        ].forEach(([when, detail]) => {
            const row = document.createElement("div");
            row.className = "timeline-entry";
            const label = document.createElement("span");
            label.textContent = when;
            const value = document.createElement("strong");
            value.textContent = detail;
            row.append(label, value);
            calendar.append(row);
        });
        section.append(makePanel("Weekly training cycle", calendar));
        renderIndividualTrainingPanel(section);
    }

    function renderCompetitionsSection(section) {
        const club = getClub(career.clubKey);
        const standings = sortedTable();
        const userTeam = standings.find((team) => team.isUser);
        const priorRound = Math.max(0, career.week - 1);
        const priorRoundPlayed = career.fixtureResults.some((result) =>
            result.season === career.season && result.week === priorRound);
        const currentRound = Math.min(career.week > 0 && priorRoundPlayed ? priorRound : career.week, career.table.length - 2);
        const roundResults = career.fixtureResults.filter((result) =>
            result.season === career.season && result.week === currentRound);
        const fixtures = getScheduledRound(currentRound);
        const summary = document.createElement("div");
        summary.className = "section-grid competition-stats";
        [
            ["Competition", club.league],
            ["Matchweek", `${Math.min(career.week + 1, career.table.length - 1)} / ${career.table.length - 1}`],
            ["League position", userTeam ? `${userTeam.position}${ordinalSuffix(userTeam.position)}` : "—"],
            ["Points", String(userTeam?.points || 0)]
        ].forEach(([label, value]) => {
            const item = document.createElement("div");
            item.className = "section-stat";
            const name = document.createElement("span");
            name.textContent = label;
            const amount = document.createElement("strong");
            amount.textContent = value;
            item.append(name, amount);
            summary.append(item);
        });
        section.append(summary);

        const standingsWrap = document.createElement("div");
        standingsWrap.className = "table-wrap competition-table-wrap";
        const standingsTable = document.createElement("table");
        standingsTable.className = "league-table full-league-table";
        standingsTable.innerHTML = "<thead><tr><th>POS</th><th>CLUB</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>PTS</th></tr></thead>";
        const body = document.createElement("tbody");
        standings.forEach((team) => {
            const row = document.createElement("tr");
            if (team.isUser) row.className = "is-user-team";
            [
                String(team.position), team.name, String(team.played), String(team.wins), String(team.draws),
                String(team.losses), String(team.goalsFor), String(team.goalsAgainst),
                String(team.goalsFor - team.goalsAgainst), String(team.points)
            ].forEach((value) => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.append(cell);
            });
            body.append(row);
        });
        standingsTable.append(body);
        standingsWrap.append(standingsTable);
        section.append(makePanel(`${club.league} · Complete table`, standingsWrap));

        const fixtureList = document.createElement("div");
        fixtureList.className = "timeline-list";
        fixtures.forEach((fixture, index) => {
            const row = document.createElement("div");
            row.className = `timeline-entry${fixture.home.name === club.name || fixture.away.name === club.name ? " is-user-fixture" : ""}`;
            const label = document.createElement("span");
            label.textContent = `Fixture ${String(index + 1).padStart(2, "0")}`;
            const score = roundResults.find((result) => result.home === fixture.home.name && result.away === fixture.away.name);
            const details = document.createElement("strong");
            details.textContent = `${fixture.home.name} ${score ? `${score.homeGoals}–${score.awayGoals}` : "vs"} ${fixture.away.name}`;
            row.append(label, details);
            fixtureList.append(row);
        });
        section.append(makePanel(`Matchweek ${currentRound + 1} ${roundResults.length ? "results" : "fixtures"}`, fixtureList));

        const cupPanel = document.createElement("article");
        cupPanel.className = "panel cup-panel";
        const cup = career.cup;
        const cupHeading = document.createElement("div");
        cupHeading.className = "panel-heading";
        const cupTitle = document.createElement("div");
        cupTitle.innerHTML = `<span class="kicker">DOMESTIC KNOCKOUT</span><h2>${club.league} Cup · ${cup.stage}</h2>`;
        cupHeading.append(cupTitle);
        const cupStatus = document.createElement("p");
        cupStatus.className = "market-count";
        const userTie = pendingUserCupFixture();
        if (cup.status === "complete") {
            cupStatus.textContent = `Season ${cup.season} winners: ${cup.champion}.`;
        } else if (userTie) {
            const opponent = userTie.home.isUser ? userTie.away : userTie.home;
            cupStatus.textContent = `${userTie.home.name} vs ${userTie.away.name} · ${userTie.home.isUser ? "Home" : "Away"} tie. Winner advances; drawn matches are decided on penalties.`;
            const playCup = document.createElement("button");
            playCup.className = "primary-button";
            playCup.type = "button";
            playCup.dataset.action = "start-cup-match";
            playCup.textContent = `Play cup tie vs ${opponent.name} →`;
            playCup.disabled = Boolean(career.activeMatch);
            cupPanel.append(cupHeading, cupStatus, playCup);
        } else {
            cupStatus.textContent = "The cup is progressing through the other ties.";
        }
        if (cup.status === "complete" || !userTie) cupPanel.append(cupHeading, cupStatus);
        const latestCupRound = cup.results[cup.results.length - 1];
        if (latestCupRound) {
            const latest = document.createElement("p");
            latest.className = "ratings-note";
            latest.textContent = `${latestCupRound.stage} completed · ${latestCupRound.fixtures.length} ties recorded.`;
            cupPanel.append(latest);
        }
        section.append(cupPanel);

        const leaders = career.players.filter((player) => player.goals || player.assists)
            .sort((a, b) => b.goals - a.goals || b.assists - a.assists || b.rating - a.rating)
            .slice(0, 10);
        const scorerList = document.createElement("div");
        scorerList.className = "timeline-list";
        if (leaders.length) {
            leaders.forEach((player, index) => {
                const row = document.createElement("div");
                row.className = "timeline-entry";
                const name = document.createElement("span");
                name.textContent = `${index + 1}. ${player.name} · ${player.position}`;
                const score = document.createElement("strong");
                score.textContent = `${player.goals} goals · ${player.assists} assists`;
                row.append(name, score);
                scorerList.append(row);
            });
        } else {
            const empty = document.createElement("p");
            empty.className = "empty-results";
            empty.textContent = "Your club's scorer and assist charts will build as league matches are played.";
            scorerList.append(empty);
        }
        section.append(makePanel("Club scoring leaders", scorerList));
        if (career.history.length) {
            const seasons = document.createElement("div");
            seasons.className = "timeline-list";
            career.history.slice().reverse().forEach((season) => {
                const row = document.createElement("div");
                row.className = "timeline-entry";
                const label = document.createElement("span");
                label.textContent = `Season ${season.season}/${String(season.season + 1).slice(-2)}`;
                const details = document.createElement("strong");
                details.textContent = `Champion: ${season.champion} · Your club: ${season.userPosition}${ordinalSuffix(season.userPosition)} (${season.points} pts) · Top scorer: ${season.topScorer || "Not recorded"}`;
                row.append(label, details);
                seasons.append(row);
            });
            section.append(makePanel("Season archive", seasons));
        }
    }

    function ordinalSuffix(value) {
        const lastTwo = value % 100;
        if (lastTwo >= 11 && lastTwo <= 13) return "th";
        return ({ 1: "st", 2: "nd", 3: "rd" })[value % 10] || "th";
    }

    function renderClubManagementSection(section) {
        const management = career.clubManagement;
        const cash = career.finance.balance;
        const summary = document.createElement("div");
        summary.className = "section-grid management-stats";
        [
            ["Cash available", `£${cash.toFixed(1)}m`],
            ["Weekly wage bill", `£${weeklyWageBill().toFixed(2)}m`],
            ["Board objective", management.objective],
            ["Youth development", `${management.developmentPoints} points`]
        ].forEach(([label, value]) => {
            const item = document.createElement("div");
            item.className = "section-stat";
            const name = document.createElement("span");
            name.textContent = label;
            const amount = document.createElement("strong");
            amount.textContent = value;
            item.append(name, amount);
            summary.append(item);
        });
        section.append(summary);

        const board = document.createElement("article");
        board.className = "panel";
        const boardTitle = document.createElement("h2");
        boardTitle.textContent = "Board expectations";
        const objectiveControl = makeSelectControl("Season objective", "club-objective-select", CLUB_OBJECTIVES, management.objective);
        objectiveControl.classList.add("management-objective");
        const note = document.createElement("p");
        note.className = "market-count";
        note.textContent = "Your choice is reviewed at the end of the league season and affects board confidence.";
        board.append(boardTitle, objectiveControl, note);
        section.append(board);

        const facilities = document.createElement("div");
        facilities.className = "management-card-grid";
        Object.entries(FACILITY_INFO).forEach(([key, info]) => {
            const level = management.facilities[key];
            const cost = Math.round(info.baseCost * level * 10) / 10;
            const card = document.createElement("article");
            card.className = "panel management-card";
            const title = document.createElement("h2");
            title.textContent = info.label;
            const levelLabel = document.createElement("span");
            levelLabel.className = "management-level";
            levelLabel.textContent = `LEVEL ${level} / 5`;
            const description = document.createElement("p");
            description.textContent = info.description;
            const upgrade = document.createElement("button");
            upgrade.className = "secondary-button management-action";
            upgrade.type = "button";
            upgrade.dataset.action = "upgrade-facility";
            upgrade.dataset.facility = key;
            upgrade.textContent = level >= 5 ? "Maximum level" : `Upgrade · £${cost.toFixed(1)}m`;
            upgrade.disabled = level >= 5 || cash < cost || Boolean(career.activeMatch);
            card.append(title, levelLabel, description, upgrade);
            facilities.append(card);
        });
        section.append(makePanel("Club facilities", facilities));

        const staffList = document.createElement("div");
        staffList.className = "management-card-grid";
        Object.entries(STAFF_ROLES).forEach(([key, role]) => {
            const level = management.staff[key];
            const hireCost = Math.round(role.hireCost * (level + 1) * 100) / 100;
            const card = document.createElement("article");
            card.className = "panel management-card";
            const title = document.createElement("h2");
            title.textContent = role.label;
            const levelLabel = document.createElement("span");
            levelLabel.className = "management-level";
            levelLabel.textContent = level ? `LEVEL ${level} / 3 · £${Math.round(role.weeklyWage * level / 1000)}k / week`
                : "Vacant role";
            const description = document.createElement("p");
            description.textContent = role.description;
            const hire = document.createElement("button");
            hire.className = "secondary-button management-action";
            hire.type = "button";
            hire.dataset.action = "hire-staff";
            hire.dataset.staffRole = key;
            hire.textContent = level >= 3 ? "Maximum level" : level ? `Improve staff · £${hireCost.toFixed(2)}m` : `Hire · £${hireCost.toFixed(2)}m`;
            hire.disabled = level >= 3 || cash < hireCost || Boolean(career.activeMatch)
                || weeklyWageBill() + role.weeklyWage / 1000000 > career.wageBudget;
            card.append(title, levelLabel, description, hire);
            staffList.append(card);
        });
        section.append(makePanel("Club staff", staffList));
        section.append(makePhaseCard("Operating responsibly", "Facility projects and staff appointments use club cash. Staff wages recur each matchweek and count toward the wage budget. All upgrade costs and financial impacts are illustrative game estimates."));
    }

    const PLAYER_ROLES = {
        GK: ["Goalkeeper", "Sweeper keeper"], DEF: ["Central defender", "Ball-playing defender", "Full-back", "Inverted fullback", "Wing-back"],
        CB: ["Central defender", "Ball-playing defender"],
        RB: ["Full-back", "Inverted fullback", "Wing-back"], LB: ["Full-back", "Inverted fullback", "Wing-back"],
        DM: ["Holding midfielder", "Deep-lying playmaker", "Ball-winning midfielder"], CM: ["Box-to-box midfielder", "Deep-lying playmaker", "Ball-winning midfielder", "Advanced playmaker"],
        AM: ["Advanced playmaker", "Shadow striker", "Attacking midfielder"], RW: ["Winger", "Inside forward"], LW: ["Winger", "Inside forward"],
        ST: ["Poacher", "Target man", "Complete forward"]
    };

    const TACTIC_OPTIONS = {
        mentality: ["Very Defensive", "Defensive", "Cautious", "Balanced", "Positive", "Attacking", "Very Attacking"],
        attackingWidth: ["Very Narrow", "Narrow", "Balanced", "Wide", "Very Wide"],
        tempo: ["Much Lower", "Lower", "Standard", "Higher", "Much Higher"],
        passingDirectness: ["Much Shorter", "Shorter", "Mixed", "More Direct", "Much More Direct"],
        buildUp: ["Play Out of Defence", "Balanced Build-up", "Long Goalkeeper Distribution"],
        finalThird: ["Work Ball Into Box", "Pass Into Space", "Run At Defence", "Early Crosses", "Low Crosses"],
        transition: ["Counter", "Regroup"],
        pressing: ["Much Lower", "Lower", "Standard", "Higher", "Much Higher"],
        pressingTrap: ["Balanced", "Force Outside", "Force Inside"],
        defensiveLine: ["Much Lower", "Lower", "Standard", "Higher", "Much Higher"],
        defensiveWidth: ["Narrow", "Standard", "Wide"],
        tackling: ["Stay On Feet", "Normal", "Get Stuck In"],
        marking: ["Zonal", "Man Marking"],
        focusPlay: ["Balanced", "Left", "Right", "Centre"],
        goalkeeperDistribution: ["Mixed", "Short to Centre-Backs", "Short to Full-Backs", "To Playmaker", "Long to Target Man"],
        timeWasting: ["Never", "Sometimes", "Often"]
    };
    const INDIVIDUAL_INSTRUCTIONS = [
        "Balanced", "Hold Position", "Get Further Forward", "Stay Wider", "Cut Inside",
        "Roam From Position", "Get In Behind", "Take More Risks", "Take Fewer Risks",
        "Close Down More", "Mark Tighter", "Tackle Harder"
    ];
    const ROLE_ATTRIBUTES = {
        "Poacher": "shooting", "Target man": "physical", "Complete forward": "technique",
        "Winger": "pace", "Inside forward": "dribbling", "Advanced playmaker": "passing",
        "Deep-lying playmaker": "passing", "Ball-winning midfielder": "defending",
        "Box-to-box midfielder": "physical", "Central defender": "defending",
        "Ball-playing defender": "passing", "Inverted fullback": "passing",
        "Sweeper keeper": "mental", "Wing-back": "pace"
    };

    function tacticalRoleOptions(player) {
        const options = PLAYER_ROLES[player.position] || ["Balanced"];
        return options.includes(player.role) ? options : [options[0], ...options];
    }

    function selectedTacticalPlayers() {
        const ids = career.tactics.lineupIds;
        const selected = ids.map((id) => career.players.find((player) => player.id === id)).filter((player) => player && !player.injured);
        const filled = [...selected];
        career.players.filter((player) => !player.injured && !ids.includes(player.id))
            .sort((a, b) => b.rating - a.rating)
            .some((player) => {
                if (filled.length >= 11) return true;
                filled.push(player);
                return false;
            });
        return filled.slice(0, 11);
    }

    function makeTacticSelect(labelText, setting, options, selectedValue, id = "") {
        const label = document.createElement("label");
        label.className = "squad-filter tactic-control";
        label.textContent = labelText;
        const select = document.createElement("select");
        if (id) select.id = id;
        select.dataset.tacticSetting = setting;
        options.forEach((value) => select.add(new Option(value, value)));
        select.value = selectedValue;
        if (career.activeMatch && setting === "lineup") select.disabled = true;
        label.append(select);
        return label;
    }

    function renderTacticsSection(section) {
        const tactics = career.tactics;
        const selected = selectedTacticalPlayers();
        const unavailable = career.players.filter((player) => player.injured);
        const header = document.createElement("div");
        header.className = "tactics-toolbar";
        const formation = makeTacticSelect("Formation", "formation", Object.keys(FORMATIONS), tactics.formation);
        const mentality = makeTacticSelect("Team mentality", "mentality", TACTIC_OPTIONS.mentality, tactics.mentality);
        const currentShape = document.createElement("p");
        currentShape.className = "tactics-context";
        currentShape.textContent = career.activeMatch
            ? `Live match · ${career.activeMatch.minute}' · lineup changes are locked until full-time.`
            : unavailable.length
                ? `${unavailable.length} player${unavailable.length === 1 ? "" : "s"} unavailable through injury.`
                : "Match plan saved automatically and used for your next fixture.";
        header.append(formation, mentality, currentShape);
        section.append(header);

        const layout = document.createElement("div");
        layout.className = "tactics-layout";
        const pitchPanel = document.createElement("article");
        pitchPanel.className = "panel tactics-pitch-panel";
        const pitchTitle = document.createElement("div");
        pitchTitle.className = "panel-heading";
        pitchTitle.innerHTML = `<div><span class="kicker">MATCHDAY FORMATION</span><h2>${tactics.formation} · Drag to adjust</h2></div><span class="tactics-player-count">${selected.length} / 11 · ATTACK →</span>`;
        const pitch = document.createElement("div");
        pitch.className = "match-pitch tactics-pitch";
        pitch.setAttribute("aria-label", "Tactical board. Drag the selected players to adjust their starting positions.");
        pitch.innerHTML = `<svg viewBox="0 0 1000 600" aria-hidden="true"><rect x="14" y="14" width="972" height="572" rx="8"/><line x1="500" y1="14" x2="500" y2="586"/><circle cx="500" cy="300" r="85"/><circle class="pitch-spot" cx="500" cy="300" r="5"/><rect x="14" y="170" width="150" height="260"/><rect x="14" y="230" width="55" height="140"/><rect x="836" y="170" width="150" height="260"/><rect x="931" y="230" width="55" height="140"/><path d="M164 235 Q255 300 164 365 M836 235 Q745 300 836 365"/></svg>`;
        const positions = tactics.positions || {};
        selected.forEach((player, index) => {
            const point = positions[player.id] || FORMATIONS[tactics.formation][index];
            const marker = document.createElement("button");
            marker.className = "pitch-player home-side";
            marker.type = "button";
            marker.dataset.playerId = player.id;
            marker.setAttribute("aria-label", `${player.name}, ${player.position}. Click for individual instructions or drag to adjust position.`);
            marker.setAttribute("aria-pressed", "false");
            marker.style.left = `${point[0] ?? point.x}%`;
            marker.style.top = `${point[1] ?? point.y}%`;
            marker.title = `${player.name} · ${player.position} · ${player.role || "Balanced"} (${player.duty || "Support"})`;
            marker.textContent = initials(player.name).slice(0, 2);
            pitch.append(marker);
        });
        const individualPanel = document.createElement("div");
        individualPanel.className = "tactics-player-instructions";
        individualPanel.hidden = true;
        pitchPanel.append(pitchTitle, pitch, individualPanel);
        layout.append(pitchPanel);

        const lineupPanel = document.createElement("article");
        lineupPanel.className = "panel tactics-lineup-panel";
        const lineupTitle = document.createElement("div");
        lineupTitle.className = "panel-heading";
        lineupTitle.innerHTML = `<div><span class="kicker">MATCHDAY SQUAD</span><h2>Squad & roles</h2></div>`;
        lineupPanel.append(lineupTitle);
        const tableWrap = document.createElement("div");
        tableWrap.className = "table-wrap tactics-table-wrap";
        const table = document.createElement("table");
        table.className = "squad-table tactics-table";
        table.innerHTML = "<thead><tr><th>POSITION</th><th>STARTING PLAYER</th><th>ROLE</th><th>DUTY</th></tr></thead>";
        const body = document.createElement("tbody");
        selected.forEach((player, index) => {
            const row = document.createElement("tr");
            const number = document.createElement("td");
            number.textContent = `${String(index + 1).padStart(2, "0")} · ${FORMATION_SLOTS[tactics.formation][index]}`;
            const playerCell = document.createElement("td");
            const playerSelect = document.createElement("select");
            playerSelect.className = "tactic-lineup-select";
            playerSelect.dataset.lineupSlot = String(index);
            playerSelect.setAttribute("aria-label", `Starting player ${index + 1}`);
            career.players.filter((candidate) => !candidate.injured && (
                candidate.id === player.id || !tactics.lineupIds.includes(candidate.id)
            )).sort((a, b) => a.name.localeCompare(b.name)).forEach((candidate) =>
                playerSelect.add(new Option(`${candidate.name} · ${candidate.position} · ${candidate.rating}`, candidate.id))
            );
            playerSelect.value = player.id;
            playerSelect.disabled = Boolean(career.activeMatch);
            playerCell.append(playerSelect);
            const roleCell = document.createElement("td");
            const role = document.createElement("select");
            role.className = "tactic-role-select";
            role.dataset.playerId = player.id;
            role.setAttribute("aria-label", `${player.name} role`);
            tacticalRoleOptions(player).forEach((option) => role.add(new Option(option, option)));
            role.value = tacticalRoleOptions(player).includes(player.role) ? player.role : tacticalRoleOptions(player)[0];
            roleCell.append(role);
            const dutyCell = document.createElement("td");
            const duty = document.createElement("select");
            duty.className = "tactic-duty-select";
            duty.dataset.playerId = player.id;
            duty.setAttribute("aria-label", `${player.name} duty`);
            ["Defend", "Support", "Attack"].forEach((option) => duty.add(new Option(option, option)));
            duty.value = ["Defend", "Support", "Attack"].includes(player.duty) ? player.duty : "Support";
            dutyCell.append(duty);
            row.append(number, playerCell, roleCell, dutyCell);
            body.append(row);
        });
        table.append(body);
        tableWrap.append(table);
        lineupPanel.append(tableWrap);
        const restNote = document.createElement("p");
        restNote.className = "ratings-note";
        restNote.textContent = "Choose 11 available players. Position suitability, player ratings, fitness, attributes, and role fit influence match strength.";
        lineupPanel.append(restNote);
        layout.append(lineupPanel);
        section.append(layout);
        normalizePitchPlayers(pitch, career.tactics.positions);

        const instructionsPanel = document.createElement("article");
        instructionsPanel.className = "panel";
        const instructionsTitle = document.createElement("div");
        instructionsTitle.className = "panel-heading";
        instructionsTitle.innerHTML = `<div><span class="kicker">TEAM INSTRUCTIONS</span><h2>With and without the ball</h2></div>`;
        const instructionGrid = document.createElement("div");
        instructionGrid.className = "tactic-instruction-grid";
        const settings = [
            ["Attacking width", "attackingWidth"], ["Passing directness", "passingDirectness"],
            ["Tempo", "tempo"], ["Build-up", "buildUp"], ["Final third", "finalThird"],
            ["Goalkeeper distribution", "goalkeeperDistribution"], ["Focus play", "focusPlay"],
            ["Transition", "transition"], ["Pressing intensity", "pressing"], ["Pressing trap", "pressingTrap"],
            ["Defensive line", "defensiveLine"], ["Defensive width", "defensiveWidth"],
            ["Tackling", "tackling"], ["Marking", "marking"], ["Time wasting", "timeWasting"]
        ];
        settings.forEach(([label, key]) => instructionGrid.append(makeTacticSelect(label, key, TACTIC_OPTIONS[key], tactics[key])));
        instructionsPanel.append(instructionsTitle, instructionGrid);
        const toggles = document.createElement("div");
        toggles.className = "tactic-toggles";
        [
            ["Counter-press after losing possession", "counterPress"],
            ["Use the offside trap", "offsideTrap"],
            ["Overlap on the left", "overlapLeft"],
            ["Overlap on the right", "overlapRight"],
            ["Underlap in the final third", "underlap"]
        ].forEach(([labelText, setting]) => {
            const label = document.createElement("label");
            label.className = "tactic-toggle";
            const input = document.createElement("input");
            input.type = "checkbox";
            input.dataset.tacticSetting = setting;
            input.checked = Boolean(tactics[setting]);
            label.append(input, document.createTextNode(labelText));
            toggles.append(label);
        });
        instructionsPanel.append(toggles);
        section.append(instructionsPanel);

        const setPiecePanel = document.createElement("article");
        setPiecePanel.className = "panel";
        const setPieceTitle = document.createElement("div");
        setPieceTitle.className = "panel-heading";
        setPieceTitle.innerHTML = `<div><span class="kicker">DEAD-BALL SPECIALISTS</span><h2>Captain & set pieces</h2></div>`;
        const setPieceGrid = document.createElement("div");
        setPieceGrid.className = "tactic-instruction-grid set-piece-grid";
        [
            ["Captain", "captain"], ["Left corner", "leftCorner"], ["Right corner", "rightCorner"],
            ["Free kicks", "freeKick"], ["Penalties", "penalty"]
        ].forEach(([label, key]) => {
            const control = makeTacticSelect(label, `setPieces.${key}`, [""], "");
            const select = control.querySelector("select");
            select.replaceChildren(...career.players.map((player) => new Option(
                `${player.name} · ${player.position}`, player.id
            )));
            select.value = tactics.setPieces[key];
            select.disabled = Boolean(career.activeMatch);
            setPieceGrid.append(control);
        });
        setPiecePanel.append(setPieceTitle, setPieceGrid);
        section.append(setPiecePanel);

        if (career.activeMatch) {
            const back = document.createElement("button");
            back.className = "secondary-button";
            back.type = "button";
            back.dataset.page = "matches";
            back.textContent = "← Return to live match";
            section.append(back);
        }
        bindTacticsPitch(pitch);
    }

    function bindTacticsPitch(pitch) {
        let moving = null;
        let dragOrigin = null;
        let dragged = false;
        pitch.addEventListener("pointerdown", (event) => {
            const marker = event.target.closest(".pitch-player.home-side");
            if (!marker) return;
            moving = marker;
            dragOrigin = { x: event.clientX, y: event.clientY };
            dragged = false;
            marker.setPointerCapture(event.pointerId);
        });
        pitch.addEventListener("pointermove", (event) => {
            if (!moving) return;
            if (Math.hypot(event.clientX - dragOrigin.x, event.clientY - dragOrigin.y) > 4) dragged = true;
            const point = clampPitchPosition(pitch, moving, event.clientX, event.clientY);
            const { x, y } = point;
            moving.style.left = `${x}%`;
            moving.style.top = `${y}%`;
            career.tactics.positions[moving.dataset.playerId] = point;
        });
        pitch.addEventListener("pointerup", () => {
            if (!moving) return;
            moving = null;
            dragOrigin = null;
            persistTactics();
        });
        pitch.addEventListener("pointercancel", () => {
            moving = null;
            dragOrigin = null;
            dragged = false;
        });
        pitch.addEventListener("click", (event) => {
            const marker = event.target.closest(".pitch-player.home-side");
            if (dragged) {
                dragged = false;
                return;
            }
            if (!marker) return;
            pitch.querySelectorAll(".pitch-player.home-side").forEach((playerMarker) => {
                playerMarker.setAttribute("aria-pressed", String(playerMarker === marker));
            });
            renderTacticalPlayerInstructions(marker.dataset.playerId, pitch.nextElementSibling);
        });
    }

    function pitchPositionLimits(pitch, marker) {
        const pitchBounds = pitch.getBoundingClientRect();
        const markerBounds = marker.getBoundingClientRect();
        if (!pitchBounds.width || !pitchBounds.height || !markerBounds.width || !markerBounds.height) {
            return { minX: 4, maxX: 96, minY: 6, maxY: 94 };
        }
        const radiusX = markerBounds.width / pitchBounds.width * 50;
        const radiusY = markerBounds.height / pitchBounds.height * 50;
        return {
            minX: 1.4 + radiusX,
            maxX: 98.6 - radiusX,
            minY: 2.33 + radiusY,
            maxY: 97.67 - radiusY
        };
    }

    function clampPitchPosition(pitch, marker, clientX, clientY) {
        const bounds = pitch.getBoundingClientRect();
        const x = bounds.width ? (clientX - bounds.left) / bounds.width * 100 : 50;
        const y = bounds.height ? (clientY - bounds.top) / bounds.height * 100 : 50;
        return clampPitchPercentages(pitch, marker, x, y);
    }

    function clampPitchPercentages(pitch, marker, x, y) {
        const limits = pitchPositionLimits(pitch, marker);
        return {
            x: Math.max(limits.minX, Math.min(limits.maxX, Number.isFinite(x) ? x : 50)),
            y: Math.max(limits.minY, Math.min(limits.maxY, Number.isFinite(y) ? y : 50))
        };
    }

    function normalizePitchPlayers(pitch, positions) {
        pitch.querySelectorAll(".pitch-player.home-side").forEach((marker) => {
            const position = positions[marker.dataset.playerId];
            const x = Array.isArray(position) ? position[0] : position?.x;
            const y = Array.isArray(position) ? position[1] : position?.y;
            const clamped = clampPitchPercentages(pitch, marker, x, y);
            marker.style.left = `${clamped.x}%`;
            marker.style.top = `${clamped.y}%`;
            positions[marker.dataset.playerId] = clamped;
        });
    }

    function renderTacticalPlayerInstructions(playerId, panel) {
        const player = career.players.find((candidate) => candidate.id === playerId);
        if (!player || !panel) return;
        panel.replaceChildren();
        const heading = document.createElement("div");
        heading.className = "tactics-player-instructions-heading";
        const identity = document.createElement("div");
        const kicker = document.createElement("span");
        kicker.className = "kicker";
        kicker.textContent = "INDIVIDUAL INSTRUCTIONS";
        const name = document.createElement("h3");
        name.textContent = `${player.name} · ${player.position}`;
        identity.append(kicker, name);
        const instruction = document.createElement("label");
        instruction.className = "squad-filter tactic-control";
        instruction.textContent = "Player instruction";
        const select = document.createElement("select");
        select.className = "tactic-individual-select";
        select.dataset.playerId = player.id;
        select.setAttribute("aria-label", `${player.name} individual instruction`);
        INDIVIDUAL_INSTRUCTIONS.forEach((option) => select.add(new Option(option, option)));
        select.value = player.individualInstruction || "Balanced";
        instruction.append(select);
        heading.append(identity, instruction);
        panel.append(heading);
        panel.hidden = false;
    }

    function persistTactics() {
        if (career.activeMatch) career.activeMatch.tactics = { ...career.tactics, setPieces: { ...career.tactics.setPieces } };
        saveCareer(false);
    }

    function setLineupSlot(slot, playerId) {
        if (career.activeMatch) {
            notify("You can change the matchday XI after the final whistle.");
            return;
        }
        const player = career.players.find((candidate) => candidate.id === playerId);
        if (!player || player.injured || !Number.isInteger(slot) || slot < 0 || slot > 10) return;
        const currentId = career.tactics.lineupIds[slot];
        const otherSlot = career.tactics.lineupIds.indexOf(playerId);
        if (otherSlot >= 0 && otherSlot !== slot) {
            career.tactics.lineupIds[otherSlot] = currentId;
            const currentPlayer = career.players.find((candidate) => candidate.id === currentId);
            if (currentPlayer) currentPlayer.status = "Starting XI";
        }
        career.tactics.lineupIds[slot] = playerId;
        player.status = "Starting XI";
        const formationPoint = FORMATIONS[career.tactics.formation][slot];
        career.tactics.positions[playerId] = { x: formationPoint[0], y: formationPoint[1] };
        if (otherSlot >= 0 && otherSlot !== slot) {
            const replacementPoint = FORMATIONS[career.tactics.formation][otherSlot];
            career.tactics.positions[currentId] = { x: replacementPoint[0], y: replacementPoint[1] };
        }
        career.players.forEach((candidate) => {
            if (!career.tactics.lineupIds.includes(candidate.id) && candidate.status === "Starting XI") candidate.status = "Bench";
        });
        persistTactics();
        showSection("tactics");
        notify(`${player.name} selected in the starting XI.`);
    }

    function updateTactic(setting, value) {
        const [group, key] = setting.split(".");
        if (group === "setPieces") {
            if (career.activeMatch) return notify("Set-piece takers are locked during a match.");
            if (career.players.some((player) => player.id === value)) career.tactics.setPieces[key] = value;
        } else if (setting === "formation") {
            const currentPage = $(".nav-item.is-active")?.dataset.page;
            career.tactics.formation = FORMATIONS[value] ? value : "4-3-3";
            career.tactics.lineupIds = orderPlayersForFormation(selectedTacticalPlayers(), career.tactics.formation)
                .slice(0, 11).map((player) => player.id);
            career.tactics.positions = {};
            selectedTacticalPlayers().forEach((player, index) => {
                const point = FORMATIONS[career.tactics.formation][index];
                career.tactics.positions[player.id] = { x: point[0], y: point[1] };
            });
            if (career.activeMatch) applyMatchFormation(career.tactics.formation, currentPage === "tactics");
            else {
                persistTactics();
                if (currentPage === "tactics") showSection("tactics");
                return;
            }
        } else if (setting === "mentality") {
            career.tactics.mentality = value;
            if (career.activeMatch) career.activeMatch.mentality = value;
        } else if (Object.hasOwn(TACTIC_OPTIONS, setting)) {
            if (!TACTIC_OPTIONS[setting].includes(value)) return;
            career.tactics[setting] = value;
        } else if (["counterPress", "offsideTrap", "overlapLeft", "overlapRight", "underlap"].includes(setting)) {
            career.tactics[setting] = Boolean(value);
        }
        persistTactics();
    }

    function setPlayerRole(playerId, role) {
        const player = career.players.find((candidate) => candidate.id === playerId);
        if (!player || !tacticalRoleOptions(player).includes(role)) return;
        player.role = role;
        persistTactics();
    }

    function setPlayerDuty(playerId, duty) {
        const player = career.players.find((candidate) => candidate.id === playerId);
        if (!player || !["Defend", "Support", "Attack"].includes(duty)) return;
        player.duty = duty;
        persistTactics();
    }

    function setPlayerInstruction(playerId, instruction) {
        const player = career.players.find((candidate) => candidate.id === playerId);
        if (!player || !INDIVIDUAL_INSTRUCTIONS.includes(instruction)) return;
        player.individualInstruction = instruction;
        persistTactics();
    }

    function renderPlayerRows(searchTerm = "", position = "all") {
        const body = $("#squad-player-rows");
        if (!body || !career) return;
        const normalizedSearch = searchTerm.trim().toLowerCase();
        const displayed = career.players.filter((player) => {
            const matchesPosition = position === "all" || player.position === position
                || (position === "DEF" && ["CB", "RB", "LB"].includes(player.position))
                || (position === "MID" && ["DM", "CM", "AM"].includes(player.position))
                || (position === "FWD" && ["RW", "LW", "ST"].includes(player.position));
            const matchesSearch = !normalizedSearch || `${player.name} ${player.position}`.toLowerCase().includes(normalizedSearch);
            return matchesPosition && matchesSearch;
        });
        body.replaceChildren(...displayed.map((player) => {
            const row = document.createElement("tr");
            const positionCell = document.createElement("td");
            positionCell.textContent = player.position;
            const nameCell = document.createElement("td");
            nameCell.style.textAlign = "left";
            const profileButton = document.createElement("button");
            profileButton.className = "player-name-button";
            profileButton.type = "button";
            profileButton.dataset.playerId = player.id;
            profileButton.textContent = player.name;
            nameCell.append(profileButton);
            const age = document.createElement("td");
            age.textContent = String(player.age);
            const foot = document.createElement("td");
            foot.textContent = player.preferredFoot;
            const rating = document.createElement("td");
            rating.textContent = `${player.rating} / ${player.potential}`;
            const fitness = document.createElement("td");
            fitness.textContent = `${player.fitness}%`;
            const roleCell = document.createElement("td");
            const role = document.createElement("select");
            role.className = "player-role-select";
            role.setAttribute("aria-label", `${player.name} role`);
            (PLAYER_ROLES[player.position] || ["Balanced"]).forEach((value) => role.add(new Option(value, value)));
            role.value = player.role;
            role.addEventListener("change", () => {
                player.role = role.value;
                saveCareer(false);
                notify(`${player.name}'s role set to ${player.role}.`);
            });
            roleCell.append(role);
            const statusCell = document.createElement("td");
            const status = document.createElement("select");
            status.className = "player-status-select";
            status.setAttribute("aria-label", `${player.name} squad selection`);
            [["Starting XI", "Starting XI"], ["Bench", "Bench"], ["Reserves", "Reserves"]]
                .forEach(([value, label]) => status.add(new Option(label, value)));
            status.value = player.status;
            status.addEventListener("change", () => {
                const startingCount = career.players.filter((candidate) => candidate.status === "Starting XI").length;
                if (status.value === "Starting XI" && player.status !== "Starting XI" && startingCount >= 11) {
                    status.value = player.status;
                    notify("The starting XI is full. Move a player to the bench first.");
                    return;
                }
                player.status = status.value;
                saveCareer(false);
                renderDashboard();
                showSection("squad");
            });
            statusCell.append(status);
            row.append(positionCell, nameCell, age, foot, rating, fitness, roleCell, statusCell);
            return row;
        }));
        $("#squad-row-count").textContent = `${displayed.length} of ${career.players.length} players`;
    }

    function showPlayerProfile(playerId) {
        const player = career.players.find((candidate) => candidate.id === playerId);
        if (!player) return;
        $("#info-title").textContent = player.name;
        const content = $("#info-content");
        content.replaceChildren();
        const summary = document.createElement("p");
        summary.textContent = `${player.position} · Age ${player.age} · ${player.preferredFoot}-footed · ${player.role}`;
        content.append(summary);
        const details = [
            ["Overall", `${player.rating} / ${player.potential} potential`],
            ["Technical", `Pace ${player.pace} · Shooting ${player.shooting} · Passing ${player.passing} · Dribbling ${player.dribbling} · Technique ${player.technique}`],
            ["Physical & mental", `Defending ${player.defending} · Physical ${player.physical} · Mental ${player.mental}`],
            ["Condition", `Fitness ${Math.round(player.fitness)}% · Morale ${player.morale}% · Form ${player.form}/10${player.injured ? ` · Injured (${player.injuryWeeks || 1} week${player.injuryWeeks === 1 ? "" : "s"})` : ""}`],
            ["Contract", `${player.contractYears} years · Market value £${Number(player.value || 0).toFixed(1)}m (${player.marketValueSource || "Game estimate"}) · Salary £${Math.round(player.salary / 1000)}k / week`]
        ];
        details.forEach(([label, value]) => {
            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");
            strong.textContent = `${label}: `;
            paragraph.append(strong, document.createTextNode(value));
            content.append(paragraph);
        });
        const marketLink = document.createElement("a");
        marketLink.href = transfermarktSearchURL(player.name);
        marketLink.target = "_blank";
        marketLink.rel = "noopener noreferrer";
        marketLink.textContent = `Check ${player.name} on Transfermarkt ↗`;
        content.append(marketLink);
        const valueEditor = document.createElement("label");
        valueEditor.className = "squad-filter";
        valueEditor.textContent = "Transfermarkt market value (€m)";
        const valueInput = document.createElement("input");
        valueInput.id = "player-market-value-eur";
        valueInput.type = "number";
        valueInput.min = "0.1";
        valueInput.step = "0.1";
        valueInput.value = player.marketValueEUR
            ? (player.marketValueEUR / 1000000).toFixed(1)
            : (Number(player.value || 0) / EUR_TO_GBP).toFixed(1);
        valueInput.setAttribute("aria-label", `Transfermarkt value for ${player.name} in millions of euros`);
        valueEditor.append(valueInput);
        const updateValue = document.createElement("button");
        updateValue.className = "secondary-button";
        updateValue.type = "button";
        updateValue.dataset.action = "save-market-value";
        updateValue.dataset.playerId = player.id;
        updateValue.textContent = "Use this value";
        content.append(valueEditor, updateValue);
        const note = document.createElement("p");
        note.className = "ratings-note";
        note.textContent = "Transfermarkt market values are estimates, not official transfer prices. Check the linked profile and enter its current € value; the game converts it to GBP at a fixed reference rate.";
        content.append(note);
        if (!$("#info-dialog").open) $("#info-dialog").showModal();
    }

    function transfermarktSearchURL(playerName) {
        return `https://www.transfermarkt.com/schnellsuche/ergebnis/schnellsuche?query=${encodeURIComponent(playerName)}`;
    }

    function saveTransfermarktValue(playerId) {
        const player = career.players.find((candidate) => candidate.id === playerId);
        const valueEUR = Number($("#player-market-value-eur")?.value) * 1000000;
        if (!player || !Number.isFinite(valueEUR) || valueEUR <= 0) {
            return notify("Enter a valid Transfermarkt value greater than €0.");
        }
        player.marketValueEUR = Math.round(valueEUR);
        player.marketValueSource = "Transfermarkt";
        player.value = Math.round(valueEUR * EUR_TO_GBP / 100000) / 10;
        saveCareer(false);
        showPlayerProfile(playerId);
        notify(`${player.name}'s market value updated from Transfermarkt.`);
    }

    function trainPlayer() {
        const player = career.players.find((candidate) => candidate.id === $("#training-player-select").value);
        const focus = $("#training-focus-select").value;
        const status = $("#training-status");
        if (!player || !["pace", "shooting", "passing", "dribbling", "defending", "physical", "technique", "mental"].includes(focus)) {
            status.textContent = "Select a player before starting training.";
            return;
        }
        if (career.activeMatch) {
            status.textContent = "Individual training is unavailable during a live match.";
            return;
        }
        if (player.injured) {
            status.textContent = `${player.name} is unavailable while injured.`;
            return;
        }
        if (player.lastTrainingWeek === career.week) {
            status.textContent = `${player.name} has already completed an individual session this matchweek.`;
            return;
        }
        if (player.fitness < 20) {
            status.textContent = `${player.name} is too tired to train. Advance the calendar for recovery.`;
            return;
        }
        if (player[focus] >= 99) {
            status.textContent = `${player.name} has reached the maximum ${focus} rating.`;
            return;
        }
        player[focus] = Math.min(99, player[focus] + 1);
        player.fitness = Math.max(0, player.fitness - 4 + career.clubManagement.staff.fitnessCoach);
        player.trainingSessions = (player.trainingSessions || 0) + 1;
        player.lastTrainingWeek = career.week;
        let ratingNote = "";
        if (player.trainingSessions % 3 === 0 && player.rating < player.potential) {
            player.rating += 1;
            if (player.age < 23) career.clubManagement.developmentPoints += 1;
            ratingNote = ` Overall rating improved to ${player.rating}.`;
        }
        player.morale = Math.min(100, player.morale + 1);
        const message = `${player.name} improved ${focus} to ${player[focus]}. Fitness is now ${player.fitness}%.${ratingNote}`;
        status.textContent = message;
        saveCareer(false);
        renderDashboard();
        showSection($(".nav-item.is-active")?.dataset.page === "squad" ? "squad" : "training");
        $("#training-player-select").value = player.id;
        $("#training-focus-select").value = focus;
        $("#training-status").textContent = message;
    }

    function runTeamTraining() {
        if (career.activeMatch) return notify("Team training is unavailable during a live match.");
        const training = career.training;
        if (training.lastSessionWeek === career.week) return notify("The team has already trained this matchweek.");
        const attributeByFocus = {
            Attacking: "shooting", Defending: "defending", Technical: "technique",
            Fitness: "physical", "Match Preparation": "mental"
        };
        const facilityLevel = career.clubManagement.facilities.training;
        const staffLevel = career.clubManagement.staff.headCoach;
        const fitnessStaff = career.clubManagement.staff.fitnessCoach;
        const youthStaff = career.clubManagement.staff.youthCoach;
        const attribute = attributeByFocus[training.focus]
            || (training.focus === "Balanced" ? ["passing", "physical", "technique"][training.sessions % 3] : null);
        const cycle = Math.max(2, 4 - Math.floor(facilityLevel / 2) - Math.floor(staffLevel / 2));
        const sessionNumber = training.sessions + 1;
        let improved = 0;
        let recovered = 0;
        career.players.filter((player) => !player.injured).forEach((player) => {
            player.trainingSessions = (player.trainingSessions || 0) + 1;
            const fitnessChange = training.focus === "Recovery"
                ? 6 + facilityLevel + fitnessStaff * 2
                : training.intensity === "Light" ? 1 + fitnessStaff
                    : training.intensity === "High" ? -8 + fitnessStaff : -4 + fitnessStaff;
            const oldFitness = player.fitness;
            player.fitness = Math.max(0, Math.min(100, player.fitness + fitnessChange));
            recovered += player.fitness > oldFitness ? 1 : 0;
            if (attribute && sessionNumber % cycle === 0 && player[attribute] < 99) {
                player[attribute] = Math.min(99, player[attribute] + 1);
                improved += 1;
                if (player.age < 23 && player.potential > player.rating && player.trainingSessions % Math.max(2, 5 - youthStaff) === 0) {
                    player.rating = Math.min(player.potential, player.rating + 1);
                    career.clubManagement.developmentPoints += 1;
                }
            }
            if (training.focus === "Match Preparation") player.morale = Math.min(100, player.morale + 1);
        });
        training.sessions += 1;
        training.lastSessionWeek = career.week;
        training.matchPrepWeek = training.focus === "Match Preparation" ? career.week : -1;
        const message = training.focus === "Recovery"
            ? `Recovery session complete. Fitness improved for ${recovered} players.`
            : `${training.focus} session complete. ${improved} players improved ${attribute || "their balanced development"}${training.focus === "Match Preparation" ? "; the squad is sharper for the next fixture" : ""}.`;
        saveCareer(false);
        renderDashboard();
        showSection("training");
        notify(message);
    }

    function upgradeFacility(facility) {
        const info = FACILITY_INFO[facility];
        const currentLevel = career.clubManagement.facilities[facility];
        if (career.activeMatch) return notify("Club projects are unavailable during a live match.");
        if (!info || currentLevel >= 5) return notify("That facility cannot be upgraded further.");
        const cost = Math.round(info.baseCost * currentLevel * 10) / 10;
        if (career.finance.balance < cost) return notify(`The club needs £${cost.toFixed(1)}m in cash for that project.`);
        career.finance.balance = Math.round((career.finance.balance - cost) * 100) / 100;
        career.clubManagement.facilities[facility] += 1;
        saveCareer(false);
        renderDashboard();
        showSection("club-management");
        notify(`${info.label} upgraded to level ${currentLevel + 1} for £${cost.toFixed(1)}m.`);
    }

    function hireStaff(roleKey) {
        const role = STAFF_ROLES[roleKey];
        const currentLevel = career.clubManagement.staff[roleKey];
        if (career.activeMatch) return notify("Staff appointments are unavailable during a live match.");
        if (!role || currentLevel >= 3) return notify("That staff role cannot be improved further.");
        const hireCost = Math.round(role.hireCost * (currentLevel + 1) * 100) / 100;
        if (career.finance.balance < hireCost) return notify(`The club needs £${hireCost.toFixed(2)}m to appoint that staff member.`);
        if (weeklyWageBill() + role.weeklyWage / 1000000 > career.wageBudget) {
            return notify("That appointment would exceed the weekly wage budget.");
        }
        career.finance.balance = Math.round((career.finance.balance - hireCost) * 100) / 100;
        career.clubManagement.staff[roleKey] += 1;
        if (roleKey === "commercialDirector") {
            career.finance.commercialIncome = Math.round((career.finance.commercialIncome + .04) * 100) / 100;
        }
        saveCareer(false);
        renderDashboard();
        showSection("club-management");
        notify(`${role.label} appointed at level ${currentLevel + 1}.`);
    }

    const FORMATIONS = {
        "4-3-3": [[8,50],[22,16],[22,39],[22,61],[22,84],[42,27],[43,50],[42,73],[67,17],[82,50],[67,83]],
        "4-2-3-1": [[8,50],[22,16],[22,39],[22,61],[22,84],[37,36],[37,64],[59,18],[60,50],[59,82],[82,50]],
        "4-4-2": [[8,50],[22,16],[22,39],[22,61],[22,84],[42,16],[42,39],[42,61],[42,84],[72,36],[72,64]],
        "3-5-2": [[8,50],[24,24],[22,50],[24,76],[40,14],[40,32],[43,50],[40,68],[40,86],[72,36],[72,64]],
        "3-4-3": [[8,50],[24,24],[22,50],[24,76],[41,19],[41,40],[41,60],[41,81],[70,18],[78,50],[70,82]],
        "4-1-4-1": [[8,50],[22,16],[22,39],[22,61],[22,84],[37,50],[55,17],[56,39],[56,61],[55,83],[80,50]]
    };
    const FORMATION_SLOTS = {
        "4-3-3": ["GK","LB","CB","CB","RB","DM","CM","CM","LW","ST","RW"],
        "4-2-3-1": ["GK","LB","CB","CB","RB","DM","CM","LW","AM","RW","ST"],
        "4-4-2": ["GK","LB","CB","CB","RB","LW","CM","CM","RW","ST","ST"],
        "3-5-2": ["GK","CB","CB","CB","LB","DM","CM","CM","RB","ST","ST"],
        "3-4-3": ["GK","CB","CB","CB","LB","CM","CM","RB","LW","ST","RW"],
        "4-1-4-1": ["GK","LB","CB","CB","RB","DM","LW","CM","CM","RW","ST"]
    };
    const OPPONENT_POSITIONS = ["GK","LB","CB","CB","RB","DM","CM","CM","LW","ST","RW"];
    const OPPONENT_FORMATION = [[8,50],[22,16],[22,39],[22,61],[22,84],[42,27],[43,50],[42,73],[67,17],[82,50],[67,83]];

    function createMatchState(selectedFixture = null, competition = "League") {
        const club = getClub(career.clubKey);
        const fixture = selectedFixture || getScheduledRound(career.week).find((match) =>
            match.home.name === club.name || match.away.name === club.name);
        const opponent = fixture.home.name === club.name ? fixture.away : fixture.home;
        const players = selectedTacticalPlayers();
        const formation = career.tactics.formation || "4-3-3";
        const positions = {};
        players.forEach((player, index) => {
            const point = career.tactics.positions?.[player.id] || FORMATIONS[formation][index];
            positions[player.id] = Array.isArray(point) ? { x: point[0], y: point[1] } : { ...point };
        });
        return {
            opponent: opponent.name,
            opponentRating: opponent.rating,
            isHome: fixture.home.name === club.name,
            competition,
            minute: 0,
            goalsFor: 0,
            goalsAgainst: 0,
            lineup: players.map((player) => player.id),
            formation,
            mentality: career.tactics.mentality || "Balanced",
            trainingBonus: career.training.matchPrepWeek === career.week ? 1.5 : 0,
            tactics: { ...career.tactics, setPieces: { ...career.tactics.setPieces } },
            substitutions: 0,
            positions,
            formationPositions: Object.fromEntries(Object.entries(positions).map(([id, point]) => [id, { ...point }])),
            ball: { x: 50, y: 50 },
            ballTarget: { x: 50, y: 50 },
            clockRemainder: 0,
            simulationSpeed: 1,
            isPaused: false,
            possessionTeam: "user",
            ballCarrierTeam: "user",
            ballCarrierId: players.find((player) => ["CM", "AM", "LW", "RW", "ST"].includes(player.position))?.id || players[0]?.id || "",
            ballCarrierOpponentIndex: 6,
            passRemainder: 0,
            lastEventCount: 1,
            playedIds: players.map((player) => player.id),
            stats: { userShots: 0, opponentShots: 0, userOnTarget: 0, opponentOnTarget: 0, userPossession: 0, opponentPossession: 0, userPasses: 0, userTackles: 0, userInterceptions: 0, userCorners: 0, opponentCorners: 0, userFouls: 0, opponentFouls: 0, userPenalties: 0, opponentPenalties: 0, userOffsides: 0, opponentOffsides: 0 },
            events: [{ minute: 0, text: "The teams are out. Kick-off is moments away." }]
        };
    }

    function renderMatchesSection(section) {
        if (career.activeMatch) {
            renderLiveMatch(section);
            return;
        }
        const club = getClub(career.clubKey);
        const opponent = upcomingOpponent(career.week);
        const fixturePanel = document.createElement("article");
        fixturePanel.className = "panel match-setup";
        const heading = document.createElement("div");
        heading.className = "match-setup-heading";
        heading.innerHTML = `<span class="kicker">NEXT FIXTURE · WEEK ${career.week + 1}</span><h2>${club.name} <span>vs</span> ${opponent.name}</h2><p>${opponent.isHome ? "At " + club.ground : "Away at " + opponent.name} · ${club.league}</p>`;
        const controls = document.createElement("div");
        controls.className = "tactic-controls";
        controls.append(makeTacticSelect("Match formation", "formation", Object.keys(FORMATIONS), career.tactics.formation, "pre-match-formation"));
        controls.append(makeTacticSelect("Team mentality", "mentality", TACTIC_OPTIONS.mentality, career.tactics.mentality, "pre-match-mentality"));
        const start = document.createElement("button");
        start.className = "primary-button";
        start.type = "button";
        start.dataset.action = "start-match";
        start.textContent = "Go to matchday →";
        const simulate = document.createElement("button");
        simulate.className = "secondary-button";
        simulate.type = "button";
        simulate.dataset.action = "simulate-upcoming-match";
        simulate.textContent = "Simulate match";
        const actions = document.createElement("div");
        actions.className = "match-setup-actions";
        actions.append(start, simulate);
        fixturePanel.append(heading, controls, actions);
        section.append(fixturePanel);
        renderUpcomingSchedule(section);
        renderLastMatch(section);
    }

    function makeSelectControl(labelText, id, options, selected) {
        const label = document.createElement("label");
        label.className = "squad-filter";
        label.textContent = labelText;
        const select = document.createElement("select");
        select.id = id;
        options.forEach((option) => select.add(new Option(option, option)));
        select.value = selected;
        label.append(select);
        return label;
    }

    function renderUpcomingSchedule(section) {
        const schedule = document.createElement("div");
        schedule.className = "timeline-list";
        for (let index = 0; index < 5; index += 1) {
            const opponent = upcomingOpponent(career.week + index);
            const date = currentDate();
            date.setDate(date.getDate() + index * 7);
            const row = document.createElement("div");
            row.className = "timeline-entry";
            const left = document.createElement("span");
            left.textContent = date.toLocaleDateString(undefined, { day: "numeric", month: "short" });
            const right = document.createElement("strong");
            right.textContent = `${opponent.isHome ? "Home" : "Away"} · ${opponent.name} · League`;
            row.append(left, right);
            schedule.append(row);
        }
        section.append(makePanel("Upcoming calendar", schedule));
    }

    function renderLastMatch(section) {
        const results = document.createElement("div");
        results.className = "timeline-list";
        career.results.slice(-5).reverse().forEach((result) => {
            const row = document.createElement("div");
            row.className = "timeline-entry";
            const left = document.createElement("span");
            left.textContent = result.date;
            const right = document.createElement("strong");
            right.textContent = `${result.opponent} · ${result.goalsFor}–${result.goalsAgainst} · ${result.outcome}`;
            row.append(left, right);
            results.append(row);
        });
        if (!career.results.length) {
            const empty = document.createElement("p");
            empty.className = "empty-results";
            empty.textContent = "No results yet. Your first league fixture is waiting.";
            results.append(empty);
        }
        section.append(makePanel("Recent results", results));
    }

    function renderLiveMatch(section) {
        const match = career.activeMatch;
        const club = getClub(career.clubKey);
        const homeName = match.isHome ? club.name : match.opponent;
        const awayName = match.isHome ? match.opponent : club.name;
        const homeGoals = match.isHome ? match.goalsFor : match.goalsAgainst;
        const awayGoals = match.isHome ? match.goalsAgainst : match.goalsFor;
        const panel = document.createElement("article");
        panel.className = "panel live-match";
        const scoreboard = document.createElement("div");
        scoreboard.className = "match-scoreboard";
        scoreboard.innerHTML = `<span>${homeName}</span><strong data-match-score>${homeGoals} <i>–</i> ${awayGoals}</strong><span>${awayName}</span><small data-match-clock>${match.minute >= 90 ? "FULL-TIME" : `${match.minute}'`}</small>`;
        const pitch = document.createElement("div");
        pitch.className = "match-pitch";
        pitch.setAttribute("aria-label", "Interactive football pitch. Drag your players to adjust their positions.");
        pitch.innerHTML = `<svg viewBox="0 0 1000 600" aria-hidden="true"><rect x="14" y="14" width="972" height="572" rx="8"/><line x1="500" y1="14" x2="500" y2="586"/><circle cx="500" cy="300" r="85"/><circle class="pitch-spot" cx="500" cy="300" r="5"/><rect x="14" y="170" width="150" height="260"/><rect x="14" y="230" width="55" height="140"/><rect x="836" y="170" width="150" height="260"/><rect x="931" y="230" width="55" height="140"/><path d="M164 235 Q255 300 164 365 M836 235 Q745 300 836 365"/></svg>`;
        const players = career.players.filter((player) => match.lineup.includes(player.id));
        players.forEach((player) => {
            const point = match.positions[player.id] || { x: 25, y: 50 };
            const marker = document.createElement("button");
            marker.className = "pitch-player home-side";
            marker.type = "button";
            marker.dataset.playerId = player.id;
            marker.dataset.playerIndex = String(match.lineup.indexOf(player.id));
            marker.dataset.carrier = String(match.ballCarrierTeam === "user" && player.id === match.ballCarrierId);
            marker.style.left = `${point.x}%`;
            marker.style.top = `${point.y}%`;
            marker.title = `${player.name} · ${player.position} · ${player.role || "Balanced"} (${player.duty || "Support"}) · ${player.individualInstruction || "Balanced"}`;
            marker.setAttribute("aria-label", marker.title);
            marker.textContent = initials(player.name).slice(0, 2);
            pitch.append(marker);
        });
        const opponentPoints = [[92,50],[78,16],[78,39],[78,61],[78,84],[63,27],[62,50],[63,73],[39,17],[25,50],[39,83]];
        opponentPoints.forEach((point, index) => {
            const marker = document.createElement("span");
            marker.className = "pitch-player away-side";
            marker.dataset.opponentIndex = String(index);
            marker.dataset.carrier = String(match.ballCarrierTeam === "opponent" && index === match.ballCarrierOpponentIndex);
            marker.style.left = `${point[0]}%`;
            marker.style.top = `${point[1]}%`;
            marker.textContent = String(index + 1).padStart(2, "0");
            pitch.append(marker);
        });
        const ball = document.createElement("span");
        ball.className = "match-ball";
        ball.style.left = `${match.ball.x}%`;
        ball.style.top = `${match.ball.y}%`;
        ball.setAttribute("aria-label", "Ball");
        ball.dataset.matchBall = "true";
        pitch.append(ball);
        const eventList = document.createElement("div");
        eventList.className = "match-events";
        match.events.slice(-7).reverse().forEach((event) => {
            const item = document.createElement("p");
            item.innerHTML = `<strong>${event.minute === 0 ? "KICK-OFF" : `${event.minute}'`}</strong><span>${escapeHTML(event.text)}</span>`;
            eventList.append(item);
        });
        const stats = document.createElement("div");
        stats.className = "match-stat-strip";
        [
            ["Possession", "possession"], ["Shots", "shots"], ["On target", "onTarget"], ["Corners", "corners"],
            ["Tackles", "tackles"], ["Interceptions", "interceptions"], ["Fouls", "fouls"],
            ["Penalties", "penalties"], ["Offsides", "offsides"]
        ].forEach(([label, key]) => {
            const stat = document.createElement("div");
            const statLabel = document.createElement("span");
            statLabel.textContent = label;
            const statValue = document.createElement("strong");
            statValue.dataset.matchStat = key;
            statValue.textContent = matchStatValue(match, key);
            stat.append(statLabel, statValue);
            stats.append(stat);
        });
        const controls = document.createElement("div");
        controls.className = "match-controls";
        controls.append(makeTacticSelect("Formation", "formation", Object.keys(FORMATIONS), match.formation, "live-formation"));
        controls.append(makeTacticSelect("Mentality", "mentality", TACTIC_OPTIONS.mentality, match.mentality, "live-mentality"));
        const subPanel = document.createElement("div");
        subPanel.className = "substitution-controls";
        const outgoing = document.createElement("select");
        outgoing.id = "sub-out";
        outgoing.setAttribute("aria-label", "Player coming off");
        match.lineup.forEach((id) => {
            const player = career.players.find((candidate) => candidate.id === id);
            if (player) outgoing.add(new Option(`Off: ${player.name}`, player.id));
        });
        const incoming = document.createElement("select");
        incoming.id = "sub-in";
        incoming.setAttribute("aria-label", "Substitute coming on");
        career.players.filter((player) => !match.lineup.includes(player.id) && !player.injured && !player.sentOffMatch)
            .forEach((player) => incoming.add(new Option(`On: ${player.name}`, player.id)));
        const substitute = document.createElement("button");
        substitute.className = "secondary-button";
        substitute.type = "button";
        substitute.dataset.action = "substitute";
        substitute.textContent = `Make substitution (${match.substitutions}/5)`;
        substitute.disabled = match.substitutions >= 5 || !incoming.options.length || match.minute >= 90;
        subPanel.append(outgoing, incoming, substitute);
        const actions = document.createElement("div");
        actions.className = "match-actions";
        const pause = document.createElement("button");
        pause.className = "primary-button";
        pause.type = "button";
        pause.dataset.action = "toggle-match-pause";
        pause.textContent = match.minute >= 90 ? "Full-time" : match.isPaused ? "Resume match" : "Pause match";
        pause.disabled = match.minute >= 90;
        const speedLabel = document.createElement("label");
        speedLabel.className = "match-speed-control";
        speedLabel.textContent = "Speed";
        const speed = document.createElement("select");
        speed.id = "match-speed";
        speed.setAttribute("aria-label", "Match speed");
        [[1, "1×"], [2, "2×"], [4, "4×"]].forEach(([value, label]) => {
            speed.add(new Option(label, String(value)));
        });
        speed.value = String(match.simulationSpeed || 1);
        speed.disabled = match.minute >= 90;
        speedLabel.append(speed);
        const simulate = document.createElement("button");
        simulate.className = "secondary-button";
        simulate.type = "button";
        simulate.dataset.action = "simulate-match";
        simulate.textContent = "Simulate to full-time";
        simulate.disabled = match.minute >= 90;
        actions.append(pause, speedLabel, simulate);
        panel.append(scoreboard, pitch, stats, controls, subPanel, actions, eventList);
        const tacticLink = document.createElement("button");
        tacticLink.className = "text-button";
        tacticLink.type = "button";
        tacticLink.dataset.page = "tactics";
        tacticLink.textContent = "Open full tactics board →";
        panel.append(tacticLink);
        section.append(panel);
        bindPitchDragging(pitch);
        normalizePitchPlayers(pitch, match.positions);
        if (match.ballCarrierTeam === "user"
            ? !match.lineup.includes(match.ballCarrierId)
                || !career.players.some((player) => player.id === match.ballCarrierId && !player.injured && !player.sentOffMatch)
            : !Number.isInteger(match.ballCarrierOpponentIndex) || match.ballCarrierOpponentIndex < 0 || match.ballCarrierOpponentIndex > 10) {
            assignMatchCarrier(match, match.possessionTeam);
        }
        updateMatchBallRoute(match);
        startLiveMatchSimulation();
    }

    function matchStatValue(match, key) {
        const stats = match.stats;
        const totalPossession = stats.userPossession + stats.opponentPossession;
        if (key === "possession") return `${totalPossession ? Math.round(stats.userPossession / totalPossession * 100) : 50}%`;
        if (key === "shots") return `${stats.userShots} – ${stats.opponentShots}`;
        if (key === "onTarget") return `${stats.userOnTarget} – ${stats.opponentOnTarget}`;
        if (key === "corners") return `${stats.userCorners} – ${stats.opponentCorners}`;
        if (key === "tackles") return String(stats.userTackles);
        if (key === "interceptions") return String(stats.userInterceptions);
        if (key === "fouls") return `${stats.userFouls} – ${stats.opponentFouls}`;
        if (key === "penalties") return `${stats.userPenalties} – ${stats.opponentPenalties}`;
        return `${stats.userOffsides} – ${stats.opponentOffsides}`;
    }

    function stopLiveMatchSimulation() {
        if (matchClockTimer !== null) window.clearInterval(matchClockTimer);
        matchClockTimer = null;
        matchLastTickAt = 0;
        matchAutosaveElapsed = 0;
    }

    function startLiveMatchSimulation() {
        const match = career?.activeMatch;
        if (!match || match.isPaused || match.minute >= 90) {
            stopLiveMatchSimulation();
            return;
        }
        if (matchClockTimer !== null) return;
        matchLastTickAt = performance.now();
        matchClockTimer = window.setInterval(tickLiveMatch, 100);
    }

    function tickLiveMatch() {
        const match = career?.activeMatch;
        if (!match || match.isPaused) {
            stopLiveMatchSimulation();
            return;
        }
        const now = performance.now();
        const elapsed = Math.min(.25, Math.max(0, (now - matchLastTickAt) / 1000));
        matchLastTickAt = now;
        match.clockRemainder += elapsed * match.simulationSpeed;
        matchAutosaveElapsed += elapsed;
        matchVisualElapsed += elapsed;
        match.passRemainder += elapsed * match.simulationSpeed;
        while (match.passRemainder >= 2.6) {
            match.passRemainder -= 2.6;
            assignMatchCarrier(match, match.possessionTeam);
        }
        let changedMinute = false;
        while (match.clockRemainder >= 1 && match.minute < 90) {
            match.clockRemainder -= 1;
            match.minute += 1;
            changedMinute = true;
            if (match.minute % 6 === 0 || match.minute === 90) playMatchHighlight(false, 0);
            if (!career.activeMatch) return;
        }
        animateLiveMatchFrame(match, elapsed);
        if (changedMinute || matchVisualElapsed >= .2) {
            syncLiveMatchDisplay(match);
            matchVisualElapsed = 0;
        }
        if (matchAutosaveElapsed >= 5) {
            saveCareer(false);
            matchAutosaveElapsed = 0;
        }
    }

    function currentMarkerPoint(marker, fallback) {
        if (!marker) return fallback;
        const x = Number.parseFloat(marker.style.left);
        const y = Number.parseFloat(marker.style.top);
        return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : fallback;
    }

    function matchCarrierPoint(match, pitch) {
        if (match.ballCarrierTeam === "opponent") {
            const index = match.ballCarrierOpponentIndex;
            const marker = pitch?.querySelector(`.away-side[data-opponent-index="${index}"]`);
            const anchor = OPPONENT_FORMATION[index] || [43, 50];
            return currentMarkerPoint(marker, { x: 100 - anchor[0], y: anchor[1] });
        }
        const id = match.lineup.includes(match.ballCarrierId) ? match.ballCarrierId : match.lineup[0];
        const marker = pitch?.querySelector(`.home-side[data-player-id="${id}"]`);
        const fallback = match.formationPositions?.[id] || match.positions?.[id] || { x: 50, y: 50 };
        return currentMarkerPoint(marker, fallback);
    }

    function assignMatchCarrier(match, team, preferredId = "") {
        const pitch = $(".live-match .match-pitch");
        if (team === "user") {
            const available = match.lineup.map((id) => career.players.find((player) => player.id === id))
                .filter((player) => player && !player.injured && !player.sentOffMatch);
            if (!available.length) {
                match.ballCarrierId = "";
                match.ballCarrierTeam = "user";
                return;
            }
            const preferred = available.find((player) => player.id === preferredId);
            if (preferred) {
                match.ballCarrierId = preferred.id;
            } else {
                const from = matchCarrierPoint(match, pitch);
                const candidates = available.filter((player) => player.id !== match.ballCarrierId);
                const pool = candidates.length ? candidates : available;
                pool.sort((a, b) => {
                    const pointA = currentMarkerPoint(pitch?.querySelector(`.home-side[data-player-id="${a.id}"]`),
                        match.positions[a.id] || { x: 50, y: 50 });
                    const pointB = currentMarkerPoint(pitch?.querySelector(`.home-side[data-player-id="${b.id}"]`),
                        match.positions[b.id] || { x: 50, y: 50 });
                    const roleBias = (player) => ["Deep-lying playmaker", "Advanced playmaker", "Winger", "Inside forward"].includes(player.role) ? -3 : 0;
                    return Math.hypot(pointA.x - from.x, pointA.y - from.y) + roleBias(a)
                        - Math.hypot(pointB.x - from.x, pointB.y - from.y) - roleBias(b);
                });
                match.ballCarrierId = pool[Math.floor(Math.random() * Math.min(3, pool.length))].id;
            }
            match.ballCarrierTeam = "user";
        } else {
            const from = matchCarrierPoint(match, pitch);
            const current = match.ballCarrierOpponentIndex;
            const candidates = OPPONENT_POSITIONS.map((position, index) => ({ index, position }))
                .filter((candidate) => candidate.position !== "GK" && candidate.index !== current);
            candidates.sort((a, b) => {
                const pointA = OPPONENT_FORMATION[a.index];
                const pointB = OPPONENT_FORMATION[b.index];
                return Math.hypot(100 - pointA[0] - from.x, pointA[1] - from.y)
                    - Math.hypot(100 - pointB[0] - from.x, pointB[1] - from.y);
            });
            const pool = candidates.length ? candidates : [{ index: current }];
            match.ballCarrierOpponentIndex = pool[Math.floor(Math.random() * Math.min(3, pool.length))].index;
            match.ballCarrierId = "";
            match.ballCarrierTeam = "opponent";
        }
        match.possessionTeam = team;
        updateMatchBallRoute(match);
    }

    function updateMatchBallRoute(match) {
        const pitch = $(".live-match .match-pitch");
        const point = matchCarrierPoint(match, pitch);
        const direction = match.ballCarrierTeam === "user" ? 1 : -1;
        match.ball = { x: point.x + direction * 1.35, y: point.y + 1.1 };
        match.ballTarget = { ...match.ball };
        const ball = pitch?.querySelector("[data-match-ball]");
        if (ball) {
            ball.style.left = `${match.ball.x}%`;
            ball.style.top = `${match.ball.y}%`;
        }
    }

    function movementPressers(match, team, markers, pitch) {
        if (match.possessionTeam === team) return new Map();
        const carrier = matchCarrierPoint(match, pitch);
        const isUser = team === "user";
        const pressing = isUser ? match.tactics?.pressing : "Standard";
        const closeDownMore = isUser && match.lineup.some((id) =>
            career.players.find((player) => player.id === id)?.individualInstruction === "Close Down More");
        const baseCount = pressing === "Much Higher" ? 4 : pressing === "Higher" ? 3
            : pressing === "Lower" || pressing === "Much Lower" ? 1 : 2;
        const count = Math.min(4, baseCount + (closeDownMore || (isUser && match.tactics?.counterPress) ? 1 : 0));
        return new Map(markers.map((marker) => {
            const playerId = marker.dataset.playerId;
            const index = Number(marker.dataset.playerIndex ?? marker.dataset.opponentIndex);
            const position = isUser ? career.players.find((player) => player.id === playerId)?.position : OPPONENT_POSITIONS[index];
            const fallback = isUser ? match.positions[playerId] || { x: 50, y: 50 }
                : { x: 100 - OPPONENT_FORMATION[index][0], y: OPPONENT_FORMATION[index][1] };
            const point = currentMarkerPoint(marker, fallback);
            return { marker, point, position, index, distance: Math.hypot(point.x - carrier.x, point.y - carrier.y) };
        }).filter((candidate) => candidate.position !== "GK")
            .sort((a, b) => a.distance - b.distance)
            .slice(0, count)
            .map((candidate, rank) => [candidate.marker, { rank, carrier }]));
    }

    function tacticalMovementTarget(match, team, marker, pressers, phase, pitch) {
        const isUser = team === "user";
        const index = Number(marker.dataset.playerIndex ?? marker.dataset.opponentIndex);
        const playerId = marker.dataset.playerId;
        const player = isUser ? career.players.find((candidate) => candidate.id === playerId) : null;
        const position = player?.position || OPPONENT_POSITIONS[index] || "CM";
        const role = player?.role || "";
        const duty = player?.duty || "Support";
        const instruction = player?.individualInstruction || "Balanced";
        const direction = isUser ? 1 : -1;
        const basePoint = isUser
            ? match.formationPositions?.[playerId] || match.positions[playerId] || { x: 50, y: 50 }
            : { x: 100 - OPPONENT_FORMATION[index][0], y: OPPONENT_FORMATION[index][1] };
        const ballPoint = matchCarrierPoint(match, $(".live-match .match-pitch"));
        const hasPossession = match.possessionTeam === team;
        const widthChange = isUser ? ({
            "Very Narrow": -.42, "Narrow": -.23, "Wide": .2, "Very Wide": .4
        }[match.tactics?.attackingWidth] || 0) : .08;
        let x = basePoint.x;
        let y = 50 + (basePoint.y - 50) * (1 + widthChange);

        if (hasPossession) {
            let forwardRun = position === "GK" ? 0
                : position === "CB" ? 3
                    : ["LB", "RB"].includes(position) ? 5
                        : position === "DM" ? 2
                            : position === "CM" ? 4
                                : ["AM", "LW", "RW"].includes(position) ? 8
                                    : position === "ST" ? 12 : 4;
            if (role === "Inverted fullback") {
                y += (50 - y) * .4;
                forwardRun = 3;
            } else if (role === "Wing-back" || (["LB", "RB"].includes(position)
                && (isUser ? match.tactics?.overlapLeft || match.tactics?.overlapRight : false))) {
                forwardRun += 8;
            }
            if (role === "Box-to-box midfielder") forwardRun += 7;
            if (role === "Deep-lying playmaker" || role === "Holding midfielder") forwardRun -= 2;
            if (role === "Ball-winning midfielder") forwardRun += 3;
            if (role === "Advanced playmaker" || role === "Shadow striker") forwardRun += 7;
            if (role === "Winger") y = 50 + (y - 50) * 1.13;
            if (role === "Inside forward") {
                y += (50 - y) * .32;
                forwardRun += 4;
            }
            if (role === "Poacher") forwardRun += 9;
            if (role === "Target man") forwardRun += 3;
            if (role === "Complete forward") forwardRun += 5;
            if (duty === "Attack") forwardRun += 5;
            if (duty === "Defend") forwardRun -= 6;
            if (instruction === "Hold Position") forwardRun = Math.min(forwardRun, position === "GK" ? 0 : 1);
            if (instruction === "Get Further Forward" || instruction === "Get In Behind") forwardRun += instruction === "Get In Behind" ? 9 : 6;
            if (instruction === "Stay Wider") y = 50 + (y - 50) * 1.35;
            if (instruction === "Cut Inside") y += (50 - y) * .45;
            if (instruction === "Roam From Position") {
                y += Math.sin(phase * .13 + index * 2.1) * 5;
                x += Math.cos(phase * .1 + index * 1.7) * 3;
            }
            if (instruction === "Close Down More") forwardRun += 2;
            if (isUser) {
                const mentality = match.tactics?.mentality || match.mentality;
                forwardRun += ["Very Attacking", "Attacking"].includes(mentality) ? 5
                    : mentality === "Positive" ? 3
                        : ["Very Defensive", "Defensive"].includes(mentality) ? -5
                            : mentality === "Cautious" ? -2 : 0;
                forwardRun += ["Higher", "Much Higher"].includes(match.tactics?.tempo) ? 2
                    : ["Lower", "Much Lower"].includes(match.tactics?.tempo) ? -2 : 0;
                forwardRun += ["More Direct", "Much More Direct"].includes(match.tactics?.passingDirectness) ? 3
                    : ["Shorter", "Much Shorter"].includes(match.tactics?.passingDirectness) ? -2 : 0;
                if (match.tactics?.finalThird === "Pass Into Space" && ["LW", "RW", "ST", "AM"].includes(position)) forwardRun += 5;
                if (["Early Crosses", "Low Crosses"].includes(match.tactics?.finalThird)
                    && ["LW", "RW", "LB", "RB"].includes(position)) y = 50 + (y - 50) * 1.18;
                if (match.tactics?.buildUp === "Play Out of Defence" && ["CB", "DM"].includes(position)) forwardRun -= 2;
                if (match.tactics?.buildUp === "Long Goalkeeper Distribution" && ["ST", "LW", "RW"].includes(position)) forwardRun += 4;
                if (match.tactics?.goalkeeperDistribution === "Long to Target Man" && role === "Target man") forwardRun += 3;
                if (match.tactics?.goalkeeperDistribution === "To Playmaker" && role === "Advanced playmaker") {
                    y += (ballPoint.y - y) * .08;
                }
                if (match.tactics?.transition === "Counter") forwardRun += 3;
                if (match.tactics?.focusPlay === "Left") y += (24 - y) * .17;
                if (match.tactics?.focusPlay === "Right") y += (76 - y) * .17;
                if (match.tactics?.focusPlay === "Centre") y += (50 - y) * .16;
                if ((match.tactics?.underlap && ["LB", "RB"].includes(position))
                    || (match.tactics?.overlapLeft && position === "LB")
                    || (match.tactics?.overlapRight && position === "RB")) {
                    if (match.tactics?.underlap) y += (50 - y) * .3;
                    else forwardRun += 7;
                }
            }
            const ballProgress = direction * (ballPoint.x - 50);
            forwardRun += Math.max(-3, Math.min(6, (ballProgress - 5) * .08));
            const isCarrier = team === match.ballCarrierTeam
                && (team === "user" ? playerId === match.ballCarrierId : index === match.ballCarrierOpponentIndex);
            const ballPull = isCarrier ? 0 : Math.max(-6, Math.min(6, direction * (ballPoint.x - basePoint.x) * .08));
            x += direction * (forwardRun + ballPull);
            if (instruction !== "Stay Wider" && role !== "Winger" && role !== "Inside forward") {
                y += (ballPoint.y - y) * (position === "GK" ? .02 : .09);
            }
            if (isCarrier) x += direction * (position === "ST" ? 2 : 1);
        } else {
            const line = isUser ? match.tactics?.defensiveLine : "Standard";
            let lineHeight = ({ "Much Lower": -11, "Lower": -6, "Higher": 6, "Much Higher": 11 }[line] || 0);
            if (isUser && match.tactics?.offsideTrap && ["Higher", "Much Higher"].includes(line)) lineHeight += 3;
            if (isUser && match.tactics?.transition === "Regroup") lineHeight -= 3;
            const lineFactor = position === "GK" ? .08 : ["CB", "LB", "RB"].includes(position) ? .55
                : ["DM", "CM"].includes(position) ? .38 : .2;
            x += direction * lineHeight * lineFactor;
            const compactness = isUser && match.tactics?.defensiveWidth === "Narrow" ? .72
                : isUser && match.tactics?.defensiveWidth === "Wide" ? 1.12 : .9;
            y = 50 + (y - 50) * compactness;
            x += Math.max(-7, Math.min(7, (ballPoint.x - x) * .12));
            y += (ballPoint.y - y) * (position === "GK" ? .015 : position === "CB" ? .07 : .12);
            const pressing = pressers.get(marker);
            if (pressing) {
                const trap = isUser ? match.tactics?.pressingTrap : "Balanced";
                const trapY = trap === "Force Outside" ? (pressing.carrier.y < 50 ? -7 : 7)
                    : trap === "Force Inside" ? (50 - pressing.carrier.y) * .12 : 0;
                const rank = pressing.rank;
                x = pressing.carrier.x - direction * (2.4 + rank * 5);
                y = pressing.carrier.y + (rank % 2 ? 1 : -1) * (3 + Math.floor(rank / 2) * 5.5) + trapY;
                if (position === "CB" || position === "DM" || role === "Ball-winning midfielder") x += direction * 1.5;
            } else if (instruction === "Close Down More") {
                x += direction * Math.max(-3, Math.min(3, (ballPoint.x - x) * .09));
                y += (ballPoint.y - y) * .09;
            }
            if (instruction === "Mark Tighter") {
                y += Math.sign(ballPoint.y - y) * 2;
                x += direction * 1.5;
            }
            if (isUser && match.tactics?.marking === "Man Marking" && position !== "GK") {
                const current = currentMarkerPoint(marker, basePoint);
                const nearest = [...(pitch?.querySelectorAll(".away-side") || [])]
                    .map((opponentMarker) => currentMarkerPoint(opponentMarker, { x: 50, y: 50 }))
                    .sort((a, b) => Math.hypot(a.x - current.x, a.y - current.y)
                        - Math.hypot(b.x - current.x, b.y - current.y))[0];
                if (nearest) {
                    x += (nearest.x - x) * .13;
                    y += (nearest.y - y) * .13;
                }
            }
            if (instruction === "Tackle Harder" && pressers.has(marker)) x += direction * 1.2;
        }
        const uniqueDriftX = Math.sin(phase * (.07 + index * .001) + index * 2.17) * .75;
        const uniqueDriftY = Math.cos(phase * (.09 + index * .0015) + index * 1.63) * 1.1;
        const attackingLimit = position === "GK" ? 17
            : position === "CB" ? 62
                : ["LB", "RB"].includes(position) ? 80
                    : position === "DM" ? 75
                        : position === "CM" ? 82
                            : position === "AM" ? 87
                                : ["LW", "RW"].includes(position) ? 88 : 86;
        const maxX = hasPossession ? attackingLimit : position === "GK" ? 18 : 94;
        return {
            x: Math.max(4, Math.min(maxX, x + uniqueDriftX)),
            y: Math.max(5, Math.min(95, y + uniqueDriftY))
        };
    }

    function animateLiveMatchFrame(match, elapsed) {
        const pitch = $(".live-match .match-pitch");
        if (!pitch) return;
        const homeMarkers = [...pitch.querySelectorAll(".pitch-player.home-side")];
        const awayMarkers = [...pitch.querySelectorAll(".pitch-player.away-side")];
        const homePressers = movementPressers(match, "user", homeMarkers, pitch);
        const awayPressers = movementPressers(match, "opponent", awayMarkers, pitch);
        const phase = match.minute + match.clockRemainder;
        const moveMarkers = (markers, team, pressers) => markers.forEach((marker) => {
            const index = Number(marker.dataset.playerIndex ?? marker.dataset.opponentIndex);
            const player = team === "user" ? career.players.find((candidate) => candidate.id === marker.dataset.playerId) : null;
            const current = currentMarkerPoint(marker, team === "user"
                ? match.positions[marker.dataset.playerId] || { x: 50, y: 50 }
                : { x: 100 - OPPONENT_FORMATION[index][0], y: OPPONENT_FORMATION[index][1] });
            const target = tacticalMovementTarget(match, team, marker, pressers, phase, pitch);
            const pace = player?.pace || 70;
            const fitness = player?.fitness || 80;
            const speed = .8 + Math.max(0, pace - 65) * .012 + Math.max(0, fitness - 60) * .004
                + (pressers.has(marker) ? .55 + (team === "user" && match.tactics?.counterPress ? .2 : 0) : 0);
            const blend = 1 - Math.exp(-elapsed * speed * 1.45);
            marker.style.left = `${current.x + (target.x - current.x) * blend}%`;
            marker.style.top = `${current.y + (target.y - current.y) * blend}%`;
            marker.dataset.carrier = String(team === match.ballCarrierTeam
                && (team === "user" ? marker.dataset.playerId === match.ballCarrierId
                    : Number(marker.dataset.opponentIndex) === match.ballCarrierOpponentIndex));
        });
        moveMarkers(homeMarkers, "user", homePressers);
        moveMarkers(awayMarkers, "opponent", awayPressers);
        const carrier = matchCarrierPoint(match, pitch);
        const direction = match.ballCarrierTeam === "user" ? 1 : -1;
        match.ball = { x: carrier.x + direction * 1.35, y: carrier.y + 1.1 };
        match.ballTarget = { ...match.ball };
        const ball = pitch.querySelector("[data-match-ball]");
        if (ball) {
            ball.style.left = `${match.ball.x}%`;
            ball.style.top = `${match.ball.y}%`;
        }
    }

    function syncLiveMatchDisplay(match) {
        const scoreboard = $(".live-match .match-scoreboard");
        if (scoreboard) {
            const homeGoals = match.isHome ? match.goalsFor : match.goalsAgainst;
            const awayGoals = match.isHome ? match.goalsAgainst : match.goalsFor;
            scoreboard.querySelector("[data-match-score]").innerHTML = `${homeGoals} <i>–</i> ${awayGoals}`;
            scoreboard.querySelector("[data-match-clock]").textContent = match.minute >= 90 ? "FULL-TIME" : `${match.minute}'`;
        }
        $$("[data-match-stat]").forEach((stat) => {
            stat.textContent = matchStatValue(match, stat.dataset.matchStat);
        });
        const eventList = $(".live-match .match-events");
        const latestEvent = match.events.at(-1);
        const latestEventKey = latestEvent ? `${latestEvent.minute}:${latestEvent.text}` : "";
        if (eventList && (match.lastEventCount !== match.events.length || match.lastDisplayedEventKey !== latestEventKey)) {
            eventList.replaceChildren(...match.events.slice(-7).reverse().map((event) => {
                const item = document.createElement("p");
                const minute = document.createElement("strong");
                minute.textContent = event.minute === 0 ? "KICK-OFF" : `${event.minute}'`;
                const text = document.createElement("span");
                text.textContent = event.text;
                item.append(minute, text);
                return item;
            }));
            match.lastEventCount = match.events.length;
            match.lastDisplayedEventKey = latestEventKey;
        }
        const pause = $(".live-match [data-action='toggle-match-pause']");
        if (pause && match.minute < 90) pause.textContent = match.isPaused ? "Resume match" : "Pause match";
        const simulate = $(".live-match [data-action='simulate-match']");
        if (simulate) simulate.disabled = match.minute >= 90;
        const speed = $("#match-speed");
        if (speed) speed.value = String(match.simulationSpeed);
        const lineupKey = match.lineup.join("|");
        if (match.lastRenderedLineup !== lineupKey) {
            syncLiveMatchLineupControls(match);
            match.lastRenderedLineup = lineupKey;
        }
    }

    function syncLiveMatchLineupControls(match) {
        const outgoing = $("#sub-out");
        const incoming = $("#sub-in");
        if (!outgoing || !incoming) return;
        const selectedOut = outgoing.value;
        const selectedIn = incoming.value;
        outgoing.replaceChildren(...match.lineup.map((id) => career.players.find((player) => player.id === id))
            .filter(Boolean).map((player) => new Option(`Off: ${player.name}`, player.id)));
        incoming.replaceChildren(...career.players.filter((player) =>
            !match.lineup.includes(player.id) && !player.injured && !player.sentOffMatch)
            .map((player) => new Option(`On: ${player.name}`, player.id)));
        if ([...outgoing.options].some((option) => option.value === selectedOut)) outgoing.value = selectedOut;
        if ([...incoming.options].some((option) => option.value === selectedIn)) incoming.value = selectedIn;
        const substitute = $(".live-match [data-action='substitute']");
        if (substitute) {
            substitute.textContent = `Make substitution (${match.substitutions}/5)`;
            substitute.disabled = match.substitutions >= 5 || !incoming.options.length || match.minute >= 90;
        }
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, (character) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
        })[character]);
    }

    function bindPitchDragging(pitch) {
        let moving = null;
        pitch.addEventListener("pointerdown", (event) => {
            const marker = event.target.closest(".pitch-player.home-side");
            if (!marker) return;
            moving = marker;
            marker.setPointerCapture(event.pointerId);
        });
        pitch.addEventListener("pointermove", (event) => {
            if (!moving) return;
            const point = clampPitchPosition(pitch, moving, event.clientX, event.clientY);
            const { x, y } = point;
            moving.style.left = `${x}%`;
            moving.style.top = `${y}%`;
            career.activeMatch.positions[moving.dataset.playerId] = point;
            career.activeMatch.formationPositions[moving.dataset.playerId] = { ...point };
            career.tactics.positions[moving.dataset.playerId] = point;
        });
        pitch.addEventListener("pointerup", () => {
            if (!moving) return;
            moving = null;
            saveCareer(false);
        });
        pitch.addEventListener("pointercancel", () => { moving = null; });
    }

    function renderTransfersSection(section) {
        const market = Object.entries(CLUBS)
            .filter(([key]) => key !== career.clubKey)
            .flatMap(([clubKey, club]) => buildPlayerDatabase(clubKey).map((player) => ({
                ...player, sourceClubKey: clubKey, sourceClub: club.name
            })))
            .filter((player) => !career.transferHistory.some((deal) =>
                deal.playerId === player.id && (deal.type === "signed" && deal.active !== false || deal.type === "loan" && deal.active)));
        const tools = document.createElement("div");
        tools.className = "transfer-filters";
        const searchLabel = document.createElement("label");
        searchLabel.className = "squad-filter";
        searchLabel.textContent = "Search market";
        const search = document.createElement("input");
        search.type = "search";
        search.placeholder = "Player or club";
        search.id = "market-search";
        searchLabel.append(search);
        const positionLabel = makeSelectControl("Position", "market-position", ["All", "GK", "DEF", "MID", "FWD"], "All");
        tools.append(searchLabel, positionLabel);
        section.append(tools);
        const marketPanel = document.createElement("article");
        marketPanel.className = "panel";
        const count = document.createElement("p");
        count.className = "market-count";
        const wrap = document.createElement("div");
        wrap.className = "squad-table-wrap";
        const table = document.createElement("table");
        table.className = "squad-table transfer-table";
        table.innerHTML = "<thead><tr><th>POS</th><th>PLAYER</th><th>CLUB</th><th>OVR</th><th>EST. VALUE</th><th>WAGE £K/WK</th><th>DEAL</th><th>OFFER £M</th><th></th></tr></thead>";
        const body = document.createElement("tbody");
        table.append(body);
        wrap.append(table);
        marketPanel.append(count, wrap);
        section.append(marketPanel);
        const renderMarketRows = () => {
            const query = search.value.trim().toLowerCase();
            const position = $("#market-position").value;
            const matching = market.filter((player) => {
                const positionMatches = position === "All"
                    || (position === "DEF" && ["CB", "RB", "LB"].includes(player.position))
                    || (position === "MID" && ["DM", "CM", "AM"].includes(player.position))
                    || (position === "FWD" && ["RW", "LW", "ST"].includes(player.position))
                    || player.position === position;
                return positionMatches && (!query || `${player.name} ${player.sourceClub} ${player.position}`.toLowerCase().includes(query));
            }).slice(0, 50);
            count.textContent = `${matching.length} players shown · asking values and contract terms are game estimates. Transfer fees are in millions of pounds.`;
            body.replaceChildren(...matching.map((player) => {
                const row = document.createElement("tr");
                const values = [player.position, player.name, player.sourceClub, String(player.rating),
                    `£${Number(player.value).toFixed(1)}m · ${player.marketValueSource || "Game estimate"}`,
                    `£${Math.round(player.salary / 1000)}k`];
                values.forEach((value, index) => {
                    const cell = document.createElement("td");
                    if (index === 1) {
                        const sourceLink = document.createElement("a");
                        sourceLink.href = transfermarktSearchURL(player.name);
                        sourceLink.target = "_blank";
                        sourceLink.rel = "noopener noreferrer";
                        sourceLink.textContent = value;
                        cell.append(sourceLink);
                    } else {
                        cell.textContent = value;
                    }
                    row.append(cell);
                });
                const dealCell = document.createElement("td");
                const deal = document.createElement("select");
                deal.className = "market-deal-type";
                deal.setAttribute("aria-label", `Deal type for ${player.name}`);
                deal.add(new Option("Transfer", "transfer"));
                deal.add(new Option("Season loan", "loan"));
                dealCell.append(deal);
                const offerCell = document.createElement("td");
                const offer = document.createElement("input");
                offer.className = "market-offer";
                offer.type = "number";
                offer.min = "0.1";
                offer.step = "0.1";
                offer.value = Math.max(.1, Math.round(player.value * .9 * 10) / 10).toFixed(1);
                offer.setAttribute("aria-label", `Fee offer for ${player.name} in millions`);
                offerCell.append(offer);
                const actionCell = document.createElement("td");
                const submit = document.createElement("button");
                submit.className = "table-action";
                submit.type = "button";
                submit.dataset.marketPlayer = player.id;
                submit.textContent = "Offer";
                actionCell.append(submit);
                row.append(dealCell, offerCell, actionCell);
                return row;
            }));
        };
        search.addEventListener("input", renderMarketRows);
        positionLabel.querySelector("select").addEventListener("change", renderMarketRows);
        renderMarketRows();
        renderTransferHistory(section);
    }

    function scoutingCandidates() {
        return Object.entries(CLUBS)
            .filter(([clubKey]) => clubKey !== career.clubKey)
            .flatMap(([clubKey, club]) => buildPlayerDatabase(clubKey).map((player) => ({
                ...player, sourceClubKey: clubKey, sourceClub: club.name
            })))
            .filter((player) => !career.transferHistory.some((deal) =>
                deal.playerId === player.id && ((deal.type === "signed" && deal.active !== false) || (deal.type === "loan" && deal.active))));
    }

    function renderScoutingSection(section) {
        const scouting = career.scouting;
        const candidates = scoutingCandidates();
        const stats = document.createElement("div");
        stats.className = "section-grid scouting-stats";
        [
            ["Players in database", String(candidates.length)],
            ["Shortlisted", String(scouting.shortlist.length)],
            ["Reports in progress", `${scouting.assignments.length} / ${scoutingAssignmentLimit()}`],
            ["Completed reports", String(scouting.reports.length)]
        ].forEach(([label, value]) => {
            const item = document.createElement("div");
            item.className = "section-stat";
            const name = document.createElement("span");
            name.textContent = label;
            const amount = document.createElement("strong");
            amount.textContent = value;
            item.append(name, amount);
            stats.append(item);
        });
        section.append(stats);

        const tools = document.createElement("div");
        tools.className = "transfer-filters scouting-filters";
        const searchLabel = document.createElement("label");
        searchLabel.className = "squad-filter";
        searchLabel.textContent = "Search players or clubs";
        const search = document.createElement("input");
        search.type = "search";
        search.id = "scouting-search";
        search.placeholder = "Name or club";
        searchLabel.append(search);
        const positionLabel = makeSelectControl("Position", "scouting-position", ["All", "GK", "DEF", "MID", "FWD"], "All");
        tools.append(searchLabel, positionLabel);
        section.append(tools);

        const panel = document.createElement("article");
        panel.className = "panel";
        const instructions = document.createElement("p");
        instructions.className = "market-count";
        const reportCost = scoutingReportCost();
        const reportWeeks = scoutingWeeksRequired();
        instructions.textContent = `A report costs £${reportCost.toFixed(2)}m and takes ${reportWeeks} matchweek${reportWeeks === 1 ? "" : "s"}. Scout staff and network upgrades add capacity and reduce turnaround.`;
        const wrap = document.createElement("div");
        wrap.className = "squad-table-wrap";
        const table = document.createElement("table");
        table.className = "squad-table scouting-table";
        table.innerHTML = "<thead><tr><th>POS</th><th>PLAYER</th><th>CLUB</th><th>AGE</th><th>OVR</th><th>VALUE</th><th>SCOUT STATUS</th><th></th><th></th></tr></thead>";
        const body = document.createElement("tbody");
        table.append(body);
        wrap.append(table);
        panel.append(instructions, wrap);
        section.append(panel);

        const renderRows = () => {
            const query = search.value.trim().toLowerCase();
            const position = $("#scouting-position").value;
            const matching = candidates.filter((player) => {
                const positionMatches = position === "All"
                    || (position === "DEF" && ["CB", "RB", "LB"].includes(player.position))
                    || (position === "MID" && ["DM", "CM", "AM"].includes(player.position))
                    || (position === "FWD" && ["RW", "LW", "ST"].includes(player.position))
                    || player.position === position;
                return positionMatches && (!query || `${player.name} ${player.sourceClub} ${player.position}`.toLowerCase().includes(query));
            }).slice(0, 60);
            body.replaceChildren(...matching.map((player) => {
                const row = document.createElement("tr");
                [player.position, player.name, player.sourceClub, String(player.age), String(player.rating), `£${player.value}m`]
                    .forEach((value) => {
                        const cell = document.createElement("td");
                        cell.textContent = value;
                        row.append(cell);
                    });
                const assignment = scouting.assignments.find((entry) => entry.playerId === player.id);
                const report = scouting.reports.find((entry) => entry.playerId === player.id);
                const status = document.createElement("td");
                status.textContent = report ? "Report ready" : assignment ? `${assignment.weeksRemaining} week${assignment.weeksRemaining === 1 ? "" : "s"} left` : "Not scouted";
                row.append(status);
                const shortlistCell = document.createElement("td");
                const shortlistButton = document.createElement("button");
                shortlistButton.className = "table-action secondary-table-action";
                shortlistButton.type = "button";
                shortlistButton.dataset.action = "toggle-shortlist";
                shortlistButton.dataset.scoutPlayer = player.id;
                shortlistButton.textContent = scouting.shortlist.includes(player.id) ? "Shortlisted" : "Shortlist";
                shortlistCell.append(shortlistButton);
                row.append(shortlistCell);
                const scoutCell = document.createElement("td");
                const scoutButton = document.createElement("button");
                scoutButton.className = "table-action";
                scoutButton.type = "button";
                scoutButton.dataset.action = "assign-scout";
                scoutButton.dataset.scoutPlayer = player.id;
                scoutButton.textContent = report ? "Scouted" : assignment ? "In progress" : "Scout";
                scoutButton.disabled = Boolean(report || assignment || scouting.assignments.length >= scoutingAssignmentLimit() || career.activeMatch);
                scoutCell.append(scoutButton);
                row.append(scoutCell);
                return row;
            }));
        };
        search.addEventListener("input", renderRows);
        positionLabel.querySelector("select").addEventListener("change", renderRows);
        renderRows();

        const shortlistItems = document.createElement("div");
        shortlistItems.className = "timeline-list";
        const shortlist = scouting.shortlist.map((id) => candidates.find((candidate) => candidate.id === id)).filter(Boolean);
        if (shortlist.length) {
            shortlist.forEach((player) => {
                const row = document.createElement("div");
                row.className = "timeline-entry";
                const name = document.createElement("span");
                name.textContent = `${player.position} · ${player.sourceClub}`;
                const details = document.createElement("strong");
                details.textContent = `${player.name} · ${player.rating} OVR · £${player.value}m`;
                row.append(name, details);
                shortlistItems.append(row);
            });
        } else {
            const empty = document.createElement("p");
            empty.className = "empty-results";
            empty.textContent = "Shortlist players from the database to track your recruitment targets.";
            shortlistItems.append(empty);
        }
        section.append(makePanel("Recruitment shortlist", shortlistItems));

        const reports = document.createElement("div");
        reports.className = "scouting-report-list";
        scouting.reports.slice().reverse().forEach((report) => {
            const card = document.createElement("article");
            card.className = "panel scouting-report";
            const heading = document.createElement("div");
            heading.className = "scouting-report-heading";
            const name = document.createElement("h2");
            name.textContent = report.playerName;
            const label = document.createElement("span");
            label.className = "scouting-verdict";
            label.textContent = report.recommendation;
            heading.append(name, label);
            const summary = document.createElement("p");
            summary.textContent = `${report.position} · Age ${report.age} · ${report.sourceClub} · ${report.rating} OVR / ${report.potential} POT · estimated value £${report.value}m · £${Math.round(report.salary / 1000)}k/wk`;
            const attributes = document.createElement("p");
            const attributeSummary = Object.entries(report.attributes || {})
                .map(([attribute, value]) => `${attribute[0].toUpperCase()}${attribute.slice(1)} ${value}`)
                .join(" · ");
            attributes.textContent = `Attribute profile: ${attributeSummary || "Not available"}.`;
            const strengths = document.createElement("p");
            strengths.textContent = `Standout attributes: ${report.strengths.join(", ")}. Potential and valuations are game estimates.`;
            card.append(heading, summary, attributes, strengths);
            reports.append(card);
        });
        if (scouting.reports.length) section.append(makePanel("Completed scouting reports", reports));
    }

    function renderTransferHistory(section) {
        const entries = document.createElement("div");
        entries.className = "timeline-list";
        career.transferHistory.slice(-8).reverse().forEach((deal) => {
            const row = document.createElement("div");
            row.className = "timeline-entry";
            const date = document.createElement("span");
            date.textContent = deal.date;
            const details = document.createElement("strong");
            details.textContent = `${deal.player} · ${deal.type} · £${deal.fee.toFixed(1)}m`;
            row.append(date, details);
            entries.append(row);
        });
        if (!career.transferHistory.length) {
            const empty = document.createElement("p");
            empty.className = "empty-results";
            empty.textContent = "No transfer business completed in this career yet.";
            entries.append(empty);
        }
        section.append(makePanel("Transfer history", entries));
    }

    function renderFinancesSection(section) {
        const club = getClub(career.clubKey);
        const finance = career.finance;
        const wageBill = weeklyWageBill();
        const grid = document.createElement("div");
        grid.className = "section-grid";
        [
            ["Cash balance", `£${finance.balance.toFixed(1)}m`],
            ["Transfer budget", `£${career.transferBudget.toFixed(1)}m`],
            ["Weekly wage bill", `£${wageBill.toFixed(2)}m / £${career.wageBudget.toFixed(2)}m`],
            ["Board confidence", `${career.confidence}%`]
        ].forEach(([label, value]) => {
            const stat = document.createElement("div");
            stat.className = "section-stat";
            const name = document.createElement("span");
            name.textContent = label;
            const amount = document.createElement("strong");
            amount.textContent = value;
            stat.append(name, amount);
            grid.append(stat);
        });
        section.append(makePanel("Financial overview", grid));
        const accounts = document.createElement("div");
        accounts.className = "section-grid";
        [
            ["Commercial income", `£${finance.commercialIncome.toFixed(2)}m / week`],
            ["Last matchday income", `£${Math.max(0, finance.lastIncome - finance.commercialIncome).toFixed(2)}m`],
            ["Last week's outgoings", `£${finance.lastExpenses.toFixed(2)}m`],
            ["Operating costs", `£${finance.operatingCosts.toFixed(2)}m / week`]
        ].forEach(([label, value]) => {
            const stat = document.createElement("div");
            stat.className = "section-stat";
            stat.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
            accounts.append(stat);
        });
        section.append(makePanel("Income & expenditure", accounts));
        const controls = document.createElement("article");
        controls.className = "panel";
        const contractHeading = document.createElement("h2");
        contractHeading.textContent = "Player contract renewal";
        const contractControls = document.createElement("div");
        contractControls.className = "finance-controls";
        const playerSelect = document.createElement("select");
        playerSelect.id = "contract-player";
        career.players.forEach((player) => playerSelect.add(new Option(`${player.name} · £${Math.round(player.salary / 1000)}k/wk`, player.id)));
        const wageInput = document.createElement("input");
        wageInput.id = "contract-wage";
        wageInput.type = "number";
        wageInput.min = "1";
        wageInput.step = "1";
        wageInput.value = String(Math.ceil((career.players[0]?.salary || 1000) / 1000));
        wageInput.setAttribute("aria-label", "New weekly wage in thousands of pounds");
        const years = document.createElement("select");
        years.id = "contract-years";
        [1,2,3,4,5].forEach((year) => years.add(new Option(`${year} year${year === 1 ? "" : "s"}`, String(year))));
        const renew = document.createElement("button");
        renew.className = "primary-button";
        renew.type = "button";
        renew.dataset.action = "renew-contract";
        renew.textContent = "Offer new contract";
        contractControls.append(playerSelect, wageInput, years, renew);
        const contractMessage = document.createElement("p");
        contractMessage.id = "contract-message";
        contractMessage.className = "form-message";
        contractMessage.setAttribute("aria-live", "polite");
        contractMessage.textContent = "An offer must match or improve the player's current weekly wage.";
        controls.append(contractHeading, contractControls, contractMessage);
        section.append(controls);
        const salePanel = document.createElement("article");
        salePanel.className = "panel";
        const saleHeading = document.createElement("h2");
        saleHeading.textContent = "Negotiate a player sale";
        const saleControls = document.createElement("div");
        saleControls.className = "finance-controls sale-negotiation-controls";
        const salePlayer = document.createElement("select");
        salePlayer.id = "sale-player";
        salePlayer.disabled = Boolean(career.saleNegotiation);
        career.players.forEach((player) => salePlayer.add(new Option(
            `${player.name} · £${Number(player.value).toFixed(1)}m${player.marketValueEUR ? " · TM value" : " · estimate"}`,
            player.id
        )));
        const saleFee = document.createElement("input");
        saleFee.id = "sale-fee";
        saleFee.type = "number";
        saleFee.min = "0.1";
        saleFee.step = "0.1";
        saleFee.value = career.saleNegotiation
            ? String(career.saleNegotiation.askingPrice)
            : career.players[0] ? String(career.players[0].value) : "1";
        saleFee.setAttribute("aria-label", career.saleNegotiation
            ? "Counteroffer in millions of pounds" : "Asking price in millions of pounds");
        const negotiate = document.createElement("button");
        negotiate.className = "primary-button";
        negotiate.type = "button";
        negotiate.dataset.action = "negotiate-sale";
        negotiate.textContent = career.saleNegotiation ? "Send counteroffer" : "Invite a buyer";
        const accept = document.createElement("button");
        accept.className = "secondary-button";
        accept.type = "button";
        accept.dataset.action = "accept-sale-offer";
        accept.textContent = career.saleNegotiation
            ? `Accept £${career.saleNegotiation.currentOffer.toFixed(1)}m` : "Accept club offer";
        accept.disabled = !career.saleNegotiation;
        const endTalks = document.createElement("button");
        endTalks.className = "secondary-button";
        endTalks.type = "button";
        endTalks.dataset.action = "end-sale-negotiation";
        endTalks.textContent = "End talks";
        endTalks.disabled = !career.saleNegotiation;
        saleControls.append(salePlayer, saleFee, negotiate, accept, endTalks);
        const saleMessage = document.createElement("p");
        saleMessage.className = "form-message";
        saleMessage.id = "sale-negotiation-message";
        saleMessage.setAttribute("aria-live", "polite");
        saleMessage.textContent = career.saleNegotiation
            ? `${getClub(career.saleNegotiation.buyerClubKey).name} have offered £${career.saleNegotiation.currentOffer.toFixed(1)}m for ${career.saleNegotiation.playerName}. Player value: £${career.saleNegotiation.playerValue.toFixed(1)}m${career.saleNegotiation.playerMarketValueEUR ? ` (€${(career.saleNegotiation.playerMarketValueEUR / 1000000).toFixed(1)}m Transfermarkt)` : " (game estimate)"}.`
            : "Set an asking price, then invite a club to negotiate. Offers are capped against the player's current market value.";
        salePanel.append(saleHeading, saleControls, saleMessage);
        section.append(salePanel);
        section.append(makePhaseCard("Financial estimates", `${club.name}'s starting transfer and wage budgets are realistic gameplay estimates because clubs do not publish a fixed available transfer budget. Transfermarkt market values are estimates, not official transfer prices; fees update cash and the available transfer budget.`));
        renderTransferHistory(section);
    }

    function makePhaseCard(titleText, bodyText) {
        const card = document.createElement("article");
        card.className = "panel phase-card";
        const title = document.createElement("h2");
        title.textContent = titleText;
        const body = document.createElement("p");
        body.textContent = bodyText;
        card.append(title, body);
        return card;
    }

    function ensureLeagueTeams() {
        const club = getClub(career.clubKey);
        const current = career.table.find((team) => team.name === club.name);
        if (current) return current;
        const replacement = { name: club.name, short: club.short, rating: club.strength, played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 };
        career.table[0] = replacement;
        return replacement;
    }

    function userTeamStrength() {
        const club = getClub(career.clubKey);
        const starters = career.players.filter((player) => player.status === "Starting XI");
        if (!starters.length) return club.strength;
        const rating = starters.reduce((sum, player) => sum + player.rating, 0) / starters.length;
        const fitness = starters.reduce((sum, player) => sum + player.fitness, 0) / starters.length;
        const form = starters.reduce((sum, player) => sum + player.form, 0) / starters.length;
        return Math.max(45, Math.min(99, rating * .86 + fitness * .035 + form * .55));
    }

    function simulateGoals(expectedGoals) {
        const threshold = Math.exp(-expectedGoals);
        let probability = 1;
        let goals = 0;
        do {
            goals += 1;
            probability *= Math.random();
        } while (probability > threshold && goals < 7);
        return goals - 1;
    }

    function quickResult(home, away) {
        const homeRating = home.isUser ? userTeamStrength() : home.rating;
        const awayRating = away.isUser ? userTeamStrength() : away.rating;
        const homeExpected = Math.max(.25, Math.min(3.2, 1.35 + (homeRating - awayRating) * .045 + .18));
        const awayExpected = Math.max(.2, Math.min(3.0, 1.15 + (awayRating - homeRating) * .045));
        return [simulateGoals(homeExpected), simulateGoals(awayExpected)];
    }

    function refreshPlayerCondition(result, playedIds = null) {
        career.players.forEach((player) => {
            if (playedIds ? playedIds.includes(player.id) : player.status === "Starting XI") {
                player.fitness = Math.max(45, player.fitness - 8);
                player.morale = Math.max(25, Math.min(100, player.morale + (result === "W" ? 4 : result === "L" ? -3 : 1)));
                player.form = Math.max(1, Math.min(10, player.form + (result === "W" ? 1 : result === "L" ? -1 : 0)));
            } else {
                player.fitness = Math.min(100, player.fitness + 4);
            }
            if (player.injured) {
                player.injuryWeeks = Math.max(0, (player.injuryWeeks || 1) - 1);
                if (!player.injuryWeeks) player.injured = false;
            }
        });
    }

    function applyFixture(home, away, homeGoals, awayGoals) {
        home.played += 1;
        away.played += 1;
        home.goalsFor += homeGoals;
        home.goalsAgainst += awayGoals;
        away.goalsFor += awayGoals;
        away.goalsAgainst += homeGoals;
        if (homeGoals > awayGoals) {
            home.wins += 1;
            home.points += 3;
            away.losses += 1;
        } else if (awayGoals > homeGoals) {
            away.wins += 1;
            away.points += 3;
            home.losses += 1;
        } else {
            home.draws += 1;
            away.draws += 1;
            home.points += 1;
            away.points += 1;
        }
    }

    function advanceWeek() {
        if (!career) return;
        if (!career.activeMatch) startMatch();
        else showSection("matches");
    }

    function startMatch() {
        career.activeMatch = createMatchState();
        saveCareer(false);
        showSection("matches");
        notify("Matchday is under way. The live match starts at 1× speed.");
    }

    function simulateUpcomingMatch() {
        if (career.activeMatch) return notify("Finish the current match before simulating another fixture.");
        career.activeMatch = createMatchState();
        career.activeMatch.isPaused = true;
        saveCareer(false);
        simulateMatchToEnd();
    }

    function pendingUserCupFixture() {
        return career.cup?.status === "active"
            ? career.cup.fixtures.find((fixture) => !fixture.played && (fixture.home.isUser || fixture.away.isUser)) || null
            : null;
    }

    function startCupMatch() {
        if (career.activeMatch) return notify("Finish the current match before starting another fixture.");
        const fixture = pendingUserCupFixture();
        if (!fixture) return notify("There is no domestic cup tie waiting to be played.");
        career.activeMatch = createMatchState(fixture, "Domestic Cup");
        saveCareer(false);
        showSection("matches");
        notify(`${career.cup.stage}: ${fixture.home.name} vs ${fixture.away.name}.`);
    }

    function matchRating() {
        const match = career.activeMatch;
        const players = match.lineup.map((id) => career.players.find((player) => player.id === id)).filter(Boolean);
        if (!players.length) return 45;
        const average = (attribute) => players.reduce((sum, player) => sum + player[attribute], 0) / players.length;
        const mentality = match.tactics?.mentality || match.mentality;
        const mentalityModifier = ["Positive", "Attacking", "Very Attacking"].includes(mentality) ? 2
            : ["Defensive", "Very Defensive"].includes(mentality) ? -1 : mentality === "Cautious" ? -.4 : .4;
        const roleFit = players.reduce((sum, player, index) => {
            const slot = FORMATION_SLOTS[match.formation]?.[index] || player.position;
            const broadSlot = ["LB", "RB", "CB"].includes(slot) ? "DEF"
                : ["DM", "CM", "AM"].includes(slot) ? "MID"
                    : ["LW", "RW", "ST"].includes(slot) ? "FWD" : slot;
            const broadPosition = ["LB", "RB", "CB"].includes(player.position) ? "DEF"
                : ["DM", "CM", "AM"].includes(player.position) ? "MID"
                    : ["LW", "RW", "ST"].includes(player.position) ? "FWD" : player.position;
            const roleDutyBonus = player.duty === "Attack" && broadSlot === "FWD" ? .8
                : player.duty === "Defend" && broadSlot === "DEF" ? .8
                    : player.duty === "Support" && broadSlot === "MID" ? .6 : 0;
            const instruction = player.individualInstruction;
            const instructionBonus = ["Get In Behind", "Cut Inside", "Get Further Forward"].includes(instruction) && broadSlot === "FWD" ? .5
                : ["Hold Position", "Mark Tighter"].includes(instruction) && broadSlot === "DEF" ? .5
                    : instruction === "Take More Risks" && broadSlot === "MID" ? .35 : 0;
            const roleAttribute = ROLE_ATTRIBUTES[player.role];
            const roleExecution = roleAttribute ? (player[roleAttribute] - 70) * .03 : 0;
            return sum + (slot === player.position ? 2 : broadSlot === broadPosition ? 0 : -3)
                + roleDutyBonus + instructionBonus + roleExecution;
        }, 0) / players.length;
        const fatigue = Math.max(0, match.minute - 30) * .035;
        const tempoModifier = ["Higher", "Much Higher"].includes(match.tactics?.tempo) ? -.4
            : ["Lower", "Much Lower"].includes(match.tactics?.tempo) ? .35 : 0;
        const pressingModifier = ["Higher", "Much Higher"].includes(match.tactics?.pressing) ? -.3 : 0;
        const captain = match.tactics?.setPieces?.captain;
        return average("rating") * .50 + average("fitness") * .11 + average("physical") * .04 + average("morale") * .05
            + average("passing") * .08 + average("technique") * .08 + average("mental") * .04
            + average("pace") * .04 + average("defending") * .04 + roleFit + mentalityModifier
            + (players.some((player) => player.id === captain) ? .15 : 0)
            + tempoModifier + pressingModifier + (match.trainingBonus || 0) - fatigue;
    }

    function addMatchEvent(text) {
        const match = career.activeMatch;
        match.events.push({ minute: match.minute, text });
        match.events = match.events.slice(-24);
    }

    function recordPlayerGoal(scorer, assistable = false, assistingPlayers = []) {
        if (!scorer) return;
        scorer.goals = (scorer.goals || 0) + 1;
        if (!assistable || Math.random() >= .62) return;
        const assistants = assistingPlayers.filter((player) => player.id !== scorer.id && player.position !== "GK");
        if (!assistants.length) return;
        const assistant = assistants[Math.floor(Math.random() * assistants.length)];
        assistant.assists = (assistant.assists || 0) + 1;
    }

    function playMatchHighlight(render = true, advanceMinutes = null) {
        const match = career.activeMatch;
        if (!match || (match.minute >= 90 && advanceMinutes !== 0)) return;
        if (advanceMinutes === null) {
            match.minute = Math.min(90, match.minute + 4 + Math.floor(Math.random() * 8));
        }
        const userStrength = matchRating();
        const mentality = match.tactics?.mentality || match.mentality;
        const attackingMindset = ["Positive", "Attacking", "Very Attacking"].includes(mentality);
        const defensiveMindset = ["Cautious", "Defensive", "Very Defensive"].includes(mentality);
        const advantage = (userStrength - match.opponentRating) * .012 + (match.isHome ? .06 : -.03)
            + (attackingMindset ? .07 : defensiveMindset ? -.05 : 0)
            + (match.tactics?.tempo === "Much Higher" || match.tactics?.tempo === "Higher" ? .02 : 0)
            + (match.tactics?.transition === "Counter" ? .025 : 0)
            + (["Higher", "Much Higher"].includes(match.tactics?.pressing) ? .025 : 0)
            + (["Wide", "Very Wide"].includes(match.tactics?.attackingWidth) ? .01 : 0)
            + (match.tactics?.focusPlay === "Balanced" ? 0 : .006)
            + (match.tactics?.overlapLeft || match.tactics?.overlapRight || match.tactics?.underlap ? .012 : 0)
            + (match.tactics?.counterPress ? .012 : 0);
        const userAttacks = Math.random() < Math.max(.28, Math.min(.72, .5 + advantage));
        assignMatchCarrier(match, userAttacks ? "user" : "opponent");
        const stats = match.stats;
        if (userAttacks) stats.userPossession += 1 + Math.random() * 2;
        else stats.opponentPossession += 1 + Math.random() * 2;
        const attackers = match.lineup.map((id) => career.players.find((player) => player.id === id))
            .filter((player) => player && !player.injured && !player.sentOffMatch);
        const activePlayers = match.lineup.map((id) => career.players.find((player) => player.id === id)).filter(Boolean);
        const effortCost = .06
            + (["Higher", "Much Higher"].includes(match.tactics?.tempo) ? .1 : 0)
            + (["Higher", "Much Higher"].includes(match.tactics?.pressing) ? .1 : 0)
            + (match.tactics?.counterPress ? .05 : 0)
            + (match.tactics?.tackling === "Get Stuck In" ? .04 : 0);
        activePlayers.forEach((player) => { player.fitness = Math.max(35, player.fitness - effortCost); });
        const attackRoll = Math.random();
        let ballX = userAttacks ? 70 + Math.random() * 25 : 5 + Math.random() * 25;
        let ballY = 12 + Math.random() * 76;
        if (attackRoll < .2) {
            if (userAttacks) stats.userShots += 1;
            else stats.opponentShots += 1;
            const onTarget = Math.random() < .38 + (userAttacks ? (userStrength - match.opponentRating) * .003 : 0);
            if (onTarget) {
                if (userAttacks) stats.userOnTarget += 1;
                else stats.opponentOnTarget += 1;
            }
            const forwards = attackers.filter((player) => ["RW", "LW", "ST", "AM"].includes(player.position));
            const scorer = forwards.length ? forwards[Math.floor(Math.random() * forwards.length)]
                : attackers.length ? attackers[Math.floor(Math.random() * attackers.length)] : null;
            if (userAttacks && scorer) assignMatchCarrier(match, "user", scorer.id);
            const attackingStrength = userAttacks ? userStrength : match.opponentRating;
            const defendingStrength = userAttacks ? match.opponentRating : userStrength;
            const defensiveLineRisk = userAttacks || !["Higher", "Much Higher"].includes(match.tactics?.defensiveLine) ? 0 : .035;
            const defensiveWidth = !userAttacks && match.tactics?.defensiveWidth === "Narrow" ? .018 : 0;
            const goalChance = Math.max(.06, Math.min(.52, .16 + (attackingStrength - defendingStrength) * .006
                + (userAttacks && scorer ? (scorer.shooting - 70) * .003 : 0)
                + (userAttacks && attackingMindset ? .06 : 0)
                + (userAttacks && match.tactics?.finalThird === "Work Ball Into Box" ? .025 : 0)
                + (userAttacks && match.tactics?.passingDirectness === "Much More Direct" ? -.015 : 0)
                + defensiveLineRisk - defensiveWidth));
            if (onTarget && Math.random() < goalChance) {
                if (userAttacks) match.goalsFor += 1;
                else match.goalsAgainst += 1;
                if (userAttacks) recordPlayerGoal(scorer, true, attackers);
                addMatchEvent(userAttacks
                    ? `GOAL! ${scorer ? scorer.name : "Your side"} finds the net!`
                    : `Goal for ${match.opponent}. The keeper was beaten.`);
            } else {
                addMatchEvent(userAttacks
                    ? `${scorer ? scorer.name : "Your side"} tests the keeper, who makes the save.`
                    : `${match.opponent} get a shot away, but your goalkeeper keeps it out.`);
            }
        } else if (attackRoll < .34) {
            if (userAttacks) {
                stats.userShots += 1;
                addMatchEvent(`${attackers[Math.floor(Math.random() * Math.max(1, attackers.length))]?.name || "Your side"} shoots wide.`);
            } else {
                stats.opponentShots += 1;
                addMatchEvent(`${match.opponent} fire over the bar.`);
            }
        } else if (attackRoll < .46) {
            if (userAttacks) stats.userCorners += 1;
            else stats.opponentCorners += 1;
            ballX = userAttacks ? 92 : 8;
            if (userAttacks && Math.random() < .14) {
                stats.userShots += 1;
                const takerId = match.tactics?.setPieces?.[Math.random() < .5 ? "leftCorner" : "rightCorner"];
                const taker = career.players.find((player) => player.id === takerId);
                const target = attackers.find((player) => player.position === "ST")
                    || attackers.sort((a, b) => b.physical - a.physical)[0];
                if (taker && match.lineup.includes(taker.id)) assignMatchCarrier(match, "user", taker.id);
                const onTarget = Math.random() < .32;
                if (onTarget) stats.userOnTarget += 1;
                const scored = onTarget && Math.random() < .2
                    + (target ? (target.physical - 70) * .003 : 0)
                    + (taker ? (taker.passing - 70) * .001 : 0);
                if (scored) {
                    match.goalsFor += 1;
                    recordPlayerGoal(target, false);
                }
                addMatchEvent(`${taker ? taker.name : "Your corner taker"} swings it in${target ? ` for ${target.name}` : ""} — ${scored ? "GOAL!" : onTarget ? "the header is saved." : "the header goes wide."}`);
            } else {
                addMatchEvent(`${userAttacks ? "Your side" : match.opponent} win a corner.`);
            }
        } else if (attackRoll < .6) {
            const userFouled = userAttacks;
            if (userFouled) stats.opponentFouls += 1;
            else {
                stats.userFouls += 1;
                stats.userTackles += 1;
            }
            if (Math.random() < .08) {
                if (userFouled) stats.userPenalties += 1;
                else stats.opponentPenalties += 1;
                const penaltyId = match.tactics?.setPieces?.penalty;
                const penaltyScorer = userFouled
                    ? attackers.find((player) => player.id === penaltyId) || attackers.find((player) => player.position === "ST") || attackers[0]
                    : null;
                if (userFouled && penaltyScorer) assignMatchCarrier(match, "user", penaltyScorer.id);
                const converted = Math.random() < .76 + (penaltyScorer ? (penaltyScorer.shooting - 70) * .004 : 0);
                if (converted) {
                    if (userFouled) {
                        match.goalsFor += 1;
                        recordPlayerGoal(penaltyScorer, false);
                    }
                    else match.goalsAgainst += 1;
                }
                addMatchEvent(`${userFouled ? "Penalty to your side" : `Penalty to ${match.opponent}`} — ${converted ? "converted" : "saved!"}.`);
                match.ball = { x: userFouled ? 89 : 11, y: 50 };
                match.ballTarget = { ...match.ball };
                saveCareer(false);
                if (match.minute >= 90) finishMatch();
                else if (render) showSection("matches");
                return;
            }
            const card = Math.random() < .16 ? (Math.random() < .04 ? "red card" : "yellow card") : "free kick";
            if (card === "free kick" && userFouled && Math.random() < .12) {
                const kickerId = match.tactics?.setPieces?.freeKick;
                const kicker = career.players.find((player) => player.id === kickerId) || attackers.find((player) => player.position === "AM") || attackers[0];
                stats.userShots += 1;
                const onTarget = Math.random() < .34 + (kicker ? (kicker.technique - 70) * .003 : 0);
                if (onTarget) stats.userOnTarget += 1;
                const scored = onTarget && Math.random() < .15 + (kicker ? (kicker.shooting - 70) * .002 : 0);
                if (scored) {
                    match.goalsFor += 1;
                    recordPlayerGoal(kicker, false);
                }
                addMatchEvent(`${kicker ? kicker.name : "Your free-kick taker"} takes aim — ${scored ? "GOAL!" : onTarget ? "the keeper saves it." : "the effort sails over."}`);
                match.ball = { x: 87, y: 50 };
                match.ballTarget = { ...match.ball };
                saveCareer(false);
                if (match.minute >= 90) finishMatch();
                else if (render) showSection("matches");
                return;
            }
            if (card === "red card") {
                if (userFouled) {
                    match.opponentRating = Math.max(45, match.opponentRating - 4);
                    addMatchEvent(`${match.opponent} are reduced to ten players.`);
                } else {
                    const offender = attackers.find((player) => player.position === "CB" || player.position === "DM") || attackers[0];
                    if (offender) {
                        offender.sentOffMatch = true;
                        match.lineup = match.lineup.filter((id) => id !== offender.id);
                        $$(".live-match .pitch-player.home-side")
                            .find((marker) => marker.dataset.playerId === offender.id)?.remove();
                        delete match.positions[offender.id];
                        delete match.formationPositions[offender.id];
                        if (match.ballCarrierId === offender.id) assignMatchCarrier(match, "user");
                    }
                    addMatchEvent(`${offender ? offender.name : "Your side"} is shown a red card.`);
                }
            } else if (card.includes("card")) {
                addMatchEvent(`${match.opponent} are shown a ${card}.`);
            } else {
                addMatchEvent(`${userFouled ? "Your side" : match.opponent} concede a ${card}.`);
            }
        } else if (attackRoll < .67 + (match.tactics?.offsideTrap && ["Higher", "Much Higher"].includes(match.tactics?.defensiveLine) ? .06 : 0)) {
            if (userAttacks) stats.userOffsides += 1;
            else stats.opponentOffsides += 1;
            addMatchEvent(`${userAttacks ? "Your side" : match.opponent} are caught offside.`);
        } else if (attackRoll < .7 && userAttacks && attackers.length > 1) {
            const injured = attackers[Math.floor(Math.random() * attackers.length)];
            injured.injured = true;
            injured.injuryWeeks = 2;
            injured.fitness = Math.max(25, injured.fitness - 24);
            match.lineup = match.lineup.filter((id) => id !== injured.id);
            $$(".live-match .pitch-player.home-side")
                .find((marker) => marker.dataset.playerId === injured.id)?.remove();
            delete match.positions[injured.id];
            delete match.formationPositions[injured.id];
            if (match.ballCarrierId === injured.id) assignMatchCarrier(match, "user");
            addMatchEvent(`${injured.name} picks up a knock and has to leave the pitch.`);
        } else {
            if (userAttacks) stats.userPasses += 5 + Math.floor(Math.random() * 9);
            else {
                stats.userTackles += 1;
                if (Math.random() < .28) stats.userInterceptions += 1;
            }
            addMatchEvent(userAttacks ? "Patient build-up opens space down the flank." : `${match.opponent} move the ball through midfield.`);
            ballX = userAttacks ? 45 + Math.random() * 38 : 17 + Math.random() * 38;
        }
        match.ball = { x: ballX, y: ballY };
        match.ballTarget = { ...match.ball };
        if (match.minute >= 90) finishMatch();
        else if (render) {
            saveCareer(false);
            showSection("matches");
        }
    }

    function substitutePlayer() {
        const match = career.activeMatch;
        const outgoingId = $("#sub-out")?.value;
        const incomingId = $("#sub-in")?.value;
        const index = match ? match.lineup.indexOf(outgoingId) : -1;
        const outgoing = career.players.find((player) => player.id === outgoingId);
        const incoming = career.players.find((player) => player.id === incomingId);
        if (!match || match.minute >= 90 || match.substitutions >= 5 || index < 0 || !outgoing || !incoming || incoming.injured) {
            notify("That substitution is not available.");
            return;
        }
        const point = match.positions[outgoingId] || FORMATIONS[match.formation][index];
        match.lineup[index] = incomingId;
        match.playedIds.push(incomingId);
        match.positions[incomingId] = { ...point };
        match.formationPositions[incomingId] = { ...point };
        delete match.positions[outgoingId];
        delete match.formationPositions[outgoingId];
        if (match.ballCarrierId === outgoingId) assignMatchCarrier(match, match.possessionTeam, incomingId);
        outgoing.status = "Bench";
        incoming.status = "Starting XI";
        career.tactics.lineupIds = match.lineup.slice();
        career.tactics.positions[incomingId] = { ...point };
        delete career.tactics.positions[outgoingId];
        match.tactics.lineupIds = match.lineup.slice();
        match.substitutions += 1;
        addMatchEvent(`${incoming.name} replaces ${outgoing.name}.`);
        saveCareer(false);
        showSection("matches");
        notify(`${incoming.name} is on. ${match.substitutions} of 5 substitutions used.`);
    }

    function applyMatchFormation(formation, returnToTactics = false) {
        const match = career.activeMatch;
        if (!match || !FORMATIONS[formation]) return;
        match.formation = formation;
        career.tactics.formation = formation;
        match.lineup = orderPlayersForFormation(
            match.lineup.map((id) => career.players.find((player) => player.id === id)).filter(Boolean),
            formation
        ).map((player) => player.id);
        career.tactics.lineupIds = match.lineup.slice();
        match.positions = {};
        match.lineup.forEach((id, index) => {
            const point = FORMATIONS[formation][index];
            if (point) {
                match.positions[id] = { x: point[0], y: point[1] };
                match.formationPositions[id] = { x: point[0], y: point[1] };
                career.tactics.positions[id] = { x: point[0], y: point[1] };
            }
        });
        match.tactics = { ...career.tactics, setPieces: { ...career.tactics.setPieces } };
        saveCareer(false);
        showSection(returnToTactics ? "tactics" : "matches");
    }

    function finishMatch() {
        stopLiveMatchSimulation();
        const match = career.activeMatch;
        if (!match) return;
        if (match.competition === "Domestic Cup") {
            finishCupMatch();
            return;
        }
        const club = getClub(career.clubKey);
        const userTeam = ensureLeagueTeams();
        userTeam.isUser = true;
        userTeam.rating = userTeamStrength();
        const fixtures = getScheduledRound(career.week);
        fixtures.forEach((fixture) => {
            const isUserHome = fixture.home.name === club.name;
            const isUserAway = fixture.away.name === club.name;
            let homeGoals;
            let awayGoals;
            if (isUserHome || isUserAway) {
                homeGoals = isUserHome ? match.goalsFor : match.goalsAgainst;
                awayGoals = isUserHome ? match.goalsAgainst : match.goalsFor;
            } else {
                [homeGoals, awayGoals] = quickResult(fixture.home, fixture.away);
            }
            applyFixture(fixture.home, fixture.away, homeGoals, awayGoals);
            career.fixtureResults.push({
                season: career.season, week: career.week,
                home: fixture.home.name, away: fixture.away.name, homeGoals, awayGoals
            });
        });
        career.fixtureResults = career.fixtureResults.slice(-1000);
        const goalsFor = match.goalsFor;
        const goalsAgainst = match.goalsAgainst;
        const outcome = goalsFor > goalsAgainst ? "W" : goalsFor === goalsAgainst ? "D" : "L";
        const possessionTotal = match.stats.userPossession + match.stats.opponentPossession;
        const result = {
            opponent: match.opponent,
            home: match.isHome,
            goalsFor,
            goalsAgainst,
            outcome,
            date: currentDate().toLocaleDateString(undefined, { day: "numeric", month: "short" }),
            shots: match.stats.userShots,
            shotsAgainst: match.stats.opponentShots,
            possession: possessionTotal ? Math.round(match.stats.userPossession / possessionTotal * 100) : 50,
            formation: match.formation
        };
        career.results.push(result);
        career.results = career.results.slice(-20);
        career.lastMatchReport = result;
        career.week += 1;
        const completedScoutReports = advanceScoutingAssignments();
        career.players.forEach((player) => { player.sentOffMatch = false; });
        const nextLineup = match.lineup.map((id) => career.players.find((player) => player.id === id))
            .filter((player) => player && !player.injured);
        career.players.filter((player) => !player.injured && !nextLineup.some((selected) => selected.id === player.id))
            .sort((a, b) => b.rating - a.rating)
            .slice(0, Math.max(0, 11 - nextLineup.length))
            .forEach((player) => nextLineup.push(player));
        career.tactics.lineupIds = orderPlayersForFormation(nextLineup, career.tactics.formation)
            .slice(0, 11).map((player) => player.id);
        career.players.forEach((player) => {
            if (career.tactics.lineupIds.includes(player.id)) player.status = "Starting XI";
            else if (player.status === "Starting XI") player.status = "Bench";
        });
        career.tactics.positions = { ...career.tactics.positions, ...match.positions };
        career.tactics.lineupIds.forEach((id, index) => {
            if (!career.tactics.positions[id]) {
                const point = FORMATIONS[career.tactics.formation][index];
                career.tactics.positions[id] = { x: point[0], y: point[1] };
            }
        });
        refreshPlayerCondition(outcome, match.playedIds);
        let seasonUpdate = "";
        const seasonLength = (career.table.length - 1) * 2;
        if (career.week >= seasonLength) {
            const finalStandings = sortedTable();
            const champion = finalStandings[0];
            const finalUserPosition = finalStandings.find((team) => team.isUser).position;
            const topScorer = career.players.filter((player) => player.goals)
                .sort((a, b) => b.goals - a.goals || b.assists - a.assists)[0];
            career.history.push({
                season: career.season,
                champion: champion.name,
                userPosition: finalUserPosition,
                points: userTeam.points,
                topScorer: topScorer ? `${topScorer.name} (${topScorer.goals})` : "No recorded scorer",
                cupChampion: career.cup.champion || "Not completed"
            });
            career.history = career.history.slice(-10);
            const objective = career.clubManagement.objective;
            const objectiveMet = objective === "Win the league" ? finalUserPosition === 1
                : objective === "Challenge for the title" ? finalUserPosition <= 2
                    : objective === "Qualify for Europe" ? finalUserPosition <= 4
                        : objective === "Finish in top half" ? finalUserPosition <= Math.ceil(finalStandings.length / 2)
                            : career.clubManagement.developmentPoints >= 3;
            career.confidence = Math.max(0, Math.min(100, career.confidence + (objectiveMet ? 6 : -6)));
            const objectiveUpdate = objectiveMet
                ? ` The board is pleased: ${objective.toLowerCase()} achieved.`
                : ` The board is disappointed: ${objective.toLowerCase()} not achieved.`;
            const completedSeason = career.season;
            career.players = career.players.filter((player) => {
                if (player.loanUntilSeason !== completedSeason) return true;
                const deal = career.transferHistory.find((entry) => entry.playerId === player.loanSourceId && entry.type === "loan" && entry.active);
                if (deal) deal.active = false;
                return false;
            });
            career.season += 1;
            career.week = 0;
            career.table = getLeagueTable(career.clubKey);
            career.fixtureResults = [];
            career.cup = createDomesticCup(career.table, career.clubKey, career.season);
            career.players.forEach((player) => {
                player.age += 1;
                player.fitness = Math.min(100, player.fitness + 18);
                if (player.age < 24 && player.rating < player.potential) player.rating += 1;
                player.goals = 0;
                player.assists = 0;
                player.lastTrainingWeek = -1;
                if (player.injured) {
                    player.injured = false;
                    player.injuryWeeks = 0;
                }
            });
            career.training.lastSessionWeek = -1;
            career.training.matchPrepWeek = -1;
            career.clubManagement.developmentPoints = 0;
            seasonUpdate = ` ${champion.name} won the ${club.league}; a new season begins.${objectiveUpdate}`;
        }
        if (outcome === "W") {
            career.confidence = Math.min(100, career.confidence + 3);
            career.transferBudget += 1.2;
        } else if (outcome === "L") {
            career.confidence = Math.max(0, career.confidence - 3);
        } else {
            career.transferBudget += .4;
        }
        const stadiumMultiplier = 1 + (career.clubManagement.facilities.stadium - 1) * .08;
        const matchdayIncome = match.isHome ? 2.4 * stadiumMultiplier : .35;
        career.finance.lastIncome = career.finance.commercialIncome + matchdayIncome;
        career.finance.lastExpenses = weeklyWageBill() + career.finance.operatingCosts;
        career.finance.balance = Math.round((career.finance.balance + career.finance.lastIncome - career.finance.lastExpenses) * 100) / 100;
        career.inbox = Math.min(9, career.inbox + 1);
        career.news.unshift({
            icon: outcome === "W" ? "↗" : outcome === "D" ? "◷" : "!",
            title: `${outcome === "W" ? "A win" : outcome === "D" ? "Points shared" : "A difficult result"} against ${match.opponent}`,
            detail: `Full-time: ${goalsFor}–${goalsAgainst}. Board confidence is now ${career.confidence}%.`,
            time: "Just now"
        });
        if (seasonUpdate) career.news.unshift({ icon: "★", title: `Season ${career.season - 1} complete`, detail: seasonUpdate.trim(), time: "Season end" });
        career.news = career.news.slice(0, 6);
        career.activeMatch = null;
        saveCareer(false);
        renderDashboard();
        showSection("matches");
        const outcomeText = outcome === "W" ? "Victory" : outcome === "D" ? "A draw" : "Defeat";
        const scoutUpdate = completedScoutReports.length
            ? ` Scouting report ready: ${completedScoutReports.join(", ")}.`
            : "";
        notify(`${outcomeText} · ${club.name} ${goalsFor}–${goalsAgainst} ${match.opponent}.${seasonUpdate}${scoutUpdate}`);
    }

    function finishCupMatch() {
        stopLiveMatchSimulation();
        const match = career.activeMatch;
        const fixture = pendingUserCupFixture();
        if (!match || !fixture) return notify("The cup tie could not be found in the saved bracket.");
        const homeGoals = match.isHome ? match.goalsFor : match.goalsAgainst;
        const awayGoals = match.isHome ? match.goalsAgainst : match.goalsFor;
        const stage = career.cup.stage;
        const winner = resolveCupTie(fixture, homeGoals, awayGoals);
        const userWon = Boolean(winner.isUser);
        const outcome = userWon ? "W" : "L";
        advanceDomesticCup(career.cup);
        career.players.forEach((player) => {
            if (match.playedIds.includes(player.id)) {
                player.fitness = Math.max(45, player.fitness - 8);
                player.morale = Math.max(25, Math.min(100, player.morale + (outcome === "W" ? 3 : -2)));
                player.form = Math.max(1, Math.min(10, player.form + (outcome === "W" ? 1 : -1)));
            } else if (!player.injured) {
                player.fitness = Math.min(100, player.fitness + 2);
            }
        });
        const matchdayIncome = match.isHome ? 1.1 * (1 + (career.clubManagement.facilities.stadium - 1) * .08) : .15;
        career.finance.balance = Math.round((career.finance.balance + matchdayIncome) * 100) / 100;
        let prizeMessage = "";
        if (career.cup.status === "complete" && career.cup.champion === getClub(career.clubKey).name) {
            career.transferBudget += 4;
            career.finance.balance = Math.round((career.finance.balance + 5) * 100) / 100;
            prizeMessage = " The club receives £5m in prize money and £4m is added to the transfer budget.";
        }
        career.inbox = Math.min(9, career.inbox + 1);
        career.news.unshift({
            icon: userWon ? "★" : "!",
            title: userWon ? `${stage} cup tie won` : "Domestic cup exit",
            detail: `${match.goalsFor}–${match.goalsAgainst} against ${match.opponent}.`,
            time: "Just now"
        });
        career.news = career.news.slice(0, 6);
        career.activeMatch = null;
        saveCareer(false);
        renderDashboard();
        showSection("competitions");
        notify(`${userWon ? "Cup tie won" : "Eliminated"} · ${getClub(career.clubKey).name} ${match.goalsFor}–${match.goalsAgainst} ${match.opponent}.${prizeMessage}`);
    }

    function simulateMatchToEnd() {
        if (!career.activeMatch) return;
        stopLiveMatchSimulation();
        while (career.activeMatch && career.activeMatch.minute < 90) playMatchHighlight(false);
    }

    function findMarketPlayer(playerId) {
        for (const [clubKey] of Object.entries(CLUBS)) {
            if (clubKey === career.clubKey) continue;
            const player = buildPlayerDatabase(clubKey).find((candidate) => candidate.id === playerId);
            if (player) return { player, clubKey };
        }
        return null;
    }

    function scoutingAssignmentLimit() {
        return 1 + career.clubManagement.facilities.scouting + career.clubManagement.staff.scout;
    }

    function scoutingReportCost() {
        return Math.max(.05, .2 - career.clubManagement.facilities.scouting * .05);
    }

    function scoutingWeeksRequired() {
        return career.clubManagement.facilities.scouting >= 4 ? 1 : 2;
    }

    function assignScout(playerId) {
        const candidate = scoutingCandidates().find((player) => player.id === playerId);
        if (!candidate || career.activeMatch) return notify("That scouting assignment cannot be made right now.");
        if (career.scouting.assignments.some((assignment) => assignment.playerId === playerId)
            || career.scouting.reports.some((report) => report.playerId === playerId)) {
            return notify(`${candidate.name} already has an active or completed report.`);
        }
        if (career.scouting.assignments.length >= scoutingAssignmentLimit()) return notify("All scouts are currently assigned.");
        const reportCost = scoutingReportCost();
        if (career.finance.balance < reportCost) return notify("There is not enough cash available to commission this report.");
        career.finance.balance = Math.round((career.finance.balance - reportCost) * 100) / 100;
        career.scouting.assignments.push({
            playerId: candidate.id,
            playerName: candidate.name,
            sourceClub: candidate.sourceClub,
            position: candidate.position,
            age: candidate.age,
            rating: candidate.rating,
            potential: candidate.potential,
            value: candidate.value,
            salary: candidate.salary,
            weeksRemaining: scoutingWeeksRequired(),
            attributes: ["pace", "shooting", "passing", "dribbling", "defending", "physical", "technique", "mental"]
                .reduce((values, attribute) => ({ ...values, [attribute]: candidate[attribute] }), {})
        });
        saveCareer(false);
        renderDashboard();
        showSection("scouting");
        notify(`Scout assigned to ${candidate.name}. Report due in two matchweeks.`);
    }

    function advanceScoutingAssignments() {
        const completed = [];
        career.scouting.assignments = career.scouting.assignments.filter((assignment) => {
            assignment.weeksRemaining -= 1;
            if (assignment.weeksRemaining > 0) return true;
            const strengths = Object.entries(assignment.attributes)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 2)
                .map(([attribute, value]) => `${attribute[0].toUpperCase()}${attribute.slice(1)} ${value}`);
            const recommendation = assignment.age < 24 && assignment.potential - assignment.rating >= 8
                ? "High-upside prospect"
                : assignment.rating >= 84 ? "First-team quality"
                    : assignment.rating >= 76 ? "Squad option" : "Development target";
            career.scouting.reports.push({
                playerId: assignment.playerId,
                playerName: assignment.playerName,
                sourceClub: assignment.sourceClub,
                position: assignment.position,
                age: assignment.age,
                rating: assignment.rating,
                potential: assignment.potential,
                value: assignment.value,
                salary: assignment.salary,
                attributes: assignment.attributes,
                strengths,
                recommendation,
                season: career.season,
                week: career.week
            });
            completed.push(assignment.playerName);
            return false;
        });
        if (completed.length) {
            career.inbox = Math.min(9, career.inbox + completed.length);
            career.news.unshift({
                icon: "⌕",
                title: `${completed.length} scouting report${completed.length === 1 ? "" : "s"} ready`,
                detail: completed.join(", "),
                time: "Just now"
            });
        }
        return completed;
    }

    function toggleShortlist(playerId) {
        const candidate = scoutingCandidates().find((player) => player.id === playerId);
        if (!candidate) return notify("That player is no longer available to shortlist.");
        const shortlist = career.scouting.shortlist;
        const existingIndex = shortlist.indexOf(playerId);
        if (existingIndex >= 0) shortlist.splice(existingIndex, 1);
        else shortlist.push(playerId);
        saveCareer(false);
        showSection("scouting");
    }

    function makeTransferOffer(playerId, dealType, fee) {
        const marketTarget = findMarketPlayer(playerId);
        if (!marketTarget || !["transfer", "loan"].includes(dealType) || career.activeMatch) return notify("That offer cannot be made right now.");
        const { player, clubKey } = marketTarget;
        if (career.players.length >= INITIAL_SQUAD_SIZE) return notify(`Your squad is at the ${INITIAL_SQUAD_SIZE}-player limit. Sell or release a player first.`);
        if (career.transferHistory.some((deal) => deal.playerId === playerId && (deal.type === "signed" || deal.type === "loan" && deal.active))) {
            return notify(`${player.name} is no longer available.`);
        }
        const minimumFee = player.value * (dealType === "loan" ? .08 : .82);
        const actualFee = dealType === "loan" ? Math.max(.1, fee * .1) : fee;
        const weeklySalary = Math.round(player.salary * (dealType === "loan" ? .75 : 1));
        if (!Number.isFinite(fee) || fee < minimumFee) return notify(`The club rejected the offer. Try at least £${minimumFee.toFixed(1)}m.`);
        if (actualFee > career.transferBudget || actualFee > career.finance.balance) return notify("The club cannot afford that fee within the available budgets.");
        if (weeklyWageBill() + weeklySalary / 1000000 > career.wageBudget) return notify("That contract would exceed the available weekly wage budget.");
        const clone = {
            ...player,
            id: `deal-${career.season}-${career.week}-${career.transferHistory.length}-${player.id}`,
            sourceClubKey: clubKey,
            status: "Reserves",
            salary: weeklySalary,
            contractYears: dealType === "loan" ? 1 : 4,
            fitness: 100,
            morale: 72,
            form: 6,
            trainingFocus: "Balanced",
            loanSourceId: playerId,
            loanUntilSeason: dealType === "loan" ? career.season : null
        };
        career.players.push(clone);
        career.transferBudget = Math.round((career.transferBudget - actualFee) * 100) / 100;
        career.finance.balance = Math.round((career.finance.balance - actualFee) * 100) / 100;
        const club = getClub(clubKey);
        career.transferHistory.push({
            playerId,
            player: player.name,
            from: club.name,
            type: dealType === "loan" ? "loan" : "signed",
            active: dealType === "loan",
            fee: actualFee,
            date: `Season ${career.season}, week ${career.week + 1}`
        });
        career.scouting.shortlist = career.scouting.shortlist.filter((id) => id !== playerId);
        saveCareer(false);
        renderDashboard();
        showSection("transfers");
        notify(`${player.name} ${dealType === "loan" ? "joined on loan" : "signed"} from ${club.name} for £${actualFee.toFixed(1)}m.`);
    }

    function renewPlayerContract() {
        const player = career.players.find((candidate) => candidate.id === $("#contract-player")?.value);
        const wageOffer = Number($("#contract-wage")?.value) * 1000;
        const years = Number($("#contract-years")?.value);
        const message = $("#contract-message");
        if (!player || !Number.isFinite(wageOffer) || wageOffer < player.salary || !Number.isInteger(years) || years < 1 || years > 5) {
            message.textContent = "The player expects at least their current wage; choose a contract of 1–5 years.";
            message.classList.add("is-error");
            return;
        }
        if (weeklyWageBill() - player.salary / 1000000 + wageOffer / 1000000 > career.wageBudget) {
            message.textContent = "That wage offer exceeds the club's weekly wage budget.";
            message.classList.add("is-error");
            return;
        }
        player.salary = Math.round(wageOffer);
        player.contractYears = years;
        career.transferHistory.push({
            playerId: player.id, player: player.name, from: getClub(career.clubKey).name,
            type: "renewal", fee: 0, date: `Season ${career.season}, week ${career.week + 1}`
        });
        saveCareer(false);
        renderDashboard();
        showSection("finances");
        $("#contract-message").textContent = `${player.name} accepted a ${years}-year deal at £${Math.round(wageOffer / 1000)}k per week.`;
        notify(`${player.name}'s contract has been renewed.`);
    }

    function negotiatePlayerSale() {
        if (career.saleNegotiation) return counterSaleOffer();
        const player = career.players.find((candidate) => candidate.id === $("#sale-player")?.value);
        const askingPrice = Number($("#sale-fee")?.value);
        if (!player || career.activeMatch) return notify("A player sale cannot be negotiated during a match.");
        if (career.tactics.lineupIds.includes(player.id)) return notify("Remove the player from the tactical starting XI before negotiating a sale.");
        if (career.players.length <= 11) return notify("Keep at least 11 players in the squad.");
        if (!Number.isFinite(askingPrice) || askingPrice < player.value * .7 || askingPrice > player.value * 1.5) {
            return notify(`Set an asking price between £${(player.value * .7).toFixed(1)}m and £${(player.value * 1.5).toFixed(1)}m, based on the player's market value.`);
        }
        const buyers = Object.entries(CLUBS)
            .filter(([key, club]) => key !== career.clubKey && club.budget >= player.value * .7)
            .sort((a, b) => b[1].budget - a[1].budget);
        if (!buyers.length) return notify("No club has the budget to open negotiations for this player right now.");
        const buyerIndex = Math.floor(Math.random() * Math.min(4, buyers.length));
        const [buyerClubKey, buyer] = buyers[buyerIndex];
        const buyerMultiplier = player.age < 24 ? 1.18 : player.age < 30 ? 1.08 : .96;
        const buyerCeiling = Math.round(Math.min(player.value * buyerMultiplier, buyer.budget) * 10) / 10;
        const openingOffer = Math.round(Math.min(askingPrice, Math.max(player.value * .7, buyerCeiling * .82)) * 10) / 10;
        career.saleNegotiation = {
            playerId: player.id,
            playerName: player.name,
            playerValue: player.value,
            playerMarketValueEUR: player.marketValueEUR || null,
            buyerClubKey,
            currentOffer: openingOffer,
            buyerCeiling,
            askingPrice,
            counterRounds: 0
        };
        saveCareer(false);
        showSection("finances");
        notify(`${buyer.name} opened talks with an offer of £${openingOffer.toFixed(1)}m.`);
    }

    function counterSaleOffer() {
        const negotiation = career.saleNegotiation;
        const counter = Number($("#sale-fee")?.value);
        if (!negotiation || career.activeMatch) return notify("There is no active player-sale negotiation.");
        if (!Number.isFinite(counter) || counter <= negotiation.currentOffer || counter > negotiation.playerValue * 1.5) {
            return notify(`Your counter must be above £${negotiation.currentOffer.toFixed(1)}m and no more than 150% of the player's value.`);
        }
        if (counter <= negotiation.buyerCeiling) {
            negotiation.currentOffer = Math.round(counter * 10) / 10;
            acceptSaleOffer();
            return;
        }
        if (negotiation.counterRounds > 0) {
            career.saleNegotiation = null;
            saveCareer(false);
            showSection("finances");
            notify(`${getClub(negotiation.buyerClubKey).name} ended negotiations after the counteroffer exceeded their budget.`);
            return;
        }
        negotiation.currentOffer = negotiation.buyerCeiling;
        negotiation.counterRounds += 1;
        saveCareer(false);
        showSection("finances");
        notify(`${getClub(negotiation.buyerClubKey).name} cannot meet that figure and has made a final offer of £${negotiation.currentOffer.toFixed(1)}m.`);
    }

    function acceptSaleOffer() {
        const negotiation = career.saleNegotiation;
        const player = career.players.find((candidate) => candidate.id === negotiation?.playerId);
        if (!negotiation || !player || career.activeMatch) return notify("The player or buyer could not be found; the sale was not completed.");
        if (career.tactics.lineupIds.includes(player.id)) return notify("Remove the player from the tactical starting XI before accepting a sale.");
        if (career.players.length <= 11) return notify("Keep at least 11 players in the squad.");
        if (negotiation.currentOffer < player.value * .7
            || negotiation.currentOffer > negotiation.buyerCeiling
            || negotiation.currentOffer > getClub(negotiation.buyerClubKey).budget) {
            return notify("That offer falls outside the player's market value or the buyer's budget.");
        }
        const fee = negotiation.currentOffer;
        career.players = career.players.filter((candidate) => candidate.id !== player.id);
        delete career.tactics.positions[player.id];
        const defaultSetPieces = createTacticsState(career.players).setPieces;
        Object.keys(career.tactics.setPieces).forEach((key) => {
            if (career.tactics.setPieces[key] === player.id) career.tactics.setPieces[key] = defaultSetPieces[key];
        });
        career.transferBudget = Math.round((career.transferBudget + fee) * 100) / 100;
        career.finance.balance = Math.round((career.finance.balance + fee) * 100) / 100;
        career.transferHistory.push({
            playerId: player.id, player: player.name, from: getClub(career.clubKey).name,
            to: getClub(negotiation.buyerClubKey).name,
            type: "sold", fee, date: `Season ${career.season}, week ${career.week + 1}`
        });
        career.saleNegotiation = null;
        saveCareer(false);
        renderDashboard();
        showSection("finances");
        notify(`${player.name} sold to ${getClub(negotiation.buyerClubKey).name} for £${fee.toFixed(1)}m.`);
    }

    function endSaleNegotiation() {
        if (!career.saleNegotiation) return;
        const buyer = getClub(career.saleNegotiation.buyerClubKey).name;
        career.saleNegotiation = null;
        saveCareer(false);
        showSection("finances");
        notify(`Negotiations with ${buyer} ended.`);
    }

    function notify(message) {
        const toast = $("#toast");
        toast.textContent = message;
        toast.classList.add("is-visible");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
    }

    function openClubInfo() {
        const club = getClub(career.clubKey);
        $("#info-title").textContent = club.name;
        const content = $("#info-content");
        content.replaceChildren();
        const lines = [
            `${club.name} compete in the ${club.league}.`,
            `Home ground: ${club.ground} (${club.capacity} seats).`,
            `The board's stated objective is to ${club.expectation.toLowerCase()}.`,
            `Current transfer budget: £${career.transferBudget.toFixed(1)}m. Starting budgets are gameplay estimates because clubs do not publish fixed available transfer-budget figures. Player values are Transfermarkt estimates when entered, otherwise game estimates.`
        ];
        lines.forEach((line) => {
            const paragraph = document.createElement("p");
            paragraph.textContent = line;
            content.append(paragraph);
        });
        $("#info-dialog").showModal();
    }

    function handleAction(action, actionButton = null) {
        if (action === "new-career") {
            $("#setup-message").textContent = "";
            showMenuScreen("setup");
        } else if (action === "main-menu") {
            showMenuScreen("menu");
        } else if (action === "load-career") {
            openLoadDialog();
        } else if (action === "settings") {
            $("#settings-dialog").showModal();
        } else if (action === "save-career") {
            saveCareer();
        } else if (action === "continue-week") {
            advanceWeek();
        } else if (action === "start-match") {
            startMatch();
        } else if (action === "simulate-upcoming-match") {
            simulateUpcomingMatch();
        } else if (action === "start-cup-match") {
            startCupMatch();
        } else if (action === "match-highlight") {
            playMatchHighlight();
        } else if (action === "toggle-match-pause") {
            const match = career.activeMatch;
            if (!match || match.minute >= 90) return;
            match.isPaused = !match.isPaused;
            if (match.isPaused) stopLiveMatchSimulation();
            else {
                matchLastTickAt = performance.now();
                startLiveMatchSimulation();
            }
            saveCareer(false);
            syncLiveMatchDisplay(match);
        } else if (action === "simulate-match") {
            simulateMatchToEnd();
        } else if (action === "substitute") {
            substitutePlayer();
        } else if (action === "renew-contract") {
            renewPlayerContract();
        } else if (action === "negotiate-sale") {
            negotiatePlayerSale();
        } else if (action === "accept-sale-offer") {
            acceptSaleOffer();
        } else if (action === "end-sale-negotiation") {
            endSaleNegotiation();
        } else if (action === "save-market-value") {
            saveTransfermarktValue(actionButton?.dataset.playerId);
        } else if (action === "assign-scout") {
            assignScout(actionButton?.dataset.scoutPlayer);
        } else if (action === "toggle-shortlist") {
            toggleShortlist(actionButton?.dataset.scoutPlayer);
        } else if (action === "team-training") {
            runTeamTraining();
        } else if (action === "upgrade-facility") {
            upgradeFacility(actionButton?.dataset.facility);
        } else if (action === "hire-staff") {
            hireStaff(actionButton?.dataset.staffRole);
        } else if (action === "club-info") {
            openClubInfo();
        }
    }

    function bindEvents() {
        document.addEventListener("click", (event) => {
            const actionButton = event.target.closest("[data-action]");
            if (actionButton && !actionButton.disabled) handleAction(actionButton.dataset.action, actionButton);
            const pageButton = event.target.closest("[data-page]");
            if (!actionButton && pageButton && career) showSection(pageButton.dataset.page);
            const playerButton = event.target.closest(".player-name-button[data-player-id]");
            if (playerButton && career) showPlayerProfile(playerButton.dataset.playerId);
            const lineupSelect = event.target.closest("[data-lineup-slot]");
            if (lineupSelect && career) setLineupSlot(Number(lineupSelect.dataset.lineupSlot), lineupSelect.value);
            if (event.target.closest(".train-player-button") && career) trainPlayer();
            const marketButton = event.target.closest("[data-market-player]");
            if (marketButton && career) {
                const row = marketButton.closest("tr");
                const dealType = row.querySelector(".market-deal-type").value;
                const offer = Number(row.querySelector(".market-offer").value);
                makeTransferOffer(marketButton.dataset.marketPlayer, dealType, offer);
            }
        });
        document.addEventListener("change", (event) => {
            if (!career) return;
            if (event.target.dataset.tacticSetting) {
                const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
                updateTactic(event.target.dataset.tacticSetting, value);
            }
            if (event.target.id === "match-speed" && career.activeMatch) {
                const speed = Number(event.target.value);
                if ([1, 2, 4].includes(speed)) {
                    career.activeMatch.simulationSpeed = speed;
                    matchLastTickAt = performance.now();
                    saveCareer(false);
                }
            }
            if (event.target.id === "team-training-focus" && TRAINING_FOCUSES.includes(event.target.value)) {
                career.training.focus = event.target.value;
                saveCareer(false);
                showSection("training");
            }
            if (event.target.id === "team-training-intensity" && TRAINING_INTENSITIES.includes(event.target.value)) {
                career.training.intensity = event.target.value;
                saveCareer(false);
                showSection("training");
            }
            if (event.target.id === "club-objective-select" && CLUB_OBJECTIVES.includes(event.target.value)) {
                career.clubManagement.objective = event.target.value;
                saveCareer(false);
                showSection("club-management");
                notify(`Board objective updated: ${event.target.value}.`);
            }
            if (event.target.matches(".tactic-role-select")) setPlayerRole(event.target.dataset.playerId, event.target.value);
            if (event.target.matches(".tactic-duty-select")) setPlayerDuty(event.target.dataset.playerId, event.target.value);
            if (event.target.matches(".tactic-individual-select")) setPlayerInstruction(event.target.dataset.playerId, event.target.value);
            if (event.target.id === "contract-player") {
                const player = career.players.find((candidate) => candidate.id === event.target.value);
                if (player) $("#contract-wage").value = String(Math.ceil(player.salary / 1000));
            }
            if (event.target.id === "sale-player") {
                const player = career.players.find((candidate) => candidate.id === event.target.value);
                if (player) $("#sale-fee").value = String(player.value);
            }
        });
        $("#career-form").addEventListener("submit", (event) => {
            event.preventDefault();
            const name = $("#manager-name").value.trim();
            const clubKey = $('input[name="club"]:checked')?.value;
            const slot = Number($("#career-slot").value);
            if (!name || !clubKey || !Number.isInteger(slot) || slot < 1 || slot > SLOT_COUNT) {
                $("#setup-message").textContent = "Enter a manager name, choose a club, and select a save slot.";
                $("#setup-message").classList.add("is-error");
                return;
            }
            if (readSlot(slot) && !window.confirm(`Career slot ${slot} already contains a save. Replace it?`)) return;
            $("#setup-message").classList.remove("is-error");
            createCareer(name, clubKey, slot);
        });
        ["density-setting", "motion-setting", "accent-setting"].forEach((id) => {
            $(`#${id}`).addEventListener("change", persistSettings);
        });
        $("#manager-avatar").addEventListener("click", () => showSection("overview"));
        document.addEventListener("keydown", (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
                event.preventDefault();
                if (career) saveCareer();
            }
            if (event.key === "Escape") {
                $$(".modal").forEach((dialog) => { if (dialog.open) dialog.close(); });
            }
        });
    }

    function init() {
        loadSettings();
        buildClubOptions();
        bindEvents();
        if (!storageAvailable()) {
            $("#setup-message").textContent = "Browser storage is disabled. Saves and settings may not persist.";
            $("#setup-message").classList.add("is-error");
        }
        refreshSaveCount();
        showMenuScreen("menu");
    }

    init();
})();