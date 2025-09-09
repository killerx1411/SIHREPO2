import { login, register, logout } from '../services/AuthService';
export const handleLogin = async (req: any, res: any) => {
  const {
    username,
    password
  } = req.body;
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required'
    });
  }
  try {
    const result = await login(username, password);
    if (!result) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }
    return res.status(200).json({
      success: true,
      data: {
        token: result.token,
        user: result.user
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred during login'
    });
  }
};
export const handleRegister = async (req: any, res: any) => {
  const {
    username,
    password,
    email,
    phone,
    name,
    dateOfBirth,
    gender,
    bloodGroup
  } = req.body;
  if (!username || !password || !email || !phone || !name || !dateOfBirth || !gender) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields'
    });
  }
  try {
    const result = await register({
      username,
      password,
      email,
      phone,
      name,
      dateOfBirth: new Date(dateOfBirth),
      gender,
      bloodGroup
    });
    if (!result) {
      return res.status(409).json({
        success: false,
        message: 'Username already exists'
      });
    }
    return res.status(201).json({
      success: true,
      data: {
        token: result.token,
        user: result.user
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred during registration'
    });
  }
};
export const handleLogout = async (req: any, res: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(400).json({
      success: false,
      message: 'No token provided'
    });
  }
  try {
    const result = logout(token);
    if (!result) {
      return res.status(400).json({
        success: false,
        message: 'Invalid token'
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'An error occurred during logout'
    });
  }
};