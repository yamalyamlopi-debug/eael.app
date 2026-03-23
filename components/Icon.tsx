import React from 'react';
import { Svg, Path, Circle, Rect, Ellipse, Polyline } from 'react-native-svg';
import { Colors as C } from '../constants/colors';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 20, color = C.text2 }) => {
  const p = {
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  const icons: Record<string, React.ReactNode> = {
    home: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" {...p} />
        <Path d="M9 21V12h6v9" {...p} />
      </Svg>
    ),
    bolt: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M13 2L4.5 13.5H11L10 22l9-11.5H13L13 2z" {...p} />
      </Svg>
    ),
    chat: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" {...p} />
      </Svg>
    ),
    user: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle cx="12" cy="8" r="4" {...p} />
        <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" {...p} />
      </Svg>
    ),
    send: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" {...p} />
      </Svg>
    ),
    robot: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Rect x="2" y="8" width="20" height="14" rx="3" {...p} />
        <Path d="M12 2v6M8 14h.01M16 14h.01M8 18h8" {...p} />
        <Circle cx="12" cy="2" r="1" {...p} />
      </Svg>
    ),
    pen: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" {...p} />
      </Svg>
    ),
    chart: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M18 20V10M12 20V4M6 20v-6" {...p} />
      </Svg>
    ),
    bell: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" {...p} />
      </Svg>
    ),
    mail: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" {...p} />
        <Polyline points="22,6 12,13 2,6" {...p} />
      </Svg>
    ),
    users: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" {...p} />
        <Circle cx="9" cy="7" r="4" {...p} />
        <Path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" {...p} />
      </Svg>
    ),
    check: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M5 12l5 5L19 7" {...{ ...p, strokeWidth: 2.5 }} />
      </Svg>
    ),
    chevr: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M9 18l6-6-6-6" {...p} />
      </Svg>
    ),
    chevl: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M15 18l-6-6 6-6" {...p} />
      </Svg>
    ),
    plus: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M12 5v14M5 12h14" {...{ ...p, strokeWidth: 2 }} />
      </Svg>
    ),
    edit: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" {...p} />
        <Path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" {...p} />
      </Svg>
    ),
    lock: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Rect x="3" y="11" width="18" height="11" rx="2" {...p} />
        <Path d="M7 11V7a5 5 0 0110 0v4" {...p} />
      </Svg>
    ),
    plug: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M12 22v-5M9 7V2M15 7V2M7 7h10l-1 9a5 5 0 01-8 0L7 7z" {...p} />
      </Svg>
    ),
    set: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle cx="12" cy="12" r="3" {...p} />
        <Path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" {...p} />
      </Svg>
    ),
    out: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" {...p} />
      </Svg>
    ),
    star: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" fill={color} stroke="none" />
      </Svg>
    ),
    globe: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle cx="12" cy="12" r="10" {...p} />
        <Path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" {...p} />
      </Svg>
    ),
    link: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" {...p} />
        <Path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" {...p} />
      </Svg>
    ),
    mic: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Rect x="9" y="2" width="6" height="11" rx="3" {...p} />
        <Path d="M5 10a7 7 0 0014 0M12 19v3M8 22h8" {...p} />
      </Svg>
    ),
    attach: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" {...p} />
      </Svg>
    ),
    close: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M18 6L6 18M6 6l12 12" {...{ ...p, strokeWidth: 2 }} />
      </Svg>
    ),
    arrd: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M12 5v14M6 13l6 6 6-6" {...p} />
      </Svg>
    ),
    hook: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M5.5 12a6.5 6.5 0 0112.6-2.2" {...p} />
        <Circle cx="12" cy="19" r="3" {...p} />
        <Path d="M9.1 17H5a3 3 0 110-6h.5M14.9 7H20a3 3 0 110 6h-.5" {...p} />
      </Svg>
    ),
    db: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Ellipse cx="12" cy="5" rx="9" ry="3" {...p} />
        <Path d="M21 5v7c0 1.66-4.03 3-9 3S3 13.66 3 12V5M21 12v7c0 1.66-4.03 3-9 3s-9-1.34-9-3v-7" {...p} />
      </Svg>
    ),
    sched: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Rect x="3" y="4" width="18" height="18" rx="2" {...p} />
        <Path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4" {...p} />
      </Svg>
    ),
  };

  return (
    icons[name] || (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth={1.8} fill="none" />
      </Svg>
    )
  );
};
