import { useState, useEffect, useCallback } from 'react'
import { SubscribeToCategoriesUseCase } from '../../application/usecases/SubscribeToCategoriesUseCase'
import { CreateCategoryUseCase } from '../../application/usecases/CreateCategoryUseCase'
import { UpdateCategoryUseCase } from '../../application/usecases/UpdateCategoryUseCase'
import { DeleteCategoryUseCase } from '../../application/usecases/DeleteCategoryUseCase'
import { useDependencies } from './useDependencies'

// Default category colors
const CATEGORY_COLORS = [
  '#8b5cf6', // purple
  '#06b6d4', // cyan
  '#84cc16', // lime
  '#f97316', // orange
  '#6366f1', // indigo
  '#14b8a6', // teal
]

export function useCategories() {
  const { categoryRepository } = useDependencies()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const useCase = new SubscribeToCategoriesUseCase(categoryRepository)
    const unsubscribe = useCase.execute((data) => {
      setCategories(data)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [categoryRepository])

  const createCategory = useCallback(async (categoryData) => {
    const nextColor = CATEGORY_COLORS[categories.length % CATEGORY_COLORS.length]
    const useCase = new CreateCategoryUseCase(categoryRepository)
    const createdCategory = await useCase.execute({
      ...categoryData,
      color: categoryData.color || nextColor,
    })
    // Optimistically add to local state so it's immediately available for selection
    setCategories((prev) => {
      // Avoid duplicates if subscription already added it
      if (prev.some((c) => c.id === createdCategory.id)) return prev
      return [...prev, createdCategory].sort((a, b) => a.name.localeCompare(b.name))
    })
    return createdCategory
  }, [categories.length, categoryRepository])

  const updateCategory = useCallback(async (id, data) => {
    const useCase = new UpdateCategoryUseCase(categoryRepository)
    return await useCase.execute(id, data)
  }, [categoryRepository])

  const deleteCategory = useCallback(async (id) => {
    const useCase = new DeleteCategoryUseCase(categoryRepository)
    await useCase.execute(id)
  }, [categoryRepository])

  const getCategoryById = useCallback(
    (id) => {
      return categories.find((category) => category.id === id) || null
    },
    [categories]
  )

  return {
    categories,
    loading,
    error,
    createCategory,
    updateCategory,
    deleteCategory,
    getCategoryById,
  }
}
