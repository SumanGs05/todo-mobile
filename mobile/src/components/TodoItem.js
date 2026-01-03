import React, { useState, useCallback } from 'react';
import { Text, Pressable, StyleSheet, Vibration, Animated } from 'react-native';
import { useDoubleTap } from '../hooks/useDoubleTap';
import DeleteModal from './DeleteModal';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const TodoItem = ({ todo, index, onToggle, onDelete }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 300,
      delay: Math.min(index * 50, 250),
      useNativeDriver: true,
    }).start();
  }, []);

  const handleDoubleTap = useCallback(() => {
    Vibration.vibrate(30);
    
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    onToggle(todo._id);
  }, [todo, onToggle, scaleAnim]);

  const handleLongPress = useCallback(() => {
    Vibration.vibrate(50);
    setShowDeleteModal(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    setShowDeleteModal(false);
    onDelete(todo._id);
  }, [todo, onDelete]);

  const handleTap = useDoubleTap(handleDoubleTap);

  return (
    <>
      <Animated.View 
        style={[
          styles.container,
          { 
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }],
          }
        ]}
      >
        <Pressable
          onPress={handleTap}
          onLongPress={handleLongPress}
          delayLongPress={400}
          style={({ pressed }) => [
            styles.touchable,
            pressed && styles.pressed
          ]}
        >
          <Text
            style={[
              styles.text,
              todo.completed && styles.completedText,
            ]}
            numberOfLines={2}
          >
            {todo.title}
          </Text>
        </Pressable>
      </Animated.View>

      <DeleteModal
        visible={showDeleteModal}
        title="Delete Todo"
        message={`Delete "${todo.title}"?`}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.todoItemVertical,
  },
  touchable: {
    paddingHorizontal: spacing.screenPadding,
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.todo,
    color: colors.primary,
    lineHeight: fontSizes.todo * 1.4,
  },
  completedText: {
    color: colors.completed,
    textDecorationLine: 'line-through',
  },
});

export default React.memo(TodoItem);
