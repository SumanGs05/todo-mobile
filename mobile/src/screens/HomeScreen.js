import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet, Text, RefreshControl, ActivityIndicator, Animated } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTodo } from '../context/TodoContext';
import CategoryItem from '../components/CategoryItem';
import BottomNav from '../components/BottomNav';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

const HomeScreen = ({ navigation }) => {
  const { categories, loading, fetchCategories, deleteCategory } = useTodo();
  const headerAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchCategories();
    }, [fetchCategories])
  );

  const handleCategoryPress = useCallback((categoryName) => {
    navigation.navigate('TodoList', { category: categoryName });
  }, [navigation]);

  const handleDeleteCategory = useCallback(async (categoryName) => {
    await deleteCategory(categoryName);
    fetchCategories();
  }, [deleteCategory, fetchCategories]);

  const renderCategory = useCallback(({ item, index }) => (
    <CategoryItem
      category={item}
      index={index}
      onPress={handleCategoryPress}
      onDelete={handleDeleteCategory}
    />
  ), [handleCategoryPress, handleDeleteCategory]);

  const keyExtractor = useCallback((item) => item.name, []);

  const ListEmptyComponent = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No tasks yet</Text>
      <Text style={styles.emptySubtext}>Tap + to create your first task</Text>
    </View>
  ), []);

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.header,
          {
            opacity: headerAnim,
            transform: [{
              translateY: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-15, 0],
              })
            }]
          }
        ]}
      >
        <Text style={styles.title}>Tasks</Text>
      </Animated.View>

      {loading && categories.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={colors.primary} size="small" />
        </View>
      ) : (
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={ListEmptyComponent}
          refreshControl={
            <RefreshControl
              refreshing={loading && categories.length > 0}
              onRefresh={fetchCategories}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
          initialNumToRender={10}
          maxToRenderPerBatch={10}
        />
      )}

      <BottomNav navigation={navigation} currentScreen="Home" />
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
  title: {
    fontFamily: fonts.displayBold,
    fontSize: fontSizes.header,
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
    fontSize: fontSizes.category,
    color: colors.secondary,
    marginBottom: 8,
  },
  emptySubtext: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.completed,
  },
});

export default HomeScreen;
