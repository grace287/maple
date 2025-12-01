/**
 * VoiceMicButton - 모바일 음성 입력 버튼
 * Expo Speech + AI 파싱 연동
 */

import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ActivityIndicator,
  Platform,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
// Note: expo-speech-recognition 또는 react-native-voice 사용 필요
// import Voice from '@react-native-voice/voice';
import { useMapleAI, CATEGORY_EMOJI } from "../../hooks/useMapleAI";
import type { AIPipelineResult, ParsedEvent } from "../../types/ai";

interface VoiceMicButtonProps {
  onResult?: (result: AIPipelineResult) => void;
  onEventCreated?: (event: ParsedEvent) => void;
  size?: "sm" | "md" | "lg";
}

export function VoiceMicButton({
  onResult,
  onEventCreated,
  size = "md",
}: VoiceMicButtonProps) {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState<AIPipelineResult | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { processEvent, isLoading: isAiLoading } = useMapleAI();
  
  // Animation
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const waveAnim = useRef(new Animated.Value(0)).current;

  // Pulse animation for listening state
  useEffect(() => {
    if (isListening) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
      
      // Wave animation
      Animated.loop(
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ).start();
    } else {
      pulseAnim.setValue(1);
      waveAnim.setValue(0);
    }
  }, [isListening, pulseAnim, waveAnim]);

  // Size styles
  const sizeStyles = {
    sm: { button: 48, icon: 24 },
    md: { button: 64, icon: 28 },
    lg: { button: 80, icon: 36 },
  };

  const handleMicPress = useCallback(async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    if (isListening) {
      // Stop listening
      setIsListening(false);
      // Voice.stop();
      
      // Process with AI if we have transcript
      if (transcript.trim()) {
        setIsProcessing(true);
        const aiResult = await processEvent(transcript);
        setIsProcessing(false);
        
        if (aiResult) {
          setResult(aiResult);
          onResult?.(aiResult);
          
          if (Platform.OS !== "web") {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          }
        }
      }
    } else {
      // Start listening
      setShowModal(true);
      setTranscript("");
      setResult(null);
      setError(null);
      
      // Note: Voice recognition implementation
      // For production, use @react-native-voice/voice or expo-speech
      // Voice.start('ko-KR');
      
      // Demo: Simulated listening
      setIsListening(true);
      
      // Demo timeout (replace with actual Voice callbacks)
      setTimeout(() => {
        setTranscript("내일 오후 3시 아이브 팬싸"); // Demo transcript
        setIsListening(false);
      }, 3000);
    }
  }, [isListening, transcript, processEvent, onResult]);

  const handleConfirm = useCallback(() => {
    if (result?.final_event) {
      onEventCreated?.(result.final_event);
      setShowModal(false);
      setResult(null);
      setTranscript("");
      
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  }, [result, onEventCreated]);

  const handleCancel = useCallback(() => {
    setShowModal(false);
    setIsListening(false);
    setResult(null);
    setTranscript("");
    // Voice.cancel();
  }, []);

  return (
    <>
      {/* Mic Button */}
      <TouchableOpacity onPress={handleMicPress} activeOpacity={0.8}>
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <LinearGradient
            colors={isListening ? ["#FF6B8A", "#FF8FAB"] : ["#FF8FAB", "#A78BFA"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.micButton,
              {
                width: sizeStyles[size].button,
                height: sizeStyles[size].button,
                borderRadius: sizeStyles[size].button / 2,
              },
            ]}
          >
            <Ionicons
              name={isListening ? "radio" : "mic"}
              size={sizeStyles[size].icon}
              color="#fff"
            />
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>

      {/* Voice Modal */}
      <Modal
        visible={showModal}
        animationType="slide"
        transparent
        onRequestClose={handleCancel}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Listening State */}
            {isListening && !isProcessing && !result && (
              <View style={styles.listeningContainer}>
                {/* Animated Mic */}
                <View style={styles.micAnimationContainer}>
                  <Animated.View
                    style={[
                      styles.waveCircle,
                      {
                        opacity: waveAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.5, 0],
                        }),
                        transform: [
                          {
                            scale: waveAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: [1, 1.5],
                            }),
                          },
                        ],
                      },
                    ]}
                  />
                  <LinearGradient
                    colors={["#FF8FAB", "#A78BFA"]}
                    style={styles.micCircle}
                  >
                    <Ionicons name="mic" size={40} color="#fff" />
                  </LinearGradient>
                </View>

                <Text style={styles.listeningTitle}>듣고 있어요...</Text>
                <Text style={styles.listeningSubtitle}>일정을 말씀해주세요</Text>

                {/* Transcript Preview */}
                <View style={styles.transcriptBox}>
                  <Text style={styles.transcriptText}>
                    {transcript || "예: 내일 오후 3시 아이브 팬싸"}
                  </Text>
                </View>

                {/* Cancel */}
                <TouchableOpacity onPress={handleCancel}>
                  <Text style={styles.cancelLink}>취소</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Processing State */}
            {isProcessing && (
              <View style={styles.processingContainer}>
                <LinearGradient
                  colors={["#A78BFA", "#60A5FA"]}
                  style={styles.processingCircle}
                >
                  <ActivityIndicator color="#fff" size="large" />
                </LinearGradient>
                <Text style={styles.processingTitle}>AI가 분석 중...</Text>
                <Text style={styles.processingSubtitle}>"{transcript}"</Text>
              </View>
            )}

            {/* Result State */}
            {result && !isProcessing && (
              <View style={styles.resultContainer}>
                {/* Header */}
                <View style={styles.resultHeader}>
                  <LinearGradient
                    colors={["#FF8FAB", "#A78BFA"]}
                    style={styles.resultIcon}
                  >
                    <Ionicons name="sparkles" size={20} color="#fff" />
                  </LinearGradient>
                  <Text style={styles.resultTitle}>음성 인식 완료!</Text>
                </View>

                {/* Event Info */}
                <View style={styles.eventCard}>
                  <Text style={styles.eventTitle}>{result.final_event.title}</Text>
                  
                  <View style={styles.eventRow}>
                    <Ionicons name="calendar-outline" size={16} color="#6B7280" />
                    <Text style={styles.eventText}>{result.final_event.date}</Text>
                  </View>
                  
                  {result.final_event.start_time && (
                    <View style={styles.eventRow}>
                      <Ionicons name="time-outline" size={16} color="#6B7280" />
                      <Text style={styles.eventText}>{result.final_event.start_time}</Text>
                    </View>
                  )}
                  
                  <View style={styles.eventRow}>
                    <Text>{CATEGORY_EMOJI[result.final_event.category]}</Text>
                    <Text style={styles.eventText}>{result.final_event.category}</Text>
                  </View>
                </View>

                {/* Actions */}
                <View style={styles.resultActions}>
                  <TouchableOpacity
                    onPress={handleCancel}
                    style={styles.cancelButton}
                  >
                    <Text style={styles.cancelButtonText}>취소</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity onPress={handleConfirm} activeOpacity={0.8}>
                    <LinearGradient
                      colors={["#FF8FAB", "#A78BFA"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.confirmButton}
                    >
                      <Ionicons name="checkmark" size={18} color="#fff" />
                      <Text style={styles.confirmButtonText}>일정 추가</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Error State */}
            {error && (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={48} color="#EF4444" />
                <Text style={styles.errorTitle}>오류가 발생했어요</Text>
                <Text style={styles.errorText}>{error}</Text>
                <TouchableOpacity onPress={handleCancel}>
                  <Text style={styles.retryLink}>다시 시도</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  micButton: {
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FF8FAB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 400,
  },
  
  // Listening
  listeningContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  micAnimationContainer: {
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  waveCircle: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FF8FAB",
  },
  micCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  listeningTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#171717",
    marginBottom: 8,
  },
  listeningSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 24,
  },
  transcriptBox: {
    width: "100%",
    padding: 16,
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    marginBottom: 24,
  },
  transcriptText: {
    fontSize: 15,
    color: "#171717",
    textAlign: "center",
  },
  cancelLink: {
    fontSize: 15,
    color: "#6B7280",
  },
  
  // Processing
  processingContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  processingCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  processingTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#171717",
    marginBottom: 8,
  },
  processingSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  
  // Result
  resultContainer: {
    paddingVertical: 20,
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  resultIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#171717",
  },
  eventCard: {
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  eventTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#171717",
    marginBottom: 12,
  },
  eventRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  eventText: {
    fontSize: 14,
    color: "#4B5563",
  },
  resultActions: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#6B7280",
  },
  confirmButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  confirmButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
  },
  
  // Error
  errorContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#171717",
    marginTop: 16,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 20,
  },
  retryLink: {
    fontSize: 15,
    color: "#FF8FAB",
    fontWeight: "600",
  },
});

export default VoiceMicButton;
