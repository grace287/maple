/**
 * AiInputCard - 모바일 AI 자연어 입력 컴포넌트
 * React Native + Expo 음성/텍스트 입력
 */

import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Keyboard,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useMapleAI, CATEGORY_EMOJI } from "../../hooks/useMapleAI";
import type { AIPipelineResult, ParsedEvent } from "../../types/ai";

interface AiInputCardProps {
  onResult?: (result: AIPipelineResult) => void;
  onEventCreated?: (event: ParsedEvent) => void;
}

const EXAMPLE_PROMPTS = [
  "내일 오후 3시 아이브 팬싸",
  "12월 15일 에스파 뮤뱅",
  "이번 주말 르세라핌 콘서트",
];

export function AiInputCard({ onResult, onEventCreated }: AiInputCardProps) {
  const [text, setText] = useState("");
  const [result, setResult] = useState<AIPipelineResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const { processEvent, isLoading, error, clearError } = useMapleAI();

  const handleSubmit = useCallback(async () => {
    if (!text.trim() || isLoading) return;

    Keyboard.dismiss();
    clearError();
    
    // 햅틱 피드백
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    const response = await processEvent(text.trim());

    if (response) {
      setResult(response);
      setShowResult(true);
      onResult?.(response);
      
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  }, [text, isLoading, processEvent, clearError, onResult]);

  const handleConfirm = useCallback(() => {
    if (result?.final_event) {
      onEventCreated?.(result.final_event);
      setText("");
      setResult(null);
      setShowResult(false);
      
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  }, [result, onEventCreated]);

  const handleCancel = useCallback(() => {
    setResult(null);
    setShowResult(false);
  }, []);

  const handleExamplePress = useCallback((example: string) => {
    setText(example);
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
  }, []);

  return (
    <View style={styles.container}>
      {/* Input Card */}
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={["#FF8FAB", "#A78BFA"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconGradient}
          >
            <Ionicons name="sparkles" size={20} color="#fff" />
          </LinearGradient>
          <Text style={styles.title}>AI로 일정 추가</Text>
        </View>

        {/* Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="자연어로 일정을 입력하세요..."
            placeholderTextColor="#9CA3AF"
            value={text}
            onChangeText={setText}
            onSubmitEditing={handleSubmit}
            returnKeyType="send"
            multiline={false}
            editable={!isLoading}
          />
          
          {text.length > 0 && (
            <TouchableOpacity
              onPress={() => setText("")}
              style={styles.clearButton}
            >
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>

        {/* Example Prompts */}
        {!text && !showResult && (
          <View style={styles.examples}>
            <Text style={styles.examplesLabel}>💡 예시로 시작하기</Text>
            <View style={styles.exampleTags}>
              {EXAMPLE_PROMPTS.map((example, idx) => (
                <TouchableOpacity
                  key={idx}
                  onPress={() => handleExamplePress(example)}
                  style={styles.exampleTag}
                >
                  <Text style={styles.exampleText}>{example}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Submit Button */}
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={!text.trim() || isLoading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={text.trim() && !isLoading ? ["#FF8FAB", "#A78BFA"] : ["#E5E5E5", "#D4D4D4"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.submitButton}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Ionicons name="sparkles" size={18} color="#fff" />
                <Text style={styles.submitText}>AI 생성</Text>
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* Error */}
        {error && (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={16} color="#EF4444" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
      </View>

      {/* Result Card */}
      {showResult && result && (
        <View style={styles.resultCard}>
          {/* Result Header */}
          <View style={styles.resultHeader}>
            <LinearGradient
              colors={["#FF8FAB", "#A78BFA"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.resultIcon}
            >
              <Ionicons name="checkmark" size={16} color="#fff" />
            </LinearGradient>
            <View style={styles.resultHeaderText}>
              <Text style={styles.resultTitle}>AI 파싱 완료</Text>
              <Text style={styles.resultConfidence}>
                신뢰도 {Math.round(result.classification.confidence * 100)}%
              </Text>
            </View>
          </View>

          {/* Event Info */}
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>{result.final_event.title}</Text>
            
            <View style={styles.eventDetails}>
              <View style={styles.eventDetail}>
                <Ionicons name="calendar-outline" size={16} color="#6B7280" />
                <Text style={styles.eventDetailText}>{result.final_event.date}</Text>
              </View>
              
              {result.final_event.start_time && (
                <View style={styles.eventDetail}>
                  <Ionicons name="time-outline" size={16} color="#6B7280" />
                  <Text style={styles.eventDetailText}>{result.final_event.start_time}</Text>
                </View>
              )}
              
              {result.final_event.location && (
                <View style={styles.eventDetail}>
                  <Ionicons name="location-outline" size={16} color="#6B7280" />
                  <Text style={styles.eventDetailText}>{result.final_event.location}</Text>
                </View>
              )}
              
              <View style={styles.eventDetail}>
                <Text style={styles.categoryEmoji}>
                  {CATEGORY_EMOJI[result.final_event.category] || "📌"}
                </Text>
                <Text style={styles.eventDetailText}>{result.final_event.category}</Text>
              </View>
            </View>

            {/* D-DAY Badge */}
            {result.importance.is_dday_worthy && (
              <View style={styles.ddayBadge}>
                <Text style={styles.ddayText}>⭐ D-DAY 추천</Text>
              </View>
            )}
          </View>

          {/* Actions */}
          <View style={styles.resultActions}>
            <TouchableOpacity
              onPress={handleCancel}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>취소</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={handleConfirm} activeOpacity={0.8}>
              <LinearGradient
                colors={["#FF8FAB", "#A78BFA"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.confirmButton}
              >
                <Ionicons name="add" size={18} color="#fff" />
                <Text style={styles.confirmText}>일정 추가</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  iconGradient: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#171717",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: "#171717",
  },
  clearButton: {
    padding: 4,
  },
  examples: {
    marginBottom: 16,
  },
  examplesLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 8,
  },
  exampleTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  exampleTag: {
    backgroundColor: "#FFF0F3",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  exampleText: {
    fontSize: 13,
    color: "#FF6B8A",
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  submitText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
    padding: 12,
    backgroundColor: "#FEF2F2",
    borderRadius: 8,
  },
  errorText: {
    fontSize: 13,
    color: "#EF4444",
  },
  
  // Result Card
  resultCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  resultIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  resultHeaderText: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#171717",
  },
  resultConfidence: {
    fontSize: 12,
    color: "#10B981",
  },
  eventInfo: {
    marginBottom: 16,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#171717",
    marginBottom: 12,
  },
  eventDetails: {
    gap: 8,
  },
  eventDetail: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  eventDetailText: {
    fontSize: 14,
    color: "#4B5563",
  },
  categoryEmoji: {
    fontSize: 16,
  },
  ddayBadge: {
    alignSelf: "flex-start",
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#FFF0F3",
  },
  ddayText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FF6B8A",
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
    justifyContent: "center",
  },
  cancelText: {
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
  confirmText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
  },
});

export default AiInputCard;
