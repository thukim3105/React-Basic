import React, { useContext } from 'react'
import ThemeContext from '../contexts/ThemeContext'

function Context() {
    const theme = useContext(ThemeContext);
  return (
    <div>Context: {theme}</div>
  )
}

export default Context