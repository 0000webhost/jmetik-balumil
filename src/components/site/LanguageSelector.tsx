import { useEffect, useState } from "react";

type Language = "es" | "en" | "fr" | "it" | "zh";
const translations: Record<Exclude<Language, "es">, Record<string, string>> = {
  en: {
    Inicio: "Home",
    Nosotras: "Our story",
    Colección: "Collection",
    Contacto: "Contact",
    "HECHO A MANO EN SAN ANDRÉS LARRÁINZAR, CHIAPAS": "HANDMADE IN SAN ANDRÉS LARRÁINZAR, CHIAPAS",
    "ENVÍOS NACIONALES E INTERNACIONALES": "SHIPPING IN MEXICO AND WORLDWIDE",
    "TEJEDORAS DE SAN ANDRÉS LARRÁINZAR · CHIAPAS": "WEAVERS OF SAN ANDRÉS LARRÁINZAR · CHIAPAS",
    "Tejemos desde": "We weave from",
    "nuestra raíz.": "our roots.",
    "Somos Jmetik Balamil, una cooperativa de mujeres tejedoras que mantiene vivos los conocimientos textiles de nuestra comunidad. Cada pieza reúne identidad, dedicación y una historia compartida.":
      "We are Jmetik Balamil, a cooperative of women weavers keeping our community’s textile knowledge alive. Each piece brings together identity, dedication and a shared story.",
    "CONOCE NUESTRA HISTORIA": "DISCOVER OUR STORY",
    "Una historia": "A story",
    "que sigue": "that stays",
    "viva.": "alive.",
    "Desde San Andrés Larráinzar, Chiapas, compartimos el trabajo de las mujeres que crean y preservan una tradición textil. Nuestro oficio reúne creatividad, conocimiento y comunidad.":
      "From San Andrés Larráinzar, Chiapas, we share the work of women who create and preserve a textile tradition. Our craft brings together creativity, knowledge and community.",
    "SOMOS JMETIK BALAMIL": "WE ARE JMETIK BALAMIL",
    "IDENTIDAD QUE SE LLEVA PUESTA": "IDENTITY WOVEN TO WEAR",
    "El color también": "Color also",
    cuenta: "tells",
    "historias.": "stories.",
    "Los textiles expresan creatividad, memoria y pertenencia. Cada diseño forma parte de un saber que las compañeras mantienen presente a través de su trabajo.":
      "Textiles express creativity, memory and belonging. Each design is part of a knowledge kept alive through the women’s work.",
    "CONOCE A LAS TEJEDORAS": "MEET THE WEAVERS",
    "TRAYECTORIA Y RECONOCIMIENTOS": "OUR JOURNEY AND RECOGNITION",
    "Nuestro trabajo": "Our work",
    "trasciende los límites.": "goes beyond borders.",
    "El trabajo de Jmetik Balamil ha llegado a distintos espacios y encuentros. Conoce la trayectoria de las tejedoras y los reconocimientos que han recibido.":
      "Jmetik Balamil’s work has reached different cultural spaces and gatherings. Discover the weavers’ journey and the recognition they have received.",
    "CONOCER NUESTRA TRAYECTORIA": "DISCOVER OUR JOURNEY",
    "HECHO A MANO, CON HISTORIA": "HANDMADE WITH A STORY",
    "Una colección": "A collection",
    por: "to",
    "descubrir.": "discover.",
    "Estamos preparando el catálogo de piezas de Jmetik Balamil. Muy pronto compartiremos sus fotografías, descripciones y precios.":
      "We are preparing the Jmetik Balamil collection catalogue. Soon we will share photographs, descriptions and prices.",
    "IR A COLECCIÓN": "VIEW COLLECTION",
    "JMETIK BALAMIL · SAN ANDRÉS LARRÁINZAR": "JMETIK BALAMIL · SAN ANDRÉS LARRÁINZAR",
    "Mujeres, oficio": "Women, craft",
    y: "and",
    "memoria viva.": "living memory.",
    "Una historia colectiva que se teje con las manos, los conocimientos y la fuerza de las mujeres de nuestra comunidad.":
      "A collective story woven with the hands, knowledge and strength of the women in our community.",
    "LAS MUJERES DETRÁS DEL TEJIDO": "THE WOMEN BEHIND THE TEXTILES",
    "Somos las manos": "We are the hands",
    "que mantienen viva": "that keep alive",
    "la tradición.": "the tradition.",
    "EL OFICIO": "THE CRAFT",
    "Tiempo, paciencia": "Time, patience",
    "y conocimiento.": "and knowledge.",
    "NUESTRO PROPÓSITO": "OUR PURPOSE",
    "HACIA DÓNDE VAMOS": "WHERE WE ARE GOING",
    "Nuestro trabajo trasciende los límites.": "Our work goes beyond borders.",
    "LO QUE NOS UNE": "WHAT UNITES US",
    "Contacto ↗": "Contact ↗",
    Explora: "Explore",
    Información: "Information",
    Conversemos: "Let’s connect",
    "Preguntas frecuentes": "FAQs",
    Envíos: "Shipping",
    "Cambios y devoluciones": "Returns and exchanges",
    Privacidad: "Privacy",
    Términos: "Terms",
    "Política de cookies": "Cookie policy",
    "ACCESO ADMINISTRATIVO": "ADMIN ACCESS",
  },
  fr: {
    Inicio: "Accueil",
    Nosotras: "Notre histoire",
    Colección: "Collection",
    Contacto: "Contact",
    "HECHO A MANO EN SAN ANDRÉS LARRÁINZAR, CHIAPAS":
      "FAIT À LA MAIN À SAN ANDRÉS LARRÁINZAR, CHIAPAS",
    "ENVÍOS NACIONALES E INTERNACIONALES": "LIVRAISON AU MEXIQUE ET À L’INTERNATIONAL",
    "TEJEDORAS DE SAN ANDRÉS LARRÁINZAR · CHIAPAS":
      "TISSERANDES DE SAN ANDRÉS LARRÁINZAR · CHIAPAS",
    "Tejemos desde": "Nous tissons depuis",
    "nuestra raíz.": "nos racines.",
    "Somos Jmetik Balamil, una cooperativa de mujeres tejedoras que mantiene vivos los conocimientos textiles de nuestra comunidad. Cada pieza reúne identidad, dedicación y una historia compartida.":
      "Nous sommes Jmetik Balamil, une coopérative de femmes tisserandes qui préserve les savoir-faire textiles de notre communauté. Chaque pièce réunit identité, dévouement et histoire partagée.",
    "CONOCE NUESTRA HISTORIA": "DÉCOUVRIR NOTRE HISTOIRE",
    "Una historia": "Une histoire",
    "que sigue": "qui reste",
    "viva.": "vivante.",
    "Desde San Andrés Larráinzar, Chiapas, compartimos el trabajo de las mujeres que crean y preservan una tradición textil. Nuestro oficio reúne creatividad, conocimiento y comunidad.":
      "Depuis San Andrés Larráinzar, au Chiapas, nous partageons le travail des femmes qui créent et préservent une tradition textile. Notre métier réunit créativité, savoir et communauté.",
    "SOMOS JMETIK BALAMIL": "NOUS SOMMES JMETIK BALAMIL",
    "IDENTIDAD QUE SE LLEVA PUESTA": "UNE IDENTITÉ À PORTER",
    "El color también": "La couleur aussi",
    cuenta: "raconte",
    "historias.": "des histoires.",
    "Los textiles expresan creatividad, memoria y pertenencia. Cada diseño forma parte de un saber que las compañeras mantienen presente a través de su trabajo.":
      "Les textiles expriment la créativité, la mémoire et l’appartenance. Chaque motif fait partie d’un savoir que les femmes préservent par leur travail.",
    "CONOCE A LAS TEJEDORAS": "RENCONTRER LES TISSERANDES",
    "TRAYECTORIA Y RECONOCIMIENTOS": "PARCOURS ET DISTINCTIONS",
    "Nuestro trabajo": "Notre travail",
    "trasciende los límites.": "dépasse les frontières.",
    "El trabajo de Jmetik Balamil ha llegado a distintos espacios y encuentros. Conoce la trayectoria de las tejedoras y los reconocimientos que han recibido.":
      "Le travail de Jmetik Balamil a atteint différents espaces culturels et événements. Découvrez le parcours des tisserandes et les distinctions reçues.",
    "CONOCER NUESTRA TRAYECTORIA": "DÉCOUVRIR NOTRE PARCOURS",
    "HECHO A MANO, CON HISTORIA": "FAIT À LA MAIN, AVEC UNE HISTOIRE",
    "Una colección": "Une collection",
    por: "à",
    "descubrir.": "découvrir.",
    "Estamos preparando el catálogo de piezas de Jmetik Balamil. Muy pronto compartiremos sus fotografías, descripciones y precios.":
      "Nous préparons le catalogue des pièces Jmetik Balamil. Bientôt, nous partagerons leurs photos, descriptions et prix.",
    "IR A COLECCIÓN": "VOIR LA COLLECTION",
    "JMETIK BALAMIL · SAN ANDRÉS LARRÁINZAR": "JMETIK BALAMIL · SAN ANDRÉS LARRÁINZAR",
    "Mujeres, oficio": "Femmes, métier",
    y: "et",
    "memoria viva.": "mémoire vivante.",
    "Una historia colectiva que se teje con las manos, los conocimientos y la fuerza de las mujeres de nuestra comunidad.":
      "Une histoire collective tissée avec les mains, les savoirs et la force des femmes de notre communauté.",
    "LAS MUJERES DETRÁS DEL TEJIDO": "LES FEMMES DERRIÈRE LE TISSAGE",
    "Somos las manos": "Nous sommes les mains",
    "que mantienen viva": "qui gardent vivante",
    "la tradición.": "la tradition.",
    "EL OFICIO": "LE SAVOIR-FAIRE",
    "Tiempo, paciencia": "Temps, patience",
    "y conocimiento.": "et savoir-faire.",
    "NUESTRO PROPÓSITO": "NOTRE ENGAGEMENT",
    "HACIA DÓNDE VAMOS": "NOTRE AVENIR",
    "LO QUE NOS UNE": "CE QUI NOUS UNIT",
    "Contacto ↗": "Contact ↗",
    Explora: "Explorer",
    Información: "Informations",
    Conversemos: "Échangeons",
    "Preguntas frecuentes": "Questions fréquentes",
    Envíos: "Livraison",
    "Cambios y devoluciones": "Retours et échanges",
    Privacidad: "Confidentialité",
    Términos: "Conditions",
    "Política de cookies": "Politique de cookies",
    "ACCESO ADMINISTRATIVO": "ACCÈS ADMIN",
  },
  it: {
    Inicio: "Home",
    Nosotras: "Chi siamo",
    Colección: "Collezione",
    Contacto: "Contatti",
    "HECHO A MANO EN SAN ANDRÉS LARRÁINZAR, CHIAPAS":
      "FATTO A MANO A SAN ANDRÉS LARRÁINZAR, CHIAPAS",
    "ENVÍOS NACIONALES E INTERNACIONALES": "SPEDIZIONI IN MESSICO E INTERNAZIONALI",
    "TEJEDORAS DE SAN ANDRÉS LARRÁINZAR · CHIAPAS": "TESSITRICI DI SAN ANDRÉS LARRÁINZAR · CHIAPAS",
    "Tejemos desde": "Tessiamo dalle",
    "nuestra raíz.": "nostre radici.",
    "Somos Jmetik Balamil, una cooperativa de mujeres tejedoras que mantiene vivos los conocimientos textiles de nuestra comunidad. Cada pieza reúne identidad, dedicación y una historia compartida.":
      "Siamo Jmetik Balamil, una cooperativa di donne tessitrici che mantiene vive le conoscenze tessili della nostra comunità. Ogni pezzo riunisce identità, dedizione e una storia condivisa.",
    "CONOCE NUESTRA HISTORIA": "SCOPRI LA NOSTRA STORIA",
    "Una historia": "Una storia",
    "que sigue": "che continua",
    "viva.": "viva.",
    "Desde San Andrés Larráinzar, Chiapas, compartimos el trabajo de las mujeres que crean y preservan una tradición textil. Nuestro oficio reúne creatividad, conocimiento y comunidad.":
      "Da San Andrés Larráinzar, in Chiapas, condividiamo il lavoro delle donne che creano e preservano una tradizione tessile. Il nostro mestiere unisce creatività, conoscenza e comunità.",
    "SOMOS JMETIK BALAMIL": "SIAMO JMETIK BALAMIL",
    "IDENTIDAD QUE SE LLEVA PUESTA": "IDENTITÀ DA INDOSSARE",
    "El color también": "Anche il colore",
    cuenta: "racconta",
    "historias.": "storie.",
    "CONOCE A LAS TEJEDORAS": "INCONTRA LE TESSITRICI",
    "TRAYECTORIA Y RECONOCIMIENTOS": "PERCORSO E RICONOSCIMENTI",
    "Nuestro trabajo": "Il nostro lavoro",
    "trasciende los límites.": "supera i confini.",
    "CONOCER NUESTRA TRAYECTORIA": "SCOPRI IL NOSTRO PERCORSO",
    "HECHO A MANO, CON HISTORIA": "FATTO A MANO, CON UNA STORIA",
    "Una colección": "Una collezione",
    por: "da",
    "descubrir.": "scoprire.",
    "IR A COLECCIÓN": "VAI ALLA COLLEZIONE",
    "Contacto ↗": "Contatti ↗",
    Explora: "Esplora",
    Información: "Informazioni",
    Conversemos: "Parliamone",
    "Preguntas frecuentes": "Domande frequenti",
    Envíos: "Spedizioni",
    "Cambios y devoluciones": "Resi e cambi",
    Privacidad: "Privacy",
    Términos: "Termini",
    "Política de cookies": "Informativa sui cookie",
    "ACCESO ADMINISTRATIVO": "ACCESSO AMMINISTRATORE",
  },
  zh: {
    Inicio: "首页",
    Nosotras: "关于我们",
    Colección: "作品系列",
    Contacto: "联系",
    "HECHO A MANO EN SAN ANDRÉS LARRÁINZAR, CHIAPAS": "手工制作于恰帕斯州圣安德烈斯·拉赖恩萨尔",
    "ENVÍOS NACIONALES E INTERNACIONALES": "墨西哥境内及国际配送",
    "TEJEDORAS DE SAN ANDRÉS LARRÁINZAR · CHIAPAS": "恰帕斯州圣安德烈斯·拉赖恩萨尔织工",
    "Tejemos desde": "我们编织自",
    "nuestra raíz.": "我们的根脉。",
    "Somos Jmetik Balamil, una cooperativa de mujeres tejedoras que mantiene vivos los conocimientos textiles de nuestra comunidad. Cada pieza reúne identidad, dedicación y una historia compartida.":
      "我们是 Jmetik Balamil 女性织工合作社，致力于传承社区的纺织技艺。每件作品都凝聚着文化身份、专注与共同的故事。",
    "CONOCE NUESTRA HISTORIA": "了解我们的故事",
    "Una historia": "一个故事",
    "que sigue": "仍在延续",
    "viva.": "生生不息。",
    "Desde San Andrés Larráinzar, Chiapas, compartimos el trabajo de las mujeres que crean y preservan una tradición textil. Nuestro oficio reúne creatividad, conocimiento y comunidad.":
      "我们来自恰帕斯州圣安德烈斯·拉赖恩萨尔，分享女性创造并守护纺织传统的成果。我们的技艺凝聚创造力、知识与社群。",
    "SOMOS JMETIK BALAMIL": "我们是 JMETIK BALAMIL",
    "IDENTIDAD QUE SE LLEVA PUESTA": "穿在身上的文化身份",
    "El color también": "色彩也在",
    cuenta: "讲述",
    "historias.": "故事。",
    "Los textiles expresan creatividad, memoria y pertenencia. Cada diseño forma parte de un saber que las compañeras mantienen presente a través de su trabajo.":
      "纺织品表达创造力、记忆与归属感。每一种图案都是姐妹们通过劳动延续的知识。",
    "CONOCE A LAS TEJEDORAS": "认识织工姐妹",
    "TRAYECTORIA Y RECONOCIMIENTOS": "发展历程与荣誉",
    "Nuestro trabajo": "我们的作品",
    "trasciende los límites.": "跨越边界。",
    "El trabajo de Jmetik Balamil ha llegado a distintos espacios y encuentros. Conoce la trayectoria de las tejedoras y los reconocimientos que han recibido.":
      "Jmetik Balamil 的作品走进了不同的文化空间与活动。了解织工姐妹的发展历程及所获认可。",
    "CONOCER NUESTRA TRAYECTORIA": "了解我们的历程",
    "HECHO A MANO, CON HISTORIA": "手工制作，承载故事",
    "Una colección": "一个系列",
    por: "等待",
    "descubrir.": "探索。",
    "Estamos preparando el catálogo de piezas de Jmetik Balamil. Muy pronto compartiremos sus fotografías, descripciones y precios.":
      "我们正在准备 Jmetik Balamil 作品目录，很快将分享照片、介绍和价格。",
    "IR A COLECCIÓN": "浏览作品系列",
    "JMETIK BALAMIL · SAN ANDRÉS LARRÁINZAR": "JMETIK BALAMIL · 圣安德烈斯·拉赖恩萨尔",
    "Mujeres, oficio": "女性、技艺",
    y: "与",
    "memoria viva.": "鲜活记忆。",
    "Una historia colectiva que se teje con las manos, los conocimientos y la fuerza de las mujeres de nuestra comunidad.":
      "这是一个由社区女性的双手、知识与力量共同编织的故事。",
    "LAS MUJERES DETRÁS DEL TEJIDO": "纺织背后的女性",
    "Somos las manos": "我们是双手",
    "que mantienen viva": "让传统延续",
    "la tradición.": "的力量。",
    "EL OFICIO": "传统技艺",
    "Tiempo, paciencia": "时间、耐心",
    "y conocimiento.": "与知识。",
    "NUESTRO PROPÓSITO": "我们的使命",
    "HACIA DÓNDE VAMOS": "我们的愿景",
    "LO QUE NOS UNE": "我们的价值观",
    "Contacto ↗": "联系 ↗",
    Explora: "探索",
    Información: "信息",
    Conversemos: "联系我们",
    "Preguntas frecuentes": "常见问题",
    Envíos: "配送",
    "Cambios y devoluciones": "退换货",
    Privacidad: "隐私",
    Términos: "条款",
    "Política de cookies": "Cookie 政策",
    "ACCESO ADMINISTRATIVO": "管理员入口",
  },
};
const extras: Record<Exclude<Language, "es">, () => Promise<{ TEXTS: string[] }>> = {
  en: () => import("./i18n/en"),
  fr: () => import("./i18n/fr"),
  it: () => import("./i18n/it"),
  zh: () => import("./i18n/zh"),
};

