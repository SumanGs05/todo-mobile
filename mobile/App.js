import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AuthProvider } from './src/context/AuthContext';
import { TodoProvider } from './src/context/TodoContext';
import AppNavigator from './src/navigation/AppNavigator';
import { useFonts } from './src/hooks/useFonts';
import { colors } from './src/constants/theme';

const LoadingScreen = () => (
  <View style={styles.loadingContainer}>
    <ActivityIndicator color={colors.primary} size="large" />
    <Text style={styles.loadingText}>Loading...</Text>
  </View>
);

export default function App() {
  const { fontsLoaded } = useFonts();

  if (!fontsLoaded) {
    return <LoadingScreen />;
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <AuthProvider>
        <TodoProvider>
          <AppNavigator />
        </TodoProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: colors.secondary,
    marginTop: 16,
    fontSize: 16,
  },
});
