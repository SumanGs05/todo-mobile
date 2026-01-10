import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, spacing } from '../constants/theme';

const BottomNav = ({ navigation, currentScreen, currentCategory }) => {
  const handlePress = (screen) => {
    if (screen === currentScreen) return;
    navigation.navigate(screen);
  };

  const handleAddPress = () => {
    if (currentScreen === 'TodoList' && currentCategory) {
      navigation.navigate('AddTodo', { category: currentCategory, mode: 'todo' });
    } else {
      navigation.navigate('AddTodo', { mode: 'task' });
    }
  };

  return (
    <View style={styles.container}>
      {/* Home Icon */}
      <Pressable
        onPress={() => handlePress('Home')}
        style={({ pressed }) => [styles.navItem, pressed && { opacity: 0.6 }]}
      >
        <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
          <Path
            d="M3 9.5L12 3L21 9.5V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9.5Z"
            stroke={currentScreen === 'Home' ? colors.primary : colors.secondary}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M9 22V12H15V22"
            stroke={currentScreen === 'Home' ? colors.primary : colors.secondary}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </Pressable>

      {/* Add Button */}
      <Pressable
        onPress={handleAddPress}
        style={({ pressed }) => [styles.addButton, pressed && { transform: [{ scale: 0.95 }] }]}
      >
        <View style={styles.addButtonInner}>
          <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 5V19M5 12H19"
              stroke={colors.background}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>
      </Pressable>

      {/* Progress Icon */}
      <Pressable
        onPress={() => handlePress('Progress')}
        style={({ pressed }) => [styles.navItem, pressed && { opacity: 0.6 }]}
      >
        <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
          <Circle
            cx="12"
            cy="12"
            r="9"
            stroke={currentScreen === 'Progress' ? colors.primary : colors.secondary}
            strokeWidth={2}
          />
          <Path
            d="M12 7V12L15 15"
            stroke={currentScreen === 'Progress' ? colors.primary : colors.secondary}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: spacing.bottomNavHeight + spacing.safeAreaBottom,
    backgroundColor: colors.background,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    paddingTop: 16,
    paddingBottom: spacing.safeAreaBottom,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
  },
  addButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -12,
  },
});

export default BottomNav;
