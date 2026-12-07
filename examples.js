// Frases de ejemplo para las 500 palabras más frecuentes: palabra -> [neerlandés, español]
const EX = {
"de": [
"De koffie is warm.",
"El café está caliente."
],
"van": [
"Dit is de fiets van mijn broer.",
"Esta es la bici de mi hermano."
],
"het": [
"Het huis is groot.",
"La casa es grande."
],
"een": [
"Ik wil een biertje.",
"Quiero una cerveza."
],
"en": [
"Koffie en thee, alstublieft.",
"Café y té, por favor."
],
"in": [
"Ik ben in Amsterdam.",
"Estoy en Ámsterdam."
],
"is": [
"Het museum is open.",
"El museo está abierto."
],
"op": [
"Het boek ligt op de tafel.",
"El libro está sobre la mesa."
],
"ik": [
"Ik kom uit Spanje.",
"Soy de España."
],
"dat": [
"Ik denk dat het gaat regenen.",
"Creo que va a llover."
],
"voor": [
"Dit cadeau is voor jou.",
"Este regalo es para ti."
],
"je": [
"Hoe heet je?",
"¿Cómo te llamas?"
],
"te": [
"Het is te duur.",
"Es demasiado caro."
],
"met": [
"Koffie met melk, graag.",
"Café con leche, por favor."
],
"niet": [
"Ik begrijp het niet.",
"No lo entiendo."
],
"zijn": [
"Wij zijn moe.",
"Estamos cansados."
],
"die": [
"Die man is mijn vader.",
"Ese hombre es mi padre."
],
"als": [
"Als het regent, blijf ik thuis.",
"Si llueve, me quedo en casa."
],
"er": [
"Er is een probleem.",
"Hay un problema."
],
"maar": [
"Het is mooi, maar duur.",
"Es bonito, pero caro."
],
"om": [
"De trein vertrekt om drie uur.",
"El tren sale a las tres."
],
"aan": [
"De foto hangt aan de muur.",
"La foto cuelga en la pared."
],
"hij": [
"Hij spreekt Engels.",
"Él habla inglés."
],
"ook": [
"Ik wil ook een koffie.",
"Yo también quiero un café."
],
"ze": [
"Ze woont in Utrecht.",
"Ella vive en Utrecht."
],
"door": [
"We lopen door het park.",
"Caminamos por el parque."
],
"naar": [
"Ik ga naar het station.",
"Voy a la estación."
],
"uit": [
"Hij komt uit Duitsland.",
"Él es de Alemania."
],
"bij": [
"Ik ben bij mijn vriend.",
"Estoy en casa de mi amigo."
],
"dan": [
"Eerst eten, dan slapen.",
"Primero comer, luego dormir."
],
"dit": [
"Wat is dit?",
"¿Qué es esto?"
],
"was": [
"Het was een mooie dag.",
"Fue un día bonito."
],
"we": [
"We gaan naar huis.",
"Nos vamos a casa."
],
"wat": [
"Wat wil je drinken?",
"¿Qué quieres beber?"
],
"heeft": [
"Zij heeft een kat.",
"Ella tiene un gato."
],
"of": [
"Koffie of thee?",
"¿Café o té?"
],
"over": [
"Het boek gaat over Amsterdam.",
"El libro trata sobre Ámsterdam."
],
"nog": [
"Ik ben nog niet klaar.",
"Todavía no he terminado."
],
"deze": [
"Ik neem deze tas.",
"Me llevo este bolso."
],
"hebben": [
"Wij hebben honger.",
"Tenemos hambre."
],
"kan": [
"Ik kan niet zwemmen.",
"No sé nadar."
],
"meer": [
"Ik wil meer water.",
"Quiero más agua."
],
"zo": [
"Het is zo mooi hier!",
"¡Esto es tan bonito!"
],
"al": [
"Ik ben al in het hotel.",
"Ya estoy en el hotel."
],
"geen": [
"Ik heb geen tijd.",
"No tengo tiempo."
],
"mijn": [
"Dit is mijn kamer.",
"Esta es mi habitación."
],
"wel": [
"Ik drink geen bier, maar wel wijn.",
"No bebo cerveza, pero vino sí."
],
"tot": [
"De winkel is open tot zes uur.",
"La tienda abre hasta las seis."
],
"u": [
"Kunt u mij helpen?",
"¿Me puede ayudar?"
],
"wordt": [
"Het wordt koud vanavond.",
"Esta noche va a hacer frío."
],
"heb": [
"Ik heb een vraag.",
"Tengo una pregunta."
],
"worden": [
"Ik wil kok worden.",
"Quiero ser cocinero."
],
"nu": [
"Ik moet nu gaan.",
"Tengo que irme ahora."
],
"haar": [
"Haar naam is Anna.",
"Se llama Anna (su nombre es Anna)."
],
"ben": [
"Ik ben moe.",
"Estoy cansado."
],
"kunnen": [
"We kunnen morgen gaan.",
"Podemos ir mañana."
],
"veel": [
"Er zijn veel fietsen.",
"Hay muchas bicis."
],
"jaar": [
"Ik woon hier al een jaar.",
"Vivo aquí desde hace un año."
],
"me": [
"Kun je me helpen?",
"¿Me puedes ayudar?"
],
"moet": [
"Ik moet werken.",
"Tengo que trabajar."
],
"hoe": [
"Hoe gaat het?",
"¿Qué tal?"
],
"mensen": [
"Er zijn veel mensen op straat.",
"Hay mucha gente en la calle."
],
"na": [
"Na het eten gaan we wandelen.",
"Después de comer vamos a pasear."
],
"ons": [
"Kom bij ons eten!",
"¡Ven a comer con nosotros!"
],
"waar": [
"Waar is de wc?",
"¿Dónde está el baño?"
],
"werd": [
"Hij werd ziek.",
"Se puso enfermo."
],
"goed": [
"Het eten is goed.",
"La comida está buena."
],
"gaan": [
"Zullen we gaan?",
"¿Nos vamos?"
],
"gaat": [
"De trein gaat naar Utrecht.",
"El tren va a Utrecht."
],
"onze": [
"Onze kamer is klein.",
"Nuestra habitación es pequeña."
],
"wil": [
"Ik wil een fiets huren.",
"Quiero alquilar una bici."
],
"zich": [
"Hij voelt zich niet goed.",
"Él no se encuentra bien."
],
"zou": [
"Ik zou graag een tafel willen.",
"Me gustaría una mesa."
],
"doen": [
"Wat ga je vandaag doen?",
"¿Qué vas a hacer hoy?"
],
"andere": [
"Heeft u een andere maat?",
"¿Tiene otra talla?"
],
"hier": [
"Ik woon hier.",
"Vivo aquí."
],
"dus": [
"Het regent, dus ik neem de tram.",
"Llueve, así que cojo el tranvía."
],
"tegen": [
"Ajax speelt tegen PSV.",
"El Ajax juega contra el PSV."
],
"maken": [
"Ik wil een foto maken.",
"Quiero hacer una foto."
],
"alleen": [
"Ik reis alleen.",
"Viajo solo."
],
"mij": [
"Geef het aan mij.",
"Dámelo a mí."
],
"onder": [
"De kat zit onder de tafel.",
"El gato está debajo de la mesa."
],
"had": [
"Ik had geen geld.",
"No tenía dinero."
],
"hun": [
"Dat is hun huis.",
"Esa es su casa (de ellos)."
],
"twee": [
"Twee koffie, alstublieft.",
"Dos cafés, por favor."
],
"nieuwe": [
"Ik heb een nieuwe telefoon.",
"Tengo un móvil nuevo."
],
"weer": [
"Het is mooi weer vandaag.",
"Hoy hace buen tiempo."
],
"zien": [
"Ik wil de grachten zien.",
"Quiero ver los canales."
],
"zal": [
"Ik zal je helpen.",
"Te ayudaré."
],
"jij": [
"Wat wil jij drinken?",
"¿Qué quieres beber tú?"
],
"moeten": [
"We moeten de trein halen.",
"Tenemos que coger el tren."
],
"eerste": [
"Dit is mijn eerste keer in Amsterdam.",
"Es mi primera vez en Ámsterdam."
],
"komt": [
"De bus komt over vijf minuten.",
"El autobús llega en cinco minutos."
],
"wij": [
"Wij komen uit Spanje.",
"Nosotros somos de España."
],
"echt": [
"Dat is echt lekker!",
"¡Está riquísimo, de verdad!"
],
"eens": [
"Ik wil het eens proberen.",
"Quiero probarlo alguna vez."
],
"daar": [
"Het hotel is daar.",
"El hotel está allí."
],
"heel": [
"Het is heel koud.",
"Hace mucho frío."
],
"toch": [
"Je komt toch ook?",
"Tú también vienes, ¿verdad?"
],
"dag": [
"Fijne dag!",
"¡Que tengas un buen día!"
],
"mee": [
"Ga je mee?",
"¿Vienes conmigo?"
],
"staat": [
"De fiets staat buiten.",
"La bici está fuera."
],
"alle": [
"Alle winkels zijn dicht.",
"Todas las tiendas están cerradas."
],
"tijd": [
"Heb je tijd?",
"¿Tienes tiempo?"
],
"zij": [
"Zij is mijn zus.",
"Ella es mi hermana."
],
"zoals": [
"Ik eet graag Nederlands eten, zoals stroopwafels.",
"Me gusta la comida holandesa, como los stroopwafels."
],
"iets": [
"Wil je iets drinken?",
"¿Quieres beber algo?"
],
"komen": [
"Wanneer komen jullie?",
"¿Cuándo venís?"
],
"leven": [
"Het leven is mooi.",
"La vida es bonita."
],
"omdat": [
"Ik blijf thuis omdat ik ziek ben.",
"Me quedo en casa porque estoy enfermo."
],
"toen": [
"Toen ik jong was, woonde ik in Madrid.",
"Cuando era joven, vivía en Madrid."
],
"ga": [
"Ik ga naar de markt.",
"Voy al mercado."
],
"waren": [
"We waren gisteren in Haarlem.",
"Ayer estuvimos en Haarlem."
],
"hem": [
"Ik ken hem niet.",
"No lo conozco."
],
"jullie": [
"Komen jullie ook?",
"¿Venís vosotros también?"
],
"tijdens": [
"Tijdens de vlucht slaap ik.",
"Durante el vuelo duermo."
],
"altijd": [
"Het regent hier altijd!",
"¡Aquí siempre llueve!"
],
"tussen": [
"Het café is tussen de bank en de kerk.",
"El café está entre el banco y la iglesia."
],
"ja": [
"Ja, graag!",
"¡Sí, por favor!"
],
"weet": [
"Ik weet het niet.",
"No lo sé."
],
"wie": [
"Wie is dat?",
"¿Quién es ese?"
],
"laten": [
"Kunt u mij de weg laten zien?",
"¿Me puede enseñar el camino?"
],
"waarom": [
"Waarom is de winkel dicht?",
"¿Por qué está cerrada la tienda?"
],
"alles": [
"Dat is alles, dank u.",
"Eso es todo, gracias."
],
"net": [
"De trein is net vertrokken.",
"El tren acaba de salir."
],
"via": [
"We rijden via Utrecht.",
"Vamos pasando por Utrecht."
],
"even": [
"Wacht even!",
"¡Espera un momento!"
],
"gewoon": [
"Ik wil gewoon een koffie.",
"Solo quiero un café normal."
],
"grote": [
"Een grote pizza, alstublieft.",
"Una pizza grande, por favor."
],
"man": [
"De man bij de deur is aardig.",
"El hombre de la puerta es amable."
],
"terug": [
"Ik kom zo terug.",
"Ahora vuelvo."
],
"af": [
"Het werk is af.",
"El trabajo está terminado."
],
"laat": [
"Hoe laat is het?",
"¿Qué hora es?"
],
"zonder": [
"Een pizza zonder vlees.",
"Una pizza sin carne."
],
"uur": [
"De film duurt twee uur.",
"La película dura dos horas."
],
"steeds": [
"Het wordt steeds kouder.",
"Hace cada vez más frío."
],
"zie": [
"Ik zie de kerk!",
"¡Veo la iglesia!"
],
"bent": [
"Je bent heel aardig.",
"Eres muy amable."
],
"eigen": [
"Ik heb mijn eigen kamer.",
"Tengo mi propia habitación."
],
"keer": [
"Nog een keer, alstublieft.",
"Otra vez, por favor."
],
"maakt": [
"Hij maakt het ontbijt.",
"Él prepara el desayuno."
],
"willen": [
"Wij willen betalen.",
"Queremos pagar."
],
"iedereen": [
"Iedereen fietst hier.",
"Aquí todo el mundo va en bici."
],
"weg": [
"Mijn fiets is weg!",
"¡Mi bici ha desaparecido!"
],
"hele": [
"Ik heb de hele dag gelopen.",
"He caminado todo el día."
],
"iemand": [
"Spreekt iemand Spaans?",
"¿Alguien habla español?"
],
"binnen": [
"Het is warm binnen.",
"Dentro hace calor."
],
"uw": [
"Mag ik uw paspoort zien?",
"¿Puedo ver su pasaporte?"
],
"werden": [
"De dagen werden korter.",
"Los días se hicieron más cortos."
],
"werk": [
"Ik ga naar mijn werk.",
"Voy al trabajo."
],
"nooit": [
"Ik ben nooit in Rotterdam geweest.",
"Nunca he estado en Róterdam."
],
"zit": [
"Ik zit in de trein.",
"Estoy en el tren."
],
"één": [
"Ik wil maar één kaartje.",
"Solo quiero un billete."
],
"drie": [
"Ik blijf drie dagen.",
"Me quedo tres días."
],
"zelf": [
"Ik doe het zelf.",
"Lo hago yo mismo."
],
"aantal": [
"Een aantal winkels is open.",
"Unas cuantas tiendas están abiertas."
],
"geven": [
"Kunt u mij de rekening geven?",
"¿Me puede dar la cuenta?"
],
"hebt": [
"Jij hebt gelijk.",
"Tienes razón."
],
"kinderen": [
"De kinderen spelen buiten.",
"Los niños juegan fuera."
],
"samen": [
"We eten samen.",
"Comemos juntos."
],
"vinden": [
"Ik kan mijn sleutel niet vinden.",
"No encuentro mi llave."
],
"kunt": [
"Je kunt hier betalen.",
"Puedes pagar aquí."
],
"plaats": [
"Is deze plaats vrij?",
"¿Está libre este sitio?"
],
"snel": [
"De trein is snel.",
"El tren es rápido."
],
"toe": [
"Doe de deur toe, alsjeblieft.",
"Cierra la puerta, por favor."
],
"deel": [
"Een deel van de stad is heel oud.",
"Una parte de la ciudad es muy antigua."
],
"elkaar": [
"We zien elkaar morgen.",
"Nos vemos mañana."
],
"huis": [
"Ons huis is bij het park.",
"Nuestra casa está junto al parque."
],
"laatste": [
"Dit is de laatste trein.",
"Este es el último tren."
],
"mag": [
"Mag ik hier zitten?",
"¿Puedo sentarme aquí?"
],
"nodig": [
"Ik heb hulp nodig.",
"Necesito ayuda."
],
"vanaf": [
"Vanaf morgen ben ik vrij.",
"A partir de mañana estoy libre."
],
"vind": [
"Ik vind Amsterdam mooi.",
"Ámsterdam me parece bonita."
],
"vrouw": [
"De vrouw bij de kassa is vriendelijk.",
"La mujer de la caja es amable."
],
"weten": [
"Wil je het weten?",
"¿Quieres saberlo?"
],
"doet": [
"Wat doet hij?",
"¿Qué hace él?"
],
"krijgen": [
"Kan ik de bon krijgen?",
"¿Me da el ticket?"
],
"want": [
"Ik neem een jas, want het is koud.",
"Cojo un abrigo, porque hace frío."
],
"allemaal": [
"We zijn allemaal moe.",
"Todos estamos cansados."
],
"beter": [
"Het gaat al beter.",
"Ya va mejor."
],
"erg": [
"Het is erg druk.",
"Hay muchísima gente."
],
"staan": [
"We staan in de rij.",
"Estamos en la cola."
],
"zeggen": [
"Wat wil je zeggen?",
"¿Qué quieres decir?"
],
"zegt": [
"Wat zegt hij?",
"¿Qué dice él?"
],
"denk": [
"Ik denk het wel.",
"Creo que sí."
],
"gemaakt": [
"Ik heb een foto gemaakt.",
"He hecho una foto."
],
"land": [
"Nederland is een klein land.",
"Los Países Bajos son un país pequeño."
],
"naam": [
"Wat is uw naam?",
"¿Cuál es su nombre?"
],
"zeker": [
"Weet je het zeker?",
"¿Estás seguro?"
],
"zullen": [
"Zullen we een koffie drinken?",
"¿Tomamos un café?"
],
"misschien": [
"Misschien morgen.",
"Quizá mañana."
],
"stad": [
"Amsterdam is een mooie stad.",
"Ámsterdam es una ciudad bonita."
],
"verschillende": [
"Er zijn verschillende musea.",
"Hay diferentes museos."
],
"volgens": [
"Volgens mij is het daar.",
"Creo que está allí."
],
"anders": [
"Kom snel, anders missen we de trein.",
"Ven rápido, si no perdemos el tren."
],
"goede": [
"Dat is een goede vraag.",
"Es una buena pregunta."
],
"houden": [
"Wij houden van kaas.",
"Nos encanta el queso."
],
"volgende": [
"De volgende halte is Centraal Station.",
"La próxima parada es la Estación Central."
],
"blijven": [
"Hoe lang blijven jullie?",
"¿Cuánto tiempo os quedáis?"
],
"graag": [
"Ik drink graag koffie.",
"Me gusta tomar café."
],
"jou": [
"Ik zie jou morgen.",
"Te veo mañana."
],
"kwam": [
"Hij kwam te laat.",
"Llegó tarde."
],
"verder": [
"Loop verder rechtdoor.",
"Sigue todo recto."
],
"wanneer": [
"Wanneer gaat de winkel open?",
"¿Cuándo abre la tienda?"
],
"beste": [
"Dit is de beste stroopwafel!",
"¡Este es el mejor stroopwafel!"
],
"lang": [
"De rij is lang.",
"La cola es larga."
],
"niets": [
"Ik heb niets gezien.",
"No he visto nada."
],
"per": [
"Het kost tien euro per persoon.",
"Cuesta diez euros por persona."
],
"vandaag": [
"Vandaag is het zondag.",
"Hoy es domingo."
],
"vragen": [
"Ik ga het aan de ober vragen.",
"Se lo voy a preguntar al camarero."
],
"werken": [
"Veel mensen werken in de stad.",
"Mucha gente trabaja en la ciudad."
],
"dagen": [
"Ik ben hier vijf dagen.",
"Estoy aquí cinco días."
],
"eerst": [
"Eerst betalen, alstublieft.",
"Primero pague, por favor."
],
"elke": [
"Ik drink elke dag koffie.",
"Tomo café todos los días."
],
"vraag": [
"Goede vraag!",
"¡Buena pregunta!"
],
"zelfs": [
"Zelfs in de winter fietsen ze.",
"Incluso en invierno van en bici."
],
"gebruikt": [
"Ik heb de kaart gebruikt.",
"He usado el mapa."
],
"gezien": [
"Heb je de film gezien?",
"¿Has visto la película?"
],
"ging": [
"Ik ging gisteren naar het museum.",
"Ayer fui al museo."
],
"nee": [
"Nee, dank je.",
"No, gracias."
],
"wereld": [
"Amsterdam is bekend in de hele wereld.",
"Ámsterdam es conocida en todo el mundo."
],
"helemaal": [
"Ik ben helemaal nat!",
"¡Estoy empapado!"
],
"jaren": [
"Ik woon hier al jaren.",
"Vivo aquí desde hace años."
],
"kom": [
"Kom je ook?",
"¿Vienes tú también?"
],
"lijkt": [
"Dat lijkt me een goed idee.",
"Me parece una buena idea."
],
"paar": [
"Ik blijf een paar dagen.",
"Me quedo unos días."
],
"doe": [
"Wat doe ik nu?",
"¿Qué hago ahora?"
],
"foto": [
"Mag ik een foto maken?",
"¿Puedo hacer una foto?"
],
"geld": [
"Ik heb geen geld bij me.",
"No llevo dinero encima."
],
"kijk": [
"Kijk, een molen!",
"¡Mira, un molino!"
],
"vooral": [
"Ik hou vooral van kaas.",
"Me gusta sobre todo el queso."
],
"leuk": [
"Amsterdam is leuk!",
"¡Ámsterdam mola!"
],
"nemen": [
"We nemen de tram.",
"Cogemos el tranvía."
],
"vaak": [
"Het regent hier vaak.",
"Aquí llueve a menudo."
],
"achter": [
"Het hotel is achter het station.",
"El hotel está detrás de la estación."
],
"gedaan": [
"Wat heb je vandaag gedaan?",
"¿Qué has hecho hoy?"
],
"groot": [
"Het museum is groot.",
"El museo es grande."
],
"natuurlijk": [
"Natuurlijk kun je meekomen.",
"Claro que puedes venir."
],
"sinds": [
"Ik ben hier sinds maandag.",
"Estoy aquí desde el lunes."
],
"bijna": [
"Het is bijna vijf uur.",
"Son casi las cinco."
],
"geeft": [
"Zij geeft mij een kaart.",
"Ella me da un mapa."
],
"kijken": [
"We kijken naar de boten.",
"Miramos los barcos."
],
"mooi": [
"Wat mooi!",
"¡Qué bonito!"
],
"week": [
"Volgende week ga ik naar huis.",
"La semana que viene vuelvo a casa."
],
"dood": [
"De plant is dood.",
"La planta está muerta."
],
"hadden": [
"We hadden veel plezier.",
"Nos lo pasamos muy bien."
],
"familie": [
"Mijn familie woont in Spanje.",
"Mi familia vive en España."
],
"kon": [
"Ik kon niet slapen.",
"No pude dormir."
],
"nieuws": [
"Heb je het nieuws gezien?",
"¿Has visto las noticias?"
],
"rond": [
"We fietsen rond het meer.",
"Damos una vuelta en bici alrededor del lago."
],
"wilt": [
"Wilt u iets drinken?",
"¿Quiere beber algo?"
],
"zitten": [
"Waar willen jullie zitten?",
"¿Dónde queréis sentaros?"
],
"jouw": [
"Is dit jouw jas?",
"¿Es este tu abrigo?"
],
"kleine": [
"Een kleine koffie, alstublieft.",
"Un café pequeño, por favor."
],
"moment": [
"Een moment, alstublieft.",
"Un momento, por favor."
],
"tweede": [
"Neem de tweede straat links.",
"Coge la segunda calle a la izquierda."
],
"vrouwen": [
"De vrouwen fietsen naar huis.",
"Las mujeres vuelven a casa en bici."
],
"ligt": [
"Het hotel ligt in het centrum.",
"El hotel está en el centro."
],
"manier": [
"Dat is de beste manier.",
"Esa es la mejor manera."
],
"politie": [
"Bel de politie!",
"¡Llama a la policía!"
],
"welke": [
"Welke tram gaat naar het museum?",
"¿Qué tranvía va al museo?"
],
"buiten": [
"Zullen we buiten zitten?",
"¿Nos sentamos fuera?"
],
"enkele": [
"Enkele mensen spreken Spaans.",
"Algunas personas hablan español."
],
"geleden": [
"Ik was hier twee jaar geleden.",
"Estuve aquí hace dos años."
],
"geweest": [
"Ben je al in het museum geweest?",
"¿Ya has estado en el museo?"
],
"kun": [
"Kun je dat herhalen?",
"¿Puedes repetirlo?"
],
"water": [
"Een glas water, alstublieft.",
"Un vaso de agua, por favor."
],
"zei": [
"Wat zei je?",
"¿Qué has dicho?"
],
"eten": [
"Waar kunnen we goed eten?",
"¿Dónde se puede comer bien?"
],
"klaar": [
"Ben je klaar?",
"¿Estás listo?"
],
"mannen": [
"Twee mannen spelen muziek.",
"Dos hombres tocan música."
],
"nieuw": [
"Mijn telefoon is nieuw.",
"Mi móvil es nuevo."
],
"oude": [
"De oude kerk is prachtig.",
"La iglesia vieja es preciosa."
],
"denken": [
"Ik moet even denken.",
"Tengo que pensarlo un momento."
],
"helpen": [
"Kan ik u helpen?",
"¿Le puedo ayudar?"
],
"hoop": [
"Ik hoop dat het niet regent.",
"Espero que no llueva."
],
"minder": [
"Minder suiker, alstublieft.",
"Menos azúcar, por favor."
],
"nou": [
"Nou, dat is lekker!",
"¡Bueno, esto está rico!"
],
"open": [
"Is de winkel open?",
"¿Está abierta la tienda?"
],
"beetje": [
"Ik spreek een beetje Nederlands.",
"Hablo un poco de neerlandés."
],
"bekend": [
"Dit café is heel bekend.",
"Este café es muy conocido."
],
"dingen": [
"Ik moet nog veel dingen kopen.",
"Todavía tengo que comprar muchas cosas."
],
"genoeg": [
"Ik heb genoeg gegeten.",
"Ya he comido bastante."
],
"groep": [
"We zijn een groep van vijf.",
"Somos un grupo de cinco."
],
"later": [
"Ik bel je later.",
"Te llamo más tarde."
],
"mogelijk": [
"Is het mogelijk om te pinnen?",
"¿Se puede pagar con tarjeta?"
],
"ziet": [
"Je ziet er moe uit.",
"Pareces cansado."
],
"auto": [
"We gaan niet met de auto.",
"No vamos en coche."
],
"school": [
"De kinderen gaan naar school.",
"Los niños van al colegio."
],
"soms": [
"Soms is de zon er.",
"A veces sale el sol."
],
"thuis": [
"Ik ben vanavond thuis.",
"Esta noche estoy en casa."
],
"film": [
"De film begint om acht uur.",
"La película empieza a las ocho."
],
"gebruiken": [
"Mag ik de wc gebruiken?",
"¿Puedo usar el baño?"
],
"krijgt": [
"Iedereen krijgt een kaartje.",
"Todo el mundo recibe un billete."
],
"mooie": [
"Wat een mooie stad!",
"¡Qué ciudad tan bonita!"
],
"niks": [
"Er is niks aan de hand.",
"No pasa nada."
],
"spelen": [
"De kinderen spelen in het park.",
"Los niños juegan en el parque."
],
"zoek": [
"Ik zoek het station.",
"Busco la estación."
],
"blijft": [
"Hij blijft vandaag thuis.",
"Hoy se queda en casa."
],
"terwijl": [
"Ik lees terwijl ik wacht.",
"Leo mientras espero."
],
"vier": [
"We blijven vier dagen.",
"Nos quedamos cuatro días."
],
"zeg": [
"Hoe zeg je dat in het Nederlands?",
"¿Cómo se dice eso en neerlandés?"
],
"eigenlijk": [
"Eigenlijk wil ik thee.",
"En realidad quiero té."
],
"informatie": [
"Waar kan ik informatie krijgen?",
"¿Dónde puedo conseguir información?"
],
"pas": [
"Ik ben pas net aangekomen.",
"Acabo de llegar."
],
"probleem": [
"Geen probleem!",
"¡Sin problema!"
],
"vindt": [
"Hij vindt het museum mooi.",
"A él le parece bonito el museo."
],
"maak": [
"Ik maak een foto van de gracht.",
"Hago una foto del canal."
],
"ooit": [
"Ben je ooit in Spanje geweest?",
"¿Has estado alguna vez en España?"
],
"soort": [
"Wat voor soort kaas is dit?",
"¿Qué tipo de queso es este?"
],
"vader": [
"Mijn vader houdt van voetbal.",
"A mi padre le encanta el fútbol."
],
"vrienden": [
"Ik ben hier met vrienden.",
"Estoy aquí con amigos."
],
"zeer": [
"Het eten was zeer lekker.",
"La comida estaba muy rica."
],
"begin": [
"Aan het begin van de straat.",
"Al principio de la calle."
],
"vrij": [
"Is deze stoel vrij?",
"¿Está libre esta silla?"
],
"werkt": [
"De lift werkt niet.",
"El ascensor no funciona."
],
"best": [
"Het is best koud vandaag.",
"Hoy hace bastante frío."
],
"daarom": [
"Het regent, daarom blijf ik binnen.",
"Llueve, por eso me quedo dentro."
],
"idee": [
"Goed idee!",
"¡Buena idea!"
],
"leren": [
"Ik wil Nederlands leren.",
"Quiero aprender neerlandés."
],
"moeder": [
"Mijn moeder kookt heel goed.",
"Mi madre cocina muy bien."
],
"ongeveer": [
"Het is ongeveer tien minuten lopen.",
"Son unos diez minutos andando."
],
"vijf": [
"Ik blijf vijf dagen.",
"Me quedo cinco días."
],
"boven": [
"De wc is boven.",
"El baño está arriba."
],
"niemand": [
"Er is niemand thuis.",
"No hay nadie en casa."
],
"verhaal": [
"Wat een mooi verhaal!",
"¡Qué historia tan bonita!"
],
"brengen": [
"Kunt u ons de menukaart brengen?",
"¿Nos puede traer la carta?"
],
"eerder": [
"Kunnen we eerder komen?",
"¿Podemos venir antes?"
],
"kans": [
"Dit is een goede kans.",
"Es una buena oportunidad."
],
"meest": [
"Wat vind je het meest bijzonder?",
"¿Qué es lo que más te ha llamado la atención?"
],
"hand": [
"Hij geeft me een hand.",
"Me da la mano."
],
"horen": [
"Ik kan je niet horen.",
"No te oigo."
],
"opnieuw": [
"Probeer het opnieuw.",
"Inténtalo de nuevo."
],
"ander": [
"Ik wil een ander bier.",
"Quiero otra cerveza (distinta)."
],
"meisje": [
"Het meisje fietst naar school.",
"La chica va en bici al colegio."
],
"muziek": [
"Ik hou van muziek.",
"Me encanta la música."
],
"naast": [
"De bakker is naast de supermarkt.",
"La panadería está al lado del súper."
],
"zoon": [
"Mijn zoon is tien jaar.",
"Mi hijo tiene diez años."
],
"daarna": [
"Eerst het museum, daarna eten.",
"Primero el museo, después comer."
],
"duidelijk": [
"Is het duidelijk?",
"¿Está claro?"
],
"hoofd": [
"Ik heb pijn in mijn hoofd.",
"Me duele la cabeza."
],
"kind": [
"Het kind slaapt.",
"El niño duerme."
],
"minuten": [
"De tram komt over twee minuten.",
"El tranvía llega en dos minutos."
],
"wachten": [
"We moeten even wachten.",
"Tenemos que esperar un poco."
],
"boek": [
"Ik lees een boek.",
"Leo un libro."
],
"dank": [
"Hartelijk dank!",
"¡Muchísimas gracias!"
],
"gratis": [
"Het museum is vandaag gratis.",
"Hoy el museo es gratis."
],
"hoor": [
"Ja hoor, geen probleem.",
"Sí, claro, sin problema."
],
"lekker": [
"Dit is heel lekker!",
"¡Esto está muy rico!"
],
"maanden": [
"Ik woon hier al drie maanden.",
"Vivo aquí desde hace tres meses."
],
"problemen": [
"We hebben geen problemen.",
"No tenemos problemas."
],
"vroeg": [
"Ik sta vroeg op.",
"Me levanto temprano."
],
"weinig": [
"Ik heb weinig tijd.",
"Tengo poco tiempo."
],
"belangrijk": [
"Dit is heel belangrijk.",
"Esto es muy importante."
],
"blij": [
"Ik ben blij dat je er bent.",
"Me alegro de que estés aquí."
],
"druk": [
"Het is druk in de tram.",
"El tranvía va lleno."
],
"gelijk": [
"Je hebt gelijk.",
"Tienes razón."
],
"lopen": [
"We lopen naar het centrum.",
"Vamos andando al centro."
],
"mogen": [
"Mogen we hier fietsen?",
"¿Podemos ir en bici por aquí?"
],
"oud": [
"Dit huis is heel oud.",
"Esta casa es muy antigua."
],
"precies": [
"Precies!",
"¡Exacto!"
],
"vol": [
"Het restaurant is vol.",
"El restaurante está lleno."
],
"beginnen": [
"Wanneer beginnen we?",
"¿Cuándo empezamos?"
],
"betekent": [
"Wat betekent dit woord?",
"¿Qué significa esta palabra?"
],
"dezelfde": [
"We hebben dezelfde jas.",
"Tenemos el mismo abrigo."
],
"zoeken": [
"We zoeken een restaurant.",
"Buscamos un restaurante."
],
"zoveel": [
"Er zijn zoveel fietsen!",
"¡Hay tantas bicis!"
],
"halen": [
"Ik ga brood halen.",
"Voy a por pan."
],
"lange": [
"Het was een lange dag.",
"Fue un día largo."
],
"lezen": [
"Ik kan het menu niet lezen.",
"No puedo leer la carta."
],
"moeilijk": [
"Nederlands is niet zo moeilijk.",
"El neerlandés no es tan difícil."
],
"nummer": [
"Wat is je nummer?",
"¿Cuál es tu número?"
],
"ouders": [
"Mijn ouders wonen in Spanje.",
"Mis padres viven en España."
],
"weken": [
"Ik blijf twee weken.",
"Me quedo dos semanas."
],
"bezig": [
"Ik ben even bezig.",
"Estoy un momento ocupado."
],
"morgen": [
"Tot morgen!",
"¡Hasta mañana!"
],
"hulp": [
"Bedankt voor je hulp.",
"Gracias por tu ayuda."
],
"klein": [
"De kamer is klein.",
"La habitación es pequeña."
],
"bedankt": [
"Bedankt voor alles!",
"¡Gracias por todo!"
],
"bijvoorbeeld": [
"Ik eet graag vis, bijvoorbeeld haring.",
"Me gusta el pescado, por ejemplo el arenque."
],
"delen": [
"Zullen we een pizza delen?",
"¿Compartimos una pizza?"
],
"gevonden": [
"Ik heb mijn sleutel gevonden!",
"¡He encontrado mi llave!"
],
"maand": [
"Volgende maand ga ik weer.",
"El mes que viene vuelvo."
],
"praten": [
"We praten veel samen.",
"Hablamos mucho juntos."
],
"recht": [
"Ga recht door.",
"Sigue recto."
],
"zag": [
"Ik zag een mooie molen.",
"Vi un molino precioso."
],
"zet": [
"Hij zet de fiets op slot.",
"Pone el candado a la bici."
],
"einde": [
"Aan het einde van de straat.",
"Al final de la calle."
],
"kamer": [
"Mijn kamer is op de eerste verdieping.",
"Mi habitación está en la primera planta."
],
"prijs": [
"Wat is de prijs?",
"¿Cuál es el precio?"
],
"stond": [
"Ik stond een uur in de rij.",
"Estuve una hora en la cola."
],
"gaf": [
"Hij gaf me een kaart.",
"Me dio un mapa."
],
"liggen": [
"We liggen op het strand.",
"Estamos tumbados en la playa."
],
"neem": [
"Ik neem de soep.",
"Tomo la sopa."
],
"volgen": [
"Kunt u mij volgen?",
"¿Me puede seguir?"
],
"deed": [
"Wat deed je gisteren?",
"¿Qué hiciste ayer?"
],
"geef": [
"Geef mij maar een thee.",
"Para mí, un té."
],
"kant": [
"Het museum is aan de andere kant.",
"El museo está al otro lado."
],
"reden": [
"Wat is de reden?",
"¿Cuál es el motivo?"
],
"elk": [
"Elk jaar ga ik op vakantie.",
"Cada año me voy de vacaciones."
],
"euro": [
"Het kost vijf euro.",
"Cuesta cinco euros."
],
"gevoel": [
"Ik heb een goed gevoel.",
"Tengo buena sensación."
],
"anderen": [
"Waar zijn de anderen?",
"¿Dónde están los demás?"
],
"beide": [
"Ik wil ze beide.",
"Los quiero los dos."
],
"dacht": [
"Ik dacht dat het dicht was.",
"Pensaba que estaba cerrado."
],
"hetzelfde": [
"Voor mij hetzelfde, graag.",
"Para mí lo mismo, por favor."
],
"lees": [
"Ik lees de krant.",
"Leo el periódico."
],
"midden": [
"Het plein ligt in het midden van de stad.",
"La plaza está en el centro de la ciudad."
],
"ogen": [
"Ze heeft blauwe ogen.",
"Tiene los ojos azules."
],
"proberen": [
"Mag ik het proberen?",
"¿Puedo probarlo?"
],
"slecht": [
"Het weer is slecht.",
"Hace mal tiempo."
],
"stuk": [
"Een stuk taart, alstublieft.",
"Un trozo de tarta, por favor."
],
"waarschijnlijk": [
"Het gaat waarschijnlijk regenen.",
"Probablemente va a llover."
],
"handen": [
"Ik heb koude handen.",
"Tengo las manos frías."
],
"lichaam": [
"Sport is goed voor je lichaam.",
"El deporte es bueno para el cuerpo."
],
"plek": [
"Dit is een mooie plek.",
"Este es un sitio bonito."
],
"wist": [
"Ik wist het niet.",
"No lo sabía."
],
"zes": [
"Het is zes uur.",
"Son las seis."
],
"dochter": [
"Mijn dochter studeert in Leiden.",
"Mi hija estudia en Leiden."
],
"meteen": [
"Ik kom meteen.",
"Voy enseguida."
],
"persoon": [
"Een tafel voor één persoon.",
"Una mesa para una persona."
],
"woord": [
"Ik ken dat woord niet.",
"No conozco esa palabra."
],
"buurt": [
"Is er een supermarkt in de buurt?",
"¿Hay un súper por aquí cerca?"
],
"kopen": [
"Ik wil kaas kopen.",
"Quiero comprar queso."
],
"liefde": [
"Liefde is alles.",
"El amor lo es todo."
],
"neemt": [
"Zij neemt de trein.",
"Ella coge el tren."
],
"toekomst": [
"Wat zijn je plannen voor de toekomst?",
"¿Qué planes tienes para el futuro?"
],
"zat": [
"Ik zat in het café.",
"Estaba sentado en la cafetería."
],
"avond": [
"Goedenavond! Fijne avond!",
"¡Buenas noches! ¡Que pases buena noche!"
],
"betalen": [
"Kan ik hier betalen?",
"¿Puedo pagar aquí?"
],
"denkt": [
"Wat denkt u?",
"¿Qué piensa usted?"
],
"hart": [
"Amsterdam heeft mijn hart gestolen.",
"Ámsterdam me ha robado el corazón."
],
"ieder": [
"Ieder huis heeft een fiets.",
"Cada casa tiene una bici."
],
"tien": [
"Tien minuten lopen.",
"Diez minutos andando."
],
"vergeten": [
"Ik ben mijn paraplu vergeten.",
"Me he olvidado el paraguas."
],
"bang": [
"Ik ben bang voor honden.",
"Me dan miedo los perros."
],
"begint": [
"Het concert begint om negen uur.",
"El concierto empieza a las nueve."
],
"centrum": [
"Hoe kom ik naar het centrum?",
"¿Cómo llego al centro?"
],
"direct": [
"Ik kom direct.",
"Voy directamente."
],
"kwamen": [
"Ze kwamen gisteren aan.",
"Llegaron ayer."
],
"leuke": [
"Wat een leuke winkel!",
"¡Qué tienda tan chula!"
],
"loopt": [
"Hij loopt naar huis.",
"Él vuelve a casa andando."
],
"plan": [
"Wat is het plan voor vandaag?",
"¿Cuál es el plan para hoy?"
],
"alsof": [
"Het lijkt alsof het gaat regenen.",
"Parece como si fuera a llover."
],
"geloof": [
"Ik geloof het niet!",
"¡No me lo creo!"
],
"mens": [
"Hij is een aardig mens.",
"Es una persona amable."
],
"overal": [
"Er zijn overal fietsen.",
"Hay bicis por todas partes."
],
"vertellen": [
"Kun je me de weg vertellen?",
"¿Me puedes decir el camino?"
],
"woorden": [
"Ik ken al veel woorden.",
"Ya conozco muchas palabras."
],
"zin": [
"Ik heb zin in koffie.",
"Me apetece un café."
],
"extra": [
"Mag ik een extra handdoek?",
"¿Me da una toalla extra?"
],
"hoeveel": [
"Hoeveel kost een kaartje?",
"¿Cuánto cuesta un billete?"
],
"kort": [
"De wandeling is kort.",
"El paseo es corto."
],
"vallen": [
"Pas op, je gaat vallen!",
"¡Cuidado, que te caes!"
],
"antwoord": [
"Wat is het antwoord?",
"¿Cuál es la respuesta?"
],
"bericht": [
"Ik stuur je een bericht.",
"Te mando un mensaje."
],
"eind": [
"Aan het eind van de dag ben ik moe.",
"Al final del día estoy cansado."
],
"geweldig": [
"Het was geweldig!",
"¡Fue genial!"
],
"hard": [
"Je fietst te hard.",
"Vas demasiado rápido en bici."
],
"links": [
"Ga hier links.",
"Gira aquí a la izquierda."
],
"meter": [
"Het is honderd meter verder.",
"Está cien metros más adelante."
],
"succes": [
"Succes morgen!",
"¡Suerte mañana!"
],
"vanavond": [
"Wat doen we vanavond?",
"¿Qué hacemos esta noche?"
],
"ver": [
"Is het ver lopen?",
"¿Está lejos andando?"
],
"welkom": [
"Welkom in Amsterdam!",
"¡Bienvenido a Ámsterdam!"
],
"boeken": [
"Ik wil een tafel boeken.",
"Quiero reservar una mesa."
],
"gebeurt": [
"Wat gebeurt er?",
"¿Qué pasa?"
],
"iedere": [
"Iedere dag regent het.",
"Llueve cada día."
],
"kleur": [
"Welke kleur wil je?",
"¿Qué color quieres?"
],
"stap": [
"Stap voor stap.",
"Paso a paso."
],
"telefoon": [
"Mijn telefoon is leeg.",
"Me he quedado sin batería."
],
"vorige": [
"Vorige week was ik in Spanje.",
"La semana pasada estuve en España."
],
"wonen": [
"Wij wonen in Madrid.",
"Vivimos en Madrid."
],
"bed": [
"Ik ga naar bed.",
"Me voy a la cama."
],
"bezoek": [
"Dit is mijn eerste bezoek.",
"Es mi primera visita."
],
"gek": [
"Ben je gek?",
"¿Estás loco?"
],
"inderdaad": [
"Ja, inderdaad.",
"Sí, efectivamente."
],
"jezelf": [
"Pas goed op jezelf!",
"¡Cuídate mucho!"
],
"jongens": [
"De jongens spelen voetbal.",
"Los chicos juegan al fútbol."
],
"rijden": [
"We rijden naar Utrecht.",
"Vamos en coche a Utrecht."
],
"verloren": [
"Ik heb mijn sleutel verloren.",
"He perdido la llave."
],
"zwarte": [
"Ik draag een zwarte jas.",
"Llevo un abrigo negro."
],
"blijf": [
"Blijf hier!",
"¡Quédate aquí!"
],
"geboren": [
"Ik ben geboren in Spanje.",
"Nací en España."
],
"helaas": [
"Helaas is het dicht.",
"Por desgracia está cerrado."
],
"kent": [
"Kent u een goed restaurant?",
"¿Conoce un buen restaurante?"
],
"mis": [
"Ik mis mijn familie.",
"Echo de menos a mi familia."
],
"rode": [
"Een glas rode wijn, graag.",
"Una copa de vino tinto, por favor."
],
"spel": [
"Het is maar een spel.",
"Solo es un juego."
],
"sterk": [
"De koffie is sterk.",
"El café está fuerte."
],
"veilig": [
"Is het hier veilig?",
"¿Es seguro aquí?"
],
"vriend": [
"Dit is mijn vriend.",
"Este es mi amigo."
],
"licht": [
"Doe het licht aan.",
"Enciende la luz."
],
"veranderen": [
"Het weer kan snel veranderen.",
"El tiempo puede cambiar rápido."
],
"voorbij": [
"De zomer is voorbij.",
"El verano ha pasado."
],
"eiland": [
"Texel is een mooi eiland.",
"Texel es una isla bonita."
],
"jongen": [
"De jongen helpt zijn moeder.",
"El chico ayuda a su madre."
],
"ken": [
"Ik ken deze stad niet.",
"No conozco esta ciudad."
],
"meestal": [
"Meestal neem ik de fiets.",
"Normalmente cojo la bici."
],
"pijn": [
"Ik heb pijn in mijn voet.",
"Me duele el pie."
]
};
