import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';
import SettingsScreen from '../../../app/(app)/settings';
import { AuthProvider } from '../../contexts/AuthContext';
import { ThemeProvider } from '../../contexts/ThemeContext';

const mockUser = {
  id: '1',
  full_name: 'John Doe',
  email: 'john@example.com',
  theme_preference: 'light' as const,
};

const mockToken = 'mock-jwt-token';

// Mock expo-router
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
  }),
}));

// Mock expo-secure-store
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn((key: string) => {
    if (key === 'auth_token') return Promise.resolve(mockToken);
    if (key === 'user_data') return Promise.resolve(JSON.stringify(mockUser));
    if (key === 'theme_preference') return Promise.resolve('light');
    return Promise.resolve(null);
  }),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

// Mock Alert
jest.spyOn(Alert, 'alert');

const renderWithProviders = async (component: React.ReactElement) => {
  const result = render(
    <ThemeProvider>
      <AuthProvider>
        {component}
      </AuthProvider>
    </ThemeProvider>
  );
  
  // Wait for providers to initialize
  await waitFor(() => {
    expect(result.queryByText('Loading theme...')).toBeNull();
  });
  
  return result;
};

describe('SettingsScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders user information correctly', async () => {
    const { getByText } = await renderWithProviders(<SettingsScreen />);
    
    expect(getByText('Settings')).toBeTruthy();
    expect(getByText('Manage your preferences')).toBeTruthy();
    expect(getByText('John Doe')).toBeTruthy();
    expect(getByText('john@example.com')).toBeTruthy();
  });

  it('shows theme toggle button', async () => {
    const { getByText } = await renderWithProviders(<SettingsScreen />);
    
    expect(getByText('Theme')).toBeTruthy();
    expect(getByText('Light')).toBeTruthy();
  });

  it('shows logout button', async () => {
    const { getByText } = await renderWithProviders(<SettingsScreen />);
    
    expect(getByText('Logout')).toBeTruthy();
  });

  it('shows confirmation dialog when logout is pressed', async () => {
    const { getByText } = await renderWithProviders(<SettingsScreen />);
    
    const logoutButton = getByText('Logout');
    fireEvent.press(logoutButton);
    
    expect(Alert.alert).toHaveBeenCalledWith(
      'Logout',
      'Are you sure you want to logout?',
      expect.arrayContaining([
        expect.objectContaining({ text: 'Cancel' }),
        expect.objectContaining({ text: 'Logout' }),
      ])
    );
  });

  it('toggles theme when theme button is pressed', async () => {
    const { getByText } = await renderWithProviders(<SettingsScreen />);
    
    const themeButton = getByText('Light');
    fireEvent.press(themeButton);
    
    await waitFor(() => {
      expect(getByText('Dark')).toBeTruthy();
    });
  });
}); 