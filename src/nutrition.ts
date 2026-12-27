// ───────────────────────────────────────────────────────────────────────────
// FOOD DATABASE — common foods with accurate macro info per 100g
// ───────────────────────────────────────────────────────────────────────────

export type FoodItem = {
  id: string;
  name: string;
  category: string;
  calories: number; // per 100g
  protein: number; // per 100g, grams
  carbs: number; // per 100g, grams
  fat: number; // per 100g, grams
  fiber?: number; // per 100g
  sugar?: number; // per 100g
  sodium?: number; // per 100g, mg
  servingSizes: { label: string; grams: number }[];
};

export const FOOD_DATABASE: FoodItem[] = [
  // ── MEAT & POULTRY ──────────────────────────────────────────────
  {
    id: 'meat_001', name: 'Chicken Breast (skinless, cooked)',
    category: 'Meat & Poultry',
    calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, sugar: 0, sodium: 84,
    servingSizes: [
      { label: '1 small breast', grams: 120 },
      { label: '1 medium breast', grams: 170 },
      { label: '1 large breast', grams: 220 },
    ],
  },
  {
    id: 'meat_002', name: 'Ground Beef (85% lean, cooked)',
    category: 'Meat & Poultry',
    calories: 217, protein: 22, carbs: 0, fat: 13, fiber: 0, sugar: 0, sodium: 66,
    servingSizes: [
      { label: '4 oz patty', grams: 113 },
      { label: '8 oz patty', grams: 227 },
    ],
  },
  {
    id: 'meat_003', name: 'Salmon (Atlantic, cooked)',
    category: 'Meat & Poultry',
    calories: 208, protein: 25, carbs: 0, fat: 12, fiber: 0, sugar: 0, sodium: 59,
    servingSizes: [
      { label: '1 fillet (6 oz)', grams: 170 },
      { label: '1 fillet (8 oz)', grams: 227 },
    ],
  },
  {
    id: 'meat_004', name: 'Tuna (yellowfin, cooked)',
    category: 'Meat & Poultry',
    calories: 144, protein: 30, carbs: 0, fat: 1.4, fiber: 0, sugar: 0, sodium: 40,
    servingSizes: [
      { label: '1 fillet (6 oz)', grams: 170 },
      { label: '1 can (5 oz drained)', grams: 140 },
    ],
  },
  {
    id: 'meat_005', name: 'Turkey Breast (roasted)',
    category: 'Meat & Poultry',
    calories: 135, protein: 30, carbs: 0, fat: 1, fiber: 0, sugar: 0, sodium: 44,
    servingSizes: [
      { label: '1 slice (1 oz)', grams: 28 },
      { label: '3 slices (3 oz)', grams: 85 },
    ],
  },
  {
    id: 'meat_006', name: 'Egg (whole, large, boiled)',
    category: 'Meat & Poultry',
    calories: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, sugar: 1.1, sodium: 124,
    servingSizes: [
      { label: '1 large egg', grams: 50 },
      { label: '2 large eggs', grams: 100 },
      { label: 'egg whites only (1 large)', grams: 33 },
    ],
  },

  // ── GRAINS & CARBS ────────────────────────────────────────────────
  {
    id: 'carb_001', name: 'White Rice (cooked)',
    category: 'Grains & Carbs',
    calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, sugar: 0.1, sodium: 1,
    servingSizes: [
      { label: '1 cup cooked', grams: 186 },
      { label: '1/2 cup cooked', grams: 93 },
    ],
  },
  {
    id: 'carb_002', name: 'Brown Rice (cooked)',
    category: 'Grains & Carbs',
    calories: 123, protein: 2.7, carbs: 26, fat: 1, fiber: 1.8, sugar: 0.4, sodium: 4,
    servingSizes: [
      { label: '1 cup cooked', grams: 195 },
      { label: '1/2 cup cooked', grams: 98 },
    ],
  },
  {
    id: 'carb_003', name: 'Oats (rolled, dry)',
    category: 'Grains & Carbs',
    calories: 389, protein: 17, carbs: 66, fat: 7, fiber: 11, sugar: 0.7, sodium: 1,
    servingSizes: [
      { label: '1/2 cup dry', grams: 40 },
      { label: '1 cup dry', grams: 80 },
      { label: '1 cup cooked', grams: 200 },
    ],
  },
  {
    id: 'carb_004', name: 'Pasta (cooked, white)',
    category: 'Grains & Carbs',
    calories: 158, protein: 6, carbs: 31, fat: 1, fiber: 1.8, sugar: 0.6, sodium: 1,
    servingSizes: [
      { label: '1 cup cooked', grams: 140 },
      { label: '2 cups cooked', grams: 280 },
    ],
  },
  {
    id: 'carb_005', name: 'Sweet Potato (baked)',
    category: 'Grains & Carbs',
    calories: 90, protein: 1.9, carbs: 21, fat: 0.1, fiber: 3.4, sugar: 7.4, sodium: 46,
    servingSizes: [
      { label: '1 medium', grams: 114 },
      { label: '1 large', grams: 200 },
    ],
  },
  {
    id: 'carb_006', name: 'Bread (white, 1 slice)',
    category: 'Grains & Carbs',
    calories: 67, protein: 2, carbs: 13, fat: 1, fiber: 0.6, sugar: 2, sodium: 145,
    servingSizes: [
      { label: '1 slice', grams: 25 },
      { label: '2 slices', grams: 50 },
    ],
  },
  {
    id: 'carb_007', name: 'Potato (baked, with skin)',
    category: 'Grains & Carbs',
    calories: 93, protein: 2, carbs: 21, fat: 0.1, fiber: 2, sugar: 1, sodium: 6,
    servingSizes: [
      { label: '1 medium', grams: 170 },
      { label: '1 large', grams: 312 },
    ],
  },

  // ── VEGETABLES ────────────────────────────────────────────────────
  {
    id: 'veg_001', name: 'Broccoli (cooked)',
    category: 'Vegetables',
    calories: 35, protein: 2.4, carbs: 7, fat: 0.4, fiber: 3.8, sugar: 1.5, sodium: 64,
    servingSizes: [
      { label: '1 cup', grams: 156 },
      { label: '1 bunch', grams: 300 },
    ],
  },
  {
    id: 'veg_002', name: 'Spinach (cooked)',
    category: 'Vegetables',
    calories: 23, protein: 2.9, carbs: 3.7, fat: 0.3, fiber: 2.4, sugar: 0.4, sodium: 70,
    servingSizes: [
      { label: '1 cup cooked', grams: 180 },
      { label: '1 cup raw', grams: 30 },
    ],
  },
  {
    id: 'veg_003', name: 'Bell Pepper (red, raw)',
    category: 'Vegetables',
    calories: 31, protein: 1, carbs: 7.2, fat: 0.3, fiber: 2.1, sugar: 4.3, sodium: 4,
    servingSizes: [
      { label: '1 medium', grams: 120 },
    ],
  },
  {
    id: 'veg_004', name: 'Carrot (cooked)',
    category: 'Vegetables',
    calories: 36, protein: 0.8, carbs: 8.2, fat: 0.2, fiber: 2.3, sugar: 4.3, sodium: 65,
    servingSizes: [
      { label: '1 medium', grams: 61 },
      { label: '1 cup sliced', grams: 128 },
    ],
  },
  {
    id: 'veg_005', name: 'Avocado',
    category: 'Vegetables',
    calories: 160, protein: 2, carbs: 8.6, fat: 15, fiber: 7, sugar: 0.7, sodium: 7,
    servingSizes: [
      { label: '1/2 medium', grams: 100 },
      { label: '1 whole', grams: 200 },
    ],
  },

  // ── FRUITS ────────────────────────────────────────────────────────
  {
    id: 'fruit_001', name: 'Banana',
    category: 'Fruits',
    calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, sugar: 12, sodium: 1,
    servingSizes: [
      { label: '1 medium', grams: 118 },
      { label: '1 large', grams: 166 },
    ],
  },
  {
    id: 'fruit_002', name: 'Apple (with skin)',
    category: 'Fruits',
    calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, sugar: 9, sodium: 1,
    servingSizes: [
      { label: '1 medium', grams: 182 },
    ],
  },
  {
    id: 'fruit_003', name: 'Blueberries',
    category: 'Fruits',
    calories: 57, protein: 0.7, carbs: 14, fat: 0.3, fiber: 2.4, sugar: 10, sodium: 1,
    servingSizes: [
      { label: '1 cup', grams: 148 },
      { label: '1/2 cup', grams: 74 },
    ],
  },
  {
    id: 'fruit_004', name: 'Strawberries',
    category: 'Fruits',
    calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, fiber: 2, sugar: 4.4, sodium: 1,
    servingSizes: [
      { label: '1 cup', grams: 144 },
      { label: '1/2 cup', grams: 72 },
    ],
  },

  // ── DAIRY ─────────────────────────────────────────────────────────
  {
    id: 'dairy_001', name: 'Greek Yogurt (plain, nonfat)',
    category: 'Dairy',
    calories: 63, protein: 12, carbs: 3.6, fat: 0.4, fiber: 0, sugar: 3.2, sodium: 47,
    servingSizes: [
      { label: '1 cup (170g)', grams: 170 },
      { label: '6 oz container', grams: 170 },
      { label: '8 oz container', grams: 227 },
    ],
  },
  {
    id: 'dairy_002', name: 'Whole Milk',
    category: 'Dairy',
    calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0, sugar: 4.8, sodium: 41,
    servingSizes: [
      { label: '1 cup (240ml)', grams: 244 },
      { label: '16 oz', grams: 488 },
      { label: '1 gallon', grams: 3872 },
    ],
  },
  {
    id: 'dairy_003', name: 'Cottage Cheese (2%)',
    category: 'Dairy',
    calories: 98, protein: 11, carbs: 3.3, fat: 4.3, fiber: 0, sugar: 2.6, sodium: 286,
    servingSizes: [
      { label: '1/2 cup', grams: 113 },
      { label: '1 cup', grams: 226 },
    ],
  },
  {
    id: 'dairy_004', name: 'Cheddar Cheese',
    category: 'Dairy',
    calories: 403, protein: 25, carbs: 1.3, fat: 33, fiber: 0, sugar: 0.1, sodium: 621,
    servingSizes: [
      { label: '1 oz (28g)', grams: 28 },
      { label: '2 oz', grams: 56 },
    ],
  },
  {
    id: 'dairy_005', name: 'Whey Protein Powder',
    category: 'Dairy',
    calories: 340, protein: 80, carbs: 3, fat: 2.5, fiber: 0, sugar: 1, sodium: 150,
    servingSizes: [
      { label: '1 scoop (30g)', grams: 30 },
      { label: '2 scoops (60g)', grams: 60 },
    ],
  },

  // ── LEGUMES & NUTS ────────────────────────────────────────────────
  {
    id: 'nut_001', name: 'Almonds (raw)',
    category: 'Nuts & Seeds',
    calories: 579, protein: 21, carbs: 22, fat: 50, fiber: 12, sugar: 4.4, sodium: 1,
    servingSizes: [
      { label: '1 oz (23 nuts)', grams: 28 },
      { label: '1/4 cup', grams: 12 },
    ],
  },
  {
    id: 'nut_002', name: 'Peanut Butter',
    category: 'Nuts & Seeds',
    calories: 588, protein: 25, carbs: 20, fat: 50, fiber: 6, sugar: 8, sodium: 9,
    servingSizes: [
      { label: '1 tbsp (16g)', grams: 16 },
      { label: '2 tbsp', grams: 32 },
    ],
  },
  {
    id: 'nut_003', name: 'Lentils (cooked)',
    category: 'Legumes',
    calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 8, sugar: 1.2, sodium: 2,
    servingSizes: [
      { label: '1 cup', grams: 198 },
      { label: '1/2 cup', grams: 99 },
    ],
  },
  {
    id: 'nut_004', name: 'Black Beans (cooked)',
    category: 'Legumes',
    calories: 115, protein: 7.6, carbs: 21, fat: 0.5, fiber: 9, sugar: 0.4, sodium: 2,
    servingSizes: [
      { label: '1 cup', grams: 172 },
      { label: '1/2 cup', grams: 86 },
    ],
  },

  // ── OILS & FATS ───────────────────────────────────────────────────
  {
    id: 'fat_001', name: 'Olive Oil',
    category: 'Oils & Fats',
    calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0, sugar: 0, sodium: 2,
    servingSizes: [
      { label: '1 tbsp', grams: 14 },
      { label: '1 tsp', grams: 5 },
    ],
  },
  {
    id: 'fat_002', name: 'Butter',
    category: 'Oils & Fats',
    calories: 717, protein: 0.1, carbs: 0.1, fat: 81, fiber: 0, sugar: 0.1, sodium: 857,
    servingSizes: [
      { label: '1 tbsp', grams: 14 },
      { label: '1 cup', grams: 227 },
    ],
  },
  {
    id: 'fat_003', name: 'Coconut Oil',
    category: 'Oils & Fats',
    calories: 862, protein: 0, carbs: 0, fat: 100, fiber: 0, sugar: 0, sodium: 0,
    servingSizes: [
      { label: '1 tbsp', grams: 14 },
      { label: '1 tsp', grams: 5 },
    ],
  },
];

