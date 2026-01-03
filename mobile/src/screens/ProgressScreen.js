import React, { useCallback } from 'react';
import { View, StyleSheet, Text, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MotiView } from 'moti';
import Svg, { Path } from 'react-native-svg';
import { useTodo } from '../context/TodoContext';
import DualProgressRings from '../components/DualProgressRings';
import ActivityHeatmap from '../components/ActivityHeatmap';
import BottomNav from '../components/BottomNav';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const ProgressScreen = ({ navigation }) => {
  const { stats, heatmap, streak, codingHours, loading, fetchAllProgress } = useTodo();

  useFocusEffect(
    useCallback(() => {
      fetchAllProgress();
    }, [fetchAllProgress])
  );

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const codingHoursPercentage = Math.min((codingHours.hours / codingHours.target) * 100, 100);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={fetchAllProgress}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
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

          <Text style={styles.title}>Progress</Text>
        </MotiView>

        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'timing', duration: 600, delay: 200 }}
          style={styles.ringsContainer}
        >
          <DualProgressRings
            outerProgress={stats.percentage}
            innerProgress={codingHoursPercentage}
            codingHours={codingHours.hours}
            size={240}
          />
        </MotiView>

        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 400 }}
          style={styles.statsRow}
        >
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.completed}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </MotiView>

        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 600 }}
          style={styles.heatmapSection}
        >
          <Text style={styles.sectionTitle}>Activity</Text>
          <ActivityHeatmap data={heatmap} />
        </MotiView>

        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'timing', duration: 400, delay: 800 }}
          style={styles.streakContainer}
        >
          <Text style={styles.streakValue}>{streak}</Text>
          <Text style={styles.streakLabel}>day streak</Text>
        </MotiView>
      </ScrollView>

      <BottomNav navigation={navigation} currentScreen="Progress" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.bottomNavHeight + spacing.safeAreaBottom + 40,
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
  ringsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: spacing.screenPadding,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  statValue: {
    fontFamily: fonts.bold,
    fontSize: 28,
    color: colors.primary,
  },
  statLabel: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.secondary,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.completed,
  },
  heatmapSection: {
    paddingVertical: 32,
  },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.stats,
    color: colors.primary,
    paddingHorizontal: spacing.screenPadding,
    marginBottom: 16,
  },
  streakContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  streakValue: {
    fontFamily: fonts.bold,
    fontSize: 48,
    color: colors.primary,
  },
  streakLabel: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.stats,
    color: colors.secondary,
    marginTop: 4,
  },
});

export default ProgressScreen;

