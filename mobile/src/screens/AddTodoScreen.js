import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MotiView } from 'moti';
import Svg, { Path } from 'react-native-svg';
import { useTodo } from '../context/TodoContext';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const PRESET_CATEGORIES = ['Work', 'Personal', 'Health', 'Learning', 'Shopping'];

const AddTodoScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [customCategory, setCustomCategory] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { createTodo } = useTodo();

  const handleClose = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleCategorySelect = useCallback((cat) => {
    setCategory(cat);
    setCustomCategory('');
  }, []);

  const handleCustomCategoryChange = useCallback((text) => {
    setCustomCategory(text);
    if (text.trim()) {
      setCategory(text.trim());
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!title.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await createTodo(title.trim(), category);
      navigation.goBack();
    } catch (error) {
      console.error('Failed to create todo:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [title, category, createTodo, navigation, isSubmitting]);

  const isValid = title.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <MotiView
        from={{ opacity: 0, translateY: 50 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 300 }}
        style={styles.content}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleClose}
            activeOpacity={0.7}
            style={styles.closeButton}
          >
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Path
                d="M18 6L6 18M6 6L18 18"
                stroke={colors.secondary}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Task</Text>
          <TouchableOpacity
            onPress={handleSubmit}
            activeOpacity={0.7}
            disabled={!isValid || isSubmitting}
            style={[styles.saveButton, (!isValid || isSubmitting) && styles.saveButtonDisabled]}
          >
            <Text
              style={[
                styles.saveButtonText,
                (!isValid || isSubmitting) && styles.saveButtonTextDisabled,
              ]}
            >
              {isSubmitting ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputSection}>
          <TextInput
            style={styles.titleInput}
            placeholder="What needs to be done?"
            placeholderTextColor={colors.completed}
            value={title}
            onChangeText={setTitle}
            autoFocus
            multiline
            maxLength={200}
          />
        </View>

        <View style={styles.categorySection}>
          <Text style={styles.sectionLabel}>Category</Text>
          
          <View style={styles.categoryGrid}>
            {PRESET_CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => handleCategorySelect(cat)}
                activeOpacity={0.7}
                style={[
                  styles.categoryChip,
                  category === cat && styles.categoryChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    category === cat && styles.categoryChipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.customCategoryInput}
            placeholder="Or type a custom category..."
            placeholderTextColor={colors.completed}
            value={customCategory}
            onChangeText={handleCustomCategoryChange}
            maxLength={50}
          />
        </View>

        <View style={styles.selectedCategory}>
          <Text style={styles.selectedCategoryLabel}>Adding to:</Text>
          <Text style={styles.selectedCategoryValue}>{category}</Text>
        </View>
      </MotiView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: 24,
  },
  closeButton: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.category,
    color: colors.primary,
  },
  saveButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.todo,
    color: colors.primary,
  },
  saveButtonTextDisabled: {
    color: colors.secondary,
  },
  inputSection: {
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: 16,
  },
  titleInput: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.subheader,
    color: colors.primary,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  categorySection: {
    paddingHorizontal: spacing.screenPadding,
    paddingTop: 24,
  },
  sectionLabel: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.todo,
    color: colors.secondary,
    marginBottom: 16,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  categoryChip: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: colors.completed,
    borderRadius: 20,
  },
  categoryChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  categoryChipText: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.secondary,
  },
  categoryChipTextActive: {
    color: colors.background,
  },
  customCategoryInput: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.todo,
    color: colors.primary,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.completed,
  },
  selectedCategory: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.screenPadding,
    paddingTop: 32,
    gap: 8,
  },
  selectedCategoryLabel: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.secondary,
  },
  selectedCategoryValue: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.small,
    color: colors.primary,
  },
});

export default AddTodoScreen;

