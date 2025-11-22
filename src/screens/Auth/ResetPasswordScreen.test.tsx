import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert } from 'react-native';

import { ThemeProvider } from '../../contexts/ThemeContext';
import { authService } from '../../services/auth';
import { ResetPasswordScreen } from './ResetPasswordScreen';

// Mock expo-router
jest.mock('expo-router', () => ({
  useLocalSearchParams: jest.fn(),
  useRouter: jest.fn(),
}));

// Mock auth service
jest.mock('../../services/auth', () => ({
  authService: {
    resetPassword: jest.fn(),
  },
}));

// Mock expo-secure-store
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn().mockResolvedValue('light'),
  setItemAsync: jest.fn().mockResolvedValue(undefined),
}));

// Mock Alert
jest.spyOn(Alert, 'alert');

const mockRouter = {
  replace: jest.fn(),
};

const renderWithTheme = async (component: React.ReactElement) => {
  const result = render(<ThemeProvider>{component}</ThemeProvider>);
  
  // Wait for theme to initialize
  await waitFor(() => {
    expect(screen.queryByText('Loading theme...')).toBeFalsy();
  });
  
  return result;
};

describe('ResetPasswordScreen', () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    jest.clearAllMocks();
  });

  it('renders reset password form with valid token', async () => {
    (useLocalSearchParams as jest.Mock).mockReturnValue({ token: 'valid-token' });
    
    await renderWithTheme(<ResetPasswordScreen />);
    
    expect(screen.getByText('Set New Password')).toBeTruthy();
    expect(screen.getByText('Enter your new password below. Make sure it\'s secure and easy to remember.')).toBeTruthy();
    expect(screen.getByPlaceholderText('Enter your new password')).toBeTruthy();
    expect(screen.getByPlaceholderText('Confirm your new password')).toBeTruthy();
    expect(screen.getByText('Reset Password')).toBeTruthy();
  });

  it('shows invalid link message when no token provided', async () => {
    (useLocalSearchParams as jest.Mock).mockReturnValue({});
    
    await renderWithTheme(<ResetPasswordScreen />);
    
    expect(screen.getByText('Invalid Reset Link')).toBeTruthy();
    expect(screen.getByText('This password reset link is invalid or has expired. Please request a new password reset.')).toBeTruthy();
    expect(screen.getByText('Back to Login')).toBeTruthy();
  });

  it('validates password requirements', async () => {
    (useLocalSearchParams as jest.Mock).mockReturnValue({ token: 'valid-token' });
    
    await renderWithTheme(<ResetPasswordScreen />);
    
    const newPasswordInput = screen.getByPlaceholderText('Enter your new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm your new password');
    const submitButton = screen.getByText('Reset Password');

    // Test weak password
    fireEvent.changeText(newPasswordInput, 'weak');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Password must be at least 8 characters')).toBeTruthy();
    });

    // Test password without uppercase
    fireEvent.changeText(newPasswordInput, 'password123');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Password must contain at least one uppercase letter, one lowercase letter, and one number')).toBeTruthy();
    });

    // Test password without number
    fireEvent.changeText(newPasswordInput, 'Password');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Password must contain at least one uppercase letter, one lowercase letter, and one number')).toBeTruthy();
    });
  });

  it('validates password confirmation', async () => {
    (useLocalSearchParams as jest.Mock).mockReturnValue({ token: 'valid-token' });
    
    await renderWithTheme(<ResetPasswordScreen />);
    
    const newPasswordInput = screen.getByPlaceholderText('Enter your new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm your new password');
    const submitButton = screen.getByText('Reset Password');

    // Test matching passwords
    fireEvent.changeText(newPasswordInput, 'Password123');
    fireEvent.changeText(confirmPasswordInput, 'Password123');
    fireEvent.press(submitButton);

    // Should not show error for matching passwords
    await waitFor(() => {
      expect(screen.queryByText('Passwords must match')).toBeFalsy();
    });

    // Test non-matching passwords
    fireEvent.changeText(confirmPasswordInput, 'DifferentPassword123');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Passwords must match')).toBeTruthy();
    });
  });

  it('submits form with valid password', async () => {
    (useLocalSearchParams as jest.Mock).mockReturnValue({ token: 'valid-token' });
    const mockResetPassword = authService.resetPassword as jest.Mock;
    mockResetPassword.mockResolvedValue(undefined);

    await renderWithTheme(<ResetPasswordScreen />);
    
    const newPasswordInput = screen.getByPlaceholderText('Enter your new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm your new password');
    const submitButton = screen.getByText('Reset Password');

    fireEvent.changeText(newPasswordInput, 'Password123');
    fireEvent.changeText(confirmPasswordInput, 'Password123');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(mockResetPassword).toHaveBeenCalledWith({
        token: 'valid-token',
        newPassword: 'Password123',
      });
    });

    await waitFor(() => {
      expect(screen.getByText('Password Reset!')).toBeTruthy();
    });
  });

  it('handles API error', async () => {
    (useLocalSearchParams as jest.Mock).mockReturnValue({ token: 'valid-token' });
    const mockResetPassword = authService.resetPassword as jest.Mock;
    mockResetPassword.mockRejectedValue(new Error('Invalid or expired reset token'));

    await renderWithTheme(<ResetPasswordScreen />);
    
    const newPasswordInput = screen.getByPlaceholderText('Enter your new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm your new password');
    const submitButton = screen.getByText('Reset Password');

    fireEvent.changeText(newPasswordInput, 'Password123');
    fireEvent.changeText(confirmPasswordInput, 'Password123');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Invalid or expired reset token');
    });
  });

  it('shows success state after password reset', async () => {
    (useLocalSearchParams as jest.Mock).mockReturnValue({ token: 'valid-token' });
    const mockResetPassword = authService.resetPassword as jest.Mock;
    mockResetPassword.mockResolvedValue(undefined);

    await renderWithTheme(<ResetPasswordScreen />);
    
    const newPasswordInput = screen.getByPlaceholderText('Enter your new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm your new password');
    const submitButton = screen.getByText('Reset Password');

    fireEvent.changeText(newPasswordInput, 'Password123');
    fireEvent.changeText(confirmPasswordInput, 'Password123');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Password Reset!')).toBeTruthy();
      expect(screen.getByText('Your password has been successfully reset. You can now sign in with your new password.')).toBeTruthy();
      expect(screen.getByText('Sign In')).toBeTruthy();
    });
  });

  it('navigates to login after successful reset', async () => {
    (useLocalSearchParams as jest.Mock).mockReturnValue({ token: 'valid-token' });
    const mockResetPassword = authService.resetPassword as jest.Mock;
    mockResetPassword.mockResolvedValue(undefined);

    await renderWithTheme(<ResetPasswordScreen />);
    
    const newPasswordInput = screen.getByPlaceholderText('Enter your new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm your new password');
    const submitButton = screen.getByText('Reset Password');

    fireEvent.changeText(newPasswordInput, 'Password123');
    fireEvent.changeText(confirmPasswordInput, 'Password123');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Sign In')).toBeTruthy();
    });

    fireEvent.press(screen.getByText('Sign In'));
    expect(mockRouter.replace).toHaveBeenCalledWith('/(auth)/login');
  });

  it('toggles password visibility', async () => {
    (useLocalSearchParams as jest.Mock).mockReturnValue({ token: 'valid-token' });
    
    await renderWithTheme(<ResetPasswordScreen />);
    
    const newPasswordInput = screen.getByPlaceholderText('Enter your new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm your new password');
    
    // Initially passwords should be hidden
    expect(newPasswordInput.props.secureTextEntry).toBe(true);
    expect(confirmPasswordInput.props.secureTextEntry).toBe(true);

    // Find and press the eye icons by finding the Text components with the eye icon
    const eyeIcons = screen.getAllByText('👁');
    fireEvent.press(eyeIcons[0]); // Toggle new password
    fireEvent.press(eyeIcons[1]); // Toggle confirm password

    // Passwords should now be visible
    expect(newPasswordInput.props.secureTextEntry).toBe(false);
    expect(confirmPasswordInput.props.secureTextEntry).toBe(false);
  });
}); 