// ────────────────────────────────────────────────────────────────────────
// MACRO CALCULATIONS — science-based TDEE and target setting
// ────────────────────────────────────────────────────────────────────────

export type GoalSettings = {
  goal: 'bulk' | 'cut' | 'recomp' | 'maintain';
  proteinGramsPerKg: number;
  fatPercent: number;
  activityMultiplier: number;
};

// Harris-Benedict BMR
export function calculateBMR(weightKg: number, heightCm: number, age: number, gender: 'male' | 'female'): number {
  if (gender === 'male') {
    return 88.362 + (13.397 * weightKg) + (4.799 * heightCm) - (5.677 * age);
  }
  return 447.593 + (9.247 * weightKg) + (3.098 * heightCm) - (4.330 * age);
}

// Activity multipliers
export const ACTIVITY_MULTIPLIERS: Record<UserActivityLevel, number> = {
  'sedentary': 1.2,
  'light': 1.375,
  'moderate': 1.55,
  'active': 1.725,
  'very_active': 1.9,
};

export type UserActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';

export function calculateTDEE(bmr: number, activityMultiplier: number): number {
  return Math.round(bmr * activityMultiplier);
}

// Goal-based calorie targets
export function getCalorieTarget(tdee: number, goal: 'bulk' | 'cut' | 'recomp' | 'maintain'): number {
  switch (goal) {
    case 'bulk':
      return Math.round(tdee * 1.15); // 15% surplus
    case 'cut':
      return Math.round(tdee * 0.80); // 20% deficit
    case 'recomp':
      return Math.round(tdee * 0.90); // slight deficit
    case 'maintain':
      return tdee;
  }
}

