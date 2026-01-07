import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { Bell, Droplet, Coffee, Moon, Sun, Activity, X } from 'lucide-react-native';

export function RemindersScreen({ navigation }) {
  const reminders = [
    {
      id: '1',
      type: 'hydration',
      title: 'Stay Hydrated',
      description: "It's been 2 hours! Time for some water 💧",
      time: '2m ago',
      icon: Droplet,
      color: ['#60a5fa', '#3b82f6'],
    },
    {
      id: '2',
      type: 'break',
      title: 'Take a Break',
      description: "You've been focused for 90 minutes. Stretch and rest your eyes.",
      time: '15m ago',
      icon: Coffee,
      color: ['#fbbf24', '#f59e0b'],
    },
    {
      id: '3',
      type: 'posture',
      title: 'Check Your Posture',
      description: 'Sit up straight and adjust your screen height.',
      time: '45m ago',
      icon: Activity,
      color: ['#34d399', '#10b981'],
    },
    {
      id: '4',
      type: 'sleep',
      title: 'Wind Down Soon',
      description: 'Optimal sleep time in 2 hours. Start winding down your work.',
      time: '1h ago',
      icon: Moon,
      color: ['#a78bfa', '#8b5cf6'],
    },
  ];

  const upcomingReminders = [
    {
      id: '1',
      title: 'Morning Review',
      time: 'Tomorrow, 9:00 AM',
      icon: Sun,
      color: '#fbbf24',
    },
    {
      id: '2',
      title: 'Study Session',
      time: 'Tomorrow, 10:30 AM',
      icon: Bell,
      color: '#5b7fff',
    },
    {
      id: '3',
      title: 'Lunch Break',
      time: 'Tomorrow, 1:00 PM',
      icon: Coffee,
      color: '#ff6b9d',
    },
  ];

  const handleDismiss = (id) => {
    // Handle dismiss logic
  };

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
                  colors={['#60a5fa', '#3b82f6']}
                  style={styles.headerIconGradient}
                >
                  <Bell size={24} color="#ffffff" />
                </LinearGradient>
              </View>
              <View style={styles.headerText}>
                <Text style={styles.headerTitle}>Health Nudges</Text>
                <Text style={styles.headerSubtitle}>Stay healthy & focused</Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.goBack()}
                style={styles.closeButton}
              >
                <X size={24} color="#8d92b3" />
              </TouchableOpacity>
            </View>

            {/* Active Reminders */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Active Reminders</Text>

              {reminders.map((reminder) => (
                <View key={reminder.id} style={styles.reminderCard}>
                  <LinearGradient
                    colors={['rgba(26, 32, 71, 0.6)', 'rgba(15, 20, 51, 0.6)']}
                    style={styles.reminderCardGradient}
                  >
                    <View style={styles.reminderContent}>
                      <View style={styles.reminderIcon}>
                        <LinearGradient
                          colors={reminder.color}
                          style={styles.reminderIconGradient}
                        >
                          <reminder.icon size={24} color="#ffffff" />
                        </LinearGradient>
                      </View>

                      <View style={styles.reminderText}>
                        <View style={styles.reminderHeader}>
                          <Text style={styles.reminderTitle}>{reminder.title}</Text>
                          <Text style={styles.reminderTime}>{reminder.time}</Text>
                        </View>
                        <Text style={styles.reminderDescription}>
                          {reminder.description}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.reminderActions}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => handleDismiss(reminder.id)}
                        style={styles.dismissButton}
                      >
                        <Text style={styles.dismissButtonText}>Dismiss</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        activeOpacity={0.7}
                        style={styles.snoozeButton}
                      >
                        <LinearGradient
                          colors={reminder.color}
                          style={styles.snoozeButtonGradient}
                        >
                          <Text style={styles.snoozeButtonText}>Snooze 10m</Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </LinearGradient>
                </View>
              ))}
            </View>

            {/* Upcoming */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Upcoming</Text>

              {upcomingReminders.map((reminder) => (
                <TouchableOpacity
                  key={reminder.id}
                  activeOpacity={0.7}
                  style={styles.upcomingCard}
                >
                  <View style={[styles.upcomingIcon, { backgroundColor: `${reminder.color}20` }]}>
                    <reminder.icon size={20} color={reminder.color} />
                  </View>
                  <View style={styles.upcomingText}>
                    <Text style={styles.upcomingTitle}>{reminder.title}</Text>
                    <Text style={styles.upcomingTime}>{reminder.time}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Info Card */}
            <View style={styles.infoCard}>
              <LinearGradient
                colors={['rgba(91, 127, 255, 0.15)', 'rgba(139, 92, 246, 0.15)']}
                style={styles.infoCardGradient}
              >
                <Text style={styles.infoText}>
                  💡 Smart reminders adapt to your focus patterns to maximize productivity without
                  interruption.
                </Text>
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
  reminderCard: {
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  reminderCardGradient: {
    padding: 20,
  },
  reminderContent: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  reminderIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
  },
  reminderIconGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderText: {
    flex: 1,
  },
  reminderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  reminderTime: {
    fontSize: 12,
    color: '#8d92b3',
  },
  reminderDescription: {
    fontSize: 14,
    color: '#8d92b3',
    lineHeight: 20,
  },
  reminderActions: {
    flexDirection: 'row',
    gap: 12,
  },
  dismissButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(26, 32, 71, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.2)',
    alignItems: 'center',
  },
  dismissButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8d92b3',
  },
  snoozeButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  snoozeButtonGradient: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  snoozeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  upcomingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  upcomingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  upcomingText: {
    flex: 1,
  },
  upcomingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  upcomingTime: {
    fontSize: 13,
    color: '#8d92b3',
  },
  infoCard: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.2)',
  },
  infoCardGradient: {
    padding: 16,
  },
  infoText: {
    fontSize: 14,
    color: '#e8eaf2',
    lineHeight: 20,
  },
});
