import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { MotiView } from 'moti';
import Svg, { Path } from 'react-native-svg';
import { useTodo } from '../context/TodoContext';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const PRESET_CATEGORIES = ['Work', 'Personal', 'Health', 'Learning', 'Shopping'];

const AddTodoScreen = ({ navigation, route }) => {
  const { category: initialCategory, mode = 'task' } = route.params || {};
  
  // mode: 'task' = adding new task (from Home), 'todo' = adding todos to existing task
  const isTaskMode = mode === 'task';
  const [titles, setTitles] = useState(['']);
  const [category, setCategory] = useState(initialCategory || 'General');
  const [customCategory, setCustomCategory] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedCount, setSavedCount] = useState(0);
  const inputRefs = useRef([]);
  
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

  const handleTitleChange = useCallback((text, index) => {
    setTitles(prev => {
      const newTitles = [...prev];
      newTitles[index] = text;
      return newTitles;
    });
  }, []);

  const handleAddMore = useCallback(() => {
    setTitles(prev => [...prev, '']);
    setTimeout(() => {
      const lastIndex = inputRefs.current.length - 1;
      inputRefs.current[lastIndex]?.focus();
    }, 100);
  }, []);

  const handleRemoveInput = useCallback((index) => {
    if (titles.length <= 1) return;
    setTitles(prev => prev.filter((_, i) => i !== index));
  }, [titles.length]);

  const handleSubmit = useCallback(async () => {
    const validTitles = titles.filter(t => t.trim());
    if (validTitles.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    try {
      let count = 0;
      for (const title of validTitles) {
        await createTodo(title.trim(), category);
        count++;
        setSavedCount(count);
      }
      setTimeout(() => {
        navigation.goBack();
      }, 300);
    } catch (error) {
      console.error('Failed to create:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [titles, category, createTodo, navigation, isSubmitting]);

  const validCount = titles.filter(t => t.trim()).length;
  const isValid = validCount > 0;

  // Dynamic labels based on mode
  const headerTitle = isTaskMode ? 'New Task' : `Add to ${category}`;
  const itemLabel = isTaskMode ? 'Todos for this task' : 'Todos';
  const placeholder = isTaskMode ? "First todo in this task..." : "What needs to be done?";
  const addMoreLabel = 'Add another todo';
  const saveLabel = isTaskMode 
    ? `Create Task${validCount > 0 ? ` (${validCount} todo${validCount > 1 ? 's' : ''})` : ''}`
    : `Add${validCount > 1 ? ` (${validCount})` : ''}`;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <MotiView
        from={{ opacity: 0, translateY: 30 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 250 }}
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
          <Text style={styles.headerTitle}>
            {isSubmitting ? `Saving ${savedCount}/${validCount}...` : headerTitle}
          </Text>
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
              {isSubmitting ? '...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Task name input - only in task mode */}
          {isTaskMode && (
            <View style={styles.taskNameSection}>
              <Text style={styles.sectionLabel}>Task Name</Text>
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
                placeholder="Or type a custom task name..."
                placeholderTextColor={colors.completed}
                value={customCategory}
                onChangeText={handleCustomCategoryChange}
                maxLength={50}
              />
            </View>
          )}

          {/* Todos input */}
          <View style={styles.inputSection}>
            <Text style={styles.sectionLabel}>{itemLabel}</Text>
            {titles.map((title, index) => (
              <MotiView
                key={index}
                from={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'timing', duration: 150 }}
                style={styles.inputRow}
              >
                <TextInput
                  ref={ref => inputRefs.current[index] = ref}
                  style={styles.titleInput}
                  placeholder={index === 0 ? placeholder : "Add another todo..."}
                  placeholderTextColor={colors.completed}
                  value={title}
                  onChangeText={(text) => handleTitleChange(text, index)}
                  autoFocus={index === 0 && !isTaskMode}
                  maxLength={200}
                  returnKeyType="next"
                  onSubmitEditing={handleAddMore}
                />
                {titles.length > 1 && (
                  <TouchableOpacity
                    onPress={() => handleRemoveInput(index)}
                    style={styles.removeButton}
                    activeOpacity={0.7}
                  >
                    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M18 6L6 18M6 6L18 18"
                        stroke={colors.completed}
                        strokeWidth={2}
                        strokeLinecap="round"
                      />
                    </Svg>
                  </TouchableOpacity>
                )}
              </MotiView>
            ))}
            
            <TouchableOpacity
              onPress={handleAddMore}
              style={styles.addMoreButton}
              activeOpacity={0.7}
            >
              <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 5V19M5 12H19"
                  stroke={colors.secondary}
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.addMoreText}>{addMoreLabel}</Text>
            </TouchableOpacity>
          </View>

          {/* Summary */}
          <View style={styles.summary}>
            <Text style={styles.summaryLabel}>
              {isTaskMode ? 'Creating task:' : 'Adding to:'}
            </Text>
            <Text style={styles.summaryValue}>{category}</Text>
            {validCount > 0 && (
              <Text style={styles.summaryCount}>
                {validCount} todo{validCount > 1 ? 's' : ''}
              </Text>
            )}
          </View>
        </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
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
    flex: 1,
    textAlign: 'center',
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
  taskNameSection: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
    marginBottom: 8,
  },
  inputSection: {
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: 16,
  },
  sectionLabel: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.todo,
    color: colors.secondary,
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleInput: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fontSizes.todo,
    color: colors.primary,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.completed,
  },
  removeButton: {
    padding: 8,
    marginLeft: 8,
  },
  addMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  addMoreText: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.secondary,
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
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.screenPadding,
    paddingTop: 24,
    gap: 8,
  },
  summaryLabel: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.secondary,
  },
  summaryValue: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.small,
    color: colors.primary,
  },
  summaryCount: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.completed,
    marginLeft: 'auto',
  },
});

export default AddTodoScreen;
