import React, { useRef } from 'react';
import { TouchableOpacity, Animated } from 'react-native';
import { Colors as C } from '../constants/colors';

interface ToggleProps {
  value: boolean;
  onChange: (val: boolean) => void;
}

export const Toggle: React.FC<ToggleProps> = ({ value, onChange }) => {
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  const toggle = () => {
    const newVal = !value;
    Animated.spring(anim, {
      toValue: newVal ? 1 : 0,
      useNativeDriver: true,
      tension: 200,
      friction: 15,
    }).start();
    onChange(newVal);
  };

  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 21],
  });

  const bg = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [C.bg3, C.green],
  });

  return (
    <TouchableOpacity onPress={toggle} activeOpacity={0.9}>
      <Animated.View
        style={{
          width: 46,
          height: 27,
          borderRadius: 14,
          backgroundColor: bg,
          justifyContent: 'center',
        }}
      >
        <Animated.View
          style={{
            width: 23,
            height: 23,
            borderRadius: 12,
            backgroundColor: '#fff',
            shadowColor: '#000',
            shadowOpacity: 0.2,
            shadowRadius: 3,
            shadowOffset: { width: 0, height: 2 },
            elevation: 3,
            transform: [{ translateX }],
          }}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};
