// Boutique catalogue: perfumes, abayas and other Dubai articles sold on WhatsApp (no online payment).
// Language-independent facts here; category names and perfume copy live in the dictionaries.
// Abaya photos and names come from the Stratix abaya catalogue (Collection 2026: A-01..A-69 abayas,
// V-01..V-08 velvet, T-01..T-11 embroidered fabrics); descriptions are in French, as in the catalogue.
import { perfumes as lattafa } from "./catalogue";

export const categories = ["perfume", "abaya", "velvet", "embroidered", "deodorant", "beauty", "kids", "computer", "moto", "home"];

/** Categories sold by size (the visitor picks one before adding to the list). */
export const sizedCategories = ["abaya", "velvet"];
export const sizes = ["S", "M", "L", "XL", "XXL"];

const perfume = (id, name, brand, image, extra = {}) => ({
  id,
  category: "perfume",
  name,
  brand,
  image,
  width: 675,
  height: 900,
  ...extra
});

export const products = [
  // Lattafa perfumes with their catalogue video (copy in dict.catalogue.items)
  ...lattafa.map((p) =>
    perfume(p.slug, p.name, p.brand, p.poster, { size: p.size, video: p.video, width: 720, height: 1280, copyKey: p.slug })
  ),
  perfume("veneno", "Veneno", "French Avenue", "/shop/perfumes/veneno.jpg"),
  perfume("vulcan-sable", "Vulcan Sable", "French Avenue", "/shop/perfumes/vulcan-sable.jpg"),
  perfume("meilleur", "Meilleur pour homme", "", "/shop/perfumes/meilleur.jpg"),
  perfume("golden-palace", "Golden Palace", "", "/shop/perfumes/golden-palace.jpg"),
  perfume("now-rouge", "Now Rouge", "", "/shop/perfumes/now-rouge.jpg"),
  perfume("pure-love", "Pure Love", "", "/shop/perfumes/pure-love.jpg"),
  perfume("eskoda-pink", "Eskoda Pink", "", "/shop/perfumes/eskoda-pink.jpg"),
  perfume("beautiful-girl", "Beautiful Girl", "", "/shop/perfumes/beautiful-girl.jpg"),
  perfume("blue", "Blue", "", "/shop/perfumes/blue.jpg"),
  perfume("8-element", "8 Element", "", "/shop/perfumes/8-element.jpg"),
  { id: "diffuseurs", category: "home", name: "Diffuseurs", brand: "", image: "/shop/perfumes/diffuseurs.jpg", width: 900, height: 675 },
  ...abayas(),
  // Deodorants, body care, children, computers and motorbikes photographed in Dubai shops (1 Dec 2026): names as on the packaging
  { id: "brut-original", category: "deodorant", name: "Original", brand: "Brut", image: "/shop/deodorants/brut-original.jpg", width: 675, height: 900 },
  { id: "brut-musk", category: "deodorant", name: "Musk", brand: "Brut", image: "/shop/deodorants/brut-musk.jpg", width: 675, height: 900 },
  { id: "brut-oceans", category: "deodorant", name: "Océans", brand: "Brut", image: "/shop/deodorants/brut-oceans.jpg", video: "/shop/videos/brut-oceans.mp4", width: 675, height: 900 },
  { id: "brut-identity", category: "deodorant", name: "Identity", brand: "Brut", image: "/shop/deodorants/brut-identity.jpg", width: 675, height: 900 },
  { id: "brut-attraction-totale", category: "deodorant", name: "Attraction Totale", brand: "Brut", image: "/shop/deodorants/brut-attraction-totale.jpg", width: 675, height: 900 },
  { id: "adidas-pro-invisible", category: "deodorant", name: "Pro Invisible", brand: "Adidas", image: "/shop/deodorants/adidas-pro-invisible.jpg", video: "/shop/videos/adidas-pro-invisible.mp4", width: 675, height: 900 },
  { id: "adidas-fresh-endurance", category: "deodorant", name: "Fresh Endurance", brand: "Adidas", image: "/shop/deodorants/adidas-fresh-endurance.jpg", width: 675, height: 900 },
  { id: "sapil-solid", category: "deodorant", name: "Solid", brand: "Sapil", image: "/shop/deodorants/sapil-solid.jpg", width: 675, height: 900 },
  { id: "dove-men-invisible-dry", category: "deodorant", name: "Men+Care Invisible Dry", brand: "Dove", image: "/shop/deodorants/dove-men-invisible-dry.jpg", width: 675, height: 900 },
  { id: "dove-men-mineral-sandalwood", category: "deodorant", name: "Men+Care Mineral Powder + Sandalwood", brand: "Dove", image: "/shop/deodorants/dove-men-mineral-sandalwood.jpg", width: 675, height: 900 },
  { id: "dove-men-extra-fresh", category: "deodorant", name: "Men+Care Extra Fresh", brand: "Dove", image: "/shop/deodorants/dove-men-extra-fresh.jpg", width: 675, height: 900 },
  { id: "dove-go-fresh", category: "deodorant", name: "Go Fresh", brand: "Dove", image: "/shop/deodorants/dove-go-fresh.jpg", width: 675, height: 900 },
  { id: "fa-men-attraction-force", category: "deodorant", name: "Men Attraction Force", brand: "Fa", image: "/shop/deodorants/fa-men-attraction-force.jpg", width: 675, height: 900 },
  { id: "fa-caribbean-wave", category: "deodorant", name: "Caribbean Wave", brand: "Fa", image: "/shop/deodorants/fa-caribbean-wave.jpg", width: 675, height: 900 },
  { id: "fa-pink-passion", category: "deodorant", name: "Pink Passion", brand: "Fa", image: "/shop/deodorants/fa-pink-passion.jpg", width: 675, height: 900 },
  { id: "rexona-invisible", category: "deodorant", name: "Invisible", brand: "Rexona", image: "/shop/deodorants/rexona-invisible.jpg", width: 675, height: 900 },
  { id: "rexona-stress-control", category: "deodorant", name: "Stress Control", brand: "Rexona", image: "/shop/deodorants/rexona-stress-control.jpg", width: 675, height: 900 },
  { id: "loreal-fresh-extreme", category: "deodorant", name: "Men Expert Fresh Extreme", brand: "L'Oréal", image: "/shop/deodorants/loreal-fresh-extreme.jpg", width: 675, height: 900 },
  { id: "loreal-thermic-resist", category: "deodorant", name: "Men Expert Thermic Resist", brand: "L'Oréal", image: "/shop/deodorants/loreal-thermic-resist.jpg", width: 675, height: 900 },
  { id: "loreal-stress-resist", category: "deodorant", name: "Men Expert Stress Resist", brand: "L'Oréal", image: "/shop/deodorants/loreal-stress-resist.jpg", video: "/shop/videos/loreal-stress-resist.mp4", width: 675, height: 900 },
  { id: "loreal-carbon-protect", category: "deodorant", name: "Men Expert Carbon Protect", brand: "L'Oréal", image: "/shop/deodorants/loreal-carbon-protect.jpg", width: 675, height: 900 },
  { id: "zenomov-potion", category: "deodorant", name: "Potion", brand: "Zenomov", image: "/shop/deodorants/zenomov-potion.jpg", width: 675, height: 900 },
  { id: "zenomov-vow", category: "deodorant", name: "Vow", brand: "Zenomov", image: "/shop/deodorants/zenomov-vow.jpg", width: 675, height: 900 },
  { id: "zenomov-riddle", category: "deodorant", name: "Riddle", brand: "Zenomov", image: "/shop/deodorants/zenomov-riddle.jpg", width: 675, height: 900 },
  { id: "zenomov-secret", category: "deodorant", name: "Secret", brand: "Zenomov", image: "/shop/deodorants/zenomov-secret.jpg", video: "/shop/videos/zenomov-secret.mp4", width: 675, height: 900 },
  { id: "zenomov-voyage", category: "deodorant", name: "Voyage", brand: "Zenomov", image: "/shop/deodorants/zenomov-voyage.jpg", video: "/shop/videos/zenomov-voyage.mp4", width: 675, height: 900 },
  // Body, hair and mouth care
  { id: "huiles-ilham", category: "beauty", name: "Huiles naturelles", names: { en: "Natural oils", ar: "زيوت طبيعية" }, brand: "Ilham", image: "/shop/beauty/huiles-ilham.jpg", video: "/shop/videos/huiles-ilham.mp4", width: 464, height: 618 },
  { id: "huiles-vegetales", category: "beauty", name: "Huiles végétales et de fleurs", names: { en: "Plant and flower oils", ar: "زيوت نباتية وزهرية" }, brand: "", image: "/shop/beauty/huiles-vegetales.jpg", video: "/shop/videos/huiles-vegetales.mp4", width: 464, height: 618 },
  { id: "huile-glycerine", category: "beauty", name: "Huile de glycérine", names: { en: "Glycerin oil", ar: "زيت الجلسرين" }, brand: "Bebecom", image: "/shop/beauty/huile-glycerine.jpg", video: "/shop/videos/huile-glycerine.mp4", width: 464, height: 618 },
  { id: "huiles-vaseline", category: "beauty", name: "Huiles en gel pour le corps", names: { en: "Body gel oils", ar: "زيوت جل للجسم" }, brand: "Vaseline", image: "/shop/beauty/huiles-vaseline.jpg", video: "/shop/videos/huiles-vaseline.mp4", width: 464, height: 618 },
  { id: "valera-fenugrec", category: "beauty", name: "Huile capillaire au fenugrec", names: { en: "Fenugreek hair oil", ar: "زيت شعر بالحلبة" }, brand: "Valera", image: "/shop/beauty/valera-fenugrec.jpg", video: "/shop/videos/valera-fenugrec.mp4", width: 464, height: 618 },
  { id: "valera-sidr", category: "beauty", name: "Soins cheveux au sidr", names: { en: "Sidr hair care", ar: "عناية بالشعر بالسدر" }, brand: "Valera", image: "/shop/beauty/valera-sidr.jpg", video: "/shop/videos/valera-sidr.mp4", width: 464, height: 618 },
  { id: "nivea-soft", category: "beauty", name: "Crème Soft", names: { en: "Soft cream", ar: "كريم سوفت" }, brand: "Nivea", image: "/shop/beauty/nivea-soft.jpg", video: "/shop/videos/nivea-soft.mp4", width: 464, height: 618 },
  { id: "creme-mains", category: "beauty", name: "Crèmes pour les mains", names: { en: "Hand creams", ar: "كريمات لليدين" }, brand: "Roushun, Ala'tar", image: "/shop/beauty/creme-mains.jpg", width: 675, height: 900 },
  { id: "spray-bouche-fresh", category: "beauty", name: "Spray pour la bouche, citron", names: { en: "Mouth spray, lemon", ar: "بخاخ للفم بالليمون" }, brand: "Fresh", image: "/shop/beauty/spray-bouche-fresh.jpg", width: 675, height: 900 },
  { id: "spray-bouche-freshening", category: "beauty", name: "Sprays pour la bouche", names: { en: "Mouth sprays", ar: "بخاخات للفم" }, brand: "Freshening", image: "/shop/beauty/spray-bouche-freshening.jpg", width: 675, height: 900 },
  // Children
  { id: "abaya-enfant-verte", category: "kids", name: "Abayas enfant crème et verte", names: { en: "Children's abayas, cream and green", ar: "عبايات أطفال كريمي وأخضر" }, brand: "", image: "/shop/kids/abaya-enfant-verte.jpg", video: "/shop/videos/abaya-enfant.mp4", width: 464, height: 618 },
  { id: "abaya-enfant-creme", category: "kids", name: "Abayas enfant marine et crème", names: { en: "Children's abayas, navy and cream", ar: "عبايات أطفال كحلي وكريمي" }, brand: "", image: "/shop/kids/abaya-enfant-creme.jpg", video: "/shop/videos/abaya-enfant.mp4", width: 464, height: 618 },
  { id: "abaya-enfant-rose", category: "kids", name: "Abaya enfant rose et foulard", names: { en: "Children's abaya, pink with scarf", ar: "عباية أطفال وردية مع وشاح" }, brand: "", image: "/shop/kids/abaya-enfant-rose.jpg", video: "/shop/videos/abaya-enfant.mp4", width: 464, height: 618 },
  { id: "abaya-enfant-marine", category: "kids", name: "Abaya enfant marine", names: { en: "Children's abaya, navy", ar: "عباية أطفال كحلية" }, brand: "", image: "/shop/kids/abaya-enfant-marine.jpg", video: "/shop/videos/abaya-enfant.mp4", width: 464, height: 618 },
  { id: "mini-moto", category: "kids", name: "Mini-moto enfant", names: { en: "Children's mini bike", ar: "دراجة صغيرة للأطفال" }, brand: "", image: "/shop/kids/mini-moto.jpg", width: 675, height: 900 },
  { id: "mini-scooter-rose", category: "kids", name: "Mini-scooter rose", names: { en: "Mini scooter, pink", ar: "سكوتر صغير وردي" }, brand: "", image: "/shop/kids/mini-scooter-rose.jpg", video: "/shop/videos/mini-scooter-rose.mp4", width: 464, height: 618 },
  { id: "mini-scooter-graffiti", category: "kids", name: "Mini-scooter graffiti", names: { en: "Mini scooter, graffiti", ar: "سكوتر صغير بنقشة غرافيتي" }, brand: "", image: "/shop/kids/mini-scooter-graffiti.jpg", video: "/shop/videos/mini-scooter-graffiti.mp4", width: 464, height: 618 },
  { id: "mini-scooter-galaxie", category: "kids", name: "Mini-scooter galaxie", names: { en: "Mini scooter, galaxy", ar: "سكوتر صغير بنقشة المجرة" }, brand: "", image: "/shop/kids/mini-scooter-galaxie.jpg", video: "/shop/videos/mini-scooter-galaxie.mp4", width: 464, height: 618 },
  { id: "voiture-bebe", category: "kids", name: "Voiture bébé", names: { en: "Baby ride-on car", ar: "سيارة ركوب للأطفال الصغار" }, brand: "", image: "/shop/kids/voiture-bebe.jpg", video: "/shop/videos/voiture-bebe.mp4", width: 464, height: 618 },
  // Computers
  { id: "mini-pc-dell", category: "computer", name: "Mini PC", names: { en: "Mini PC", ar: "حواسيب مكتبية صغيرة" }, brand: "Dell", image: "/shop/computers/mini-pc-dell.jpg", video: "/shop/videos/mini-pc-dell.mp4", width: 464, height: 618 },
  { id: "mini-pc", category: "computer", name: "Mini PC, plusieurs marques", names: { en: "Mini PCs, several brands", ar: "حواسيب صغيرة من علامات مختلفة" }, brand: "Dell, HP, Lenovo", image: "/shop/computers/mini-pc.jpg", video: "/shop/videos/mini-pc.mp4", width: 675, height: 900 },
  { id: "portables", category: "computer", name: "Lot d'ordinateurs portables", names: { en: "Batch of laptops", ar: "مجموعة حواسيب محمولة" }, brand: "", image: "/shop/computers/portables.jpg", video: "/shop/videos/portables.mp4", width: 464, height: 618 },
  // Motorbikes and scooters
  { id: "panigale-899", category: "moto", name: "899 Panigale blanche", names: { en: "899 Panigale, white", ar: "899 بانيغالي بيضاء" }, brand: "Ducati", image: "/shop/motos/panigale-899.jpg", video: "/shop/videos/panigale-899.mp4", width: 675, height: 900 },
  { id: "rc-390", category: "moto", name: "RC 390 orange", names: { en: "RC 390, orange", ar: "RC 390 برتقالية" }, brand: "", image: "/shop/motos/rc-390.jpg", video: "/shop/videos/rc-390.mp4", width: 675, height: 900 },
  { id: "roadster-noir-orange", category: "moto", name: "Roadster noir et orange", names: { en: "Roadster, black and orange", ar: "دراجة رودستر سوداء وبرتقالية" }, brand: "", image: "/shop/motos/roadster-noir-orange.jpg", video: "/shop/videos/roadster-noir-orange.mp4", width: 464, height: 618 },
  { id: "roadster-violet", category: "moto", name: "Roadster violet", names: { en: "Roadster, purple", ar: "دراجة رودستر بنفسجية" }, brand: "", image: "/shop/motos/roadster-violet.jpg", video: "/shop/videos/roadster-violet.mp4", width: 464, height: 618 },
  { id: "roadster-rouge-blanc", category: "moto", name: "Roadster rouge et blanc", names: { en: "Roadster, red and white", ar: "دراجة رودستر حمراء وبيضاء" }, brand: "", image: "/shop/motos/roadster-rouge-blanc.jpg", video: "/shop/videos/roadster-rouge-blanc.mp4", width: 464, height: 618 },
  { id: "bmw-r1150rt", category: "moto", name: "R 1150 RT bleue", names: { en: "R 1150 RT, blue", ar: "R 1150 RT زرقاء" }, brand: "BMW", image: "/shop/motos/bmw-r1150rt.jpg", video: "/shop/videos/bmw-r1150rt.mp4", width: 464, height: 618 },
  { id: "yamaha-xmax", category: "moto", name: "XMAX", names: { en: "XMAX", ar: "XMAX" }, brand: "Yamaha", image: "/shop/motos/yamaha-xmax.jpg", video: "/shop/videos/yamaha-xmax.mp4", width: 464, height: 618 },
  { id: "scooter-3-roues", category: "moto", name: "Scooter à 3 roues", names: { en: "3-wheel scooter", ar: "سكوتر بثلاث عجلات" }, brand: "Yamaha", image: "/shop/motos/scooter-3-roues.jpg", video: "/shop/videos/scooter-3-roues.mp4", width: 464, height: 618 },
  { id: "scooter-blanc", category: "moto", name: "Scooter blanc", names: { en: "White scooter", ar: "سكوتر أبيض" }, brand: "", image: "/shop/motos/scooter-blanc.jpg", video: "/shop/videos/scooter-blanc.mp4", width: 464, height: 618 },
];

