import React from 'react'

// LoadingSpinner component - Suspense fallback ke liye use hota hai, Jab lazy loaded components download ho rahe hote hain tab ye dikhta hai

const LoadingSpinner = () => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">Loading module...</p>
    </div>
  )
}

export default LoadingSpinner