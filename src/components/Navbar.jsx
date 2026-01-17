import React from 'react'
import { useTenant, useRole, TENANTS, ROLES } from '../context/TenantContext'

const Navbar = () => {
  
  const { tenant, switchTenant } = useTenant()
  const { role, switchRole } = useRole()

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="navbar-icon">📊</div>
        <h1 className="navbar-title">Sales Dashboard</h1>
      </div>

      <div className="navbar-controls">
        <div className="control-group">
          <label htmlFor="tenant-select">Tenant</label>
          <select
            id="tenant-select"
            className="select-input"
            value={tenant} 
            onChange={(e) => switchTenant(e.target.value)}
          >
            
            {TENANTS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="role-select">Role</label>
          <select
            id="role-select"
            className="select-input"
            value={role} 
            onChange={(e) => switchRole(e.target.value)}
          >

            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="role-badge">
          <span className={`badge ${role.toLowerCase()}`}>
            {role === 'Admin' ? '👤' : '👨‍💼'} {role}
          </span>
        </div>
      </div>
    </header>
  )
}

// React.memo() - ye optimization technique hai, jisme component ko re-render hone se roka jata hai agar props same hain
export default React.memo(Navbar)