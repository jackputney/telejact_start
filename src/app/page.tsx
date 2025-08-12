'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/card'
import { Navbar } from '@/components/layout/navbar'
import { 
  Brain, 
  Target, 
  TrendingUp, 
  Dumbbell, 
  Calculator, 
  BarChart3,
  Zap,
  Shield,
  Users
} from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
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

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold leading-tight"
            >
              <span className="gradient-text">TeleJact</span>
              <br />
              <span className="text-white">AI Fitness Revolution</span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              Transform your training with intelligent AI that adapts to your progress, 
              optimizes your workouts, and accelerates your results like never before.
            </motion.p>
            
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/auth/signup">
                <Button variant="glow" size="lg" className="text-lg px-8 py-6">
                  Start Your Journey
                  <Zap className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#calculators">
                <Button variant="glass" size="lg" className="text-lg px-8 py-6">
                  Try Calculators
                  <Calculator className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl font-bold gradient-text mb-6"
            >
              Intelligent Training Features
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Every feature designed to maximize your potential with cutting-edge AI technology
            </motion.p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "AI Coach",
                description: "Personalized workout plans that adapt to your progress, RPE feedback, and recovery patterns."
              },
              {
                icon: Target,
                title: "Smart Calculators",
                description: "Precise 1RM estimates and macro calculations tailored to your physique goals."
              },
              {
                icon: TrendingUp,
                title: "Progress Analytics",
                description: "Deep insights into your strength trends, volume progression, and performance metrics."
              },
              {
                icon: Dumbbell,
                title: "Workout Logger",
                description: "Effortless exercise tracking with automatic volume and intensity calculations."
              },
              {
                icon: BarChart3,
                title: "Performance Tracking",
                description: "Comprehensive charts showing strength gains, body composition, and training load."
              },
              {
                icon: Shield,
                title: "Injury Prevention",
                description: "AI monitors fatigue patterns and suggests deloads to keep you training safely."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <GlassCard className="h-full p-8 text-center group-hover:neon-glow transition-all duration-500">
                  <feature.icon className="h-12 w-12 text-blue-400 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Calculators Preview */}
      <section id="calculators" className="py-20 px-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl font-bold gradient-text mb-6"
            >
              Quick Access Tools
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Get instant calculations without signing up - see the power of our platform
            </motion.p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div variants={fadeInUp}>
              <GlassCard className="p-8 text-center hover-lift">
                <Calculator className="h-16 w-16 text-blue-400 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold text-white mb-4">1RM Calculator</h3>
                <p className="text-gray-300 mb-6">
                  Calculate your estimated one-rep max using multiple proven formulas
                </p>
                <Link href="/calculators/one-rep-max">
                  <Button variant="glow" className="w-full">
                    Calculate Now
                  </Button>
                </Link>
              </GlassCard>
            </motion.div>
            
            <motion.div variants={fadeInUp}>
              <GlassCard className="p-8 text-center hover-lift">
                <Target className="h-16 w-16 text-purple-400 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold text-white mb-4">Macro Calculator</h3>
                <p className="text-gray-300 mb-6">
                  Get precise calorie and macronutrient targets for your physique goals
                </p>
                <Link href="/calculators/calories">
                  <Button variant="glow" className="w-full">
                    Calculate Now
                  </Button>
                </Link>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-white"
            >
              Ready to Transform Your Training?
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Join thousands of athletes already using AI to break through plateaus 
              and achieve their strongest selves.
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/auth/signup">
                <Button variant="glow" size="lg" className="text-lg px-12 py-6">
                  Start Free Trial
                  <Users className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 TeleJact. AI-powered fitness revolution.</p>
        </div>
      </footer>
    </div>
  )
}
