import React, { useState, useCallback } from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { useDoubleTap } from '../hooks/useDoubleTap';
import { colors, fonts, fontSizes, spacing, animations } from '../constants/theme';

const TodoItem = ({ todo, index, onComplete }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleDoubleTap = useCallback(() => {
    if (todo.completed || isAnimating) return;
    
    setIsAnimating(true);
    
    setTimeout(() => {
      onComplete(todo._id);
    }, animations.completionDuration);
  }, [todo, isAnimating, onComplete]);

  const handleTap = useDoubleTap(handleDoubleTap);

  return (
    <MotiView
      from={{ opacity: 0, translateX: -20 }}
      animate={{ 
        opacity: isAnimating ? 0 : 1, 
        translateX: 0,
        scale: isAnimating ? 0.8 : 1,
      }}
      transition={{
        type: 'timing',
        duration: isAnimating ? animations.completionDuration : 400,
        delay: isAnimating ? 0 : index * animations.staggerDelay,
      }}
      style={styles.container}
    >
      <TouchableOpacity
        onPress={handleTap}
        activeOpacity={0.8}
        style={styles.touchable}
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
      </TouchableOpacity>
    </MotiView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.todoItemVertical,
  },
  touchable: {
    paddingHorizontal: spacing.screenPadding,
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.todo,
    color: colors.primary,
    lineHeight: fontSizes.todo * 1.3,
  },
  completedText: {
    color: colors.completed,
    textDecorationLine: 'line-through',
  },
});

export default React.memo(TodoItem);

