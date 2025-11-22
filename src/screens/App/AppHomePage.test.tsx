import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';
import AppHomePage from '../../../app/(app)/index';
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
const mockPush = jest.fn();
const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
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

describe('AppHomePage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders welcome message', async () => {
    const { getByText } = await renderWithProviders(<AppHomePage />);
    
    expect(getByText('Welcome to My Recipe Box!')).toBeTruthy();
  });

  it('shows settings and logout buttons', async () => {
    const { getByText } = await renderWithProviders(<AppHomePage />);
    
    expect(getByText('Settings')).toBeTruthy();
    expect(getByText('Logout')).toBeTruthy();
  });

  it('shows confirmation dialog when logout is pressed', async () => {
    const { getByText } = await renderWithProviders(<AppHomePage />);
    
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

  it('navigates to settings when settings button is pressed', async () => {
    const { getByText } = await renderWithProviders(<AppHomePage />);
    
    const settingsButton = getByText('Settings');
    fireEvent.press(settingsButton);
    
    expect(mockPush).toHaveBeenCalledWith('/(app)/settings');
  });
}); 