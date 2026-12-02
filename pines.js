// Posiciones aproximadas en píxeles de la imagen (11738x16384). Arrástralas para corregir.
const PINES_INICIALES=[
 {
  "id": 1,
  "p": "L",
  "n": "Capri (High Bun & Mymy Clip)",
  "x": 2805,
  "y": 8578,
  "dudosa": false
 },
 {
  "id": 2,
  "p": "L",
  "n": "Abismo Key (Pop Star)",
  "x": 4623,
  "y": 14820,
  "dudosa": false
 },
 {
  "id": 3,
  "p": "L",
  "n": "Key Lento (Sunset Blush)",
  "x": 6644,
  "y": 13760,
  "dudosa": false
 },
 {
  "id": 4,
  "p": "L",
  "n": "Belville (Diamond Adorned Pink Cat Eye)",
  "x": 7559,
  "y": 6452,
  "dudosa": false
 },
 {
  "id": 5,
  "p": "L",
  "n": "Hamlet A (Goth Garnet o Ear Web Buzz Cut)",
  "x": 6494,
  "y": 11562,
  "dudosa": true
 },
 {
  "id": 6,
  "p": "L",
  "n": "Hamlet B (Goth Garnet o Ear Web Buzz Cut)",
  "x": 6670,
  "y": 11686,
  "dudosa": true
 },
 {
  "id": 7,
  "p": "L",
  "n": "Decor District (Floral Bun With Wavy Framing)",
  "x": 8547,
  "y": 7132,
  "dudosa": false
 },
 {
  "id": 8,
  "p": "L",
  "n": "Decor District / Stockyard (¿Tiger Eyes?)",
  "x": 8710,
  "y": 7152,
  "dudosa": true
 },
 {
  "id": 9,
  "p": "L",
  "n": "Norte de Port Gellhorn (revista por identificar)",
  "x": 4434,
  "y": 5994,
  "dudosa": true
 },
 {
  "id": 10,
  "p": "J",
  "n": "Decor District (Van Dyke)",
  "x": 8665,
  "y": 7047,
  "dudosa": false
 },
 {
  "id": 11,
  "p": "J",
  "n": "Catalan (Square Light Blond Wavy Spikes)",
  "x": 8553,
  "y": 10979,
  "dudosa": false
 },
 {
  "id": 12,
  "p": "J",
  "n": "Watson Bay (Cowboy Horseshoe)",
  "x": 4819,
  "y": 11280,
  "dudosa": false
 },
 {
  "id": 13,
  "p": "J",
  "n": "Key Lento (Square Goatee)",
  "x": 7285,
  "y": 13276,
  "dudosa": false
 },
 {
  "id": 14,
  "p": "J",
  "n": "Cerca de Balsero (¿Red Braided Cornrows?)",
  "x": 6670,
  "y": 8382,
  "dudosa": true
 }
 ,{"id":15,"p":"M","n":"Misión de Belcebú / Satanás (Circles of Hell House, norte de Port Gellhorn, solo de noche)","x":3604,"y":5460,"dudosa":true,"v":2},
{
  "id": 16,
  "p": "N",
  "n": "Farm Fix Meth Lab (laboratorio de metanfetamina, Ambrosia)",
  "x": 7889,
  "y": 5830,
  "dudosa": false,
  "v": 3
 },
 {
  "id": 17,
  "p": "N",
  "n": "Gas Station Meth Front (fachada de metanfetamina)",
  "x": 6074,
  "y": 6581,
  "dudosa": false,
  "v": 3
 },
 {
  "id": 18,
  "p": "N",
  "n": "Backroom Weed Front (fachada de marihuana, Port Gellhorn)",
  "x": 3633,
  "y": 6203,
  "dudosa": false,
  "v": 3
 },
 {
  "id": 19,
  "p": "N",
  "n": "Ocean Beach Lab (laboratorio de criminales)",
  "x": 10352,
  "y": 8411,
  "dudosa": false,
  "v": 3
 },
 {
  "id": 20,
  "p": "N",
  "n": "Industrial Weed Grow (cultivo industrial de marihuana)",
  "x": 4411,
  "y": 9891,
  "dudosa": false,
  "v": 3
 },
 {
  "id": 21,
  "p": "N",
  "n": "M7 Weed Grow (cultivo de marihuana, East Lummox)",
  "x": 7791,
  "y": 3019,
  "dudosa": false,
  "v": 3
 },
 {
  "id": 22,
  "p": "N",
  "n": "La Perle Trap House (casa de venta, San4San)",
  "x": 8210,
  "y": 7500,
  "dudosa": false,
  "v": 3
 },
 {
  "id": 23,
  "p": "N",
  "n": "Southside Trap House (casa de venta, PTT Youngin$)",
  "x": 7401,
  "y": 10707,
  "dudosa": false,
  "v": 3
 },
 {
  "id": 24,
  "p": "N",
  "n": "Kitty Litter Lab: Salton Condo (barrio aproximado)",
  "x": 7396,
  "y": 8882,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 25,
  "p": "N",
  "n": "Kitty Litter Lab: Tequesta Condo (barrio aproximado)",
  "x": 8049,
  "y": 9817,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 26,
  "p": "N",
  "n": "Kitty Litter Lab: Vice-Dale Trailer (barrio aproximado)",
  "x": 7646,
  "y": 9551,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 27,
  "p": "N",
  "n": "Kitty Litter Lab: Salton Lockup (barrio aproximado)",
  "x": 7334,
  "y": 8939,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 28,
  "p": "N",
  "n": "Kitty Litter Lab: North Crosstown Condo (barrio aproximado)",
  "x": 8353,
  "y": 8122,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 29,
  "p": "N",
  "n": "Kitty Litter Lab: Crosstown Condo (barrio aproximado)",
  "x": 8291,
  "y": 8179,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 30,
  "p": "N",
  "n": "Kitty Litter Lab: North Crosstown Lockup (barrio aproximado)",
  "x": 8360,
  "y": 8039,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 31,
  "p": "N",
  "n": "Kitty Litter Lab: Central Crosstown Lockup (barrio aproximado)",
  "x": 8422,
  "y": 8213,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 32,
  "p": "N",
  "n": "Kitty Litter Lab: South Balsero Lockup (barrio aproximado)",
  "x": 6948,
  "y": 8183,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 33,
  "p": "N",
  "n": "Kitty Litter Lab: North Balsero Lockup (código 1999) (barrio aproximado)",
  "x": 6886,
  "y": 8239,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 34,
  "p": "N",
  "n": "Kitty Litter Lab: Rockridge Condo (barrio aproximado)",
  "x": 7783,
  "y": 8145,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 35,
  "p": "N",
  "n": "Kitty Litter Lab: Central Rockridge Lockup (barrio aproximado)",
  "x": 7721,
  "y": 8201,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 36,
  "p": "N",
  "n": "Kitty Litter Lab: Rockridge Lockup (barrio aproximado)",
  "x": 7790,
  "y": 8062,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 37,
  "p": "N",
  "n": "Kitty Litter Lab: West La Perle Trailer Park (barrio aproximado)",
  "x": 8178,
  "y": 7575,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 38,
  "p": "N",
  "n": "Kitty Litter Lab: Vice City Hidden Lockup (barrio aproximado)",
  "x": 7988,
  "y": 8753,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 39,
  "p": "N",
  "n": "Kitty Litter Lab: East Rockridge Condo (barrio aproximado)",
  "x": 7852,
  "y": 8235,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 40,
  "p": "N",
  "n": "Kitty Litter Lab: Little Cuba Condo (barrio aproximado)",
  "x": 7927,
  "y": 8809,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 41,
  "p": "N",
  "n": "Kitty Litter Lab: East La Perle Trailer (barrio aproximado)",
  "x": 8116,
  "y": 7631,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 42,
  "p": "N",
  "n": "Kitty Litter Lab: Decor District (barrio aproximado)",
  "x": 8687,
  "y": 7081,
  "dudosa": true,
  "v": 3
 },
 {
  "id": 43,
  "p": "N",
  "n": "Kitty Litter Lab: Balsero Trailer (barrio aproximado)",
  "x": 6955,
  "y": 8100,
  "dudosa": true,
  "v": 3
 },
{
  "id": 100,
  "p": "E",
  "num": 0,
  "n": "INICIO · Torre Badger R&D, Key Lento: sube a la sala de control, baja la palanca y pulsa el botón junto a la TV",
  "chip": "START",
  "x": 6593,
  "y": 13920,
  "dudosa": false,
  "v": 4
 },
 {
  "id": 101,
  "p": "E",
  "num": 1,
  "n": "1 · Downtown Vice City, SO de Downtown (al sureste de Zenith gym) — letras en la pared: L",
  "chip": "D",
  "x": 8047,
  "y": 9482,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 102,
  "p": "E",
  "num": 2,
  "n": "2 · Oeste de Balsero (al noroeste de la tienda de Randy) — letras en la pared: iF",
  "chip": "D",
  "x": 6572,
  "y": 8127,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 103,
  "p": "E",
  "num": 3,
  "n": "3 · NE de Key Lento (al noroeste de la tienda de Kenton) — letras en la pared: Ei",
  "chip": "•",
  "x": 7030,
  "y": 13569,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 104,
  "p": "E",
  "num": 4,
  "n": "4 · Norte de Penmarch Isle, Vice Beach — letras en la pared: S",
  "chip": "A",
  "x": 9621,
  "y": 7088,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 105,
  "p": "E",
  "num": 5,
  "n": "5 · Bayside, lado oeste (al noroeste del apartamento de Vice City) — letras en la pared: P",
  "chip": "• (palanca)",
  "x": 8482,
  "y": 7651,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 106,
  "p": "E",
  "num": 6,
  "n": "6 · Port Gellhorn (al norte de la tienda de Moses) — letras en la pared: A",
  "chip": "A (palanca)",
  "x": 3545,
  "y": 6070,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 107,
  "p": "E",
  "num": 7,
  "n": "7 · Este de Hamlet (al este de Big Shot Ammu-Nation) — letras en la pared: Ss",
  "chip": "A",
  "x": 7044,
  "y": 11738,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 108,
  "p": "E",
  "num": 8,
  "n": "8 · Gloriana Key, parte noroeste — letras en la pared: iN",
  "chip": "A",
  "x": 9308,
  "y": 10040,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 109,
  "p": "E",
  "num": 9,
  "n": "9 · Hamlet (al noreste de Boone Speedway) — letras en la pared: G",
  "chip": "• (palanca)",
  "x": 6385,
  "y": 11625,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 110,
  "p": "E",
  "num": 10,
  "n": "10 · Gellhorn (junto al extremo norte de Gellhorn International Raceway) — letras en la pared: ME",
  "chip": "W (palanca)",
  "x": 3301,
  "y": 6928,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 111,
  "p": "E",
  "num": 11,
  "n": "11 · Sur de Hamlet (al sureste de Boone Speedway y el Pay 'N' Spray) — letras en la pared: B",
  "chip": "D (palanca)",
  "x": 6381,
  "y": 11957,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 112,
  "p": "E",
  "num": 12,
  "n": "12 · Norte de Grassrivers (al sur de Breakwater Quarry) — letras en la pared: Y",
  "chip": "W (palanca)",
  "x": 5216,
  "y": 10539,
  "dudosa": true,
  "v": 4
 },
 {
  "id": 113,
  "p": "E",
  "num": "F",
  "n": "FINAL · Reactor 2, T.H. (Turtle Head) Power Station, lado norte: solo entre 19:00 y 6:00; palanca a la izquierda de la puerta roja",
  "chip": "PORTAL",
  "x": 7517,
  "y": 11679,
  "dudosa": true,
  "v": 4
 },
{
  "id": 200,
  "p": "H",
  "n": "Southwind Docks (Mariana)",
  "vig": "libre",
  "info": "<b>Buckingham Maverick</b> y el hidroavión Dodo. Es el helicóptero más fácil y temprano. <b>Pista:</b> muelle de la costa de Southwind (Marques Hoppers): entra por la puerta y súbete. Sin vigilancia ni estrellas, según varias guías.",
  "x": 3757,
  "y": 14415,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 201,
  "p": "H",
  "n": "Mile Zero Air Station (base militar)",
  "vig": "vigilado",
  "info": "Helicópteros militares (Buzzard armado) y el caza P-996 Lazer. <b>Cuidado:</b> es una base militar; las guías avisan que no todos los sitios son seguros para robar. <b>Suposición:</b> hay guardias y estrellas al entrar.",
  "x": 3020,
  "y": 14233,
  "dudosa": false,
  "v": 5
 },
 {
  "id": 202,
  "p": "H",
  "n": "Pista al sur de Port Gellhorn (Kelly)",
  "vig": "libre",
  "info": "Avión y helicóptero cerca de Wild Hog Point. <b>Pista:</b> gran pista de aterrizaje en el mapa. Sin vigilancia.",
  "x": 2914,
  "y": 6146,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 203,
  "p": "H",
  "n": "Norte de Ambrosia (Kelly)",
  "vig": "libre",
  "info": "Un helicóptero al norte del pueblo. Sin vigilancia.",
  "x": 6545,
  "y": 5409,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 204,
  "p": "H",
  "n": "Lake Tallaloko (Lummox)",
  "vig": "incierto",
  "info": "Helipad comunitario junto al lago. Las guías no dicen nada sobre vigilancia.",
  "x": 7493,
  "y": 3013,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 205,
  "p": "H",
  "n": "Río Moreau (Lummox)",
  "vig": "incierto",
  "info": "Buckingham Maverick de la unidad de guardabosques, en un helipad rodeado de caminos al noreste de Lummox. Vigilancia: no indicada.",
  "x": 6758,
  "y": 2091,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 206,
  "p": "H",
  "n": "Muelle de Hyde Island (agua)",
  "vig": "incierto",
  "info": "<b>Sobre el agua:</b> helicóptero anfibio (Sea Sparrow) amarrado al muelle frente a la puerta de la isla. Una sola fuente; confírmalo.",
  "x": 6773,
  "y": 1722,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 207,
  "p": "H",
  "n": "Helipad privado al este de Hamlet",
  "vig": "libre",
  "info": "Helicóptero desbloqueado, cerca de la casa de Jason (Key Lento). <b>Pista:</b> conduce al este de Hamlet y sigue el icono H.",
  "x": 7191,
  "y": 11261,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 208,
  "p": "H",
  "n": "Techo del hospital (Rockridge)",
  "vig": "incierto",
  "info": "<b>En el techo:</b> sube por la <b>escalera</b>. Ojo: el helicóptero <b>no siempre aparece</b> y subir tarda. Las guías no dicen cuál hospital; esta es una suposición.",
  "x": 7985,
  "y": 8162,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 209,
  "p": "H",
  "n": "Helipad Downtown, Vice City",
  "vig": "incierto",
  "info": "<b>En el techo:</b> entra al lobby del rascacielos y toma el <b>ascensor</b> a la azotea. Busca el icono H al hacer zoom.",
  "x": 8406,
  "y": 8753,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 210,
  "p": "H",
  "n": "Helipad en VCIA (edificio)",
  "vig": "incierto",
  "info": "<b>En el techo</b> de un edificio del aeropuerto. Zona de mucha vigilancia en general; revisa antes de subir.",
  "x": 6925,
  "y": 9262,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 211,
  "p": "H",
  "n": "Helipad Penmarch Isle",
  "vig": "incierto",
  "info": "<b>En el techo</b> de un edificio de la isla. Entra por el lobby y usa el ascensor.",
  "x": 9621,
  "y": 7134,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 212,
  "p": "H",
  "n": "Helipad Peacock Bay",
  "vig": "incierto",
  "info": "<b>En el techo</b> de los edificios de Peacock Bay.",
  "x": 7935,
  "y": 10585,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 213,
  "p": "H",
  "n": "Helipad Washington Island",
  "vig": "incierto",
  "info": "<b>En el techo</b> de un edificio de la zona de Washington Island.",
  "x": 10016,
  "y": 6990,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 214,
  "p": "H",
  "n": "Helipad al este de Washington Beach",
  "vig": "incierto",
  "info": "<b>En el techo</b> de un edificio al este de la playa.",
  "x": 10571,
  "y": 7210,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 215,
  "p": "H",
  "n": "Helipad frente al Y Hotel Fitness Club",
  "vig": "incierto",
  "info": "<b>En el techo</b> del edificio de enfrente del gimnasio del Y Hotel, Washington Beach.",
  "x": 10366,
  "y": 7532,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 216,
  "p": "H",
  "n": "Helipad cerca del puente, Ocean Beach",
  "vig": "incierto",
  "info": "<b>En el techo</b> de un edificio junto al puente.",
  "x": 10381,
  "y": 8335,
  "dudosa": true,
  "v": 5
 },
 {
  "id": 217,
  "p": "H",
  "n": "Azotea de hotel Acai Dreams (Ocean Beach)",
  "vig": "incierto",
  "info": "<b>En el techo</b> de un hotel/bar con terraza al sur de Ocean Beach. Acceso por la azotea.",
  "x": 10483,
  "y": 9182,
  "dudosa": false,
  "v": 5
 },
 {
  "id": 218,
  "p": "H",
  "n": "Cárcel estatal de Leonida (Kelly)",
  "vig": "vigilado",
  "info": "Helipad dentro de la prisión: <b>fuertemente vigilada</b>, con torres de guardia. Solo si vas preparado.",
  "x": 4677,
  "y": 7404,
  "dudosa": true,
  "v": 5
 }
];
