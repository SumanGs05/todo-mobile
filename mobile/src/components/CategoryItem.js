import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { colors, fonts, fontSizes, spacing, animations } from '../constants/theme';

const CategoryItem = ({ category, index, onPress }) => {
  return (
    <MotiView
      from={{ opacity: 0, translateX: -20 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{
        type: 'timing',
        duration: 400,
        delay: index * animations.categoryStaggerDelay,
      }}
    >
      <TouchableOpacity
        onPress={() => onPress(category.name)}
        activeOpacity={0.7}
        style={styles.container}
      >
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.count}>{category.pending}</Text>
      </TouchableOpacity>
    </MotiView>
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

