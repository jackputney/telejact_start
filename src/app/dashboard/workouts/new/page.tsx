'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dumbbell, Save, Timer, Check } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

type Exercise = { id: string; name: string }

function RestTimer({ start }: { start: number }) {
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 500)
    return () => clearInterval(id)
  }, [start])
  useEffect(() => {
    if (elapsed === 90 || elapsed === 120) {
      // simple alert for MVP; can be toast later
      // eslint-disable-next-line no-alert
      alert(`Rest ${elapsed}s reached`)
    }
  }, [elapsed])
  const m = Math.floor(elapsed / 60), s = elapsed % 60
  return <span className="text-gray-300"><Timer className="inline h-4 w-4 mr-1"/>{m}:{s.toString().padStart(2,'0')}</span>
}

export default function NewWorkoutPage() {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [sets, setSets] = useState<{ exerciseId: string; setNumber: number; weightKg: number; reps: number; rpe?: number }[]>([])
  const [saving, setSaving] = useState(false)
  const [restStart, setRestStart] = useState<number | null>(null)

  useEffect(() => {
    fetch('/api/exercises').then(r => r.json()).then(d => setExercises(d.exercises ?? [])).catch(() => setExercises([]))
  }, [])

  const addSet = () => {
    setSets(prev => [...prev, { exerciseId: exercises[0]?.id ?? '', setNumber: prev.length + 1, weightKg: 60, reps: 5 }])
  }

  const updateSet = (idx: number, patch: Partial<typeof sets[number]>) => {
    setSets(prev => prev.map((s, i) => i === idx ? { ...s, ...patch } : s))
  }

  const removeSet = (idx: number) => setSets(prev => prev.filter((_, i) => i !== idx))

  const canSave = useMemo(() => sets.length > 0 && sets.every(s => s.exerciseId && s.reps > 0 && s.weightKg >= 0), [sets])

  const save = async () => {
    if (!canSave) return
    setSaving(true)
    try {
      const res = await fetch('/api/workouts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sets }) })
      if (!res.ok) throw new Error('Failed')
      window.location.href = '/dashboard'
    } finally {
      setSaving(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2 flex items-center gap-2"><Dumbbell className="h-7 w-7 text-blue-400"/>New Workout</h1>
        <p className="text-gray-300">Log your sets. e1RM and total volume are calculated automatically.</p>
      </div>

      <Tabs defaultValue="strength">
        <TabsList className="mb-4">
          <TabsTrigger value="strength">Strength</TabsTrigger>
          <TabsTrigger value="cardio">Cardio</TabsTrigger>
        </TabsList>

        <TabsContent value="strength">
      <GlassCard className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl text-white font-semibold">Sets</h2>
          <Button variant="glow" onClick={addSet}>Add Set</Button>
        </div>

        <div className="space-y-4">
          {sets.map((s, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-3 items-end glass p-4 rounded-xl">
              <div className="col-span-4">
                <Label className="text-white">Exercise</Label>
                <Select value={s.exerciseId} onValueChange={(v) => updateSet(idx, { exerciseId: v })}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {exercises.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2">
                <Label className="text-white">Weight (kg)</Label>
                <Input type="number" value={s.weightKg} onChange={e=>updateSet(idx,{weightKg: parseFloat(e.target.value)})}/>
              </div>
              <div className="col-span-2">
                <Label className="text-white">Reps</Label>
                <Input type="number" value={s.reps} onChange={e=>updateSet(idx,{reps: parseInt(e.target.value)})}/>
              </div>
              <div className="col-span-2">
                <Label className="text-white">RPE</Label>
                <Input type="number" step="0.5" value={s.rpe ?? ''} onChange={e=>updateSet(idx,{rpe: e.target.value ? parseFloat(e.target.value) : undefined})}/>
              </div>
              <div className="col-span-2 flex items-center gap-2">
                <Button variant="glass" onClick={()=>removeSet(idx)}>Remove</Button>
                <Button variant="glass" onClick={()=>{ setRestStart(Date.now()) }} title="Start Rest"><Check className="h-4 w-4"/></Button>
                {restStart && <RestTimer start={restStart} />}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <Button variant="glow" disabled={!canSave || saving} onClick={save}>
            <Save className="h-4 w-4 mr-2"/> {saving ? 'Saving...' : 'Save Workout'}
          </Button>
        </div>
      </GlassCard>
        </TabsContent>

        <TabsContent value="cardio">
          <CardioLogger />
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}

function CardioLogger() {
  const [type, setType] = useState('RUN')
  const [durationMin, setDurationMin] = useState('30')
  const [distanceKm, setDistanceKm] = useState('5')
  const [avgHr, setAvgHr] = useState('')
  const [rpe, setRpe] = useState('7')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)

  const pace = useMemo(() => {
    const d = parseFloat(distanceKm); const t = parseFloat(durationMin)
    if (!d || !t) return null
    const minPerKm = t / d
    const min = Math.floor(minPerKm); const sec = Math.round((minPerKm - min) * 60)
    return `${min}:${sec.toString().padStart(2,'0')} /km`
  }, [distanceKm, durationMin])

  const saveCardio = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/cardio', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, durationMin: parseFloat(durationMin), distanceKm: distanceKm ? parseFloat(distanceKm) : undefined, avgHr: avgHr ? parseInt(avgHr) : undefined, rpe: rpe ? parseFloat(rpe) : undefined, notes }) })
      if (!res.ok) throw new Error('Failed')
      // eslint-disable-next-line no-alert
      alert('Saved cardio')
    } finally { setSaving(false) }
  }

  return (
    <GlassCard className="p-6 space-y-4">
      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <Label className="text-white">Type</Label>
          <Input value={type} onChange={e=>setType(e.target.value)} placeholder="RUN/BIKE/ROW"/>
        </div>
        <div>
          <Label className="text-white">Duration (min)</Label>
          <Input type="number" value={durationMin} onChange={e=>setDurationMin(e.target.value)}/>
        </div>
        <div>
          <Label className="text-white">Distance (km)</Label>
          <Input type="number" value={distanceKm} onChange={e=>setDistanceKm(e.target.value)}/>
        </div>
        <div>
          <Label className="text-white">Avg HR</Label>
          <Input type="number" value={avgHr} onChange={e=>setAvgHr(e.target.value)}/>
        </div>
        <div>
          <Label className="text-white">RPE</Label>
          <Input type="number" step="0.5" value={rpe} onChange={e=>setRpe(e.target.value)}/>
        </div>
        <div className="md:col-span-3">
          <Label className="text-white">Notes</Label>
          <Input value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Intervals, route, etc"/>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="text-gray-300">{pace ? `Pace: ${pace}` : 'Enter distance and duration to see pace'}</div>
        <Button variant="glow" onClick={saveCardio} disabled={saving}>{saving ? 'Saving...' : 'Save Cardio'}</Button>
      </div>
    </GlassCard>
  )
}

