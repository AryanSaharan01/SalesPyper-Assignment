import React, { createContext, useContext, useState } from 'react'

// Do alag contexts banaye hain kyunki agar sirf tenant change ho toh, role context wale components re-render nahi honge - optimization!
const TenantContext = createContext()
const RoleContext = createContext()

// ye constants export kar rahe - ye dropdown options me use honge
export const TENANTS = ['Organization A', 'Organization B']
export const ROLES = ['Admin', 'Agent']

export const TenantProvider = ({ children }) => {

  const [tenant, setTenant] = useState(TENANTS[0])
  const [role, setRole] = useState(ROLES[0])

  const switchTenant = (newTenant) => {
    setTenant(newTenant)
  }

  const switchRole = (newRole) => {
    setRole(newRole)
  }

  return (
    // Yaha p Nested providers - TenantContext ke andar RoleContext, is se dono contexts available honge and optimized re-renders
    <TenantContext.Provider value={{ tenant, switchTenant }}> 
      <RoleContext.Provider value={{ role, switchRole }}>
        {children}
      </RoleContext.Provider>
    </TenantContext.Provider>
  )
}

// useTenant ek custom hook hai, jo TenantContext se data access karne me madad karta hai
export const useTenant = () => {
  const context = useContext(TenantContext)
  if (!context) {
    throw new Error('useTenant must be used within TenantProvider')
  }
  return context
}

export const useRole = () => {
  const context = useContext(RoleContext)
  if (!context) {
    throw new Error('useRole must be used within TenantProvider')
  }
  return context
}