import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export function WelcomeScreen({ navigation }) {
  const logoScale = useSharedValue(0.8);
  const logoOpacity = useSharedValue(0);
  const taglineOpacity = useSharedValue(0);
  const taglineY = useSharedValue(20);
  const ctaOpacity = useSharedValue(0);
  const ctaY = useSharedValue(20);
  const glowScale = useSharedValue(1);

  useEffect(() => {
    // Animate logo
    logoOpacity.value = withTiming(1, { duration: 800 });
    logoScale.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.ease) });

    // Animate glow
    glowScale.value = withRepeat(
      withTiming(1.05, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );

    // Animate tagline
    setTimeout(() => {
      taglineOpacity.value = withTiming(1, { duration: 800 });
      taglineY.value = withTiming(0, { duration: 800 });
    }, 300);

    // Animate CTA
    setTimeout(() => {
      ctaOpacity.value = withTiming(1, { duration: 800 });
      ctaY.value = withTiming(0, { duration: 800 });
    }, 500);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const glowAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
  }));

  const taglineAnimatedStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineY.value }],
  }));

  const ctaAnimatedStyle = useAnimatedStyle(() => ({
    opacity: ctaOpacity.value,
    transform: [{ translateY: ctaY.value }],
  }));

  const handleGetStarted = () => {
    navigation.replace('Main');
  };

  const handleLogin = () => {
    navigation.replace('Main');
  };

  return (
    <LinearGradient
      colors={['#0a0e27', '#0f1433', '#0a0e27']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Glow effect */}
          <Animated.View style={[styles.glowContainer, glowAnimatedStyle]}>
            <View style={styles.glow} />
          </Animated.View>

          {/* Logo */}
          <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
            <View style={styles.logoGlow} />
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>Comrade</Text>
            </View>
          </Animated.View>

          {/* Tagline */}
          <Animated.View style={[styles.taglineContainer, taglineAnimatedStyle]}>
            <Text style={styles.taglineTitle}>Your AI Companion for</Text>
            <Text style={styles.taglineSubtitle}>Focus, Execution & Success</Text>
            <Text style={styles.taglineDescription}>
              Stay focused, achieve your goals, and build the life you deserve
            </Text>
          </Animated.View>

          {/* CTAs */}
          <Animated.View style={[styles.ctaContainer, ctaAnimatedStyle]}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleGetStarted}
            >
              <LinearGradient
                colors={['#5b7fff', '#8b5cf6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Get Started</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleLogin}
              style={styles.secondaryButton}
            >
              <Text style={styles.secondaryButtonText}>
                Login to existing account
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  glowContainer: {
    position: 'absolute',
    top: height * 0.25,
    width: 400,
    height: 400,
  },
  glow: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(91, 127, 255, 0.2)',
    borderRadius: 200,
    opacity: 0.6,
  },
  logoContainer: {
    marginBottom: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    backgroundColor: 'rgba(91, 127, 255, 0.3)',
    borderRadius: 100,
    opacity: 0.5,
  },
  logoPlaceholder: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(91, 127, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(91, 127, 255, 0.3)',
  },
  logoText: {
    fontSize: 32,
    fontWeight: '600',
    color: '#5b7fff',
    letterSpacing: 1,
  },
  taglineContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  taglineTitle: {
    fontSize: 28,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  taglineSubtitle: {
    fontSize: 24,
    color: '#a78bfa',
    textAlign: 'center',
    marginBottom: 16,
  },
  taglineDescription: {
    fontSize: 14,
    color: '#8d92b3',
    textAlign: 'center',
    maxWidth: 320,
    lineHeight: 20,
  },
  ctaContainer: {
    width: '100%',
    maxWidth: 400,
  },
  primaryButton: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#5b7fff',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  secondaryButton: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: 'rgba(26, 32, 71, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.2)',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#e8eaf2',
  },
});
