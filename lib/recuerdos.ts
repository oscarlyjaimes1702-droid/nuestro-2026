// ============================================================
//  EDITA AQUÍ TODOS TUS TEXTOS, FECHAS, FOTOS Y LA CARTA
//  No necesitas tocar ningún otro archivo para personalizarla.
// ============================================================

export const portada = {
  etiqueta: '✨ 28 de Diciembre · El "sí" que comenzó nuestra historia',
  titulo: 'Nuestro 2026',
  subtitulo:
    'De enero a diciembre, un pequeño recuento lleno de cariño de todo lo que vivimos, superamos y construimos juntos este año.',
  boton: 'Empezar el recorrido',
}

// Pantalla de bienvenida oscura (telón) que aparece antes de todo
export const bienvenida = {
  etiqueta: '✨ 28 de Diciembre · El "sí" que comenzó nuestra historia',
  titulo: 'Bienvenido, mi amor',
  parrafos: [
    'Antes de cerrar este 2026, quise hacer una pausa y hacer un paseo psicológico por todo lo que hemos vivido este año. Ha sido un año intenso, con luces y con sombras, tuvimos momentos muy duros y nuevamente se puso a prueba nuestro amor, paciencia y lealtad.',
    'Mientras armaba esto que verás en un instante me centré en recordar cada instante y me ablandó el corazón, porque aunque las experiencias no fueron las que queríamos, nunca hemos dejado de disfrutar cada momento que pasamos juntos.',
    'En este día que se convirtió en uno especial y significativo para nosotros, te dejo este rincón con lo más bonito que compartimos desde Enero hasta hoy, pidiéndole a Dios que el próximo año nos permita derribar cualquier muro, ser mucho más felices juntos y poder comenzar a construir sobre la base sólida que hemos creado estos 2 años.',
  ],
  previoBoton: 'Toma un respiro, ponte cómodo y abre el telón',
  boton: 'Abrir nuestro 2026',
}

// Canción de fondo (archivo en /public/musica/)
export const musica = {
  src: '/musica/quedate-isi-vives.mp3',
  titulo: 'Isi Vives · Quédate',
}

export const metricas = [
  { valor: '12', texto: 'Meses juntos en 2026' },
  { valor: '2+', texto: 'Años de historia' },
  { valor: '365', texto: 'Días eligiéndonos' },
  { valor: '∞', texto: 'Razones para seguir' },
]

// tono: 'crema' | 'celeste' | 'menta' | 'durazno'
// Coloca tus fotos en /public/fotos/ con estos nombres
export type Tono = 'crema' | 'celeste' | 'menta' | 'durazno'

export type Recuerdo = {
  mes: string
  etiqueta: string
  fecha: string
  titulo: string
  texto: string
  // Opcional: si no hay foto, se muestra un recuadro decorativo
  foto?: string
  tono: Tono
}

