// ─────────────────────────────────────────────────────────────
//  Atlas of Warmth — settings
//  Everything you are likely to want to change lives in this file.
//  Fonts and colours of the page and map come from the style versions in data/styles.json
//  (edited with the style panel, see stylePanel below); css/style.css holds the built-in values.
//  If the map stops loading after an edit here, it shows error E1: undo the last change on GitHub.
// ─────────────────────────────────────────────────────────────

export default {

  // Published-to-web CSV links from the "Warmth atlas" Google Sheet.
  // Google refreshes these a few minutes after you edit the sheet; then reload the page.
  data: {
    types: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSisp-A30FUq5SYzZc99_S1lDcQU7IEPai58C95VTVTsYEZvuOvC-r0hoLQwF9Y3aenVgKruYcGKvf3/pub?gid=1467989397&single=true&output=csv',
    cases: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSisp-A30FUq5SYzZc99_S1lDcQU7IEPai58C95VTVTsYEZvuOvC-r0hoLQwF9Y3aenVgKruYcGKvf3/pub?gid=207720304&single=true&output=csv',
    // Names tab: local names per type and place.
    names: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSisp-A30FUq5SYzZc99_S1lDcQU7IEPai58C95VTVTsYEZvuOvC-r0hoLQwF9Y3aenVgKruYcGKvf3/pub?gid=777001&single=true&output=csv',
    // Main types tab: ID, name and description of each main type (the "Main types" panel).
    mainTypes: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSisp-A30FUq5SYzZc99_S1lDcQU7IEPai58C95VTVTsYEZvuOvC-r0hoLQwF9Y3aenVgKruYcGKvf3/pub?gid=1914055391&single=true&output=csv',
    // World terms tab: the related terms listed on the cards (language and meaning shown on click).
    terms: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSisp-A30FUq5SYzZc99_S1lDcQU7IEPai58C95VTVTsYEZvuOvC-r0hoLQwF9Y3aenVgKruYcGKvf3/pub?gid=555001&single=true&output=csv',
    countries: 'data/countries.geojson',
    labels: 'data/labels.json',        // a point inside every country and region, for placing name dots
    ocean: 'data/ocean.geojson',       // only drawn over the climate underlay, to keep coastlines crisp
    styles: 'data/styles.json',        // style versions (fonts and colours), edited with the style panel
    borders: 'data/borders.json',      // land-border lengths between neighbours, used for inferred gaps
    credits: 'data/credits.json',      // image credits, written by the upload page
    images: 'data/images.json',        // image file names and sizes, written by the upload page
    regions: 'data/regions/',          // region shapes per country (US-CA, IT-88 …), see tools/build_regions.py
  },

  // Column headers in the sheet. If you rename a column, change it here.
  // Matching ignores upper/lower case, and a header that merely starts with
  // the text below also counts (so "Core countries" finds "Core countries (ISO3, confirmed)").
  // A column that cannot be found is listed under the hearth count on the map.
  typeColumns: {
    id: 'Type ID',
    mainType: 'TrueType',     // the hearth's main type, by its name in the Main types tab
    name: 'Type name',
    search: 'Search phrase',
    translit: 'Transliterated name',
    native: 'Native script name',
    form: 'Form in brief',
    period: 'Period',
    lat: 'Centre latitude',
    lon: 'Centre longitude',
    core: 'Core countries',
    fringe: 'Fringe countries',
    cases: 'Linked cases',
    inferGaps: 'Infer gaps',  // write "no" to switch off inferred gap shading for a type
    terms: 'Related terms',   // term IDs (L0084 …) from the World terms tab, one per line; lines ending
                              // in "(related)" or "(family)" are listed after the direct ones
  },

  // Main types tab: listed in the "Main types" panel in this tab's order. Hearths are matched to a
  // main type by name (the TrueType column above); the ID gives the address, e.g. …/#M04.
  mainTypeColumns: {
    id: 'Type ID',
    name: 'Name',
    description: 'Description',
  },

  // World terms tab: the related terms on the cards.
  termColumns: {
    id: 'Term ID',
    term: 'Term',
    translit: 'Transliteration',
    language: 'Language / dialect',
    refers: 'What it refers to',
  },

  // Names tab: one row per local name of a type. Each row gets its own dot on the map
  // (at Latitude/Longitude if filled in; otherwise at the type's centre point if that lies in the
  // first "Shown in" area, else inside that area), and is used when listing a country's types.
  nameColumns: {
    type: 'Type ID',
    name: 'Name',
    native: 'Native script',
    language: 'Language',
    where: 'Shown in',
    lat: 'Latitude',
    lon: 'Longitude',
    note: 'Note',
  },

  // Only text in the "Linked cases" column that looks like a case ID is used (W001, W12 …); notes around it are ignored.
  caseIdPattern: '\\bW\\d+\\b',

  caseColumns: {
    id: 'ID',
    title: 'Case name',
    story: 'Story',          // a column with the story text; shown in full, under place and period
    place: 'Place',          // place and period are shown together under the title: "Place · Period"
    period: 'Period',
    author: 'Author',        // shown under the story, only when filled in
    lat: 'Latitude',         // shown with the ID at the bottom, as on the type cards
    lon: 'Longitude',
  },
  // Case columns never shown in the story panel (the rest are listed under the story).
  caseHiddenColumns: ['ID', 'Case name', 'Story', 'Search phrase', 'Match basis', 'Latitude', 'Longitude',
    'Place', 'Period', 'Author', 'Main terms', 'Primary uses', 'Secondary uses', 'Tags', 'Source kinds', 'Unexpected', 'Source notes'],

  // Images live in /images, named after the type ID, e.g. images/T014.jpg
  images: {
    folder: 'images/',
    extensions: ['jpg', 'jpeg', 'png', 'webp'],
    showEmptySlot: true,     // show a blank frame when a type has no image yet
  },

  // Upload page (upload.html): where images are committed, and how they are shrunk first.
  github: { owner: 'i-blazevicius', repo: 'atlas-of-warmth', branch: 'main' },
  imageUpload: {
    commonsResults: 18,      // how many Wikimedia Commons results the picker shows per search
    maxSize: 1600,           // longest side in pixels (1080 is fine for the panel; 1600 leaves room to zoom later)
    quality: 0.82,           // JPG quality, 0–1
  },

  // Climate underlays (built by tools/build_climate.py from WorldClim 2.1).
  climate: {
    start: 'none',           // 'none', 'hdd' or 'continentality'
    opacity: 1,
    folder: 'data/climate/',
    layers: {
      hdd: { label: 'Heating', title: 'Heating degree days (base 18 °C, per year)', low: '0', high: '10 000+' },
      continentality: { label: 'Continental', title: 'Continentality (Conrad index)', low: 'maritime', high: 'continental' },
    },
    credit: 'Climate: WorldClim 2.1, monthly means 1970–2000 (Fick & Hijmans 2017).',
  },

  // Style panel under the map controls, for trying fonts and colours and saving them as versions.
  // true = shown, false = hidden (visitors then see the default version from data/styles.json).
  stylePanel: false,

  // Print page (print.html): every type card, packed into balanced columns on the smallest paper that fits.
  // All of these can also be changed in the bar at the top of that page.
  print: {
    style: 'Print, white',   // style version used for printing (falls back to the default)
    cardWidth: 85,           // card width on paper, mm (text keeps its proportion to the card)
    gap: 5,                  // space between cards, mm
    margin: 12,              // paper margin, mm
    header: 12,              // height of the title line at the top of each sheet, mm
    paper: 'auto',           // 'auto' (smallest of A4–A0 that fits) or 'A4' … 'A0'
    order: 'main',           // 'main' (main type, in the Main types tab's order), 'west-east', 'id' or 'random'
    onlyImages: false,       // only types that have a picture
    emptyImages: false,      // show a grey frame where a picture is missing
    locator: true,           // small map of the type's area on each card
    title: 'Atlas of Warmth',
  },

  // Experiment (off): Equal Earth for the flat map. Can also be tried for one visit from the address bar:
  //   …/atlas-of-warmth/?flat=equalearth
  flatProjection: 'mercator', // 'mercator' or 'equalEarth' for the flat map

  // How the map starts and behaves.
  view: {
    projection: 'globe',     // 'globe' or 'mercator' (flat)
    center: [40, 40],        // [longitude, latitude]
    zoom: 1.6,
    maxZoom: 9,
    flatLatitudes: [-60, 84],  // flat map: southern and northern limit (−60 hides Antarctica); also stops zooming out past one world width
    onClick: 'fit',          // 'fit' = zoom to the type's countries, 'stay' = keep the current view
    clusterRadius: 20,       // how close points must be (in pixels) to merge into a cluster
    clusterMaxZoom: 8,       // above this zoom, points never cluster
    // Small areas: when a selected type's whole area is smaller on screen than smallArea pixels
    // (its longest side), zoom in until it reaches about smallAreaTarget pixels (never past smallAreaMaxZoom).
    smallArea: 60,
    smallAreaTarget: 160,
    smallAreaMaxZoom: 7,
    // Countries too big to zoom out for: still shaded, but ignored when deciding whether to zoom.
    // (Their regions, e.g. RU-SAK, still count.)
    fitIgnore: ['RUS'],
    onlyImages: true,        // start with 'Only hearths with images' ticked (hearths without a picture hidden)
    onlyStories: false,      // start with 'Only hearths with stories' ticked
  },

  // Built-in map colours, used where the style version (data/styles.json) does not set one.
  // Any CSS colour works.
  theme: {
    space: '#0d0c0b',        // behind the globe (also set in style.css as --space)
    ocean: '#171513',
    land: '#24211d',
    border: '#6b6157',
    borderWidth: 0.6,
    graticule: '#2a2622',
    point: '#f4e9dc',        // dots (off-white reads on both climate palettes)
    pointStroke: '#0d0c0b',
    pointRadius: 6.5,        // dot size; clicks also register a few pixels around it
                             // (the open hearth's dots take the accent colour of the style version)
    countryOutline: '#a39888',  // outline of a clicked country
    countryOutlineWidth: 2.4,
    core: '#8a8177',         // shading of the selected type's area (earlier: #b8aea2)
    coreOpacity: 0.6,
    fringe: '#a39888',       // diagonal hatching of less prevalent / likely areas (earlier: #d8cfc3)
    fringeOpacity: 0.9,
    coreLine: '#d8cfc3',     // outline round the selected type's area
    areaOutline: 1.6,        // outline round the selected type's area (fringe gets a thinner dashed one)
    atmosphere: false,       // true = soft blue glow round the globe's edge
  },

  // Unlisted countries whose land border mostly touches a type's listed countries
  // (e.g. Latvia between Estonia and Lithuania) are shaded like "less prevalent / likely".
  inferGaps: {
    on: true,
    share: 0.65,             // at least 65% of the country's land border touches listed countries…
    maxGap: 150,             // …and listed borders surround it: no stretch wider than 150° (seen from its centre)
                             // without one. Stops edge countries like Greece being added for Balkan types.
  },

  // Types drawn apart from the rest: never merged into clusters, with their own colours.
  standout: {
    ids: ['T000'],           // their look is in css/style.css → .dot-standout
  },

  // Some sheet codes differ from the border data's codes. Left: code in the sheet, right: codes to shade.
  isoAliases: {
    XKX: ['KOS'],            // Kosovo
    SOM: ['SOM', 'SOL'],     // Somalia incl. Somaliland
    CYP: ['CYP', 'CYN'],     // Cyprus incl. the north
    TKL: [],                 // Tokelau: too small for the map's country shapes, so not shaded (no error shown)
  },
};
