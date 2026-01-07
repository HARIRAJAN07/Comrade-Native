import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {
  User,
  Bell,
  Moon,
  Globe,
  HelpCircle,
  Shield,
  LogOut,
  ChevronRight,
  Star,
} from 'lucide-react-native';

export function ProfileScreen({ navigation }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(true);

  const menuItems = [
    {
      id: '1',
      title: 'Notifications',
      subtitle: 'Manage your alerts',
      icon: Bell,
      color: '#60a5fa',
      hasSwitch: true,
      switchValue: notificationsEnabled,
      onSwitchChange: setNotificationsEnabled,
    },
    {
      id: '2',
      title: 'Dark Mode',
      subtitle: 'Always on for focus',
      icon: Moon,
      color: '#a78bfa',
      hasSwitch: true,
      switchValue: darkModeEnabled,
      onSwitchChange: setDarkModeEnabled,
    },
    {
      id: '3',
      title: 'Language',
      subtitle: 'English',
      icon: Globe,
      color: '#34d399',
      hasChevron: true,
    },
    {
      id: '4',
      title: 'Privacy & Data',
      subtitle: 'Control your information',
      icon: Shield,
      color: '#fbbf24',
      hasChevron: true,
    },
    {
      id: '5',
      title: 'Help & Support',
      subtitle: 'Get assistance',
      icon: HelpCircle,
      color: '#ff6b9d',
      hasChevron: true,
    },
    {
      id: '6',
      title: 'Rate Comrade',
      subtitle: 'Share your feedback',
      icon: Star,
      color: '#fbbf24',
      hasChevron: true,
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
              <Text style={styles.headerTitle}>Profile</Text>
            </View>

            {/* Profile Card */}
            <View style={styles.profileCard}>
              <LinearGradient
                colors={['rgba(26, 32, 71, 0.6)', 'rgba(15, 20, 51, 0.6)']}
                style={styles.profileCardGradient}
              >
                <View style={styles.profileHeader}>
                  <View style={styles.avatarContainer}>
                    <LinearGradient
                      colors={['#5b7fff', '#8b5cf6']}
                      style={styles.avatar}
                    >
                      <User size={32} color="#ffffff" />
                    </LinearGradient>
                  </View>

                  <View style={styles.profileInfo}>
                    <Text style={styles.profileName}>Alex Thompson</Text>
                    <Text style={styles.profileEmail}>alex@example.com</Text>
                  </View>
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>127</Text>
                    <Text style={styles.statLabel}>Hours</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>12</Text>
                    <Text style={styles.statLabel}>Day Streak</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>89</Text>
                    <Text style={styles.statLabel}>Completed</Text>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Menu Items */}
            <View style={styles.menuSection}>
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.7}
                  style={styles.menuItem}
                >
                  <View style={[styles.menuIcon, { backgroundColor: `${item.color}20` }]}>
                    <item.icon size={20} color={item.color} />
                  </View>

                  <View style={styles.menuContent}>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                    <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                  </View>

                  {item.hasSwitch && (
                    <Switch
                      value={item.switchValue}
                      onValueChange={item.onSwitchChange}
                      trackColor={{ false: '#1a2047', true: '#5b7fff' }}
                      thumbColor="#ffffff"
                      ios_backgroundColor="#1a2047"
                    />
                  )}

                  {item.hasChevron && (
                    <ChevronRight size={20} color="#8d92b3" />
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* Logout Button */}
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.logoutButton}
            >
              <LogOut size={20} color="#ff6b9d" />
              <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>

            {/* Version */}
            <Text style={styles.version}>Version 1.0.0</Text>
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
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '600',
    color: '#ffffff',
  },
  profileCard: {
    marginBottom: 24,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  profileCardGradient: {
    padding: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  avatarContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#8d92b3',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(91, 127, 255, 0.1)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#8d92b3',
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(91, 127, 255, 0.1)',
  },
  menuSection: {
    marginBottom: 24,
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 13,
    color: '#8d92b3',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 107, 157, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 157, 0.2)',
    marginBottom: 16,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ff6b9d',
  },
  version: {
    fontSize: 12,
    color: '#8d92b3',
    textAlign: 'center',
    marginBottom: 16,
  },
});
