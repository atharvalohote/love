import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import {
  Gesture,
  GestureDetector
} from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from 'react-native-reanimated';


// --- CONSTANTS ---
const SLIDER_WIDTH = 120;
const SLIDER_HEIGHT = 400;
const SLIDER_RADIUS = 40;
const LEVELS = [0, 25, 50, 75, 100];

// --- HELPER FUNCTIONS ---
const clamp = (value: number, lowerBound: number, upperBound: number): number => {
  'worklet';
  return Math.min(Math.max(lowerBound, value), upperBound);
};

// --- HAPTICS HANDLER (must be a named function for runOnJS) ---
function triggerHaptic() {
  try { require('expo-haptics').selectionAsync(); } catch (e) {}
}

// --- SLIDER COMPONENT ---
type VibrationSliderProps = {
  value: number;
  onValueChange: (newValue: number) => void;
  onSlidingComplete?: (value: number) => void;
  minimumValue?: number;
  maximumValue?: number;
  step?: number;
};

const VibrationSlider = ({
  value,
  onValueChange,
  onSlidingComplete = () => {},
  minimumValue = 0,
  maximumValue = 100,
  step = 1,
}: VibrationSliderProps) => {
  const translateY = useSharedValue(0);
  const isPressed = useSharedValue(false);
  const context = useSharedValue<{ y: number }>({ y: 0 });
  const animatedValue = useSharedValue(value);
  const lastLevel = useSharedValue(-1);

  // Convert value to Y position on the slider
  const valueToY = (val: number): number => {
    'worklet';
    const percent = (val - minimumValue) / (maximumValue - minimumValue);
    return (1 - percent) * SLIDER_HEIGHT;
  };

  // Convert Y position to value
  const yToValue = (y: number): number => {
    'worklet';
    const percent = 1 - y / SLIDER_HEIGHT;
    return percent * (maximumValue - minimumValue) + minimumValue;
  };

  useEffect(() => {
    translateY.value = withSpring(valueToY(value), { damping: 15, stiffness: 200 });
    animatedValue.value = value;
  }, [value, minimumValue, maximumValue]);

  const getLevelIndex = (val: number) => {
    let idx = 0;
    for (let i = 0; i < LEVELS.length; i++) {
      if (val >= LEVELS[i]) idx = i;
    }
    return idx;
  };

  const handleGesture = (y: number) => {
    'worklet';
    const clampedY = clamp(y, 0, SLIDER_HEIGHT);
    translateY.value = clampedY;
    const logicalValue = yToValue(clampedY);
    const snappedValue = Math.round(logicalValue / step) * step;
    animatedValue.value = snappedValue;
    runOnJS(onValueChange)(snappedValue);

    const currentLevel = getLevelIndex(snappedValue);
    if (currentLevel !== lastLevel.value) {
      lastLevel.value = currentLevel;
      runOnJS(triggerHaptic)();
    }
  };

  const tapGesture = Gesture.Tap()
    .maxDuration(250)
    .onStart((event) => {
      'worklet';
      isPressed.value = true;
      handleGesture(event.y);
    })
    .onEnd(() => {
      'worklet';
      isPressed.value = false;
      const finalValue = animatedValue.value;
      runOnJS(onSlidingComplete)(finalValue);
    });

  const panGesture = Gesture.Pan()
    .onBegin((event) => {
      'worklet';
      context.value = { y: translateY.value };
      isPressed.value = true;
    })
    .onUpdate((event) => {
      'worklet';
      const newY = context.value.y + event.translationY;
      handleGesture(newY);
    })
    .onEnd(() => {
      'worklet';
      isPressed.value = false;
      const finalValue = animatedValue.value;
      runOnJS(onSlidingComplete)(finalValue);
    });

  const composedGesture = Gesture.Race(tapGesture, panGesture);

  const fillAnimatedStyle = useAnimatedStyle(() => {
    'worklet';
    const height = SLIDER_HEIGHT - translateY.value;
    return {
      height: clamp(height, 0, SLIDER_HEIGHT),
    };
  });

  // Render tick marks for levels
  const renderTicks = () => {
    return LEVELS.map((level) => {
      const y = valueToY(level);
      return (
        <View
          key={level}
          style={[
            styles.tick,
            { top: y - 1, left: SLIDER_WIDTH - 18 },
          ]}
        />
      );
    });
  };

  return (
    <View style={styles.sliderComponentContainer}>
      <GestureDetector gesture={composedGesture}>
        <View style={styles.sliderContainer}>
          <Animated.View style={[styles.activeTrack, fillAnimatedStyle]} />
          {renderTicks()}
        </View>
      </GestureDetector>
    </View>
  );
};

// --- EXAMPLE USAGE SCREEN ---
export default function App() {
  const [sliderValue, setSliderValue] = useState(30);
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Image
        source={require('../assets/back.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <VibrationSlider
          value={sliderValue}
          onValueChange={setSliderValue}
          onSlidingComplete={(v) => {}}
        />
      </View>
    </View>
  );
}

// --- STYLESHEET ---
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderComponentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 120,
  },
  sliderContainer: {
    width: SLIDER_WIDTH,
    height: SLIDER_HEIGHT,
    borderRadius: SLIDER_RADIUS,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  activeTrack: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#6750A4',
    borderBottomLeftRadius: SLIDER_RADIUS,
    borderBottomRightRadius: SLIDER_RADIUS,
    borderTopLeftRadius: SLIDER_RADIUS,
    borderTopRightRadius: SLIDER_RADIUS,
    zIndex: 1,
  },
  tick: {
    position: 'absolute',
    width: 16,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#B0A7C3',
    zIndex: 10,
  },
});
