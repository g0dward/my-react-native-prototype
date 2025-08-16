import React, { useState, useRef, useEffect } from 'react';
import { TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { ThemedText } from './ThemedText';

interface FloatingActionButtonProps {
  onPress?: () => void;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ onPress }) => {
  const [isRecording, setIsRecording] = useState(false);
  const insets = useSafeAreaInsets();
  const widthAnim = useRef(new Animated.Value(56)).current;
  
  const handlePress = () => {
    const newState = !isRecording;
    setIsRecording(newState);
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    Animated.spring(widthAnim, {
      toValue: newState ? 120 : 56,
      tension: 150,
      friction: 8,
      useNativeDriver: false,
    }).start();
    
    onPress?.();
  };

  return (
    <Animated.View style={[
      styles.fab,
      { 
        width: widthAnim,
        bottom: insets.bottom + 20 
      }
    ]}>
      <TouchableOpacity 
        style={styles.fabTouchable}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <ThemedText style={styles.fabText}>
          {isRecording ? '● REC' : '+'}
        </ThemedText>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 20,
    height: 56,
    backgroundColor: '#007AFF',
    borderRadius: 28,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  fabTouchable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});