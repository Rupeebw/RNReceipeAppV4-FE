import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert } from 'react-native';

import { ThemeProvider } from '../../contexts/ThemeContext';
import { authService } from '../../services/auth';
import { ForgotPasswordScreen } from './ForgotPasswordScreen';

// Mock expo-router
jest.mock('expo-router', () => ({
  useRouter: jest.fn(),
}));

// Mock auth service
jest.mock('../../services/auth', () => ({
  authService: {
    forgotPassword: jest.fn(),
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
  back: jest.fn(),
  push: jest.fn(),
};

const renderWithTheme = async (component: React.ReactElement) => {
  const result = render(<ThemeProvider>{component}</ThemeProvider>);
  
  // Wait for theme to initialize
  await waitFor(() => {
    expect(screen.queryByText('Loading theme...')).toBeFalsy();
  });
  
  return result;
};

describe('ForgotPasswordScreen', () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    jest.clearAllMocks();
  });

  it('renders forgot password form', async () => {
    await renderWithTheme(<ForgotPasswordScreen />);
    
    expect(screen.getByText('Reset Password')).toBeTruthy();
    expect(screen.getByText('Enter your email address and we\'ll send you a link to reset your password')).toBeTruthy();
    expect(screen.getByPlaceholderText('Enter your email address')).toBeTruthy();
    expect(screen.getByText('Send Reset Link')).toBeTruthy();
  });

  it('validates email input', async () => {
    await renderWithTheme(<ForgotPasswordScreen />);
    
    const emailInput = screen.getByPlaceholderText('Enter your email address');
    const submitButton = screen.getByText('Send Reset Link');

    // Test invalid email
    fireEvent.changeText(emailInput, 'invalid-email');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Please enter a valid email address')).toBeTruthy();
    });

    // Test empty email
    fireEvent.changeText(emailInput, '');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeTruthy();
    });
  });

  it('submits form with valid email', async () => {
    const mockForgotPassword = authService.forgotPassword as jest.Mock;
    mockForgotPassword.mockResolvedValue(undefined);

    await renderWithTheme(<ForgotPasswordScreen />);
    
    const emailInput = screen.getByPlaceholderText('Enter your email address');
    const submitButton = screen.getByText('Send Reset Link');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(mockForgotPassword).toHaveBeenCalledWith({ email: 'test@example.com' });
    });

    await waitFor(() => {
      expect(screen.getByText('Email Sent!')).toBeTruthy();
    });
  });

  it('handles API error', async () => {
    const mockForgotPassword = authService.forgotPassword as jest.Mock;
    mockForgotPassword.mockRejectedValue(new Error('Email not found'));

    await renderWithTheme(<ForgotPasswordScreen />);
    
    const emailInput = screen.getByPlaceholderText('Enter your email address');
    const submitButton = screen.getByText('Send Reset Link');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Email not found');
    });
  });

  it('shows success state after email sent', async () => {
    const mockForgotPassword = authService.forgotPassword as jest.Mock;
    mockForgotPassword.mockResolvedValue(undefined);

    await renderWithTheme(<ForgotPasswordScreen />);
    
    const emailInput = screen.getByPlaceholderText('Enter your email address');
    const submitButton = screen.getByText('Send Reset Link');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Email Sent!')).toBeTruthy();
      expect(screen.getByText('We\'ve sent a password reset link to your email address. Please check your inbox and follow the instructions to reset your password.')).toBeTruthy();
      expect(screen.getByText('test@example.com')).toBeTruthy();
      expect(screen.getByText('Back to Login')).toBeTruthy();
      expect(screen.getByText('Didn\'t receive the email?')).toBeTruthy();
      expect(screen.getByText('Resend')).toBeTruthy();
    });
  });

  it('navigates back to login', async () => {
    const mockForgotPassword = authService.forgotPassword as jest.Mock;
    mockForgotPassword.mockResolvedValue(undefined);

    await renderWithTheme(<ForgotPasswordScreen />);
    
    const emailInput = screen.getByPlaceholderText('Enter your email address');
    const submitButton = screen.getByText('Send Reset Link');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Back to Login')).toBeTruthy();
    });

    fireEvent.press(screen.getByText('Back to Login'));
    expect(mockRouter.back).toHaveBeenCalled();
  });

  it('resends email from success state', async () => {
    const mockForgotPassword = authService.forgotPassword as jest.Mock;
    mockForgotPassword.mockResolvedValue(undefined);

    await renderWithTheme(<ForgotPasswordScreen />);
    
    const emailInput = screen.getByPlaceholderText('Enter your email address');
    const submitButton = screen.getByText('Send Reset Link');

    fireEvent.changeText(emailInput, 'test@example.com');
    fireEvent.press(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Resend')).toBeTruthy();
    });

    fireEvent.press(screen.getByText('Resend'));
    expect(mockForgotPassword).toHaveBeenCalledTimes(2);
  });
}); 