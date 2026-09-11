
export type BoulderGrade = "V0" | "V1" | "V2" | "V3" | "V4" | "V5" | "V6" | "V7" | "V8+"
  | "Branco" | "Amarelo" | "Rosa" | "Azul" | "Verde" | "Laranja" | "Vermelho" | "Preto";

/** Gyms that use a color-based grading system instead of V-grades. */
export const colorGradeGyms = ["FABRICA Escalada Chacara - SP", "FABRICA Escalada Vila - SP", "Treelab - SP"];

/** FÁBRICA color grades ordered from easiest to hardest. */
export const colorGradeOrder: BoulderGrade[] = ["Branco", "Rosa", "Azul", "Verde", "Vermelho", "Preto"];

/** Treelab color grades ordered from easiest to hardest. */
export const treelabColorGradeOrder: BoulderGrade[] = ["Branco", "Amarelo", "Verde", "Azul", "Laranja", "Vermelho", "Preto"];

export interface BoulderSession {
  date: string; // ISO date
  gym: string;
  topSends: BoulderGrade[];
  notes?: string;
  videos?: { url: string; title?: string }[];
}

export interface BoulderProject {
  name: string;
  grade: BoulderGrade;
  gym: string;
  status: "projecting" | "sent" | "abandoned"| "archived";
  attempts: number;
  sentDate?: string;
  /** Photo URLs or local paths under /public, e.g. "/images/boulder/route/1.jpg" */
  photos?: string[];
  notes?: string;
}

