// Textos de la landing de Duo (copiados de duo/src/lib/i18n.ts, claves wl.*).
export type Locale = "es" | "en" | "ca";

const messages: Record<string, Record<Locale, string>> = {
  "wl.meta.title": {
    es: "Wüllet — Tus finanzas, en pareja o compartiendo piso",
    en: "Wüllet — Your finances, as a couple or sharing a flat",
    ca: "Wüllet — Les teves finances, en parella o compartint pis",
  },
  "wl.meta.description": {
    es: "App gratuita para llevar tus cuentas: tus gastos e ingresos, los gastos comunes en pareja (proporcionales al sueldo o 50/50) y los del piso compartido, con quién debe a quién. Metas de ahorro e informes. Sin conectar bancos.",
    en: "Free app to keep your books: your own expenses and income, shared couple expenses (by salary or 50/50) and shared-flat costs with who owes whom. Savings goals and reports. No bank connection.",
    ca: "App gratuïta per portar els teus comptes: les teves despeses i ingressos, les despeses comunes en parella (proporcionals al sou o 50/50) i les del pis compartit, amb qui deu a qui. Objectius d'estalvi i informes. Sense connectar bancs.",
  },
  "wl.nav.funciones": { es: "Funciones", en: "Features", ca: "Funcions" },
  "wl.nav.premium": {
    es: "Gratis",
    en: "Free",
    ca: "Gratis",
  },
  "wl.nav.secciones": { es: "Secciones", en: "Sections", ca: "Seccions" },
  "wl.hero.eyebrow": {
    es: "Tú, en pareja o en piso",
    en: "Solo, as a couple or flatmates",
    ca: "Tu, en parella o en pis",
  },
  "wl.hero.title1": {
    es: "Tus cuentas claras,",
    en: "Your money, sorted,",
    ca: "Els teus comptes clars,",
  },
  "wl.hero.title2": {
    es: "así de fácil",
    en: "made easy",
    ca: "així de fàcil",
  },
  "wl.hero.sub": {
    es: "Wüllet lleva tus gastos, ingresos y ahorros. Si vives en pareja, reparte los gastos comunes según lo que gana cada uno —o a medias—. Si compartes piso, apunta quién paga qué y te dice quién debe a quién. Sin conectar bancos: tus datos viven en tu móvil.",
    en: "Wüllet tracks your expenses, income and savings. Living as a couple? It splits shared costs by what each earns —or half and half—. Sharing a flat? Log who pays what and it tells you who owes whom. No bank connection: your data stays on your phone.",
    ca: "Wüllet porta les teves despeses, ingressos i estalvis. Si vius en parella, reparteix les despeses comunes segons el que guanya cadascú —o a mitges—. Si comparteixes pis, apunta qui paga què i et diu qui deu a qui. Sense connectar bancs: les teves dades viuen al teu mòbil.",
  },
  "wl.hero.download": {
    es: "Descargar App",
    en: "Download App",
    ca: "Descarregar App",
  },
  "wl.hero.note": {
    es: "Gratis en Android. Sin cuentas ni registros.",
    en: "Free on Android. No accounts, no sign-up.",
    ca: "Gratis a Android. Sense comptes ni registres.",
  },
  "wl.mock.resumen": { es: "Resumen", en: "Summary", ca: "Resum" },
  "wl.mock.month": { es: "Agosto", en: "August", ca: "Agost" },
  "wl.mock.aportacion": {
    es: "Aportación del mes",
    en: "This month's contribution",
    ca: "Aportació del mes",
  },
  "wl.mock.tu": { es: "Tú", en: "You", ca: "Tu" },
  "wl.mock.pareja": { es: "Pareja", en: "Partner", ca: "Parella" },
  "wl.mock.vacaciones": { es: "Vacaciones", en: "Holiday", ca: "Vacances" },
  "wl.mock.de": { es: "de", en: "of", ca: "de" },
  "wl.mock.alquiler": { es: "Alquiler", en: "Rent", ca: "Lloguer" },
  "wl.mock.super": { es: "Súper", en: "Groceries", ca: "Súper" },
  "wl.marquee.1": {
    es: "Proporcional o 50/50",
    en: "Proportional or 50/50",
    ca: "Proporcional o 50/50",
  },
  "wl.marquee.2": {
    es: "Sin bancos conectados",
    en: "No bank connections",
    ca: "Sense bancs connectats",
  },
  "wl.marquee.3": {
    es: "Tus datos, en tu dispositivo",
    en: "Your data, on your device",
    ca: "Les teves dades, al teu dispositiu",
  },
  "wl.marquee.4": {
    es: "Copia en tu Google Drive",
    en: "Backup in your Google Drive",
    ca: "Còpia al teu Google Drive",
  },
  "wl.marquee.5": {
    es: "Sincronización en pareja",
    en: "Couple sync",
    ca: "Sincronització en parella",
  },
  "wl.marquee.6": {
    es: "Informes en PDF y Excel",
    en: "PDF and Excel reports",
    ca: "Informes en PDF i Excel",
  },
  "wl.marquee.7": {
    es: "Metas de ahorro compartidas",
    en: "Shared savings goals",
    ca: "Objectius d'estalvi compartits",
  },
  "wl.marquee.8": {
    es: "PIN y biometría",
    en: "PIN and biometrics",
    ca: "PIN i biometria",
  },
  "wl.features.title1": {
    es: "Gastos, ingresos y ahorros,",
    en: "Expenses, income, and savings,",
    ca: "Despeses, ingressos i estalvis,",
  },
  "wl.features.title2": {
    es: "en un sitio",
    en: "in one place",
    ca: "en un sol lloc",
  },
  "wl.features.sub": {
    es: "Para tu día a día, solo, en pareja o compartiendo piso: rápida de rellenar, clara de leer.",
    en: "For your day to day, solo, as a couple or sharing a flat: quick to fill in, clear to read.",
    ca: "Per al teu dia a dia, sol, en parella o compartint pis: ràpida d'omplir, clara de llegir.",
  },
  "wl.feat.resumen.title": {
    es: "Resumen mensual",
    en: "Monthly summary",
    ca: "Resum mensual",
  },
  "wl.feat.resumen.body": {
    es: "Cuánto pone cada uno este mes, de un vistazo. Aportaciones calculadas al céntimo, mes a mes.",
    en: "How much each of you puts in this month, at a glance. Contributions worked out to the cent, month by month.",
    ca: "Quant posa cadascú aquest mes, d'un cop d'ull. Aportacions calculades al cèntim, mes a mes.",
  },
  "wl.feat.reparto.title": {
    es: "Reparto justo",
    en: "Fair split",
    ca: "Repartiment just",
  },
  "wl.feat.reparto.body": {
    es: "Proporcional a lo que gana cada uno, o mitad y mitad. Tú eliges el modo; Wüllet hace los números.",
    en: "Proportional to what each of you earns, or half and half. You pick the mode; Wüllet does the maths.",
    ca: "Proporcional al que guanya cadascú, o meitat i meitat. Tu tries el mode; Wüllet fa els números.",
  },
  "wl.feat.movimientos.title": {
    es: "Gastos e ingresos",
    en: "Expenses and income",
    ca: "Despeses i ingressos",
  },
  "wl.feat.movimientos.body": {
    es: "Recurrentes y puntuales, con categorías propias, extras y quién pagó qué. Comunes o individuales.",
    en: "Recurring and one-off, with your own categories, extras and who paid what. Shared or individual.",
    ca: "Recurrents i puntuals, amb categories pròpies, extres i qui va pagar què. Comunes o individuals.",
  },
  "wl.feat.ahorros.title": {
    es: "Metas de ahorro",
    en: "Savings goals",
    ca: "Objectius d'estalvi",
  },
  "wl.feat.ahorros.body": {
    es: "Vacaciones, la entrada del piso o un colchón: metas compartidas con aportaciones y progreso.",
    en: "A holiday, a deposit on a flat or a safety net: shared goals with contributions and progress.",
    ca: "Vacances, l'entrada del pis o un coixí: objectius compartits amb aportacions i progrés.",
  },
  "wl.feat.informe.title": {
    es: "Informe mensual",
    en: "Monthly report",
    ca: "Informe mensual",
  },
  "wl.feat.informe.body": {
    es: "Un informe claro de cada mes. Exportable a PDF y Excel desbloqueándolo con monedas.",
    en: "A clear report for every month. Export to PDF and Excel by unlocking it with coins.",
    ca: "Un informe clar de cada mes. Exportable a PDF i Excel desbloquejant-ho amb monedes.",
  },
  "wl.feat.equilibrio.title": {
    es: "Equilibrio",
    en: "Balance",
    ca: "Equilibri",
  },
  "wl.feat.equilibrio.body": {
    es: "¿Quién ha adelantado más dinero? El balance entre los dos, siempre a la vista y sin discusiones.",
    en: "Who has fronted more money? The balance between you, always visible and never a row.",
    ca: "Qui ha avançat més diners? El balanç entre tots dos, sempre a la vista i sense discussions.",
  },
  "wl.feat.grupos.title": {
    es: "Piso compartido",
    en: "Shared flat",
    ca: "Pis compartit",
  },
  "wl.feat.grupos.body": {
    es: "Apunta quién paga qué, repártelo a partes iguales, por importes o por porcentajes, y salda cuentas en un toque.",
    en: "Log who pays what, split it equally, by amounts or by percentages, and settle up in one tap.",
    ca: "Apunta qui paga què, reparteix-ho a parts iguals, per imports o per percentatges, i salda comptes en un toc.",
  },
  "wl.duo.pill": {
    es: "GRATIS",
    en: "FREE",
    ca: "GRATIS",
  },
  "wl.duo.title": {
    es: "En pareja, al día en los dos móviles",
    en: "As a couple, in sync on both phones",
    ca: "En parella, al dia als dos mòbils",
  },
  "wl.duo.body": {
    es: "Vinculad vuestros móviles con un código y Wüllet mantiene las cuentas al día en los dos. Lo que es solo tuyo puede quedarse solo en tu móvil.",
    en: "Link your phones with a code and Wüllet keeps the books up to date on both. What's only yours can stay on your phone only.",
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
    es: "El respaldo vive en la carpeta privada de tu Google Drive, no en nuestros servidores.",
    en: "The backup lives in your Google Drive's private folder, not on our servers.",
    ca: "La còpia viu a la carpeta privada del teu Google Drive, no als nostres servidors.",
  },
  "wl.duo.pin.title": {
    es: "PIN y biometría",
    en: "PIN and biometrics",
    ca: "PIN i biometria",
  },
  "wl.duo.pin.body": {
    es: "La app se abre con tu huella o tu PIN. Lo vuestro queda entre vosotros.",
    en: "The app opens with your fingerprint or PIN. What's yours stays between you.",
    ca: "L'app s'obre amb la teva empremta o el teu PIN. El vostre queda entre vosaltres.",
  },
  "wl.premium.title1": {
    es: "Gratis de verdad,",
    en: "Truly free,",
    ca: "Gratis de veritat,",
  },
  "wl.premium.title2": {
    es: "y con monedas para el resto",
    en: "with coins for the extras",
    ca: "i amb monedes per a la resta",
  },
  "wl.premium.sub": {
    es: "Lo esencial es gratis y sin anuncios que te interrumpan. Los extras se desbloquean con monedas: gánalas viendo un vídeo cuando tú quieras o con buenos hábitos.",
    en: "The essentials are free, with no ads getting in your way. Extras unlock with coins: earn them by watching a video whenever you like, or with good habits.",
    ca: "L'essencial és gratis i sense anuncis que t'interrompin. Els extres es desbloquegen amb monedes: guanya-les mirant un vídeo quan vulguis o amb bons hàbits.",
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
  "wl.cmp.grupos": {
    es: "Pisos y grupos",
    en: "Flats and groups",
    ca: "Pisos i grups",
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
