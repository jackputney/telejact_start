'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { GlassCard } from '@/components/ui/card'
import { Calculator, Weight, RotateCcw } from 'lucide-react'
import { formatNumber } from '@/lib/utils'

export default function DashboardOneRepMaxPage() {
  const [exercise, setExercise] = useState('')
  const [weight, setWeight] = useState('')
  const [reps, setReps] = useState('')
  const [results, setResults] = useState<{
    epley: number
    brzycki: number
    lombardi: number
    average: number
  } | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleCalculate = async () => {
    const weightNum = parseFloat(weight)
    const repsNum = parseInt(reps)

    if (weightNum > 0 && repsNum > 0 && repsNum <= 20) {
      setIsLoading(true)
      try {
        const response = await fetch('/api/calc/1rm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ weight: weightNum, reps: repsNum }),
        })
        
        if (response.ok) {
          const data = await response.json()
          setResults(data)
        }
      } catch (error) {
        console.error('Error calculating 1RM:', error)
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleReset = () => {
    setExercise('')
    setWeight('')
    setReps('')
    setResults(null)
  }

  const exerciseOptions = [
    // Big 3 Powerlifting
    'Squat',
    'Bench Press', 
    'Deadlift',
    
    // Squat Variations
    'Front Squat',
    'Back Squat',
    'Bulgarian Split Squat',
    'Overhead Squat',
    'Box Squat',
    
    // Bench Press Variations
    'Incline Bench Press',
    'Decline Bench Press',
    'Dumbbell Bench Press',
    'Incline Dumbbell Press',
    'Close-Grip Bench Press',
    
    // Deadlift Variations
    'Romanian Deadlift',
    'Sumo Deadlift',
    'Trap Bar Deadlift',
    'Stiff Leg Deadlift',
    'Deficit Deadlift',
    
    // Overhead Pressing
    'Overhead Press',
    'Military Press',
    'Push Press',
    'Seated Dumbbell Press',
    'Dumbbell Shoulder Press',
    'Arnold Press',
    
    // Rowing Movements
    'Barbell Row',
    'Bent-Over Row',
    'T-Bar Row',
    'Dumbbell Row',
    'Seated Cable Row',
    'Chest Supported Row',
    
    // Vertical Pulling
    'Pull-ups',
    'Chin-ups',
    'Weighted Pull-ups',
    'Lat Pulldown',
    'Wide-Grip Pull-ups',
    
    // Dips & Arms
    'Dips',
    'Weighted Dips',
    'Tricep Dips',
    
    // Olympic Lifts
    'Clean & Jerk',
    'Snatch',
    'Power Clean',
    'Hang Clean',
    
    // Other Compound Movements
    'Thruster',
    'Push-up',
    'Handstand Push-up',
    
    'Other'
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-4xl font-bold gradient-text mb-4">One-Rep Max Calculator</h1>
        <p className="text-xl text-gray-300">
          Calculate your estimated 1RM using proven formulas to optimize your training loads.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <GlassCard className="p-8">
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <Weight className="mr-3 h-6 w-6 text-blue-400" />
            Enter Your Lift Data
          </h2>
          
          <div className="space-y-6">
            <div>
              <Label className="text-white text-lg">Exercise</Label>
              <Select onValueChange={setExercise} value={exercise}>
                <SelectTrigger className="mt-2 text-lg py-6">
                  <SelectValue placeholder="Select exercise" />
                </SelectTrigger>
                <SelectContent>
                  {exerciseOptions.map((exerciseOption) => (
                    <SelectItem key={exerciseOption} value={exerciseOption}>
                      {exerciseOption}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="weight" className="text-white text-lg">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g., 100"
                className="text-lg py-6 mt-2"
                step="0.5"
                min="0"
              />
            </div>
            
            <div>
              <Label htmlFor="reps" className="text-white text-lg">Reps Performed</Label>
              <Input
                id="reps"
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                placeholder="e.g., 5"
                className="text-lg py-6 mt-2"
                min="1"
                max="20"
              />
            </div>
            
            <div className="flex gap-4">
              <Button 
                onClick={handleCalculate}
                variant="glow" 
                className="flex-1 py-6 text-lg"
                disabled={!exercise || !weight || !reps || isLoading}
              >
                {isLoading ? 'Calculating...' : 'Calculate 1RM'}
              </Button>
              
              <Button 
                onClick={handleReset}
                variant="glass" 
                size="lg"
                className="px-6"
              >
                <RotateCcw className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </GlassCard>

        {/* Results */}
        <GlassCard className="p-8 h-full">
          <h2 className="text-2xl font-semibold text-white mb-6">Results</h2>
          
          {results ? (
            <div className="space-y-6">
                                <div className="text-center p-6 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl border border-blue-400/30">
                    <p className="text-blue-300 text-sm uppercase tracking-wide mb-1">Recommended 1RM</p>
                    <p className="text-cyan-300 text-lg font-semibold mb-2">{exercise}</p>
                    <p className="text-4xl font-bold text-white">{formatNumber(results.average)} kg</p>
                    <p className="text-gray-300 text-sm mt-2">Average of all formulas</p>
                  </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 glass rounded-lg">
                  <span className="text-gray-300">Epley Formula</span>
                  <span className="text-white font-semibold">{formatNumber(results.epley)} kg</span>
                </div>
                
                <div className="flex justify-between items-center p-4 glass rounded-lg">
                  <span className="text-gray-300">Brzycki Formula</span>
                  <span className="text-white font-semibold">{formatNumber(results.brzycki)} kg</span>
                </div>
                
                <div className="flex justify-between items-center p-4 glass rounded-lg">
                  <span className="text-gray-300">Lombardi Formula</span>
                  <span className="text-white font-semibold">{formatNumber(results.lombardi)} kg</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Calculator className="h-16 w-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400">Enter weight and reps to calculate your 1RM</p>
            </div>
          )}
        </GlassCard>
      </div>
    </motion.div>
  )
}