export default function LanguageSelector() {
  const [language, setLanguage] = useState<Language>("es");
  useEffect(() => {
    const saved = localStorage.getItem("jb-language") as Language | null;
    const initial = saved && ["es", "en", "fr", "it", "zh"].includes(saved) ? saved : "es";
    setLanguage(initial);
    let cancelled = false;
    let observer: MutationObserver | undefined;

    (async () => {
      // Spanish is the page's own text; other languages load their extra texts on demand.
      let dict: Map<string, string> | null = null;
      if (initial !== "es") {
        const [{ KEYS }, { TEXTS }] = await Promise.all([import("./i18n/keys"), extras[initial]()]);
        const map = new Map<string, string>();
        KEYS.forEach((key, i) => {
          const text = TEXTS[i];
          if (text) map.set(key, text);
        });
        for (const [key, text] of Object.entries(translations[initial])) map.set(key, text);
        dict = map;
      }
      if (cancelled) return;

      const translate = (original: string) => {
        const trimmed = original.trim();
        const found = dict?.get(trimmed);
        return found && trimmed ? original.replace(trimmed, found) : original;
      };
      const apply = () => {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes: Text[] = [];
        while (walker.nextNode()) nodes.push(walker.currentNode as Text);
        nodes.forEach((node) => {
          // Text React has rewritten since the last pass becomes the new original; writing only
          // when the text really changes keeps the observer below from re-triggering itself.
          const tracked = node as Text & { __jbOriginal?: string; __jbApplied?: string };
          const current = node.nodeValue ?? "";
          if (tracked.__jbApplied === undefined || current !== tracked.__jbApplied) {
            tracked.__jbOriginal = current;
          }
          const result = translate(tracked.__jbOriginal ?? current);
          tracked.__jbApplied = result;
          if (current !== result) node.nodeValue = result;
        });
        document.querySelectorAll<HTMLElement>("[placeholder]").forEach((field) => {
          const original =
            field.dataset["jbPlaceholder"] ?? field.getAttribute("placeholder") ?? "";
          field.dataset["jbPlaceholder"] = original;
          const result = translate(original);
          if (field.getAttribute("placeholder") !== result)
            field.setAttribute("placeholder", result);
        });
        document.documentElement.lang = initial === "zh" ? "zh-CN" : initial;
      };
      apply();
      observer = new MutationObserver(() => apply());
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);
  function change(value: Language) {
    localStorage.setItem("jb-language", value);
    setLanguage(value);
    location.reload();
  }
  return (
    <label className="language-picker" aria-label="Seleccionar idioma">
      <span className="sr-only">Idioma</span>
      <select
        aria-label="Language"
        value={language}
        onChange={(e) => change(e.target.value as Language)}
      >
        <option value="es">ES</option>
        <option value="en">EN</option>
        <option value="fr">FR</option>
        <option value="it">IT</option>
        <option value="zh">中文</option>
      </select>
    </label>
  );
}
