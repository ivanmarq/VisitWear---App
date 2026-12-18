import diorJacketImg from '../assets/images/garment_dior_jacket_1797593158329.jpg';
import hermesTrenchImg from '../assets/images/garment_hermes_trench_1797593158515.jpg';
import versaceShirtImg from '../assets/images/garment_versace_shirt_1797593157751.jpg';
import gucciCoatImg from '../assets/images/garment_gucci_coat_1797593158887.jpg';
import balenciagaHoodieImg from '../assets/images/garment_balenciaga_hoodie_1797593161377.jpg';
import pradaJacketImg from '../assets/images/garment_prada_jacket_1797593159792.jpg';
import nikeAcgJacketImg from '../assets/images/garment_nike_acg_jacket_1797593479921.jpg';
import nikeTechFleeceImg from '../assets/images/garment_nike_tech_fleece_1797593480346.jpg';
import hermesKnitImg from '../assets/images/garment_hermes_knit_1797593480523.jpg';
import gucciTrousersImg from '../assets/images/garment_gucci_trousers_1797593480994.jpg';
import pradaShirtImg from '../assets/images/garment_prada_shirt_1797593481181.jpg';
import balenciagaLeatherImg from '../assets/images/garment_balenciaga_leather_1797593480427.jpg';

export type BrandName =
  | 'Dior'
  | 'Hermès'
  | 'Versace'
  | 'Gucci'
  | 'Balenciaga'
  | 'Prada'
  | 'Nike';

export type CategoryName =
  | 'Chaquetas'
  | 'Abrigos'
  | 'Camisas'
  | 'Sudaderas'
  | 'Punto'
  | 'Pantalones';

export type SizeKey = 'XS' | 'S' | 'M' | 'L' | 'XL';

export type SilhouetteType =
  | 'blazer'
  | 'trench'
  | 'shirt'
  | 'coat'
  | 'hoodie'
  | 'overshirt'
  | 'knit'
  | 'trousers'
  | 'shell';

export interface MaterialSpec {
  part: string;
  composition: string;
  detail: string;
}

export interface SizeMeasurements {
  euEquivalent: string;
  chestOrWaist: string;
  chestOrWaistLabel: string;
  shoulderOrHip: string;
  shoulderOrHipLabel: string;
  length: string;
  sleeveOrInseam: string;
  sleeveOrInseamLabel: string;
}

export interface CarouselSlideMeta {
  id: string;
  title: string;
  subtitle: string;
  viewType: 'studio' | 'fabric' | 'construction' | 'blueprint';
  objectPosition?: string;
  zoomScale?: number;
}

export interface Garment {
  id: string;
  name: string;
  brand: BrandName;
  category: CategoryName;
  priceEur: number;
  collection: string;
  referenceCode: string;
  origin: string;
  fit: string;
  care: string;
  description: string;
  primaryImage: string;
  silhouette: SilhouetteType;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    studioBg: string;
  };
  materials: MaterialSpec[];
  measurements: Record<SizeKey, SizeMeasurements>;
  carouselSlides: CarouselSlideMeta[];
  officialUrl: string;
  officialDomain: string;
}

export const BRANDS: BrandName[] = [
  'Dior',
  'Hermès',
  'Versace',
  'Gucci',
  'Balenciaga',
  'Prada',
  'Nike',
];

export const BRAND_METADATA: Record<
  BrandName,
  { founded: string; city: string; officialHome: string }
> = {
  Dior: {
    founded: '1946',
    city: 'París',
    officialHome: 'https://www.dior.com/es_es/fashion/moda-hombre',
  },
  Hermès: {
    founded: '1837',
    city: 'París',
    officialHome: 'https://www.hermes.com/es/es/category/hombre/pret-a-porter/',
  },
  Versace: {
    founded: '1978',
    city: 'Milán',
    officialHome: 'https://www.versace.com/es/es/hombre',
  },
  Gucci: {
    founded: '1921',
    city: 'Florencia',
    officialHome: 'https://www.gucci.com/es/es/ca/hombre',
  },
  Balenciaga: {
    founded: '1917',
    city: 'París',
    officialHome: 'https://www.balenciaga.com/es-es',
  },
  Prada: {
    founded: '1913',
    city: 'Milán',
    officialHome: 'https://www.prada.com/es/es.html',
  },
  Nike: {
    founded: '1964',
    city: 'Beaverton',
    officialHome: 'https://www.nike.com/es/w/hombre-ropa-6ymx6znik1',
  },
};

export const SIZES: SizeKey[] = ['XS', 'S', 'M', 'L', 'XL'];

