import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView, Text, Animated } from 'react-native';
import { colors, fonts, fontSizes } from '../constants/theme';

const CELL_SIZE = 11;
const CELL_GAP = 2;
const DAYS_IN_WEEK = 7;
const DAY_LABELS = ['S', '', 'T', '', 'T', '', 'S'];

const getColorForCount = (count) => {
  if (count === 0) return colors.heatmap.level0;
  if (count === 1) return colors.heatmap.level1;
  if (count <= 3) return colors.heatmap.level2;
  if (count <= 6) return colors.heatmap.level3;
  return colors.heatmap.level4;
};

const ActivityHeatmap = ({ data = [] }) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      delay: 200,
      useNativeDriver: true,
    }).start();
  }, []);

  const weeks = useMemo(() => {
    const result = [];
    
    if (data.length === 0) {
      for (let w = 0; w < 12; w++) {
        const week = [];
        for (let d = 0; d < DAYS_IN_WEEK; d++) {
          week.push({ date: '', count: 0 });
        }
        result.push(week);
      }
      return result;
    }

    // Reverse: newest first (left), oldest last (right)
    const reversedData = [...data].reverse();
    let currentWeek = [];
    
    if (reversedData.length > 0) {
      const todayDayOfWeek = reversedData[0].dayOfWeek;
      for (let i = 0; i < todayDayOfWeek; i++) {
        currentWeek.push({ date: '', count: 0, empty: true });
      }
    }

    reversedData.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === DAYS_IN_WEEK) {
        result.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      while (currentWeek.length < DAYS_IN_WEEK) {
        currentWeek.push({ date: '', count: 0, empty: true });
      }
      result.push(currentWeek);
    }

    return result;
  }, [data]);

  const totalCompleted = useMemo(() => {
    return data.reduce((sum, day) => sum + day.count, 0);
  }, [data]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.heatmapContainer}>
        <View style={styles.dayLabels}>
          {DAY_LABELS.map((label, i) => (
            <Text key={i} style={styles.dayLabel}>{label}</Text>
          ))}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.grid}>
            {weeks.map((week, weekIndex) => (
              <View key={weekIndex} style={styles.week}>
                {week.map((day, dayIndex) => (
                  <View
                    key={`${weekIndex}-${dayIndex}`}
                    style={[
                      styles.cell,
                      { backgroundColor: day.empty ? 'transparent' : getColorForCount(day.count) },
                    ]}
                  />
                ))}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={styles.footer}>
        <Text style={styles.legendText}>{totalCompleted} completed</Text>
        <View style={styles.legendScale}>
          <Text style={styles.legendLabel}>Less</Text>
          {[0, 1, 3, 6, 10].map((level, i) => (
            <View key={i} style={[styles.legendCell, { backgroundColor: getColorForCount(level) }]} />
          ))}
          <Text style={styles.legendLabel}>More</Text>
        </View>
      </View>

      <View style={styles.directionHint}>
        <Text style={styles.hintText}>← Today</Text>
        <Text style={styles.hintText}>Older →</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%' },
  heatmapContainer: { flexDirection: 'row', paddingLeft: 24 },
  dayLabels: { width: 20, marginRight: 4 },
  dayLabel: { height: CELL_SIZE + CELL_GAP, fontFamily: fonts.regular, fontSize: 9, color: colors.completed, textAlign: 'right', paddingRight: 4 },
  scrollContent: { paddingRight: 24 },
  grid: { flexDirection: 'row', gap: CELL_GAP },
  week: { flexDirection: 'column', gap: CELL_GAP },
  cell: { width: CELL_SIZE, height: CELL_SIZE, borderRadius: 2 },
  footer: { paddingHorizontal: 24, paddingTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  legendText: { fontFamily: fonts.regular, fontSize: fontSizes.small, color: colors.secondary },
  legendScale: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  legendLabel: { fontFamily: fonts.regular, fontSize: 10, color: colors.completed, marginHorizontal: 4 },
  legendCell: { width: 10, height: 10, borderRadius: 2 },
  directionHint: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 8 },
  hintText: { fontFamily: fonts.regular, fontSize: 10, color: colors.completed, opacity: 0.7 },
});

export default React.memo(ActivityHeatmap);
