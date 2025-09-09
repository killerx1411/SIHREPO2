// This is a mock service for video call integration
// In a real app, this would integrate with a WebRTC service like Twilio, Agora, etc.
export interface CallToken {
  token: string;
  roomName: string;
  expires: number; // Timestamp
}
// Mock tokens storage
const callTokens: Record<string, CallToken> = {};
export const generateCallToken = (appointmentId: string): CallToken => {
  // In a real app, this would generate a token from the video service provider
  const token = `mock-token-${Math.random().toString(36).substring(2, 15)}`;
  const roomName = `appointment-${appointmentId}`;
  // Token expires in 1 hour
  const expires = Date.now() + 3600000;
  const callToken = {
    token,
    roomName,
    expires
  };
  // Store token
  callTokens[appointmentId] = callToken;
  return callToken;
};
export const validateCallToken = (appointmentId: string, token: string): boolean => {
  const callToken = callTokens[appointmentId];
  if (!callToken) {
    return false;
  }
  if (callToken.token !== token) {
    return false;
  }
  if (callToken.expires < Date.now()) {
    // Token expired
    delete callTokens[appointmentId];
    return false;
  }
  return true;
};
export const endCall = (appointmentId: string): boolean => {
  if (callTokens[appointmentId]) {
    delete callTokens[appointmentId];
    return true;
  }
  return false;
};