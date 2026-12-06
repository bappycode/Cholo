import requireRole from './requireRole.ts';

export default requireRole((role) => role === 'OPERATOR', 'operatorId', 'Only bus operators can do this.');
