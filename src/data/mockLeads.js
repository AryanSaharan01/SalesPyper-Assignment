// Har organization ka apna separate data h - data isolation implement kiya
export const leadsByTenant = {
  'Organization A': [
    { id: 1, name: 'Rahul Sharma', phone: '+91 99999 99991', status: 'Open', email: 'rahul@example.com' },
    { id: 2, name: 'Priya Verma', phone: '+91 99999 99992', status: 'In Progress', email: 'priya@example.com' },
    { id: 3, name: 'Aman Gupta', phone: '+91 99999 99993', status: 'Closed', email: 'aman@example.com' },
    { id: 4, name: 'Sneha Patel', phone: '+91 99999 99994', status: 'Open', email: 'sneha@example.com' },
    { id: 5, name: 'Arjun Singh', phone: '+91 99999 99995', status: 'In Progress', email: 'arjun@example.com' },
  ],

  'Organization B': [
    { id: 6, name: 'Neha Singh', phone: '+91 88888 88881', status: 'Open', email: 'neha@example.com' },
    { id: 7, name: 'Vijay Kumar', phone: '+91 88888 88882', status: 'Open', email: 'vijay@example.com' },
    { id: 8, name: 'Kavita Reddy', phone: '+91 88888 88883', status: 'Closed', email: 'kavita@example.com' },
    { id: 9, name: 'Rohit Desai', phone: '+91 88888 88884', status: 'In Progress', email: 'rohit@example.com' },
  ]
}

export const STATUSES = ['All', 'Open', 'In Progress', 'Closed']

export const STATUS_COLORS = {
  'Open': '#3b82f6',
  'In Progress': '#f59e0b',
  'Closed': '#10b981'
}