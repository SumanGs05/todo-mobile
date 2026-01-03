import React from 'react';
import { View, Text, Pressable, StyleSheet, Modal, Animated } from 'react-native';
import { colors, fonts, fontSizes, spacing } from '../constants/theme';

const DeleteModal = ({ visible, title, message, onCancel, onConfirm }) => {
  const scaleAnim = React.useRef(new Animated.Value(0.9)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 100,
          friction: 10,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0.9);
      opacityAnim.setValue(0);
    }
  }, [visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <Animated.View 
          style={[
            styles.container,
            {
              opacity: opacityAnim,
              transform: [{ scale: scaleAnim }],
            }
          ]}
        >
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          
          <View style={styles.buttonRow}>
            <Pressable
              onPress={onCancel}
              style={({ pressed }) => [styles.cancelButton, pressed && { opacity: 0.7 }]}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            
            <Pressable
              onPress={onConfirm}
              style={({ pressed }) => [styles.deleteButton, pressed && { opacity: 0.8 }]}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.screenPadding,
  },
  container: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#111111',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#222222',
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.category,
    color: colors.primary,
    marginBottom: 12,
  },
  message: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.todo,
    color: colors.secondary,
    lineHeight: fontSizes.todo * 1.5,
    marginBottom: 28,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
  },
  cancelButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
  },
  cancelText: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.todo,
    color: colors.secondary,
  },
  deleteButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  deleteText: {
    fontFamily: fonts.semibold,
    fontSize: fontSizes.todo,
    color: colors.background,
  },
});

export default DeleteModal;
