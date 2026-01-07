import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Send, Mic, Sparkles, Target, TrendingUp, Calendar, Zap } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export function ChatScreen({ navigation }) {
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: "Hey there! I'm here to help you achieve your goals. 💙\n\nLet's start with what matters most to you. What's the main goal you want to accomplish?",
      sender: 'ai',
      timestamp: new Date(),
      type: 'text',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationStage, setConversationStage] = useState('initial');
  const scrollViewRef = useRef(null);

  const quickPrompts = [
    { id: '1', text: 'Pass my entrance exam', Icon: Target },
    { id: '2', text: 'Learn a new skill', Icon: TrendingUp },
    { id: '3', text: 'Build better habits', Icon: Zap },
    { id: '4', text: 'Complete a project', Icon: Calendar },
  ];

  // Typing animation
  const dot1Y = useSharedValue(0);
  const dot2Y = useSharedValue(0);
  const dot3Y = useSharedValue(0);

  useEffect(() => {
    if (isTyping) {
      dot1Y.value = withRepeat(
        withSequence(
          withTiming(-5, { duration: 300 }),
          withTiming(0, { duration: 300 })
        ),
        -1
      );
      dot2Y.value = withRepeat(
        withSequence(
          withTiming(0, { duration: 100 }),
          withTiming(-5, { duration: 300 }),
          withTiming(0, { duration: 300 }),
          withTiming(0, { duration: 100 })
        ),
        -1
      );
      dot3Y.value = withRepeat(
        withSequence(
          withTiming(0, { duration: 200 }),
          withTiming(-5, { duration: 300 }),
          withTiming(0, { duration: 300 })
        ),
        -1
      );
    }
  }, [isTyping]);

  const dot1Style = useAnimatedStyle(() => ({
    transform: [{ translateY: dot1Y.value }],
  }));

  const dot2Style = useAnimatedStyle(() => ({
    transform: [{ translateY: dot2Y.value }],
  }));

  const dot3Style = useAnimatedStyle(() => ({
    transform: [{ translateY: dot3Y.value }],
  }));

  const handleQuickPrompt = (prompt) => {
    handleSendMessage(prompt);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    handleSendMessage(inputValue);
    setInputValue('');
  };

  const handleSendMessage = (text) => {
    const newMessage = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setIsTyping(true);

    setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);

    // Simulate intelligent AI response
    setTimeout(() => {
      let aiResponse;

      if (conversationStage === 'initial') {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          text: `Great! "${text}" is an important goal. Let me help you break this down into achievable steps.\n\nTo create the best roadmap for you:\n\n• When do you want to achieve this by?\n• How much time can you dedicate daily?\n• What's your current level of preparation?`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'action',
          actionButtons: [
            { label: '3 months', action: '3_months' },
            { label: '6 months', action: '6_months' },
            { label: '1 year', action: '1_year' },
          ],
        };
        setConversationStage('goal_set');
      } else if (conversationStage === 'goal_set') {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          text: `Perfect! I've created a personalized roadmap for you. Here's your path to success:`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'roadmap',
          roadmapData: {
            goal: 'Pass Engineering Entrance Exam',
            milestones: [
              'Foundation Building (Month 1-2)',
              'Core Concepts Mastery (Month 3-4)',
              'Advanced Problem Solving (Month 5)',
              'Mock Tests & Refinement (Month 6)',
            ],
            timeframe: '6 months',
          },
        };
        setConversationStage('details');

        setTimeout(() => {
          const followUp = {
            id: (Date.now() + 2).toString(),
            text: "I'll break each milestone into daily tasks and track your progress. Would you like to start with your first focus session today?",
            sender: 'ai',
            timestamp: new Date(),
            type: 'action',
            actionButtons: [
              { label: "Yes, let's start!", action: 'start_focus' },
              { label: 'Customize roadmap', action: 'customize' },
            ],
          };
          setMessages((prev) => [...prev, followUp]);
        }, 1500);
      } else {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          text: `I understand. Let's work through this together. Your success is my priority.\n\nRemember, I'm here to support you every step of the way. You can ask me to:\n\n• Adjust your daily schedule\n• Add or modify goals\n• Get motivation when you need it\n• Track your progress`,
          sender: 'ai',
          timestamp: new Date(),
        };
      }

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1500);
  };

  const handleActionButton = (action) => {
    handleSendMessage(action.replace('_', ' '));
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0a0e27', '#0f1433', '#0a0e27']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatarGlow} />
                <LinearGradient
                  colors={['#5b7fff', '#8b5cf6']}
                  style={styles.avatar}
                >
                  <Sparkles size={20} color="#ffffff" />
                </LinearGradient>
              </View>
              <View style={styles.headerText}>
                <Text style={styles.headerTitle}>AI Companion</Text>
                <View style={styles.statusContainer}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusText}>Always here for you</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Messages */}
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.keyboardAvoidingView}
            keyboardVerticalOffset={100}
          >
            <ScrollView
              ref={scrollViewRef}
              style={styles.messagesContainer}
              contentContainerStyle={styles.messagesContent}
              showsVerticalScrollIndicator={false}
            >
              {messages.map((message) => (
                <View
                  key={message.id}
                  style={[
                    styles.messageWrapper,
                    message.sender === 'user' ? styles.messageWrapperUser : styles.messageWrapperAI,
                  ]}
                >
                  <View style={styles.messageContainer}>
                    <View
                      style={[
                        styles.messageBubble,
                        message.sender === 'user' ? styles.messageBubbleUser : styles.messageBubbleAI,
                      ]}
                    >
                      {message.sender === 'user' ? (
                        <LinearGradient
                          colors={['#5b7fff', '#8b5cf6']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 0 }}
                          style={styles.messageBubbleGradient}
                        >
                          <Text style={styles.messageTextUser}>{message.text}</Text>
                        </LinearGradient>
                      ) : (
                        <View style={styles.messageBubbleAIContent}>
                          <Text style={styles.messageTextAI}>{message.text}</Text>
                        </View>
                      )}
                    </View>

                    {/* Roadmap Preview */}
                    {message.type === 'roadmap' && message.roadmapData && (
                      <View style={styles.roadmapCard}>
                        <LinearGradient
                          colors={['rgba(26, 32, 71, 0.8)', 'rgba(15, 20, 51, 0.8)']}
                          style={styles.roadmapCardGradient}
                        >
                          <View style={styles.roadmapHeader}>
                            <View style={styles.roadmapIcon}>
                              <LinearGradient
                                colors={['#5b7fff', '#8b5cf6']}
                                style={styles.roadmapIconGradient}
                              >
                                <Target size={16} color="#ffffff" />
                              </LinearGradient>
                            </View>
                            <View style={styles.roadmapHeaderText}>
                              <Text style={styles.roadmapLabel}>Your Goal</Text>
                              <Text style={styles.roadmapGoal}>{message.roadmapData.goal}</Text>
                            </View>
                            <View style={styles.roadmapTimeline}>
                              <Text style={styles.roadmapLabel}>Timeline</Text>
                              <Text style={styles.roadmapTimeframe}>{message.roadmapData.timeframe}</Text>
                            </View>
                          </View>

                          <View style={styles.roadmapMilestones}>
                            <Text style={styles.roadmapMilestonesLabel}>Milestones</Text>
                            {message.roadmapData.milestones.map((milestone, index) => (
                              <View key={index} style={styles.roadmapMilestone}>
                                <View style={styles.roadmapMilestoneNumber}>
                                  <Text style={styles.roadmapMilestoneNumberText}>{index + 1}</Text>
                                </View>
                                <Text style={styles.roadmapMilestoneText}>{milestone}</Text>
                              </View>
                            ))}
                          </View>

                          <View style={styles.roadmapFooter}>
                            <Sparkles size={12} color="#8d92b3" />
                            <Text style={styles.roadmapFooterText}>
                              AI-powered daily tasks will be generated for each milestone
                            </Text>
                          </View>
                        </LinearGradient>
                      </View>
                    )}

                    {/* Action Buttons */}
                    {message.type === 'action' && message.actionButtons && (
                      <View style={styles.actionButtonsContainer}>
                        {message.actionButtons.map((button, index) => (
                          <TouchableOpacity
                            key={index}
                            activeOpacity={0.7}
                            onPress={() => handleActionButton(button.action)}
                            style={styles.actionButton}
                          >
                            <Text style={styles.actionButtonText}>{button.label}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>
                </View>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <View style={styles.messageWrapperAI}>
                  <View style={styles.typingIndicator}>
                    <Animated.View style={[styles.typingDot, dot1Style]} />
                    <Animated.View style={[styles.typingDot, dot2Style]} />
                    <Animated.View style={[styles.typingDot, dot3Style]} />
                  </View>
                </View>
              )}

              {/* Quick Prompts */}
              {messages.length === 1 && (
                <View style={styles.quickPromptsContainer}>
                  <Text style={styles.quickPromptsLabel}>Quick suggestions:</Text>
                  <View style={styles.quickPromptsGrid}>
                    {quickPrompts.map((prompt) => (
                      <TouchableOpacity
                        key={prompt.id}
                        activeOpacity={0.7}
                        onPress={() => handleQuickPrompt(prompt.text)}
                        style={styles.quickPromptButton}
                      >
                        <prompt.Icon size={16} color="#5b7fff" />
                        <Text style={styles.quickPromptText}>{prompt.text}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}
            </ScrollView>

            {/* Input */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <TextInput
                  value={inputValue}
                  onChangeText={setInputValue}
                  placeholder="Share your thoughts or ask anything..."
                  placeholderTextColor="#8d92b3"
                  style={styles.input}
                  multiline
                  maxLength={500}
                />
              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleSend}
                disabled={!inputValue.trim()}
                style={[styles.sendButton, !inputValue.trim() && styles.sendButtonDisabled]}
              >
                <LinearGradient
                  colors={['#5b7fff', '#8b5cf6']}
                  style={styles.sendButtonGradient}
                >
                  <Send size={20} color="#ffffff" />
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.micButton}
              >
                <Mic size={20} color="#8d92b3" />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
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
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(91, 127, 255, 0.1)',
    backgroundColor: 'rgba(15, 20, 51, 0.5)',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarGlow: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(91, 127, 255, 0.5)',
    opacity: 0.5,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#34d399',
  },
  statusText: {
    fontSize: 12,
    color: '#8d92b3',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: 100,
  },
  messageWrapper: {
    marginBottom: 16,
  },
  messageWrapperUser: {
    alignItems: 'flex-end',
  },
  messageWrapperAI: {
    alignItems: 'flex-start',
  },
  messageContainer: {
    maxWidth: '85%',
  },
  messageBubble: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  messageBubbleUser: {},
  messageBubbleAI: {
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  messageBubbleGradient: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  messageBubbleAIContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  messageTextUser: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
  messageTextAI: {
    fontSize: 14,
    color: '#e8eaf2',
    lineHeight: 20,
  },
  roadmapCard: {
    marginTop: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.2)',
  },
  roadmapCardGradient: {
    padding: 16,
  },
  roadmapHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  roadmapIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    overflow: 'hidden',
  },
  roadmapIconGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roadmapHeaderText: {
    flex: 1,
  },
  roadmapLabel: {
    fontSize: 11,
    color: '#8d92b3',
    marginBottom: 2,
  },
  roadmapGoal: {
    fontSize: 14,
    fontWeight: '500',
    color: '#ffffff',
  },
  roadmapTimeline: {
    alignItems: 'flex-end',
  },
  roadmapTimeframe: {
    fontSize: 14,
    fontWeight: '500',
    color: '#5b7fff',
  },
  roadmapMilestones: {
    marginBottom: 16,
  },
  roadmapMilestonesLabel: {
    fontSize: 11,
    color: '#8d92b3',
    marginBottom: 12,
  },
  roadmapMilestone: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  roadmapMilestoneNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0f1433',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roadmapMilestoneNumberText: {
    fontSize: 11,
    color: '#5b7fff',
  },
  roadmapMilestoneText: {
    flex: 1,
    fontSize: 13,
    color: '#e8eaf2',
    lineHeight: 20,
  },
  roadmapFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(91, 127, 255, 0.1)',
  },
  roadmapFooterText: {
    flex: 1,
    fontSize: 11,
    color: '#8d92b3',
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(26, 32, 71, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.2)',
  },
  actionButtonText: {
    fontSize: 13,
    color: '#e8eaf2',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#5b7fff',
  },
  quickPromptsContainer: {
    marginTop: 16,
  },
  quickPromptsLabel: {
    fontSize: 12,
    color: '#8d92b3',
    marginBottom: 12,
  },
  quickPromptsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickPromptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
    width: (width - 64) / 2,
  },
  quickPromptText: {
    flex: 1,
    fontSize: 13,
    color: '#e8eaf2',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(91, 127, 255, 0.1)',
    backgroundColor: 'rgba(10, 14, 39, 0.95)',
  },
  inputWrapper: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    maxHeight: 100,
  },
  input: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  micButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26, 32, 71, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(91, 127, 255, 0.1)',
  },
});