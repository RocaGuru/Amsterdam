// Lecciones: texto breve, tablas con audio y práctica.
// rows: [neerlandés, español]   drill: [frase con ___, respuesta, [opciones incorrectas], traducción]
const LESSONS = [
 {id:"sonidos", icon:"🗣️", title:"Cómo suena el neerlandés",
  intro:"Unas pocas reglas te permiten leer casi cualquier palabra. Pulsa el altavoz para oírlas.",
  rows:[["goed","g / ch → jota fuerte: «jut»"],["water","w → entre v y u inglesa: «váater»"],["vis","v → casi f: «fis»"],["wijn","ij / ei → «ei»: «vein»"],["uit","ui → «öy»: «öyt»"],["boek","oe → u: «buk»"],["nu","u → ü francesa"],["kaas","aa, ee, oo → vocales largas"],["school","sch → s + jota: «sjool»"],["zout","z → s suave: «saut»"],["ja","j → y: «ya»"],["hallo","h → aspirada, como un suspiro"]],
  tip:"En la pronunciación aproximada, las MAYÚSCULAS marcan la sílaba fuerte."},

 {id:"pronombres", icon:"👤", title:"Personas: yo, tú, él…",
  intro:"Los pronombres personales. Al hablar se usan mucho las formas cortas: je, ze, we.",
  rows:[["ik","yo"],["jij / je","tú"],["u","usted (formal)"],["hij","él"],["zij / ze","ella"],["het","ello (cosas)"],["wij / we","nosotros"],["jullie","vosotros"],["zij / ze","ellos / ellas"]],
  tip:"«u» (usted) se usa con desconocidos mayores o en sitios formales. Con jóvenes y en bares, «jij/je» es lo normal.",
  drill:[["___ ben moe.","Ik",["Jij","Wij","Zij"],"Yo estoy cansado."],["___ zijn in Amsterdam.","Wij",["Ik","Hij","Jij"],"Nosotros estamos en Ámsterdam."],["___ is mijn vriend.","Hij",["Ik","Wij","Jullie"],"Él es mi amigo."],["Spreekt ___ Engels?","u",["ik","wij","zij (plural)"],"¿Habla usted inglés?"]]},

 {id:"zijn", icon:"🟠", title:"Verbo zijn (ser / estar)",
  intro:"El verbo más importante. Igual que en inglés, sirve para «ser» y para «estar».",
  rows:[["ik ben","yo soy / estoy"],["jij bent","tú eres"],["u bent","usted es"],["hij is / zij is","él / ella es"],["wij zijn","nosotros somos"],["jullie zijn","vosotros sois"],["zij zijn","ellos son"]],
  ex:[["Ik ben moe.","Estoy cansado."],["Het is koud.","Hace frío."],["Wij zijn Spaans.","Somos españoles."],["Ben jij blij?","¿Estás contento?"]],
  drill:[["Ik ___ moe.","ben",["bent","is","zijn"],"Estoy cansado."],["Jij ___ lief.","bent",["ben","is","zijn"],"Eres majo."],["Het ___ koud.","is",["ben","bent","zijn"],"Hace frío."],["Wij ___ in Amsterdam.","zijn",["is","ben","bent"],"Estamos en Ámsterdam."],["Jullie ___ welkom.","zijn",["is","bent","ben"],"Sois bienvenidos."],["Hij ___ mijn broer.","is",["ben","bent","zijn"],"Él es mi hermano."]]},

 {id:"hebben", icon:"🟢", title:"Verbo hebben (tener)",
  intro:"«Tener». Ojo: el hambre y la sed también se «tienen», como en español.",
  rows:[["ik heb","yo tengo"],["jij hebt","tú tienes"],["u hebt / heeft","usted tiene"],["hij / zij heeft","él / ella tiene"],["wij hebben","nosotros tenemos"],["jullie hebben","vosotros tenéis"],["zij hebben","ellos tienen"]],
  ex:[["Ik heb honger.","Tengo hambre."],["Heb je wifi?","¿Tienes wifi?"],["Zij heeft een fiets.","Ella tiene una bici."],["Wij hebben geen tijd.","No tenemos tiempo."]],
  drill:[["Ik ___ dorst.","heb",["hebt","heeft","hebben"],"Tengo sed."],["Hij ___ een fiets.","heeft",["heb","hebt","hebben"],"Él tiene una bici."],["Wij ___ een reservering.","hebben",["heb","heeft","hebt"],"Tenemos una reserva."],["Jij ___ gelijk.","hebt",["heb","hebben","heeft"],"Tienes razón."]]},

 {id:"regulares", icon:"🔁", title:"Verbos regulares (presente)",
  intro:"Regla fácil. Quita -en al infinitivo y tienes la raíz: werken → werk.<br>• ik → raíz: ik werk<br>• jij / hij / zij / u → raíz + t: jij werkt<br>• wij / jullie / zij → infinitivo: wij werken",
  rows:[["ik werk","yo trabajo"],["jij werkt","tú trabajas"],["hij werkt","él trabaja"],["wij werken","nosotros trabajamos"],["ik woon","yo vivo"],["hij woont","él vive"],["ik spreek","yo hablo"],["jij spreekt","tú hablas"]],
  tip:"Truco 1: si la vocal suena larga, se escribe doble: wonen → ik woon, spreken → ik spreek.<br>Truco 2: al preguntar con «jij», la t desaparece: «Jij werkt» → «Werk jij?»",
  drill:[["Ik ___ in Spanje. (wonen)","woon",["woont","wonen","won"],"Vivo en España."],["Hij ___ Engels. (spreken)","spreekt",["spreek","spreken","sprekt"],"Él habla inglés."],["Wij ___ koffie. (drinken)","drinken",["drink","drinkt","drinke"],"Bebemos café."],["Jij ___ veel. (werken)","werkt",["werk","werken","werkte"],"Trabajas mucho."],["___ jij Nederlands? (spreken)","Spreek",["Spreekt","Spreken","Sprekt"],"¿Hablas neerlandés?"],["Zij ___ een stroopwafel. (eten)","eet",["eten","eett","eat"],"Ella come un stroopwafel."]]},

 {id:"irregulares", icon:"⚡", title:"Verbos clave: ir, querer, poder, tener que",
  intro:"Son los más útiles en un viaje. Cuando van con otro verbo, ese otro va AL FINAL en infinitivo: «Ik wil koffie drinken» = Quiero beber café.",
  rows:[["ik ga / jij gaat / wij gaan","ir"],["ik wil / jij wilt / wij willen","querer"],["ik kan / jij kunt / wij kunnen","poder (saber hacer)"],["ik mag / jij mag / wij mogen","poder (tener permiso)"],["ik moet / jij moet / wij moeten","tener que"],["ik doe / jij doet / wij doen","hacer"]],
  ex:[["Ik ga naar huis.","Me voy a casa."],["Ik wil een fiets huren.","Quiero alquilar una bici."],["Kunt u mij helpen?","¿Me puede ayudar?"],["Mag ik betalen?","¿Puedo pagar?"],["Ik moet gaan.","Tengo que irme."]],
  drill:[["Ik ___ naar het museum.","ga",["gaat","gaan","gaa"],"Voy al museo."],["Ik ___ een biertje.","wil",["wilt","willen","wilen"],"Quiero una cervecita."],["Wij ___ naar Amsterdam.","gaan",["ga","gaat","gaen"],"Vamos a Ámsterdam."],["___ ik hier pinnen?","Kan",["Kunnen","Kunt","Kann"],"¿Puedo pagar aquí con tarjeta?"],["Ik ___ gaan.","moet",["moeten","moett","moe"],"Tengo que irme."],["Ik wil koffie ___.","drinken",["drink","drinkt","drinke"],"Quiero beber café."]]},

 {id:"negacion", icon:"🚫", title:"Decir NO: niet y geen",
  intro:"• <b>geen</b> = «ningún / no» delante de un sustantivo sin «de/het»: Ik heb geen tijd.<br>• <b>niet</b> = para todo lo demás (verbos, adjetivos…): Ik begrijp het niet. Het is niet duur.",
  ex:[["Ik heb geen tijd.","No tengo tiempo."],["Ik spreek geen Nederlands.","No hablo neerlandés."],["Ik begrijp het niet.","No lo entiendo."],["Het is niet ver.","No está lejos."],["Geen probleem.","No hay problema."]],
  drill:[["Ik heb ___ geld.","geen",["niet","nee","nooit"],"No tengo dinero."],["Het is ___ duur.","niet",["geen","nee","nog"],"No es caro."],["Ik weet het ___.","niet",["geen","nee","nooit"],"No lo sé."],["Wij hebben ___ kinderen.","geen",["niet","nee","nu"],"No tenemos hijos."]]},

 {id:"preguntas", icon:"❓", title:"Hacer preguntas",
  intro:"Para preguntar, el verbo va primero: «Jij bent moe» → «Ben jij moe?».<br>Con palabra interrogativa: palabra + verbo + sujeto: «Waar woon jij?»",
  rows:[["wat","qué"],["waar","dónde"],["wanneer","cuándo"],["wie","quién"],["hoe","cómo"],["hoeveel","cuánto"],["waarom","por qué"],["welke","cuál"]],
  ex:[["Waar is het station?","¿Dónde está la estación?"],["Hoe heet je?","¿Cómo te llamas?"],["Hoeveel kost het?","¿Cuánto cuesta?"],["Wanneer gaat de trein?","¿Cuándo sale el tren?"],["Wie is dat?","¿Quién es ese?"]],
  drill:[["___ is de wc?","Waar",["Wat","Wie","Hoe"],"¿Dónde está el baño?"],["___ kost dit?","Hoeveel",["Waar","Wie","Wanneer"],"¿Cuánto cuesta esto?"],["___ heet je?","Hoe",["Wat","Waar","Wie"],"¿Cómo te llamas?"],["___ is dat?","Wat",["Waar","Hoeveel","Wanneer"],"¿Qué es eso?"],["___ vertrekt de trein?","Wanneer",["Wie","Wat","Hoeveel"],"¿Cuándo sale el tren?"]]},

 {id:"articulos", icon:"📦", title:"de, het, een (el, la, un)",
  intro:"• <b>de</b> = el/la para la mayoría de palabras (de man, de vrouw).<br>• <b>het</b> = el/la para un tercio de palabras (het huis, het bier).<br>• <b>een</b> = un / una, siempre igual.<br>• En plural, SIEMPRE <b>de</b>: de kinderen.",
  ex:[["de koffie","el café"],["het water","el agua"],["een fiets","una bici"],["het meisje","la chica"],["het biertje","la cervecita"]],
  tip:"Las palabras que acaban en -je (diminutivos) siempre llevan «het»: het biertje, het kaartje. Aprende cada palabra con su artículo; en la app ya vienen así.",
  drill:[["___ koffie","de",["het","den","des"],"el café"],["___ water","het",["de","den","des"],"el agua"],["___ kaartje","het",["de","den","des"],"el billete"],["___ kinderen","de",["het","den","des"],"los niños"],["___ bier","het",["de","den","des"],"la cerveza"],["___ fiets","de",["het","den","des"],"la bici"]]},

 {id:"adjetivos", icon:"✨", title:"Adjetivos: cuándo añadir -e",
  intro:"• Después del verbo, sin cambios: «De stad is mooi».<br>• Delante del sustantivo, se añade -e: «de mooie stad», «een mooie stad».<br>• Excepción: con «een» + palabra de «het», sin -e: «een groot huis».",
  ex:[["Het huis is groot.","La casa es grande."],["het grote huis","la casa grande"],["een groot huis","una casa grande"],["De stad is mooi.","La ciudad es bonita."],["een mooie stad","una ciudad bonita"],["lekkere koffie","café rico"]],
  tip:"Si te equivocas con la -e, se te entiende igual. No te agobies con esto.",
  drill:[["De stad is ___.","mooi",["mooie","mooies","moois"],"La ciudad es bonita."],["een ___ stad","mooie",["mooi","mooier","moois"],"una ciudad bonita"],["een ___ huis","groot",["grote","groten","groots"],"una casa grande"],["het ___ huis","grote",["groot","groten","groots"],"la casa grande"]]},

 {id:"posesivos", icon:"🔑", title:"Mi, tu, su…",
  intro:"Los posesivos. No cambian con el plural: mijn fiets, mijn fietsen.",
  rows:[["mijn","mi / mis"],["jouw / je","tu / tus"],["uw","su (de usted)"],["zijn","su (de él)"],["haar","su (de ella)"],["ons / onze","nuestro (ons con palabras «het»)"],["jullie","vuestro"],["hun","su (de ellos)"]],
  ex:[["Dit is mijn vrouw.","Esta es mi mujer."],["Waar is je hotel?","¿Dónde está tu hotel?"],["Ik ben mijn sleutel kwijt.","He perdido mi llave."],["Onze kamer is klein.","Nuestra habitación es pequeña."]],
  drill:[["Dit is ___ man. (mi)","mijn",["haar","zijn","hun"],"Este es mi marido."],["Waar is ___ fiets? (tu)","jouw",["mijn","uw","hun"],"¿Dónde está tu bici?"],["Dat is ___ moeder. (de ella)","haar",["zijn","mijn","hun"],"Esa es su madre."],["___ kamer is groot. (nuestra)","Onze",["Ons","Hun","Mijn"],"Nuestra habitación es grande."]]},

 {id:"hora", icon:"⏰", title:"Números y la hora",
  intro:"• Del 21 al 99 se dice al revés: «uno-y-veinte» = eenentwintig.<br>• ¡Cuidado! «half drie» NO es las 3:30, es las <b>2:30</b> (media hacia las tres).",
  ex:[["eenentwintig","21"],["vijfendertig","35"],["Het is drie uur.","Son las tres."],["Het is half drie.","Son las dos y media."],["Het is kwart over vier.","Son las cuatro y cuarto."],["Het is kwart voor vijf.","Son las cinco menos cuarto."]],
  drill:[["Las 2:30 = half ___","drie",["twee","vier","een"],"Son las dos y media."],["21 = ___","eenentwintig",["twintigeen","tweeëntwintig","eentwintig"],"21"],["Las 4:30 = half ___","vijf",["vier","zes","drie"],"Son las cuatro y media."],["Las 3:15 = kwart ___ drie","over",["voor","half","na"],"Son las tres y cuarto."]]}
];
