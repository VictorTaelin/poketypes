// Gen 3 Types (17 types - no Fairy)
const TYPES = [
    'normal', 'fire', 'water', 'electric', 'grass', 'ice',
    'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
    'rock', 'ghost', 'dragon', 'dark', 'steel'
];

// Type names in Portuguese
const TYPE_NAMES = {
    normal: 'Normal',
    fire: 'Fogo',
    water: 'Agua',
    electric: 'Eletrico',
    grass: 'Planta',
    ice: 'Gelo',
    fighting: 'Lutador',
    poison: 'Veneno',
    ground: 'Terra',
    flying: 'Voador',
    psychic: 'Psiquico',
    bug: 'Inseto',
    rock: 'Pedra',
    ghost: 'Fantasma',
    dragon: 'Dragao',
    dark: 'Sombrio',
    steel: 'Aco'
};

// Type chart: ATTACKING -> DEFENDING effectiveness
// Row = Attacking type, Column = Defending type
const TYPE_CHART = {
    normal:   { normal: 1, fire: 1, water: 1, electric: 1, grass: 1, ice: 1, fighting: 1, poison: 1, ground: 1, flying: 1, psychic: 1, bug: 1, rock: 0.5, ghost: 0, dragon: 1, dark: 1, steel: 0.5 },
    fire:     { normal: 1, fire: 0.5, water: 0.5, electric: 1, grass: 2, ice: 2, fighting: 1, poison: 1, ground: 1, flying: 1, psychic: 1, bug: 2, rock: 0.5, ghost: 1, dragon: 0.5, dark: 1, steel: 2 },
    water:    { normal: 1, fire: 2, water: 0.5, electric: 1, grass: 0.5, ice: 1, fighting: 1, poison: 1, ground: 2, flying: 1, psychic: 1, bug: 1, rock: 2, ghost: 1, dragon: 0.5, dark: 1, steel: 1 },
    electric: { normal: 1, fire: 1, water: 2, electric: 0.5, grass: 0.5, ice: 1, fighting: 1, poison: 1, ground: 0, flying: 2, psychic: 1, bug: 1, rock: 1, ghost: 1, dragon: 0.5, dark: 1, steel: 1 },
    grass:    { normal: 1, fire: 0.5, water: 2, electric: 1, grass: 0.5, ice: 1, fighting: 1, poison: 0.5, ground: 2, flying: 0.5, psychic: 1, bug: 0.5, rock: 2, ghost: 1, dragon: 0.5, dark: 1, steel: 0.5 },
    ice:      { normal: 1, fire: 0.5, water: 0.5, electric: 1, grass: 2, ice: 0.5, fighting: 1, poison: 1, ground: 2, flying: 2, psychic: 1, bug: 1, rock: 1, ghost: 1, dragon: 2, dark: 1, steel: 0.5 },
    fighting: { normal: 2, fire: 1, water: 1, electric: 1, grass: 1, ice: 2, fighting: 1, poison: 0.5, ground: 1, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dragon: 1, dark: 2, steel: 2 },
    poison:   { normal: 1, fire: 1, water: 1, electric: 1, grass: 2, ice: 1, fighting: 1, poison: 0.5, ground: 0.5, flying: 1, psychic: 1, bug: 1, rock: 0.5, ghost: 0.5, dragon: 1, dark: 1, steel: 0 },
    ground:   { normal: 1, fire: 2, water: 1, electric: 2, grass: 0.5, ice: 1, fighting: 1, poison: 2, ground: 1, flying: 0, psychic: 1, bug: 0.5, rock: 2, ghost: 1, dragon: 1, dark: 1, steel: 2 },
    flying:   { normal: 1, fire: 1, water: 1, electric: 0.5, grass: 2, ice: 1, fighting: 2, poison: 1, ground: 1, flying: 1, psychic: 1, bug: 2, rock: 0.5, ghost: 1, dragon: 1, dark: 1, steel: 0.5 },
    psychic:  { normal: 1, fire: 1, water: 1, electric: 1, grass: 1, ice: 1, fighting: 2, poison: 2, ground: 1, flying: 1, psychic: 0.5, bug: 1, rock: 1, ghost: 1, dragon: 1, dark: 0, steel: 0.5 },
    bug:      { normal: 1, fire: 0.5, water: 1, electric: 1, grass: 2, ice: 1, fighting: 0.5, poison: 0.5, ground: 1, flying: 0.5, psychic: 2, bug: 1, rock: 1, ghost: 0.5, dragon: 1, dark: 2, steel: 0.5 },
    rock:     { normal: 1, fire: 2, water: 1, electric: 1, grass: 1, ice: 2, fighting: 0.5, poison: 1, ground: 0.5, flying: 2, psychic: 1, bug: 2, rock: 1, ghost: 1, dragon: 1, dark: 1, steel: 0.5 },
    ghost:    { normal: 0, fire: 1, water: 1, electric: 1, grass: 1, ice: 1, fighting: 1, poison: 1, ground: 1, flying: 1, psychic: 2, bug: 1, rock: 1, ghost: 2, dragon: 1, dark: 0.5, steel: 0.5 },
    dragon:   { normal: 1, fire: 1, water: 1, electric: 1, grass: 1, ice: 1, fighting: 1, poison: 1, ground: 1, flying: 1, psychic: 1, bug: 1, rock: 1, ghost: 1, dragon: 2, dark: 1, steel: 0.5 },
    dark:     { normal: 1, fire: 1, water: 1, electric: 1, grass: 1, ice: 1, fighting: 0.5, poison: 1, ground: 1, flying: 1, psychic: 2, bug: 1, rock: 1, ghost: 2, dragon: 1, dark: 0.5, steel: 0.5 },
    steel:    { normal: 1, fire: 0.5, water: 0.5, electric: 0.5, grass: 1, ice: 2, fighting: 1, poison: 1, ground: 1, flying: 1, psychic: 1, bug: 1, rock: 2, ghost: 1, dragon: 1, dark: 1, steel: 0.5 }
};

