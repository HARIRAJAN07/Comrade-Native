import React, { useEffect, useState } from 'react';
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
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Target, Clock, TrendingUp, Bell, Heart, Shield } from 'lucide-react-native';
import Svg, { Circle, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

const { width } = Dimensions.get('window');

export function FocusDashboard({ navigation }) {
  const tasks = [
    {
      id: '1',
      title: 'Study Mathematics - Chapter 5',
      time: '09:00 AM',
      duration: '2 hours',
      completed: true,
    },
    {
      id: '2',
      title: 'Physics Practice Problems',
      time: '11:30 AM',
      duration: '1.5 hours',
      completed: true,
    },
    {
      id: '3',
      title: 'Chemistry Lab Report',
      time: '02:00 PM',
      duration: '1 hour',
      completed: false,
    },
    {
      id: '4',
      title: 'Review & Practice Tests',
      time: '04:00 PM',
      duration: '2 hours',
      completed: false,
    },
  ];

  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const progressPercentage = (completedTasks / totalTasks) * 100;

  const progressValue = useSharedValue(0);

  useEffect(() => {
    progressValue.value = withTiming(progressPercentage, {
      duration: 1000,
      easing: Easing.out(Easing.ease),
    });
  }, []);

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercentage / 100) * circumference;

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
              <Text style={styles.headerTitle}>Today's Focus</Text>
              <Text style={styles.headerDate}>Monday, January 6, 2026</Text>
            </View>

            {/* Progress Ring */}
            <View style={styles.progressCard}>
              <LinearGradient
                colors={['rgba(26, 32, 71, 0.6)', 'rgba(15, 20, 51, 0.6)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.progressCardGradient}
              >
                <View style={styles.glowEffect} />

                <View style={styles.progressContent}>
                  {/* Progress Circle */}
                  <View style={styles.progressCircleContainer}>
                    <Svg width={120} height={120} style={styles.progressSvg}>
                      <Defs>
                        <SvgLinearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <Stop offset="0%" stopColor="#5b7fff" />
                          <Stop offset="100%" stopColor="#8b5cf6" />
                        </SvgLinearGradient>
                      </Defs>

                      {/* Background circle */}
                      <Circle
                        cx="60"
                        cy="60"
                        r={radius}
                        stroke="rgba(91, 127, 255, 0.1)"
                        strokeWidth="8"
                        fill="none"
                      />

                      {/* Progress circle */}
                      <Circle
                        cx="60"
                        cy="60"
                        r={radius}
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        rotation="-90"
                        origin="60, 60"
                      />
                    </Svg>

                    <View style={styles.progressTextContainer}>
                      <Text style={styles.progressPercentage}>
                        {Math.round(progressPercentage)}%
                      </Text>
                    </View>
                  </View>

                  {/* Stats */}
                  <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                      <Target size={16} color="#5b7fff" />
                      <View style={styles.statTextContainer}>
                        <Text style={styles.statLabel}>Completed</Text>
                        <Text style={styles.statValue}>
                          {completedTasks} of {totalTasks} tasks
                        </Text>
                      </View>
                    </View>

                    <View style={styles.statItem}>
                      <Clock size={16} color="#a78bfa" />
                      <View style={styles.statTextContainer}>
                        <Text style={styles.statLabel}>Time focused</Text>
                        <Text style={styles.statValue}>3.5 hours</Text>
                      </View>
                    </View>

                    <View style={styles.statItem}>
                      <TrendingUp size={16} color="#34d399" />
                      <View style={styles.statTextContainer}>
                        <Text style={styles.statLabel}>Streak</Text>
                        <Text style={styles.statValue}>12 days</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Today's Tasks */}
            <View style={styles.tasksSection}>
              <Text style={styles.sectionTitle}>Today's Tasks</Text>

              {tasks.map((task, index) => (
                <TouchableOpacity
                  key={task.id}
                  activeOpacity={0.7}
                  style={styles.taskCard}
                >
                  <View style={styles.taskCardContent}>
                    <View
                      style={[
                        styles.taskCheckbox,
                        task.completed && styles.taskCheckboxCompleted,
                      ]}
                    >
                      {task.completed && (
                        <View style={styles.taskCheckMark} />
                      )}
                    </View>

                    <View style={styles.taskInfo}>
                      <Text
                        style={[
                          styles.taskTitle,
                          task.completed && styles.taskTitleCompleted,
                        ]}
                      >
                        {task.title}
                      </Text>
                      <View style={styles.taskMeta}>
                        <Text style={styles.taskTime}>{task.time}</Text>
                        <Text style={styles.taskDot}>•</Text>
                        <Text style={styles.taskDuration}>{task.duration}</Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Motivational Quote */}
            <View style={styles.quoteCard}>
              <LinearGradient
                colors={['rgba(91, 127, 255, 0.1)', 'rgba(139, 92, 246, 0.1)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.quoteCardGradient}
              >
                <Text style={styles.quoteText}>
                  "Focus on being productive instead of busy."
                </Text>
                <Text style={styles.quoteAuthor}>— Tim Ferriss</Text>
              </LinearGradient>
            </View>
          </ScrollView>

          {/* Floating Action Buttons */}
          <View style={styles.fabContainer}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Reminders')}
              style={styles.fab}
            >
              <LinearGradient
                colors={['#60a5fa', '#3b82f6']}
                style={styles.fabGradient}
              >
                <Bell size={20} color="#ffffff" />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate('EmotionalSupport')}
              style={styles.fab}
            >
              <LinearGradient
                colors={['#ff6b9d', '#ec4899']}
                style={styles.fabGradient}
              >
                <Heart size={20} color="#ffffff" />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate('FocusMode')}
              style={styles.fab}
            >
              <LinearGradient
                colors={['#a78bfa', '#8b5cf6']}
                style={styles.fabGradient}
              >
                <Shield size={20} color="#ffffff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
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
    marginBottom: 4,
  },
  headerDate: {
    fontSize: 14,
    color: '#8d92b3',
  },
  progressCard: {
    marginBottom: 24,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  progressCardGradient: {
    padding: 24,
    position: 'relative',
  },
  glowEffect: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 180,
    height: 180,
    backgroundColor: 'rgba(91, 127, 255, 0.1)',
    borderRadius: 90,
  },
  progressContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  progressCircleContainer: {
    position: 'relative',
    width: 120,
    height: 120,
  },
  progressSvg: {
    transform: [{ rotate: '-90deg' }],
  },
  progressTextContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPercentage: {
    fontSize: 28,
    fontWeight: '600',
    color: '#ffffff',
  },
  statsContainer: {
    flex: 1,
    gap: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statTextContainer: {
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    color: '#8d92b3',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#e8eaf2',
  },
  tasksSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  taskCard: {
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
    overflow: 'hidden',
  },
  taskCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  taskCheckbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(91, 127, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskCheckboxCompleted: {
    backgroundColor: '#5b7fff',
    borderColor: '#5b7fff',
  },
  taskCheckMark: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#e8eaf2',
    marginBottom: 4,
  },
  taskTitleCompleted: {
    color: '#8d92b3',
    textDecorationLine: 'line-through',
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  taskTime: {
    fontSize: 13,
    color: '#8d92b3',
  },
  taskDot: {
    fontSize: 13,
    color: '#8d92b3',
  },
  taskDuration: {
    fontSize: 13,
    color: '#8d92b3',
  },
  quoteCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.2)',
  },
  quoteCardGradient: {
    padding: 20,
  },
  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#e8eaf2',
    marginBottom: 8,
    lineHeight: 24,
  },
  quoteAuthor: {
    fontSize: 14,
    color: '#8d92b3',
  },
  fabContainer: {
    position: 'absolute',
    top: 16,
    right: 24,
    gap: 12,
  },
  fab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    shadowColor: '#5b7fff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
