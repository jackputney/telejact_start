'use client'

import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/card'
import { 
  TrendingUp, 
  Dumbbell, 
  Target, 
  Brain,
  Calendar,
  Award,
  Flame,
  Activity
} from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function DashboardPage() {
  const { data: session } = useSession()

  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={staggerContainer}
      className="space-y-8"
    >
      {/* Welcome Header */}
      <motion.div variants={fadeInUp}>
        <h1 className="text-4xl font-bold gradient-text mb-2">
          Welcome to TeleJact, {session?.user?.name}!
        </h1>
        <p className="text-xl text-gray-300">
          Your AI fitness revolution starts here. Ready to transform your training?
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={fadeInUp}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GlassCard className="p-6 text-center hover-lift">
            <Award className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
            <p className="text-2xl font-bold text-white">---</p>
            <p className="text-gray-300 text-sm">Current 1RM</p>
          </GlassCard>
          
          <GlassCard className="p-6 text-center hover-lift">
            <Flame className="h-8 w-8 text-orange-400 mx-auto mb-3" />
            <p className="text-2xl font-bold text-white">---</p>
            <p className="text-gray-300 text-sm">Daily Calories</p>
          </GlassCard>
          
          <GlassCard className="p-6 text-center hover-lift">
            <TrendingUp className="h-8 w-8 text-green-400 mx-auto mb-3" />
            <p className="text-2xl font-bold text-white">---</p>
            <p className="text-gray-300 text-sm">Weekly Trend</p>
          </GlassCard>
          
          <GlassCard className="p-6 text-center hover-lift">
            <Activity className="h-8 w-8 text-blue-400 mx-auto mb-3" />
            <p className="text-2xl font-bold text-white">---</p>
            <p className="text-gray-300 text-sm">Workouts This Week</p>
          </GlassCard>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={fadeInUp}>
        <h2 className="text-2xl font-semibold text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <GlassCard className="p-6 text-center hover-lift group">
            <Dumbbell className="h-12 w-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold text-white mb-3">Log Workout</h3>
            <p className="text-gray-300 mb-4">Record your latest training session</p>
            <Link href="/dashboard/workouts/new">
              <Button variant="glow" className="w-full">Start Logging</Button>
            </Link>
          </GlassCard>
          
          <GlassCard className="p-6 text-center hover-lift group">
            <Brain className="h-12 w-12 text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold text-white mb-3">AI Coach</h3>
            <p className="text-gray-300 mb-4">Get your next optimized workout</p>
            <Link href="/dashboard/ai-coach">
              <Button variant="glow" className="w-full">Ask AI Coach</Button>
            </Link>
          </GlassCard>
          
          <GlassCard className="p-6 text-center hover-lift group">
            <Target className="h-12 w-12 text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold text-white mb-3">Calculators</h3>
            <p className="text-gray-300 mb-4">Calculate 1RM and macros</p>
            <Link href="/dashboard/calculators">
              <Button variant="glow" className="w-full">Open Tools</Button>
            </Link>
          </GlassCard>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div variants={fadeInUp}>
        <h2 className="text-2xl font-semibold text-white mb-6">Recent Activity</h2>
        <GlassCard className="p-8">
          <div className="text-center py-12">
            <Calendar className="h-16 w-16 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No recent workouts found</p>
            <p className="text-gray-500">Start logging your workouts to see your progress here!</p>
            <Link href="/dashboard/workouts/new" className="inline-block mt-4">
              <Button variant="glass">Log Your First Workout</Button>
            </Link>
          </div>
        </GlassCard>
      </motion.div>

      {/* Progress Overview */}
      <motion.div variants={fadeInUp}>
        <h2 className="text-2xl font-semibold text-white mb-6">Progress Overview</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <TrendingUp className="mr-3 h-6 w-6 text-blue-400" />
              Strength Progress
            </h3>
            <div className="text-center py-8">
              <p className="text-gray-400">Complete your first workout to track strength gains</p>
            </div>
          </GlassCard>
          
          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <Activity className="mr-3 h-6 w-6 text-green-400" />
              Training Volume
            </h3>
            <div className="text-center py-8">
              <p className="text-gray-400">Weekly volume will appear after logging workouts</p>
            </div>
          </GlassCard>
        </div>
      </motion.div>
    </motion.div>
  )
}
