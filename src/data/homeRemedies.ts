import { LanguageCode } from "../types";

export interface HomeRemedy {
  id: string;
  title: string;
  category: "Pest Control" | "Fungus & Mold" | "Nutrient Boost" | "Root & Soil Care" | "Preventative Care";
  icon: string;
  summary: string;
  targetIssues: string[];
  ingredients: string[];
  preparationSteps: string[];
  applicationFrequency: string;
  safetyTip: string;
  bestFor: string;
}

export const HOME_REMEDIES: HomeRemedy[] = [
  {
    id: "remedy-neem-soap",
    title: "Organic Neem & Soap Foliar Spray",
    category: "Pest Control",
    icon: "🪲",
    summary: "Natural organic spray to eradicate spider mites, aphids, mealybugs, and scale insects.",
    targetIssues: ["Mealybugs", "Aphids", "Spider Mites", "Scale Insects", "Attention", "In Care"],
    ingredients: [
      "1 tsp Organic Cold-Pressed Neem Oil",
      "1/2 tsp Pure Castile Soap or Gentle Liquid Dish Soap",
      "1 Liter Warm Water",
    ],
    preparationSteps: [
      "Mix warm water and Castile soap in a spray bottle to emulsify.",
      "Add neem oil and shake vigorously before every application.",
      "Thoroughly spray undersides of leaves, stems, and crevices.",
      "Wipe heavy infestations with a soft cotton swab soaked in the solution.",
    ],
    applicationFrequency: "Every 5-7 days until pests disappear; once every 3 weeks for prevention.",
    safetyTip: "Apply in the evening or away from direct sunlight to prevent leaf scorch.",
    bestFor: "All foliage plants showing sticky residue or web-like structures.",
  },
  {
    id: "remedy-cinnamon-dust",
    title: "Cinnamon Powder Fungicide & Root Shield",
    category: "Fungus & Mold",
    icon: "🪵",
    summary: "Natural anti-fungal agent that prevents white soil mold, heals pruned roots, and deters ants.",
    targetIssues: ["Soil Mold", "Fungal Spot", "Damping Off", "Root Pruning", "Moderate"],
    ingredients: [
      "1-2 tbsp Organic Ceylon or Cassia Ground Cinnamon",
      "Dry soft paintbrush or spoon",
    ],
    preparationSteps: [
      "Lightly dust topsoil where white mold or fungus gnats are visible.",
      "Dab ground cinnamon directly onto fresh stem cuts or root prunings to seal wounds.",
      "Gently work cinnamon into top 0.5 inches of soil during repotting.",
    ],
    applicationFrequency: "Apply after pruning or when topsoil mold appears.",
    safetyTip: "Non-toxic and safe around household pets and indoor plants.",
    bestFor: "Preventing soil mold and protecting fresh cuts from rot.",
  },
  {
    id: "remedy-chamomile-tea",
    title: "Chamomile Tea Antifungal Mist",
    category: "Fungus & Mold",
    icon: "🌼",
    summary: "Gentle natural sulfur-rich infusion that cures damping off and prevents powdery mildew.",
    targetIssues: ["Powdery Mildew", "Leaf Spotting", "Seedling Rot", "Mild"],
    ingredients: [
      "2 Chamomile Tea Bags",
      "2 cups Boiling Water",
      "Clean Spray Bottle",
    ],
    preparationSteps: [
      "Steep chamomile tea bags in boiling water for 20-30 minutes.",
      "Allow the tea to cool completely to room temperature.",
      "Pour into spray bottle and mist stems, leaves, and topsoil.",
    ],
    applicationFrequency: "Spray 2-3 times per week during humid weather or active outbreaks.",
    safetyTip: "Always ensure tea is completely cool before spraying delicate foliage.",
    bestFor: "Low-light or humid-loving house plants prone to mildew.",
  },
  {
    id: "remedy-epsom-salt",
    title: "Epsom Salt Magnesium Foliar Tonic",
    category: "Nutrient Boost",
    icon: "✨",
    summary: "Magnesium and sulfur boost that revives pale yellowing leaves and encourages lush chlorophyll production.",
    targetIssues: ["Yellow Leaves", "Stunted Growth", "Pale Foliage", "Needs Water"],
    ingredients: [
      "1 tbsp Food-Grade Epsom Salt (Magnesium Sulfate)",
      "1 Gallon Water (Room Temperature)",
    ],
    preparationSteps: [
      "Dissolve 1 tbsp Epsom salt thoroughly in warm water.",
      "Use as a monthly soil soak or fill spray bottle for foliar feeding.",
      "Mist leaves early in the morning so nutrients absorb gently.",
    ],
    applicationFrequency: "Once per month during spring and summer growing season.",
    safetyTip: "Do not over-apply; magnesium works best in small monthly doses.",
    bestFor: "Foliage plants experiencing yellow veins or pale green growth.",
  },
  {
    id: "remedy-peroxide-soak",
    title: "Diluted Hydrogen Peroxide Root Aerator",
    category: "Root & Soil Care",
    icon: "🫧",
    summary: "Oxygenates soggy soil, kills anaerobic root rot bacteria, and eradicates fungus gnat larvae.",
    targetIssues: ["Root Rot", "Fungus Gnats", "Overwatering", "Critical", "Attention"],
    ingredients: [
      "1 part 3% Hydrogen Peroxide",
      "4 parts Filtered or Dechlorinated Water",
    ],
    preparationSteps: [
      "Allow soggy topsoil to dry out slightly.",
      "Mix 1 cup 3% peroxide with 4 cups room temperature water.",
      "Pour evenly into soil until solution drains through bottom drainage holes.",
    ],
    applicationFrequency: "Once every 2 weeks until soil recovers and root rot stabilizes.",
    safetyTip: "Only use standard 3% household peroxide; never use industrial concentrations.",
    bestFor: "Overwatered plants showing wilting despite wet soil.",
  },
  {
    id: "remedy-banana-potassium",
    title: "Banana Peel Potassium Tea",
    category: "Nutrient Boost",
    icon: "🍌",
    summary: "Slow-release organic potassium and phosphorus booster for leaf strength and root development.",
    targetIssues: ["Slow Growth", "Weak Stems", "Nutrient Deficiency", "Healthy"],
    ingredients: [
      "2-3 Organic Banana Peels",
      "1 Liter Clean Jar filled with Water",
    ],
    preparationSteps: [
      "Chop clean banana peels into 1-inch pieces.",
      "Submerge in water jar and seal tightly for 48 hours.",
      "Strain liquid and dilute 1:1 with fresh water before watering plant.",
    ],
    applicationFrequency: "Every 3-4 weeks during active vegetative growth.",
    safetyTip: "Discard leftover peel pieces into compost to prevent fruit flies.",
    bestFor: "Tropical plants, flowering species, and mature houseplants.",
  },
  {
    id: "remedy-garlic-spray",
    title: "Garlic & Chili Insect Repellent",
    category: "Pest Control",
    icon: "🧄",
    summary: "Pungent natural repellent that repels beetles, caterpillars, thrips, and mites.",
    targetIssues: ["Thrips", "Caterpillars", "Chewed Leaves", "In Care"],
    ingredients: [
      "3-4 crushed Garlic Cloves",
      "1 tsp Cayenne Chili Powder",
      "1/2 tsp Liquid Soap",
      "3 cups Water",
    ],
    preparationSteps: [
      "Blend garlic, chili, and water thoroughly, then steep overnight.",
      "Strain liquid carefully through cheesecloth or fine mesh strainer.",
      "Add liquid soap, pour into spray bottle, and spray leaves lightly.",
    ],
    applicationFrequency: "Once a week until insect chewing stops.",
    safetyTip: "Avoid contact with eyes; wash hands after preparation.",
    bestFor: "Potted outdoor or balcony plants attacked by chewing pests.",
  },
];

