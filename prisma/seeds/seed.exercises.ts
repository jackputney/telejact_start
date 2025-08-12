import { PrismaClient, ExerciseType, MuscleGroup } from '@prisma/client'

const prisma = new PrismaClient()

const exercises = [
  // Chest - Compound
  {
    name: "Barbell Bench Press",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.CHEST, MuscleGroup.SHOULDERS, MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Lie flat on bench, grip bar slightly wider than shoulders, lower to chest, press up explosively."
  },
  {
    name: "Dumbbell Bench Press",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.CHEST, MuscleGroup.SHOULDERS, MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Lie on bench with dumbbells, lower with control, press up squeezing chest."
  },
  {
    name: "Incline Barbell Press",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.CHEST, MuscleGroup.SHOULDERS],
    isBodyweight: false,
    instructions: "Set bench to 30-45 degrees, press bar from upper chest to arms extended."
  },
  {
    name: "Dips",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.CHEST, MuscleGroup.ARMS],
    isBodyweight: true,
    instructions: "Grip parallel bars, lower body until shoulders below elbows, press up."
  },
  
  // Chest - Isolation
  {
    name: "Dumbbell Flyes",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.CHEST],
    isBodyweight: false,
    instructions: "Lie on bench, arms extended with slight bend, lower dumbbells in arc, squeeze chest up."
  },
  {
    name: "Cable Flyes",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.CHEST],
    isBodyweight: false,
    instructions: "Set cables at chest height, step forward, bring hands together in front of chest."
  },
  
  // Back - Compound
  {
    name: "Deadlift",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.BACK, MuscleGroup.LEGS],
    isBodyweight: false,
    instructions: "Feet hip-width, grip bar, keep back straight, drive through heels to stand tall."
  },
  {
    name: "Pull-ups",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.BACK, MuscleGroup.ARMS],
    isBodyweight: true,
    instructions: "Hang from bar with overhand grip, pull body up until chin over bar."
  },
  {
    name: "Chin-ups",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.BACK, MuscleGroup.ARMS],
    isBodyweight: true,
    instructions: "Hang from bar with underhand grip, pull up focusing on biceps and lats."
  },
  {
    name: "Barbell Rows",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.BACK, MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Bend over with bar, keep back straight, pull bar to lower chest/upper abdomen."
  },
  {
    name: "T-Bar Rows",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.BACK, MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Straddle T-bar, bend over, pull handle to chest squeezing shoulder blades."
  },
  
  // Back - Isolation
  {
    name: "Lat Pulldowns",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.BACK],
    isBodyweight: false,
    instructions: "Sit at lat machine, pull bar to upper chest, squeeze lats at bottom."
  },
  {
    name: "Cable Rows",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.BACK],
    isBodyweight: false,
    instructions: "Sit at cable row, pull handle to abdomen, squeeze shoulder blades together."
  },
  
  // Shoulders - Compound
  {
    name: "Overhead Press",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.SHOULDERS, MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Stand with bar at shoulders, press overhead keeping core tight."
  },
  {
    name: "Dumbbell Shoulder Press",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.SHOULDERS, MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Sit or stand, press dumbbells from shoulder height to overhead."
  },
  
  // Shoulders - Isolation
  {
    name: "Lateral Raises",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.SHOULDERS],
    isBodyweight: false,
    instructions: "Hold dumbbells at sides, raise arms to shoulder height keeping slight bend."
  },
  {
    name: "Rear Delt Flyes",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.SHOULDERS],
    isBodyweight: false,
    instructions: "Bend over, arms extended, raise dumbbells out to sides squeezing rear delts."
  },
  {
    name: "Front Raises",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.SHOULDERS],
    isBodyweight: false,
    instructions: "Hold dumbbell, raise arm straight up to shoulder height in front of body."
  },
  
  // Arms - Isolation
  {
    name: "Barbell Curls",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Stand with barbell, curl up squeezing biceps, lower with control."
  },
  {
    name: "Dumbbell Curls",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Alternate or simultaneous curls, focus on bicep contraction."
  },
  {
    name: "Hammer Curls",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Hold dumbbells with neutral grip, curl up keeping palms facing each other."
  },
  {
    name: "Tricep Pushdowns",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.ARMS],
    isBodyweight: false,
    instructions: "Use cable machine, keep elbows at sides, push handle down extending arms."
  },
  {
    name: "Close-Grip Bench Press",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.ARMS, MuscleGroup.CHEST],
    isBodyweight: false,
    instructions: "Narrow grip on barbell, focus on tricep extension during press."
  },
  
  // Legs - Compound
  {
    name: "Squat",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.LEGS],
    isBodyweight: false,
    instructions: "Bar on back, feet shoulder-width, squat down until thighs parallel, drive up."
  },
  {
    name: "Front Squat",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.LEGS, MuscleGroup.CORE],
    isBodyweight: false,
    instructions: "Bar across front shoulders, squat keeping torso upright, drive through heels."
  },
  {
    name: "Bulgarian Split Squats",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.LEGS],
    isBodyweight: true,
    instructions: "Rear foot elevated, lunge down on front leg, drive up through front heel."
  },
  {
    name: "Romanian Deadlift",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.LEGS, MuscleGroup.BACK],
    isBodyweight: false,
    instructions: "Hold barbell, push hips back, lower bar along legs, feel hamstring stretch."
  },
  {
    name: "Walking Lunges",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.LEGS],
    isBodyweight: true,
    instructions: "Step forward into lunge, drive up and step forward with other leg."
  },
  
  // Legs - Isolation
  {
    name: "Leg Press",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.LEGS],
    isBodyweight: false,
    instructions: "Sit in machine, feet on platform, lower knees to chest, press up."
  },
  {
    name: "Leg Curls",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.LEGS],
    isBodyweight: false,
    instructions: "Lie prone on machine, curl heels toward glutes squeezing hamstrings."
  },
  {
    name: "Leg Extensions",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.LEGS],
    isBodyweight: false,
    instructions: "Sit in machine, extend legs straightening knees, squeeze quadriceps."
  },
  {
    name: "Calf Raises",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.LEGS],
    isBodyweight: false,
    instructions: "Stand on platform, rise up on toes squeezing calves, lower slowly."
  },
  
  // Core
  {
    name: "Plank",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.CORE],
    isBodyweight: true,
    instructions: "Hold straight line from head to heels, engage core throughout."
  },
  {
    name: "Russian Twists",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.CORE],
    isBodyweight: true,
    instructions: "Sit with knees up, lean back slightly, rotate torso side to side."
  },
  {
    name: "Hanging Knee Raises",
    type: ExerciseType.ISOLATION,
    groups: [MuscleGroup.CORE],
    isBodyweight: true,
    instructions: "Hang from bar, raise knees to chest controlling the movement."
  },
  {
    name: "Mountain Climbers",
    type: ExerciseType.COMPOUND,
    groups: [MuscleGroup.CORE, MuscleGroup.FULLBODY],
    isBodyweight: true,
    instructions: "Plank position, alternate bringing knees to chest rapidly."
  }
]

async function main() {
  console.log('Seeding exercises...')
  
  for (const exercise of exercises) {
    await prisma.exercise.upsert({
      where: { name: exercise.name },
      update: {},
      create: exercise,
    })
  }
  
  console.log(`Successfully seeded ${exercises.length} exercises.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
