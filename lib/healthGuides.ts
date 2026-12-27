/** Dr. Suraaj Clinic "Disease Series" diet & nutrition posters.
 *  Images: public/health-guides/<slug>.webp (full) and <slug>-480.webp (card).
 *  places: where the guide also appears ("clinic" = home page, "wellness" = /wellness/).
 *  Every guide is listed on /diet-nutrition-guides/. */
export type HealthGuide = {
  slug: string;
  category: HealthGuideCategory;
  places: ("clinic" | "wellness")[];
  title: string;
  summary: string;
  nutrients: string;
  tags: string[];
  width: number;
  height: number;
};

export type HealthGuideCategory =
  | "diabetes" | "heart" | "thyroid" | "hormones" | "digestive" | "kidney"
  | "brain" | "bones" | "weight" | "skin" | "vitamins";

export const HEALTH_GUIDE_CATEGORIES: { key: HealthGuideCategory; label: string }[] = [
  { key: "diabetes", label: "Diabetes & metabolic" },
  { key: "heart", label: "Heart, BP & cholesterol" },
  { key: "thyroid", label: "Thyroid" },
  { key: "hormones", label: "PCOS & women's health" },
  { key: "weight", label: "Weight & belly fat" },
  { key: "digestive", label: "Gut, digestion & liver" },
  { key: "kidney", label: "Kidney" },
  { key: "brain", label: "Brain, mood & energy" },
  { key: "bones", label: "Bones, joints & muscle" },
  { key: "skin", label: "Skin & hair" },
  { key: "vitamins", label: "Vitamins, minerals & anaemia" },
];

