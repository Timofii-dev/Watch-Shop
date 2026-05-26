import type { Watch } from '../types/watch';

export const mockWatches: Watch[] = [
  {
    id: "centurion-skeleton",
    name: "Centurion Skeleton",
    brand: "Kronos",
    collection: "Exposed Mechanics",
    price: 185000,
    rating: 4.9,
    reviewsCount: 24,
    featured: true,
    newArrival: true,
    taglineEn: "Architectural metalwork meets Swiss watchmaking precision.",
    taglineUk: "Архітектурний метал у поєднанні зі швейцарською точністю.",
    descriptionEn: "The Centurion Skeleton represents the apex of structural transparency. Crafted from grade-5 oyster steel, its movement is suspended inside the casing, showcasing intricate gears ticking in three dimensions. Every edge is hand-chamfered to refract light majestically.",
    descriptionUk: "Centurion Skeleton втілює вершину структурної прозорості. Виготовлений із нержавіючої сталі класу 5, його механізм підвішений всередині корпусу, демонструючи роботу складних шестерень у трьох вимірах. Кожна грань оброблена вручну для величного заломлення світла.",
    defaultDial: "skeleton",
    defaultCase: "steel",
    defaultStrap: "steel",
    image: "https://noblesse.ua/image/cache/catalog/products/watches/zenith/zenithdefyskylinechronoskeleton_1-416x452.webp",
    specs: {
      caseMaterial: "Oyster Steel / Grade-5 Titanium",
      caseDiameter: "41 mm",
      thickness: "11.2 mm",
      glass: "Sapphire Crystal with Double Anti-Reflective Coating",
      movement: "Calibre K-88S Manual Winding Skeleton Movement",
      waterResistance: "50 meters (5 ATM)",
      powerReserve: "65 Hours",
      strapMaterial: "Oyster Link Bracelet"
    },
    reviews: [
      {
        id: "r1",
        author: "Alexander K.",
        rating: 5,
        date: "2026-04-12",
        commentEn: "A structural work of art. The gears are visible from both the front and back sapphire crystals. Truly mesmerizing.",
        commentUk: "Витвори мистецтва. Шестерні видно як спереду, так і ззаду через сапфірове скло. Справді заворожує."
      },
      {
        id: "r2",
        author: "Dmitry V.",
        rating: 5,
        date: "2026-05-01",
        commentEn: "Excellent finishing. The weight is perfect and it feels extremely premium on the wrist.",
        commentUk: "Чудове оздоблення. Вага ідеальна, годинник відчувається надзвичайно преміальним на зап'ясті."
      }
    ]
  },
  {
    id: "royal-imperator",
    name: "Royal Imperator",
    brand: "Kronos",
    collection: "Imperial Gold",
    price: 295000,
    rating: 5.0,
    reviewsCount: 18,
    featured: true,
    newArrival: false,
    taglineEn: "The standard of majestic prestige and golden proportions.",
    taglineUk: "Еталон величного престижу та золотих пропорцій.",
    descriptionEn: "Draped in 18ct rose gold, the Royal Imperator combines a deep-sea blue dial with polished indices. A micro-skeleton aperture at the 6-o'clock mark reveals the spinning tourbillon cage, creating a dance of weightless timekeeping.",
    descriptionUk: "Оповитий у 18-каратне рожеве золото, Royal Imperator поєднує циферблат кольору глибокого моря з полірованими стрілками. Мікроскелетонне віконце о 6-й годині демонструє обертання турбійона, створюючи танець невагомого ходу часу.",
    defaultDial: "blue",
    defaultCase: "rose_gold",
    defaultStrap: "leather",
    image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=600&auto=format&fit=crop",
    specs: {
      caseMaterial: "18ct Rose Gold",
      caseDiameter: "40 mm",
      thickness: "10.8 mm",
      glass: "Domed Scratch-resistant Sapphire Crystal",
      movement: "Calibre K-900 Automatic Tourbillon",
      waterResistance: "30 meters (3 ATM)",
      powerReserve: "72 Hours",
      strapMaterial: "Genuine Alligator Leather with Gold Folding Clasp"
    },
    reviews: [
      {
        id: "r3",
        author: "Marcus S.",
        rating: 5,
        date: "2026-03-20",
        commentEn: "Pure royalty. The rose gold has a warm tint that matches the crocodile strap flawlessly. Masterpiece.",
        commentUk: "Справжня королівська велич. Рожеве золото має теплий відтінок, який бездоганно пасує до ремінця з крокодила."
      }
    ]
  },
  {
    id: "nero-stealth",
    name: "Kronoc Aurveil",
    brand: "Kronos",
    collection: "Carbon Vanguard",
    price: 155000,
    rating: 4.8,
    reviewsCount: 32,
    featured: false,
    newArrival: true,
    taglineEn: "Ultra-lightweight dark carbon composite engineered for action.",
    taglineUk: "Надлегкий темний вуглецевий композит, створений для дій.",
    descriptionEn: "Crafted from forged carbon fibre with micro-marbled textures unique to every single watch. The Kronoc Aurveil is paired with a matte rubber strap and features an emerald green sandblasted dial that contrasts beautifully with its dark casing.",
    descriptionUk: "Виготовлений із кованого вуглеволокна з унікальною мармуровою текстурою для кожного годинника. Kronoc Aurveil поєднується з матовим каучуковим ремінцем і має смарагдово-зелений циферблат піскоструминної обробки.",
    defaultDial: "emerald",
    defaultCase: "black_carbon",
    defaultStrap: "rubber",
    image: "https://taketime.com.ua/image/catalog/products/61364/image.png?_=1774133743",
    specs: {
      caseMaterial: "Forged Carbon Composite",
      caseDiameter: "43 mm",
      thickness: "12.5 mm",
      glass: "Flat Sapphire Crystal, Anti-Reflective",
      movement: "Calibre K-55C Tactical Automatic Chronograph",
      waterResistance: "100 meters (10 ATM)",
      powerReserve: "48 Hours",
      strapMaterial: "Anti-Dust FKM Rubber Strap with Titanium Clasp"
    },
    reviews: [
      {
        id: "r4",
        author: "Sarah L.",
        rating: 4,
        date: "2026-05-10",
        commentEn: "Very lightweight on the wrist. The forged carbon has a beautiful texture that glows subtly in the light.",
        commentUk: "Дуже легкий на зап'ясті. Кований карбон має гарну текстуру, яка м'яко виблискує під світлом."
      }
    ]
  },
  {
    id: "oceanus-diver",
    name: "Oceanus Diver",
    brand: "Oceania",
    collection: "Deep Sea Complications",
    price: 120000,
    rating: 4.7,
    reviewsCount: 15,
    featured: false,
    newArrival: false,
    taglineEn: "The ultimate luxury diver engineered for extreme maritime depths.",
    taglineUk: "Елітний дайверський годинник, розроблений для екстремальних глибин.",
    descriptionEn: "Featuring a unidirectional rotating ceramic bezel and luminous geometric hour markers. The Oceanus Diver delivers absolute reliability under deep-sea pressure, wrapped in an elegant design suitable for a formal gala.",
    descriptionUk: "Оснащений односпрямованим керамічним безелем та люмінесцентними стрілками. Oceanus Diver гарантує абсолютну надійність під тиском глибокої води, зберігаючи елегантність для вечірнього прийому.",
    defaultDial: "blue",
    defaultCase: "steel",
    defaultStrap: "rubber",
    image: "https://taketime.com.ua/image/catalog/products/49603/image.png?_=1642111875",
    specs: {
      caseMaterial: "Oyster Steel 904L",
      caseDiameter: "42 mm",
      thickness: "13.0 mm",
      glass: "Sapphire Crystal with Cyclops Lens",
      movement: "Calibre O-320 Marine Automatic Chronometer",
      waterResistance: " 300 meters (30 ATM)",
      powerReserve: "50 Hours",
      strapMaterial: "Expandable FKM Diver Strap"
    },
    reviews: []
  },
  {
    id: "vanguard-chrono",
    name: "Vanguard Chrono",
    brand: "Kronos",
    collection: "Exposed Mechanics",
    price: 210000,
    rating: 4.9,
    reviewsCount: 29,
    featured: true,
    newArrival: false,
    taglineEn: "Exquisite triple-subdial chronograph with structural exposure.",
    taglineUk: "Вишуканий тридісковий хронограф із відкритою структурою.",
    descriptionEn: "The Vanguard Chronograph brings racetrack telemetry to haute horlogerie. It features sub-dials for running seconds, 30-minute counters, and 12-hour indicators, sitting atop a semi-exposed skeleton framework that showcases the horizontal clutch engaging in real time.",
    descriptionUk: "Хронограф Vanguard переносить телеметрію гоночного треку у високе годинникове мистецтво. Він має додаткові циферблати для секунд, 30-хвилинного лічильника та 12-годинного індикатора на напіввідкритому скелетонізованому шасі.",
    defaultDial: "skeleton",
    defaultCase: "steel",
    defaultStrap: "steel",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=600&auto=format&fit=crop",
    specs: {
      caseMaterial: "Polished Oyster Steel & Ceramic Tachymeter Bezel",
      caseDiameter: "41.5 mm",
      thickness: "12.0 mm",
      glass: "Sapphire Crystal on Front and Caseback",
      movement: "Calibre K-77C Column-wheel Chronograph",
      waterResistance: "100 meters (10 ATM)",
      powerReserve: "60 Hours",
      strapMaterial: "Three-piece Solid Link Oyster Bracelet"
    },
    reviews: [
      {
        id: "r5",
        author: "Yuri B.",
        rating: 5,
        date: "2026-05-18",
        commentEn: "The mechanical buttons click with an incredibly crisp snap. The column-wheel movement is a beauty.",
        commentUk: "Механічні кнопки натискаються з надзвичайно чітким клацанням. Механізм із колонним колесом — краса."
      }
    ]
  },
  {
    id: "eclipse-moonphase",
    name: "Eclipse Moonphase",
    brand: "Starlight",
    collection: "Celestial Complications",
    price: 240000,
    rating: 4.9,
    reviewsCount: 11,
    featured: false,
    newArrival: true,
    taglineEn: "A poetic depiction of lunar cycles bound in precious metals.",
    taglineUk: "Поетичне відображення місячних циклів в обрамленні дорогоцінних металів.",
    descriptionEn: "Boasting a high-precision moonphase complication placed on an aventurine glass sky at the 6-o'clock position. The Eclipse features a polished onyx-black face and an ultra-thin case that slips effortlessly under a tuxedo sleeve.",
    descriptionUk: "Високоточний індикатор фаз місяця на золотому тлі зоряного під 6-ю годиною. Eclipse має полірований оніксово-чорний циферблат та ультратонкий корпус, що легко ховається під рукав смокінга.",
    defaultDial: "black",
    defaultCase: "rose_gold",
    defaultStrap: "leather",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=600&auto=format&fit=crop",
    specs: {
      caseMaterial: "18ct Rose Gold Case",
      caseDiameter: "39 mm",
      thickness: "8.9 mm",
      glass: "High-domed Sapphire Crystal",
      movement: "Calibre S-120 Ultra-thin Automatic Moonphase",
      waterResistance: "30 meters (3 ATM)",
      powerReserve: "45 Hours",
      strapMaterial: "Black Crocodile Leather Strap with Gold Buckle"
    },
    reviews: []
  }
];
