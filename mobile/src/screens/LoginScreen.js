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
  Dimensions,
} from 'react-native';
import { MotiView } from 'moti';
import Svg, { Path } from 'react-native-svg';
import { useAuth } from '../context/AuthContext';
import { fonts, spacing } from '../constants/theme';

const { height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  
  const { login, loading, error, clearError } = useAuth();

  const handleLogin = useCallback(async () => {
    if (!email.trim() || !password) {
      setLocalError('Please enter email and password');
      return;
    }

    setLocalError('');
    clearError();

    try {
      await login(email.trim(), password);
    } catch (err) {
      // Error is handled by context
    }
  }, [email, password, login, clearError]);

  const handleNavigateToRegister = useCallback(() => {
    clearError();
    setLocalError('');
    navigation.navigate('Register');
  }, [navigation, clearError]);

  const displayError = localError || error;
  const isValid = email.trim() && password;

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
          {/* Title at top */}
          <MotiView
            from={{ opacity: 0, translateY: -30 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 700 }}
            style={styles.headerContainer}
          >
            <Text style={styles.title}>Welcome back</Text>
          </MotiView>

          {/* Spacer - shows the jet */}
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

            {/* Email Input - rounded, dark bg */}
            <MotiView
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 400, delay: 200 }}
            >
              <View style={[styles.inputRow, emailFocused && styles.inputRowFocused]}>
                <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.inputIcon}>
                  <Path
                    d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z"
                    stroke={emailFocused ? '#fff' : 'rgba(255,255,255,0.4)'}
                    strokeWidth={1.5}
                  />
                  <Path
                    d="M22 6L12 13L2 6"
                    stroke={emailFocused ? '#fff' : 'rgba(255,255,255,0.4)'}
                    strokeWidth={1.5}
                  />
                </Svg>
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  placeholderTextColor="#fff"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoCorrect={false}
                />
              </View>
            </MotiView>

            {/* Password Input - rounded, dark bg */}
            <MotiView
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 400, delay: 300 }}
            >
              <View style={[styles.inputRow, passwordFocused && styles.inputRowFocused]}>
                <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.inputIcon}>
                  <Path
                    d="M19 11H5C3.89 11 3 11.9 3 13V20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V13C21 11.9 20.1 11 19 11Z"
                    stroke={passwordFocused ? '#fff' : 'rgba(255,255,255,0.4)'}
                    strokeWidth={1.5}
                  />
                  <Path
                    d="M7 11V7C7 4.24 9.24 2 12 2C14.76 2 17 4.24 17 7V11"
                    stroke={passwordFocused ? '#fff' : 'rgba(255,255,255,0.4)'}
                    strokeWidth={1.5}
                  />
                </Svg>
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#fff"
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>
            </MotiView>

            {/* Sign Up link - simple text */}
            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ type: 'timing', duration: 400, delay: 400 }}
            >
              <TouchableOpacity
                style={styles.signUpLink}
                onPress={handleNavigateToRegister}
                activeOpacity={0.6}
              >
                <Text style={styles.signUpLinkText}>
                  Don't have an account? <Text style={styles.signUpBold}>Sign Up</Text>
                </Text>
              </TouchableOpacity>
            </MotiView>
          </View>

          {/* Ghost Sign In Button - edge to edge at bottom */}
          <MotiView
            from={{ opacity: 0, translateY: 30 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 500 }}
          >
            <TouchableOpacity
              style={[styles.ghostButton, !isValid && styles.ghostButtonDisabled]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.7}
            >
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.ghostButtonText}>Sign In</Text>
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
  },
  formSection: {
    paddingHorizontal: spacing.screenPadding,
  },
  errorContainer: {
    backgroundColor: 'rgba(255, 80, 80, 0.15)',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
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
    marginBottom: 12,
  },
  inputRowFocused: {
  },
  inputIcon: {
    marginLeft: 18,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 12,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: '#fff',
  },
  signUpLink: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  signUpLinkText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.89)',
  },
  signUpBold: {
    fontFamily: fonts.semibold,
    color: '#fff',
  },
  ghostButton: {
    backgroundColor: 'transparent',
    paddingVertical: 18,
    paddingBottom: Platform.OS === 'ios' ? 36 : 18,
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

export default LoginScreen;
