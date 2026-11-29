const GOLIATH_CONFIG = {
  pageTitle: "BLANCO GMR // Reto Goliath 85.4 km",
  badgeText: "Clasificación Oficial en Vivo",
  brandName: "BLANCO GMR",
  challengeTitle: "RETO GOLIATH 85.4 KM",
  rulesSummary: ["1 Vuelta", "Máx. 3 Rebobinados"],
  socialLabel: "Sígueme en mis redes y Discord",
  searchPlaceholder: "Buscar coche o piloto (ej. Trueno, Jaison, Aston...)",
  footerLeft: "Blanco GMR • Reto Goliath 85.4 km",
  footerRight: "Clasificación Oficial",
  guide: {
    title: "Guía Rápida del Reto",
    items: [
      {
        label: "Circuito:",
        text: "85.4 km en 1 vuelta a The Goliath con <strong>máx. 3 rebobinados</strong> permitidos."
      },
      {
        label: "Condiciones:",
        text: "<strong>verano, despejado y clima fijo</strong> para medir tiempos en igualdad."
      },
      {
        label: "Coches:",
        text: "<strong>100% tuneados</strong> y listos para competición."
      },
      {
        label: "Clasificación:",
        text: "orden de menor a mayor tiempo con <strong>diferencia al líder</strong> en vivo."
      },
      {
        label: "Piloto:",
        text: "<strong>100% de entrega</strong> en cada vuelta."
      },
      {
        label: "Participación:",
        text: "pide tu coche favorito en cualquiera de mis redes (<strong>no hace falta que sea el más rápido</strong>)."
      }
    ],
    note: "Usa el buscador o los filtros (Todos, Completados, Pendientes) para localizar rápido cualquier coche o piloto."
  },
  circuit: {
    imageSrc: "./assets/goliath-map.jpg",
    imageAlt: "Mapa del circuito The Goliath en Forza Horizon 6 - 85.4 km",
    title: "The Goliath • Forza Horizon 6 (85.4 km)",
    description:
      "La prueba de resistencia definitiva sobre asfalto en Japón. Un trazado perimetral de 85.4 km que enlaza rectas de máxima velocidad junto a la costa, exigentes puertos de montaña al norte y el paso técnico por Tokio."
  },
  music: {
    badge: "Música Original • Blanco GMR",
    title: "back to the light",
    description: "Escucha mi track y pásate por Discord o mis redes para proponer coches y seguir las carreras.",
    ctaLabel: "Escuchar tema",
    ctaUrl: "https://www.youtube.com/@BlancoGMR"
  }
};

const GOLIATH_DATA = [
  {
    "id": 1,
    "pilot": "Iván",
    "car": "Aston Martin Valkyrie AMR PRO",
    "time": "20:50.528",
    "streamResult": "win",
    "finishPos": 1,
    "videoUrl": ""
  },
  {
    "id": 2,
    "pilot": "Santi",
    "car": "Toyota Trueno GT Apex",
    "time": "26:32.664",
    "streamResult": "loss",
    "finishPos": 2,
    "videoUrl": "https://www.youtube.com/watch?v=a321vYAAFX4"
  },
  {
    "id": 3,
    "pilot": "Santi",
    "car": "Peel P50",
    "time": "29:15.818",
    "streamResult": "win",
    "finishPos": 1,
    "videoUrl": ""
  },
  {
    "id": 4,
    "pilot": "Blanco",
    "car": "Dodge Charger '72",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 5,
    "pilot": "Blanco",
    "car": "Chevrolet Camaro ZL1",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 6,
    "pilot": "Blanco",
    "car": "Ford Mustang Shelby GT500",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 7,
    "pilot": "Jaison",
    "car": "Porsche 911 GT3 R",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 8,
    "pilot": "Jaison",
    "car": "McLaren F1",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 9,
    "pilot": "Jaison",
    "car": "Dodge Challenger SRT Demon",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 10,
    "pilot": "Jaison",
    "car": "Pagani Zonda R Barchetta",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 11,
    "pilot": "Jaison",
    "car": "Koenigsegg Regera",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 12,
    "pilot": "Jaison",
    "car": "Pagani Zonda HP Barchetta",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 13,
    "pilot": "Jaison",
    "car": "Gumpert Apollo Enraged",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 14,
    "pilot": "Jaison",
    "car": "De Tomaso P900",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 15,
    "pilot": "Jaison",
    "car": "Pagani Imola",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 16,
    "pilot": "Helbert",
    "car": "Lamborghini Revuelto",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 17,
    "pilot": "Kate",
    "car": "Toyota Supra MK4",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 18,
    "pilot": "Kate",
    "car": "Toyota GR GT Prototype",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  },
  {
    "id": 19,
    "pilot": "Alexis",
    "car": "Audi RS 4 2006",
    "time": null,
    "streamResult": "pending",
    "finishPos": null,
    "videoUrl": ""
  }
];