/** Name shown to the visitor (the WhatsApp list keeps `name`, in French, for the team). */
export const nameIn = (p, locale) => p.names?.[locale] || p.name;

function piece(ref, category, description, width, height) {
  return { id: ref.toLowerCase(), ref, category, name: ref, description, image: `/shop/abayas/${ref.toLowerCase()}.jpg`, width, height };
}

function abayas() {
  return [
    piece("A-01", "abaya", "Taupe à plastron vert perlé", 509, 900),
    piece("A-02", "abaya", "Noire brodée bleu", 509, 900),
    piece("A-03", "abaya", "Marron bordure dentelle", 674, 900),
    piece("A-04", "abaya", "Chocolat dentelle crème", 674, 900),
    piece("A-05", "abaya", "Chocolat fleurs brodées", 505, 900),
    piece("A-06", "abaya", "Marron dentelle guipure", 642, 900),
    piece("A-07", "abaya", "Bordeaux satinée guipure", 683, 900),
    piece("A-08", "abaya", "Bordeaux dentelle ton sur ton", 505, 900),
    piece("A-09", "abaya", "Vert sauge dentelle fleurie", 457, 900),
    piece("A-10", "abaya", "Vieux rose galon fleuri", 505, 900),
    piece("A-11", "abaya", "Lilas galon dentelle", 505, 900),
    piece("A-12", "abaya", "Grise perlée sur robe blanche", 505, 900),
    piece("A-13", "abaya", "Prune fleurs en relief", 506, 900),
    piece("A-14", "abaya", "Vert d eau perlée", 506, 900),
    piece("A-15", "abaya", "Noire fleurs violettes", 506, 900),
    piece("A-16", "abaya", "Noire tulle brodé", 651, 900),
    piece("A-17", "abaya", "Noire dentelle roses", 521, 900),
    piece("A-18", "abaya", "Noire dentelle festonnée", 674, 900),
    piece("A-19", "abaya", "Noire broderie perlée", 674, 900),
    piece("A-20", "abaya", "Noire dentelle crème", 674, 900),
    piece("A-21", "abaya", "Noire jacquard boutons bijoux", 674, 900),
    piece("A-22", "abaya", "Beige feuilles en relief", 674, 900),
    piece("A-23", "abaya", "Turquoise boutons recouverts", 674, 900),
    piece("A-24", "abaya", "Bleu glacier brodée", 701, 900),
    piece("A-25", "abaya", "Satin chocolat jacquard", 701, 900),
    piece("A-26", "abaya", "Duo fuchsia et mauve fleuri", 675, 900),
    piece("A-27", "abaya", "Noire et rose dentelle", 505, 900),
    piece("A-28", "abaya", "Noire liseré strass", 505, 900),
    piece("A-29", "abaya", "Marine guipure dorée", 505, 900),
    piece("A-30", "abaya", "Noire dentelle brodée", 505, 900),
    piece("A-31", "abaya", "Grège boutons velours", 505, 900),
    piece("A-32", "abaya", "Jaune pâle fleurs peintes", 508, 900),
    piece("A-33", "abaya", "Rose poudré galon festonné", 505, 900),
    piece("A-34", "abaya", "Imprimé rose dentelle prune", 506, 900),
    piece("A-35", "abaya", "Noire bordure fleurie", 507, 900),
    piece("A-36", "abaya", "Marine fleurs strass", 675, 900),
    piece("A-37", "abaya", "Crème imprimée galon bleu", 479, 900),
    piece("A-38", "abaya", "Crème fleurie avec foulard", 696, 900),
    piece("A-39", "abaya", "Crème fleurs bleues", 541, 900),
    piece("A-40", "abaya", "Bleu ciel guipure", 629, 900),
    piece("A-41", "abaya", "Rose perles nacrées", 675, 900),
    piece("A-42", "abaya", "Imprimé fleuri mauve", 900, 900),
    piece("A-43", "abaya", "Grise géométrique", 599, 900),
    piece("A-44", "abaya", "Rose pâle dentelle grise", 682, 900),
    piece("A-45", "abaya", "Noire dentelle cils", 675, 900),
    piece("A-46", "abaya", "Noire et bordeaux guipure", 675, 900),
    piece("A-47", "abaya", "Noire bordure guipure", 675, 900),
    piece("A-48", "abaya", "Jaune fleurs roses", 675, 900),
    piece("A-49", "abaya", "Crème tulipes chocolat", 675, 900),
    piece("A-50", "abaya", "Bordeaux galon fin", 675, 900),
    piece("A-51", "abaya", "Noire étoiles strass", 675, 900),
    piece("A-52", "abaya", "Terracotta", 515, 900),
    piece("A-53", "abaya", "Lin naturel", 516, 900),
    piece("A-54", "abaya", "Kaki", 512, 900),
    piece("A-55", "abaya", "Noire à fines rayures", 675, 900),
    piece("A-56", "abaya", "Chocolat à fines rayures", 675, 900),
    piece("A-57", "abaya", "Bordeaux à fines rayures", 675, 900),
    piece("A-58", "abaya", "Velours côtelé camel", 675, 900),
    piece("A-59", "abaya", "Velours côtelé chocolat", 675, 900),
    piece("A-60", "abaya", "Taupe gaufrée", 505, 900),
    piece("A-61", "abaya", "Taupe bleuets brodés", 780, 900),
    piece("A-62", "abaya", "Marine à capuche dentelle", 684, 900),
    piece("A-63", "abaya", "Ivoire satinée", 675, 900),
    piece("A-64", "abaya", "Anthracite roses brodées", 675, 900),
    piece("A-65", "abaya", "Imprimé floral rose", 676, 900),
    piece("A-66", "abaya", "Noire manches fleuries", 676, 900),
    piece("A-67", "abaya", "Marine arbres brodés", 667, 900),
    piece("A-68", "abaya", "Orange fleurs perlées", 509, 900),
    piece("A-69", "abaya", "Crème fleurs en relief", 509, 900),
    piece("T-01", "embroidered", "Lot de 4 imprimés strass", 675, 900),
    piece("T-02", "embroidered", "Lot de 4 brodés", 675, 900),
    piece("T-03", "embroidered", "Lot de 4 brodés", 675, 900),
    piece("T-04", "embroidered", "Lot de 4 brodés", 675, 900),
    piece("T-05", "embroidered", "Lot de 4 brodés", 675, 900),
    piece("T-06", "embroidered", "Lot de 4 imprimés strass", 675, 900),
    piece("T-07", "embroidered", "Lot de 4 imprimés strass", 675, 900),
    piece("T-08", "embroidered", "Lilas broderie turquoise", 675, 900),
    piece("T-09", "embroidered", "Pêche roses orangées", 675, 900),
    piece("T-10", "embroidered", "Rose grandes roses brodées", 900, 675),
    piece("T-11", "embroidered", "Rose et vert broderie perlée", 900, 675),
    piece("V-01", "velvet", "Velours arabesques argent", 697, 900),
    piece("V-02", "velvet", "Velours branches fleuries", 697, 900),
    piece("V-03", "velvet", "Velours fleurs ajourées", 697, 900),
    piece("V-04", "velvet", "Velours rayures perlées", 697, 900),
    piece("V-05", "velvet", "Velours grandes fleurs", 697, 900),
    piece("V-06", "velvet", "Velours losanges bleus", 697, 900),
    piece("V-07", "velvet", "Velours motifs éventail", 697, 900),
    piece("V-08", "velvet", "Velours feuillage bleuté", 697, 900),
  ];
}

