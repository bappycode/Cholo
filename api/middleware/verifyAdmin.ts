import requireRole from './requireRole.ts';

export default requireRole((role) => role === 'ADMIN', 'adminId', 'Only admins can do this.');
