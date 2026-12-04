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
 },
 {
  "id": 15,
  "p": "M",
  "n": "Misión de Belcebú / Satanás (Circles of Hell House, norte de Port Gellhorn, solo de noche)",
  "x": 3604,
  "y": 5460,
  "dudosa": true,
  "v": 2
 },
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
  "info": "<b>Buckingham Maverick</b> (y hidroavión Dodo cerca). <b>Pista:</b> helipad en el muelle de la costa de Southwind; entras por la puerta sin problema. <b>Confirmado por 4 fuentes</b> (GamesHorizon, GameTrek, KeenGamer, GameSpot): sin guardias ni estrellas. Ojo: unas guías lo llaman Marques Hoppers y otra Sherwin Boatworks; es el mismo muelle.",
  "x": 3757,
  "y": 14415,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 201,
  "p": "H",
  "n": "Mile Zero Air Station (base militar)",
  "vig": "vigilado",
  "info": "<b>Buzzard militar</b> (también jets, tanques y APC). <b>MUY vigilada:</b> base militar con puestos de control; robar un vehículo sube rápido a 6 estrellas. <b>Confirmado por 6 fuentes</b> (Beebom, games.gg, KeenGamer, PC Gamer, iGeeks, Mobalytics). Truco de las guías: entrar por el salto acrobático del sureste, o volar desde Southwind con el Maverick.",
  "x": 3020,
  "y": 14233,
  "dudosa": false,
  "v": 6
 },
 {
  "id": 202,
  "p": "H",
  "n": "Pista al sur de Port Gellhorn (Kelly)",
  "vig": "libre",
  "info": "<b>Buzzard</b> en un helipad a la derecha del centro de la pista, cerca de Wild Hog Point. <b>Pista:</b> gran pista recta en el mapa. <b>Confirmado por 3 fuentes</b> (PowerPyx, GamesHorizon, GameTrek): pista sin vigilancia; PowerPyx la recomienda como mejor opción que los aeropuertos.",
  "x": 2914,
  "y": 6146,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 203,
  "p": "H",
  "n": "Norte de Ambrosia (Kelly)",
  "vig": "libre",
  "info": "Un helicóptero al norte de Ambrosia. <b>Confirmado por 3 fuentes</b> (PowerPyx, GameTrek, GTA-Xtreme): sin vigilancia reportada.",
  "x": 6545,
  "y": 5409,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 204,
  "p": "H",
  "n": "Lake Tallaloko (Lummox)",
  "vig": "incierto",
  "info": "Helipad comunitario junto al lago. <b>Solo 1 fuente</b> (GameTrek); no pude confirmarlo ni su vigilancia con otra. Trátalo como no verificado.",
  "x": 7493,
  "y": 3013,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 205,
  "p": "H",
  "n": "Río Moreau (Lummox)",
  "vig": "vigilado",
  "info": "<b>Base de guardabosques</b> (Buckingham Maverick del parque nacional): helipad rodeado de caminos. GamesHorizon lo describe como <b>más difícil que los demás</b>: hay guardabosques; si despegas rápido los pierdes. <b>1 fuente</b> con detalle (GTA-Xtreme confirma que existe un helicóptero cerca de Moreau).",
  "x": 6758,
  "y": 2091,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 206,
  "p": "H",
  "n": "Muelle de Hyde Island (agua)",
  "vig": "incierto",
  "info": "<b>Sobre el agua:</b> helicóptero anfibio (Sea Sparrow) amarrado al muelle frente a la puerta de la isla. <b>Solo 1 fuente</b> (nota de usuario en GTABase); no verificado. Para un anfibio confirmado, mira Flamingo Island.",
  "x": 6773,
  "y": 1722,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 207,
  "p": "H",
  "n": "Helipad privado al este de Hamlet",
  "vig": "libre",
  "info": "<b>Buckingham Swift</b> (más rápido que el Maverick), en un helipad entre dos carreteras al este de Hamlet. Entras por la puerta y subes. <b>Confirmado por 4 fuentes</b> (GamesHorizon, PowerPyx, GameTrek, games.gg): sin seguridad, helicóptero desbloqueado.",
  "x": 7191,
  "y": 11261,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 208,
  "p": "H",
  "n": "Techo del hospital (Rockridge)",
  "vig": "bajo",
  "info": "<b>En el techo:</b> sube por la <b>escalera</b>; tarda un minuto y el helicóptero <b>no siempre aparece</b> (PowerPyx y GameTrek). Sin guardias reportados. <b>Suposición:</b> las guías no dicen cuál hospital (hay 3: cerca de Hamlet, Vice Beach y Vice City); esta posición es un candidato.",
  "x": 7985,
  "y": 8162,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 209,
  "p": "H",
  "n": "Helipad Downtown, Vice City",
  "vig": "bajo",
  "info": "Helipad en Downtown. <b>En el techo:</b> entra al lobby del edificio y toma el <b>ascensor</b>; busca el icono H al hacer zoom. <b>4 fuentes</b> coinciden en el acceso y en que el helicóptero casi siempre aparece (PowerPyx, GameTrek, GameSpot, games.gg). Ninguna reporta guardias. <b>Suposición:</b> robarlo a la vista de testigos o cámaras puede darte estrellas. Ubicación concreta: Game8.",
  "x": 8406,
  "y": 8753,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 210,
  "p": "H",
  "n": "Helipad en VCIA (edificio)",
  "vig": "incierto",
  "info": "<b>En el techo</b> de un edificio del aeropuerto (Game8). Sin datos de vigilancia para este helipad; ojo: robar jets en VCIA hace que lleguen cazas (PowerPyx), así que la zona es delicada.",
  "x": 6925,
  "y": 9262,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 211,
  "p": "H",
  "n": "Helipad Penmarch Isle",
  "vig": "bajo",
  "info": "Helipad en Penmarch Isle. <b>En el techo:</b> entra al lobby del edificio y toma el <b>ascensor</b>; busca el icono H al hacer zoom. <b>4 fuentes</b> coinciden en el acceso y en que el helicóptero casi siempre aparece (PowerPyx, GameTrek, GameSpot, games.gg). Ninguna reporta guardias. <b>Suposición:</b> robarlo a la vista de testigos o cámaras puede darte estrellas. Ubicación concreta: Game8.",
  "x": 9621,
  "y": 7134,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 212,
  "p": "H",
  "n": "Helipad Peacock Bay",
  "vig": "bajo",
  "info": "Helipad en Peacock Bay. <b>En el techo:</b> entra al lobby del edificio y toma el <b>ascensor</b>; busca el icono H al hacer zoom. <b>4 fuentes</b> coinciden en el acceso y en que el helicóptero casi siempre aparece (PowerPyx, GameTrek, GameSpot, games.gg). Ninguna reporta guardias. <b>Suposición:</b> robarlo a la vista de testigos o cámaras puede darte estrellas. Ubicación concreta: Game8.",
  "x": 7935,
  "y": 10585,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 213,
  "p": "H",
  "n": "Helipad Washington Island",
  "vig": "bajo",
  "info": "Helipad en Washington Island. <b>En el techo:</b> entra al lobby del edificio y toma el <b>ascensor</b>; busca el icono H al hacer zoom. <b>4 fuentes</b> coinciden en el acceso y en que el helicóptero casi siempre aparece (PowerPyx, GameTrek, GameSpot, games.gg). Ninguna reporta guardias. <b>Suposición:</b> robarlo a la vista de testigos o cámaras puede darte estrellas. Ubicación concreta: Game8.",
  "x": 10016,
  "y": 6990,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 214,
  "p": "H",
  "n": "Helipad al este de Washington Beach",
  "vig": "bajo",
  "info": "Helipad en este de Washington Beach. <b>En el techo:</b> entra al lobby del edificio y toma el <b>ascensor</b>; busca el icono H al hacer zoom. <b>4 fuentes</b> coinciden en el acceso y en que el helicóptero casi siempre aparece (PowerPyx, GameTrek, GameSpot, games.gg). Ninguna reporta guardias. <b>Suposición:</b> robarlo a la vista de testigos o cámaras puede darte estrellas. Ubicación concreta: Game8.",
  "x": 10571,
  "y": 7210,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 215,
  "p": "H",
  "n": "Helipad frente al Y Hotel Fitness Club",
  "vig": "bajo",
  "info": "Helipad en frente al Y Hotel Fitness Club. <b>En el techo:</b> entra al lobby del edificio y toma el <b>ascensor</b>; busca el icono H al hacer zoom. <b>4 fuentes</b> coinciden en el acceso y en que el helicóptero casi siempre aparece (PowerPyx, GameTrek, GameSpot, games.gg). Ninguna reporta guardias. <b>Suposición:</b> robarlo a la vista de testigos o cámaras puede darte estrellas. Ubicación concreta: Game8.",
  "x": 10366,
  "y": 7532,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 216,
  "p": "H",
  "n": "Helipad cerca del puente, Ocean Beach",
  "vig": "bajo",
  "info": "Helipad en cerca del puente de Ocean Beach. <b>En el techo:</b> entra al lobby del edificio y toma el <b>ascensor</b>; busca el icono H al hacer zoom. <b>4 fuentes</b> coinciden en el acceso y en que el helicóptero casi siempre aparece (PowerPyx, GameTrek, GameSpot, games.gg). Ninguna reporta guardias. <b>Suposición:</b> robarlo a la vista de testigos o cámaras puede darte estrellas. Ubicación concreta: Game8.",
  "x": 10381,
  "y": 8335,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 217,
  "p": "H",
  "n": "Azotea de hotel Acai Dreams (Ocean Beach)",
  "vig": "bajo",
  "info": "<b>En la azotea</b> de un hotel con bar de Ocean Beach. <b>Confirmado por 4 fuentes</b> (PowerPyx, GameTrek, Dotesports, Game8): acceso por la azotea; ninguna reporta guardias.",
  "x": 10483,
  "y": 9182,
  "dudosa": false,
  "v": 6
 },
 {
  "id": 218,
  "p": "H",
  "n": "Cárcel estatal de Leonida (Kelly)",
  "vig": "vigilado",
  "info": "Helipad <b>dentro de la prisión</b> (Game8). <b>Suposición:</b> recinto vigilado con torres de guardia; ninguna guía detalla la seguridad. 1 fuente.",
  "x": 4677,
  "y": 7404,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 219,
  "p": "H",
  "n": "Pista de Moreau (norte de Lummox)",
  "vig": "libre",
  "info": "<b>Buzzard militar</b> en una pista abandonada al norte; pasa gente de vez en cuando. <b>Confirmado por 3 fuentes</b> (GamesHorizon, PowerPyx \"extremo norte\", GameTrek): sin vigilancia. Posición aproximada.",
  "x": 5785,
  "y": 2270,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 220,
  "p": "H",
  "n": "Flamingo Island (anfibio y avión)",
  "vig": "vigilado",
  "info": "<b>Sea Sparrow</b> (anfibio militar), Maverick y Hidroavión Dodo: <b>sobre el agua</b>. <b>Las fuentes se contradicen:</b> GameTrek dice \"sin vigilancia\" y GamesHorizon avisa de que la seguridad te ve rápido; por prudencia, marcado como vigilado. Ubicación muy incierta: PowerPyx la sitúa al norte de Vice City y GamesHorizon al sureste de Leonard County.",
  "x": 9317,
  "y": 6777,
  "dudosa": true,
  "v": 6
 },
 {
  "id": 300,
  "p": "V",
  "n": "Buckingham Bourbon Windsor (Sound4Sound Studio, Stockyard)",
  "vig": "vigilado",
  "info": "Donk perlado único (base: Windsor Drop). <b>Dónde:</b> estudio Sound4Sound, Stockyard (norte de Vice City): set de fotos en la zona noroeste del edificio; entra por la puerta grande de atrás. <b>Cuidado:</b> es una operación ilegal con guardias, espera pelea. Sin cerradura, sin alarma y sin tracker; se registra con Moses. <b>Confirmado por 5 fuentes</b> (Dexerto, Insider Gaming, allthings.how, Timesaver, Guslok). En el mismo sitio hay una caja fuerte.",
  "x": 8529,
  "y": 7315,
  "dudosa": false,
  "v": 7
 },
 {
  "id": 301,
  "p": "V",
  "n": "Vapid Truth & Justice Caracara (June Warehouse, Port Gellhorn)",
  "vig": "bajo",
  "info": "Pickup 4x4 con bandera de EE. UU. rasgada; el mejor todoterreno del juego (agarre fuera de carretera 8,4). <b>Dónde:</b> operación ilegal June Warehouse, lado este de la propiedad, junto a US-9 y Glenwood Ave, bajo los árboles al lado de un quad. Sin cerradura ni tracker; registro $5.900. <b>Truco:</b> sal por la puerta lateral que tiene un hueco; la principal no se rompe. Hay guardias, pero se evitan. <b>Confirmado por 4 fuentes</b> (Vice, MetaForge, Timesaver, GTABoss). Dexerto lo sitúa en un garaje de Kolt & Associates, en Port Gellhorn: no coincide con el resto.",
  "x": 3520,
  "y": 5976,
  "dudosa": false,
  "v": 7
 }
];
