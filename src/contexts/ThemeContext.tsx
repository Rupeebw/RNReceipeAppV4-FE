import * as SecureStore from 'expo-secure-store';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';

export type ThemeType = 'light' | 'dark' | 'system';

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  card: string;
  inputBackground: string;
  placeholder: string;
}

interface ThemeContextType {
  theme: ThemeType;
  colors: ThemeColors;
  isDark: boolean;
  setTheme: (theme: ThemeType) => Promise<void>;
}

const lightColors: ThemeColors = {
  primary: '#FF6B35',
  secondary: '#F7931E',
  background: '#FFFFFF',
  surface: '#F8F9FA',
  text: '#1A1A1A',
  textSecondary: '#6C757D',
  border: '#E9ECEF',
  error: '#DC3545',
  success: '#28A745',
  warning: '#FFC107',
  card: '#FFFFFF',
  inputBackground: '#F8F9FA',
  placeholder: '#ADB5BD',
};

const darkColors: ThemeColors = {
  primary: '#FF6B35',
  secondary: '#F7931E',
  background: '#121212',
  surface: '#1E1E1E',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  border: '#2D2D2D',
  error: '#FF6B6B',
  success: '#51CF66',
  warning: '#FFD43B',
  card: '#1E1E1E',
  inputBackground: '#2D2D2D',
  placeholder: '#6C757D',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [theme, setThemeState] = useState<ThemeType>('system');
  const [isInitialized, setIsInitialized] = useState(false);

  const isDark = theme === 'system' ? systemColorScheme === 'dark' : theme === 'dark';
  const colors = isDark ? darkColors : lightColors;

  useEffect(() => {
    loadStoredTheme();
  }, []);

  const loadStoredTheme = async () => {
    try {
      const storedTheme = await SecureStore.getItemAsync('theme_preference');
      if (storedTheme) {
        setThemeState(storedTheme as ThemeType);
      }
    } catch (error) {
      console.error('Error loading stored theme:', error);
    } finally {
      setIsInitialized(true);
    }
  };

  const setTheme = async (newTheme: ThemeType) => {
    try {
      await SecureStore.setItemAsync('theme_preference', newTheme);
      setThemeState(newTheme);
    } catch (error) {
      console.error('Error storing theme preference:', error);
      throw error;
    }
  };

  const value: ThemeContextType = {
    theme,
    colors,
    isDark,
    setTheme,
  };

  // Don't render children until theme is initialized
  if (!isInitialized) {
    const styles = StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
      },
      logo: {
        fontSize: 48,
        marginBottom: 24,
      },
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 8,
      },
      message: {
        fontSize: 16,
        color: colors.textSecondary,
      },
    });

    return (
      <ThemeContext.Provider value={value}>
        <View style={styles.container}>
          <Text style={styles.logo}>🍳</Text>
          <Text style={styles.title}>My Recipe Box</Text>
          <Text style={styles.message}>Loading theme...</Text>
        </View>
      </ThemeContext.Provider>
    );
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}; 