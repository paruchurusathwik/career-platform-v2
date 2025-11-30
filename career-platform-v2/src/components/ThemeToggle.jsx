import React from 'react'
import { useTheme } from '../lib/theme'
import { FaMoon, FaSun } from 'react-icons/fa'

export default function ThemeToggle(){
  const { theme, setTheme } = useTheme()
  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="p-2 rounded-md hover:bg-slate-800"
      title="Toggle theme"
    >
      {theme === 'light' ? <FaMoon/> : <FaSun/>}
    </button>
  )
}
