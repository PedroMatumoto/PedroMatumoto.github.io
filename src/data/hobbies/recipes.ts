
export interface RecipeReferenceLink {
  label: string;
  url: string;
  description?: string;
}

export const receitasReferenceLinks: RecipeReferenceLink[] = [
  {
    label: "Drew Eats",
    url: "https://drew-eats.com/",
    description: "Receitas",
  },
  {
    label: "Issa Grill",
    url: "https://issagrill.jupiter.recipes/",
    description: "Receitas",
  }
];

export interface Recipe {
  slug: string;
  name: string;
  timeMin: number;
  tags: string[];
  image?: string; // external URL
  ingredients: string[];
  steps: string[];
  notes?: string;
}

export const receitasData: Recipe[] = [
  {
    slug: "kare",
    name: "Kare",
    timeMin: 90,
    tags: ["japonês", "prato principal", "curry"],
    image: "https://i.imgur.com/JseUfub.jpg",
    ingredients: [
      "2 cebolas médias",
      "3 batatas médias",
      "1 cenoura",
      "1 caixa de karê",
      "100g de shimeji",
      "100g de shiitake",
      "500g de carne",
      "2 colheres de sopa de cachaça",
      "1,0 L de água",
    ],
    steps: [
      "Corte a cebola em fileiras",
      "Corte a cenoura e a batata em pedaços médios",
      "Desfaça as cabeças de cogumelo e se necessário corte o shiitake",
      "Caramelize a cebola",
      "Logo após caramelizar, coloque os cogumelos até dourar",
      "Reserve e coloque a carne com sal, pimenta do reino e a cachaça e dourar",
      "Assim que dourar, adicionar as batatas, cenoura e a mistura de cebola e cogumelo",
      "Completar com água",
      "Deixar cozinhar as batatas até ficarem cozidas (tem que dar pra cortar com o garfo)",
      "Coloque o karê e misture até dissolver",
    ],
  },
  {
    slug: "pao-de-queijo-frigideira",
    name: "Pão de queijo de frigideira",
    timeMin: 15,
    tags: ["brasileiro", "lanche", "rápido"],
    image: "https://i.imgur.com/nDgTxZI.jpg",
    ingredients: [
      "1 ovo",
      "1 colher de sopa de ricota/requeijão",
      "2 colheres cheias de tapioca",
      "Meia colher de sopa de fermento químico",
      "Queijo mussarela",
    ],
    steps: [
      "Unte uma panela com manteiga",
      "Em um bowl, bata o ovo, a tapioca, a ricota e o fermento",
      "Coloque metade da massa na frigideira",
      "Coloque o queijo",
      "Despede o resto da massa",
      "Deixe tostar dos dois lados",
    ],
  },
  {
    slug: "macarra-cogu",
    name: "Macarrão ao funghi",
    timeMin: 20,
    tags: ["italiano", "massa", "vegetariano"],
    image: "https://i.imgur.com/nXAOBvY.jpg",
    ingredients: [
      "100g de shimeji",
      "100g de shiitake",
      "1 cubo de manteiga",
      "200g de macarrão",
      "Creme de leite",
      "Cebolinha",
    ],
    steps: [
      "Em uma frigideira, derreta a manteiga",
      "Coloque os cogumelos e doure eles",
      "Depois de dourar, coloque creme de leite à gosto",
      "Coloque um pouco da água de cozimento do macarrão",
      "Junte com o macarrão",
    ],
  },
  {
    slug: "sunomono",
    name: "Sunomono",
    timeMin: 40,
    tags: ["japonês", "entrada", "vegano"],
    image: "https://i.imgur.com/HfbqTfl.jpg",
    ingredients: [
      "1 pepino inteiro",
      "3 colheres de sopa de vinagre de arroz",
      "2 colheres de açúcar",
      "Sal",
      "Gergelim a gosto",
    ],
    steps: [
      "Fatie o peino em rodelas bem finas",
      "Colocar sal e misturar no pepino",
      "Deixar desidratando em uma peneira para soltar a água",
      "Em uma panela, esquentar a mistura do vinagre com açúcar, sem deixar ferver. Assim que tiver dissolvido tudo, desligue e deixe esfriar",
      "Lavar para retirar excesso de sal",
      "Exprema para tirar o excesso de água e depois seque bem com papel toalha",
      "Adicione junto com a mistura de vinagre adoçicado",
      "Adicione gergelim à gosto",
    ],
  },
  {
    slug: "banoffe-de-frigideira",
    name: "Banoffe de frigideira",
    timeMin: 40,
    tags: ["doce", "entrada", "vegano"],
    image: "https://i.imgur.com/2cQL99L.jpeg",
    ingredients: [
      "1 banana",
      "1 e meia colher de sopa de doce de leite",
      "2 colheres de sopa de tapioca",
      "1 ovo",
      "2 colheres de iogurte grego",
      "2 colheres de sopa de leite",
    ],
    steps: [
      "Misture o ovo, a tapioca e o leite",
      "Coloque a mistura na frigideira untada e deixe dourar",
      "Deixe esfriar e coloque o doce de leite, a banana e o iogurte grego",
      "Finalize com canela em pó",
    ],
  },
  {
    slug: "macarrao-queijo",
    name: "Macarrão ao queijo",
    timeMin: 40,
    tags: ["italiano", "massa"],
    image: "",
    ingredients: [
      "1 fio de azeite",
      "2 alhos",
      "230 g de penne",
      "500 ml de caldo de frango",
      "300 g de creme de leite",
      "1 colher de sopa de cream cheese",
      "2 punhados de queijo ralado",
      "1 colher de sopa de salsinha",
      "3 colheres de sopa de bacon dourado",
      "1 colher de sopa de manteiga sem sal",
      "Sal e pimenta a gosto",
    ],
    steps: [
      "Coloque o azeite e o alho em uma panela e refogue",
      "Adicione o macarrao e o caldo, creme de leite, cream cheese, queijo ralado, salsinha, bacon e manteiga",
    ],
  },
  {
    slug: "oyakodon-panela-de-arroz",
    name: "Oyakodon (Frango e Ovo) na Panela de Arroz",
    timeMin: 40,
    tags: ["asiático", "jantar", "prático"],
    image: "",
    ingredients: [
        "1 xícara de arroz + a quantidade de água que você usa normalmente",
        "450g de sobrecoxa de frango, cortada em cubos",
        "1/4 de cebola amarela, fatiada finamente",
        "1 colher de sopa de shoyu (molho de soja)",
        "1 colher de chá de hondashi",
        "1 colher de chá de mirin",
        "Uma pitada de açúcar",
        "2 a 3 ovos",
        "Cebolinha e sementes de gergelim para decorar",
    ],
    steps: [
        "Lave o arroz e adicione à panela elétrica de arroz com a água",
        "Em uma tigela, misture o shoyu, o hondashi, o mirin e o açúcar",
        "Adicione o frango e a cebola à tigela e misture para cobrir com o molho",
        "Coloque a mistura de frango e cebola diretamente sobre o arroz na panela elétrica, despejando todo o molho restante. Reserve a tigela",
        "Cozinhe o arroz normalmente. Enquanto isso, na tigela reservada, bata os ovos levemente com um garfo ou hashi por apenas 20 segundos",
        "Logo após o arroz ficar pronto, abra a panela, despeje os ovos sobre o frango e o arroz e feche rapidamente. Ligue a panela novamente e cozinhe por 2 minutos",
        "Abra a panela, sirva e decore com cebolinha e gergelim torrado",
    ],
    },
    {
        slug: "macarrao-creme-batata",
        name: "Macarrão ao Creme de batata",
        timeMin: 40,
        tags: ["asiático", "jantar", "prático"],
        image: "",
        ingredients: [
            "300g de peito de frango temperado (sal, pimenta, páprica e lemon pepper)",
            "150g de bacon e 200g de mussarela (mas pode colocar a gosto)",
            "300g de macarrão cru",
            "2 batatas",
            "1 creme de leite",
            "1 copo de requeijão cremoso",
            "Leite apenas para ajudar a bater o molho",
            "Fio de óleo",
            "1 cebola",
            "Sal",
            "Temperos a gosto",
        ],
        steps: [
            "Cozinhar as batatas",
            "Refogar as cebolas e adicionar o frango, ao mesmo tempo que frita o bacon e ferve o macarrão",
            "Bater as batatas com o creme de leite, requeijão e um pouco de leite para ajudar a bater",
            "Coloque o creme de batata no frango, adicione o macarrão e misture tudo, e coloque queijo por cima",
        ],
    },
    {
        slug: "gelatina-cafe",
        name: "Gelatina de café",
        timeMin: 45,
        tags: ["doce", "café", "conforto"],
        image: "",
        ingredients: [
            "2 copos de café",
            "1 pacote de gelatina sem sabor",
            "Meia caixa de creme de leite",
            "1 colher de doce de leite",
            "2 colheres de açúcar",
        ],
        steps: [
            "Hidrate a gelatina em meio copo de água, misture e deixe de lado por 5 minutos",
            "Misture o café com o açúcar até dissolver e misture com a gelatina hidratada",
            "Reserve, coloque na geladeira e espere por no mínimo 4 horas",
            "Misture o creme de leite e o doce de leite para a cobertura",
        ]
    },
    {
        slug: "macarrao-alho-assado-cebola-caramelizada",
        name: "Macarrão com Alho Assado e Cebola Caramelizada",
        timeMin: 65,
        tags: ["massa", "conforto", "jantar"],
        image: "",
        ingredients: [
            "300g de macarrão espaguete ou linguine",
            "1 cabeça de alho",
            "3 cebolas",
            "200g de creme de leite fresco",
            "Azeite",
            "50g de manteiga",
            "Queijo Grana Padano ou Parmesão ralado a gosto",
            "Cebolinha ou tomilho fresco para finalizar (opcional)",
            "Sal e pimenta-do-reino a gosto"
        ],
        steps: [
            "Corte a parte de cima da cabeça de alho, tempere com sal, pimenta-do-reino e um fio de azeite. Embrulhe no papel alumínio e leve ao forno ou airfryer a 200°C por 50 a 60 minutos",
            "Corte as cebolas e coloque para dourar em uma panela com azeite e manteiga até caramelizar",
            "Coloque o macarrão para cozinhar em outra panela com água fervente e sal por 8 a 9 minutos (ou até ficar al dente)",
            "Esprema o alho assado na panela com as cebolas caramelizadas, ligue o fogo e adicione o creme de leite fresco",
            "Misture bem e acrescente 2 conchas da água do cozimento do macarrão",
            "Adicione a massa à panela do molho e misture tudo. Finalize com o queijo ralado e tomilho ou cebolinha picada"
        ]
    },
    {
        slug: "panqueca-de-batata-com-queijo",
        name: "Panqueca de Batata Recheada com Queijo",
        timeMin: 40,
        tags: ["lanche", "batata", "conforto"],
        image: "",
        ingredients: [
            "600g de batata",
            "70g de amido de milho",
            "1 colher de sopa de açúcar",
            "1 colher de sopa de sal (opcional)",
            "200g de queijo mussarela ralado",
            "Manteiga para fritar"
        ],
        steps: [
            "Lave, descasque e pique as batatas. Leve para cozinhar em água com o sal",
            "Assim que estiverem bem cozidas, retire da água e amasse-as ainda quentes",
            "Com o purê lisinho, adicione o amido de milho e o açúcar. Mexa muito bem até ficar uma massa completamente homogênea",
            "Pegue uma mão cheia do purê, abra na mão e coloque o queijo ralado no centro. Feche a massa e achate levemente para parecer uma panqueca",
            "Frite em uma frigideira com manteiga em fogo baixo até dourar dos dois lados, dando tempo para o queijo derreter por dentro"
        ]
    },
    {
        slug: "hayashi-rice",
        name: "Hayashi Rice (Picadinho Japonês com Cogumelos)",
        timeMin: 40,
        tags: ["japonês", "carne", "conforto"],
        image: "",
        ingredients: [
            "1 colher de sopa de óleo neutro",
            "1 cebola média, fatiada",
            "450g de contrafilé (rib eye), fatiado fino",
            "2 cogumelos marrons (ex: portobello), fatiados",
            "Pitada de sal",
            "Pitada de pimenta-do-reino",
            "500ml de água",
            "4 cubos de preparado para Hayashi Rice (marca S&B ou similar)",
            "4 xícaras de arroz japonês (para sushi) cozido, para servir",
            "Brócolis cozido no vapor, para servir",
            "2 colheres de chá de creme de leite fresco"
        ],
        steps: [
            "Aqueça o óleo neutro em uma panela média em fogo médio",
            "Adicione a cebola e refogue até ficar perfumada, cerca de 1 minuto",
            "Adicione a carne fatiada, aumente o fogo para médio-alto e cozinhe até dourar dos dois lados, cerca de 4 minutos",
            "Adicione os cogumelos, sal e pimenta. Reduza o fogo para médio",
            "Assim que os cogumelos estiverem levemente macios (cerca de 3 minutos), adicione a água e tampe a panela",
            "Reduza o fogo para médio-baixo para manter uma fervura branda. Cozinhe por cerca de 20 minutos ou até a carne ficar macia, retirando a espuma da superfície ocasionalmente",
            "Adicione os cubos de Hayashi Rice e mexa até dissolver completamente",
            "Continue cozinhando sem a tampa para reduzir o molho até formar um caldo grosso, cerca de 5 minutos",
            "Sirva imediatamente acompanhado do arroz cozido, brócolis e finalize com um fio de creme de leite fresco por cima"
        ]
    },
    {
        slug: "tortilla-de-maca-com-canela",
        name: "Tortilla Doce de Maçã com Canela na Airfryer",
        timeMin: 30,
        tags: ["sobremesa", "doce", "airfryer"],
        image: "",
        ingredients: [
            "2 a 3 maçãs picadas",
            "1/4 de xícara de açúcar",
            "30 ml de suco de limão",
            "2 colheres de sopa de amido de milho",
            "1/2 colher de chá de canela em pó (para o recheio)",
            "Tortillas (tamanho médio ou grande)",
            "Água (um pouco para o recheio e para umedecer as bordas)",
            "Manteiga derretida para pincelar",
            "Açúcar e canela a gosto para polvilhar"
        ],
        steps: [
            "Em uma panela, coloque as maçãs picadas, o açúcar e o suco de limão. Leve ao fogo médio e cozinhe até começarem a amolecer",
            "Adicione um pouquinho de água e continue cozinhando por alguns minutos",
            "Dissolva o amido de milho em um pouco de água, acrescente à panela e mexa sem parar até engrossar e formar um creme",
            "Finalize o recheio com a meia colher de chá de canela, misture bem e deixe esfriar",
            "Para a montagem, coloque uma porção do recheio já frio no centro de cada tortilla",
            "Dobre como um burrito: feche as laterais para dentro e enrole apertando bem. Umedeça a borda final com um pouco de água para selar",
            "Pincele os burritos com a manteiga derretida e polvilhe a mistura de açúcar com canela por toda a parte externa",
            "Leve à airfryer a 180°C por cerca de 7 minutos, ou até ficarem dourados e crocantes"
        ]
    }
];
