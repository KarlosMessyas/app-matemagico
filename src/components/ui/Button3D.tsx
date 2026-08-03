import React from 'react';
import { Text, TouchableOpacity, StyleSheet, TouchableOpacityProps, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/Colors';

interface Button3DProps extends TouchableOpacityProps {
  title: string;
  isLoading?: boolean; 
}

export function Button3D({ title, isLoading, ...rest }: Button3DProps) {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.8} {...rest}>
      <LinearGradient
        colors={['#FFD147', Colors.accent]} 
        style={styles.gradientContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {isLoading ? (
          <ActivityIndicator color={Colors.white} />
        ) : (
          <Text style={styles.text}>{title}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 55, 
    borderRadius: 30, 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5, 
    marginTop: 20,
    overflow: 'hidden', 
  },
  gradientContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderTopWidth: 1.5,
    borderTopColor: '#FFE59B', 
    borderBottomWidth: 2,
    borderBottomColor: '#CC9300',
    borderRadius: 30,
  },
  text: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: 'bold', 
    textTransform: 'uppercase', 
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
});