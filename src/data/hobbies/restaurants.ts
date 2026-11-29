
export type RestaurantStatus = "visited" | "want";

export interface Dish {
  name: string;
  /** Photo URL or local path under /public, e.g. "/images/restaurants/slug/prato.jpg" */
  photo?: string;
  notes?: string;
}

export interface Restaurant {
  slug: string;
  name: string;
  location: string;
  cuisine: string[];
  status: RestaurantStatus;
  /** [longitude, latitude] */
  coords?: [number, number];
  /** 1 = $  2 = $$  3 = $$$  4 = $$$$ */
  priceRange?: 1 | 2 | 3 | 4;
  rating?: number; // 1–5
  visitedDate?: string; // ISO date
  highlight?: string;
  dishes?: Dish[];
  notes?: string;
}

/**
 * Parse a Google Maps share URL and return [longitude, latitude] for use in `coords`.
 *
 * Supported formats:
 *   https://www.google.com/maps/place/Name/@-23.561,-46.655,17z/...
 *   https://www.google.com/maps?q=-23.561,-46.655
 *   https://maps.google.com/maps?ll=-23.561,-46.655
 *
 * Note: shortened links (maps.app.goo.gl) are NOT supported — open the link first
 * and copy the full URL from the browser address bar.
 */
export function coordsFromMaps(url: string): [number, number] {
  // /@lat,lon,zoom
  const atMatch = url.match(/\/@(-?\d+\.?\d*),(-?\d+\.?\d*)/);
  if (atMatch) return [parseFloat(atMatch[2]), parseFloat(atMatch[1])];

  // ?q=lat,lon or &q=lat,lon
  const qMatch = url.match(/[?&]q=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
  if (qMatch) return [parseFloat(qMatch[2]), parseFloat(qMatch[1])];

  // ?ll=lat,lon or &ll=lat,lon
  const llMatch = url.match(/[?&]ll=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
  if (llMatch) return [parseFloat(llMatch[2]), parseFloat(llMatch[1])];

  throw new Error(`coordsFromMaps: não foi possível extrair coordenadas de "${url}"`);
}

export const restaurantesData: Restaurant[] = [
    {
        slug: "7kings",
        name: "7Kings",
        location: "Moema, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "50-25",
        name: "50/25",
        location: "SCS, São Caetano do Sul, SP",
        cuisine: ["Bar"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "1908-coffee-station",
        name: "1908 | Coffee Station",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "aguekazu",
        name: "Aguekazu",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "aguiko",
        name: "Aguiko",
        location: "Higienópolis, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 5,
        highlight: "Oniguirazu de tonkatsu, Lu rou fan, Jajangmyeon"
    },
    {
        slug: "aio",
        name: "Aio",
        location: "Vila Mariana, São Paulo, SP",
        cuisine: ["Taiwanesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "aizome",
        name: "Aizomê",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "antonella-maison",
        name: "Antonella Maison",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Drinks"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "aoyama",
        name: "Aoyama",
        location: "Moema, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 5,
        highlight: ""
    },
    {
        slug: "asawon",
        name: "Asawon",
        location: "Bom Retiro, São Paulo, SP",
        cuisine: ["Coreana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "aska-lamen",
        name: "ASKA Lamen",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "athenas",
        name: "Athenas",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Grega"],
        status: "visited",
        rating: 4,
        highlight: "Moussaká, Filé a Cubana"
    },
    {
        slug: "augustus",
        name: "Augustus",
        location: "Morumbi, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "backstage",
        name: "Backstage",
        location: "Vila Mariana, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "bar-dos-arcos",
        name: "Bar dos Arcos",
        location: "Centro, São Paulo, SP",
        cuisine: ["Bar"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "barbacoa",
        name: "Barbacoa",
        location: "Itaim, São Paulo, SP",
        cuisine: ["Carnes"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "blue-note",
        name: "Blue Note",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Bar"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "bravo-bar",
        name: "Bravo Bar",
        location: "Mooca, São Paulo, SP",
        cuisine: ["Drinks"],
        status: "visited",
        rating: 3,
        highlight: "Shot de tequila com pimenta"
    },
    {
        slug: "bruta-pizza-e-birra",
        name: "Bruta pizza e Birra",
        location: "SCS, São Caetano do Sul, SP",
        cuisine: ["Pizza"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "buzina",
        name: "Buzina",
        location: "Pinheiros, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "cadillac-burguer",
        name: "Cadillac Burguer",
        location: "Mooca, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "visited",
        rating: 3,
        highlight: ""
    },
    {
        slug: "cantina-del-piero",
        name: "Cantina Del Piero",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "canton",
        name: "Canton",
        location: "Moema, São Paulo, SP",
        cuisine: ["Chifa"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "cauli",
        name: "Caulí",
        location: "Pinheiros, São Paulo, SP",
        cuisine: ["Drinks"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "cepam",
        name: "Cepam",
        location: "Vila Prudente, São Paulo, SP",
        cuisine: ["Alelo", "Brasileira"],
        status: "visited",
        rating: 3,
        highlight: ""
    },
    {
        slug: "charles-pizzaria",
        name: "Charles Pizzaria",
        location: "Vila Mariana, São Paulo, SP",
        cuisine: ["Pizza"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "chico-restaurante",
        name: "Chico Restaurante",
        location: "Tatuapé, São Paulo, SP",
        cuisine: ["Brasileira"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "cho-sun-gal-bi",
        name: "Cho Sun Gal Bi",
        location: "Bom Retiro, São Paulo, SP",
        cuisine: ["Coreana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "choyee",
        name: "Choyee",
        location: "Bom Retiro, São Paulo, SP",
        cuisine: ["Coreana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "coco-bambu",
        name: "Coco bambu",
        location: "Anália Franco, São Paulo, SP",
        cuisine: ["Alelo", "Havaiana"],
        status: "visited",
        rating: 5,
        highlight: ""
    },
    {
        slug: "coffee-lab",
        name: "Coffee Lab",
        location: "Vila Madalena, São Paulo, SP",
        cuisine: ["Café"],
        status: "visited",
        rating: 5,
        highlight: "Café microlote muito bom, Combo de capuccino bom e pão de queijo bem suave, ideal para café da manhã. Cheio, talvez precise esperar para sentar. Atendentes bem atenciosos"
    },
    {
        slug: "coffee-selfie",
        name: "Coffee Selfie",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Café"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "corujinha-restaurante",
        name: "Corujinha restaurante",
        location: "Mairiporã, SP",
        cuisine: ["Carnes", "Peixes"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "cozinha-de-afeto",
        name: "Cozinha de afeto",
        location: "Oscar Freire, São Paulo, SP",
        cuisine: ["Brasileira"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "dabok",
        name: "DABOK",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Coreana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "esfiha-juventus",
        name: "Esfiha Juventus",
        location: "Mooca, São Paulo, SP",
        cuisine: ["Alelo", "Árabe"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "fame",
        name: "Fame",
        location: "Jardins, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "famiglia-mancini",
        name: "Famiglia Mancini",
        location: "Centro, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "fat-buddha",
        name: "Fat Buddha",
        location: "Sumaré, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "filipinas-restaurante-oriental",
        name: "FILIPINAS RESTAURANTE ORIENTAL",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Alelo", "Filipina"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "fillmore",
        name: "Fillmore",
        location: "Ipiranga, São Paulo, SP",
        cuisine: ["Alelo", "Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "formo",
        name: "Formo",
        location: "Consolação, São Paulo, SP",
        cuisine: ["Italiana", "Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "formosa-hifi",
        name: "Formosa Hifi",
        location: "Anhangabau, São Paulo, SP",
        cuisine: ["Bar"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "forno",
        name: "Fôrno",
        location: "Higienópolis, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "gael",
        name: "Gael",
        location: "Pinheiros, São Paulo, SP",
        cuisine: ["Mediterranea"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "gatcha",
        name: "Gatcha",
        location: "Centro, São Paulo, SP",
        cuisine: ["Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "gato-pingado",
        name: "Gato Pingado",
        location: "Oscar Freire, São Paulo, SP",
        cuisine: ["Café", "CatCafé"],
        status: "visited",
        rating: 5,
        highlight: ""
    },
    {
        slug: "gorilla-burguer",
        name: "Gorilla Burguer",
        location: "Mooca, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "goya",
        name: "Goya",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "grindhouse-braserito",
        name: "Grindhouse Braserito",
        location: "Pinheiros, São Paulo, SP",
        cuisine: ["Carnes", "Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "gua-co",
        name: "Gua.CO",
        location: "Itaim, Paulista, Pinheiros, São Paulo, SP",
        cuisine: ["Alelo", "Mexicana"],
        status: "visited",
        rating: 5,
        highlight: ""
    },
    {
        slug: "gyomo",
        name: "Gyomo",
        location: "Santo André, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "hakkopan",
        name: "Hakkopan",
        location: "Paraíso, São Paulo, SP",
        cuisine: ["Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "hayashi-bakery",
        name: "HAYASHI BAKERY",
        location: "Hospital São Paulo, São Paulo, SP",
        cuisine: ["Alelo", "Café"],
        status: "visited",
        rating: 3,
        highlight: ""
    },
    {
        slug: "high-tea",
        name: "High Tea",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Café"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "hinode",
        name: "Hinodê",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Japonesa", "Lamen"],
        status: "visited",
        rating: 5,
        highlight: ""
    },
    {
        slug: "hira",
        name: "Hira",
        location: "Itaim, São Paulo, SP",
        cuisine: ["Japonesa", "Lamen"],
        status: "visited",
        rating: 4,
        dishes: [
            {
            name: "Guioza de vegetais",
            photo: "/images/food/hira1.jpg",
            notes: "Guioza de vegetais, levemente crocante por fora e macio por dentro, com um recheio saboroso e bem temperado. Acompanha molho de soja para mergulhar, realçando o sabor do prato.",
            },
            {
            name: "Yakiniku Jyu",
            photo: "/images/food/hira2.jpg",
            notes: "Yakiniku Jyu, uma combinação de carne grelhada e arroz, servido em uma caixa bento. A carne é suculenta e bem temperada, com um sabor defumado delicioso. Acompanha arroz branco com cebola e ovo mole, proporcionando um equilíbrio perfeito de sabores.",
            },
        ],
        highlight: ""
    },
    {
        slug: "holy-burguer",
        name: "Holy burguer",
        location: "Higienópolis, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "hot-pot",
        name: "Hot Pot",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Coreana"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "ikemen",
        name: "Ikemen",
        location: "Paraíso, São Paulo, SP",
        cuisine: ["Japonesa", "Lamen"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "ikkousha",
        name: "IKKOUSHA",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa", "Lamen"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "inah",
        name: "Inah",
        location: "SCS, São Caetano do Sul, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "visited",
        rating: 3,
        highlight: ""
    },
    {
        slug: "it-sushi",
        name: "IT SUSHI",
        location: "Itaim, Pinheiros, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "itoya",
        name: "Itoya",
        location: "Vila Maria, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "izakaya-kuroda",
        name: "Izakaya kuroda",
        location: "Itaim, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "izakaya-toki",
        name: "Izakaya Toki",
        location: "Itaim, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 5,
        highlight: ""
    },
    {
        slug: "jaba-do-ribamar",
        name: "Jabá do Ribamar",
        location: "Santo André, SP",
        cuisine: ["Alelo", "Mineira", "Brasileira"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "jhons-burguer",
        name: "Jhons burguer",
        location: "Mooca, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "jojo-ramen",
        name: "JoJo Ramen",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "kaifu-asian-cuisine",
        name: "Kaifu Asian Cuisine",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "kaishi",
        name: "Kaishi",
        location: "SCS, São Caetano do Sul, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "kanalu",
        name: "Kanalu",
        location: "SCS, São Caetano do Sul, SP",
        cuisine: ["Alelo", "Havaiana"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "kidoairaku",
        name: "Kidoairaku",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 0,
        priceRange: 3,
        dishes: [
            {
            name: "TORI KARA SU JYOUYU JUUBAKO",
            photo: "/images/food/kidoairaku.jpg",
            notes: "Frango frito com molho de soja, servido em uma caixa bento. Crocante por fora e suculento por dentro, com um sabor umami intenso do molho. Acompanha arroz branco e legumes em conserva, equilibrando a riqueza do prato."
            },
        ],
        highlight: ""
    },
    {
        slug: "kiki-cafe",
        name: "KIKI CAFE",
        location: "Ipiranga, São Paulo, SP",
        cuisine: ["Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "kinkan-flagship",
        name: "Kinkan Flagship",
        location: "Oscar Freire, São Paulo, SP",
        cuisine: ["Japonesa", "Omakase"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "ko-burguer",
        name: "Ko burguer",
        location: "Itaim, Pinheiros, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "komah",
        name: "Komah",
        location: "Barra Funda, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "kooi-mooa",
        name: "Kooi Mooa",
        location: "Santa Cecília, São Paulo, SP",
        cuisine: ["Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "kotori",
        name: "Kotori",
        location: "Fradique Coutinho, São Paulo, SP",
        cuisine: ["Yakiniku"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "la-pergoletta",
        name: "La pergoletta",
        location: "Tatuapé, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "lamen-kazu",
        name: "Lamen Kazu",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 0,
        highlight: ""
    },
    {
        slug: "lanchonete-da-cidade",
        name: "Lanchonete da Cidade",
        location: "Moema, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "lena",
        name: "Lena",
        location: "Fradique Coutinho, São Paulo, SP",
        cuisine: ["Mineira", "Brasileira"],
        status: "visited",
        rating: 5,
        priceRange: 3,
        dishes: [
            {
            name: "Galinhada",
            photo: "/images/food/lena1.jpg",
            notes: "Apesar de ser galinhada, não é um prato pesado. O arroz é soltinho e bem temperado, com pedaços generosos de frango desfiado, junto com a cebola fica muito bom."
            },
            {
            name: "Broa",
            photo: "/images/food/lena2.jpg",
            notes: "De longe a melhor broa de milho que já comi. A textura é perfeita, com uma crosta crocante por fora e um interior macio e úmido. O kimchi dá um toque diferente"
            },
        ],
        highlight: ""
    },
    {
        slug: "manden-baoba",
        name: "Manden Baoba",
        location: "Vila Mariana, São Paulo, SP",
        cuisine: ["Africana"],
        status: "visited",
        rating: 5,
        highlight: "Frango de curry à moda Angolana, Tigadèguèna (Mali) Não vegano"
    },
    {
        slug: "mane-burguer",
        name: "Mané Burguer",
        location: "Mooca, São Paulo, SP",
        cuisine: ["Hambúrguer", "Brasileira"],
        status: "visited",
        rating: 4,
        highlight: "Beirute especial"
    },
    {
        slug: "mapu",
        name: "Mapu",
        location: "Vila Mariana, São Paulo, SP",
        cuisine: ["Taiwanesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "masaki",
        name: "Masaki",
        location: "Ipiranga, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 3,
        highlight: ""
    },
    {
        slug: "master-curry-japanese-kitchen",
        name: "Master Curry Japanese Kitchen",
        location: "Saúde, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "mata-citta",
        name: "Mata Citta",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "metzi",
        name: "Metzi",
        location: "Pinheiros, São Paulo, SP",
        cuisine: ["Mexicana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "miado",
        name: "Miado",
        location: "Jardins, São Paulo, SP",
        cuisine: ["Tailaindesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "milkie",
        name: "Milkie",
        location: "Itaim, São Paulo, SP",
        cuisine: ["Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "misoya",
        name: "Misoya",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Japonesa", "Lamen"],
        status: "visited",
        rating: 5,
        dishes: [
            {
            name: "Hokkaido Miso Aburi Chashu Ramen",
            photo: "/images/food/misoya1.jpg",
            notes: "Caldo de miso forte e encorpado. O macarrão é fresco e tem uma textura ótima, absorvendo bem o sabor do caldo. A batata frita é bem macia. O chashu é bem macio. Vem bastante comida, é um prato completo mesmo sem entrada."
            },
            {
            name: "Kyushu Miso Aburi Chashu Ramen",
            photo: "/images/food/misoya2.jpg",
            notes: ""
            },
        ],
        highlight: ""
    },
    {
        slug: "mizzica",
        name: "Mizzica",
        location: "Mooca, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "visited",
        rating: 4,
        highlight: "Pratos bem servidos, bom custo-benefício, bom atendimento, ambiente agradável",
        priceRange: 2,
        dishes: [
            {
            name: "Cavatelli ao Ragù de Carne",
            photo: "/images/food/mizzica.jpg",
            notes: "Bom, mas bem gorduroso."
            }
        ],
    },
    {
        slug: "moah-restaurante",
        name: "Moah Restaurante",
        location: "Bom Retiro, São Paulo, SP",
        cuisine: ["Coreana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "mocoto",
        name: "Mocoto",
        location: "Tucuruvi, São Paulo, SP",
        cuisine: ["Brasileira"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "moinhos-do-vento",
        name: "Moinhos do vento",
        location: "Mooca, São Paulo, SP",
        cuisine: ["Pizza"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "moma",
        name: "MoMa",
        location: "Oscar Freire, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "moma-osteria",
        name: "Moma Osteria",
        location: "Itaim, Pinheiros, São Paulo, SP",
        cuisine: ["Alelo", "Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "momonoki",
        name: "Momonoki",
        location: "Vila Madalena, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "mr-texas",
        name: "Mr. Texas",
        location: "SCS, São Caetano do Sul, SP",
        cuisine: ["Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "mugui",
        name: "Mugui",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "visited",
        rating: 5,
        dishes: [
            {
            name: "Oyako Udon",
            photo: "/images/food/mugui1.jpg",
            notes: "Udon com frango e ovo, servido em um caldo saboroso e carregado de hondashi. O macarrão é fresco e tem uma textura ótima, absorvendo bem o sabor do caldo. O frango é macio e bem temperado, e o ovo é cozido junto."
            },
            {
            name: "Shoga yaki",
            photo: "/images/food/mugui2.jpg",
            notes: ""
            },

        ],
        highlight: ""
    },
    {
        slug: "nawaki-sushi",
        name: "Nawaki Sushi",
        location: "Ipiranga, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "new-mimatsu",
        name: "NEW MIMATSU",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "visited",
        rating: 0,
        highlight: ""
    },
    {
        slug: "notthesamo",
        name: "NOTTHESAMO",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "oguru",
        name: "OGURU",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "visited",
        rating: 5,
        highlight: ""
    },
    {
        slug: "oishiisa",
        name: "Oishiisa",
        location: "Ipiranga, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "old-man",
        name: "Old Man",
        location: "SCS, São Caetano do Sul, SP",
        cuisine: ["Hambúrguer"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "omoide-sakaba",
        name: "OMOIDE SAKABA",
        location: "Vila Mariana, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "oseyo",
        name: "Oseyo",
        location: "Vila Mariana, São Paulo, SP",
        cuisine: ["Coreana"],
        status: "visited",
        rating: 0,
        priceRange: 2,
        dishes: [
            {
            name: "Tteokbokki",
            photo: "/images/food/oseyo.jpg",
            notes: "Apimentado, mas muito saboroso. O bolinho de arroz é macio e tem um leve sabor de gergelim, o molho é bem temperado, levemente adocicado e tem um toque de picância que não chega a incomodar. A porção é generosa, dá para compartilhar tranquilamente."
            },
        ],
        highlight: "",
        

    },
    {
        slug: "osteria-generale",
        name: "Osteria generale",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "panda-ya",
        name: "Panda Ya",
        location: "Pinheiros, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "pao-com-carne",
        name: "Pão com carne",
        location: "Itaim, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "visited",
        rating: 5,
        highlight: ""
    },
    {
        slug: "pappa-gohan",
        name: "Pappa Gohan",
        location: "SCS, São Caetano do Sul, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "pasta-way",
        name: "PASTA WAY",
        location: "Santo André, SP",
        cuisine: ["Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "pato-rei",
        name: "PATO REI",
        location: "Pinheiros, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 4,
        highlight: "OmuKarê, Kare Chips"
    },
    {
        slug: "patties",
        name: "Patties",
        location: "Fradique Coutinho, Itaim, Pinheiros, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "paulao-lanches",
        name: "Paulão Lanches",
        location: "Santo André, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "petros-greek-taverna",
        name: "Petros Greek Taverna",
        location: "Fradique Coutinho, São Paulo, SP",
        cuisine: ["Grega"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "portal-da-coreia",
        name: "PORTAL DA COREIA",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Coreana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "rong-he",
        name: "Rong He",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Chinesa"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "ronron-cat-cafe",
        name: "RONRON CAT CAFE",
        location: "Vila Leopoldina, São Paulo, SP",
        cuisine: ["Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "ryo",
        name: "Ryo",
        location: "Itaim, São Paulo, SP",
        cuisine: ["Japonesa", "Omakase"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "sa-yakiniku",
        name: "SA Yakiniku",
        location: "Anália Franco, São Paulo, SP",
        cuisine: ["Japonesa", "Yakiniku"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "saiko",
        name: "Saiko",
        location: "Jardim Europa, São Paulo, SP",
        cuisine: ["Lanche"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "santo-mar",
        name: "SANTO MAR",
        location: "Tatuapé, São Paulo, SP",
        cuisine: ["Alelo", "Frutos do mar"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "sarumon",
        name: "Sarumon",
        location: "Itaim, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "visited",
        rating: 3,
        highlight: ""
    },
    {
        slug: "seu-luigi-e-dona-lina",
        name: "Seu Luigi e Dona Lina",
        location: "SCS, São Caetano do Sul, SP",
        cuisine: ["Alelo", "Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "seu-oswaldo",
        name: "Seu Oswaldo",
        location: "Ipiranga, São Paulo, SP",
        cuisine: ["Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "sororoca-bar",
        name: "Sororoca Bar",
        location: "Vila Madalena, São Paulo, SP",
        cuisine: ["Brasileira"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "street-digital-burger",
        name: "Street Digital Burger",
        location: "Tatuapé, São Paulo, SP",
        cuisine: ["Alelo", "Hambúrguer"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "sushi-nami",
        name: "Sushi Nami",
        location: "Moema, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "sushi-shin-zuchi",
        name: "Sushi Shin-Zuchi",
        location: "Paraíso, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "sushi-yassu",
        name: "Sushi Yassu",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "takoyaki8",
        name: "TAKOYAKI8",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "tamashii-ramen",
        name: "Tamashii Ramen",
        location: "Fradique Coutinho, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 4,
        priceRange: 2,
        dishes: [
            {
            name: "HABANERO KARA MISO RAMEN",
            photo: "/images/food/tamashii.jpg",
            notes: "Picante na medida certa, o caldo é rico e saboroso, com um equilíbrio perfeito entre o sabor do miso e a picância do habanero. O macarrão é fresco e tem uma textura ótima, complementando bem o caldo."
            },
        ],
        highlight: ""
    },
    {
        slug: "tanka",
        name: "Tanka",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 5,
        highlight: ""
    },
    {
        slug: "taqueria-atzi",
        name: "Taqueria Atzi",
        location: "Vila Madalena, São Paulo, SP",
        cuisine: ["Mexicana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "tatu-bola",
        name: "Tatu Bola",
        location: "Paulista, Tatuapé, São Paulo, SP",
        cuisine: ["Bar"],
        status: "visited",
        rating: 4,
        highlight: ""
    },
    {
        slug: "temaki-station",
        name: "Temaki Station",
        location: "Vila Prudente, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 3,
        highlight: ""
    },
    {
        slug: "tempura-ten",
        name: "Tempura Ten",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "tetto-rooftop",
        name: "Tetto Rooftop",
        location: "Oscar Freire, São Paulo, SP",
        cuisine: ["Bar"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "thai-chef",
        name: "THAI CHEF",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Tailaindesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "thai-e-san",
        name: "Thai e San",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Tailaindesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "the-view",
        name: "The View",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Bar"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "toriko",
        name: "Toriko",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Alelo", "Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "udon-jinbei",
        name: "Udon Jinbei",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 5,
        dishes: [
            {
            name: "Kare Udon",
            photo: "/images/food/udonjimbei.jpg",
            notes: "Kare udon com caldo picante, nem tanto espesso, mas cheio de sabor. O macarrão é fresco e tem uma textura ótima, absorvendo bem o sabor do caldo. O prato tem frango em cubos, que é macio e suculento, complementando bem o conjunto. A porção é na medida certa, nem muito grande, nem muito pequena, perfeita para uma refeição satisfatória sem deixar aquela sensação de peso depois de comer."
            }
        ],
        highlight: "",
    },
    {
        slug: "ueda-horumon-yaki",
        name: "Ueda Horumon Yaki",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "vivi-wakuda",
        name: "Vivi Wakuda",
        location: "Pinheiros, São Paulo, SP",
        cuisine: ["Café"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "yorimichi-izakaya",
        name: "YORIMICHI IZAKAYA",
        location: "Paraíso, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "yubari",
        name: "Yubari",
        location: "Centro, São Paulo, SP",
        cuisine: ["Japonesa", "Omakase"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "elcarbon",
        name: "El Carbon",
        location: "Vila Olímpia, São Paulo, SP",
        cuisine: ["Espanhola"],
        status: "visited",
        rating: 3,
        priceRange: 3,
        dishes: [
            {
            name: "Risoto com brisket",
            photo: "/images/food/elcarbon1.jpg",
            notes: "Bom, mas bem gorduroso."
            },
            {
            name: "Cookie com sorvete",
            photo: "/images/food/elcarbon2.jpg",
            notes: "Bem gostoso, mas um pouco doce demais."
            }
        ],
        highlight: ""
    },
    {
        slug: "farfalle-tratoria",
        name: "Farfalle Tratoria",
        location: "Santo Amaro, São Paulo, SP",
        cuisine: ["Italiana"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "shawarmaria-asmar",
        name: "Shawarmaria Asmar's",
        location: "Mooca, São Paulo, SP",
        cuisine: ["Árabe"],
        status: "visited",
        rating: 5,
        dishes: [
            {
            name: "Shawarma de carne",
            notes: "Shawarma de carne é simplesmente incrível. A carne é suculenta, cortada bem fina, bem temperada e tem um sabor defumado delicioso. O pão sírio é macio e fresco. Os acompanhamentos, como o molho de tahine e os vegetais frescos, adicionam um toque de frescor e equilíbrio ao prato."
            },
        ],
        highlight: ""
    },
    {
        slug: "santokki",
        name: "Santokki",
        location: "Alto de Pinheiros, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "kuromoon",
        name: "Kuromoon",
        location: "Paraíso, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "chiisai",
        name: "Chiisai",
        location: "Jardins, São Paulo, SP",
        cuisine: ["Izakaya","Japonesa"],
        status: "want",
        rating: 0,
        highlight: ""
    },
    {
        slug: "yamaga",
        name: "Yamaga",
        location: "Liberdade, São Paulo, SP",
        cuisine: ["Japonesa"],
        status: "visited",
        rating: 5,
        highlight: "Restaurante japonês tradicional, com pratos autênticos e saborosos. Combo muito",
        priceRange: 3,
        dishes: [
            {
            name: "Combo Yamaga",
            photo: "/images/food/Yamaga.jpg",
            notes: "O combo é muito bem servido, com uma variedade de pratos que incluem sushi, sashimi e outros acompanhamentos."
            }
        ],
    },
    {
        slug: "hi-pokee",
        name: "Hi Pokee",
        location: "Paulista, São Paulo, SP",
        cuisine: ["Havaiana"],
        status: "visited",
        rating: 4,
        highlight: "Poke bom, mas um pouco caro demais, quantidade ok de comida, bom atendimento, ambiente agradável",
        priceRange: 2,
        dishes: [
            {
            name: "Poke Salmão Spicy",
            photo: "/images/food/hipokee.jpg",
            notes: ""
            }
        ],
    },
    {
        slug: "braz",
        name: "Bráz",
        location: "Higienópolis, São Paulo, SP",
        cuisine: ["Pizzaria"],
        status: "visited",
        rating: 5,
        highlight: "Pizzaria tradicional, com pizzas saborosas e bem preparadas, bom atendimento e ambiente agradável, com um pouco de fila com mais de 2 pessoas, uns 30/40 minutos de espera, mas vale a pena.",
        priceRange: 3,
        dishes: [
            {
            name: "Pizza Top 50",
            photo: "/images/food/braz.jpg",
            notes: "No cardápio parace muito queijo, mas tudo bem equilibrado, com uma boa quantidade de molho de tomate e ingredientes frescos. A massa é fina e crocante, com uma borda levemente crocante e saborosa. Azeite MUITO bom"
            }
        ],
    },
];
