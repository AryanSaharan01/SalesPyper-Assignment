import React from 'react'
import { useTenant } from '../../context/TenantContext'
import { callsByTenant, OUTCOME_COLORS } from '../../data/mockCalls'

// Call logs read-only page, tenant-wise data dikhta h
const CallLogsPage = () => {
  const { tenant } = useTenant()
  const calls = callsByTenant[tenant] || []

  return (
    <div className="page">
      <div className="page-header">
        <div className="header-left">
          <h2 className="page-title">Call Logs</h2>
          <span className="tenant-badge">{tenant}</span>
        </div>

        <div className="header-right">
          <div className="stat-badge">
            <span className="stat-label">Total Calls:</span>
            <span className="stat-value">{calls.length}</span>
          </div>
        </div>
      </div>

      {calls.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📞</div>
          <h3>No Call Logs</h3>
          <p>There are no call logs recorded for {tenant} yet.</p>
        </div>
      ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Lead Name</th>
                  <th>Date & Time</th>
                  <th>Duration</th>
                  <th>Outcome</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {calls.map((call, index) => (
                  <tr key={call.id}>
                    <td className="id-cell">{index + 1}</td>
                    <td className="name-cell">
                      <div>
                        <div className="user-avatar">{call.leadName.charAt(0)}</div>
                        <span>{call.leadName}</span>
                      </div>
                    </td>
                    <td className="datetime-cell">
                      <span className="datetime-icon">🗓️</span>
                      <span>{call.datetime}</span>
                    </td>
                    <td className="duration-cell">
                      <span className="duration-icon">⏱️</span>
                      <span>{call.duration}</span>
                    </td>
                    <td className="outcome-cell">
                      <span
                        className="outcome-badge"
                        style={{ backgroundColor: OUTCOME_COLORS[call.outcome] }}
                      >
                        {call.outcome}
                      </span>
                    </td>
                    <td className="notes-cell">{call.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
      )}
    </div>
  )
}

export default React.memo(CallLogsPage)