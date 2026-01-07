import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { Heart, Sparkles, Sun, Cloud, Zap, Smile, X } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export function EmotionalSupport({ navigation }) {
  const [selectedMood, setSelectedMood] = useState(null);

  const moods = [
    { id: 'stressed', label: 'Stressed', emoji: '😰', color: '#ff6b9d' },
    { id: 'tired', label: 'Tired', emoji: '😴', color: '#8d92b3' },
    { id: 'focused', label: 'Focused', emoji: '🎯', color: '#5b7fff' },
    { id: 'anxious', label: 'Anxious', emoji: '😟', color: '#fbbf24' },
    { id: 'motivated', label: 'Motivated', emoji: '💪', color: '#34d399' },
    { id: 'overwhelmed', label: 'Overwhelmed', emoji: '😵', color: '#a78bfa' },
  ];

  const messages = [
    {
      id: '1',
      title: "You're doing great! 💙",
      description:
        "Remember, progress isn't always linear. Every small step forward is a victory.",
      icon: Heart,
      color: ['#ff6b9d', '#ec4899'],
    },
    {
      id: '2',
      title: 'Take it one task at a time',
      description:
        "When things feel overwhelming, break them down. You don't have to do everything at once.",
      icon: Sparkles,
      color: ['#5b7fff', '#8b5cf6'],
    },
    {
      id: '3',
      title: "Rest is productive too",
      description:
        "Taking breaks isn't being lazy—it's being strategic. Your brain needs recovery time.",
      icon: Cloud,
      color: ['#60a5fa', '#3b82f6'],
    },
  ];

  const quickActions = [
    {
      id: '1',
      title: '5-Min Break',
      description: 'Guided breathing exercise',
      icon: Cloud,
      color: ['#60a5fa', '#3b82f6'],
    },
    {
      id: '2',
      title: 'Quick Win',
      description: 'Complete a small task',
      icon: Zap,
      color: ['#fbbf24', '#f59e0b'],
    },
    {
      id: '3',
      title: 'Motivation Boost',
      description: 'Get inspired',
      icon: Sun,
      color: ['#34d399', '#10b981'],
    },
    {
      id: '4',
      title: 'Talk to AI',
      description: 'Share how you feel',
      icon: Smile,
      color: ['#a78bfa', '#8b5cf6'],
    },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0a0e27', '#0f1433', '#0a0e27']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerIcon}>
                <LinearGradient
                  colors={['#ff6b9d', '#ec4899']}
                  style={styles.headerIconGradient}
                >
                  <Heart size={24} color="#ffffff" />
                </LinearGradient>
              </View>
              <View style={styles.headerText}>
                <Text style={styles.headerTitle}>Emotional Support</Text>
                <Text style={styles.headerSubtitle}>We're here for you</Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.goBack()}
                style={styles.closeButton}
              >
                <X size={24} color="#8d92b3" />
              </TouchableOpacity>
            </View>

            {/* How are you feeling? */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>How are you feeling?</Text>
              <View style={styles.moodsGrid}>
                {moods.map((mood) => (
                  <TouchableOpacity
                    key={mood.id}
                    activeOpacity={0.7}
                    onPress={() => setSelectedMood(mood.id)}
                    style={[
                      styles.moodCard,
                      selectedMood === mood.id && styles.moodCardSelected,
                    ]}
                  >
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                    <Text
                      style={[
                        styles.moodLabel,
                        selectedMood === mood.id && styles.moodLabelSelected,
                      ]}
                    >
                      {mood.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Supportive Messages */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Remember</Text>
              {messages.map((message) => (
                <View key={message.id} style={styles.messageCard}>
                  <LinearGradient
                    colors={['rgba(26, 32, 71, 0.6)', 'rgba(15, 20, 51, 0.6)']}
                    style={styles.messageCardGradient}
                  >
                    <View style={styles.messageIcon}>
                      <LinearGradient
                        colors={message.color}
                        style={styles.messageIconGradient}
                      >
                        <message.icon size={24} color="#ffffff" />
                      </LinearGradient>
                    </View>
                    <View style={styles.messageContent}>
                      <Text style={styles.messageTitle}>{message.title}</Text>
                      <Text style={styles.messageDescription}>
                        {message.description}
                      </Text>
                    </View>
                  </LinearGradient>
                </View>
              ))}
            </View>

            {/* Quick Actions */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Quick Actions</Text>
              <View style={styles.actionsGrid}>
                {quickActions.map((action) => (
                  <TouchableOpacity
                    key={action.id}
                    activeOpacity={0.7}
                    style={styles.actionCard}
                  >
                    <View style={styles.actionIcon}>
                      <LinearGradient
                        colors={action.color}
                        style={styles.actionIconGradient}
                      >
                        <action.icon size={24} color="#ffffff" />
                      </LinearGradient>
                    </View>
                    <Text style={styles.actionTitle}>{action.title}</Text>
                    <Text style={styles.actionDescription}>
                      {action.description}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Crisis Resources */}
            <View style={styles.crisisCard}>
              <LinearGradient
                colors={['rgba(255, 107, 157, 0.15)', 'rgba(236, 72, 153, 0.15)']}
                style={styles.crisisCardGradient}
              >
                <Text style={styles.crisisTitle}>Need immediate help?</Text>
                <Text style={styles.crisisDescription}>
                  If you're experiencing a mental health crisis, please reach out to a professional.
                </Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={styles.crisisButton}
                >
                  <LinearGradient
                    colors={['#ff6b9d', '#ec4899']}
                    style={styles.crisisButtonGradient}
                  >
                    <Text style={styles.crisisButtonText}>Crisis Resources</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    overflow: 'hidden',
  },
  headerIconGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8d92b3',
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  moodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  moodCard: {
    width: (width - 72) / 3,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 2,
    borderColor: 'rgba(91, 127, 255, 0.1)',
    alignItems: 'center',
  },
  moodCardSelected: {
    borderColor: '#5b7fff',
    backgroundColor: 'rgba(91, 127, 255, 0.1)',
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 13,
    color: '#8d92b3',
  },
  moodLabelSelected: {
    color: '#5b7fff',
    fontWeight: '600',
  },
  messageCard: {
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  messageCardGradient: {
    padding: 20,
    flexDirection: 'row',
    gap: 16,
  },
  messageIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
  },
  messageIconGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageContent: {
    flex: 1,
  },
  messageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  messageDescription: {
    fontSize: 14,
    color: '#8d92b3',
    lineHeight: 20,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: (width - 60) / 2,
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
    alignItems: 'center',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 12,
    overflow: 'hidden',
  },
  actionIconGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 12,
    color: '#8d92b3',
    textAlign: 'center',
  },
  crisisCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 157, 0.2)',
  },
  crisisCardGradient: {
    padding: 20,
  },
  crisisTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  crisisDescription: {
    fontSize: 14,
    color: '#8d92b3',
    lineHeight: 20,
    marginBottom: 16,
  },
  crisisButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  crisisButtonGradient: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  crisisButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },
});
