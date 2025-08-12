// AI Context utilities - fetching user data for AI coaching decisions
import { prisma } from "./db";

export async function getAIContext(userId: string) {
  // Be defensive: if Prisma client is out of date, fall back to safe defaults
  const [profile, workouts, progress, maxes] = await Promise.all([
    prisma?.trainingProfile?.findUnique?.({ where: { userId }, include: { user: true } }) as any,
    prisma?.workout?.findMany?.({
      where: { userId },
      include: { entries: { include: { exercise: true }, orderBy: { setNumber: 'asc' } } },
      orderBy: { date: 'desc' },
      take: 4,
    }) as any,
    prisma?.progressSample?.findMany?.({ where: { userId }, orderBy: { date: 'desc' }, take: 1 }) as any,
    prisma?.maxRecord?.findMany?.({ where: { userId }, include: { exercise: true }, orderBy: { date: 'desc' }, take: 6 }) as any,
  ])

  const cardio = (await (prisma as any)?.cardioSession?.findMany?.({ where: { userId }, orderBy: { date: 'desc' }, take: 3 })) ?? []

  // Compute weekly volume and RPE from last 7 days
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const lastWeek = (await prisma?.workout?.findMany?.({
    where: { 
      userId, 
      date: { gte: weekAgo } 
    },
    include: { entries: true }
  })) ?? [];
  
  const weeklyVolume = lastWeek.reduce((sum, workout) => sum + workout.totalVolume, 0);
  const rpes = lastWeek.flatMap(w => 
    w.entries.map(e => e.rpe).filter((rpe): rpe is number => rpe !== null)
  );
  const avgRpe = rpes.length ? rpes.reduce((a, b) => a + b, 0) / rpes.length : null;

  // Get muscle group frequency for the last 2 weeks
  const twoWeeksAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
  const recentWorkouts = (await prisma?.workout?.findMany?.({
    where: { 
      userId, 
      date: { gte: twoWeeksAgo } 
    },
    orderBy: { date: 'desc' }
  })) ?? [];

  return { 
    profile, 
    workouts, 
    cardio, 
    progress: (progress && progress[0]) ?? null, 
    maxes: maxes ?? [], 
    weekly: { 
      volume: weeklyVolume, 
      avgRpe 
    },
    recentWorkouts
  };
}

export type AIContextType = Awaited<ReturnType<typeof getAIContext>>;
