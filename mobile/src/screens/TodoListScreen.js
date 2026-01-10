import React, { useCallback, useMemo } from 'react';
import { View, FlatList, StyleSheet, Text, Pressable, RefreshControl, ActivityIndicator, Animated } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Svg, { Path } from 'react-native-svg';
import { useTodo } from '../context/TodoContext';
import TodoItem from '../components/TodoItem';
import BottomNav from '../components/BottomNav';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const TodoListScreen = ({ navigation, route }) => {
  const { category } = route.params;
  const { todos, loading, fetchTodosByCategory, toggleTodo, deleteTodo } = useTodo();
  const headerAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 350,
      useNativeDriver: true,
    }).start();
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchTodosByCategory(category);
    }, [fetchTodosByCategory, category])
  );

  const handleToggle = useCallback((todoId) => {
    toggleTodo(todoId);
  }, [toggleTodo]);

  const handleDelete = useCallback((todoId) => {
    deleteTodo(todoId);
  }, [deleteTodo]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const renderTodo = useCallback(({ item, index }) => (
    <TodoItem
      todo={item}
      index={index}
      onToggle={handleToggle}
      onDelete={handleDelete}
    />
  ), [handleToggle, handleDelete]);

  const keyExtractor = useCallback((item) => item._id, []);

  const ListEmptyComponent = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No todos yet</Text>
      <Text style={styles.emptySubtext}>Tap + to add todos</Text>
    </View>
  ), []);

  const sortedTodos = useMemo(() => {
    return [...todos].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [todos]);

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.header,
          { opacity: headerAnim }
        ]}
      >
        <Pressable
          onPress={handleBack}
          style={({ pressed }) => [styles.backButton, pressed && { opacity: 0.6 }]}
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
        </Pressable>

        <Animated.View
          style={{
            transform: [{
              translateX: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-10, 0],
              })
            }]
          }}
        >
          <Text style={styles.title}>{category}</Text>
          {todos.length > 0 && (
            <Text style={styles.subtitle}>{completedCount}/{todos.length} done</Text>
          )}
        </Animated.View>
      </Animated.View>

      {loading && todos.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={colors.primary} size="small" />
        </View>
      ) : (
        <FlatList
          data={sortedTodos}
          renderItem={renderTodo}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={ListEmptyComponent}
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
      )}

      <BottomNav 
        navigation={navigation} 
        currentScreen="TodoList" 
        currentCategory={category}
      />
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
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.secondary,
    marginTop: 4,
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
