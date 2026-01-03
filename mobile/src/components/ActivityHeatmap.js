import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { MotiView } from 'moti';
import { colors } from '../constants/theme';

const CELL_SIZE = 10;
const CELL_GAP = 2;
const DAYS_IN_WEEK = 7;
const WEEKS = 52;

const getColorForCount = (count) => {
  if (count === 0) return colors.heatmap.level0;
  if (count <= 2) return colors.heatmap.level1;
  if (count <= 5) return colors.heatmap.level2;
  if (count <= 10) return colors.heatmap.level3;
  return colors.heatmap.level4;
};

const ActivityHeatmap = ({ data = [] }) => {
  const weeks = useMemo(() => {
    const result = [];
    
    if (data.length === 0) {
      for (let w = 0; w < WEEKS; w++) {
        const week = [];
        for (let d = 0; d < DAYS_IN_WEEK; d++) {
          week.push({ date: '', count: 0 });
        }
        result.push(week);
      }
      return result;
    }

    let currentWeek = [];
    
    if (data.length > 0 && data[0].dayOfWeek > 0) {
      for (let i = 0; i < data[0].dayOfWeek; i++) {
        currentWeek.push({ date: '', count: 0 });
      }
    }

    data.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === DAYS_IN_WEEK) {
        result.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      while (currentWeek.length < DAYS_IN_WEEK) {
        currentWeek.push({ date: '', count: 0 });
      }
      result.push(currentWeek);
    }

    return result;
  }, [data]);

  return (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: 'timing', duration: 800, delay: 400 }}
      style={styles.container}
    >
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
                    { backgroundColor: getColorForCount(day.count) },
                  ]}
                />
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </MotiView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  scrollContent: {
    paddingHorizontal: 24,
  },
  grid: {
    flexDirection: 'row',
    gap: CELL_GAP,
  },
  week: {
    flexDirection: 'column',
    gap: CELL_GAP,
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: 2,
  },
});

export default ActivityHeatmap;

