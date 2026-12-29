// Textos de la landing de Wüllet. Se editan aquí: la app ya no tiene las claves wl.*.
export type Locale = "es" | "en" | "ca";

const messages: Record<string, Record<Locale, string>> = {
  "wl.meta.title": {
    es: "Wüllet — Lleva tus cuentas, solo o en pareja",
    en: "Wüllet — Your finances, on your own or as a couple",
    ca: "Wüllet — Porta els teus comptes, sol o en parella",
  },
  "wl.meta.description": {
    es: "App gratuita para llevar tus cuentas, solo o en pareja: gastos, ingresos, metas de ahorro e informes. Si sois dos, reparte los gastos comunes según el sueldo o 50/50. Sin conectar bancos.",
    en: "Free app to manage your finances, on your own or as a couple: expenses, income, savings goals and reports. If there are two of you, it splits shared costs by salary or 50/50. No bank connection.",
    ca: "App gratuïta per portar els teus comptes, sol o en parella: despeses, ingressos, objectius d'estalvi i informes. Si sou dos, reparteix les despeses comunes segons el sou o 50/50. Sense connectar bancs.",
  },
  "wl.nav.funciones": { es: "Funciones", en: "Features", ca: "Funcions" },
  "wl.nav.premium": {
    es: "Gratis",
    en: "Free",
    ca: "Gratis",
  },
  "wl.nav.secciones": { es: "Secciones", en: "Sections", ca: "Seccions" },
  "wl.hero.title1": {
    es: "Tus cuentas claras,",
    en: "Your money, sorted,",
    ca: "Comptes clars,",
  },
  "wl.hero.title2": {
    es: "solo o en pareja",
    en: "solo or as a couple",
    ca: "sol o en parella",
  },
  "wl.hero.sub": {
    es: "Apunta tus gastos, ingresos y ahorros. Si sois dos, Wüllet reparte los gastos comunes según lo que gana cada uno, o a medias. No se conecta a tu banco y tus datos se guardan en tu móvil.",
    en: "Keep track of your expenses, income and savings. If there are two of you, Wüllet splits shared costs by what each earns, or 50/50. It doesn't connect to your bank, and your data is stored on your phone.",
    ca: "Apunta les teves despeses, ingressos i estalvis. Si sou dos, Wüllet reparteix les despeses comunes segons el que guanya cadascú, o a mitges. No es connecta al teu banc i les teves dades es guarden al teu mòbil.",
  },
  "wl.soon": {
    es: "Próximamente en la App Store.",
    en: "Coming soon to the App Store.",
    ca: "Properament a l'App Store.",
  },
  "wl.hero.note": {
    es: "Para iPhone, gratis, sin cuentas ni registros.",
    en: "For iPhone, free, no accounts, no sign-up.",
    ca: "Per a iPhone, gratis, sense comptes ni registres.",
  },
  "wl.features.title1": {
    es: "Gastos, ingresos y ahorros,",
    en: "Expenses, income, and savings,",
    ca: "Despeses, ingressos i estalvis,",
  },
  "wl.features.title2": {
    es: "en un solo sitio",
    en: "in one place",
    ca: "en un sol lloc",
  },
  "wl.features.sub": {
    es: "Apuntar un gasto es rápido y las cuentas se entienden a la primera, tanto si las llevas solo como en pareja.",
    en: "Adding an expense is quick and the numbers are easy to follow, whether you're on your own or a couple.",
    ca: "Apuntar una despesa és ràpid i els comptes s'entenen a la primera, tant si els portes sol com en parella.",
  },
  "wl.feat.resumen.title": {
    es: "Resumen mensual",
    en: "Monthly summary",
    ca: "Resum mensual",
  },
  "wl.feat.resumen.body": {
    es: "Mira cuánto te queda este mes. Si sois dos, también cuánto pone cada uno, calculado al céntimo.",
    en: "See what you have left this month. If there are two of you, you'll also see how much each puts in, to the cent.",
    ca: "Mira quant et queda aquest mes. Si sou dos, també quant posa cadascú, calculat al cèntim.",
  },
  "wl.feat.reparto.title": {
    es: "Reparto justo",
    en: "Fair split",
    ca: "Repartiment just",
  },
  "wl.feat.reparto.body": {
    es: "Proporcional a lo que gana cada uno, o mitad y mitad. Tú eliges y Wüllet hace los números.",
    en: "Proportional to what each of you earns, or half and half. You choose and Wüllet does the maths.",
    ca: "Proporcional al que guanya cadascú, o meitat i meitat. Tu tries i Wüllet fa els números.",
  },
  "wl.feat.movimientos.title": {
    es: "Gastos e ingresos",
    en: "Expenses and income",
    ca: "Despeses i ingressos",
  },
  "wl.feat.movimientos.body": {
    es: "Apunta los recurrentes y los puntuales, comunes o individuales. Puedes crear tus categorías, añadir extras y marcar quién pagó qué.",
    en: "Add recurring and one-off ones, shared or individual. You can create your own categories, add extras and note who paid for what.",
    ca: "Apunta els recurrents i els puntuals, comuns o individuals. Pots crear les teves categories, afegir extres i marcar qui va pagar què.",
  },
  "wl.feat.ahorros.title": {
    es: "Metas de ahorro",
    en: "Savings goals",
    ca: "Objectius d'estalvi",
  },
  "wl.feat.ahorros.body": {
    es: "Ahorra para las vacaciones, la entrada del piso o un colchón. Las metas pueden ser tuyas o compartidas, y vas viendo las aportaciones y el progreso.",
    en: "Save for a holiday, a deposit on a flat or a safety net. Goals can be yours or shared, and you can follow the contributions and progress.",
    ca: "Estalvia per a les vacances, l'entrada del pis o un coixí. Els objectius poden ser teus o compartits, i vas veient les aportacions i el progrés.",
  },
  "wl.feat.informe.title": {
    es: "Informe mensual",
    en: "Monthly report",
    ca: "Informe mensual",
  },
  "wl.feat.informe.body": {
    es: "Un informe de cada mes, fácil de leer. Con monedas también puedes exportarlo a PDF y Excel.",
    en: "An easy-to-read report for every month. With coins you can also export it to PDF and Excel.",
    ca: "Un informe de cada mes, fàcil de llegir. Amb monedes també el pots exportar a PDF i Excel.",
  },
  "wl.feat.equilibrio.title": {
    es: "Equilibrio de pareja",
    en: "Couple balance",
    ca: "Equilibri de parella",
  },
  "wl.feat.equilibrio.body": {
    es: "Mira quién ha adelantado más dinero y cómo queda el balance entre los dos. Se desbloquea con monedas.",
    en: "See who has fronted more money and where the balance between you stands. Unlocks with coins.",
    ca: "Mira qui ha avançat més diners i com queda el balanç entre tots dos. Es desbloqueja amb monedes.",
  },
  "wl.duo.title": {
    es: "En pareja, al día en los dos móviles",
    en: "As a couple, in sync on both phones",
    ca: "En parella, al dia als dos mòbils",
  },
  "wl.duo.body": {
    es: "Vinculad vuestros móviles con un código y Wüllet mantiene las cuentas al día en los dos. Lo que es solo tuyo puede quedarse solo en tu móvil.",
    en: "Link your phones with a code and Wüllet keeps your finances up to date on both. What's only yours can stay on your phone only.",
    ca: "Vinculeu els vostres mòbils amb un codi i Wüllet manté els comptes al dia en tots dos. El que és només teu es pot quedar només al teu mòbil.",
  },
  "wl.duo.sync.title": {
    es: "Sincronización en pareja",
    en: "Couple sync",
    ca: "Sincronització en parella",
  },
  "wl.duo.sync.body": {
    es: "Sincronizaos en pocos pasos, sin registros ni contraseñas.",
    en: "Sync up in a few steps, no sign-ups, no passwords.",
    ca: "Sincronitzeu-vos en pocs passos, sense registres ni contrasenyes.",
  },
  "wl.duo.drive.title": {
    es: "Copia en tu Drive",
    en: "Backup in your Drive",
    ca: "Còpia al teu Drive",
  },
  "wl.duo.drive.body": {
    es: "La copia se guarda en la carpeta privada de tu Google Drive, no en nuestros servidores.",
    en: "The backup is saved in your Google Drive's private folder, not on our servers.",
    ca: "La còpia es guarda a la carpeta privada del teu Google Drive, no als nostres servidors.",
  },
  "wl.duo.pin.title": {
    es: "PIN y biometría",
    en: "PIN and biometrics",
    ca: "PIN i biometria",
  },
  "wl.duo.pin.body": {
    es: "La app se abre con Face ID, tu huella o tu PIN.",
    en: "The app opens with Face ID, your fingerprint or your PIN.",
    ca: "L'app s'obre amb Face ID, la teva empremta o el teu PIN.",
  },
  "wl.premium.title1": {
    es: "Gratis,",
    en: "Free,",
    ca: "Gratis,",
  },
  "wl.premium.title2": {
    es: "y los extras con monedas",
    en: "with coins for the extras",
    ca: "i els extres amb monedes",
  },
  "wl.premium.sub": {
    es: "Lo esencial es gratis y sin anuncios que te interrumpan. Los extras se desbloquean con monedas, que ganas con buenos hábitos o viendo un vídeo cuando tú quieras.",
    en: "The essentials are free, with no ads getting in your way. Extras unlock with coins, which you earn through good habits or by watching a video whenever you like.",
    ca: "L'essencial és gratis i sense anuncis que t'interrompin. Els extres es desbloquegen amb monedes, que guanyes amb bons hàbits o mirant un vídeo quan vulguis.",
  },
  "wl.premium.gratis": {
    es: "Gratis",
    en: "Free",
    ca: "Gratis",
  },
  "wl.premium.monedas": {
    es: "Con monedas",
    en: "With coins",
    ca: "Amb monedes",
  },
  "wl.cmp.historial": {
    es: "Historial de meses",
    en: "Month history",
    ca: "Historial de mesos",
  },
  "wl.cmp.equilibrio": {
    es: "Equilibrio de pareja",
    en: "Couple balance",
    ca: "Equilibri de parella",
  },
  "wl.cmp.metas": {
    es: "Metas de ahorro",
    en: "Savings goals",
    ca: "Objectius d'estalvi",
  },
  "wl.cmp.categorias": { es: "Categorías", en: "Categories", ca: "Categories" },
  "wl.cmp.informes": { es: "Informes", en: "Reports", ca: "Informes" },
  "wl.cmp.informesFree": { es: "1/mes", en: "1/month", ca: "1/mes" },
  "wl.cmp.pdf": { es: "Exportar PDF", en: "Export PDF", ca: "Exportar PDF" },
  "wl.cmp.excel": {
    es: "Exportar Excel",
    en: "Export Excel",
    ca: "Exportar Excel",
  },
  "wl.cmp.sync": {
    es: "Sincronización en pareja",
    en: "Couple sync",
    ca: "Sincronització en parella",
  },
  "wl.cmp.drive": {
    es: "Copia automática en Drive",
    en: "Automatic Drive backup",
    ca: "Còpia automàtica a Drive",
  },
  "wl.cmp.driveFree": { es: "Manual", en: "Manual", ca: "Manual" },
  "wl.cmp.recordatorios": {
    es: "Recordatorios",
    en: "Reminders",
    ca: "Recordatoris",
  },
  "wl.footer.tagline": {
    es: "Tus finanzas, sin líos.",
    en: "Your finances, no fuss.",
    ca: "Les teves finances, sense embolics.",
  },
  "wl.footer.privacidad": { es: "Privacidad", en: "Privacy", ca: "Privacitat" },
  "wl.lang": { es: "Idioma", en: "Language", ca: "Idioma" },
};

export const t = (key: string, locale: Locale) =>
  messages[key]?.[locale] ?? messages[key]?.es ?? key;

export const localeTag = (l: Locale) => ({ es: "es-ES", en: "en-US", ca: "ca-ES" })[l];
