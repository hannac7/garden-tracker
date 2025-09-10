import { useEffect, useRef, useState } from 'react'

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initialValue
    } catch (e) {
      console.warn('useLocalStorage parse error', e)
      return initialValue
    }
  })

  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.warn('useLocalStorage set error', e)
    }
  }, [key, value])

  return [value, setValue]
}