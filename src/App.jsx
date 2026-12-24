import React from 'react'
import PersonalBrandPage from './PersonalBrandPage.jsx'

export default function App({ isVi = false, profileYear = 2026 }) {
  return <PersonalBrandPage isVi={isVi} profileYear={profileYear} />
}