export const boulderData = {
  gyms: ["República dos Macacos - SP", "FABRICA Escalada Chacara - SP", "FABRICA Escalada Vila - SP", "Treelab - SP"],
  projects: [
    {
      name: "Slab vermelho",
      grade: "Azul",
      gym: "FABRICA Escalada Vila - SP",
      status: "projecting",
      attempts: 7,
      photos: ["/images/bouldering/azul-pinch-claro.jpg"],
      notes: "Faltando técnica pra puxar na direção certa, falta força pra segurar a penúltima agarra",
    },
    {
      name: "Pinch Claro",
      grade: "Azul",
      gym: "FABRICA Escalada Vila - SP",
      status: "projecting",
      attempts: 2,
      photos: ["/images/bouldering/azul-pinch-claro.jpg"],
      notes: "Problemas para começar a rota",
    },
    {
      name: "Pinch Dinamico",
      grade: "Azul",
      gym: "FABRICA Escalada Vila - SP",
      status: "projecting",
      attempts: 4,
      photos: ["/images/bouldering/azul-dinamico-roxo.jpg"],
      notes: "",
    },
    {
      name: "Dyno Lilas",
      grade: "V3",
      gym: "República dos Macacos - SP",
      status: "archived",
      attempts: 2,
      photos: ["/images/bouldering/dyno-lilas.jpg"],
      notes: "",
    },
    {
      name: "Dyno Laranja",
      grade: "V2",
      gym: "República dos Macacos - SP",
      status: "sent",
      attempts: 15,
      photos: ["/images/bouldering/dyno-laranja.jpg"],
      notes: "",
    },
    {
      name: "Pendurado vermelho",
      grade: "Azul",
      gym: "FABRICA Escalada Chacara - SP",
      status: "archived",
      attempts: 3,
      photos: ["/images/bouldering/vermelho-pendurado.jpg"],
      notes: "",
    },
    {
      name: "Sloper Preta",
      grade: "Azul",
      gym: "FABRICA Escalada Chacara - SP",
      status: "archived",
      attempts: 3,
      photos: ["/images/bouldering/bolas-preta-vermelha.jpg"],
      notes: "",
    },
    {
      name: "Pendurado Branco",
      grade: "Azul",
      gym: "FABRICA Escalada Chacara - SP",
      status: "archived",
      attempts: 3,
      photos: ["/images/bouldering/branco-movimento.jpg"],
      notes: "Faltou força pro último movimento",
    },
    {
      name: "Pinch Amarela",
      grade: "V3",
      gym: "República dos Macacos - SP",
      status: "archived",
      attempts: 6,
      photos: ["/images/bouldering/v3-pinch-amarela.jpg"],
      notes: "Falta movimento para apoiar os pés.",
    },
    {
      name: "Abaolado roxo",
      grade: "V2",
      gym: "República dos Macacos - SP",
      status: "sent",
      attempts: 12,
      photos: ["/images/bouldering/v2-roxa-abaolado.jpg"],
      notes: "",
    },
    {
      name: "Pinch amarelo com negativo no meio",
      grade: "V2",
      gym: "República dos Macacos - SP",
      status: "archived",
      attempts: 13,
      photos: ["/images/bouldering/v2-amarela-pinch.jpg"],
      notes: "A virada pra mudar de parede precisa de mais força nos dedos.",
    },
    {
      name: "Dyno verde com negativo",
      grade: "V2",
      gym: "República dos Macacos - SP",
      status: "archived",
      attempts: 7,
      photos: ["/images/bouldering/v2-vira-lado.jpg"],
      notes: "Faltou força e confiança para o movimento. Preciso praticar o timing do dyno em blocos mais fáceis e trabalhar a força explosiva.",
    },
    {
      name: "Pinch laranja",
      grade: "V2",
      gym: "República dos Macacos - SP",
      status: "sent",
      attempts: 5,
      photos: ["/images/bouldering/v1-branca-negativo.jpg"],
      notes: "",
    },
    {
      name: "Jug com negativo branco",
      grade: "V1",
      gym: "República dos Macacos - SP",
      status: "sent",
      attempts: 10,
      photos: ["/images/bouldering/v1-branca-negativo.jpg"],
      notes: "Falta colocar os pés e grip pra segurar o jug com força pra ir pras últimas agarras.",
    },
    {
      name: "Crimp preta",
      grade: "V1",
      gym: "República dos Macacos - SP",
      status: "archived",
      attempts: 8,
      photos: ["/images/bouldering/v1-preta-forca.jpg"],
      notes: "Faltou força na penúltima agarra. Grip pra subir ainda é um desafio, mas o movimento em si é tranquilo. Preciso focar em fortalecer os dedos e melhorar a técnica de pés para compensar a falta de força.",
    },
  ] as BoulderProject[],
  recentSessions: [
    { date: "2026-09-10", gym: "República dos Macacos - SP", topSends: ["V3", "V3", "V3", "V2", "V2", "V2",],
 notes: "V3 roxo feito, V3 transparente com vermelho feito, V3 preto com agarra nuvem feito. V3 preto com balanço com avanços" },
    { date: "2026-09-03", gym: "FABRICA Escalada Vila - SP", topSends: ["Azul", "Azul", "Azul", "Azul", "Azul", "Azul", "Rosa", "Rosa", "Rosa"],
 notes: "Avanços na amarela de pulo (precisa melhorar os pockets), Vermelha reglet feita, Amarela com pinch feita, ainda sem avanços na roxa dinâmica, Azul turquesa com começo de pinch no final, faltando trabalhar melhor avanço de quadril" },
    { date: "2026-08-30", gym: "Treelab - SP", topSends: ["Azul", "Azul", "Azul", "Azul", "Verde", "Verde", "Verde", "Verde"],
 notes: "Primeira vez no ginásio. Rotas com bastante uso de módulo e flexibilidade", videos: [
       {
         url: "https://youtube.com/shorts/7XJhd8XLHCI?is=cVhehLZ2fSWyc9uP",
         title: "Azul Equilibrio",
       },
     ], },
    { date: "2026-08-27", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V2", "V1"],
 notes: "Laranja com agarra curta mandada com bom controle de pé. Avanços na V3 roxa com equilibrio mas queda por deslize na sapatilha. Sessão com low volume focando em tentar resolver V3" },
    { date: "2026-08-22", gym: "República dos Macacos - SP", topSends: ["V3", "V2", "V2", "V2", "V2", "V1",],
 notes: "V3 com movimento de ombro, avanços na V2 laranja com agarra curta quase no final, V1 gruta feita", videos: [
       {
         url: "https://youtube.com/shorts/UwUryyUsmHg?is=UmzoLPbgHkCy_6SX",
         title: "V3 movimento de ombro",
       },
     ],},
    { date: "2026-08-20", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V2", "V2", "V1", "V1",],
 notes: "Rotas em paredes novas, tentativa de V3 com movimento de ombro, avanços na V2 laranja com agarra curta, V2 Azul com reglet feita" },
    { date: "2026-08-15", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V1", "V1", "V1", "V1", "V1", "V1"],
 notes: "Sessão leve pra recuperar, focando em movimentos suaves e alongamento." },
    { date: "2026-08-13", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V2", "V2", "V2", "V2", "V1", "V1"],
 notes: "Tentativa de rota mais longa V2, com bastante mobilidade e nova rota com girada de ombro V2 feita" },
    { date: "2026-08-07", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V2", "V2", "V2", "V2"],
 notes: "Sessão focada em fazer rotas não feitas pra ganhar confianca em movimentos novos, avanço com técnica de equilibrio em um pé, rota com final do burden e rota com começo em dinamico (laranja)" ,videos: [
       {
         url: "https://youtube.com/shorts/ZGccc_kfDjI?feature=share",
         title: "V2 começo dinamico",
       },
     ],},
    { date: "2026-08-01", gym: "República dos Macacos - SP", topSends: ["V3", "V2", "V2", "V2", "V2", "V2", "V2"],
    notes: "Sessão um pouco lenta, recuperando e focando em treinos dinâmicos" },
    { date: "2026-07-25", gym: "República dos Macacos - SP", topSends: ["V3", "V2", "V2", "V2", "V2", "V2", "V2", "V1", "V0"],
 notes: "Primeira V3", videos: [
       {
         url: "https://youtube.com/shorts/XEP-b0Dz454?feature=share",
         title: "Primeira V3",
       },
     ],},
    { date: "2026-07-23", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V2", "V2", "V1", "V1", "V1", "V1", "V1", "V1", "V0"],
 notes: "Sessão focada em firmar movimento com os pés em rotas V2, mais confiança", videos: [
       {
         url: "https://youtube.com/shorts/FVI3AbyQ_3Q?feature=share",
         title: "V2 amarela abaulada",
       },
     ], },
    { date: "2026-07-18", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V2", "V2", "V1", "V1", "V1", "V0"],
 notes: "Sessão focada em ganhar mais confiança tentando movimentos novos, tentando rotas V3" },
    { date: "2026-07-16", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V1", "V1", "V1", "V1", "V1", "V1", "V1", "V1", "V1", "V1", "V0"],
 notes: "Sessão focada em resistência" },
    { date: "2026-07-11", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V2", "V1", "V1", "V1", "V1", "V1", "V1", "V0"],
 notes: "Sessão focada em flag e equilíbrio, V2 puxada feita, tentando slabs com mais consistência" },
    { date: "2026-07-09", gym: "FABRICA Escalada Vila - SP", topSends: ["Azul", "Azul", "Azul", "Rosa", "Rosa", "Rosa", "Rosa"],
 notes: "Foco em sessão com slab, negativo e movimentos dinâmicos" },
    { date: "2026-07-04", gym: "FABRICA Escalada Vila - SP", topSends: ["Azul", "Azul", "Azul", "Azul", "Rosa", "Rosa", "Rosa", "Rosa", "Rosa", "Rosa", "Rosa", "Rosa"],
 notes: "Rotas mais voltadas para equilíbrio, pinch azul tier 3" },
    { date: "2026-07-01", gym: "FABRICA Escalada Chacara - SP", topSends: ["Azul", "Azul", "Azul", "Azul", "Azul", "Azul", "Azul", "Rosa", "Rosa"],
 notes: "Primeiras rotas mais voltadas para equilíbrio, pinch com troca de pé flashada" },
    { date: "2026-06-27", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V2", "V2", "V2", "V2", "V1", "V1", "V1", "V0"],
 notes: "Sessão focada em fazer novas rotas, V2, em negativo agudo" },
    { date: "2026-06-21", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V1", "V1", "V1","V1"], notes: "Primeira sessão com dyno e pinches, novos V2" },
    { date: "2026-06-19", gym: "FABRICA Escalada Chacara - SP", topSends: ["Azul","Azul","Azul","Azul","Rosa","Rosa","Rosa","Rosa","Branco","Branco"], notes: "Primeira sessão na FABRICA Escalada Chacara - SP" },
    { date: "2026-06-15", gym: "República dos Macacos - SP", topSends: ["V2", "V1", "V1", "V1", "V1", "V0"], notes: "Sessão focada em tentar novas rotas e fazer a primeira V3" },
    { date: "2026-05-31", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V2", "V2", "V2", "V1", "V1", "V1", "V1", "V1", "V1", "V0", "V0"], notes: "Sessão focada em refazer movimentos e melhorar técnica" },
    { date: "2026-05-26", gym: "República dos Macacos - SP", topSends: ["V2", "V2", "V1", "V0", "V0", "V0", "V0"], notes: "V2 abaolado e V2 laranja feitos" },
    { date: "2026-05-20", gym: "República dos Macacos - SP", topSends: ["V2", "V1", "V1", "V1", "V1"], notes: "V2 pinch e V2 abaolado faltando a última agarra, V2 laranja faltando controle das pernas, sessão focada em V2" },
    { date: "2026-05-16", gym: "República dos Macacos - SP", topSends: ["V2", "V1", "V1", "V1"], notes: "Sessão mais longa até agora" },
    { date: "2026-05-06", gym: "República dos Macacos - SP", topSends: ["V2", "V1", "V1", "V1"], notes: "Primeiro V2 e V1 com heel hook" },
    { date: "2026-04-15", gym: "República dos Macacos", topSends: ["V1", "V1", "V1", "V0", "V0"]},
    { date: "2026-04-11", gym: "República dos Macacos - SP", topSends: ["VO", "V0", "V0", "V0","V0"] },
  ] as BoulderSession[],
};
