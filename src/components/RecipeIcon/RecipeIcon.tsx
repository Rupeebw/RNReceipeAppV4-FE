import React from 'react';
import { StyleSheet, View } from 'react-native';

interface RecipeIconProps {
  size?: number;
  color?: string;
  backgroundColor?: string;
}

export const RecipeIcon: React.FC<RecipeIconProps> = ({
  size = 100,
  color = '#FF6B35',
  backgroundColor = '#FFFFFF',
}) => {
  const scale = size / 100;
  
  return (
    <View style={[styles.container, { width: size, height: size }]} testID="recipe-icon">
      {/* Background circle */}
      <View 
        style={[
          styles.backgroundCircle, 
          { 
            width: size, 
            height: size, 
            borderRadius: size / 2,
            backgroundColor: color 
          }
        ]} 
      />
      
      {/* Cooking pot */}
      <View 
        style={[
          styles.pot,
          {
            width: 60 * scale,
            height: 40 * scale,
            borderRadius: 20 * scale,
            backgroundColor: backgroundColor,
            top: 20 * scale,
          }
        ]} 
      />
      
      {/* Pot lid */}
      <View 
        style={[
          styles.potLid,
          {
            width: 50 * scale,
            height: 8 * scale,
            borderRadius: 25 * scale,
            backgroundColor: backgroundColor,
            top: 12 * scale,
          }
        ]} 
      />
      
      {/* Steam lines */}
      <View style={[styles.steam, { top: 8 * scale, left: 25 * scale }]}>
        <View style={[styles.steamLine, { width: 4 * scale, height: 8 * scale, borderRadius: 2 * scale, backgroundColor: backgroundColor, opacity: 0.8 }]} />
      </View>
      <View style={[styles.steam, { top: 6 * scale, left: 45 * scale }]}>
        <View style={[styles.steamLine, { width: 4 * scale, height: 8 * scale, borderRadius: 2 * scale, backgroundColor: backgroundColor, opacity: 0.8 }]} />
      </View>
      <View style={[styles.steam, { top: 8 * scale, left: 65 * scale }]}>
        <View style={[styles.steamLine, { width: 4 * scale, height: 8 * scale, borderRadius: 2 * scale, backgroundColor: backgroundColor, opacity: 0.8 }]} />
      </View>
      
      {/* Utensils */}
      <View 
        style={[
          styles.utensil,
          {
            width: 3 * scale,
            height: 25 * scale,
            backgroundColor: backgroundColor,
            top: 5 * scale,
            left: 20 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.utensil,
          {
            width: 3 * scale,
            height: 25 * scale,
            backgroundColor: backgroundColor,
            top: 5 * scale,
            right: 20 * scale,
          }
        ]} 
      />
      
      {/* Spoon */}
      <View 
        style={[
          styles.spoonHandle,
          {
            width: 2 * scale,
            height: 20 * scale,
            backgroundColor: backgroundColor,
            top: 8 * scale,
            right: 15 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.spoonBowl,
          {
            width: 6 * scale,
            height: 4 * scale,
            borderRadius: 3 * scale,
            backgroundColor: backgroundColor,
            top: 28 * scale,
            right: 14 * scale,
          }
        ]} 
      />
      
      {/* Fork tines */}
      <View 
        style={[
          styles.forkTine,
          {
            width: 1.5 * scale,
            height: 15 * scale,
            backgroundColor: backgroundColor,
            top: 10 * scale,
            left: 18 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.forkTine,
          {
            width: 1.5 * scale,
            height: 15 * scale,
            backgroundColor: backgroundColor,
            top: 10 * scale,
            left: 20 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.forkTine,
          {
            width: 1.5 * scale,
            height: 15 * scale,
            backgroundColor: backgroundColor,
            top: 10 * scale,
            left: 22 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.forkTine,
          {
            width: 1.5 * scale,
            height: 15 * scale,
            backgroundColor: backgroundColor,
            top: 10 * scale,
            left: 24 * scale,
          }
        ]} 
      />
      
      {/* Food items in pot */}
      <View 
        style={[
          styles.foodItem,
          {
            width: 8 * scale,
            height: 8 * scale,
            borderRadius: 4 * scale,
            backgroundColor: '#FFD93D',
            top: 25 * scale,
            left: 25 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.foodItem,
          {
            width: 6 * scale,
            height: 6 * scale,
            borderRadius: 3 * scale,
            backgroundColor: '#FF6B6B',
            top: 30 * scale,
            left: 40 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.foodItem,
          {
            width: 7 * scale,
            height: 7 * scale,
            borderRadius: 3.5 * scale,
            backgroundColor: '#4ECDC4',
            top: 25 * scale,
            right: 25 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.foodItem,
          {
            width: 5 * scale,
            height: 5 * scale,
            borderRadius: 2.5 * scale,
            backgroundColor: '#95E1D3',
            top: 35 * scale,
            left: 35 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.foodItem,
          {
            width: 4 * scale,
            height: 4 * scale,
            borderRadius: 2 * scale,
            backgroundColor: '#F7DC6F',
            top: 38 * scale,
            right: 35 * scale,
          }
        ]} 
      />
      
      {/* Heat flames */}
      <View 
        style={[
          styles.flame,
          {
            width: 6 * scale,
            height: 8 * scale,
            borderRadius: 3 * scale,
            backgroundColor: '#FFD93D',
            top: 70 * scale,
            left: 15 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.flame,
          {
            width: 6 * scale,
            height: 8 * scale,
            borderRadius: 3 * scale,
            backgroundColor: '#FF6B6B',
            top: 70 * scale,
            left: 25 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.flame,
          {
            width: 6 * scale,
            height: 8 * scale,
            borderRadius: 3 * scale,
            backgroundColor: '#FFD93D',
            top: 70 * scale,
            left: 35 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.flame,
          {
            width: 6 * scale,
            height: 8 * scale,
            borderRadius: 3 * scale,
            backgroundColor: '#FF6B6B',
            top: 70 * scale,
            left: 45 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.flame,
          {
            width: 6 * scale,
            height: 8 * scale,
            borderRadius: 3 * scale,
            backgroundColor: '#FFD93D',
            top: 70 * scale,
            left: 55 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.flame,
          {
            width: 6 * scale,
            height: 8 * scale,
            borderRadius: 3 * scale,
            backgroundColor: '#FF6B6B',
            top: 70 * scale,
            left: 65 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.flame,
          {
            width: 6 * scale,
            height: 8 * scale,
            borderRadius: 3 * scale,
            backgroundColor: '#FFD93D',
            top: 70 * scale,
            left: 75 * scale,
          }
        ]} 
      />
      <View 
        style={[
          styles.flame,
          {
            width: 6 * scale,
            height: 8 * scale,
            borderRadius: 3 * scale,
            backgroundColor: '#FF6B6B',
            top: 70 * scale,
            left: 85 * scale,
          }
        ]} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  backgroundCircle: {
    position: 'absolute',
  },
  pot: {
    position: 'absolute',
  },
  potLid: {
    position: 'absolute',
  },
  steam: {
    position: 'absolute',
  },
  steamLine: {
    position: 'absolute',
  },
  utensil: {
    position: 'absolute',
    borderRadius: 1,
  },
  spoonHandle: {
    position: 'absolute',
    borderRadius: 1,
  },
  spoonBowl: {
    position: 'absolute',
  },
  forkTine: {
    position: 'absolute',
    borderRadius: 0.5,
  },
  foodItem: {
    position: 'absolute',
  },
  flame: {
    position: 'absolute',
  },
}); 