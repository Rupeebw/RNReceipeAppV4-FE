import { render, screen } from '@testing-library/react-native';
import React from 'react';
import { Text, TextInput, TouchableOpacity } from 'react-native';
import { LoginScreen } from './LoginScreen';

// Mock the dependencies
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
  }),
}));

jest.mock('../../contexts/ThemeContext', () => ({
  useTheme: () => ({
    colors: {
      background: '#FFFFFF',
      text: '#000000',
      textSecondary: '#666666',
      primary: '#FF6B35',
      error: '#DC3545',
      border: '#E9ECEF',
      inputBackground: '#F8F9FA',
      placeholder: '#ADB5BD',
    },
  }),
}));

jest.mock('../../contexts/AuthContext', () => ({
  useAuth: () => ({
    login: jest.fn(),
  }),
}));

jest.mock('../../services/auth', () => ({
  authService: {
    login: jest.fn(),
  },
}));

jest.mock('../../components/Button', () => ({
  Button: ({ title, onPress }: { title: string; onPress: () => void }) => (
    <TouchableOpacity onPress={onPress}>
      <Text>{title}</Text>
    </TouchableOpacity>
  ),
}));

jest.mock('../../components/TextInput', () => ({
  TextInput: ({ label, placeholder }: { label?: string; placeholder?: string }) => (
    <TextInput placeholder={placeholder} accessibilityLabel={label} />
  ),
}));

describe('LoginScreen', () => {
  it('renders login form with email and password inputs', () => {
    render(<LoginScreen />);
    
    expect(screen.getByText('Welcome Back')).toBeTruthy();
    expect(screen.getByText('Sign in to access your recipe collection')).toBeTruthy();
    expect(screen.getByLabelText('Email')).toBeTruthy();
    expect(screen.getByLabelText('Password')).toBeTruthy();
    expect(screen.getByText('Sign In')).toBeTruthy();
  });

  it('renders forgot password link', () => {
    render(<LoginScreen />);
    
    expect(screen.getByText('Forgot Password?')).toBeTruthy();
  });

  it('renders signup link', () => {
    render(<LoginScreen />);
    
    expect(screen.getByText("Don't have an account?")).toBeTruthy();
    expect(screen.getByText('Sign Up')).toBeTruthy();
  });
}); 