export const HEALTH_GUIDES: HealthGuide[] = [
  {
    "slug": "type-2-diabetes-diet-plan",
    "category": "diabetes",
    "places": [
      "clinic"
    ],
    "title": "Type 2 Diabetes: Insulin Resistance & Diet Plan",
    "summary": "How insulin resistance raises blood sugar, the common symptoms, and a low-glycaemic, high-fibre diet.",
    "nutrients": "Vitamin D, B12, magnesium, chromium, zinc",
    "tags": [
      "Blood sugar",
      "Low-GI diet",
      "Diabetes"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "type-2-diabetes-control-complications",
    "category": "diabetes",
    "places": [
      "clinic"
    ],
    "title": "Type 2 Diabetes: Control, Complications & Metabolic Health",
    "summary": "Risk factors, long-term complications if uncontrolled, and a nutrition plan for better glucose control.",
    "nutrients": "Vitamin D, B1, B12, magnesium, chromium",
    "tags": [
      "HbA1c",
      "Complications",
      "Diabetes"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "insulin-resistance-metabolic-syndrome-diet",
    "category": "diabetes",
    "places": [
      "clinic",
      "wellness"
    ],
    "title": "Insulin Resistance & Metabolic Syndrome: Diet Plan",
    "summary": "The root of type 2 diabetes, fatty liver and heart disease: early signs, key numbers and how to turn the trend around.",
    "nutrients": "Chromium, magnesium, inositol, vitamin D",
    "tags": [
      "Metabolic syndrome",
      "Belly fat",
      "Prediabetes"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "dyslipidaemia-cholesterol-triglycerides-diet",
    "category": "heart",
    "places": [
      "clinic"
    ],
    "title": "Dyslipidaemia: Diet to Lower Cholesterol & Triglycerides",
    "summary": "High triglycerides, high LDL and low HDL: lipid targets, risk factors and heart-healthy food swaps.",
    "nutrients": "Vitamin D, B12, magnesium, L-carnitine, CoQ10",
    "tags": [
      "Cholesterol",
      "Triglycerides",
      "Heart"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "high-blood-pressure-hypertension-diet",
    "category": "heart",
    "places": [
      "clinic"
    ],
    "title": "High Blood Pressure (Hypertension): Diet to Control BP",
    "summary": "Often silent: symptoms, the risks of uncontrolled BP, and a low-salt, potassium-rich eating plan.",
    "nutrients": "Magnesium, potassium, vitamin D, K2",
    "tags": [
      "Blood pressure",
      "Low salt",
      "Heart"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "heart-disease-prevention-diet",
    "category": "heart",
    "places": [
      "clinic"
    ],
    "title": "Cardiovascular Disease: Heart-Healthy Diet & Prevention",
    "summary": "How plaque builds up in arteries, warning symptoms and risk factors, and a heart-healthy eating pattern.",
    "nutrients": "Vitamin D, B12, K2, magnesium, CoQ10",
    "tags": [
      "Heart attack risk",
      "Arteries",
      "Prevention"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "thyroid-disorders-hypothyroidism-hyperthyroidism",
    "category": "thyroid",
    "places": [
      "clinic"
    ],
    "title": "Thyroid Disorders: Hypothyroidism vs Hyperthyroidism",
    "summary": "Symptoms of low and high thyroid hormone, the common causes, and a diet for hormone balance.",
    "nutrients": "Iodine, selenium, zinc, iron, vitamin D",
    "tags": [
      "Thyroid",
      "Metabolism",
      "Hormones"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "hypothyroidism-thyroid-diet",
    "category": "thyroid",
    "places": [
      "clinic"
    ],
    "title": "Hypothyroidism: Thyroid-Friendly Diet",
    "summary": "Underactive thyroid and slow metabolism: common symptoms, causes and foods that support thyroid hormones.",
    "nutrients": "Iodine, selenium, zinc, vitamin D, B12",
    "tags": [
      "Thyroid",
      "Weight gain",
      "Fatigue"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "hypothyroidism-causes-long-term-impact",
    "category": "thyroid",
    "places": [
      "clinic"
    ],
    "title": "Hypothyroidism: Causes, Long-Term Impact & Nutrition",
    "summary": "Low T3 and T4: autoimmune and other causes, long-term risks if unmanaged, and a metabolism-supporting diet.",
    "nutrients": "Iodine, selenium, iron, vitamin D, magnesium",
    "tags": [
      "Low T3/T4",
      "Metabolism",
      "Thyroid"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "hashimotos-thyroiditis-diet",
    "category": "thyroid",
    "places": [
      "clinic"
    ],
    "title": "Hypothyroidism & Hashimoto's Thyroiditis: Diet & Care",
    "summary": "When the immune system attacks the thyroid: signs, long-term risks and an anti-inflammatory nutrition plan.",
    "nutrients": "Selenium, zinc, iodine, vitamin D",
    "tags": [
      "Autoimmune",
      "Thyroid",
      "Inflammation"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "pcos-diet-hormonal-balance",
    "category": "hormones",
    "places": [
      "wellness"
    ],
    "title": "PCOS Diet: Hormonal Balance & Insulin Resistance",
    "summary": "Irregular periods, acne and weight gain: key contributing factors and a low-glycaemic PCOS diet.",
    "nutrients": "Inositol, vitamin D, magnesium, NAC",
    "tags": [
      "PCOS",
      "Periods",
      "Weight"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "pcos-female-hormonal-health-fertility",
    "category": "hormones",
    "places": [
      "wellness"
    ],
    "title": "PCOS & Female Hormonal Health: Fertility & Metabolism",
    "summary": "Key hormones in PCOS, long-term risks, and nutrition for regular cycles, fertility and metabolic health.",
    "nutrients": "Inositol, chromium, vitamin D, B12",
    "tags": [
      "Fertility",
      "Hormones",
      "PCOS"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "menopause-nutrition-womens-health",
    "category": "hormones",
    "places": [
      "wellness"
    ],
    "title": "Menopause: Nutrition for Bones, Weight & Hormonal Health",
    "summary": "Hot flashes, sleep changes and bone loss: what falling oestrogen does, and how diet supports healthy ageing.",
    "nutrients": "Calcium, vitamin D, K2, magnesium, collagen",
    "tags": [
      "Women's health",
      "Bones",
      "Healthy ageing"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "fatty-liver-masld-diet",
    "category": "digestive",
    "places": [
      "clinic",
      "wellness"
    ],
    "title": "Fatty Liver (MASLD): Diet to Reduce Liver Fat",
    "summary": "How fat builds up in the liver, the contributing factors, and foods that support liver fat reduction.",
    "nutrients": "Choline, vitamin E, vitamin D, zinc",
    "tags": [
      "Liver fat",
      "Metabolic health",
      "Weight"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "chronic-liver-disease-cirrhosis-diet",
    "category": "digestive",
    "places": [
      "clinic"
    ],
    "title": "Chronic Liver Disease: From Fatty Liver to Cirrhosis",
    "summary": "Causes, early symptoms and long-term risks, with a liver-friendly, nutrient-dense diet.",
    "nutrients": "Vitamin D, B12, vitamin E, zinc, selenium",
    "tags": [
      "Liver",
      "Fibrosis",
      "Cirrhosis"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "gerd-acid-reflux-diet",
    "category": "digestive",
    "places": [
      "clinic"
    ],
    "title": "GERD & Acid Reflux: Diet and Lifestyle Relief",
    "summary": "Why stomach acid flows back into the food pipe, common triggers, and meal habits that ease heartburn.",
    "nutrients": "Glutamine, zinc, magnesium, B12",
    "tags": [
      "Acidity",
      "Heartburn",
      "Digestion"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "chronic-gastritis-diet",
    "category": "digestive",
    "places": [
      "clinic"
    ],
    "title": "Chronic Gastritis: Stomach-Friendly Diet",
    "summary": "An inflamed stomach lining, H. pylori and other causes, with gentle foods and habits that support healing.",
    "nutrients": "B12, folate, vitamin C, glutamine, zinc",
    "tags": [
      "Stomach",
      "H. pylori",
      "Digestion"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "ibs-irritable-bowel-syndrome-diet",
    "category": "digestive",
    "places": [
      "clinic"
    ],
    "title": "Irritable Bowel Syndrome (IBS): Gut-Brain Diet",
    "summary": "Abdominal pain, bloating and changing bowel habits: the gut-brain axis, triggers and a gut-friendly diet.",
    "nutrients": "Glutamine, magnesium, vitamin D, zinc",
    "tags": [
      "Bloating",
      "Gut-brain axis",
      "IBS"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "gut-health-microbiome-diet",
    "category": "digestive",
    "places": [
      "wellness"
    ],
    "title": "Gut Health & Microbiome: The Second Brain",
    "summary": "Signs of an imbalanced gut, what harms good bacteria, and probiotic and prebiotic foods for digestion and immunity.",
    "nutrients": "Glutamine, zinc, vitamin D, collagen",
    "tags": [
      "Probiotics",
      "Digestion",
      "Immunity"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "chronic-kidney-disease-ckd-diet",
    "category": "kidney",
    "places": [
      "clinic"
    ],
    "title": "Chronic Kidney Disease (CKD): Stages & Kidney-Friendly Diet",
    "summary": "eGFR stages, early symptoms and causes, with protein, salt and electrolyte guidance for kidney health.",
    "nutrients": "Vitamin D, B12, folate, iron, zinc",
    "tags": [
      "Kidney",
      "eGFR",
      "Low salt"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "kidney-stones-prevention-diet",
    "category": "kidney",
    "places": [
      "clinic"
    ],
    "title": "Kidney Stones: Prevention Diet & Hydration",
    "summary": "Stone types, warning signs and complications, with fluid, salt and oxalate guidance to prevent recurrence.",
    "nutrients": "Citrate, magnesium, vitamin B6",
    "tags": [
      "Hydration",
      "Oxalate",
      "Prevention"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "anxiety-stress-nutrition",
    "category": "brain",
    "places": [
      "clinic"
    ],
    "title": "Anxiety & Stress: Nutrition for a Calmer Mind",
    "summary": "Brain chemistry, common triggers and long-term impact, with diet, sleep and lifestyle steps for resilience.",
    "nutrients": "Vitamin D, B6, B12, magnesium, L-theanine",
    "tags": [
      "Stress",
      "Sleep",
      "Mood"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "depression-mood-brain-nutrition",
    "category": "brain",
    "places": [
      "clinic"
    ],
    "title": "Depression: Nutrition for Mood & Brain Health",
    "summary": "Low mood, loss of interest and fatigue: common triggers, and a brain-nourishing diet and daily routine.",
    "nutrients": "Vitamin D, B-complex, magnesium, omega-3",
    "tags": [
      "Mood",
      "Brain health",
      "Sleep"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "migraine-triggers-diet",
    "category": "brain",
    "places": [
      "clinic"
    ],
    "title": "Migraine: Triggers & Nutrition to Reduce Attacks",
    "summary": "Common triggers, symptoms during an attack, and a steady, anti-inflammatory diet that may lower frequency.",
    "nutrients": "Magnesium, riboflavin (B2), CoQ10",
    "tags": [
      "Headache",
      "Triggers",
      "Brain"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "chronic-fatigue-syndrome-energy-nutrition",
    "category": "brain",
    "places": [
      "clinic",
      "wellness"
    ],
    "title": "Chronic Fatigue Syndrome: Energy & Recovery Nutrition",
    "summary": "Persistent, unexplained fatigue: the mitochondria connection, common triggers and a plan to restore energy.",
    "nutrients": "B12, B6, magnesium, CoQ10, L-carnitine",
    "tags": [
      "Energy",
      "Recovery",
      "Fatigue"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "alzheimers-brain-health-memory-diet",
    "category": "brain",
    "places": [
      "clinic"
    ],
    "title": "Alzheimer's Disease: Brain Health & Memory Nutrition",
    "summary": "Early signs of memory decline, risk factors, and a Mediterranean-style diet to support brain health.",
    "nutrients": "B1, B6, B9, B12, vitamin D, omega-3",
    "tags": [
      "Memory",
      "Healthy ageing",
      "Brain"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "parkinsons-disease-nutrition",
    "category": "brain",
    "places": [
      "clinic"
    ],
    "title": "Parkinson's Disease: Brain & Movement Nutrition",
    "summary": "Dopamine loss, motor and non-motor symptoms, and an anti-inflammatory diet to support mobility.",
    "nutrients": "Vitamin D, B12, CoQ10, NAC, selenium",
    "tags": [
      "Movement",
      "Brain",
      "Healthy ageing"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "osteoarthritis-joint-pain-diet",
    "category": "bones",
    "places": [
      "clinic"
    ],
    "title": "Osteoarthritis (OA): Joint Health & Pain Diet",
    "summary": "Cartilage wear and tear: symptoms, risk factors, and anti-inflammatory, collagen-rich foods for mobility.",
    "nutrients": "Collagen, vitamin D, vitamin C, K2",
    "tags": [
      "Knee pain",
      "Joints",
      "Mobility"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "rheumatoid-arthritis-diet",
    "category": "bones",
    "places": [
      "clinic"
    ],
    "title": "Rheumatoid Arthritis (RA): Joint Inflammation Diet",
    "summary": "When the immune system attacks the joints: symptoms, risk factors and omega-3-rich, anti-inflammatory eating.",
    "nutrients": "Vitamin D, vitamin C, zinc, selenium",
    "tags": [
      "Autoimmune",
      "Joints",
      "Inflammation"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "osteoporosis-bone-health-nutrition",
    "category": "bones",
    "places": [
      "clinic"
    ],
    "title": "Osteoporosis & Bone Health: Nutrition for Stronger Bones",
    "summary": "Bone density and fracture risk, with calcium, vitamin D3, K2 and exercise guidance.",
    "nutrients": "Calcium, vitamin D3, K2, magnesium, collagen",
    "tags": [
      "Bone density",
      "Fractures",
      "Women's health"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "osteoporosis-weak-bones-diet",
    "category": "bones",
    "places": [
      "clinic"
    ],
    "title": "Osteoporosis: Prevent Weak & Fragile Bones",
    "summary": "Symptoms, risk factors, and calcium- and vitamin D-rich foods for bone density and fracture prevention.",
    "nutrients": "Calcium, vitamin D, K2, collagen",
    "tags": [
      "Bones",
      "Calcium",
      "Prevention"
    ],
    "width": 1217,
    "height": 1293
  },
  {
    "slug": "sarcopenia-muscle-loss-nutrition",
    "category": "bones",
    "places": [
      "clinic",
      "wellness"
    ],
    "title": "Sarcopenia: Prevent Age-Related Muscle Loss",
    "summary": "Muscle mass declines with age: the signs, the health risks, and protein and strength-training targets.",
    "nutrients": "Protein, leucine, vitamin D, B12",
    "tags": [
      "Muscle",
      "Strength",
      "Healthy ageing"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "obesity-insulin-resistance-weight-loss",
    "category": "weight",
    "places": [
      "wellness"
    ],
    "title": "Obesity & Insulin Resistance: Metabolic Weight Loss",
    "summary": "How insulin resistance drives belly fat and cravings, and a high-protein, low-glycaemic plan that preserves muscle.",
    "nutrients": "Chromium, magnesium, vitamin D, leucine",
    "tags": [
      "Weight loss",
      "Cravings",
      "Metabolism"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "visceral-belly-fat-weight-management",
    "category": "weight",
    "places": [
      "wellness"
    ],
    "title": "Obesity & Visceral (Belly) Fat: Risks & Weight Management",
    "summary": "Why fat around the organs matters more than the scale, its long-term risks, and sustainable fat-loss habits.",
    "nutrients": "Vitamin D, B12, magnesium, L-carnitine",
    "tags": [
      "Belly fat",
      "Weight loss",
      "Heart risk"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "acne-diet-skin-nutrition",
    "category": "skin",
    "places": [
      "wellness"
    ],
    "title": "Acne: Diet & Nutrition for Clearer Skin",
    "summary": "Clogged pores, excess oil and inflammation: common types, triggers and a low-glycaemic, skin-friendly diet.",
    "nutrients": "Vitamin A, C, D, E, glutamine",
    "tags": [
      "Skin",
      "Pimples",
      "Low-GI diet"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "hair-loss-alopecia-nutrition",
    "category": "skin",
    "places": [
      "wellness"
    ],
    "title": "Hair Loss (Alopecia): Nutrition for Healthy Hair",
    "summary": "Thinning, receding and patchy hair loss: hormonal, nutritional and stress causes, with hair-friendly foods.",
    "nutrients": "Iron, zinc, vitamin D, B12, L-cysteine",
    "tags": [
      "Hair fall",
      "Hair growth",
      "Nutrition"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "psoriasis-anti-inflammatory-diet",
    "category": "skin",
    "places": [
      "wellness"
    ],
    "title": "Psoriasis: Anti-Inflammatory Diet for Skin",
    "summary": "An immune-mediated skin condition: common areas, triggers, and gut-friendly, anti-inflammatory foods.",
    "nutrients": "Vitamin D, A, E, C, glutamine",
    "tags": [
      "Skin",
      "Inflammation",
      "Autoimmune"
    ],
    "width": 1217,
    "height": 1293
  },
  {
    "slug": "iron-deficiency-anaemia-symptoms-diet",
    "category": "vitamins",
    "places": [
      "clinic",
      "wellness"
    ],
    "title": "Iron Deficiency Anaemia: Symptoms, Causes & Diet",
    "summary": "Low haemoglobin and less oxygen for the body: tiredness, hair fall and breathlessness, with iron-rich foods.",
    "nutrients": "Iron, vitamin C, B12, folate, copper",
    "tags": [
      "Haemoglobin",
      "Iron",
      "Fatigue"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "iron-deficiency-anaemia-iron-rich-foods",
    "category": "vitamins",
    "places": [
      "clinic",
      "wellness"
    ],
    "title": "Iron Deficiency Anaemia: Who Is at Risk & Iron-Rich Foods",
    "summary": "More than tiredness: higher-risk groups, absorption boosters and blockers, and the best animal and plant iron sources.",
    "nutrients": "Iron, vitamin C, B12, folate",
    "tags": [
      "Iron-rich foods",
      "Women",
      "Pregnancy"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "vitamin-d-deficiency-sunshine-vitamin",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Vitamin D Deficiency: The Sunshine Vitamin",
    "summary": "Why low vitamin D is so common, its long-term risks, and practical ways to raise your levels.",
    "nutrients": "Vitamin D, calcium, K2, magnesium",
    "tags": [
      "Bones",
      "Immunity",
      "Sunlight"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "vitamin-d-deficiency-bones-muscles-immunity",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Vitamin D Deficiency: Bones, Muscles & Immunity",
    "summary": "Bone pain, weakness and frequent infections: causes, risk factors and how to improve your levels.",
    "nutrients": "Vitamin D, K2, magnesium, calcium",
    "tags": [
      "Bone pain",
      "Muscles",
      "Immunity"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "vitamin-b12-deficiency-symptoms-foods",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Vitamin B12 Deficiency: Nerves, Blood & Energy",
    "summary": "Tingling, fatigue and memory problems: causes, complications and the best B12 food sources.",
    "nutrients": "B12, folate, iron, B6",
    "tags": [
      "Nerves",
      "Energy",
      "Vegetarian diet"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "vitamin-b12-deficiency-causes-diet",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Vitamin B12 Deficiency: Causes & Nutrient Support",
    "summary": "Common symptoms and risk factors, such as vegetarian diets and long-term medicines, with practical diet tips.",
    "nutrients": "B12, folate, B6, methionine",
    "tags": [
      "Brain function",
      "Tingling",
      "Diet"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "vitamin-b6-pyridoxine-deficiency",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Vitamin B6 (Pyridoxine) Deficiency: The Neurotransmitter Vitamin",
    "summary": "Signs of deficiency, the difference between too little and too much B6, and B6-rich foods.",
    "nutrients": "B6, B12, folate, magnesium",
    "tags": [
      "Nerves",
      "Mood",
      "B-complex"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "vitamin-b1-thiamine-deficiency",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Vitamin B1 (Thiamine) Deficiency: The Energy Vitamin",
    "summary": "Fatigue, tingling and heart symptoms: causes, serious deficiency conditions and thiamine-rich foods.",
    "nutrients": "B1, magnesium, B-complex",
    "tags": [
      "Energy",
      "Nerves",
      "Heart"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "folate-vitamin-b9-deficiency",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Folate (Vitamin B9) Deficiency: Anaemia, Growth & Pregnancy",
    "summary": "Why folate matters for blood, growth and pregnancy, who is at risk, and folate-rich foods.",
    "nutrients": "Folate, B12, B6, iron",
    "tags": [
      "Pregnancy",
      "Anaemia",
      "Growth"
    ],
    "width": 1216,
    "height": 1294
  },
  {
    "slug": "vitamin-c-deficiency-immunity-collagen",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Vitamin C Deficiency: Immunity, Collagen & Skin",
    "summary": "Bleeding gums, easy bruising and slow healing: long-term effects and vitamin C-rich foods like amla and guava.",
    "nutrients": "Vitamin C, zinc, copper, L-lysine",
    "tags": [
      "Immunity",
      "Collagen",
      "Skin"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "zinc-deficiency-immunity-skin-healing",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Zinc Deficiency: Immunity, Skin & Healing",
    "summary": "Frequent infections, hair fall and slow healing: who is at risk, and the best zinc-rich foods.",
    "nutrients": "Zinc, copper, vitamin A, B6",
    "tags": [
      "Immunity",
      "Hair fall",
      "Healing"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "magnesium-deficiency-symptoms-foods",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Magnesium Deficiency: The Master Mineral",
    "summary": "Cramps, poor sleep and fatigue: why deficiency happens, and magnesium-rich foods for 300+ body functions.",
    "nutrients": "Magnesium, vitamin D, calcium, B6",
    "tags": [
      "Cramps",
      "Sleep",
      "Energy"
    ],
    "width": 1216,
    "height": 1293
  },
  {
    "slug": "selenium-deficiency-thyroid-immunity",
    "category": "vitamins",
    "places": [
      "wellness"
    ],
    "title": "Selenium Deficiency: Thyroid, Immunity & Fertility",
    "summary": "Signs of low selenium, who is at risk, and selenium-rich foods like Brazil nuts, fish and eggs.",
    "nutrients": "Selenium, iodine, zinc, vitamin E",
    "tags": [
      "Thyroid",
      "Immunity",
      "Antioxidant"
    ],
    "width": 1216,
    "height": 1293
  }
];

export const HEALTH_GUIDES_PATH = "/diet-nutrition-guides/";