// Other views of a product (our own photos and clips): [file, width, height]. The main photo comes first.
const otherViews = {
  "panigale-899": [["/shop/motos/panigale-899-2.jpg", 1000, 750], ["/shop/motos/panigale-899-3.jpg", 1000, 750], ["/shop/motos/panigale-899-4.jpg", 464, 848]],
  "rc-390": [["/shop/motos/rc-390-2.jpg", 1000, 750], ["/shop/motos/rc-390-3.jpg", 464, 848]],
  "roadster-noir-orange": [["/shop/motos/roadster-noir-orange-2.jpg", 1000, 750], ["/shop/motos/roadster-noir-orange-3.jpg", 464, 848]],
  "roadster-violet": [["/shop/motos/roadster-violet-2.jpg", 464, 848], ["/shop/motos/roadster-violet-3.jpg", 464, 848]],
  "roadster-rouge-blanc": [["/shop/motos/roadster-rouge-blanc-2.jpg", 464, 848]],
  "bmw-r1150rt": [["/shop/motos/bmw-r1150rt-2.jpg", 464, 848], ["/shop/motos/bmw-r1150rt-3.jpg", 464, 848], ["/shop/motos/bmw-r1150rt-4.jpg", 464, 848]],
  "yamaha-xmax": [["/shop/motos/yamaha-xmax-2.jpg", 464, 848], ["/shop/motos/yamaha-xmax-3.jpg", 464, 848], ["/shop/motos/yamaha-xmax-4.jpg", 464, 848]],
  "scooter-3-roues": [["/shop/motos/scooter-3-roues-2.jpg", 464, 848], ["/shop/motos/scooter-3-roues-3.jpg", 464, 848], ["/shop/motos/scooter-3-roues-4.jpg", 464, 848]],
  "scooter-blanc": [["/shop/motos/scooter-blanc-2.jpg", 464, 848], ["/shop/motos/scooter-blanc-3.jpg", 464, 848]],
  "mini-moto": [["/shop/kids/mini-moto-2.jpg", 750, 1000]],
  "mini-scooter-rose": [["/shop/kids/mini-scooter-rose-2.jpg", 464, 848], ["/shop/kids/mini-scooter-rose-3.jpg", 464, 848]],
  "mini-scooter-graffiti": [["/shop/kids/mini-scooter-graffiti-2.jpg", 464, 848]],
  "voiture-bebe": [["/shop/kids/voiture-bebe-2.jpg", 464, 848], ["/shop/kids/voiture-bebe-3.jpg", 464, 848], ["/shop/kids/voiture-bebe-4.jpg", 464, 848], ["/shop/kids/voiture-bebe-5.jpg", 464, 848]],
  "abaya-enfant-verte": [["/shop/kids/abaya-enfant-verte-2.jpg", 464, 848]],
  "abaya-enfant-creme": [["/shop/kids/abaya-enfant-creme-2.jpg", 464, 738]],
  "abaya-enfant-rose": [["/shop/kids/abaya-enfant-rose-2.jpg", 464, 738], ["/shop/kids/abaya-enfant-rose-3.jpg", 464, 848]],
  "mini-pc": [["/shop/computers/mini-pc-2.jpg", 464, 848], ["/shop/computers/mini-pc-3.jpg", 464, 848]],
  "mini-pc-dell": [["/shop/computers/mini-pc-dell-2.jpg", 464, 848]],
  "portables": [["/shop/computers/portables-2.jpg", 464, 848], ["/shop/computers/portables-3.jpg", 464, 848], ["/shop/computers/portables-4.jpg", 464, 848]],
  "huiles-ilham": [["/shop/beauty/huiles-ilham-2.jpg", 464, 848], ["/shop/beauty/huiles-ilham-3.jpg", 464, 848], ["/shop/beauty/huiles-ilham-4.jpg", 464, 848], ["/shop/beauty/huiles-ilham-5.jpg", 464, 848]],
  "huiles-vegetales": [["/shop/beauty/huiles-vegetales-2.jpg", 464, 848], ["/shop/beauty/huiles-vegetales-3.jpg", 464, 848], ["/shop/beauty/huiles-vegetales-4.jpg", 464, 848]],
  "huile-glycerine": [["/shop/beauty/huile-glycerine-2.jpg", 464, 848], ["/shop/beauty/huile-glycerine-3.jpg", 464, 848]],
  "huiles-vaseline": [["/shop/beauty/huiles-vaseline-2.jpg", 464, 848]],
  "valera-sidr": [["/shop/beauty/valera-sidr-2.jpg", 464, 848], ["/shop/beauty/valera-sidr-3.jpg", 464, 848]],
  "adidas-pro-invisible": [["/shop/deodorants/adidas-pro-invisible-2.jpg", 464, 848], ["/shop/deodorants/adidas-pro-invisible-3.jpg", 464, 848]],
  "brut-oceans": [["/shop/deodorants/brut-oceans-2.jpg", 464, 848], ["/shop/deodorants/brut-oceans-3.jpg", 464, 848]],
  "loreal-stress-resist": [["/shop/deodorants/loreal-stress-resist-2.jpg", 464, 848]],
  "zenomov-secret": [["/shop/deodorants/zenomov-secret-2.jpg", 464, 848]],
  "zenomov-voyage": [["/shop/deodorants/zenomov-voyage-2.jpg", 464, 848]],
  "sapil-solid": [["/shop/deodorants/sapil-solid-2.jpg", 750, 1000]],
};

export const photosOf = (p) => [
  { src: p.image, width: p.width, height: p.height },
  ...(otherViews[p.id] || []).map(([src, width, height]) => ({ src, width, height }))
];

export const productById = Object.fromEntries(products.map((p) => [p.id, p]));

/** Figures of the wholesale perfume-oil price list (Liste de prix Stratix, November 2026). */
export const oilPriceList = {
  references: 305,
  edition: "2026-11",
  groups: [
    { id: "oils", name: "Huiles de parfum", count: 254 },
    { id: "luzi", name: "Luzi Collection", count: 28 },
    { id: "diffusers", name: "Diffuseurs", count: 9 },
    { id: "dehn", name: "Dehn Al Oud", count: 8 },
    { id: "single", name: "Single Note", count: 6 }
  ]
};
