'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/card'
import { Calculator, Target, ArrowRight } from 'lucide-react'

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

export default function CalculatorsPage() {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={staggerContainer}
      className="space-y-8"
    >
      <motion.div variants={fadeInUp}>
        <h1 className="text-4xl font-bold gradient-text mb-4">Calculators</h1>
        <p className="text-xl text-gray-300">
          Powerful tools to optimize your training and nutrition with precision.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
        <motion.div variants={fadeInUp}>
          <GlassCard className="p-8 text-center hover-lift group">
            <Calculator className="h-16 w-16 text-blue-400 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-2xl font-semibold text-white mb-4">1RM Calculator</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Calculate your estimated one-rep max using multiple proven formulas. 
              Essential for programming and tracking strength progress.
            </p>
            <Link href="/dashboard/calculators/one-rep-max">
              <Button variant="glow" className="w-full group">
                Calculate 1RM
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </GlassCard>
        </motion.div>
        
        <motion.div variants={fadeInUp}>
          <GlassCard className="p-8 text-center hover-lift group">
            <Target className="h-16 w-16 text-purple-400 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-2xl font-semibold text-white mb-4">Macro Calculator</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Get precise calorie and macronutrient targets based on your goals, 
              activity level, and body composition.
            </p>
            <Link href="/dashboard/calculators/calories">
              <Button variant="glow" className="w-full group">
                Calculate Macros
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  )
}