export const HINDI_HOME_REMEDIES: HomeRemedy[] = [
  {
    id: "remedy-neem-soap",
    title: "जैविक नीम और साबुन स्प्रे",
    category: "Pest Control",
    icon: "🪲",
    summary: "माइट्स, एफिड्स, मिलीबग और स्केल कीड़ों को खत्म करने का प्राकृतिक जैविक स्प्रे।",
    targetIssues: ["Mealybugs", "Aphids", "Spider Mites", "Scale Insects", "Attention", "In Care"],
    ingredients: [
      "1 चम्मच जैविक कोल्ड-प्रेस्ड नीम का तेल",
      "1/2 चम्मच कैस्टिल सोप या हल्का लिक्विड डिश सोप",
      "1 लीटर गुनगुना पानी",
    ],
    preparationSteps: [
      "स्प्रे बोतल में गुनगुना पानी और साबुन मिलाकर अच्छी तरह घोल लें।",
      "नीम का तेल मिलाएं और इस्तेमाल से पहले बोतल को जोर से हिलाएं।",
      "पत्तियों के निचले हिस्से, तनों और कोनों पर अच्छी तरह स्प्रे करें।",
      "ज्यादा कीड़े होने पर रुई के फाहे को घोल में भिगोकर साफ करें।",
    ],
    applicationFrequency: "कीड़े खत्म होने तक हर 5-7 दिनों में; बचाव के लिए 3 सप्ताह में एक बार।",
    safetyTip: "पत्तियों को धूप से बचाने के लिए शाम के समय या छाया में स्प्रे करें।",
    bestFor: "चिपचिपे पदार्थ या जाले वाले सभी पत्तेदार पौधे।",
  },
  {
    id: "remedy-cinnamon-dust",
    title: "दालचीनी पाउडर कवकनाशी और जड़ रक्षक",
    category: "Fungus & Mold",
    icon: "🪵",
    summary: "प्राकृतिक एंटी-फंगल जो मिट्टी में सफेद फफूंद रोकता है, कटी जड़ों को ठीक करता है और चींटियों को दूर रखता है।",
    targetIssues: ["Soil Mold", "Fungal Spot", "Damping Off", "Root Pruning", "Moderate"],
    ingredients: [
      "1-2 चम्मच पिसी हुई दालचीनी पाउडर",
      "सूखा नरम ब्रश या चम्मच",
    ],
    preparationSteps: [
      "जहाँ सफेद फफूंद या कीड़े दिखें, वहाँ मिट्टी की ऊपरी सतह पर दालचीनी पाउडर छिड़कें।",
      "कटी हुई टहनियों या जड़ों के घाव पर सीधे दालचीनी पाउडर लगाएं।",
      "पौधा बदलते समय मिट्टी की ऊपरी सतह में हल्का पाउडर मिलाएं।",
    ],
    applicationFrequency: "छंटाई के बाद या मिट्टी में फफूंद दिखने पर लगाएं।",
    safetyTip: "गैर-विषाक्त और पालतू जानवरों व घरेलू पौधों के लिए पूरी तरह सुरक्षित।",
    bestFor: "मिट्टी के फफूंद को रोकने और कटी टहनियों को सड़ने से बचाने के लिए।",
  },
  {
    id: "remedy-chamomile-tea",
    title: "कैमोमाइल चाय एंटीफंगल स्प्रे",
    category: "Fungus & Mold",
    icon: "🌼",
    summary: "कोमल प्राकृतिक एंटीफंगल घोल जो पौधों में फफूंदी और लीफ स्पॉट को रोकता है।",
    targetIssues: ["Powdery Mildew", "Leaf Spotting", "Seedling Rot", "Mild"],
    ingredients: [
      "2 कैमोमाइल टी बैग्स",
      "2 कप उबलता पानी",
      "साफ स्प्रे बोतल",
    ],
    preparationSteps: [
      "उबलते पानी में कैमोमाइल टी बैग्स को 20-30 मिनट तक भिगोकर रखें।",
      "चाय को कमरे के तापमान तक पूरी तरह ठंडा होने दें।",
      "इसे स्प्रे बोतल में भरें और पत्तियों, तनों और मिट्टी पर छिड़कें।",
    ],
    applicationFrequency: "नमी वाले मौसम में या फफूंद दिखने पर सप्ताह में 2-3 बार छिड़कें।",
    safetyTip: "नाज़ुक पत्तियों पर स्प्रे करने से पहले चाय को पूरी तरह ठंडा होने दें।",
    bestFor: "कम धूप या अधिक नमी में रहने वाले पौधे जो फफूंद के प्रति संवेदनशील हैं।",
  },
  {
    id: "remedy-epsom-salt",
    title: "एप्सम साल्ट मैग्नीशियम टॉनिक",
    category: "Nutrient Boost",
    icon: "✨",
    summary: "मैग्नीशियम और सल्फर से भरपूर टॉनिक जो पीली पत्तियों में हरियाली और क्लोरोफिल लौटाता है।",
    targetIssues: ["Yellow Leaves", "Stunted Growth", "Pale Foliage", "Needs Water"],
    ingredients: [
      "1 चम्मच एप्सम साल्ट (मैग्नीशियम सल्फेट)",
      "1 गैलन (लगभग 4 लीटर) पानी",
    ],
    preparationSteps: [
      "गुनगुने पानी में 1 चम्मच एप्सम साल्ट अच्छी तरह घोलें।",
      "महीने में एक बार मिट्टी में डालें या पत्तियों पर स्प्रे करने के लिए इस्तेमाल करें।",
      "सुबह तड़के पत्तियों पर स्प्रे करें ताकि पोषक तत्व अच्छी तरह अवशोषित हों।",
    ],
    applicationFrequency: "पौधों के बढ़ने के मौसम में महीने में एक बार।",
    safetyTip: "अधिक मात्रा में न डालें; कम खुराक में मासिक इस्तेमाल ही सबसे बेहतर है।",
    bestFor: "पीली नसों या हल्के रंग की पत्तियों वाले पौधे।",
  },
  {
    id: "remedy-peroxide-soak",
    title: "हाइड्रोजन पेरोक्साइड जड़ वायु संचार घोल",
    category: "Root & Soil Care",
    icon: "🫧",
    summary: "गीली मिट्टी में ऑक्सीजन पहुंचाता है, जड़ सड़न के बैक्टीरिया को मारता है और मिट्टी के कीड़ों का खात्मा करता है।",
    targetIssues: ["Root Rot", "Fungus Gnats", "Overwatering", "Critical", "Attention"],
    ingredients: [
      "1 भाग 3% हाइड्रोजन पेरोक्साइड",
      "4 भाग सादा पानी",
    ],
    preparationSteps: [
      "ज्यादा गीली मिट्टी को थोड़ा सूखने दें।",
      "1 कप 3% हाइड्रोजन पेरोक्साइड को 4 कप सामान्य पानी में मिलाएं।",
      "इसे मिट्टी में समान रूप से डालें जब तक कि यह गमले के निचले छेद से न निकलने लगे।",
    ],
    applicationFrequency: "पौधा ठीक होने तक हर 2 सप्ताह में एक बार।",
    safetyTip: "केवल 3% सांद्रता वाला घरेलू हाइड्रोजन पेरोक्साइड ही इस्तेमाल करें।",
    bestFor: "अधिक पानी के कारण मुरझा रहे पौधे।",
  },
  {
    id: "remedy-banana-potassium",
    title: "केले के छिलके का पोटैशियम पानी",
    category: "Nutrient Boost",
    icon: "🍌",
    summary: "पत्तियों की मजबूती और जड़ों के विकास के लिए पोटेशियम और फास्फोरस से भरपूर प्राकृतिक खाद।",
    targetIssues: ["Slow Growth", "Weak Stems", "Nutrient Deficiency", "Healthy"],
    ingredients: [
      "2-3 केले के छिलके",
      "1 लीटर पानी से भरा जार",
    ],
    preparationSteps: [
      "केले के छिलकों को छोटे टुकड़ों में काट लें।",
      "उन्हें पानी के जार में 48 घंटे के लिए भिगोकर रखें।",
      "तरल को छान लें और पौधे में डालने से पहले 1:1 के अनुपात में सादे पानी में मिलाएं।",
    ],
    applicationFrequency: "विकास के समय हर 3-4 सप्ताह में एक बार।",
    safetyTip: "मक्खियों से बचने के लिए बचे हुए छिलकों को मिट्टी के अंदर दबाएं या कम्पोस्ट में डालें।",
    bestFor: "ट्रॉपिकल पौधे, फूल वाले पौधे और बड़े इनडोर पौधे।",
  },
  {
    id: "remedy-garlic-spray",
    title: "लहसुन और मिर्च कीटनाशक स्प्रे",
    category: "Pest Control",
    icon: "🧄",
    summary: "तीखा प्राकृतिक स्प्रे जो कीड़ों, सूंडियों, थ्रिप्स और कीटों को दूर भगाता है।",
    targetIssues: ["Thrips", "Caterpillars", "Chewed Leaves", "In Care"],
    ingredients: [
      "3-4 कुचली हुई लहसुन की कलियाँ",
      "1 चम्मच लाल मिर्च पाउडर",
      "1/2 चम्मच लिक्विड सोप",
      "3 कप पानी",
    ],
    preparationSteps: [
      "लहसुन, मिर्च और पानी को मिलाएं और रात भर भीगने दें।",
      "घोल को बारीक कपड़े से छान लें।",
      "लिक्विड सोप मिलाएं, स्प्रे बोतल में भरें और पत्तियों पर हल्का छिड़काव करें।",
    ],
    applicationFrequency: "कीड़ों का प्रकोप खत्म होने तक सप्ताह में एक बार।",
    safetyTip: "आंखों के संपर्क से बचाएं; बनाने के बाद हाथ धोएं।",
    bestFor: "कीड़ों के हमले का सामना कर रहे गमले के पौधे।",
  },
];

