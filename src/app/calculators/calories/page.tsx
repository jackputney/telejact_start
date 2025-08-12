'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { GlassCard } from '@/components/ui/card'
import { Navbar } from '@/components/layout/navbar'
import { Target, RotateCcw, Activity, Utensils } from 'lucide-react'
import { calculateCalories, CalorieCalculationParams } from '@/lib/calc'

export default function CaloriesPage() {
  const [params, setParams] = useState<Partial<CalorieCalculationParams>>({})
  const [results, setResults] = useState<ReturnType<typeof calculateCalories> | null>(null)

  const handleCalculate = () => {
    const { sex, weightKg, heightCm, age, activityLevel, goal } = params
    
    if (sex && weightKg && heightCm && age && activityLevel && goal) {
      const calculationParams: CalorieCalculationParams = {
        sex: sex as 'male' | 'female' | 'other',
        weightKg,
        heightCm,
        age,
        activityLevel: activityLevel as any,
        goal: goal as any
      }
      
      const result = calculateCalories(calculationParams)
      setResults(result)
    }
  }

  const handleReset = () => {
    setParams({})
    setResults(null)
  }

  const updateParam = (key: keyof CalorieCalculationParams, value: any) => {
    setParams(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Target className="h-16 w-16 text-purple-400 mx-auto mb-6" />
            <h1 className="text-4xl font-bold gradient-text mb-4">Macro Calculator</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Get precise calorie and macronutrient targets based on your goals and activity level.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Input Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <GlassCard className="p-8">
                <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
                  <Activity className="mr-3 h-6 w-6 text-purple-400" />
                  Personal Information
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-white text-lg">Sex</Label>
                    <Select onValueChange={(value) => updateParam('sex', value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select sex" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="age" className="text-white text-lg">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="e.g., 25"
                      className="mt-2"
                      min="15"
                      max="80"
                      onChange={(e) => updateParam('age', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="weight" className="text-white text-lg">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="e.g., 70"
                      className="mt-2"
                      step="0.1"
                      min="30"
                      onChange={(e) => updateParam('weightKg', parseFloat(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="height" className="text-white text-lg">Height (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      placeholder="e.g., 175"
                      className="mt-2"
                      min="120"
                      max="220"
                      onChange={(e) => updateParam('heightCm', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <Label className="text-white text-lg">Activity Level</Label>
                    <Select onValueChange={(value) => updateParam('activityLevel', value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select activity level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sedentary">Sedentary (desk job, no exercise)</SelectItem>
                        <SelectItem value="light">Light (1-3 days/week exercise)</SelectItem>
                        <SelectItem value="moderate">Moderate (3-5 days/week)</SelectItem>
                        <SelectItem value="high">High (6-7 days/week)</SelectItem>
                        <SelectItem value="athlete">Athlete (2x/day or intense)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-white text-lg">Goal</Label>
                    <Select onValueChange={(value) => updateParam('goal', value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select goal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cut">Cut (lose fat)</SelectItem>
                        <SelectItem value="recomp">Recomp (maintain weight)</SelectItem>
                        <SelectItem value="bulk">Bulk (gain muscle)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex gap-4 mt-8">
                  <Button 
                    onClick={handleCalculate}
                    variant="glow" 
                    className="flex-1 py-6 text-lg"
                    disabled={!params.sex || !params.weightKg || !params.heightCm || !params.age || !params.activityLevel || !params.goal}
                  >
                    Calculate Macros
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
              </GlassCard>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <GlassCard className="p-8 h-full">
                <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
                  <Utensils className="mr-3 h-6 w-6 text-purple-400" />
                  Your Targets
                </h2>
                
                {results ? (
                  <div className="space-y-6">
                    <div className="text-center p-6 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl border border-purple-400/30">
                      <p className="text-purple-300 text-sm uppercase tracking-wide mb-2">Daily Calories</p>
                      <p className="text-4xl font-bold text-white">{results.adjustedCalories}</p>
                      <p className="text-gray-300 text-sm mt-2">For your {params.goal} goal</p>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="p-4 glass rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Protein</span>
                          <span className="text-blue-400 font-bold">{results.proteinG}g</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div className="bg-blue-400 h-2 rounded-full" style={{width: '35%'}}></div>
                        </div>
                      </div>
                      
                      <div className="p-4 glass rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Carbs</span>
                          <span className="text-green-400 font-bold">{results.carbsG}g</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div className="bg-green-400 h-2 rounded-full" style={{width: '45%'}}></div>
                        </div>
                      </div>
                      
                      <div className="p-4 glass rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Fat</span>
                          <span className="text-yellow-400 font-bold">{results.fatG}g</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div className="bg-yellow-400 h-2 rounded-full" style={{width: '20%'}}></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-gray-400 text-sm">
                        Maintenance: {results.maintenanceCalories} calories
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Target className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-400">Enter your details to calculate macros</p>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
