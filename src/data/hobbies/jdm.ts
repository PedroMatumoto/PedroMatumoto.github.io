
export type JdmStatus = "owned" | "favorite" | "tracked" | "sold";

export interface JdmCar {
  name: string;
  year: number;
  chassis: string;
  status: JdmStatus;
  /** Photo URL or local path under /public, e.g. "/images/cars/favorites/eg6.jpg" */
  image?: string;
  mods?: string[];
  notes?: string;
}

export interface JdmEvent {
  name: string;
  date: string;
  location: string;
  attended: boolean;
  seenCars?: {
    name: string;
    image: string;
    notes?: string;
  }[];
  notes?: string;
}

export const jdmData = {
  cars: [
    {
      name: "Honda NSX (NA1)",
      year: 1993,
      chassis: "NA1",
      status: "favorite",
      image: "https://libertywalk.co.jp/wp-content/uploads/2022/11/LB-WORKS-NSX-NA101.jpg",
      notes: "Sonho: full Kanjo spec, B16B, roll cage, sem interior.",
    },
    {
      name: "Toyota AE86 Trueno",
      year: 1985,
      chassis: "AE86",
      status: "favorite",
      image: "https://wallpapers.com/images/hd/ae86-n6gyoh8nwhnn2d08.jpg",
    },
  ] as JdmCar[],
  events: [
    {
      name: "Shopping Eldorado",
      date: "",
      location: "São Paulo, SP",
      attended: true,
      seenCars: [
        {
          name: "Mazda MX-3",
          image: "/images/cars/car-spotting/mazda-mx3-mcqueen.jpg",
          notes: "Mazda MX-3 com pintura personalizada do Relâmpago McQueen.",
        },
      ],
    },
    {
      name: "JDM Culture Shopping D",
      date: "2026-02-21",
      location: "São Paulo, SP",
      attended: true,
      seenCars: [
        {
          name: "Nissan 300ZX (Z32)",
          image: "/images/cars/jdm-culture/1.jpg",
          notes: "Roda branca, low fitment e interior bem limpo.",
        },
        {
          name: "Honda Accord (4ª Geração)",
          image: "/images/cars/jdm-culture/2.jpg",
          notes: "Body kit discreto e setup de rua.",
        },
        {
          name: "Mitsubishi Eclipse (2ª Geração)",
          image: "/images/cars/jdm-culture/3.jpg",
          notes: "Body kit discreto e setup de rua.",
        },
        {
          name: "Honda Civic Hatch (Geração EG)",
          image: "/images/cars/jdm-culture/4.jpg",
          notes: "Body kit discreto e setup de rua.",
        },
        {
          name: "NISSAN SKYLINE GT-R V-SPEC II NÜR (R34)",
          image: "/images/cars/jdm-culture/5.jpg",
          notes: "Body kit discreto e setup de rua.",
        },
      ],
    },
    {
      name: "Suhai Music Festival",
      date: "2026-08-30",
      location: "São Paulo, SP",
      attended: false,
      seenCars: [],
    },
  ] as JdmEvent[],
};
