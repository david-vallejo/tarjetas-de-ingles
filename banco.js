// Banco de palabras y frases. Cada línea: español|inglés|pronunciación aproximada para hispanohablantes
// (z = "th" de "think", sh = "sh" de "show", j = "h" aspirada de "house").
const BANK_RAW = [
{ id: "frases", name: "Frases esenciales", items: `
sí|yes|ies
no|no|nóu
tal vez|maybe|méibi
claro que sí|of course|ov cóors
no entiendo|I don't understand|ái dóunt anderstánd
no sé|I don't know|ái dóunt nóu
¿puedes repetir?|can you repeat that?|can iu ripíit dat
más despacio, por favor|more slowly, please|mor slóuli plíis
¿hablas español?|do you speak Spanish?|du iu spíik spánish
hablo un poco de inglés|I speak a little English|ái spíik a lítl ínglish
¿cómo se dice…?|how do you say…?|jáu du iu séi
¿qué significa esto?|what does this mean?|uát das dis míin
disculpe|excuse me|ekskiús mi
no hay problema|no problem|nóu próblem
está bien|it's okay|its oukéi
estoy de acuerdo|I agree|ái agríi
buena suerte|good luck|gud lak
felicitaciones|congratulations|congrachuléishons
feliz cumpleaños|happy birthday|jápi bérzdei
bienvenido|welcome|uélcom
cuídate|take care|téik ker
que tengas un buen día|have a nice day|jav a náis déi
me llamo…|my name is…|mái néim is
soy de Colombia|I'm from Colombia|áim from colómbia
¿de dónde eres?|where are you from?|uér ar iu from
tengo hambre|I'm hungry|áim jángri
tengo sed|I'm thirsty|áim zérsti
estoy cansado|I'm tired|áim táierd
necesito ayuda|I need help|ái níid jelp
un momento, por favor|one moment, please|uán móument plíis
` },
{ id: "preguntas", name: "Preguntas comunes", items: `
¿qué?|what?|uát
¿quién?|who?|ju
¿dónde?|where?|uér
¿cuándo?|when?|uén
¿por qué?|why?|uái
¿cómo?|how?|jáu
¿cuál?|which?|uích
¿cuánto cuesta?|how much is it?|jáu mach is it
¿cuántos?|how many?|jáu méni
¿qué hora es?|what time is it?|uát táim is it
¿cómo te llamas?|what's your name?|uáts ior néim
¿cuántos años tienes?|how old are you?|jáu óuld ar iu
¿a qué te dedicas?|what do you do?|uát du iu du
¿dónde vives?|where do you live?|uér du iu liv
¿qué pasó?|what happened?|uát jápend
¿me puedes ayudar?|can you help me?|can iu jelp mi
¿estás seguro?|are you sure?|ar iu shur
¿qué te parece?|what do you think?|uát du iu zink
¿de quién es esto?|whose is this?|jus is dis
¿hay wifi?|is there wifi?|is der uáifai
¿cuánto tiempo toma?|how long does it take?|jáu long das it téik
¿qué quieres hacer?|what do you want to do?|uát du iu uónt tu du
` },
{ id: "restaurante", name: "En el restaurante", items: `
una mesa para dos|a table for two|a téibol for tu
el menú, por favor|the menu, please|de méniu plíis
¿qué me recomienda?|what do you recommend?|uát du iu rekoménd
quisiera pedir…|I would like to order…|ái uúd láik tu órder
para mí, lo mismo|the same for me|de séim for mi
sin cebolla|without onion|uidáut ónion
soy alérgico a…|I'm allergic to…|áim alérYik tu
para llevar|to go|tu góu
para comer aquí|for here|for jíer
¿está incluida la propina?|is the tip included?|is de tip inclúded
la cuenta, por favor|the check, please|de chek plíis
¿aceptan tarjeta?|do you take cards?|du iu téik cards
estuvo delicioso|it was delicious|it uós delíshos
mesero|waiter|uéiter
propina|tip|tip
plato|plate|pléit
vaso|glass|glas
tenedor|fork|fork
cuchillo|knife|náif
cuchara|spoon|spúun
servilleta|napkin|nápkin
postre|dessert|disért
bebida|drink|drink
picante|spicy|spáisi
` },
{ id: "compras", name: "De compras", items: `
¿cuánto cuesta esto?|how much is this?|jáu mach is dis
solo estoy mirando|I'm just looking|áim yast lúkin
¿tiene otra talla?|do you have another size?|du iu jav anáder sáis
¿me lo puedo probar?|can I try it on?|can ái trái it on
es muy caro|it's too expensive|its tu ekspénsiv
¿hay descuento?|is there a discount?|is der a dískaunt
me lo llevo|I'll take it|áil téik it
quiero devolver esto|I want to return this|ái uónt tu ritérn dis
¿dónde está la caja?|where is the checkout?|uér is de chékaut
el recibo|the receipt|de risíit
barato|cheap|chíip
caro|expensive|ekspénsiv
oferta|sale|séil
precio|price|práis
talla|size|sáis
tienda|store|stor
bolsa|bag|bag
efectivo|cash|cash
tarjeta de crédito|credit card|crédit card
cambio (vuelto)|change|chéinch
probador|fitting room|fítin rúum
centro comercial|mall|mol
` },
{ id: "viaje", name: "Aeropuerto y hotel", items: `
tengo una reserva|I have a reservation|ái jav a reservéishon
¿a qué hora es el check-in?|what time is check-in?|uát táim is chék-in
¿a qué hora sale el vuelo?|what time does the flight leave?|uát táim das de fláit líiv
mi vuelo se retrasó|my flight was delayed|mái fláit uós diléid
perdí mi maleta|I lost my suitcase|ái lost mái sútkeis
¿dónde recojo el equipaje?|where is baggage claim?|uér is bágach kléim
vengo de vacaciones|I'm here on vacation|áim jíer on vakéishon
vengo por trabajo|I'm here for work|áim jíer for uérk
vuelo|flight|fláit
puerta de embarque|gate|guéit
pase de abordar|boarding pass|bórdin pas
equipaje|luggage|lágach
equipaje de mano|carry-on|kárri on
aduana|customs|cástoms
salida|departure|dipárchur
llegada|arrival|aráival
asiento|seat|síit
pasillo|aisle|áil
ventana|window|uíndou
recepción|front desk|front desk
llave de la habitación|room key|rúum kíi
ascensor|elevator|élevéitor
toalla|towel|táuel
piso (nivel)|floor|flor
` },
{ id: "direcciones", name: "Direcciones y transporte", items: `
¿cómo llego a…?|how do I get to…?|jáu du ái guet tu
¿está lejos?|is it far?|is it far
está cerca|it's close|its clóus
siga derecho|go straight|góu stréit
gire a la izquierda|turn left|tern left
gire a la derecha|turn right|tern ráit
en la esquina|on the corner|on de córner
al lado de|next to|nekst tu
frente a|across from|acrós from
estoy perdido|I'm lost|áim lost
pare aquí, por favor|stop here, please|stop jíer plíis
¿cuánto cuesta el pasaje?|how much is the fare?|jáu mach is de fer
carro|car|car
bus|bus|bas
taxi|taxi|táksi
metro|subway|sábuei
bicicleta|bike|báik
estación|station|stéishon
parada de bus|bus stop|bas stop
semáforo|traffic light|tráfik láit
cuadra|block|blok
puente|bridge|brich
carretera|highway|jáiuei
gasolina|gas|gas
` },
{ id: "salud", name: "Salud y emergencias", items: `
¡ayuda!|help!|jelp
llame a una ambulancia|call an ambulance|col an ámbiulans
necesito un médico|I need a doctor|ái níid a dóctor
me siento mal|I feel sick|ái fíil sik
me duele la cabeza|I have a headache|ái jav a jédeik
me duele el estómago|my stomach hurts|mái stómak jerts
tengo fiebre|I have a fever|ái jav a fíver
tengo tos|I have a cough|ái jav a cof
me duele aquí|it hurts here|it jerts jíer
soy alérgico|I'm allergic|áim alérYik
¿dónde está la farmacia?|where is the pharmacy?|uér is de fármasi
es una emergencia|it's an emergency|its an emérYensi
hospital|hospital|jóspital
médico|doctor|dóctor
enfermera|nurse|ners
medicina|medicine|médisin
pastilla|pill|pil
receta médica|prescription|priskrípshon
cita|appointment|apóintment
dolor|pain|péin
herida|wound|uúnd
seguro médico|health insurance|jelz inshúrans
policía|police|polís
fuego|fire|fáier
` },
{ id: "oficina", name: "Trabajo y oficina", items: `
trabajo (empleo)|job|yob
oficina|office|ófis
empresa|company|cómpani
compañero de trabajo|coworker|cóuuerker
empleado|employee|emplóyi
gerente|manager|mánaYer
proyecto|project|próYekt
informe|report|ripórt
contrato|contract|cóntract
factura|invoice|ínvois
presupuesto|budget|báYet
ventas|sales|séils
mercadeo|marketing|márketin
vacaciones|vacation|vakéishon
aumento de sueldo|raise|réis
horas extra|overtime|óuvertaim
trabajo remoto|remote work|rimóut uérk
tiempo completo|full-time|ful táim
medio tiempo|part-time|part táim
renunciar|to quit|tu cuít
contratar|to hire|tu jáier
despedir|to fire|tu fáier
experiencia|experience|ekspíriens
habilidades|skills|skils
` },
{ id: "entrevista", name: "Entrevista de trabajo", items: `
hoja de vida|resume|résumei
tengo cinco años de experiencia|I have five years of experience|ái jav fáiv íers ov ekspíriens
trabajé en…|I worked at…|ái uérkt at
soy responsable de…|I'm responsible for…|áim rispónsibol for
mis fortalezas son…|my strengths are…|mái strenzs ar
aprendo rápido|I'm a fast learner|áim a fast lérner
trabajo bien en equipo|I work well in a team|ái uérk uél in a tíim
¿cuáles son los beneficios?|what are the benefits?|uát ar de bénefits
¿cuál es el horario?|what are the hours?|uát ar de áuers
estoy disponible de inmediato|I'm available immediately|áim avéilabol imídiatli
puedo empezar el lunes|I can start on Monday|ái can start on mándei
gracias por la oportunidad|thank you for the opportunity|zenk iu for de oportiúniti
espero su respuesta|I look forward to hearing from you|ái luk fóruard tu jírin from iu
puesto (cargo)|position|posíshon
solicitud|application|aplikéishon
referencias|references|réferenses
` },
{ id: "telefono", name: "Teléfono, correo y reuniones", items: `
¿aló? ¿quién habla?|hello? who is this?|jelóu, ju is dis
¿puedo hablar con…?|may I speak to…?|méi ái spíik tu
un momento, ya le paso|one moment, I'll put you through|uán móument áil put iu zru
¿puede dejar un mensaje?|can I take a message?|can ái téik a mésach
te llamo más tarde|I'll call you back later|áil col iu bak léiter
se cortó la llamada|the call dropped|de col dropt
no te escucho bien|I can't hear you well|ái cant jíer iu uél
estás en silencio|you're on mute|iur on miút
¿me ven la pantalla?|can you see my screen?|can iu síi mái scríin
adjunto el archivo|I'm attaching the file|áim atáchin de fáil
quedo atento|I look forward to your reply|ái luk fóruard tu ior riplái
estimado señor…|dear Mr.…|díer míster
saludos cordiales|best regards|best rigárds
empecemos|let's get started|lets guet stárted
¿alguna pregunta?|any questions?|éni cuéschons
estoy de acuerdo con eso|I agree with that|ái agríi uíz dat
lo reviso y te aviso|I'll check and let you know|áil chek and let iu nóu
programemos una llamada|let's schedule a call|lets skédyul a col
` },
{ id: "verbos1", name: "Verbos más usados", items: `
hablar|to speak|tu spíik
comer|to eat|tu íit
beber|to drink|tu drink
dormir|to sleep|tu slíip
trabajar|to work|tu uérk
estudiar|to study|tu stádi
aprender|to learn|tu lern
vivir|to live|tu liv
venir|to come|tu cam
ver|to see|tu síi
mirar|to look|tu luk
escuchar|to listen|tu lísen
leer|to read|tu ríid
escribir|to write|tu ráit
dar|to give|tu guiv
tomar / llevar|to take|tu téik
traer|to bring|tu brin
poner|to put|tu put
buscar|to look for|tu luk for
encontrar|to find|tu fáind
pensar|to think|tu zink
creer|to believe|tu bilíiv
sentir|to feel|tu fíil
gustar|to like|tu láik
amar|to love|tu lav
ayudar|to help|tu jelp
preguntar|to ask|tu ask
responder|to answer|tu ánser
llamar|to call|tu col
esperar|to wait|tu uéit
abrir|to open|tu óupen
cerrar|to close|tu clóus
empezar|to start|tu start
terminar|to finish|tu fínish
pagar|to pay|tu péi
vender|to sell|tu sel
caminar|to walk|tu uók
correr|to run|tu ran
manejar|to drive|tu dráiv
cocinar|to cook|tu cuk
jugar|to play|tu pléi
recordar|to remember|tu rimémber
olvidar|to forget|tu forguét
entender|to understand|tu anderstánd
usar|to use|tu iús
intentar|to try|tu trái
cambiar|to change|tu chéinch
enviar|to send|tu send
` },
{ id: "pasado", name: "Verbos irregulares en pasado", items: `
fui (ir)|went|uént
fui / estuve|was|uós
tuve|had|jad
hice|did|did
dije|said|sed
vi|saw|so
vine|came|kéim
comí|ate|éit
bebí|drank|drank
compré|bought|bot
pensé|thought|zot
traje|brought|brot
supe / conocí|knew|niú
di|gave|guéiv
tomé|took|tuk
encontré|found|fáund
escribí|wrote|róut
leí|read|red
hablé|spoke|spóuk
dormí|slept|slept
sentí|felt|felt
dejé / salí|left|left
pagué|paid|péid
vendí|sold|sóuld
perdí|lost|lost
gané|won|uán
` },
{ id: "phrasal", name: "Phrasal verbs", items: `
despertarse|to wake up|tu uéik ap
levantarse|to get up|tu guet ap
encender|to turn on|tu tern on
apagar|to turn off|tu tern of
recoger|to pick up|tu pik ap
rendirse|to give up|tu guiv ap
averiguar|to find out|tu fáind áut
volver|to come back|tu cam bak
devolver|to give back|tu guiv bak
salir (a divertirse)|to go out|tu góu áut
continuar|to go on|tu góu on
cuidar|to look after|tu luk áfter
ponerse (ropa)|to put on|tu put on
quitarse (ropa)|to take off|tu téik of
llenar (un formulario)|to fill out|tu fil áut
hacer ejercicio|to work out|tu uérk áut
colgar (el teléfono)|to hang up|tu jang ap
quedarse sin|to run out of|tu ran áut ov
posponer|to put off|tu put of
llevarse bien con|to get along with|tu guet alóng uíz
crecer|to grow up|tu gróu ap
sentarse|to sit down|tu sit dáun
` },
{ id: "adjetivos", name: "Adjetivos", items: `
grande|big|big
pequeño|small|smol
bueno|good|gud
malo|bad|bad
nuevo|new|niú
viejo|old|óuld
joven|young|iáng
alto|tall|tol
bajo|short|short
largo|long|long
bonito|pretty|príti
feo|ugly|ágli
fácil|easy|íisi
difícil|difficult|dífikolt
rápido|fast|fast
lento|slow|slóu
caliente|hot|jot
frío|cold|cóuld
limpio|clean|clíin
sucio|dirty|dérti
lleno|full|ful
vacío|empty|émpti
fuerte|strong|strong
débil|weak|uíik
rico (dinero)|rich|rich
pobre|poor|pur
importante|important|impórtant
divertido|fun|fan
aburrido|boring|bórin
peligroso|dangerous|déinYeros
seguro|safe|séif
correcto|right|ráit
incorrecto|wrong|rong
mismo|same|séim
diferente|different|díferent
ocupado|busy|bísi
` },
{ id: "emociones", name: "Emociones y estados", items: `
feliz|happy|jápi
triste|sad|sad
enojado|angry|ángri
asustado|scared|skerd
nervioso|nervous|nérvos
emocionado|excited|eksáited
preocupado|worried|uórrid
sorprendido|surprised|sorpráisd
orgulloso|proud|práud
avergonzado|embarrassed|embárrast
confundido|confused|confiúsd
celoso|jealous|Yélos
tranquilo|calm|cam
estresado|stressed|strest
solo|lonely|lóunli
agradecido|grateful|gréitful
enamorado|in love|in lav
aburrido (estado)|bored|bord
` },
{ id: "numeros", name: "Números", items: `
uno|one|uán
dos|two|tu
tres|three|zríi
cuatro|four|for
cinco|five|fáiv
seis|six|siks
siete|seven|séven
ocho|eight|éit
nueve|nine|náin
diez|ten|ten
once|eleven|iléven
doce|twelve|tuélv
trece|thirteen|zertíin
quince|fifteen|fiftíin
veinte|twenty|tuénti
treinta|thirty|zérti
cuarenta|forty|fórti
cincuenta|fifty|fífti
cien|one hundred|uán jándred
mil|one thousand|uán záusand
un millón|one million|uán mílion
primero|first|ferst
segundo|second|sékond
tercero|third|zerd
la mitad|half|jaf
el doble|double|dábol
` },
{ id: "calendario", name: "Días, meses y estaciones", items: `
lunes|Monday|mándei
martes|Tuesday|tiúsdei
miércoles|Wednesday|uénsdei
jueves|Thursday|zérsdei
viernes|Friday|fráidei
sábado|Saturday|sáterdei
domingo|Sunday|sándei
enero|January|Yániueri
febrero|February|fébrueri
marzo|March|march
abril|April|éipril
mayo|May|méi
junio|June|yun
julio|July|yulái
agosto|August|ógost
septiembre|September|septémber
octubre|October|octóuber
noviembre|November|novémber
diciembre|December|disémber
primavera|spring|spring
verano|summer|sámer
otoño|fall|fol
invierno|winter|uínter
fin de semana|weekend|uíikend
` },
{ id: "hora", name: "La hora y el tiempo", items: `
hora|hour|áuer
minuto|minute|mínit
segundo (tiempo)|second|sékond
día|day|déi
mes|month|manz
año|year|íer
mañana (parte del día)|morning|mórnin
tarde|afternoon|afternúun
noche|night|náit
mediodía|noon|núun
medianoche|midnight|mídnait
son las tres en punto|it's three o'clock|its zríi oclók
las tres y media|half past three|jaf past zríi
tarde (con retraso)|late|léit
pronto|soon|súun
todavía|still|stil
ya|already|olrédi
a veces|sometimes|sámtaims
todos los días|every day|évri déi
la semana pasada|last week|last uíik
el próximo mes|next month|nekst manz
hace dos años|two years ago|tu íers agóu
` },
{ id: "colores", name: "Colores", items: `
rojo|red|red
azul|blue|blu
verde|green|gríin
amarillo|yellow|iélou
negro|black|blak
blanco|white|uáit
gris|gray|gréi
naranja|orange|óranch
morado|purple|pérpol
rosado|pink|pink
café (color)|brown|bráun
dorado|gold|góuld
plateado|silver|sílver
claro|light|láit
oscuro|dark|dark
` },
{ id: "familia", name: "Familia y personas", items: `
padres|parents|pérents
esposo|husband|jásband
esposa|wife|uáif
novio|boyfriend|bóifrend
novia|girlfriend|guérlfrend
abuelo|grandfather|gránfader
abuela|grandmother|gránmader
tío|uncle|ánkol
tía|aunt|ant
primo / prima|cousin|cásin
sobrino|nephew|néfiu
sobrina|niece|níis
nieto|grandson|gránsan
suegra|mother-in-law|máder in lo
cuñado|brother-in-law|bráder in lo
bebé|baby|béibi
niño|boy|bói
niña|girl|guérl
hombre|man|man
mujer|woman|uúman
amigo|friend|frend
vecino|neighbor|néibor
gente|people|pípol
soltero|single|síngol
casado|married|márrid
` },
{ id: "cuerpo", name: "El cuerpo", items: `
cabeza|head|jed
cara|face|féis
ojo|eye|ái
nariz|nose|nóus
boca|mouth|máuz
oreja|ear|íer
diente|tooth|tuz
pelo|hair|jer
cuello|neck|nek
hombro|shoulder|shóulder
brazo|arm|arm
mano|hand|jand
dedo|finger|fínguer
espalda|back|bak
pecho|chest|chest
estómago|stomach|stómak
pierna|leg|leg
rodilla|knee|níi
pie|foot|fut
corazón|heart|jart
piel|skin|skin
sangre|blood|blad
` },
{ id: "ropa", name: "Ropa", items: `
camisa|shirt|shert
camiseta|T-shirt|tí shert
pantalones|pants|pants
jeans|jeans|yíins
vestido|dress|dres
falda|skirt|skert
chaqueta|jacket|Yáket
abrigo|coat|cóut
suéter|sweater|suéter
zapatos|shoes|shus
tenis|sneakers|sníkers
medias|socks|soks
gorra|cap|cap
sombrero|hat|jat
cinturón|belt|belt
gafas|glasses|gláses
reloj|watch|uóch
bufanda|scarf|scarf
ropa interior|underwear|ánderuer
traje|suit|sut
` },
{ id: "casa", name: "Casa y muebles", items: `
casa|house|jáus
apartamento|apartment|apártment
sala|living room|lívin rúum
cuarto|bedroom|bédrum
comedor|dining room|dáinin rúum
puerta|door|dor
pared|wall|uól
techo|ceiling|sílin
escaleras|stairs|sters
mesa|table|téibol
silla|chair|cher
sofá|couch|cáuch
nevera|fridge|frich
estufa|stove|stóuv
horno|oven|óven
lavadora|washing machine|uóshin mashín
ducha|shower|sháuer
espejo|mirror|mírror
lámpara|lamp|lamp
almohada|pillow|pílou
cobija|blanket|blánket
basura|trash|trash
arriendo|rent|rent
jardín|yard|iárd
` },
{ id: "comida", name: "Comida y bebidas", items: `
agua|water|uóter
pan|bread|bred
pollo|chicken|chíken
arroz|rice|ráis
queso|cheese|chíis
huevo|egg|eg
café|coffee|cófi
desayuno|breakfast|brékfast
almuerzo|lunch|lanch
cena|dinner|díner
carne|meat|míit
carne de res|beef|bíif
cerdo|pork|pork
pescado|fish|fish
sopa|soup|sup
ensalada|salad|sálad
papas fritas|french fries|french fráis
hamburguesa|hamburger|jámberguer
frijoles|beans|bíins
pasta|pasta|pásta
mantequilla|butter|báter
azúcar|sugar|shúgar
sal|salt|solt
pimienta|pepper|péper
aceite|oil|óil
leche|milk|milk
jugo|juice|yus
té|tea|tíi
cerveza|beer|bíer
vino|wine|uáin
hielo|ice|áis
helado|ice cream|áis críim
torta|cake|kéik
galleta|cookie|cúki
dulce|sweet|suíit
salado|salty|sólti
` },
{ id: "frutas", name: "Frutas y verduras", items: `
banano|banana|banána
fresa|strawberry|stróberri
uva|grape|gréip
limón|lemon|lémon
piña|pineapple|páinapol
sandía|watermelon|uótermelon
mango|mango|mángou
aguacate|avocado|avocádou
durazno|peach|píich
pera|pear|per
coco|coconut|cóuconat
tomate|tomato|toméitou
papa|potato|potéitou
cebolla|onion|ónion
ajo|garlic|gárlik
zanahoria|carrot|kárrot
lechuga|lettuce|létis
maíz|corn|corn
pepino|cucumber|kiúcamber
champiñón|mushroom|máshrum
espinaca|spinach|spínach
pimentón|bell pepper|bel péper
` },
{ id: "animales", name: "Animales", items: `
perro|dog|dog
gato|cat|cat
pájaro|bird|berd
pez|fish|fish
caballo|horse|jors
vaca|cow|cáu
gallina|hen|jen
oveja|sheep|shíip
conejo|rabbit|rábit
ratón|mouse|máus
mono|monkey|mánki
león|lion|láion
oso|bear|ber
elefante|elephant|élefant
serpiente|snake|snéik
tortuga|turtle|tértol
mariposa|butterfly|báterflai
abeja|bee|bíi
araña|spider|spáider
mascota|pet|pet
` },
{ id: "clima", name: "Clima y naturaleza", items: `
¿cómo está el clima?|how's the weather?|jáus de uéder
hace calor|it's hot|its jot
hace frío|it's cold|its cóuld
está lloviendo|it's raining|its réinin
está soleado|it's sunny|its sáni
está nublado|it's cloudy|its cláudi
sol|sun|san
lluvia|rain|réin
nieve|snow|snóu
viento|wind|uínd
tormenta|storm|storm
nube|cloud|cláud
cielo|sky|scái
mar|sea|síi
playa|beach|bíich
río|river|ríver
montaña|mountain|máunten
bosque|forest|fórest
árbol|tree|tríi
flor|flower|fláuer
` },
{ id: "ciudad", name: "La ciudad", items: `
ciudad|city|síti
pueblo|town|táun
barrio|neighborhood|néiborjud
centro|downtown|dáuntaun
edificio|building|bíldin
banco|bank|bank
supermercado|supermarket|súpermarket
panadería|bakery|béikeri
farmacia|pharmacy|fármasi
iglesia|church|cherch
escuela|school|scúl
universidad|university|iunivérsiti
biblioteca|library|láibreri
museo|museum|miusíem
parque|park|park
cine|movie theater|múvi zíater
gimnasio|gym|yim
restaurante|restaurant|réstorant
estación de policía|police station|polís stéishon
oficina de correos|post office|póust ófis
parqueadero|parking lot|párkin lot
peluquería|hair salon|jer salón
` },
{ id: "tecnologia", name: "Tecnología", items: `
computador|computer|compiúter
portátil|laptop|láptop
celular|cell phone|sel fóun
pantalla|screen|scríin
teclado|keyboard|kíbord
cargador|charger|chárYer
batería|battery|báteri
contraseña|password|pásuerd
usuario|username|iúserneim
archivo|file|fáil
aplicación|app|ap
sitio web|website|uébsait
enlace|link|link
descargar|to download|tu dáunloud
subir (un archivo)|to upload|tu áploud
guardar|to save|tu séiv
borrar|to delete|tu dilít
iniciar sesión|to log in|tu log in
actualizar|to update|tu apdéit
buscar (en internet)|to search|tu serch
audífonos|headphones|jédfouns
no funciona|it doesn't work|it dásent uérk
` },
{ id: "dinero", name: "Dinero y banco", items: `
dinero|money|máni
cuenta bancaria|bank account|bank acáunt
cajero automático|ATM|éi ti em
billete|bill|bil
moneda|coin|cóin
ahorros|savings|séivins
préstamo|loan|lóun
deuda|debt|det
impuestos|taxes|tákses
pago|payment|péiment
transferencia|transfer|tránsfer
tasa de cambio|exchange rate|ekschéinch réit
gratis|free|fríi
gastar|to spend|tu spend
ahorrar|to save|tu séiv
prestar|to lend|tu lend
pedir prestado|to borrow|tu bórrou
deber (dinero)|to owe|tu óu
ganar (dinero)|to earn|tu ern
retirar|to withdraw|tu uizdró
` },
{ id: "profesiones", name: "Profesiones", items: `
profesor|teacher|tícher
estudiante|student|stiúdent
ingeniero|engineer|enYiníer
abogado|lawyer|lóier
contador|accountant|acáuntant
desarrollador|developer|divéloper
diseñador|designer|disáiner
vendedor|salesperson|séilsperson
cocinero|cook|cuk
conductor|driver|dráiver
policía (persona)|police officer|polís ófiser
bombero|firefighter|fáierfaiter
dentista|dentist|déntist
enfermero|nurse|ners
electricista|electrician|ilectríshan
plomero|plumber|plámer
agricultor|farmer|fármer
periodista|journalist|Yérnalist
artista|artist|ártist
dueño|owner|óuner
` },
{ id: "estudio", name: "Escuela y estudio", items: `
clase|class|clas
tarea (escolar)|homework|jóumuerk
examen|exam|eksám
nota (calificación)|grade|gréid
libro|book|buk
cuaderno|notebook|nóutbuk
lápiz|pencil|pénsil
lapicero|pen|pen
página|page|péich
palabra|word|uérd
frase|sentence|séntens
pregunta|question|cuéschon
respuesta|answer|ánser
error|mistake|mistéik
ejemplo|example|eksámpol
idioma|language|lángüich
significado|meaning|míinin
practicar|to practice|tu práctis
deletrear|to spell|tu spel
traducir|to translate|tu transléit
` },
{ id: "conectores", name: "Conectores y palabras pequeñas", items: `
y|and|and
o|or|or
pero|but|bat
porque|because|bicós
entonces|so|sóu
si (condición)|if|if
aunque|although|oldóu
también|also|ólsou
tampoco|neither|níder
además|besides|bisáids
sin embargo|however|jauéver
por ejemplo|for example|for eksámpol
con|with|uíz
sin|without|uidáut
para|for|for
desde|since|sins
hasta|until|antíl
antes|before|bifór
después|after|áfter
durante|during|diúrin
entre|between|bituín
sobre (encima de)|on|on
debajo de|under|ánder
dentro de|inside|insáid
afuera|outside|autsáid
aquí|here|jíer
allá|there|der
muy|very|véri
casi|almost|ólmoust
solo|only|óunli
todo|everything|évrizin
nada|nothing|názin
algo|something|sámzin
alguien|someone|sámuan
` },
{ id: "coloquial", name: "Expresiones del día a día", items: `
¿qué más?|what's up?|uáts ap
todo bien|all good|ol gud
¡qué chévere!|that's cool!|dats cúul
no te preocupes|don't worry|dóunt uórri
no importa|never mind|néver máind
¡vamos!|let's go!|lets góu
¡apúrate!|hurry up!|járri ap
¡cuidado!|watch out!|uóch áut
¿en serio?|really?|ríli
ni idea|no idea|nóu aidía
depende|it depends|it dipénds
me da igual|I don't mind|ái dóunt máind
estoy bromeando|I'm kidding|áim kídin
tienes razón|you're right|iur ráit
buen trabajo|good job|gud yob
qué lástima|what a pity|uát a píti
con mucho gusto|my pleasure|mái pléshur
ya voy|I'm coming|áim cámin
ya vuelvo|I'll be right back|áil bi ráit bak
me tengo que ir|I have to go|ái jav tu góu
nos vemos|see you|síi iu
salud (al brindar)|cheers|chíers
buen provecho|enjoy your meal|enYói ior míil
que te mejores|get well soon|guet uél súun
te extraño|I miss you|ái mis iu
te quiero|I love you|ái lav iu
` }
];

const BANK = BANK_RAW.map(function (cat) {
  return {
    id: cat.id,
    name: cat.name,
    cards: cat.items.trim().split("\n").map(function (line) {
      var p = line.split("|");
      return { k: "b:" + cat.id + "|" + p[1], es: p[0], en: p[1], pron: p[2].replace(/Y/g, "y") };
    })
  };
});
