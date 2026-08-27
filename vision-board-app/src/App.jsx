import { useState, useEffect, useCallback } from 'react'
import Welcome from './components/Welcome'
import CategorySelect from './components/CategorySelect'
import DeepDive from './components/DeepDive'
import VisionRefine from './components/VisionRefine'
import VisionBoard from './components/VisionBoard'
import { saveData, loadData } from './utils/storage'
import { CATEGORIES } from './data/questions'

const SCREENS = {
  WELCOME: 'welcome',
  CATEGORIES: 'categories',
  DEEP_DIVE: 'deep_dive',
  REFINE: 'refine',
  BOARD: 'board',
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.WELCOME)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [visions, setVisions] = useState({})
  const [loaded, setLoaded] = useState(false)

  // Load saved data
  useEffect(() => {
    const saved = loadData()
    if (saved) {
      if (saved.answers) setAnswers(saved.answers)
      if (saved.visions) setVisions(saved.visions)
      if (saved.selectedCategories) setSelectedCategories(saved.selectedCategories)
      // If we have visions, go directly to the board
      if (saved.visions && Object.keys(saved.visions).length > 0) {
        setScreen(SCREENS.BOARD)
      }
    }
    setLoaded(true)
  }, [])

  // Autosave
  useEffect(() => {
    if (loaded) {
      saveData({ answers, visions, selectedCategories })
    }
  }, [answers, visions, selectedCategories, loaded])

  const handleStart = useCallback(() => {
    setScreen(SCREENS.CATEGORIES)
  }, [])

  const handleCategoriesSelected = useCallback((cats) => {
    setSelectedCategories(cats)
    setCurrentCategoryIndex(0)
    setScreen(SCREENS.DEEP_DIVE)
  }, [])

  const handleAnswerUpdate = useCallback((categoryId, questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [categoryId]: {
        ...(prev[categoryId] || {}),
        [questionId]: answer,
      },
    }))
  }, [])

  const handleCategoryComplete = useCallback(() => {
    setCurrentCategoryIndex(prev => {
      const next = prev + 1
      if (next >= selectedCategories.length) {
        setScreen(SCREENS.REFINE)
        return prev
      }
      return next
    })
  }, [selectedCategories.length])

  const handleVisionUpdate = useCallback((categoryId, vision) => {
    setVisions(prev => ({
      ...prev,
      [categoryId]: vision,
    }))
  }, [])

  const handleRefineComplete = useCallback(() => {
    setScreen(SCREENS.BOARD)
  }, [])

  const handleReset = useCallback(() => {
    setScreen(SCREENS.WELCOME)
    setSelectedCategories([])
    setCurrentCategoryIndex(0)
    setAnswers({})
    setVisions({})
  }, [])

  const handleEditVision = useCallback((categoryId) => {
    const catIndex = selectedCategories.indexOf(categoryId)
    if (catIndex !== -1) {
      setCurrentCategoryIndex(catIndex)
      setScreen(SCREENS.DEEP_DIVE)
    }
  }, [selectedCategories])

  const handleBackToBoard = useCallback(() => {
    setScreen(SCREENS.BOARD)
  }, [])

  const handleBackToCategories = useCallback(() => {
    setScreen(SCREENS.CATEGORIES)
  }, [])

  if (!loaded) return null

  const currentCategory = selectedCategories[currentCategoryIndex]
  const categoryData = CATEGORIES.find(c => c.id === currentCategory)

  return (
    <div className="app">
      {screen === SCREENS.WELCOME && (
        <Welcome onStart={handleStart} hasExistingData={Object.keys(visions).length > 0} onViewBoard={() => setScreen(SCREENS.BOARD)} />
      )}
      {screen === SCREENS.CATEGORIES && (
        <CategorySelect
          selected={selectedCategories}
          onComplete={handleCategoriesSelected}
        />
      )}
      {screen === SCREENS.DEEP_DIVE && categoryData && (
        <DeepDive
          category={categoryData}
          answers={answers[currentCategory] || {}}
          onAnswer={(qId, answer) => handleAnswerUpdate(currentCategory, qId, answer)}
          onComplete={handleCategoryComplete}
          onBack={handleBackToCategories}
          progress={{ current: currentCategoryIndex + 1, total: selectedCategories.length }}
        />
      )}
      {screen === SCREENS.REFINE && (
        <VisionRefine
          categories={selectedCategories.map(id => CATEGORIES.find(c => c.id === id))}
          answers={answers}
          visions={visions}
          onVisionUpdate={handleVisionUpdate}
          onComplete={handleRefineComplete}
        />
      )}
      {screen === SCREENS.BOARD && (
        <VisionBoard
          categories={selectedCategories.map(id => CATEGORIES.find(c => c.id === id))}
          visions={visions}
          answers={answers}
          onEdit={handleEditVision}
          onReset={handleReset}
          onAddMore={handleBackToCategories}
        />
      )}
    </div>
  )
}
