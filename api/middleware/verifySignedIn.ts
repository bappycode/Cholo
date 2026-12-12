import requireRole from './requireRole.ts';

// Any signed-in user, whatever the role: passenger, operator or admin.
export default requireRole(() => true, 'userId', 'Sign in first.');
