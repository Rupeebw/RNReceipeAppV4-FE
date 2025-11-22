import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../src/components/Button';
import { useAuth } from '../src/contexts/AuthContext';
import { useTheme } from '../src/contexts/ThemeContext';

export default function DebugScreen() {
  const { colors } = useTheme();
  const { user, isLoading, login } = useAuth();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 16,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 16,
      color: colors.textSecondary,
      marginBottom: 32,
      textAlign: 'center',
    },
    status: {
      fontSize: 14,
      color: colors.textSecondary,
      marginBottom: 16,
    },
  });

  const handleTestLogin = async () => {
    try {
      const testUser = {
        id: 'test-123',
        full_name: 'Test User',
        email: 'test@example.com',
        theme_preference: 'light' as const,
      };
      await login('test-token', testUser);
    } catch (error) {
      console.error('Test login failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Debug Screen</Text>
      <Text style={styles.subtitle}>
        This screen is working! Theme and auth contexts are functional.
      </Text>
      
      <Text style={styles.status}>
        Loading: {isLoading ? 'Yes' : 'No'}
      </Text>
      <Text style={styles.status}>
        User: {user ? user.full_name : 'None'}
      </Text>
      <Text style={styles.status}>
        Theme: {colors.background === '#FFFFFF' ? 'Light' : 'Dark'}
      </Text>

      <Button 
        title="Test Login" 
        onPress={handleTestLogin}
        style={{ marginTop: 16 }}
      />
    </View>
  );
} 