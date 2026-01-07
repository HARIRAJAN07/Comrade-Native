import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { TrendingUp, Target, Clock, Award, Zap, Calendar } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export function ProgressInsights({ navigation }) {
  const weeklyData = [
    { day: 'Mon', hours: 6, completed: 8 },
    { day: 'Tue', hours: 7, completed: 10 },
    { day: 'Wed', hours: 5, completed: 7 },
    { day: 'Thu', hours: 8, completed: 12 },
    { day: 'Fri', hours: 6, completed: 9 },
    { day: 'Sat', hours: 4, completed: 5 },
    { day: 'Sun', hours: 3, completed: 4 },
  ];

  const maxHours = Math.max(...weeklyData.map((d) => d.hours));

  const achievements = [
    {
      id: '1',
      title: '7-Day Streak',
      description: 'Stayed consistent for a week',
      icon: Zap,
      color: ['#fbbf24', '#f59e0b'],
      unlocked: true,
    },
    {
      id: '2',
      title: 'Early Bird',
      description: 'Started before 8 AM, 5 times',
      icon: Calendar,
      color: ['#60a5fa', '#3b82f6'],
      unlocked: true,
    },
    {
      id: '3',
      title: 'Focus Master',
      description: 'Complete 50 hours of focused work',
      icon: Target,
      color: ['#8b5cf6', '#7c3aed'],
      unlocked: false,
    },
    {
      id: '4',
      title: 'Overachiever',
      description: 'Complete all tasks for 10 days',
      icon: Award,
      color: ['#34d399', '#10b981'],
      unlocked: false,
    },
  ];

  const stats = [
    {
      id: '1',
      label: 'Total Focus Time',
      value: '127 hrs',
      change: '+12%',
      icon: Clock,
      color: '#5b7fff',
    },
    {
      id: '2',
      label: 'Tasks Completed',
      value: '89',
      change: '+23%',
      icon: Target,
      color: '#a78bfa',
    },
    {
      id: '3',
      label: 'Current Streak',
      value: '12 days',
      change: 'Best: 18',
      icon: TrendingUp,
      color: '#34d399',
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
                  colors={['#5b7fff', '#8b5cf6']}
                  style={styles.headerIconGradient}
                >
                  <TrendingUp size={24} color="#ffffff" />
                </LinearGradient>
              </View>
              <View style={styles.headerText}>
                <Text style={styles.headerTitle}>Progress & Insights</Text>
                <Text style={styles.headerSubtitle}>Track your growth journey</Text>
              </View>
            </View>

            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              {stats.map((stat) => (
                <View key={stat.id} style={styles.statCard}>
                  <LinearGradient
                    colors={['rgba(26, 32, 71, 0.6)', 'rgba(15, 20, 51, 0.6)']}
                    style={styles.statCardGradient}
                  >
                    <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
                      <stat.icon size={20} color={stat.color} />
                    </View>
                    <Text style={styles.statLabel}>{stat.label}</Text>
                    <Text style={styles.statValue}>{stat.value}</Text>
                    <Text style={styles.statChange}>{stat.change}</Text>
                  </LinearGradient>
                </View>
              ))}
            </View>

            {/* Weekly Activity Chart */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Weekly Activity</Text>

              <View style={styles.chartCard}>
                <LinearGradient
                  colors={['rgba(26, 32, 71, 0.6)', 'rgba(15, 20, 51, 0.6)']}
                  style={styles.chartCardGradient}
                >
                  <View style={styles.chart}>
                    {weeklyData.map((data, index) => {
                      const heightPercentage = (data.hours / maxHours) * 100;

                      return (
                        <View key={index} style={styles.chartBar}>
                          <View style={styles.chartBarContainer}>
                            <View
                              style={[
                                styles.chartBarFill,
                                { height: `${heightPercentage}%` },
                              ]}
                            >
                              <LinearGradient
                                colors={['#5b7fff', '#8b5cf6']}
                                style={styles.chartBarGradient}
                              />
                            </View>
                          </View>
                          <Text style={styles.chartLabel}>{data.day}</Text>
                          <Text style={styles.chartValue}>{data.hours}h</Text>
                        </View>
                      );
                    })}
                  </View>
                </LinearGradient>
              </View>
            </View>

            {/* Achievements */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Achievements</Text>

              <View style={styles.achievementsGrid}>
                {achievements.map((achievement) => (
                  <View
                    key={achievement.id}
                    style={[
                      styles.achievementCard,
                      !achievement.unlocked && styles.achievementCardLocked,
                    ]}
                  >
                    <View style={styles.achievementIcon}>
                      <LinearGradient
                        colors={achievement.unlocked ? achievement.color : ['#1a2047', '#0f1433']}
                        style={styles.achievementIconGradient}
                      >
                        <achievement.icon
                          size={24}
                          color={achievement.unlocked ? '#ffffff' : '#8d92b3'}
                        />
                      </LinearGradient>
                    </View>
                    <Text
                      style={[
                        styles.achievementTitle,
                        !achievement.unlocked && styles.achievementTitleLocked,
                      ]}
                    >
                      {achievement.title}
                    </Text>
                    <Text style={styles.achievementDescription}>
                      {achievement.description}
                    </Text>
                    {achievement.unlocked && (
                      <View style={styles.unlockedBadge}>
                        <Text style={styles.unlockedBadgeText}>Unlocked</Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>
            </View>

            {/* Insights */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>AI Insights</Text>

              <View style={styles.insightCard}>
                <LinearGradient
                  colors={['rgba(91, 127, 255, 0.15)', 'rgba(139, 92, 246, 0.15)']}
                  style={styles.insightCardGradient}
                >
                  <Text style={styles.insightText}>
                    📈 You're most productive between 9 AM - 12 PM. Consider scheduling your
                    toughest tasks during this time.
                  </Text>
                </LinearGradient>
              </View>

              <View style={styles.insightCard}>
                <LinearGradient
                  colors={['rgba(52, 211, 153, 0.15)', 'rgba(16, 185, 129, 0.15)']}
                  style={styles.insightCardGradient}
                >
                  <Text style={styles.insightText}>
                    🎯 Your task completion rate improved by 23% this week. Keep up the great
                    work!
                  </Text>
                </LinearGradient>
              </View>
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    width: (width - 60) / 3,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  statCardGradient: {
    padding: 12,
    alignItems: 'center',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#8d92b3',
    textAlign: 'center',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  statChange: {
    fontSize: 11,
    color: '#34d399',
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
  chartCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  chartCardGradient: {
    padding: 20,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 150,
  },
  chartBar: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  chartBarContainer: {
    width: '70%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  chartBarFill: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
  chartBarGradient: {
    width: '100%',
    height: '100%',
  },
  chartLabel: {
    fontSize: 11,
    color: '#8d92b3',
  },
  chartValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e8eaf2',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  achievementCard: {
    width: (width - 60) / 2,
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.2)',
    alignItems: 'center',
  },
  achievementCardLocked: {
    opacity: 0.5,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  achievementIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 12,
    overflow: 'hidden',
  },
  achievementIconGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 4,
  },
  achievementTitleLocked: {
    color: '#8d92b3',
  },
  achievementDescription: {
    fontSize: 11,
    color: '#8d92b3',
    textAlign: 'center',
    lineHeight: 16,
  },
  unlockedBadge: {
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(52, 211, 153, 0.2)',
  },
  unlockedBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#34d399',
  },
  insightCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.2)',
  },
  insightCardGradient: {
    padding: 16,
  },
  insightText: {
    fontSize: 14,
    color: '#e8eaf2',
    lineHeight: 20,
  },
});
