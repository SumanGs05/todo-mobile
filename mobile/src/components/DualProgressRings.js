import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { colors, fonts, fontSizes } from '../constants/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const DualProgressRings = ({
  outerProgress = 0,
  innerProgress = 0,
  codingHours = 0,
  size = 240,
}) => {
  const outerAnimatedProgress = useSharedValue(0);
  const innerAnimatedProgress = useSharedValue(0);

  const outerStrokeWidth = 12;
  const innerStrokeWidth = 10;
  const gap = 16;
  
  const outerRadius = (size - outerStrokeWidth) / 2;
  const innerRadius = outerRadius - gap - innerStrokeWidth;
  
  const outerCircumference = 2 * Math.PI * outerRadius;
  const innerCircumference = 2 * Math.PI * innerRadius;
  
  const center = size / 2;

  useEffect(() => {
    outerAnimatedProgress.value = withTiming(outerProgress, {
      duration: 1200,
      easing: Easing.out(Easing.cubic),
    });
    innerAnimatedProgress.value = withDelay(
      200,
      withTiming(innerProgress, {
        duration: 1200,
        easing: Easing.out(Easing.cubic),
      })
    );
  }, [outerProgress, innerProgress]);

  const outerAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: outerCircumference * (1 - outerAnimatedProgress.value / 100),
  }));

  const innerAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: innerCircumference * (1 - innerAnimatedProgress.value / 100),
  }));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <G rotation="-90" origin={`${center}, ${center}`}>
          {/* Outer ring track */}
          <Circle
            cx={center}
            cy={center}
            r={outerRadius}
            stroke={colors.progressRing.track}
            strokeWidth={outerStrokeWidth}
            fill="none"
          />
          {/* Outer ring progress */}
          <AnimatedCircle
            cx={center}
            cy={center}
            r={outerRadius}
            stroke={colors.progressRing.outer}
            strokeWidth={outerStrokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={outerCircumference}
            animatedProps={outerAnimatedProps}
          />

          {/* Inner ring track */}
          <Circle
            cx={center}
            cy={center}
            r={innerRadius}
            stroke={colors.progressRing.track}
            strokeWidth={innerStrokeWidth}
            fill="none"
          />
          {/* Inner ring progress */}
          <AnimatedCircle
            cx={center}
            cy={center}
            r={innerRadius}
            stroke={colors.progressRing.inner}
            strokeWidth={innerStrokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={innerCircumference}
            animatedProps={innerAnimatedProps}
          />
        </G>
      </Svg>

      <View style={styles.labelContainer}>
        <Text style={styles.percentage}>{Math.round(outerProgress)}%</Text>
        <Text style={styles.sublabel}>completed</Text>
        <Text style={styles.codingHours}>{codingHours}h coded</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentage: {
    fontFamily: fonts.bold,
    fontSize: 42,
    color: colors.primary,
  },
  sublabel: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.secondary,
    marginTop: 2,
  },
  codingHours: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.progressRing.inner,
    marginTop: 8,
  },
});

export default DualProgressRings;