export const SPANISH_HOME_REMEDIES: HomeRemedy[] = [
  {
    id: "remedy-neem-soap",
    title: "Spray Foliar Orgánico de Neem y Jabón",
    category: "Pest Control",
    icon: "🪲",
    summary: "Spray orgánico natural para erradicar araña roja, pulgones, cochinillas y escamas.",
    targetIssues: ["Mealybugs", "Aphids", "Spider Mites", "Scale Insects", "Attention", "In Care"],
    ingredients: [
      "1 cucharadita de Aceite de Neem Prenso en Frío",
      "1/2 cucharadita de Jabón de Castilla o Lavavajillas Líquido Suave",
      "1 Litro de Agua Tibia",
    ],
    preparationSteps: [
      "Mezcle agua tibia y jabón en un pulverizador para emulsionar.",
      "Agregue el aceite de neem y agite bien antes de usar.",
      "Rocíe minuciosamente el envés de las hojas, tallos y grietas.",
      "Limpie infestaciones fuertes con un algodón empapado en la solución.",
    ],
    applicationFrequency: "Cada 5-7 días hasta que desaparezcan las plagas; cada 3 semanas para prevención.",
    safetyTip: "Aplique por la tarde o lejos de la luz solar directa para evitar quemaduras.",
    bestFor: "Todas las plantas de follaje con residuos pegajosos o telarañas.",
  },
  {
    id: "remedy-cinnamon-dust",
    title: "Fungicida de Canela en Polvo y Protector Radicular",
    category: "Fungus & Mold",
    icon: "🪵",
    summary: "Agente antifúngico natural que previene el moho blanco, cura raíces podadas y ahuyenta hormigas.",
    targetIssues: ["Soil Mold", "Fungal Spot", "Damping Off", "Root Pruning", "Moderate"],
    ingredients: [
      "1-2 cucharadas de Canela Molida Orgánica",
      "Pincel suave o cuchara",
    ],
    preparationSteps: [
      "Espolvoree ligeramente la superficie donde se vea moho blanco.",
      "Aplique canela molida directamente sobre cortes de tallos o raíces para sellar heridas.",
      "Incorpore suavemente en la capa superior del sustrato al trasplantar.",
    ],
    applicationFrequency: "Aplicar tras la poda o al ver moho en la tierra.",
    safetyTip: "No tóxico y seguro para mascotas y plantas de interior.",
    bestFor: "Prevenir moho en el sustrato y proteger cortes frescos contra la pudrición.",
  },
  {
    id: "remedy-chamomile-tea",
    title: "Infusión Antifúngica de Manzanilla",
    category: "Fungus & Mold",
    icon: "🌼",
    summary: "Infusión suave rica en azufre que cura el marchitamiento y previene el oídio.",
    targetIssues: ["Powdery Mildew", "Leaf Spotting", "Seedling Rot", "Mild"],
    ingredients: [
      "2 Bolsitas de Té de Manzanilla",
      "2 tazas de Agua Hirviendo",
      "Pulverizador Limpio",
    ],
    preparationSteps: [
      "Deje reposar las bolsitas en agua hirviendo durante 20-30 minutos.",
      "Deje enfriar la infusión por completo a temperatura ambiente.",
      "Vierta en el pulverizador y rocíe tallos, hojas y tierra.",
    ],
    applicationFrequency: "Rocíe 2-3 veces por semana durante clima húmedo o brotes activos.",
    safetyTip: "Asegúrese de que el té esté totalmente frío antes de rociar follaje delicado.",
    bestFor: "Plantas de interior propensas a hongos en ambientes húmedos.",
  },
  {
    id: "remedy-epsom-salt",
    title: "Tónico Foliar de Magnesio con Sales de Epsom",
    category: "Nutrient Boost",
    icon: "✨",
    summary: "Aporte de magnesio y azufre que revive hojas amarillentas y estimula la clorofila.",
    targetIssues: ["Yellow Leaves", "Stunted Growth", "Pale Foliage", "Needs Water"],
    ingredients: [
      "1 cucharada de Sales de Epsom de Grado Alimentario",
      "1 Galón de Agua (A temperatura ambiente)",
    ],
    preparationSteps: [
      "Disuelva 1 cucharada de sales de Epsom en agua tibia.",
      "Riegue el sustrato mensualmente o rocíe las hojas.",
      "Rocíe por la mañana para que las hojas absorban los nutrientes.",
    ],
    applicationFrequency: "Una vez al mes durante la temporada de crecimiento.",
    safetyTip: "No aplique en exceso; el magnesio funciona mejor en dosis pequeñas mensuales.",
    bestFor: "Plantas con venas amarillas o tono verde pálido.",
  },
  {
    id: "remedy-peroxide-soak",
    title: "Aireador Radicular con Agua Oxigenada Diluida",
    category: "Root & Soil Care",
    icon: "🫧",
    summary: "Oxigena la tierra encharcada, elimina bacterias de la pudrición y larvas de mosquitas.",
    targetIssues: ["Root Rot", "Fungus Gnats", "Overwatering", "Critical", "Attention"],
    ingredients: [
      "1 parte de Agua Oxigenada al 3%",
      "4 partes de Agua Filtrada o Desclorada",
    ],
    preparationSteps: [
      "Deje secar ligeramente la capa superior del sustrato.",
      "Mezcle 1 taza de agua oxigenada al 3% con 4 tazas de agua.",
      "Riegue uniformemente hasta que drene por los orificios inferiores.",
    ],
    applicationFrequency: "Una vez cada 2 semanas hasta que la tierra se recupere.",
    safetyTip: "Use solo agua oxigenada doméstica estándar al 3%.",
    bestFor: "Plantas marchitas debido al exceso de riego.",
  },
  {
    id: "remedy-banana-potassium",
    title: "Té de Potasio de Cáscara de Plátano",
    category: "Nutrient Boost",
    icon: "🍌",
    summary: "Fertilizante orgánico de liberación lenta rico en potasio y fósforo para vigor foliar.",
    targetIssues: ["Slow Growth", "Weak Stems", "Nutrient Deficiency", "Healthy"],
    ingredients: [
      "2-3 Cáscaras de Plátano Orgánico",
      "Frasco de 1 Litro Lleno de Agua",
    ],
    preparationSteps: [
      "Corte las cáscaras en trozos pequeños de 2-3 cm.",
      "Sumerja en el frasco con agua y selle durante 48 horas.",
      "Cuele el líquido y diluya 1:1 con agua limpia antes de regar.",
    ],
    applicationFrequency: "Cada 3-4 semanas durante el crecimiento activo.",
    safetyTip: "Deseche las cáscaras sobrantes en compostaje para evitar moscas.",
    bestFor: "Plantas tropicales, especies con flores y plantas maduras.",
  },
  {
    id: "remedy-garlic-spray",
    title: "Repelente Insecticida de Ajo y Chiles",
    category: "Pest Control",
    icon: "🧄",
    summary: "Repelente natural potente que ahuyenta escarabajos, orugas, trips y ácaros.",
    targetIssues: ["Thrips", "Caterpillars", "Chewed Leaves", "In Care"],
    ingredients: [
      "3-4 Dientes de Ajo Machacados",
      "1 cucharadita de Chile en Polvo",
      "1/2 cucharadita de Jabón Líquido",
      "3 tazas de Agua",
    ],
    preparationSteps: [
      "Mezcle el ajo, chile y agua; deje reposar durante la noche.",
      "Cuele el líquido cuidadosamente con una malla fina.",
      "Añada el jabón líquido, vierta en pulverizador y rocíe las hojas.",
    ],
    applicationFrequency: "Una vez a la semana hasta detener las picaduras de insectos.",
    safetyTip: "Evite el contacto con los ojos; lávese las manos tras la preparación.",
    bestFor: "Plantas de exterior o balcón atacadas por insectos masticadores.",
  },
];

export function getHomeRemedies(lang: LanguageCode | string = "en"): HomeRemedy[] {
  const code = (typeof lang === "string" ? lang : "en").toLowerCase();
  if (code === "hi") {
    return HINDI_HOME_REMEDIES;
  }
  if (code === "es") {
    return SPANISH_HOME_REMEDIES;
  }
  return HOME_REMEDIES;
}
