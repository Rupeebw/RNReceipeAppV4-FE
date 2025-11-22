import React from 'react';
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
}

export const Button: React.FC<ButtonProps> = ({ 
  title, 
  variant = 'primary', 
  size = 'medium',
  style, 
  disabled,
  ...props 
}) => {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    button: {
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 44,
      opacity: disabled ? 0.6 : 1,
    },
    primary: {
      backgroundColor: colors.primary,
    },
    secondary: {
      backgroundColor: colors.secondary,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.primary,
    },
    small: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      minHeight: 36,
    },
    medium: {
      paddingHorizontal: 20,
      paddingVertical: 12,
      minHeight: 44,
    },
    large: {
      paddingHorizontal: 24,
      paddingVertical: 16,
      minHeight: 52,
    },
    text: {
      fontSize: 16,
      fontWeight: '600',
    },
    smallText: {
      fontSize: 14,
    },
    mediumText: {
      fontSize: 16,
    },
    largeText: {
      fontSize: 18,
    },
    primaryText: {
      color: '#FFFFFF',
    },
    secondaryText: {
      color: '#FFFFFF',
    },
    outlineText: {
      color: colors.primary,
    },
  });

  return (
    <TouchableOpacity 
      style={[
        styles.button, 
        styles[variant], 
        styles[size], 
        style
      ]} 
      disabled={disabled}
      {...props}
    >
      <Text style={[
        styles.text, 
        styles[`${size}Text`], 
        styles[`${variant}Text`]
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default Button; 