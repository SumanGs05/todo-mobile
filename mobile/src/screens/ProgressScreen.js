import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Text, ScrollView, RefreshControl, Pressable, Modal, Animated } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Svg, { Path } from 'react-native-svg';
import { useTodo } from '../context/TodoContext';
import DualProgressRings from '../components/DualProgressRings';
import ActivityHeatmap from '../components/ActivityHeatmap';
import BottomNav from '../components/BottomNav';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const ProgressScreen = ({ navigation }) => {
  const { 
    categories,
    stats, 
    heatmap, 
    streak, 
    codingHours, 
    loading, 
    selectedCategory,
    fetchAllProgress,
    fetchCategories,
    selectProgressCategory,
  } = useTodo();

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchCategories();
      fetchAllProgress(selectedCategory);
    }, [fetchAllProgress, fetchCategories, selectedCategory])
  );

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleCategorySelect = useCallback((category) => {
    selectProgressCategory(category);
    setShowCategoryModal(false);
  }, [selectProgressCategory]);

  const codingHoursPercentage = Math.min((codingHours.hours / codingHours.target) * 100, 100);
  const visibleCategories = categories.slice(0, 3);
  const hasMoreCategories = categories.length > 3;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => fetchAllProgress(selectedCategory)}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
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
          <Text style={styles.title}>Progress</Text>
        </Animated.View>

        {/* Category Filter */}
        <Animated.View style={[styles.filterContainer, { opacity: fadeAnim }]}>
          <View style={styles.filterRow}>
            <Pressable
              onPress={() => handleCategorySelect(null)}
              style={({ pressed }) => [
                styles.filterChip,
                selectedCategory === null && styles.filterChipActive,
                pressed && { opacity: 0.7 }
              ]}
            >
              <Text style={[
                styles.filterText,
                selectedCategory === null && styles.filterTextActive,
              ]}>All</Text>
            </Pressable>
            
            {visibleCategories.map((cat) => (
              <Pressable
                key={cat.name}
                onPress={() => handleCategorySelect(cat.name)}
                style={({ pressed }) => [
                  styles.filterChip,
                  selectedCategory === cat.name && styles.filterChipActive,
                  pressed && { opacity: 0.7 }
                ]}
              >
                <Text style={[
                  styles.filterText,
                  selectedCategory === cat.name && styles.filterTextActive,
                ]}>{cat.name}</Text>
              </Pressable>
            ))}

            {hasMoreCategories && (
              <Pressable
                onPress={() => setShowCategoryModal(true)}
                style={({ pressed }) => [styles.moreButton, pressed && { opacity: 0.7 }]}
              >
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path d="M6 9L12 15L18 9" stroke={colors.secondary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </Pressable>
            )}
          </View>
        </Animated.View>

        <Animated.View style={[styles.ringsContainer, { opacity: fadeAnim }]}>
          <DualProgressRings
            outerProgress={stats.percentage}
            innerProgress={codingHoursPercentage}
            codingHours={codingHours.hours}
            size={240}
          />
        </Animated.View>

        <Animated.View style={[styles.statsRow, { opacity: fadeAnim }]}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.completed}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </Animated.View>

        <View style={styles.heatmapSection}>
          <Text style={styles.sectionTitle}>Activity</Text>
          <ActivityHeatmap data={heatmap} />
        </View>

        <View style={styles.streakContainer}>
          <Text style={styles.streakValue}>{streak}</Text>
          <Text style={styles.streakLabel}>day streak</Text>
        </View>
      </ScrollView>

      {/* Category Modal */}
      <Modal
        visible={showCategoryModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCategoryModal(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowCategoryModal(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Category</Text>
            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              <Pressable
                onPress={() => handleCategorySelect(null)}
                style={({ pressed }) => [
                  styles.modalItem,
                  selectedCategory === null && styles.modalItemActive,
                  pressed && { opacity: 0.7 }
                ]}
              >
                <Text style={[styles.modalItemText, selectedCategory === null && styles.modalItemTextActive]}>
                  All Categories
                </Text>
              </Pressable>

              {categories.map((cat) => (
                <Pressable
                  key={cat.name}
                  onPress={() => handleCategorySelect(cat.name)}
                  style={({ pressed }) => [
                    styles.modalItem,
                    selectedCategory === cat.name && styles.modalItemActive,
                    pressed && { opacity: 0.7 }
                  ]}
                >
                  <Text style={[styles.modalItemText, selectedCategory === cat.name && styles.modalItemTextActive]}>
                    {cat.name}
                  </Text>
                  <Text style={styles.modalItemCount}>{cat.completed}/{cat.total}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>

      <BottomNav navigation={navigation} currentScreen="Progress" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: spacing.bottomNavHeight + spacing.safeAreaBottom + 40 },
  header: { paddingTop: 60, paddingBottom: 16, paddingHorizontal: spacing.screenPadding },
  backButton: { marginBottom: 16, padding: 4, marginLeft: -4 },
  title: { fontFamily: fonts.displayBold, fontSize: fontSizes.subheader, color: colors.primary },
  filterContainer: { paddingBottom: 16, paddingHorizontal: spacing.screenPadding },
  filterRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  filterChip: { paddingVertical: 8, paddingHorizontal: 16, borderWidth: 1, borderColor: colors.completed, borderRadius: 20 },
  filterChipActive: { borderColor: colors.primary, backgroundColor: colors.primary },
  filterText: { fontFamily: fonts.regular, fontSize: fontSizes.small, color: colors.secondary },
  filterTextActive: { color: colors.background },
  moreButton: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: colors.completed, alignItems: 'center', justifyContent: 'center' },
  ringsContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 24 },
  statsRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 20 },
  statItem: { alignItems: 'center', paddingHorizontal: 32 },
  statValue: { fontFamily: fonts.bold, fontSize: 28, color: colors.primary },
  statLabel: { fontFamily: fonts.regular, fontSize: fontSizes.small, color: colors.secondary, marginTop: 4 },
  statDivider: { width: 1, height: 40, backgroundColor: colors.completed },
  heatmapSection: { paddingVertical: 24 },
  sectionTitle: { fontFamily: fonts.semibold, fontSize: fontSizes.stats, color: colors.primary, paddingHorizontal: spacing.screenPadding, marginBottom: 16 },
  streakContainer: { alignItems: 'center', paddingVertical: 24 },
  streakValue: { fontFamily: fonts.bold, fontSize: 48, color: colors.primary },
  streakLabel: { fontFamily: fonts.regular, fontSize: fontSizes.stats, color: colors.secondary, marginTop: 4 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.9)', justifyContent: 'center', alignItems: 'center', padding: spacing.screenPadding },
  modalContent: { width: '100%', maxWidth: 320, maxHeight: '60%', backgroundColor: '#111111', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#222222' },
  modalTitle: { fontFamily: fonts.semibold, fontSize: fontSizes.category, color: colors.primary, marginBottom: 20, textAlign: 'center' },
  modalScroll: { maxHeight: 300 },
  modalItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderRadius: 8, marginBottom: 4 },
  modalItemActive: { backgroundColor: '#1a1a1a' },
  modalItemText: { fontFamily: fonts.regular, fontSize: fontSizes.todo, color: colors.secondary },
  modalItemTextActive: { color: colors.primary },
  modalItemCount: { fontFamily: fonts.regular, fontSize: fontSizes.small, color: colors.completed },
});

export default ProgressScreen;
