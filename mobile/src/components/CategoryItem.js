import React, { useCallback, useState } from 'react';
import { Text, Pressable, StyleSheet, Vibration, Animated } from 'react-native';
import DeleteModal from './DeleteModal';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const CategoryItem = ({ category, index, onPress, onDelete }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const opacityAnim = React.useRef(new Animated.Value(0)).current;
  const translateXAnim = React.useRef(new Animated.Value(-20)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 350,
        delay: Math.min(index * 60, 300),
        useNativeDriver: true,
      }),
      Animated.timing(translateXAnim, {
        toValue: 0,
        duration: 350,
        delay: Math.min(index * 60, 300),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLongPress = useCallback(() => {
    Vibration.vibrate(50);
    setShowDeleteModal(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    setShowDeleteModal(false);
    onDelete(category.name);
  }, [category, onDelete]);

  return (
    <>
      <Animated.View
        style={{
          opacity: opacityAnim,
          transform: [{ translateX: translateXAnim }],
        }}
      >
        <Pressable
          onPress={() => onPress(category.name)}
          onLongPress={handleLongPress}
          delayLongPress={400}
          style={({ pressed }) => [
            styles.container,
            pressed && styles.pressed
          ]}
        >
          <Text style={styles.name}>{category.name}</Text>
          <Text style={styles.count}>{category.pending}</Text>
        </Pressable>
      </Animated.View>

      <DeleteModal
        visible={showDeleteModal}
        title="Delete Task"
        message={`Delete "${category.name}" and all ${category.total} todos?`}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.listItemVertical,
    paddingHorizontal: spacing.screenPadding,
  },
  pressed: {
    opacity: 0.7,
  },
  name: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.category,
    color: colors.primary,
  },
  count: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.category,
    color: colors.secondary,
  },
});

export default React.memo(CategoryItem);