// Calculate macros from goal settings
export function calculateMacros(
  targetCalories: number,
  goal: 'bulk' | 'cut' | 'recomp' | 'maintain',
  weightKg: number,
  proteinGramsPerKg: number
): { protein: number; carbs: number; fat: number } {
  const protein = Math.round(weightKg * proteinGramsPerKg);
  const proteinCal = protein * 4;

  // Fat: 0.7-1.0 g/kg
  const fatGrams = Math.round(weightKg * (goal === 'cut' ? 0.8 : 0.7));
  const fatCal = fatGrams * 9;

  const remaining = targetCalories - proteinCal - fatCal;
  const carbs = Math.max(0, Math.round(remaining / 4));

  return { protein, carbs, fat: fatGrams };
}

// Default macro ratios based on goal
export function getDefaultMacrosForGoal(goal: string): { protein: number; fatPct: number } {
  switch (goal) {
    case 'bulk':
      return { protein: 1.8, fatPct: 0.25 };
    case 'cut':
      return { protein: 2.3, fatPct: 0.25 };
    case 'recomp':
      return { protein: 2.2, fatPct: 0.30 };
    case 'maintain':
    default:
      return { protein: 1.6, fatPct: 0.30 };
  }
}

// ────────────────────────────────────────────────────────────────────────
// SPLIT TEMPLATES — predefined weekly plans
// ────────────────────────────────────────────────────────────────────────

