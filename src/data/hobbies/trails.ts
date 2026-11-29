
export type TrailDifficulty = "FÁCIL" | "MODERADO" | "DIFÍCIL";

export interface Trail {
  slug: string;
  name: string;
  distanceKm: number;
  elevationM: number;
  difficulty: TrailDifficulty;
  done: boolean;
  region: string;
  /** Trail start point [longitude, latitude] */
  coords: [number, number];
  /** Path to GPX file under /public, e.g. "/gpx/slug.gpx" */
  gpx?: string;
  /** Photo URLs or local paths under /public, e.g. "/images/trails/slug/1.jpg" */
  photos?: string[];
  notes?: string;
}

export const trilhasData: Trail[] = [
    { slug: "alta-via-1",  name: "Alta Via 1", distanceKm: 121.14, elevationM: 7000, difficulty: "DIFÍCIL", done: false, region: "Dolomitas, Itália",      coords: [-43.1810, -22.5090], gpx: "/gpx/dolomita-altavia-1.gpx" },
  { slug: "travessia-petro-tere",  name: "Travessia Petropólis × Teresópolis", distanceKm: 32.23, elevationM: 4696, difficulty: "DIFÍCIL", done: false, region: "Serra dos Órgãos, RJ",      coords: [-43.1810, -22.5090], gpx: "/gpx/travessia-petro-tere.gpx" },
  { slug: "laguna-los-tres",       name: "Laguna de Los Tres",                  distanceKm: 23.35, elevationM: 1159, difficulty: "DIFÍCIL", done: false, region: "El Chaltén, Argentina",     coords: [-73.0594, -49.2742], gpx: "/gpx/laguna-los-tres.gpx" },
  { slug: "temimina-petar",        name: "Temimina — PETAR",                    distanceKm: 9.14,  elevationM: 568,  difficulty: "DIFÍCIL", done: false, region: "Iporanga, SP",              coords: [-48.6631, -24.5868], gpx: "/gpx/temimina-petar.gpx" },
  { slug: "morro-couto-itatiaia",  name: "Morro do Couto — Itatiaia",           distanceKm: 5.81,  elevationM: 424,  difficulty: "FÁCIL",   done: false, region: "Itatiaia, RJ",             coords: [-44.6186, -22.4284], gpx: "/gpx/morro-couto-itatiaia.gpx" },
  { slug: "pedra-grande-atibaia",  name: "Pedra Grande — Atibaia",              distanceKm: 5.68,  elevationM: 623,  difficulty: "MODERADO",done: false, region: "Atibaia, SP",              coords: [-46.5560, -23.1017], gpx: "/gpx/pedra-grande-atibaia.gpx" },
  { slug: "pico-marins",           name: "Pico dos Marins",                     distanceKm: 13.18, elevationM: 1414, difficulty: "DIFÍCIL", done: false, region: "Piquete, SP",              coords: [-45.1820, -22.6580], gpx: "/gpx/pico-marins.gpx" },
  { slug: "pico-lopo",             name: "Pico do Lopo",                        distanceKm: 6.86,  elevationM: 398,  difficulty: "MODERADO",done: false, region: "Extrema, MG",             coords: [-46.3035, -22.8565], gpx: "/gpx/pico-lopo.gpx" },
  { slug: "los-glaciares",         name: "Los Glaciares — Glaciar Perito Moreno",distanceKm:26.69, elevationM: 1300, difficulty: "DIFÍCIL", done: false, region: "Santa Cruz, Argentina",    coords: [-73.0394, -50.4970], gpx: "/gpx/los-glaciares.gpx" },
  { slug: "caminho-mar-historico", name: "Trilha Caminho do Mar Ida Histórico Volta Lorena",     distanceKm: 9.02,  elevationM: 327,  difficulty: "FÁCIL",   done: true,  region: "Cubatão, SP",             coords: [-46.4280, -23.8940], gpx: "/gpx/caminho-mar-historico.gpx", notes: "Início de SP, descida histórica para a Baixada Santista.", photos: ["/images/trails/caminho-mar/1.jpg","/images/trails/caminho-mar/2.jpg","/images/trails/caminho-mar/3.jpg"]},
  { slug: "ana-chata",             name: "Trilha da Ana Chata",                 distanceKm: 5.29,  elevationM: 465,  difficulty: "MODERADO",done: true,  region: "Serra do Mar, SP",        coords: [-46.1060, -23.6350], gpx: "/gpx/ana-chata.gpx", photos: ["/images/trails/ana-chata/1.jpg","/images/trails/ana-chata/2.jpg","/images/trails/ana-chata/3.jpg"] },
  { slug: "monte-roraima",             name: "Trekking Monte Roraima",                 distanceKm: 80.91,  elevationM: 9952,  difficulty: "DIFÍCIL",done: false,  region: "Monte Roraima, RR",        coords: [-46.1060, -23.6350], gpx: "/gpx/trekking-monte-roraima-8-dias.gpx", photos: [] },
  { slug: "pedra-tartaruga-quiriri",             name: "Pedra Tartaruga — Quiriri",                 distanceKm: 25.13,  elevationM: 633,  difficulty: "MODERADO",done: false,  region: "Quiriri, SC",        coords: [-46.1060, -23.6350], gpx: "/gpx/pedra-da-tartaruga.gpx", photos: [] },
  { slug: "mirante-janela",             name: "Mirante Janela - Chapada dos Veadeiros",                 distanceKm: 8.08,  elevationM: 329,  difficulty: "MODERADO",done: false,  region: "Chapada dos Veadeiros, GO",        coords: [-46.1060, -23.6350], gpx: "/gpx/trilha-mirante-da-janela.gpx", photos: [] },
  { slug: "pico-rinoceronte",             name: "Pico do Rinoceronte",                 distanceKm: 6.68,  elevationM: 324,  difficulty: "FÁCIL",done: false,  region: "Pico do Rinoceronte, SC",        coords: [-46.1060, -23.6350], gpx: "/gpx/pico-do-rinoceronte.gpx", photos: [] },
  { slug: "vale-do-pati",             name: "Vale do Pati",                 distanceKm: 75.21,  elevationM: 2858,  difficulty: "DIFÍCIL",done: false,  region: "Vale do Pati, BA",        coords: [-46.1060, -23.6350], gpx: "/gpx/vale-do-pati-5-dias.gpx", photos: [] },
  { slug: "trilha-7-praias-ubatuba", name: "Trilha das 7 Praias de Ubatuba", distanceKm: 11.15, elevationM: 675, difficulty: "MODERADO", done: true, region: "Ubatuba, SP", coords: [-45.167211, -23.527011], gpx: "/gpx/trilha-das-7-praias-de-ubatuba.gpx" },
];
