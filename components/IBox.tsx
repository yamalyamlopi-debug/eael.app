import React from 'react';
import { View } from 'react-native';
import { Icon } from './Icon';
import { Colors as C } from '../constants/colors';

interface IBoxProps {
  icon: string;
  bg: string;
  col: string;
  size?: number;
  radius?: number;
}

export const IBox: React.FC<IBoxProps> = ({ icon, bg, col, size = 40, radius = 11 }) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: radius,
      backgroundColor: bg,
      borderWidth: 1,
      borderColor: C.border,
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Icon name={icon} size={size * 0.45} color={col} />
  </View>
);