export const recuerdos: Recuerdo[] = [
  {
    mes: 'Enero',
    etiqueta: 'Solecito ☀️',
    fecha: 'Enero',
    titulo: 'Mucho sol y exceso de amor',
    texto:
      'Enero comenzó con sol, playa, piscina y muchos besos. Después de mucho tiempo volví a ir a la playa, recuerdo que no estaba muy animada porque no tenía la autonomía que necesitaba para disfrutarla pero finalmente convertiste todo en un momento bonito, como siempre lo haces. Así arrancamos un año duro, pero por encima de todo lleno de un amor inquebrantable.',
    foto: '/fotos/enero-final.png',
    tono: 'crema',
  },
  {
    mes: 'Febrero',
    etiqueta: 'Cumpleaños 🎂',
    fecha: 'Febrero',
    titulo: 'Mi cumpleaños contigo',
    texto:
      'Comenzó entre celebraciones, abrazos que sostienen y logros que nos enorgullecen. Hiciste del día de mi cumpleaños uno muy especial, gracias por darme tanta alegría y ser uno de mis motivos para sonreír. Ese mes obtuviste tu certificado en Gerencia de Proyectos y con lo bonito que se siente verte lograr cosas, tenía que destacarlo. Deseo ser siempre la espectadora que celebre cada logro como si fuera muy mío.',
    foto: '/fotos/febrero-final.png',
    tono: 'celeste',
  },
  {
    mes: 'Marzo',
    etiqueta: 'Florecitas 🌻💛',
    fecha: 'Marzo',
    titulo: 'Mis flores amarillas infaltables',
    texto:
      'Comenzamos el mes con mis flores amarillas y creo que no tienes forma de dimensionar lo que salta mi corazoncito cada vez que te veo llegar con flores. Comenzaste el mes iluminándome con ellas y recordándome que incluso en las noches tranquilas siempre hay motivos para sonreír.',
    foto: '/fotos/03-marzo.jpeg',
    tono: 'menta',
  },
  {
    mes: 'Abril',
    etiqueta: 'Estudios 📚',
    fecha: 'Abril',
    titulo: 'Tu universidad',
    texto:
      'Quise darle un espacio completo a esta imagen con la que comenzamos el mes para recordarte que eso es la prueba oficial de que tu esfuerzo no tiene límites. Sé lo importante que es para ti poder terminar tu carrera y sé lo frustrante que fue abandonarla nuevamente, gracias por tener la valentía y tomar este proceso como una prioridad por encima de muchas cosas, es uno de los tantos actos de amor que has tenido hacia mí. Espero muy pronto celebrar tu reincorporación a una de la que será tu meta más importante. Por encima de todo, estoy muy orgullosa de ti.',
    foto: '/fotos/04-abril.jpeg',
    tono: 'durazno',
  },
  {
    mes: 'Mayo',
    etiqueta: 'Primeras calas 🌼',
    fecha: 'Mayo',
    titulo: 'Complicado pero bonito',
    texto:
      'En mayo tuvimos un poquito de turbulencia porque estábamos cargados emocionalmente debido a la recolecta para mi cirugía. Ese mes recibimos la noticia de que serían 2 procedimientos y digerirlo no fue precisamente fácil, pero también estuvo lleno de mucha complicidad y mis primeras calas blancas que llegaron a las 9pm (aún me sigo preguntando en dónde las encontraste a esa hora). Gracias por tus lindos detalles, estuvo lleno de esos ratos sencillos que se quedan guardados en mi corazón con mucho amor.',
    foto: '/fotos/05-mayo.png',
    tono: 'crema',
  },
  {
    mes: 'Junio',
    etiqueta: 'Mundial 🥅',
    fecha: 'Junio',
    titulo: 'Fulvito y terremoto',
    texto:
      'Me inyectaste la emoción por el Mundial de fútbol, específicamente porque es una de las cosas que te genera mucha alegría, y nada más bonito para mí que compartir una de tus pasiones. Allí veíamos uno de los juegos con comida rica y desbordándonos de amor (como estamos la mayor parte del tiempo). A los días fuimos golpeados por el doblete sísmico y solo quiero agradecer por ti, por tu vida y porque entre tanto caos seguí entre tus principales prioridades. Fue un mes duro, pero el amor nunca faltó.',
    foto: '/fotos/06-junio.jpeg',
    tono: 'celeste',
  },
  {
    mes: 'Julio',
    etiqueta: 'Juntos 👩🏽‍❤️‍💋‍👨🏽',
    fecha: 'Julio',
    titulo: 'Sin foto pero contigo',
    texto:
      'Estuve buscando en toda la galería y no encontré una foto de este mes. Una de las metas para este 2027 es tomarnos más fotos y crear recuerdos, pero igual quise dejar este espacio porque Julio también fue parte de nuestro camino. Aunque no haya foto que lo muestre, el amor estuvo intacto.',
    // Sin foto: se muestra un recuadro decorativo en su lugar
    tono: 'menta',
  },
  {
    mes: 'Agosto',
    etiqueta: 'Ternura 🍼',
    fecha: 'Agosto',
    titulo: 'Un ataque de cuchitura',
    texto:
      'Me dio mucha risa ver que esta fue la primera foto del mes de agosto porque recuerdo haberte dicho que me alborotó el útero; pero cuando dejo la gracia a un lado, la internalizo y profundizo, me doy cuenta de que mi proyección contigo a futuro supera límites que no había compartido nunca antes. Me veo contigo en momentos de mi vida que no han llegado y no solo te veo como mi pareja, sino como el esposo y futuro padre de mis hijos que pedí con tanto fervor a Dios.',
    foto: '/fotos/08-agosto.jpeg',
    tono: 'durazno',
  },
  {
    mes: 'Septiembre',
    etiqueta: 'Límites 🩺',
    fecha: 'Septiembre',
    titulo: 'Definitivamente, el mes más difícil',
    texto:
      'Septiembre nos puso a prueba con pasillos de clínica, preocupación constante, diagnósticos tardíos, momentos donde vi la relación terminar y días que no estaban en el guion. Es de los meses más duros al recordar, específicamente porque nos volvimos más emocionales, vulnerables y explosivos; pero detrás de todo lo negativo solo estábamos tú y yo con desesperación, miedo y desconocimiento por no saber cómo abordar muchas cosas que estaban sucediendo. Ahorita lo recuerdo con mucho dolor, pero también con mucho amor y respeto porque sobrevivimos. No funcionamos muy bien cuando nuestro tiempo es limitado y cuando no nos tenemos cerquita para recargar las energías; pero a pesar de las ganas de salir corriendo y abandonar, nos seguimos sosteniendo a nuestra manera y con las herramientas que teníamos a nuestro alcance. Aunque tenemos cosas que mejorar, gracias, porque no importa qué tan pesado se ponga el camino, saber que estamos juntos hace que todo sea más llevadero.',
    foto: '/fotos/09-septiembre.png',
    tono: 'crema',
  },
  {
    mes: 'Octubre',
    etiqueta: 'Trabajo 😴',
    fecha: 'Octubre',
    titulo: 'Tu cansancio extremo',
    texto:
      'Fue el comienzo de tus meses en donde no has parado de trabajar. Iba a colocar otra foto para recordar este mes, pero tengo mucho agradecimiento hacia ti por el esfuerzo tan abismal que sigues haciendo para poder solventar económicamente las deudas que dejó mi última cirugía. Son cosas que no hablo, pero verte trabajar sin descanso también me duele, me desespera y me frustra, precisamente porque no quiero verte desvivir, sino que quiero comenzar a verte vivir, desarrollando otras habilidades y desenvolviéndote en el ambiente que una persona de tu calibre merece; pero también respeto y entiendo el tiempo. Escribo esto con lágrimas en los ojos porque te veo, veo todo lo que haces por mí y por tu alrededor, veo lo que haces con tanto amor desde la acción más pequeña y solo puedo agradecerte por tanto. Te amo y te valoro de una manera que mis palabras no pueden explicar; octubre me mostró esa versión tuya que no se queda quieta y siempre saca adelante lo que se atraviesa.',
    foto: '/fotos/10-octubre.jpeg',
    tono: 'celeste',
  },
  {
     mes: 'Noviembre',
    etiqueta: 'Navidad 🎄',
    fecha: 'Noviembre',
    titulo: 'Encendido del árbol',
    texto:
      'Esta vez sí pudiste acompañarme a ver las lucecitas de Navidad que tanto me emocionan y, por si fuera poco, reviviste en mí esa niña chiquita con el detalle de la espada y el cintillo de luces. Haces cosas que probablemente sean normales, pero que para mí guardan un gran significado. Te amo con todo mi corazón.',
    foto: '/fotos/11-noviembre.png',
    tono: 'menta',
  },
  {
    mes: 'Diciembre',
    etiqueta: 'Delivery 🏍️',
    fecha: 'Diciembre',
    titulo: 'My errand boy',
    texto:
      'Al momento en que estoy realizando este recuento no tenemos fotos aún en diciembre, excepto la tuya farmeando jajaja, así que aprovecho para agradecerte por ser mi delivery personal durante todo este año. El próximo espero mandarte el doble de veces a Farmatodo, eres el mejor mandadero, ¿okey? Te amo, gracias por hacerme mis compritas con calma y paciencia.',
    foto: '/fotos/12-diciembre.jpeg',
    tono: 'durazno',
  },
]

