import React, { useMemo, useState, useCallback } from 'react'
import { useTenant, useRole } from '../../context/TenantContext'
import { leadsByTenant, STATUSES, STATUS_COLORS } from '../../data/mockLeads'

// Mere liye note: Leads management page, tenant/role context se data le raha
const LeadsPage = () => {
  const { tenant } = useTenant() // current tenant (Org A/B)
  const { role } = useRole() // current role (Admin/Agent)

  const [statusFilter, setStatusFilter] = useState('All') // simple status filter
  const [localLeads, setLocalLeads] = useState(leadsByTenant) // local state so status change ho sake

  const leads = localLeads[tenant] || [] // tenant-wise leads

  // Mere liye: useMemo taaki filter har render pe na chale
  const filteredLeads = useMemo(() => {
    if (statusFilter === 'All') return leads
    return leads.filter((lead) => lead.status === statusFilter)
  }, [leads, statusFilter])

  // Mere liye: useCallback taaki handler ka reference stable rahe
  const handleStatusChange = useCallback(
    (leadId, newStatus) => {
      setLocalLeads((prev) => {
        const updated = { ...prev }
        updated[tenant] = updated[tenant].map((lead) =>
          lead.id === leadId ? { ...lead, status: newStatus } : lead
        )
        return updated
      })
    },
    [tenant]
  )

  const isAdmin = role === 'Admin' // actions sirf admin ko

  return (
    <div className="page">
      <div className="page-header">
        <div className="header-left">
          <h2 className="page-title">Leads Management</h2>
          <span className="tenant-badge">{tenant}</span>
        </div>

        <div className="header-right">
          <div className="filter-group">
            <label htmlFor="status-filter">Filter by Status:</label>
            <select
              id="status-filter"
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {!isAdmin && (
        <div className="info-banner agent">
          <span className="info-icon">ℹ️</span>
          <span>You are logged in as <strong>Agent</strong> - View-only access. Status changes are disabled.</span>
        </div>
      )}

      {filteredLeads.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No Leads Found</h3>
          <p>There are no leads matching your filter criteria for {tenant}.</p>
        </div>
      ) : (
        <>
          <div className="stats-bar">
            <div className="stat-item">
              <span className="stat-label">Total Leads:</span>
              <span className="stat-value">{filteredLeads.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Open:</span>
              <span className="stat-value stat-open">
                {leads.filter(l => l.status === 'Open').length}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">In Progress:</span>
              <span className="stat-value stat-progress">
                {leads.filter(l => l.status === 'In Progress').length}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Closed:</span>
              <span className="stat-value stat-closed">
                {leads.filter(l => l.status === 'Closed').length}
              </span>
            </div>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead, index) => (
                  <tr key={lead.id}>
                    <td className="id-cell">{index + 1}</td>
                    <td className="name-cell">
                      <div>
                        <div className="user-avatar">{lead.name.charAt(0)}</div>
                        <span>{lead.name}</span>
                      </div>
                    </td>
                    <td className="email-cell">{lead.email}</td>
                    <td>{lead.phone}</td>
                    <td>
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: STATUS_COLORS[lead.status] }}
                      >
                        {lead.status}
                      </span>
                    </td>
                    {isAdmin && (
                      <td>
                        <select
                          className="action-select"
                          value={lead.status}
                          onChange={(e) =>
                            handleStatusChange(lead.id, e.target.value)
                          }
                        >
                          {STATUSES.filter((s) => s !== 'All').map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}

export default LeadsPage