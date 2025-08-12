// Calculation utilities for fitness metrics

export function calculateEpley1RM(weight: number, reps: number): number {
  if (reps === 1) return weight;
  return weight * (1 + reps / 30);
}

export function calculateBrzycki1RM(weight: number, reps: number): number {
  if (reps === 1) return weight;
  return weight * (36 / (37 - reps));
}

export function calculateLombardi1RM(weight: number, reps: number): number {
  if (reps === 1) return weight;
  return weight * Math.pow(reps, 0.1);
}

export function estimate1RM(weight: number, reps: number): number {
  const epley = calculateEpley1RM(weight, reps);
  const brzycki = calculateBrzycki1RM(weight, reps);
  const lombardi = calculateLombardi1RM(weight, reps);
  
  return (epley + brzycki + lombardi) / 3;
}

export interface CalorieCalculationParams {
  sex: 'male' | 'female' | 'other';
  weightKg: number;
  heightCm: number;
  age: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'high' | 'athlete';
  goal: 'cut' | 'recomp' | 'bulk';
}

export function calculateBMR(sex: string, weightKg: number, heightCm: number, age: number): number {
  // Mifflin-St Jeor Equation
  const baseBMR = 10 * weightKg + 6.25 * heightCm - 5 * age;
  
  if (sex === 'male') {
    return baseBMR + 5;
  } else {
    return baseBMR - 161;
  }
}

export function getActivityMultiplier(activityLevel: string): number {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    high: 1.725,
    athlete: 1.9
  };
  
  return multipliers[activityLevel as keyof typeof multipliers] || 1.2;
}

export function calculateCalories(params: CalorieCalculationParams) {
  const bmr = calculateBMR(params.sex, params.weightKg, params.heightCm, params.age);
  const maintenanceCalories = bmr * getActivityMultiplier(params.activityLevel);
  
  let adjustedCalories = maintenanceCalories;
  
  // Adjust based on goal
  switch (params.goal) {
    case 'cut':
      adjustedCalories = maintenanceCalories * 0.8; // 20% deficit
      break;
    case 'recomp':
      adjustedCalories = maintenanceCalories; // Maintenance
      break;
    case 'bulk':
      adjustedCalories = maintenanceCalories * 1.15; // 15% surplus
      break;
  }
  
  // Calculate macros
  const proteinG = params.weightKg * 2.2; // 2.2g per kg
  const fatG = (adjustedCalories * 0.25) / 9; // 25% of calories from fat
  const carbsG = (adjustedCalories - (proteinG * 4) - (fatG * 9)) / 4; // Remaining from carbs
  
  return {
    maintenanceCalories: Math.round(maintenanceCalories),
    adjustedCalories: Math.round(adjustedCalories),
    proteinG: Math.round(proteinG),
    fatG: Math.round(fatG),
    carbsG: Math.round(carbsG)
  };
}
