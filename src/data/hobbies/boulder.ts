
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
  attempts?: number;
  sentDate?: string;
  /** Photo URLs or local paths under /public, e.g. "/images/boulder/route/1.jpg" */
  photos?: string[];
  notes?: string;
}

export interface BoulderSend {
  id: string;
  name: string;
  grade: BoulderGrade;
  gym: string;
  sector?: string;
  /** ISO date (YYYY-MM-DD) or month precision (YYYY-MM); omitted when unknown. */
  sentDate?: string;
  imageUrl?: string;
  linkOriginal?: string;
}

export const boulderData = {
  gyms: ["República dos Macacos - SP", "FABRICA Escalada Chacara - SP", "FABRICA Escalada Vila - SP", "Treelab - SP"],
  sentRoutes: [
    { id: "25535a08-6dac-46d4-a48a-346feb8a0134", name: "Laranja (Direita)", grade: "V2", gym: "República dos Macacos - SP", sector: "Positivo", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/25535a08-6dac-46d4-a48a-346feb8a0134.jpg" },
    { id: "5bbc38b7-3d6e-4a00-845a-9f608d0fb51c", name: "Verde (Meio)", grade: "V2", gym: "República dos Macacos - SP", sector: "Positivo", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/5bbc38b7-3d6e-4a00-845a-9f608d0fb51c.jpg" },
    { id: "e3a825fa-ca20-4b5b-9254-2c925c5c1bd8", name: "Vermelho (Esquerda)", grade: "V0", gym: "República dos Macacos - SP", sector: "Positivo", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/e3a825fa-ca20-4b5b-9254-2c925c5c1bd8.jpg" },
    { id: "b20ef989-59ec-45f0-9ed9-5bfb31ae72b4", name: "Lilás (Esquerda)", grade: "V1", gym: "República dos Macacos - SP", sector: "Positivo", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/b20ef989-59ec-45f0-9ed9-5bfb31ae72b4.jpg" },
    { id: "07b2bde4-d356-434d-9fc9-c55a76e1f2b6", name: "Branco (Esquerda)", grade: "V3", gym: "República dos Macacos - SP", sector: "Positivo", sentDate: "2026-11-29", imageUrl: "/images/bouldering/projects/8a7a3d90-146c-429b-b898-2f1e0b184413.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/07b2bde4-d356-434d-9fc9-c55a76e1f2b6" },
    { id: "1e69d782-43f5-4f27-849a-28ef11056851", name: "Vermelho (Dir)", grade: "V3", gym: "República dos Macacos - SP", sector: "Vertical", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/1e69d782-43f5-4f27-849a-28ef11056851.jpg" },
    { id: "4888dc29-ef55-46ec-8ea4-e9cfae0acb87", name: "Verde (Meio)", grade: "V2", gym: "República dos Macacos - SP", sector: "Vertical", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/4888dc29-ef55-46ec-8ea4-e9cfae0acb87.jpg" },
    { id: "2b8df473-830d-4a34-899d-0f126d7b1e4c", name: "Laranja (Dir)", grade: "V2", gym: "República dos Macacos - SP", sector: "Vertical", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/2b8df473-830d-4a34-899d-0f126d7b1e4c.jpg" },
    { id: "82cfa7a7-3d73-4cc6-9061-ca0e632ca308", name: "Verde (Esq)", grade: "V1", gym: "República dos Macacos - SP", sector: "Vertical", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/82cfa7a7-3d73-4cc6-9061-ca0e632ca308.jpg" },
    { id: "58fc66f9-95f1-4fd8-be92-d8dfc2354212", name: "Roxo (Esquerda)", grade: "V2", gym: "República dos Macacos - SP", sector: "Vertical", sentDate: "2026-11-29", imageUrl: "/images/bouldering/sends/58fc66f9-95f1-4fd8-be92-d8dfc2354212.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/58fc66f9-95f1-4fd8-be92-d8dfc2354212" },
    { id: "65e61d0a-696a-488d-bc95-55c916331eee", name: "Verde (Esquerda)", grade: "V3", gym: "República dos Macacos - SP", sector: "Vertical", sentDate: "2026-11-29", imageUrl: "/images/bouldering/sends/65e61d0a-696a-488d-bc95-55c916331eee.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/65e61d0a-696a-488d-bc95-55c916331eee" },
    { id: "28130480-616c-411b-bf94-163b99ba1186", name: "Verde (Direita)", grade: "V4", gym: "República dos Macacos - SP", sector: "Vertical", sentDate: "2026-11-29", imageUrl: "/images/bouldering/sends/28130480-616c-411b-bf94-163b99ba1186.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/28130480-616c-411b-bf94-163b99ba1186" },
    { id: "11c44e5e-2d71-4005-82ff-80d2fd3b3364", name: "Amarelo (Meio)", grade: "V2", gym: "República dos Macacos - SP", sector: "Falso Vertical", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/11c44e5e-2d71-4005-82ff-80d2fd3b3364.jpg" },
    { id: "ed99a69c-7b6e-497a-83f7-5aba78f4e415", name: "Azul (Dir)", grade: "V0", gym: "República dos Macacos - SP", sector: "Falso Vertical", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/ed99a69c-7b6e-497a-83f7-5aba78f4e415.jpg" },
    { id: "48212167-76a1-4cff-bcbc-b93fc6d75a65", name: "Verde (Direita)", grade: "V4", gym: "República dos Macacos - SP", sector: "Falso Vertical", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/48212167-76a1-4cff-bcbc-b93fc6d75a65.jpg" },
    { id: "c4486759-6231-4537-ada8-365999f0fdf4", name: "Branco (Esq)", grade: "V3", gym: "República dos Macacos - SP", sector: "Gruta", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/c4486759-6231-4537-ada8-365999f0fdf4.jpg" },
    { id: "ef247425-05bb-44ae-9b78-7046d3eedd93", name: "Branco (Meio/Dir)", grade: "V2", gym: "República dos Macacos - SP", sector: "Gruta", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/ef247425-05bb-44ae-9b78-7046d3eedd93.jpg" },
    { id: "1e42e09c-b428-4e2e-b003-433455241f37", name: "Azul (Esq)", grade: "V3", gym: "República dos Macacos - SP", sector: "Gruta", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/1e42e09c-b428-4e2e-b003-433455241f37.jpg" },
    { id: "2cf19c21-5ca3-406e-b521-9ac7905b515c", name: "Azul (Dir)", grade: "V0", gym: "República dos Macacos - SP", sector: "Gruta", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/2cf19c21-5ca3-406e-b521-9ac7905b515c.jpg" },
    { id: "2fa032fe-121b-4372-b300-47588dd0deb7", name: "Laranja (Esquerda)", grade: "V3", gym: "República dos Macacos - SP", sector: "Gruta", sentDate: "2026-12-04", imageUrl: "/images/bouldering/sends/2fa032fe-121b-4372-b300-47588dd0deb7.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/2fa032fe-121b-4372-b300-47588dd0deb7" },
    { id: "a1d7cda6-6f92-4d12-9536-4ba558b112f4", name: "Vermelho", grade: "V3", gym: "República dos Macacos - SP", sector: "Gruta", sentDate: "2026-12-10", imageUrl: "/images/bouldering/sends/a1d7cda6-6f92-4d12-9536-4ba558b112f4.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/a1d7cda6-6f92-4d12-9536-4ba558b112f4" },
    { id: "26624073-a177-4db6-a339-730df4bcebc6", name: "Verde (Meio)", grade: "V1", gym: "República dos Macacos - SP", sector: "Samambaia", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/26624073-a177-4db6-a339-730df4bcebc6.jpg" },
    { id: "ecfef61d-f728-4ee1-9c04-0bbf72b97962", name: "Madeira (Direita)", grade: "V3", gym: "República dos Macacos - SP", sector: "Samambaia", sentDate: "2026-12-04", imageUrl: "/images/bouldering/sends/ecfef61d-f728-4ee1-9c04-0bbf72b97962.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/ecfef61d-f728-4ee1-9c04-0bbf72b97962" },
    { id: "793edd85-abe1-44aa-bf15-9c2cb5475be4", name: "Laranja (Esq)", grade: "V1", gym: "República dos Macacos - SP", sector: "Tension", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/793edd85-abe1-44aa-bf15-9c2cb5475be4.jpg" },
    { id: "3645d50e-16f8-42ef-b978-9db8e6e1198f", name: "Amarelo (Meio)", grade: "V3", gym: "República dos Macacos - SP", sector: "Tension", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/3645d50e-16f8-42ef-b978-9db8e6e1198f.jpg" },
    { id: "1e2e003c-8394-4553-a154-4fa7901a8704", name: "Vermelho (Dir)", grade: "V3", gym: "República dos Macacos - SP", sector: "Tension", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/1e2e003c-8394-4553-a154-4fa7901a8704.jpg" },
    { id: "f71bab68-9e18-47c8-8552-b279a4372001", name: "Amarelo (Esquerda)", grade: "V2", gym: "República dos Macacos - SP", sector: "Tension", sentDate: "2026-12-04", imageUrl: "/images/bouldering/sends/f71bab68-9e18-47c8-8552-b279a4372001.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/f71bab68-9e18-47c8-8552-b279a4372001" },
    { id: "a6771aae-66a8-4427-b612-a72e4c441c59", name: "Verde (Meio)", grade: "V3", gym: "República dos Macacos - SP", sector: "Bola", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/a6771aae-66a8-4427-b612-a72e4c441c59.jpg" },
    { id: "354decec-952a-43b4-a7a3-916667540fc2", name: "Amarelo (Dir)", grade: "V3", gym: "República dos Macacos - SP", sector: "Bola", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/354decec-952a-43b4-a7a3-916667540fc2.jpg" },
    { id: "7b3e2e54-60db-4c5e-9eca-7cb9369970ed", name: "Amarelo (Esq)", grade: "V1", gym: "República dos Macacos - SP", sector: "Bola", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/7b3e2e54-60db-4c5e-9eca-7cb9369970ed.jpg" },
    { id: "c7f04909-d410-4e87-85da-90b06aa55036", name: "Laranja (Direita)", grade: "V2", gym: "República dos Macacos - SP", sector: "Bola", sentDate: "2026-11-29", imageUrl: "/images/bouldering/sends/c7f04909-d410-4e87-85da-90b06aa55036.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/c7f04909-d410-4e87-85da-90b06aa55036" },
    { id: "2d48752e-ea19-49a0-bfb6-d122381269d4", name: "Vermelho (Esquerda)", grade: "V3", gym: "República dos Macacos - SP", sector: "Bola", sentDate: "2026-11-29", imageUrl: "/images/bouldering/sends/2d48752e-ea19-49a0-bfb6-d122381269d4.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/2d48752e-ea19-49a0-bfb6-d122381269d4" },
    { id: "708c4ccc-6b01-4bd5-8b33-da952dba1ae1", name: "Azul (Trás)", grade: "V1", gym: "República dos Macacos - SP", sector: "Proa", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/708c4ccc-6b01-4bd5-8b33-da952dba1ae1.jpg" },
    { id: "b4ffcd84-ec04-4997-8808-5cccddbd4ea8", name: "Amarelo (Esquerda)", grade: "V0", gym: "República dos Macacos - SP", sector: "Proa", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/b4ffcd84-ec04-4997-8808-5cccddbd4ea8.jpg" },
    { id: "bc08d57e-ef22-4b91-8bd4-1b5b1b974ed1", name: "Preto (Frente)", grade: "V3", gym: "República dos Macacos - SP", sector: "Proa", sentDate: "2026-12-10", imageUrl: "/images/bouldering/sends/bc08d57e-ef22-4b91-8bd4-1b5b1b974ed1.jpg", linkOriginal: "https://rdm.finalsend.com.br/temporada/b681d10a-2d76-427a-9843-29686c94d980/boulder/bc08d57e-ef22-4b91-8bd4-1b5b1b974ed1" },
    { id: "700fc4d7-fdd4-4fb2-89fe-e05b52ff4cd7", name: "Branco (Esq)", grade: "V1", gym: "República dos Macacos - SP", sector: "Coluna", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/700fc4d7-fdd4-4fb2-89fe-e05b52ff4cd7.jpg" },
    { id: "a668984c-c20e-4736-8a8d-55e59e4207b2", name: "Lilás (Meio)", grade: "V1", gym: "República dos Macacos - SP", sector: "Coluna", sentDate: "2026-11", imageUrl: "/images/bouldering/sends/a668984c-c20e-4736-8a8d-55e59e4207b2.jpg" },
  ] as BoulderSend[],
  projects: [
    {
      name: "Branco (Direita)",
      grade: "V3",
      gym: "República dos Macacos - SP",
      status: "projecting",
      photos: ["/images/bouldering/projects/13d78066-668b-4179-818d-fb40048c2ee2.jpg"],
    },
    {
      name: "Preto (Esquerda)",
      grade: "V4",
      gym: "República dos Macacos - SP",
      status: "projecting",
      photos: ["/images/bouldering/projects/8a7a3d90-146c-429b-b898-2f1e0b184413.jpg"],
    },
    {
      name: "Preto (Direita)",
      grade: "V2",
      gym: "República dos Macacos - SP",
      status: "projecting",
      photos: ["/images/bouldering/projects/d85d306c-0c59-4ff4-af2f-d8ca4f78a67a.jpg"],
    },
    {
      name: "Slab vermelho",
      grade: "Azul",
      gym: "FABRICA Escalada Vila - SP",
      status: "archived",
      attempts: 7,
      photos: ["/images/bouldering/azul-pinch-claro.jpg"],
      notes: "Faltando técnica pra puxar na direção certa, falta força pra segurar a penúltima agarra",
    },
    {
      name: "Pinch Claro",
      grade: "Azul",
      gym: "FABRICA Escalada Vila - SP",
      status: "archived",
      attempts: 2,
      photos: ["/images/bouldering/azul-pinch-claro.jpg"],
      notes: "Problemas para começar a rota",
    },
    {
      name: "Pinch Dinamico",
      grade: "Azul",
      gym: "FABRICA Escalada Vila - SP",
      status: "archived",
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
