import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type BadgeType = 'green' | 'orange' | 'red' | 'blue' | 'purple';

interface BadgeProps {
  text: string;
  type?: BadgeType;
  dot?: boolean;
}

const COLORS: Record<BadgeType, [string, string]> = {
  green:  ['#28c76f', 'rgba(40,199,111,.12)'],
  orange: ['#ff9f0a', 'rgba(255,159,10,.12)'],
  red:    ['#ff3b30', 'rgba(255,59,48,.12)'],
  blue:   ['#0071e3', 'rgba(0,113,227,.12)'],
  purple: ['#8e44ef', 'rgba(142,68,239,.12)'],
};

export const Badge: React.FC<BadgeProps> = ({ text, type = 'green', dot = true }) => {
  const [col, bg] = COLORS[type];
  return (
    <View style={[s.wrap, { backgroundColor: bg }]}>
      {dot && <View style={[s.dot, { backgroundColor: col }]} />}
      <Text style={[s.txt, { color: col }]}>{text}</Text>
    </View>
  );
};

const s = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  txt: {
    fontSize: 11,
    fontWeight: '600',
  },
});
