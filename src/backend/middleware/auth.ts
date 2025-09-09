import { validateToken } from '../services/AuthService';
import { findUserById } from '../models/User';
export const authenticate = (req: any, res: any, next: any) => {
  // Get token from header
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication token is required'
    });
  }
  try {
    // Validate token
    const userId = validateToken(token);
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }
    // Get user
    const user = findUserById(userId);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }
    // Attach user to request
    req.user = user;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred during authentication'
    });
  }
};
export const requireRole = (roles: string[]) => {
  return (req: any, res: any, next: any) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to access this resource'
      });
    }
    next();
  };
};