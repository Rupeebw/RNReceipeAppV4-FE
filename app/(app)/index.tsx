import { useRouter } from 'expo-router';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../src/components/Button';
import { useAuth } from '../../src/contexts/AuthContext';
import { useTheme } from '../../src/contexts/ThemeContext';

export default function AppHomePage() {
  const { colors } = useTheme();
  const { user, logout } = useAuth();
  const router = useRouter();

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
    buttonContainer: {
      width: '100%',
      gap: 16,
    },
  });

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  const handleSettings = () => {
    router.push('/(app)/settings' as any);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to My Recipe Box!</Text>
      <Text style={styles.subtitle}>
        Hello, {user?.full_name}! You are successfully logged in.
      </Text>
      <View style={styles.buttonContainer}>
        <Button title="Settings" variant="primary" onPress={handleSettings} />
        <Button title="Logout" variant="outline" onPress={handleLogout} />
      </View>
    </View>
  );
} 