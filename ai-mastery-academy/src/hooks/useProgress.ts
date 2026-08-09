import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'ai-mastery-progress'

export interface ProgressData {
  completedDays: number[]
  quizScores: Record<number, number>
  notes: Record<number, string>
  startDate: string
  lastVisited: number
}

const defaultProgress: ProgressData = {
  completedDays: [],
  quizScores: {},
  notes: {},
  startDate: new Date().toISOString(),
  lastVisited: 1,
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? { ...defaultProgress, ...JSON.parse(stored) } : defaultProgress
    } catch {
      return defaultProgress
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const markComplete = useCallback((day: number) => {
    setProgress(prev => ({
      ...prev,
      completedDays: prev.completedDays.includes(day)
        ? prev.completedDays
        : [...prev.completedDays, day].sort((a, b) => a - b),
    }))
  }, [])

  const unmarkComplete = useCallback((day: number) => {
    setProgress(prev => ({
      ...prev,
      completedDays: prev.completedDays.filter(d => d !== day),
    }))
  }, [])

  const setQuizScore = useCallback((day: number, score: number) => {
    setProgress(prev => ({
      ...prev,
      quizScores: { ...prev.quizScores, [day]: score },
    }))
  }, [])

  const setNote = useCallback((day: number, note: string) => {
    setProgress(prev => ({
      ...prev,
      notes: { ...prev.notes, [day]: note },
    }))
  }, [])

  const setLastVisited = useCallback((day: number) => {
    setProgress(prev => ({ ...prev, lastVisited: day }))
  }, [])

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const completionPercent = Math.round((progress.completedDays.length / 30) * 100)

  return {
    progress,
    markComplete,
    unmarkComplete,
    setQuizScore,
    setNote,
    setLastVisited,
    resetProgress,
    completionPercent,
    isComplete: (day: number) => progress.completedDays.includes(day),
  }
}