export type SplitTemplate = {
  id: string;
  name: string;
  description: string;
  days: (SplitCategory | null)[]; // 7 days, null = rest
  minDaysPerWeek: number;
  recommendedFor: ('bulk' | 'cut' | 'recomp')[];
};

export const SPLIT_TEMPLATES: SplitTemplate[] = [
  {
    id: 'ppl_3day',
    name: 'Push / Pull / Legs (3-day)',
    description: 'Full-body coverage, 3 days/week. Each muscle group trained once.',
    days: [
      'push', 'pull', 'legs', // Mon Tue Wed
      null, // Thu rest
      'push', 'pull', 'legs', // Sat Sun — OR just train 3 days
    ],
    minDaysPerWeek: 3,
    recommendedFor: ['bulk', 'recomp'],
  },
  {
    id: 'ppl_6day',
    name: 'Push / Pull / Legs (6-day)',
    description: 'Train PPL twice per week. Best for hypertrophy — 2x frequency.',
    days: [
      'push', 'pull', 'legs',
      'push', 'pull', 'legs',
      null, // Sunday rest
    ],
    minDaysPerWeek: 6,
    recommendedFor: ['bulk', 'recomp'],
  },
  {
    id: 'upper_lower',
    name: 'Upper / Lower (4-day)',
    description: 'Upper body and lower body split. Great for intermediates.',
    days: [
      'upper', 'lower', null,
      'upper', 'lower', null, null,
    ],
    minDaysPerWeek: 4,
    recommendedFor: ['bulk', 'cut', 'recomp'],
  },
  {
    id: 'full_body',
    name: 'Full Body (3-day)',
    description: 'Full body each session. Ideal for beginners — 3 days/week.',
    days: [
      'full_body', null,
      'full_body', null,
      'full_body', null, null,
    ],
    minDaysPerWeek: 3,
    recommendedFor: ['bulk', 'cut', 'recomp'],
  },
  {
    id: 'bro_split',
    name: 'Traditional Bro Split (5-day)',
    description: 'One muscle group per day. Classic bodybuilding approach.',
    days: [
      'chest', null,
      'back', null,
      'legs', null,
      'shoulders', null,
      'arms', null, null,
    ],
    minDaysPerWeek: 5,
    recommendedFor: ['bulk'],
  },
  {
    id: 'push_pull_abs',
    name: 'Push / Pull / Cardio / Abs (4-day)',
    description: 'Balanced split with dedicated cardio and abs days.',
    days: [
      'push', 'pull', null,
      'legs', 'cardio', null, null,
    ],
    minDaysPerWeek: 4,
    recommendedFor: ['cut', 'recomp'],
  },
  {
    id: 'hiit_cardio',
    name: 'Cardio / HIIT Focused (3-day)',
    description: 'Fat loss focused. HIIT + steady-state cardio with light resistance.',
    days: [
      'cardio', null,
      'cardio', null,
      'cardio', null, null,
    ],
    minDaysPerWeek: 3,
    recommendedFor: ['cut'],
  },
  {
    id: 'arms_specialized',
    name: 'Arm Focused (2-day)',
    description: 'Dedicated arm days with supporting push/pull.',
    days: [
      'push', 'pull', null, null, null, null, null,
    ],
    minDaysPerWeek: 2,
    recommendedFor: ['bulk'],
  },
  {
    id: 'abs_core_only',
    name: 'Core / Abs Specialist (2-day)',
    description: 'Dedicated core training days, add on top of your normal split.',
    days: [
      'abs', null, null, null, null, null, null,
    ],
    minDaysPerWeek: 1,
    recommendedFor: ['bulk', 'cut', 'recomp'],
  },
  {
    id: 'flexible_custom',
    name: 'Custom (Pick Your Days)',
    description: 'Build your own weekly plan. Choose any categories for any days.',
    days: [
      null, null, null, null, null, null, null,
    ],
    minDaysPerWeek: 1,
    recommendedFor: ['bulk', 'cut', 'recomp'],
  },
];

export function getSplitName(category: SplitCategory): string {
  const names: Record<SplitCategory, string> = {
    'push': 'Push (Chest, Shoulders, Triceps)',
    'pull': 'Pull (Back, Biceps, Rear Delts)',
    'legs': 'Legs (Quads, Hamstrings, Glutes, Calves)',
    'upper': 'Upper Body',
    'lower': 'Lower Body',
    'core': 'Core',
    'arms': 'Arms',
    'shoulders': 'Shoulders',
    'cardio': 'Cardio / HIIT',
    'abs': 'Abs / Core',
    'full_body': 'Full Body',
    'rest': 'Rest Day',
  };
  return names[category] || category;
}
