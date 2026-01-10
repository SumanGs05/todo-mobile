import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  Dimensions,
} from 'react-native';
import { MotiView } from 'moti';
import Svg, { Path } from 'react-native-svg';
import { useAuth } from '../context/AuthContext';
import { fonts, spacing } from '../constants/theme';

const { height } = Dimensions.get('window');

const RegisterScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  
  const { register, loading, error, clearError } = useAuth();

  const validateForm = useCallback(() => {
    if (!username.trim()) {
      setLocalError('Please enter a username');
      return false;
    }
    if (username.trim().length < 3) {
      setLocalError('Username must be at least 3 characters');
      return false;
    }
    if (!email.trim()) {
      setLocalError('Please enter an email');
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setLocalError('Please enter a valid email');
      return false;
    }
    if (!password) {
      setLocalError('Please enter a password');
      return false;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return false;
    }
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return false;
    }
    return true;
  }, [username, email, password, confirmPassword]);

  const handleRegister = useCallback(async () => {
    setLocalError('');
    clearError();

    if (!validateForm()) {
      return;
    }

    try {
      await register(username.trim(), email.trim(), password);
    } catch (err) {
      // Error is handled by context
    }
  }, [username, email, password, register, clearError, validateForm]);

  const handleNavigateToLogin = useCallback(() => {
    clearError();
    setLocalError('');
    navigation.navigate('Login');
  }, [navigation, clearError]);

  const displayError = localError || error;
  const isFormValid = username.trim() && email.trim() && password && confirmPassword;

  const iconColor = (field) => focusedField === field ? '#fff' : 'rgba(255,255,255,0.4)';

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/pictures/downlaod(1).jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Title at top */}
            <MotiView
              from={{ opacity: 0, translateY: -30 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 700 }}
              style={styles.headerContainer}
            >
              <Text style={styles.title}>Create account</Text>
            </MotiView>

            {/* Spacer */}
            <View style={styles.spacer} />

            {/* Form section with padding */}
            <View style={styles.formSection}>
              {/* Error */}
              {displayError ? (
                <MotiView
                  from={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={styles.errorContainer}
                >
                  <Text style={styles.errorText}>{displayError}</Text>
                </MotiView>
              ) : null}

              {/* Username - rounded, dark bg */}
              <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400, delay: 200 }}
              >
                <View style={[styles.inputRow, focusedField === 'username' && styles.inputRowFocused]}>
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.inputIcon}>
                    <Path
                      d="M20 21V19C20 16.79 18.21 15 16 15H8C5.79 15 4 16.79 4 19V21"
                      stroke={iconColor('username')}
                      strokeWidth={1.5}
                    />
                    <Path
                      d="M12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
                      stroke={iconColor('username')}
                      strokeWidth={1.5}
                    />
                  </Svg>
                  <TextInput
                    style={styles.input}
                    placeholder="Username"
                    placeholderTextColor="#fff"
                    value={username}
                    onChangeText={setUsername}
                    onFocus={() => setFocusedField('username')}
                    onBlur={() => setFocusedField(null)}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
              </MotiView>

              {/* Email - rounded, dark bg */}
              <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400, delay: 300 }}
              >
                <View style={[styles.inputRow, focusedField === 'email' && styles.inputRowFocused]}>
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.inputIcon}>
                    <Path
                      d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z"
                      stroke={iconColor('email')}
                      strokeWidth={1.5}
                    />
                    <Path
                      d="M22 6L12 13L2 6"
                      stroke={iconColor('email')}
                      strokeWidth={1.5}
                    />
                  </Svg>
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#fff"
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    autoCorrect={false}
                  />
                </View>
              </MotiView>

              {/* Password - rounded, dark bg */}
              <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400, delay: 400 }}
              >
                <View style={[styles.inputRow, focusedField === 'password' && styles.inputRowFocused]}>
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.inputIcon}>
                    <Path
                      d="M19 11H5C3.89 11 3 11.9 3 13V20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V13C21 11.9 20.1 11 19 11Z"
                      stroke={iconColor('password')}
                      strokeWidth={1.5}
                    />
                    <Path
                      d="M7 11V7C7 4.24 9.24 2 12 2C14.76 2 17 4.24 17 7V11"
                      stroke={iconColor('password')}
                      strokeWidth={1.5}
                    />
                  </Svg>
                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#fff"
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                </View>
              </MotiView>

              {/* Confirm Password - rounded, dark bg */}
              <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400, delay: 500 }}
              >
                <View style={[styles.inputRow, focusedField === 'confirm' && styles.inputRowFocused]}>
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.inputIcon}>
                    <Path
                      d="M9 11L12 14L22 4"
                      stroke={iconColor('confirm')}
                      strokeWidth={1.5}
                    />
                    <Path
                      d="M21 12V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H16"
                      stroke={iconColor('confirm')}
                      strokeWidth={1.5}
                    />
                  </Svg>
                  <TextInput
                    style={styles.input}
                    placeholder="Confirm Password"
                    placeholderTextColor="#fff"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    onFocus={() => setFocusedField('confirm')}
                    onBlur={() => setFocusedField(null)}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                </View>
              </MotiView>

              {/* Sign In link - simple text */}
              <MotiView
                from={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ type: 'timing', duration: 400, delay: 600 }}
              >
                <TouchableOpacity
                  style={styles.signInLink}
                  onPress={handleNavigateToLogin}
                  activeOpacity={0.6}
                >
                  <Text style={styles.signInLinkText}>
                    Already have an account? <Text style={styles.signInBold}>Sign In</Text>
                  </Text>
                </TouchableOpacity>
              </MotiView>
            </View>
          </ScrollView>

          {/* Ghost Create Account Button - edge to edge at bottom */}
          <MotiView
            from={{ opacity: 0, translateY: 30 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 700 }}
          >
            <TouchableOpacity
              style={[styles.ghostButton, !isFormValid && styles.ghostButtonDisabled]}
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.7}
            >
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.ghostButtonText}>Create Account</Text>
              )}
            </TouchableOpacity>
          </MotiView>
        </KeyboardAvoidingView>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundImage: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerContainer: {
    paddingTop: height * 0.1,
    paddingHorizontal: spacing.screenPadding,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 36,
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  spacer: {
    flex: 1,
    minHeight: 20,
  },
  formSection: {
    paddingHorizontal: spacing.screenPadding,
  },
  errorContainer: {
    backgroundColor: 'rgba(255, 80, 80, 0.15)',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
  errorText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: '#ff6b6b',
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 10,
  },
  inputRowFocused: {
  },
  inputIcon: {
    marginLeft: 18,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: '#fff',
  },
  signInLink: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  signInLinkText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  signInBold: {
    fontFamily: fonts.semibold,
    color: '#fff',
  },
  ghostButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
    alignItems: 'center',
  },
  ghostButtonDisabled: {
  },
  ghostButtonText: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: '#ffffff',
    letterSpacing: 0.3,
  },
});

export default RegisterScreen;
