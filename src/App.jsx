import React, { Suspense, useState } from 'react'
import { TenantProvider } from './context/TenantContext'
import Navbar from './components/Navbar'
import Tabs from './components/Tabs'
import LoadingSpinner from './components/LoadingSpinner'

// React.lazy() - Code Splitting: modules tab hi load honge jab zarurat hogi
const LeadsPage = React.lazy(() => import('./modules/leads/LeadsPage'))
const CallLogsPage = React.lazy(() => import('./modules/calls/CallLogsPage'))

function App() {
  const [activeTab, setActiveTab] = useState('leads')

  return (
    // TenantProvider - context API se prop drilling avoid kar rahe
    <TenantProvider>
      <div className="app-container">
        <Navbar />
        <Tabs activeTab={activeTab} onChange={setActiveTab} />

        <main className="main-content">
          {/* Suspense - lazy components ke liye loading fallback */}
          <Suspense fallback={<LoadingSpinner />}>
            {activeTab === 'leads' ? <LeadsPage /> : <CallLogsPage />}
          </Suspense>
        </main>

        <footer className="footer">
          <p>© 2026 Multi-Tenant Sales Dashboard | Built with React + Vite</p>
        </footer>
      </div>
    </TenantProvider>
  )
}

export default App