export const cierre = {
  titulo: 'Y esto apenas comienza',
  texto:
    'Doce meses, cientos de momentos y un mismo deseo: que el próximo año nos encuentre igual de juntos.',
}

export const carta = {
  botonAbrir: '✉️ Abrir mi mensaje para ti',
  botonCerrar: '✉️ Cerrar carta',
  saludo: 'Mi vida:',
  parrafos: [
    'Mientras escribo esto el año está por terminar y no puedo dejar de suspirar al pensar en todo lo que vivimos. Cada mes guardó algo nuestro: una risa, un abrazo, conversaciones infinitas, problemas que resolvimos tomados de la mano.',
    'Gracias por tu paciencia en mis días difíciles, por celebrar mis pequeños logros como si fueran enormes y por enseñarme que el amor también se construye en lo cotidiano: en un mensaje, en una llamada, en un "buenos días" o "buenas noches", en un mensaje inesperado, en quedarnos cuando sería más fácil irse.',
    'Este 2026 me demostró que contigo todo es mejor a pesar de que el panorama pueda ser negativo, me demostró que los planes salen distintos pero bonitos, que los silencios no pesan y que mi lugar favorito en el mundo siempre va a ser a tu lado.',
    'Que el próximo año nos traiga nuevas experiencias, nuevas metas, muchísimos más recuerdos y giros bonitos en nuestras vidas para llenar otra carta como esta. Yo prometo seguir eligiéndote cada día, en cada mes, en cada alegría y cada molestia; te amo con todas mis fuerzas y deseo con mucho fervor comenzar a vivir experiencias distintas contigo porque después de tanto lo merecemos.',
    'Feliz Navidad y feliz fin de año, mi punchi.',
  ],
  firma: 'Te amo siempre ❤️',
}

export const piePagina = 'Hecho con amor · Enero – Diciembre 2026'