import React, { useCallback, useState } from 'react';
import { View, FlatList, StyleSheet, Text, RefreshControl, ActivityIndicator, Animated, TouchableOpacity, Modal, Pressable } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Svg, { Path, Circle } from 'react-native-svg';
import { useAuth } from '../context/AuthContext';
import { useTodo } from '../context/TodoContext';
import CategoryItem from '../components/CategoryItem';
import BottomNav from '../components/BottomNav';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const HomeScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const { categories, loading, fetchCategories, deleteCategory } = useTodo();
  const headerAnim = React.useRef(new Animated.Value(0)).current;
  const [showProfileModal, setShowProfileModal] = useState(false);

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

  const handleLogout = useCallback(async () => {
    setShowProfileModal(false);
    await logout();
  }, [logout]);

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
        <View style={styles.headerRow}>
          <Text style={styles.title}>Tasks</Text>
          <TouchableOpacity 
            style={styles.profileButton}
            onPress={() => setShowProfileModal(true)}
            activeOpacity={0.7}
          >
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Circle cx="12" cy="8" r="4" stroke={colors.primary} strokeWidth={2} />
              <Path
                d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20"
                stroke={colors.primary}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </Svg>
          </TouchableOpacity>
        </View>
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

      {/* Profile Modal */}
      <Modal
        visible={showProfileModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowProfileModal(false)}
      >
        <Pressable 
          style={styles.modalOverlay}
          onPress={() => setShowProfileModal(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.profileInfo}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>
                  {user?.username?.charAt(0).toUpperCase() || 'U'}
                </Text>
              </View>
              <Text style={styles.profileName}>{user?.username || 'User'}</Text>
              <Text style={styles.profileEmail}>{user?.email || ''}</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.logoutButton}
              onPress={handleLogout}
              activeOpacity={0.8}
            >
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9"
                  stroke="#FF3B30"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M16 17L21 12L16 7M21 12H9"
                  stroke="#FF3B30"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={styles.logoutText}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: fontSizes.header,
    color: colors.primary,
  },
  profileButton: {
    padding: 8,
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
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 24,
    width: '80%',
    maxWidth: 300,
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontFamily: fonts.bold,
    fontSize: 28,
    color: colors.background,
  },
  profileName: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.category,
    color: colors.primary,
    marginBottom: 4,
  },
  profileEmail: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.secondary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 59, 48, 0.15)',
    borderRadius: 12,
    padding: 14,
  },
  logoutText: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.todo,
    color: '#FF3B30',
    marginLeft: 8,
  },
});

export default HomeScreen;
