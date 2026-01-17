// Mock data file - Call logs ka dummy data, Production me ye backend API se fetch hoga

// callsByTenant - Organization-wise call logs data
// Multi-tenancy implement kiya - har tenant ka alag data
export const callsByTenant = {

  'Organization A': [
    {
      id: 1, 
      leadName: 'Rahul Sharma', 
      datetime: '2026-01-15 10:30 AM', 
      duration: '5 min 23 sec', 
      outcome: 'Interested', 
      notes: 'Wants to schedule demo' 
    },
    {
      id: 2,
      leadName: 'Priya Verma',
      datetime: '2026-01-15 02:15 PM',
      duration: '10 min 45 sec',
      outcome: 'Follow-up',
      notes: 'Needs approval from manager'
    },
    {
      id: 3,
      leadName: 'Aman Gupta',
      datetime: '2026-01-14 11:00 AM',
      duration: '3 min 12 sec',
      outcome: 'Converted',
      notes: 'Deal closed successfully'
    },
    {
      id: 4,
      leadName: 'Sneha Patel',
      datetime: '2026-01-14 04:30 PM',
      duration: '7 min 55 sec',
      outcome: 'Interested',
      notes: 'Requested pricing information'
    },
  ],

  'Organization B': [
    {
      id: 5,
      leadName: 'Neha Singh',
      datetime: '2026-01-15 09:45 AM',
      duration: '3 min 30 sec',
      outcome: 'Not Interested',
      notes: 'Budget constraints'
    },
    {
      id: 6,
      leadName: 'Vijay Kumar',
      datetime: '2026-01-14 03:20 PM',
      duration: '12 min 10 sec',
      outcome: 'Follow-up',
      notes: 'Will decide next week'
    },
    {
      id: 7,
      leadName: 'Rohit Desai',
      datetime: '2026-01-13 10:15 AM',
      duration: '6 min 40 sec',
      outcome: 'Interested',
      notes: 'Very positive response'
    },
  ]
}


export const OUTCOME_COLORS = {
  'Interested': '#10b981',      
  'Follow-up': '#f59e0b',       
  'Not Interested': '#ef4444',  
  'Converted': '#8b5cf6'       
}