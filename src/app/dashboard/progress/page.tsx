'use client'
import useSWR from 'swr'
import { GlassCard } from '@/components/ui/card'
import { motion } from 'framer-motion'

const fetcher = (url: string) => fetch(url).then(r=>r.json())

export default function ProgressPage() {
  const { data } = useSWR('/api/progress', fetcher)
  const weights = data?.weights ?? []
  const volumeByWeek = data?.volumeByWeek ?? []

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Progress</h1>
        <p className="text-gray-300">Weight trend and weekly training volume.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h2 className="text-white text-xl mb-4">Weight Over Time</h2>
          <div className="text-gray-400 text-sm">{weights.length ? `${weights.length} samples` : 'No data yet'}</div>
        </GlassCard>

        <GlassCard className="p-6">
          <h2 className="text-white text-xl mb-4">Weekly Training Volume</h2>
          <div className="text-gray-400 text-sm">{volumeByWeek.length ? `${volumeByWeek.length} weeks` : 'No data yet'}</div>
        </GlassCard>
      </div>
    </motion.div>
  )
}