export const GARMENTS: Garment[] = [
  {
    id: 'dior-blazer-oblique',
    name: 'Chaqueta Sastre Oblique en Lana Virgen',
    brand: 'Dior',
    category: 'Chaquetas',
    priceEur: 2600,
    collection: 'Colección Invierno Atelier',
    referenceCode: '413C219A5842_C580',
    origin: 'Confeccionada en Italia',
    fit: 'Corte sastre entallado · Hombro estructurado',
    care: 'Limpieza en seco especializada. Planchado a vapor suave.',
    description:
      'Chaqueta de sastrería inspirada en la icónica silueta de la maison parisina. Confeccionada en sarga compacta de lana virgen azul noche con solapa de muesca precisa, bolsillos con tapeta y forro interior jacquard Dior Oblique tonal.',
    primaryImage: diorJacketImg,
    silhouette: 'blazer',
    palette: {
      primary: '#161F33',
      secondary: '#0E1524',
      accent: '#8B95A8',
      studioBg: '#EFECE6',
    },
    materials: [
      {
        part: 'Tejido exterior',
        composition: '100% Lana Virgen Super 130s',
        detail: 'Sarga de 295 g/m² con caída estructurada',
      },
      {
        part: 'Forro interior',
        composition: '100% Cupro Bemberg',
        detail: 'Motivo jacquard Dior Oblique tejido en telar',
      },
      {
        part: 'Botones y acabados',
        composition: 'Cuerno natural teñido al tono',
        detail: 'Ojales practicables en puños con costura artesanal',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '96 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '43 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '72 cm',
        sleeveOrInseam: '63 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'EU 46',
        chestOrWaist: '100 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '44,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '73,5 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'EU 48',
        chestOrWaist: '104 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '46 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '75 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'EU 50',
        chestOrWaist: '108 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '47,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '76,5 cm',
        sleeveOrInseam: '66 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'EU 52',
        chestOrWaist: '112 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '49 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '78 cm',
        sleeveOrInseam: '67 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Silueta completa en estudio',
        viewType: 'studio',
      },
      {
        id: 'detalle-solapa',
        title: 'Solapa y forro',
        subtitle: 'Acabado jacquard y caída superior',
        viewType: 'construction',
        objectPosition: '50% 24%',
        zoomScale: 2.05,
      },
      {
        id: 'tejido-lana',
        title: 'Textura del tejido',
        subtitle: 'Sarga de lana virgen 295 g/m²',
        viewType: 'fabric',
        objectPosition: '36% 52%',
        zoomScale: 2.6,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.dior.com/es_es/fashion/moda-hombre',
    officialDomain: 'dior.com',
  },
  {
    id: 'hermes-trench-cachemira',
    name: 'Gabardina Cruzada Doble Faz en Cachemira',
    brand: 'Hermès',
    category: 'Abrigos',
    priceEur: 5400,
    collection: 'Prêt-à-Porter Otoño–Invierno',
    referenceCode: 'H461100HA0148',
    origin: 'Fabricada en Francia',
    fit: 'Corte recto amplio · Cinturón ajustable',
    care: 'Limpieza en seco profesional. Retirar hebilla antes de limpiar.',
    description:
      'Gabardina cruzada elaborada artesanalmente en cachemira doble faz sin forro convencional, con costuras cosidas a mano en los talleres de París. Incluye cinturón con hebilla forrada en piel de becerro Barénia y botones de cuerno.',
    primaryImage: hermesTrenchImg,
    silhouette: 'trench',
    palette: {
      primary: '#B08962',
      secondary: '#7C5D3F',
      accent: '#4E3622',
      studioBg: '#EEEDE9',
    },
    materials: [
      {
        part: 'Cuerpo principal',
        composition: '100% Cachemira de Mongolia doble faz',
        detail: 'Paño cepillado de 480 g/m² ensamblado a mano',
      },
      {
        part: 'Cinturón y detalles',
        composition: 'Piel de becerro plena flor Barénia',
        detail: 'Hebilla rectangular cosida con hilo encerado',
      },
      {
        part: 'Botonería',
        composition: 'Cuerno de búfalo natural',
        detail: 'Grabado artesanal Clou de Selle en el reverso',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '104 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '45 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '112 cm',
        sleeveOrInseam: '63 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'EU 46',
        chestOrWaist: '108 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '46,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '114 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'EU 48',
        chestOrWaist: '112 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '48 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '116 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'EU 50',
        chestOrWaist: '116 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '49,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '118 cm',
        sleeveOrInseam: '66 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'EU 52',
        chestOrWaist: '120 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '51 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '120 cm',
        sleeveOrInseam: '67 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Silueta cruzada con cinturón',
        viewType: 'studio',
      },
      {
        id: 'detalle-cinturon',
        title: 'Cinturón y hebilla',
        subtitle: 'Piel Barénia y botones de cuerno',
        viewType: 'construction',
        objectPosition: '50% 51%',
        zoomScale: 2.1,
      },
      {
        id: 'tejido-cachemira',
        title: 'Paño de cachemira',
        subtitle: 'Doble faz 480 g/m² cosido a mano',
        viewType: 'fabric',
        objectPosition: '55% 24%',
        zoomScale: 2.4,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.hermes.com/es/es/category/hombre/pret-a-porter/',
    officialDomain: 'hermes.com',
  },
  {
    id: 'versace-camisa-barroco',
    name: 'Camisa Barroco en Twill de Seda',
    brand: 'Versace',
    category: 'Camisas',
    priceEur: 1150,
    collection: 'Heritage Barocco',
    referenceCode: '1000836-1A10786_5B000',
    origin: 'Confeccionada en Como, Italia',
    fit: 'Corte regular fluido',
    care: 'Limpieza en seco delicada. No usar lejía ni secadora.',
    description:
      'Camisa de manga larga confeccionada en sarga fluida de pura seda italiana con el emblemático estampado Barocco en dorado y negro. Cuello clásico italiano, tapeta oculta parcial y botones dorados Medusa en puños y cuello.',
    primaryImage: versaceShirtImg,
    silhouette: 'shirt',
    palette: {
      primary: '#18181B',
      secondary: '#C69C47',
      accent: '#E3C276',
      studioBg: '#E6E7E9',
    },
    materials: [
      {
        part: 'Tejido principal',
        composition: '100% Seda Twill de Como',
        detail: 'Sarga diagonal ligera de 18 momme',
      },
      {
        part: 'Estampado',
        composition: 'Serigrafía textil multicapa',
        detail: 'Tintes reactivos de alta definición cromática',
      },
      {
        part: 'Botones',
        composition: 'Latón galvanizado dorado y nácar',
        detail: 'Relieve Medusa en cuello y puños',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '102 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '44 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '73 cm',
        sleeveOrInseam: '63 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'EU 46',
        chestOrWaist: '106 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '45,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '74,5 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'EU 48',
        chestOrWaist: '110 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '47 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '76 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'EU 50',
        chestOrWaist: '114 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '48,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '77,5 cm',
        sleeveOrInseam: '66 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'EU 52',
        chestOrWaist: '118 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '50 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '79 cm',
        sleeveOrInseam: '67 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Estampado Barocco en seda',
        viewType: 'studio',
      },
      {
        id: 'detalle-cuello',
        title: 'Cuello y tapeta',
        subtitle: 'Alineación simétrica y botones Medusa',
        viewType: 'construction',
        objectPosition: '50% 18%',
        zoomScale: 2.2,
      },
      {
        id: 'tejido-seda',
        title: 'Twill de seda',
        subtitle: 'Brillo satinado 18 momme',
        viewType: 'fabric',
        objectPosition: '68% 45%',
        zoomScale: 2.7,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.versace.com/es/es/hombre',
    officialDomain: 'versace.com',
  },
  {
    id: 'gucci-abrigo-monograma',
    name: 'Abrigo Largo Monograma GG en Lana y Seda',
    brand: 'Gucci',
    category: 'Abrigos',
    priceEur: 3200,
    collection: 'Gucci Heritage Tailoring',
    referenceCode: '769422ZAN8V2140',
    origin: 'Confeccionado en Italia',
    fit: 'Corte estructurado cruzado · Largo bajo rodilla',
    care: 'Limpieza en seco únicamente. Guardar en funda transpirable.',
    description:
      'Abrigo cruzado de línea arquitectónica realizado en paño jacquard marrón espresso con sutil tejido monograma tono sobre tono. Solapas de pico pronunciadas, bolsillos frontales con solapa y forro interior satinado.',
    primaryImage: gucciCoatImg,
    silhouette: 'coat',
    palette: {
      primary: '#4B3A2C',
      secondary: '#30241B',
      accent: '#8D735B',
      studioBg: '#EFECE6',
    },
    materials: [
      {
        part: 'Tejido exterior',
        composition: '78% Lana Virgen, 22% Seda Morera',
        detail: 'Jacquard de 430 g/m² con motivo geométrico tonal',
      },
      {
        part: 'Forro de cuerpo y mangas',
        composition: '100% Viscosa de celulosa certificada',
        detail: 'Acabado antiestático suave al tacto',
      },
      {
        part: 'Entretela y hombreras',
        composition: 'Crin natural y algodón orgánico',
        detail: 'Construcción semiflotante para mayor movilidad',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '98 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '43,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '110 cm',
        sleeveOrInseam: '63 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'EU 46',
        chestOrWaist: '102 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '45 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '112 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'EU 48',
        chestOrWaist: '106 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '46,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '114 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'EU 50',
        chestOrWaist: '110 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '48 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '116 cm',
        sleeveOrInseam: '66 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'EU 52',
        chestOrWaist: '114 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '49,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '118 cm',
        sleeveOrInseam: '67 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Corte largo cruzado',
        viewType: 'studio',
      },
      {
        id: 'detalle-solapas',
        title: 'Solapas de pico',
        subtitle: 'Pespunte sastre y botonadura doble',
        viewType: 'construction',
        objectPosition: '50% 25%',
        zoomScale: 2.1,
      },
      {
        id: 'tejido-jacquard',
        title: 'Trama lana y seda',
        subtitle: 'Tejido jacquard 430 g/m²',
        viewType: 'fabric',
        objectPosition: '52% 60%',
        zoomScale: 2.6,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.gucci.com/es/es/ca/hombre',
    officialDomain: 'gucci.com',
  },
  {
    id: 'balenciaga-sudadera-boxy',
    name: 'Sudadera Boxy Heavyweight Lavado Vintage',
    brand: 'Balenciaga',
    category: 'Sudaderas',
    priceEur: 950,
    collection: 'Ready-to-Wear Volúmenes',
    referenceCode: '767877TPVJ31055',
    origin: 'Confeccionada en Portugal',
    fit: 'Oversize boxy · Hombros caídos pronunciados',
    care: 'Lavar a mano o a máquina en frío (30 °C) del revés. Secado en plano.',
    description:
      'Sudadera con capucha de volumen arquitectónico confeccionada en felpa rizada de algodón orgánico de alto gramaje con lavado mineral efecto desgastado. Presenta capucha doble sin cordones, bolsillo canguro reforzado y puños acanalados de gran densidad.',
    primaryImage: balenciagaHoodieImg,
    silhouette: 'hoodie',
    palette: {
      primary: '#26282B',
      secondary: '#17181A',
      accent: '#71767D',
      studioBg: '#E1E5E8',
    },
    materials: [
      {
        part: 'Cuerpo principal',
        composition: '100% Algodón orgánico peinado',
        detail: 'Felpa French Terry de alto gramaje (540 g/m²)',
      },
      {
        part: 'Puños y cintura',
        composition: '96% Algodón, 4% Elastano técnico',
        detail: 'Canalé 2x2 de alta recuperación elástica',
      },
      {
        part: 'Tratamiento',
        composition: 'Teñido en prenda y lavado enzimático',
        detail: 'Pátina carbón desgastada sin abrasivos agresivos',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'Talla 1',
        chestOrWaist: '126 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '62 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '69 cm',
        sleeveOrInseam: '58 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'Talla 1–2',
        chestOrWaist: '132 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '64 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '71 cm',
        sleeveOrInseam: '59 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'Talla 2',
        chestOrWaist: '138 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '66 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '73 cm',
        sleeveOrInseam: '60 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'Talla 3',
        chestOrWaist: '144 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '68 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '75 cm',
        sleeveOrInseam: '61 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'Talla 4',
        chestOrWaist: '150 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '70 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '77 cm',
        sleeveOrInseam: '62 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Volumen boxy con hombro caído',
        viewType: 'studio',
      },
      {
        id: 'detalle-capucha',
        title: 'Capucha doble',
        subtitle: 'Construcción estructurada sin cordones',
        viewType: 'construction',
        objectPosition: '50% 24%',
        zoomScale: 2.0,
      },
      {
        id: 'tejido-felpa',
        title: 'Felpa 540 g/m²',
        subtitle: 'Lavado mineral carbón vintage',
        viewType: 'fabric',
        objectPosition: '48% 66%',
        zoomScale: 2.5,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.balenciaga.com/es-es',
    officialDomain: 'balenciaga.com',
  },
  {
    id: 'prada-chaqueta-renylon',
    name: 'Chaqueta Técnica Re-Nylon con Cremallera',
    brand: 'Prada',
    category: 'Chaquetas',
    priceEur: 1850,
    collection: 'Prada Re-Nylon Archive',
    referenceCode: 'SC547_1WQ8_F0002_S_231',
    origin: 'Confeccionada en Italia',
    fit: 'Corte recto minimalista · Cuello chimenea',
    care: 'Limpieza en seco profesional sin hidrocarburos. Planchar con paño.',
    description:
      'Sobrecamisa técnica de líneas puras confeccionada en Re-Nylon regenerado de alta densidad con acabado mate hidrorepelente. Incorpora cremallera bidireccional metálica cepillada, bolsillos ribeteados ocultos y puños con broche oculto.',
    primaryImage: pradaJacketImg,
    silhouette: 'overshirt',
    palette: {
      primary: '#161618',
      secondary: '#09090B',
      accent: '#A1A1AA',
      studioBg: '#E7E1D6',
    },
    materials: [
      {
        part: 'Tejido exterior',
        composition: '100% Poliamida reciclada Re-Nylon (ECONYL®)',
        detail: 'Gabardina técnica mate con tratamiento DWR sin PFC',
      },
      {
        part: 'Forro interno',
        composition: '100% Viscosa y poliamida técnica',
        detail: 'Bolsillo interior con cremallera termo-sellada',
      },
      {
        part: 'Cremallera y herrajes',
        composition: 'Latón cromado satinado',
        detail: 'Cremallera Riri bidireccional de precisión',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '104 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '45 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '66 cm',
        sleeveOrInseam: '63 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'EU 46',
        chestOrWaist: '108 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '46,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '67,5 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'EU 48',
        chestOrWaist: '112 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '48 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '69 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'EU 50',
        chestOrWaist: '116 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '49,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '70,5 cm',
        sleeveOrInseam: '66 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'EU 52',
        chestOrWaist: '120 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '51 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '72 cm',
        sleeveOrInseam: '67 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Silueta minimalista Re-Nylon',
        viewType: 'studio',
      },
      {
        id: 'detalle-cuello',
        title: 'Cuello y cremallera',
        subtitle: 'Herrajes metálicos satinados',
        viewType: 'construction',
        objectPosition: '50% 23%',
        zoomScale: 2.1,
      },
      {
        id: 'tejido-nylon',
        title: 'Gabardina Re-Nylon',
        subtitle: 'Micro-tejido hidrorepelente mate',
        viewType: 'fabric',
        objectPosition: '64% 52%',
        zoomScale: 2.6,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.prada.com/es/es.html',
    officialDomain: 'prada.com',
  },
  {
    id: 'nike-acg-storm-shell',
    name: 'Chaqueta Técnica ACG Storm-FIT ADV',
    brand: 'Nike',
    category: 'Chaquetas',
    priceEur: 420,
    collection: 'Nike ACG All Conditions Gear',
    referenceCode: 'DZ4045-010',
    origin: 'Diseñada en Oregón · Confección técnica',
    fit: 'Corte articulado amplio · Permite capas térmicas',
    care: 'Lavar a máquina en frío (30 °C) con detergente técnico. Reactivar DWR.',
    description:
      'Chaqueta impermeable de tres capas pensada para clima extremo. Incorpora membrana transpirable Storm-FIT ADV con costuras totalmente selladas, capucha anatómica regulable, cremalleras de ventilación y codos preformados.',
    primaryImage: nikeAcgJacketImg,
    silhouette: 'shell',
    palette: {
      primary: '#1E2421',
      secondary: '#111513',
      accent: '#C96E3B',
      studioBg: '#ECECE8',
    },
    materials: [
      {
        part: 'Membrana exterior 3L',
        composition: '100% Nailon reciclado Ripstop + membrana ePTFE',
        detail: 'Columna de agua > 20.000 mm y costuras selladas',
      },
      {
        part: 'Reverso interior',
        composition: '100% Tricot de poliéster ligero',
        detail: 'Malla protectora resistente a la abrasión',
      },
      {
        part: 'Cremalleras',
        composition: 'YKK AquaGuard® selladas',
        detail: 'Tiradores ergonómicos aptos para uso con guantes',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '108 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '46 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '70 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'EU 46–48',
        chestOrWaist: '114 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '48 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '72 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'EU 48–50',
        chestOrWaist: '120 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '50 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '74 cm',
        sleeveOrInseam: '66 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'EU 52',
        chestOrWaist: '126 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '52 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '76 cm',
        sleeveOrInseam: '67 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'EU 54',
        chestOrWaist: '134 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '54 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '78 cm',
        sleeveOrInseam: '68 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Silueta técnica 3 capas',
        viewType: 'studio',
      },
      {
        id: 'detalle-sellado',
        title: 'Capucha y cierres',
        subtitle: 'Cremalleras selladas y tensores',
        viewType: 'construction',
        objectPosition: '50% 24%',
        zoomScale: 2.0,
      },
      {
        id: 'tejido-ripstop',
        title: 'Trama Ripstop 3L',
        subtitle: 'Membrana impermeable > 20.000 mm',
        viewType: 'fabric',
        objectPosition: '42% 56%',
        zoomScale: 2.5,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl:
      'https://www.nike.com/es/w/hombre-acg-chaquetas-y-chalecos-3798wznik1',
    officialDomain: 'nike.com',
  },
  {
    id: 'nike-tech-fleece-windrunner',
    name: 'Sudadera Tech Fleece Windrunner',
    brand: 'Nike',
    category: 'Sudaderas',
    priceEur: 130,
    collection: 'Nike Sportswear Tech Pack',
    referenceCode: 'FB7921-063',
    origin: 'Diseño técnico Nike Sportswear',
    fit: 'Ajuste estándar atlético · Líneas en chevrón',
    care: 'Lavar a máquina en frío. No planchar impresiones ni cintas selladas.',
    description:
      'Sudadera con cremallera completa confeccionada en tejido Fleece térmico de doble cara que retiene el calor sin añadir peso. Mantiene las emblemáticas líneas en chevrón a 26° inspiradas en la chaqueta Windrunner original y bolsillos laterales con cremallera.',
    primaryImage: nikeTechFleeceImg,
    silhouette: 'hoodie',
    palette: {
      primary: '#9EA3A8',
      secondary: '#4B5056',
      accent: '#18181B',
      studioBg: '#F1F2F4',
    },
    materials: [
      {
        part: 'Tejido principal',
        composition: '53% Algodón, 47% Poliéster térmico',
        detail: 'Construcción sándwich de 310 g/m² con acabado liso exterior',
      },
      {
        part: 'Bolsillo técnico',
        composition: 'Cinta sintética termo-adherida',
        detail: 'Compartimento interior para teléfono y llaves',
      },
      {
        part: 'Remates',
        composition: 'Ribete elástico de nailon en puños',
        detail: 'Cremallera completa de doble carro',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '96 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '43 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '66 cm',
        sleeveOrInseam: '63 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'EU 46',
        chestOrWaist: '102 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '44,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '68 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'EU 48–50',
        chestOrWaist: '108 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '46,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '70 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'EU 52',
        chestOrWaist: '116 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '48,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '72 cm',
        sleeveOrInseam: '66 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'EU 54',
        chestOrWaist: '124 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '50,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '74 cm',
        sleeveOrInseam: '67 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Corte Windrunner en gris jaspeado',
        viewType: 'studio',
      },
      {
        id: 'detalle-chevron',
        title: 'Chevrón y capucha',
        subtitle: 'Costuras articuladas y cinta sellada',
        viewType: 'construction',
        objectPosition: '50% 30%',
        zoomScale: 2.0,
      },
      {
        id: 'tejido-fleece',
        title: 'Tech Fleece 310 g/m²',
        subtitle: 'Doble cara ligera aislante',
        viewType: 'fabric',
        objectPosition: '42% 62%',
        zoomScale: 2.5,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.nike.com/es/w/tech-fleece-hombre-7pu3aznik1',
    officialDomain: 'nike.com',
  },
  {
    id: 'hermes-jersey-cachemira',
    name: 'Jersey Cuello Alto en Cachemira y Seda',
    brand: 'Hermès',
    category: 'Punto',
    priceEur: 1480,
    collection: 'Essentiels París',
    referenceCode: 'H467040HA2VME',
    origin: 'Tejido en Escocia e Italia',
    fit: 'Corte clásico refinado · Galga fina',
    care: 'Lavar a mano en agua fría con jabón neutro. Secar sobre toalla.',
    description:
      'Jersey de cuello vuelto confeccionado en hilo combinado de cachemira escocesa y seda morera de galga 18. Ofrece un tacto ultraligero ideal para vestir bajo americana o abrigo, con remates en canalé fino.',
    primaryImage: hermesKnitImg,
    silhouette: 'knit',
    palette: {
      primary: '#4A433D',
      secondary: '#312C28',
      accent: '#C9B9A6',
      studioBg: '#EFECE7',
    },
    materials: [
      {
        part: 'Hilo principal',
        composition: '70% Cachemira, 30% Seda Morera',
        detail: 'Punto liso de galga fina 18 hilos',
      },
      {
        part: 'Cuello y puños',
        composition: 'Canalé 1x1 de memoria elástica',
        detail: 'Remallado punto a punto sin costuras gruesas',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '96 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '41 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '64 cm',
        sleeveOrInseam: '62 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'EU 46',
        chestOrWaist: '100 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '42,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '65,5 cm',
        sleeveOrInseam: '63 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'EU 48',
        chestOrWaist: '104 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '44 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '67 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'EU 50',
        chestOrWaist: '108 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '45,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '68,5 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'EU 52',
        chestOrWaist: '112 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '47 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '70 cm',
        sleeveOrInseam: '66 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Punto fino en tono topo oscuro',
        viewType: 'studio',
      },
      {
        id: 'detalle-cuello',
        title: 'Cuello cisne',
        subtitle: 'Remallado artesanal en canalé',
        viewType: 'construction',
        objectPosition: '50% 22%',
        zoomScale: 2.1,
      },
      {
        id: 'tejido-punto',
        title: 'Cachemira y seda',
        subtitle: 'Galga 18 de tacto sedoso',
        viewType: 'fabric',
        objectPosition: '50% 54%',
        zoomScale: 2.6,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.hermes.com/es/es/category/hombre/pret-a-porter/',
    officialDomain: 'hermes.com',
  },
  {
    id: 'gucci-pantalon-horsebit',
    name: 'Pantalón Plisado Horsebit en Gabardina',
    brand: 'Gucci',
    category: 'Pantalones',
    priceEur: 980,
    collection: 'Sastrería Contemporánea',
    referenceCode: '758211Z798B1000',
    origin: 'Confeccionado en Italia',
    fit: 'Tiro medio-alto · Pierna recta con pinzas',
    care: 'Limpieza en seco profesional. Planchar siguiendo la raya frontal.',
    description:
      'Pantalón sastre de doble pinza confeccionado en gabardina de lana virgen con caída fluida. Detalle lateral de trabilla con aplique metálico dorado, cierre oculto por corchete y bajos con vuelta sastre.',
    primaryImage: gucciTrousersImg,
    silhouette: 'trousers',
    palette: {
      primary: '#232326',
      secondary: '#141416',
      accent: '#B69A6A',
      studioBg: '#EFECE7',
    },
    materials: [
      {
        part: 'Tejido principal',
        composition: '100% Lana Virgen de alta torsión',
        detail: 'Gabardina fresca antiarrugas de 260 g/m²',
      },
      {
        part: 'Forro hasta rodilla',
        composition: '100% Cupro suave',
        detail: 'Mejora la caída y evita deformaciones',
      },
      {
        part: 'Aplique metálico',
        composition: 'Latón envejecido dorado',
        detail: 'Ajustador lateral y botón sastre en cintura',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '76 cm',
        chestOrWaistLabel: 'Contorno de cintura',
        shoulderOrHip: '96 cm',
        shoulderOrHipLabel: 'Contorno de cadera',
        length: '103 cm',
        sleeveOrInseam: '77 cm',
        sleeveOrInseamLabel: 'Largo de entrepierna',
      },
      S: {
        euEquivalent: 'EU 46',
        chestOrWaist: '80 cm',
        chestOrWaistLabel: 'Contorno de cintura',
        shoulderOrHip: '100 cm',
        shoulderOrHipLabel: 'Contorno de cadera',
        length: '104 cm',
        sleeveOrInseam: '78 cm',
        sleeveOrInseamLabel: 'Largo de entrepierna',
      },
      M: {
        euEquivalent: 'EU 48',
        chestOrWaist: '84 cm',
        chestOrWaistLabel: 'Contorno de cintura',
        shoulderOrHip: '104 cm',
        shoulderOrHipLabel: 'Contorno de cadera',
        length: '105 cm',
        sleeveOrInseam: '79 cm',
        sleeveOrInseamLabel: 'Largo de entrepierna',
      },
      L: {
        euEquivalent: 'EU 50',
        chestOrWaist: '88 cm',
        chestOrWaistLabel: 'Contorno de cintura',
        shoulderOrHip: '108 cm',
        shoulderOrHipLabel: 'Contorno de cadera',
        length: '106 cm',
        sleeveOrInseam: '80 cm',
        sleeveOrInseamLabel: 'Largo de entrepierna',
      },
      XL: {
        euEquivalent: 'EU 52',
        chestOrWaist: '92 cm',
        chestOrWaistLabel: 'Contorno de cintura',
        shoulderOrHip: '112 cm',
        shoulderOrHipLabel: 'Contorno de cadera',
        length: '107 cm',
        sleeveOrInseam: '81 cm',
        sleeveOrInseamLabel: 'Largo de entrepierna',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Corte recto con doble pinza',
        viewType: 'studio',
      },
      {
        id: 'detalle-cintura',
        title: 'Pinzas y cintura',
        subtitle: 'Cinturilla sastre y hebilla lateral',
        viewType: 'construction',
        objectPosition: '50% 14%',
        zoomScale: 2.15,
      },
      {
        id: 'tejido-gabardina',
        title: 'Lana alta torsión',
        subtitle: 'Gabardina 260 g/m² antiarrugas',
        viewType: 'fabric',
        objectPosition: '46% 52%',
        zoomScale: 2.6,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.gucci.com/es/es/ca/hombre',
    officialDomain: 'gucci.com',
  },
  {
    id: 'prada-camisa-popelin',
    name: 'Camisa Popelín Minimalista Triángulo',
    brand: 'Prada',
    category: 'Camisas',
    priceEur: 890,
    collection: 'Prada Milano Essentials',
    referenceCode: 'SC449_1U0V_F0009',
    origin: 'Confeccionada en Italia',
    fit: 'Corte recto contemporáneo',
    care: 'Lavar a máquina ciclo suave 30 °C. Planchar a temperatura media.',
    description:
      'Camisa de corte arquitectónico confeccionada en popelín de algodón egipcio de fibra extralarga. Cuello limpio abotonado con puntas definidas, bolsillo plano en el pecho y botones de nácar natural.',
    primaryImage: pradaShirtImg,
    silhouette: 'shirt',
    palette: {
      primary: '#F4F4F2',
      secondary: '#DCDCD8',
      accent: '#18181B',
      studioBg: '#E6E4DF',
    },
    materials: [
      {
        part: 'Tejido principal',
        composition: '100% Algodón egipcio Giza',
        detail: 'Popelín compacto 120/2 de acabado sedoso y firme',
      },
      {
        part: 'Costura',
        composition: 'Puntada francesa de 22 puntadas/pulgada',
        detail: 'Bolsillo aplicado con alineación geométrica',
      },
      {
        part: 'Botonería',
        composition: 'Nácar blanco australiano',
        detail: 'Cosido en cruz para mayor durabilidad',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'EU 44',
        chestOrWaist: '100 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '44 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '73 cm',
        sleeveOrInseam: '63 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'EU 46',
        chestOrWaist: '104 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '45,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '74,5 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'EU 48',
        chestOrWaist: '108 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '47 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '76 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'EU 50',
        chestOrWaist: '112 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '48,5 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '77,5 cm',
        sleeveOrInseam: '66 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'EU 52',
        chestOrWaist: '116 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '50 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '79 cm',
        sleeveOrInseam: '67 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Popelín blanco marfil',
        viewType: 'studio',
      },
      {
        id: 'detalle-emblema',
        title: 'Cuello y bolsillo',
        subtitle: 'Tapeta precisa y botones de nácar',
        viewType: 'construction',
        objectPosition: '50% 24%',
        zoomScale: 2.1,
      },
      {
        id: 'tejido-popelin',
        title: 'Popelín 120/2',
        subtitle: 'Algodón egipcio de fibra larga',
        viewType: 'fabric',
        objectPosition: '60% 45%',
        zoomScale: 2.6,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.prada.com/es/es.html',
    officialDomain: 'prada.com',
  },
  {
    id: 'balenciaga-cazadora-piel',
    name: 'Cazadora Taxi Arquitectónica en Piel',
    brand: 'Balenciaga',
    category: 'Chaquetas',
    priceEur: 3950,
    collection: 'Balenciaga Archive Leather',
    referenceCode: '746519TYD091000',
    origin: 'Confeccionada en Italia',
    fit: 'Silueta cocoon cropped · Mangas voluminosas',
    care: 'Limpieza exclusiva en especialistas en piel.',
    description:
      'Cazadora escultural en piel de cordero plena flor tratada con acabado mate ligeramente granulada. Presenta hombros extendidos, cuello alto estructurado, cremallera gruesa metálica y corte boxy.',
    primaryImage: balenciagaLeatherImg,
    silhouette: 'overshirt',
    palette: {
      primary: '#19191B',
      secondary: '#0E0E10',
      accent: '#52525B',
      studioBg: '#E6E7E9',
    },
    materials: [
      {
        part: 'Exterior',
        composition: '100% Piel de cordero plena flor',
        detail: 'Curtición vegetal mixta de grosor 1,1 mm',
      },
      {
        part: 'Forro acolchado',
        composition: '100% Cupro con guata técnica ligera',
        detail: 'Aislamiento térmico equilibrado',
      },
    ],
    measurements: {
      XS: {
        euEquivalent: 'Talla 1',
        chestOrWaist: '124 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '58 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '63 cm',
        sleeveOrInseam: '61 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      S: {
        euEquivalent: 'Talla 1–2',
        chestOrWaist: '130 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '60 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '64,5 cm',
        sleeveOrInseam: '62 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      M: {
        euEquivalent: 'Talla 2',
        chestOrWaist: '136 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '62 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '66 cm',
        sleeveOrInseam: '63 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      L: {
        euEquivalent: 'Talla 3',
        chestOrWaist: '142 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '64 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '67,5 cm',
        sleeveOrInseam: '64 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
      XL: {
        euEquivalent: 'Talla 4',
        chestOrWaist: '148 cm',
        chestOrWaistLabel: 'Contorno de pecho',
        shoulderOrHip: '66 cm',
        shoulderOrHipLabel: 'Ancho de hombros',
        length: '69 cm',
        sleeveOrInseam: '65 cm',
        sleeveOrInseamLabel: 'Largo de manga',
      },
    },
    carouselSlides: [
      {
        id: 'vista-principal',
        title: 'Vista frontal',
        subtitle: 'Cazadora corta en piel mate',
        viewType: 'studio',
      },
      {
        id: 'detalle-piel',
        title: 'Cuello y cremallera',
        subtitle: 'Cremallera metálica y cuello alto',
        viewType: 'construction',
        objectPosition: '50% 24%',
        zoomScale: 2.05,
      },
      {
        id: 'tejido-cuero',
        title: 'Piel plena flor',
        subtitle: 'Grano natural 1,1 mm',
        viewType: 'fabric',
        objectPosition: '38% 55%',
        zoomScale: 2.5,
      },
      {
        id: 'patronaje',
        title: 'Ficha de medidas',
        subtitle: 'Plano técnico por talla',
        viewType: 'blueprint',
      },
    ],
    officialUrl: 'https://www.balenciaga.com/es-es',
    officialDomain: 'balenciaga.com',
  },
];

export function formatEur(amount: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}