// Pokemon data (Gen 1-3, National Dex #1-386)
const POKEMON = {
    // Gen 1 (1-151)
    bulbasaur: { id: 1, types: ['grass', 'poison'] },
    ivysaur: { id: 2, types: ['grass', 'poison'] },
    venusaur: { id: 3, types: ['grass', 'poison'] },
    charmander: { id: 4, types: ['fire'] },
    charmeleon: { id: 5, types: ['fire'] },
    charizard: { id: 6, types: ['fire', 'flying'] },
    squirtle: { id: 7, types: ['water'] },
    wartortle: { id: 8, types: ['water'] },
    blastoise: { id: 9, types: ['water'] },
    caterpie: { id: 10, types: ['bug'] },
    metapod: { id: 11, types: ['bug'] },
    butterfree: { id: 12, types: ['bug', 'flying'] },
    weedle: { id: 13, types: ['bug', 'poison'] },
    kakuna: { id: 14, types: ['bug', 'poison'] },
    beedrill: { id: 15, types: ['bug', 'poison'] },
    pidgey: { id: 16, types: ['normal', 'flying'] },
    pidgeotto: { id: 17, types: ['normal', 'flying'] },
    pidgeot: { id: 18, types: ['normal', 'flying'] },
    rattata: { id: 19, types: ['normal'] },
    raticate: { id: 20, types: ['normal'] },
    spearow: { id: 21, types: ['normal', 'flying'] },
    fearow: { id: 22, types: ['normal', 'flying'] },
    ekans: { id: 23, types: ['poison'] },
    arbok: { id: 24, types: ['poison'] },
    pikachu: { id: 25, types: ['electric'] },
    raichu: { id: 26, types: ['electric'] },
    sandshrew: { id: 27, types: ['ground'] },
    sandslash: { id: 28, types: ['ground'] },
    'nidoran-f': { id: 29, types: ['poison'] },
    nidorina: { id: 30, types: ['poison'] },
    nidoqueen: { id: 31, types: ['poison', 'ground'] },
    'nidoran-m': { id: 32, types: ['poison'] },
    nidorino: { id: 33, types: ['poison'] },
    nidoking: { id: 34, types: ['poison', 'ground'] },
    clefairy: { id: 35, types: ['normal'] },
    clefable: { id: 36, types: ['normal'] },
    vulpix: { id: 37, types: ['fire'] },
    ninetales: { id: 38, types: ['fire'] },
    jigglypuff: { id: 39, types: ['normal'] },
    wigglytuff: { id: 40, types: ['normal'] },
    zubat: { id: 41, types: ['poison', 'flying'] },
    golbat: { id: 42, types: ['poison', 'flying'] },
    oddish: { id: 43, types: ['grass', 'poison'] },
    gloom: { id: 44, types: ['grass', 'poison'] },
    vileplume: { id: 45, types: ['grass', 'poison'] },
    paras: { id: 46, types: ['bug', 'grass'] },
    parasect: { id: 47, types: ['bug', 'grass'] },
    venonat: { id: 48, types: ['bug', 'poison'] },
    venomoth: { id: 49, types: ['bug', 'poison'] },
    diglett: { id: 50, types: ['ground'] },
    dugtrio: { id: 51, types: ['ground'] },
    meowth: { id: 52, types: ['normal'] },
    persian: { id: 53, types: ['normal'] },
    psyduck: { id: 54, types: ['water'] },
    golduck: { id: 55, types: ['water'] },
    mankey: { id: 56, types: ['fighting'] },
    primeape: { id: 57, types: ['fighting'] },
    growlithe: { id: 58, types: ['fire'] },
    arcanine: { id: 59, types: ['fire'] },
    poliwag: { id: 60, types: ['water'] },
    poliwhirl: { id: 61, types: ['water'] },
    poliwrath: { id: 62, types: ['water', 'fighting'] },
    abra: { id: 63, types: ['psychic'] },
    kadabra: { id: 64, types: ['psychic'] },
    alakazam: { id: 65, types: ['psychic'] },
    machop: { id: 66, types: ['fighting'] },
    machoke: { id: 67, types: ['fighting'] },
    machamp: { id: 68, types: ['fighting'] },
    bellsprout: { id: 69, types: ['grass', 'poison'] },
    weepinbell: { id: 70, types: ['grass', 'poison'] },
    victreebel: { id: 71, types: ['grass', 'poison'] },
    tentacool: { id: 72, types: ['water', 'poison'] },
    tentacruel: { id: 73, types: ['water', 'poison'] },
    geodude: { id: 74, types: ['rock', 'ground'] },
    graveler: { id: 75, types: ['rock', 'ground'] },
    golem: { id: 76, types: ['rock', 'ground'] },
    ponyta: { id: 77, types: ['fire'] },
    rapidash: { id: 78, types: ['fire'] },
    slowpoke: { id: 79, types: ['water', 'psychic'] },
    slowbro: { id: 80, types: ['water', 'psychic'] },
    magnemite: { id: 81, types: ['electric', 'steel'] },
    magneton: { id: 82, types: ['electric', 'steel'] },
    farfetchd: { id: 83, types: ['normal', 'flying'] },
    doduo: { id: 84, types: ['normal', 'flying'] },
    dodrio: { id: 85, types: ['normal', 'flying'] },
    seel: { id: 86, types: ['water'] },
    dewgong: { id: 87, types: ['water', 'ice'] },
    grimer: { id: 88, types: ['poison'] },
    muk: { id: 89, types: ['poison'] },
    shellder: { id: 90, types: ['water'] },
    cloyster: { id: 91, types: ['water', 'ice'] },
    gastly: { id: 92, types: ['ghost', 'poison'] },
    haunter: { id: 93, types: ['ghost', 'poison'] },
    gengar: { id: 94, types: ['ghost', 'poison'] },
    onix: { id: 95, types: ['rock', 'ground'] },
    drowzee: { id: 96, types: ['psychic'] },
    hypno: { id: 97, types: ['psychic'] },
    krabby: { id: 98, types: ['water'] },
    kingler: { id: 99, types: ['water'] },
    voltorb: { id: 100, types: ['electric'] },
    electrode: { id: 101, types: ['electric'] },
    exeggcute: { id: 102, types: ['grass', 'psychic'] },
    exeggutor: { id: 103, types: ['grass', 'psychic'] },
    cubone: { id: 104, types: ['ground'] },
    marowak: { id: 105, types: ['ground'] },
    hitmonlee: { id: 106, types: ['fighting'] },
    hitmonchan: { id: 107, types: ['fighting'] },
    lickitung: { id: 108, types: ['normal'] },
    koffing: { id: 109, types: ['poison'] },
    weezing: { id: 110, types: ['poison'] },
    rhyhorn: { id: 111, types: ['ground', 'rock'] },
    rhydon: { id: 112, types: ['ground', 'rock'] },
    chansey: { id: 113, types: ['normal'] },
    tangela: { id: 114, types: ['grass'] },
    kangaskhan: { id: 115, types: ['normal'] },
    horsea: { id: 116, types: ['water'] },
    seadra: { id: 117, types: ['water'] },
    goldeen: { id: 118, types: ['water'] },
    seaking: { id: 119, types: ['water'] },
    staryu: { id: 120, types: ['water'] },
    starmie: { id: 121, types: ['water', 'psychic'] },
    'mr-mime': { id: 122, types: ['psychic'] },
    scyther: { id: 123, types: ['bug', 'flying'] },
    jynx: { id: 124, types: ['ice', 'psychic'] },
    electabuzz: { id: 125, types: ['electric'] },
    magmar: { id: 126, types: ['fire'] },
    pinsir: { id: 127, types: ['bug'] },
    tauros: { id: 128, types: ['normal'] },
    magikarp: { id: 129, types: ['water'] },
    gyarados: { id: 130, types: ['water', 'flying'] },
    lapras: { id: 131, types: ['water', 'ice'] },
    ditto: { id: 132, types: ['normal'] },
    eevee: { id: 133, types: ['normal'] },
    vaporeon: { id: 134, types: ['water'] },
    jolteon: { id: 135, types: ['electric'] },
    flareon: { id: 136, types: ['fire'] },
    porygon: { id: 137, types: ['normal'] },
    omanyte: { id: 138, types: ['rock', 'water'] },
    omastar: { id: 139, types: ['rock', 'water'] },
    kabuto: { id: 140, types: ['rock', 'water'] },
    kabutops: { id: 141, types: ['rock', 'water'] },
    aerodactyl: { id: 142, types: ['rock', 'flying'] },
    snorlax: { id: 143, types: ['normal'] },
    articuno: { id: 144, types: ['ice', 'flying'] },
    zapdos: { id: 145, types: ['electric', 'flying'] },
    moltres: { id: 146, types: ['fire', 'flying'] },
    dratini: { id: 147, types: ['dragon'] },
    dragonair: { id: 148, types: ['dragon'] },
    dragonite: { id: 149, types: ['dragon', 'flying'] },
    mewtwo: { id: 150, types: ['psychic'] },
    mew: { id: 151, types: ['psychic'] },

    // Gen 2 (152-251)
    chikorita: { id: 152, types: ['grass'] },
    bayleef: { id: 153, types: ['grass'] },
    meganium: { id: 154, types: ['grass'] },
    cyndaquil: { id: 155, types: ['fire'] },
    quilava: { id: 156, types: ['fire'] },
    typhlosion: { id: 157, types: ['fire'] },
    totodile: { id: 158, types: ['water'] },
    croconaw: { id: 159, types: ['water'] },
    feraligatr: { id: 160, types: ['water'] },
    sentret: { id: 161, types: ['normal'] },
    furret: { id: 162, types: ['normal'] },
    hoothoot: { id: 163, types: ['normal', 'flying'] },
    noctowl: { id: 164, types: ['normal', 'flying'] },
    ledyba: { id: 165, types: ['bug', 'flying'] },
    ledian: { id: 166, types: ['bug', 'flying'] },
    spinarak: { id: 167, types: ['bug', 'poison'] },
    ariados: { id: 168, types: ['bug', 'poison'] },
    crobat: { id: 169, types: ['poison', 'flying'] },
    chinchou: { id: 170, types: ['water', 'electric'] },
    lanturn: { id: 171, types: ['water', 'electric'] },
    pichu: { id: 172, types: ['electric'] },
    cleffa: { id: 173, types: ['normal'] },
    igglybuff: { id: 174, types: ['normal'] },
    togepi: { id: 175, types: ['normal'] },
    togetic: { id: 176, types: ['normal', 'flying'] },
    natu: { id: 177, types: ['psychic', 'flying'] },
    xatu: { id: 178, types: ['psychic', 'flying'] },
    mareep: { id: 179, types: ['electric'] },
    flaaffy: { id: 180, types: ['electric'] },
    ampharos: { id: 181, types: ['electric'] },
    bellossom: { id: 182, types: ['grass'] },
    marill: { id: 183, types: ['water'] },
    azumarill: { id: 184, types: ['water'] },
    sudowoodo: { id: 185, types: ['rock'] },
    politoed: { id: 186, types: ['water'] },
    hoppip: { id: 187, types: ['grass', 'flying'] },
    skiploom: { id: 188, types: ['grass', 'flying'] },
    jumpluff: { id: 189, types: ['grass', 'flying'] },
    aipom: { id: 190, types: ['normal'] },
    sunkern: { id: 191, types: ['grass'] },
    sunflora: { id: 192, types: ['grass'] },
    yanma: { id: 193, types: ['bug', 'flying'] },
    wooper: { id: 194, types: ['water', 'ground'] },
    quagsire: { id: 195, types: ['water', 'ground'] },
    espeon: { id: 196, types: ['psychic'] },
    umbreon: { id: 197, types: ['dark'] },
    murkrow: { id: 198, types: ['dark', 'flying'] },
    slowking: { id: 199, types: ['water', 'psychic'] },
    misdreavus: { id: 200, types: ['ghost'] },
    unown: { id: 201, types: ['psychic'] },
    wobbuffet: { id: 202, types: ['psychic'] },
    girafarig: { id: 203, types: ['normal', 'psychic'] },
    pineco: { id: 204, types: ['bug'] },
    forretress: { id: 205, types: ['bug', 'steel'] },
    dunsparce: { id: 206, types: ['normal'] },
    gligar: { id: 207, types: ['ground', 'flying'] },
    steelix: { id: 208, types: ['steel', 'ground'] },
    snubbull: { id: 209, types: ['normal'] },
    granbull: { id: 210, types: ['normal'] },
    qwilfish: { id: 211, types: ['water', 'poison'] },
    scizor: { id: 212, types: ['bug', 'steel'] },
    shuckle: { id: 213, types: ['bug', 'rock'] },
    heracross: { id: 214, types: ['bug', 'fighting'] },
    sneasel: { id: 215, types: ['dark', 'ice'] },
    teddiursa: { id: 216, types: ['normal'] },
    ursaring: { id: 217, types: ['normal'] },
    slugma: { id: 218, types: ['fire'] },
    magcargo: { id: 219, types: ['fire', 'rock'] },
    swinub: { id: 220, types: ['ice', 'ground'] },
    piloswine: { id: 221, types: ['ice', 'ground'] },
    corsola: { id: 222, types: ['water', 'rock'] },
    remoraid: { id: 223, types: ['water'] },
    octillery: { id: 224, types: ['water'] },
    delibird: { id: 225, types: ['ice', 'flying'] },
    mantine: { id: 226, types: ['water', 'flying'] },
    skarmory: { id: 227, types: ['steel', 'flying'] },
    houndour: { id: 228, types: ['dark', 'fire'] },
    houndoom: { id: 229, types: ['dark', 'fire'] },
    kingdra: { id: 230, types: ['water', 'dragon'] },
    phanpy: { id: 231, types: ['ground'] },
    donphan: { id: 232, types: ['ground'] },
    porygon2: { id: 233, types: ['normal'] },
    stantler: { id: 234, types: ['normal'] },
    smeargle: { id: 235, types: ['normal'] },
    tyrogue: { id: 236, types: ['fighting'] },
    hitmontop: { id: 237, types: ['fighting'] },
    smoochum: { id: 238, types: ['ice', 'psychic'] },
    elekid: { id: 239, types: ['electric'] },
    magby: { id: 240, types: ['fire'] },
    miltank: { id: 241, types: ['normal'] },
    blissey: { id: 242, types: ['normal'] },
    raikou: { id: 243, types: ['electric'] },
    entei: { id: 244, types: ['fire'] },
    suicune: { id: 245, types: ['water'] },
    larvitar: { id: 246, types: ['rock', 'ground'] },
    pupitar: { id: 247, types: ['rock', 'ground'] },
    tyranitar: { id: 248, types: ['rock', 'dark'] },
    lugia: { id: 249, types: ['psychic', 'flying'] },
    'ho-oh': { id: 250, types: ['fire', 'flying'] },
    celebi: { id: 251, types: ['psychic', 'grass'] },

    // Gen 3 (252-386)
    treecko: { id: 252, types: ['grass'] },
    grovyle: { id: 253, types: ['grass'] },
    sceptile: { id: 254, types: ['grass'] },
    torchic: { id: 255, types: ['fire'] },
    combusken: { id: 256, types: ['fire', 'fighting'] },
    blaziken: { id: 257, types: ['fire', 'fighting'] },
    mudkip: { id: 258, types: ['water'] },
    marshtomp: { id: 259, types: ['water', 'ground'] },
    swampert: { id: 260, types: ['water', 'ground'] },
    poochyena: { id: 261, types: ['dark'] },
    mightyena: { id: 262, types: ['dark'] },
    zigzagoon: { id: 263, types: ['normal'] },
    linoone: { id: 264, types: ['normal'] },
    wurmple: { id: 265, types: ['bug'] },
    silcoon: { id: 266, types: ['bug'] },
    beautifly: { id: 267, types: ['bug', 'flying'] },
    cascoon: { id: 268, types: ['bug'] },
    dustox: { id: 269, types: ['bug', 'poison'] },
    lotad: { id: 270, types: ['water', 'grass'] },
    lombre: { id: 271, types: ['water', 'grass'] },
    ludicolo: { id: 272, types: ['water', 'grass'] },
    seedot: { id: 273, types: ['grass'] },
    nuzleaf: { id: 274, types: ['grass', 'dark'] },
    shiftry: { id: 275, types: ['grass', 'dark'] },
    taillow: { id: 276, types: ['normal', 'flying'] },
    swellow: { id: 277, types: ['normal', 'flying'] },
    wingull: { id: 278, types: ['water', 'flying'] },
    pelipper: { id: 279, types: ['water', 'flying'] },
    ralts: { id: 280, types: ['psychic'] },
    kirlia: { id: 281, types: ['psychic'] },
    gardevoir: { id: 282, types: ['psychic'] },
    surskit: { id: 283, types: ['bug', 'water'] },
    masquerain: { id: 284, types: ['bug', 'flying'] },
    shroomish: { id: 285, types: ['grass'] },
    breloom: { id: 286, types: ['grass', 'fighting'] },
    slakoth: { id: 287, types: ['normal'] },
    vigoroth: { id: 288, types: ['normal'] },
    slaking: { id: 289, types: ['normal'] },
    nincada: { id: 290, types: ['bug', 'ground'] },
    ninjask: { id: 291, types: ['bug', 'flying'] },
    shedinja: { id: 292, types: ['bug', 'ghost'] },
    whismur: { id: 293, types: ['normal'] },
    loudred: { id: 294, types: ['normal'] },
    exploud: { id: 295, types: ['normal'] },
    makuhita: { id: 296, types: ['fighting'] },
    hariyama: { id: 297, types: ['fighting'] },
    azurill: { id: 298, types: ['normal'] },
    nosepass: { id: 299, types: ['rock'] },
    skitty: { id: 300, types: ['normal'] },
    delcatty: { id: 301, types: ['normal'] },
    sableye: { id: 302, types: ['dark', 'ghost'] },
    mawile: { id: 303, types: ['steel'] },
    aron: { id: 304, types: ['steel', 'rock'] },
    lairon: { id: 305, types: ['steel', 'rock'] },
    aggron: { id: 306, types: ['steel', 'rock'] },
    meditite: { id: 307, types: ['fighting', 'psychic'] },
    medicham: { id: 308, types: ['fighting', 'psychic'] },
    electrike: { id: 309, types: ['electric'] },
    manectric: { id: 310, types: ['electric'] },
    plusle: { id: 311, types: ['electric'] },
    minun: { id: 312, types: ['electric'] },
    volbeat: { id: 313, types: ['bug'] },
    illumise: { id: 314, types: ['bug'] },
    roselia: { id: 315, types: ['grass', 'poison'] },
    gulpin: { id: 316, types: ['poison'] },
    swalot: { id: 317, types: ['poison'] },
    carvanha: { id: 318, types: ['water', 'dark'] },
    sharpedo: { id: 319, types: ['water', 'dark'] },
    wailmer: { id: 320, types: ['water'] },
    wailord: { id: 321, types: ['water'] },
    numel: { id: 322, types: ['fire', 'ground'] },
    camerupt: { id: 323, types: ['fire', 'ground'] },
    torkoal: { id: 324, types: ['fire'] },
    spoink: { id: 325, types: ['psychic'] },
    grumpig: { id: 326, types: ['psychic'] },
    spinda: { id: 327, types: ['normal'] },
    trapinch: { id: 328, types: ['ground'] },
    vibrava: { id: 329, types: ['ground', 'dragon'] },
    flygon: { id: 330, types: ['ground', 'dragon'] },
    cacnea: { id: 331, types: ['grass'] },
    cacturne: { id: 332, types: ['grass', 'dark'] },
    swablu: { id: 333, types: ['normal', 'flying'] },
    altaria: { id: 334, types: ['dragon', 'flying'] },
    zangoose: { id: 335, types: ['normal'] },
    seviper: { id: 336, types: ['poison'] },
    lunatone: { id: 337, types: ['rock', 'psychic'] },
    solrock: { id: 338, types: ['rock', 'psychic'] },
    barboach: { id: 339, types: ['water', 'ground'] },
    whiscash: { id: 340, types: ['water', 'ground'] },
    corphish: { id: 341, types: ['water'] },
    crawdaunt: { id: 342, types: ['water', 'dark'] },
    baltoy: { id: 343, types: ['ground', 'psychic'] },
    claydol: { id: 344, types: ['ground', 'psychic'] },
    lileep: { id: 345, types: ['rock', 'grass'] },
    cradily: { id: 346, types: ['rock', 'grass'] },
    anorith: { id: 347, types: ['rock', 'bug'] },
    armaldo: { id: 348, types: ['rock', 'bug'] },
    feebas: { id: 349, types: ['water'] },
    milotic: { id: 350, types: ['water'] },
    castform: { id: 351, types: ['normal'] },
    kecleon: { id: 352, types: ['normal'] },
    shuppet: { id: 353, types: ['ghost'] },
    banette: { id: 354, types: ['ghost'] },
    duskull: { id: 355, types: ['ghost'] },
    dusclops: { id: 356, types: ['ghost'] },
    tropius: { id: 357, types: ['grass', 'flying'] },
    chimecho: { id: 358, types: ['psychic'] },
    absol: { id: 359, types: ['dark'] },
    wynaut: { id: 360, types: ['psychic'] },
    snorunt: { id: 361, types: ['ice'] },
    glalie: { id: 362, types: ['ice'] },
    spheal: { id: 363, types: ['ice', 'water'] },
    sealeo: { id: 364, types: ['ice', 'water'] },
    walrein: { id: 365, types: ['ice', 'water'] },
    clamperl: { id: 366, types: ['water'] },
    huntail: { id: 367, types: ['water'] },
    gorebyss: { id: 368, types: ['water'] },
    relicanth: { id: 369, types: ['water', 'rock'] },
    luvdisc: { id: 370, types: ['water'] },
    bagon: { id: 371, types: ['dragon'] },
    shelgon: { id: 372, types: ['dragon'] },
    salamence: { id: 373, types: ['dragon', 'flying'] },
    beldum: { id: 374, types: ['steel', 'psychic'] },
    metang: { id: 375, types: ['steel', 'psychic'] },
    metagross: { id: 376, types: ['steel', 'psychic'] },
    regirock: { id: 377, types: ['rock'] },
    regice: { id: 378, types: ['ice'] },
    registeel: { id: 379, types: ['steel'] },
    latias: { id: 380, types: ['dragon', 'psychic'] },
    latios: { id: 381, types: ['dragon', 'psychic'] },
    kyogre: { id: 382, types: ['water'] },
    groudon: { id: 383, types: ['ground'] },
    rayquaza: { id: 384, types: ['dragon', 'flying'] },
    jirachi: { id: 385, types: ['steel', 'psychic'] },
    deoxys: { id: 386, types: ['psychic'] }
};

