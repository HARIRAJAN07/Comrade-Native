import React, { useEffect } from 'react';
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
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { Target, CheckCircle2, Circle, Flag } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export function GoalRoadmap({ navigation }) {
  const milestones = [
    {
      id: '1',
      title: 'Foundation Building',
      description: 'Master the basics',
      status: 'completed',
      tasks: ['Complete Chapter 1-3', 'Practice basics daily', 'Build study routine'],
    },
    {
      id: '2',
      title: 'Skill Development',
      description: "Apply what you've learned",
      status: 'current',
      tasks: ['Chapter 4-6 deep dive', 'Practice problem sets', 'Weekly mock tests'],
    },
    {
      id: '3',
      title: 'Advanced Topics',
      description: 'Challenge yourself',
      status: 'upcoming',
      tasks: ['Complex problem solving', 'Research projects', 'Peer teaching'],
    },
    {
      id: '4',
      title: 'Mastery & Success',
      description: 'Achieve your goal',
      status: 'upcoming',
      tasks: ['Final preparations', 'Mock exams', 'Confident execution'],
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
              <View style={styles.headerTop}>
                <View style={styles.headerIcon}>
                  <LinearGradient
                    colors={['#5b7fff', '#8b5cf6']}
                    style={styles.headerIconGradient}
                  >
                    <Flag size={24} color="#ffffff" />
                  </LinearGradient>
                </View>
                <View style={styles.headerText}>
                  <Text style={styles.headerTitle}>Goal Roadmap</Text>
                  <Text style={styles.headerSubtitle}>Your path to success</Text>
                </View>
              </View>

              <View style={styles.goalCard}>
                <View style={styles.goalCardHeader}>
                  <Target size={16} color="#5b7fff" />
                  <Text style={styles.goalLabel}>Main Goal</Text>
                </View>
                <Text style={styles.goalTitle}>Pass Engineering Entrance Exam</Text>
              </View>
            </View>

            {/* Timeline */}
            <View style={styles.timeline}>
              {/* Path line */}
              <View style={styles.timelineLine} />
              <LinearGradient
                colors={['#5b7fff', '#8b5cf6', 'rgba(91, 127, 255, 0.3)']}
                style={styles.timelineLineGradient}
              />

              {/* Milestones */}
              <View style={styles.milestones}>
                {milestones.map((milestone, index) => {
                  const isCompleted = milestone.status === 'completed';
                  const isCurrent = milestone.status === 'current';

                  return (
                    <MilestoneCard
                      key={milestone.id}
                      milestone={milestone}
                      index={index}
                      isCompleted={isCompleted}
                      isCurrent={isCurrent}
                    />
                  );
                })}
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

function MilestoneCard({ milestone, index, isCompleted, isCurrent }) {
  const opacity = useSharedValue(0);
  const translateX = useSharedValue(-20);

  useEffect(() => {
    opacity.value = withDelay(
      index * 150,
      withTiming(1, { duration: 500, easing: Easing.out(Easing.ease) })
    );
    translateX.value = withDelay(
      index * 150,
      withTiming(0, { duration: 500, easing: Easing.out(Easing.ease) })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View style={[styles.milestoneCard, animatedStyle]}>
      {/* Connector dot */}
      <View style={styles.connectorDot}>
        {isCompleted ? (
          <View style={styles.completedDot}>
            <CheckCircle2 size={24} color="#34d399" fill="#34d399" />
          </View>
        ) : isCurrent ? (
          <View style={styles.currentDot}>
            <LinearGradient
              colors={['#5b7fff', '#8b5cf6']}
              style={styles.currentDotGradient}
            >
              <View style={styles.currentDotInner} />
            </LinearGradient>
          </View>
        ) : (
          <View style={styles.upcomingDot}>
            <Circle size={24} color="rgba(91, 127, 255, 0.3)" />
          </View>
        )}
      </View>

      {/* Card Content */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.milestoneCardContent}
      >
        <View
          style={[
            styles.milestoneCardInner,
            isCompleted && styles.milestoneCardCompleted,
            isCurrent && styles.milestoneCardCurrent,
          ]}
        >
          {isCurrent && (
            <LinearGradient
              colors={['rgba(91, 127, 255, 0.15)', 'rgba(139, 92, 246, 0.15)']}
              style={styles.milestoneCardGlow}
            />
          )}

          <View style={styles.milestoneCardHeader}>
            <Text
              style={[
                styles.milestoneTitle,
                isCompleted && styles.milestoneTitleCompleted,
              ]}
            >
              {milestone.title}
            </Text>
            {isCurrent && (
              <View style={styles.currentBadge}>
                <Text style={styles.currentBadgeText}>In Progress</Text>
              </View>
            )}
            {isCompleted && (
              <View style={styles.completedBadge}>
                <Text style={styles.completedBadgeText}>Completed</Text>
              </View>
            )}
          </View>

          <Text style={styles.milestoneDescription}>{milestone.description}</Text>

          {/* Tasks */}
          <View style={styles.tasksContainer}>
            {milestone.tasks.map((task, taskIndex) => (
              <View key={taskIndex} style={styles.taskItem}>
                <View
                  style={[
                    styles.taskCheckbox,
                    isCompleted && styles.taskCheckboxCompleted,
                  ]}
                >
                  {isCompleted && <View style={styles.taskCheckMark} />}
                </View>
                <Text
                  style={[
                    styles.taskText,
                    isCompleted && styles.taskTextCompleted,
                  ]}
                >
                  {task}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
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
    marginBottom: 32,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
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
  goalCard: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  goalCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  goalLabel: {
    fontSize: 13,
    color: '#8d92b3',
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  timeline: {
    position: 'relative',
  },
  timelineLine: {
    position: 'absolute',
    left: 24,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: 'rgba(91, 127, 255, 0.1)',
  },
  timelineLineGradient: {
    position: 'absolute',
    left: 24,
    top: 0,
    width: 2,
    height: '60%',
  },
  milestones: {
    gap: 32,
  },
  milestoneCard: {
    position: 'relative',
  },
  connectorDot: {
    position: 'absolute',
    left: 0,
    top: 24,
    zIndex: 10,
  },
  completedDot: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentDot: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
  },
  currentDotGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentDotInner: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#ffffff',
  },
  upcomingDot: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  milestoneCardContent: {
    marginLeft: 64,
  },
  milestoneCardInner: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
    position: 'relative',
    overflow: 'hidden',
  },
  milestoneCardCompleted: {
    opacity: 0.7,
  },
  milestoneCardCurrent: {
    borderColor: 'rgba(91, 127, 255, 0.3)',
  },
  milestoneCardGlow: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '100%',
    height: '100%',
  },
  milestoneCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  milestoneTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  milestoneTitleCompleted: {
    color: '#8d92b3',
  },
  currentBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(91, 127, 255, 0.2)',
  },
  currentBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#5b7fff',
  },
  completedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(52, 211, 153, 0.2)',
  },
  completedBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#34d399',
  },
  milestoneDescription: {
    fontSize: 14,
    color: '#8d92b3',
    marginBottom: 16,
  },
  tasksContainer: {
    gap: 10,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  taskCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'rgba(91, 127, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskCheckboxCompleted: {
    backgroundColor: '#34d399',
    borderColor: '#34d399',
  },
  taskCheckMark: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ffffff',
  },
  taskText: {
    flex: 1,
    fontSize: 14,
    color: '#e8eaf2',
  },
  taskTextCompleted: {
    color: '#8d92b3',
    textDecorationLine: 'line-through',
  },
});
