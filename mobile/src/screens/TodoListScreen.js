import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet, Text, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MotiView } from 'moti';
import Svg, { Path } from 'react-native-svg';
import { useTodo } from '../context/TodoContext';
import TodoItem from '../components/TodoItem';
import BottomNav from '../components/BottomNav';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const TodoListScreen = ({ navigation, route }) => {
  const { category } = route.params;
  const { todos, loading, fetchTodosByCategory, toggleTodo } = useTodo();

  useFocusEffect(
    useCallback(() => {
      fetchTodosByCategory(category);
    }, [fetchTodosByCategory, category])
  );

  const handleComplete = useCallback((todoId) => {
    toggleTodo(todoId);
  }, [toggleTodo]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const renderTodo = useCallback(({ item, index }) => (
    <TodoItem
      todo={item}
      index={index}
      onComplete={handleComplete}
    />
  ), [handleComplete]);

  const keyExtractor = useCallback((item) => item._id, []);

  const ListEmptyComponent = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No tasks in {category}</Text>
      <Text style={styles.emptySubtext}>Double-tap to complete tasks</Text>
    </View>
  ), [category]);

  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <View style={styles.container}>
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: 'timing', duration: 400 }}
        style={styles.header}
      >
        <TouchableOpacity
          onPress={handleBack}
          activeOpacity={0.7}
          style={styles.backButton}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path
              d="M19 12H5M12 19L5 12L12 5"
              stroke={colors.primary}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </TouchableOpacity>

        <MotiView
          from={{ opacity: 0, translateX: -10 }}
          animate={{ opacity: 1, translateX: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 100 }}
        >
          <Text style={styles.title}>{category}</Text>
        </MotiView>
      </MotiView>

      {loading && todos.length === 0 && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={colors.primary} size="small" />
        </View>
      )}

      <FlatList
        data={sortedTodos}
        renderItem={renderTodo}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={!loading ? ListEmptyComponent : null}
        refreshControl={
          <RefreshControl
            refreshing={loading && todos.length > 0}
            onRefresh={() => fetchTodosByCategory(category)}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        initialNumToRender={15}
        maxToRenderPerBatch={10}
      />

      <BottomNav navigation={navigation} currentScreen="TodoList" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: spacing.screenPadding,
  },
  backButton: {
    marginBottom: 16,
    padding: 4,
    marginLeft: -4,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: fontSizes.subheader,
    color: colors.primary,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: spacing.bottomNavHeight + spacing.safeAreaBottom + 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.todo,
    color: colors.secondary,
    marginBottom: 8,
  },
  emptySubtext: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.completed,
  },
});

export default TodoListScreen;

