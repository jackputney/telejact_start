'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Brain, Sparkles } from 'lucide-react'

export default function AICoachPage() {
  const [loading, setLoading] = useState(false)
  const [plan, setPlan] = useState<any>(null)

  const generate = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/ai/adapt', { method: 'POST' })
      const data = await res.json()
      if (res.ok) setPlan(data.plan)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div className="flex items-center gap-2">
        <Brain className="h-7 w-7 text-purple-400"/>
        <h1 className="text-3xl font-bold gradient-text">AI Coach</h1>
      </div>
      <p className="text-gray-300">Generate an adaptive session based on your recent training.</p>

      <GlassCard className="p-6 space-y-4">
        <Button variant="glow" onClick={generate} disabled={loading}>
          <Sparkles className="h-4 w-4 mr-2"/>
          {loading ? 'Generating...' : 'Generate Next Workout'}
        </Button>

        {plan && (
          <div className="space-y-3">
            <h2 className="text-white text-xl">{plan.title}</h2>
            <p className="text-gray-300">{plan.notes}</p>
            <div className="space-y-2">
              {plan.exercises.map((e: any, i: number) => (
                <div key={i} className="glass p-3 rounded-lg flex justify-between">
                  <span className="text-white">{e.name}</span>
                  <span className="text-gray-300">{e.sets} x {e.reps} @ RPE {e.rpe}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </GlassCard>
    </motion.div>
  )
}