// State
let selectedPokemon = null;

// Helper functions
function getEffectivenessClass(value) {
    if (value === 0) return 'eff-0';
    if (value === 0.25) return 'eff-0-25';
    if (value === 0.5) return 'eff-0-5';
    if (value === 1) return 'eff-1';
    if (value === 2) return 'eff-2';
    if (value === 4) return 'eff-4';
    return 'eff-1';
}

function formatEffectiveness(value) {
    if (value === 0) return '0';
    if (value === 0.25) return '1/4';
    if (value === 0.5) return '1/2';
    if (value === 1) return '';
    if (value === 2) return '2';
    if (value === 4) return '4';
    return value.toString();
}

function calculateDefensiveEffectiveness(types) {
    const result = {};
    for (const attackingType of TYPES) {
        let effectiveness = 1;
        for (const defendingType of types) {
            effectiveness *= TYPE_CHART[attackingType][defendingType];
        }
        result[attackingType] = effectiveness;
    }
    return result;
}

function getPokemonSpriteUrl(id) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

function getTypeIconUrl(type) {
    // Using a reliable source for type icons
    return `https://raw.githubusercontent.com/duPokemon/pokemon-type-svg-icons/master/icons/${type}.svg`;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Build the type chart table
function buildTypeChart() {
    const table = document.getElementById('typeChart');
    let html = '';

    // Header row
    html += '<thead><tr>';
    html += '<th class="corner-cell">ATK \\ DEF</th>';
    for (const type of TYPES) {
        html += `<th class="type-col-${type}">
            <div class="type-header">
                <div class="type-badge type-${type}" style="width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:10px;">
                    ${type.substring(0, 3).toUpperCase()}
                </div>
                <span>${TYPE_NAMES[type]}</span>
            </div>
        </th>`;
    }
    html += '<th id="pokemonColHeader" class="pokemon-col" style="display:none;"><div class="pokemon-col-header"><span>Pokemon</span></div></th>';
    html += '</tr></thead>';

    // Body rows
    html += '<tbody>';
    for (const attackingType of TYPES) {
        html += '<tr>';
        html += `<th>
            <div class="row-type">
                <div class="type-badge type-${attackingType}" style="width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:10px;">
                    ${attackingType.substring(0, 3).toUpperCase()}
                </div>
                <span>${TYPE_NAMES[attackingType]}</span>
            </div>
        </th>`;

        for (const defendingType of TYPES) {
            const eff = TYPE_CHART[attackingType][defendingType];
            const effClass = getEffectivenessClass(eff);
            html += `<td class="type-col-${defendingType}">
                <div class="effectiveness ${effClass}">${formatEffectiveness(eff)}</div>
            </td>`;
        }

        html += `<td id="pokemon-eff-${attackingType}" class="pokemon-col" style="display:none;"></td>`;
        html += '</tr>';
    }
    html += '</tbody>';

    table.innerHTML = html;
}

// Update the Pokemon column
function updatePokemonColumn() {
    const pokemonColHeader = document.getElementById('pokemonColHeader');
    const pokemonCells = document.querySelectorAll('.pokemon-col');

    if (!selectedPokemon) {
        pokemonCells.forEach(cell => cell.style.display = 'none');
        // Remove highlights
        document.querySelectorAll('.highlight-col').forEach(el => el.classList.remove('highlight-col'));
        return;
    }

    const pokemon = POKEMON[selectedPokemon];
    const effectiveness = calculateDefensiveEffectiveness(pokemon.types);

    // Show Pokemon column
    pokemonCells.forEach(cell => cell.style.display = '');

    // Update header
    pokemonColHeader.innerHTML = `
        <div class="pokemon-col-header">
            <img src="${getPokemonSpriteUrl(pokemon.id)}" alt="${selectedPokemon}" onerror="this.style.display='none'">
            <span>${capitalize(selectedPokemon)}</span>
        </div>
    `;

    // Update effectiveness cells
    for (const type of TYPES) {
        const cell = document.getElementById(`pokemon-eff-${type}`);
        const eff = effectiveness[type];
        const effClass = getEffectivenessClass(eff);
        cell.innerHTML = `<div class="effectiveness ${effClass}">${formatEffectiveness(eff)}</div>`;
    }

    // Highlight type columns
    document.querySelectorAll('.highlight-col').forEach(el => el.classList.remove('highlight-col'));
    for (const type of pokemon.types) {
        document.querySelectorAll(`.type-col-${type}`).forEach(el => el.classList.add('highlight-col'));
    }
}

// Update selected Pokemon display
function updateSelectedPokemonDisplay() {
    const container = document.getElementById('selectedPokemon');

    if (!selectedPokemon) {
        container.innerHTML = '';
        return;
    }

    const pokemon = POKEMON[selectedPokemon];
    const typeBadges = pokemon.types.map(t =>
        `<span class="type-badge type-${t}">${TYPE_NAMES[t]}</span>`
    ).join('');

    container.innerHTML = `
        <img src="${getPokemonSpriteUrl(pokemon.id)}" alt="${selectedPokemon}" onerror="this.style.display='none'">
        <h3>${capitalize(selectedPokemon)}</h3>
        <div class="types">${typeBadges}</div>
    `;
}

// Setup input and suggestions
function setupInput() {
    const input = document.getElementById('pokemonInput');
    const suggestions = document.getElementById('suggestions');
    const pokemonNames = Object.keys(POKEMON);

    input.addEventListener('input', () => {
        const value = input.value.toLowerCase().trim();
        suggestions.innerHTML = '';

        if (value.length < 1) {
            suggestions.style.display = 'none';
            return;
        }

        const matches = pokemonNames.filter(name =>
            name.includes(value)
        ).slice(0, 10);

        if (matches.length === 0) {
            suggestions.style.display = 'none';
            return;
        }

        matches.forEach(name => {
            const pokemon = POKEMON[name];
            const div = document.createElement('div');
            div.className = 'suggestion';
            div.innerHTML = `
                <img src="${getPokemonSpriteUrl(pokemon.id)}" alt="${name}" onerror="this.style.display='none'">
                <span>${capitalize(name)}</span>
            `;
            div.addEventListener('click', () => {
                selectPokemon(name);
                input.value = capitalize(name);
                suggestions.style.display = 'none';
            });
            suggestions.appendChild(div);
        });

        suggestions.style.display = 'block';
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const value = input.value.toLowerCase().trim();
            if (POKEMON[value]) {
                selectPokemon(value);
                suggestions.style.display = 'none';
            }
        }
    });

    // Close suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !suggestions.contains(e.target)) {
            suggestions.style.display = 'none';
        }
    });
}

function selectPokemon(name) {
    selectedPokemon = name;
    updatePokemonColumn();
    updateSelectedPokemonDisplay();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    buildTypeChart();
    setupInput();
});
