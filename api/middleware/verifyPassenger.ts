import requireRole from './requireRole.ts';

// Accounts created before roles existed have no role, and they are passengers.
export default requireRole(
  (role) => role !== 'ADMIN' && role !== 'OPERATOR',
  'passengerId',
  'Only passengers can book tickets.'
);
