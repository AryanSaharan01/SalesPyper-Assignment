import React from 'react'

const Tabs = ({ activeTab, onChange }) => {

  const tabs = [
    { id: 'leads', label: 'Leads', icon: '📋' }, 
    { id: 'calls', label: 'Call Logs', icon: '📞' }
  ]

  return (
    <nav className="tabs-container">
      <div className="tabs">

        {tabs.map((tab) => (
          <button
            key={tab.id} 
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

export default React.memo(Tabs)