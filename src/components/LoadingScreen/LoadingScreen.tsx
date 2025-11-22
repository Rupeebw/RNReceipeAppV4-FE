import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

interface LoadingScreenProps {
  message?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ 
  message = 'Loading...' 
}) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.background,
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
      marginBottom: 32,
    },
    indicator: {
      marginBottom: 16,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🍳</Text>
      <Text style={styles.title}>My Recipe Box</Text>
      <Text style={styles.message}>{message}</Text>
      <ActivityIndicator 
        size="large" 
        color={colors.primary} 
        style={styles.indicator}
      />
    </View>
  );
}; 