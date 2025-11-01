import { useAvatar } from "@/contexts/AvatarContext";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronLeft, ChevronRight, Loader2, Volume2 } from "lucide-react-native";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Avatar } from "./Avatar";

export function AvatarScreen() {
  const insets = useSafeAreaInsets();
  const [inputText, setInputText] = useState<string>("");
  const {
    messages,
    currentMessageIndex,
    avatarState,
    addMessage,
    goToPreviousMessage,
    goToNextMessage,
  } = useAvatar();

  const handleSpeak = async () => {
    if (inputText.trim()) {
      Keyboard.dismiss();
      await addMessage(inputText.trim());
      setInputText("");
    }
  };

  const currentMessage =
    currentMessageIndex >= 0 ? messages[currentMessageIndex] : null;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <LinearGradient
        colors={["#F5F7FA", "#E8EDF2", "#F5F7FA"]}
        style={[
          styles.container,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
          },
        ]}
      >
        <View style={styles.header}>
        <Text style={styles.characterName}>Luna 🌙</Text>
        <Text style={styles.characterTitle}>Your AI Assistant</Text>
      </View>

      <View style={styles.avatarContainer}>
        <View style={styles.avatarStage}>
          <Avatar />
          {avatarState === "generating" && (
            <View style={styles.statusBadge}>
              <ActivityIndicator size="small" color="#FFFFFF" />
              <Text style={styles.statusText}>Generating speech...</Text>
            </View>
          )}
          {avatarState === "speaking" && (
            <View style={[styles.statusBadge, styles.speakingBadge]}>
              <Volume2 size={16} color="#FFFFFF" />
              <Text style={styles.statusText}>Speaking</Text>
            </View>
          )}
          {avatarState === "idle" && messages.length === 0 && (
            <View style={[styles.statusBadge, styles.idleBadge]}>
              <Loader2 size={16} color="#FFFFFF" />
              <Text style={styles.statusText}>Ready</Text>
            </View>
          )}
        </View>

        {currentMessage && (
          <View style={styles.messageDisplay}>
            <Text style={styles.messageText}>{currentMessage.text}</Text>
            <Text style={styles.messageTime}>
              {new Date(currentMessage.timestamp).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Text>
          </View>
        )}
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.inputSection}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="What would you like Luna to say?"
            placeholderTextColor="#999999"
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
            editable={avatarState !== "generating" && avatarState !== "speaking"}
            textAlignVertical="top"
            returnKeyType="default"
            blurOnSubmit={false}
            autoCorrect={true}
            autoCapitalize="sentences"
            keyboardType="default"
          />
          <TouchableOpacity
            style={[
              styles.speakButton,
              (avatarState === "generating" ||
                avatarState === "speaking" ||
                !inputText.trim()) &&
                styles.speakButtonDisabled,
            ]}
            onPress={handleSpeak}
            disabled={
              avatarState === "generating" ||
              avatarState === "speaking" ||
              !inputText.trim()
            }
          >
            <Volume2 size={24} color="#FFFFFF" />
            <Text style={styles.speakButtonText}>Make Luna Speak</Text>
          </TouchableOpacity>
        </View>

        {messages.length > 0 && (
          <>
            <View style={styles.navigationContainer}>
              <TouchableOpacity
                style={[
                  styles.navButton,
                  currentMessageIndex === 0 && styles.navButtonDisabled,
                ]}
                onPress={goToPreviousMessage}
                disabled={currentMessageIndex === 0 || avatarState !== "idle"}
              >
                <ChevronLeft size={20} color="#FFFFFF" />
                <Text style={styles.navButtonText}>Previous</Text>
              </TouchableOpacity>

              <View style={styles.messageCounter}>
                <Text style={styles.counterText}>
                  {currentMessageIndex + 1} / {messages.length}
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.navButton,
                  currentMessageIndex === messages.length - 1 &&
                    styles.navButtonDisabled,
                ]}
                onPress={goToNextMessage}
                disabled={
                  currentMessageIndex === messages.length - 1 ||
                  avatarState !== "idle"
                }
              >
                <Text style={styles.navButtonText}>Next</Text>
                <ChevronRight size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.historySection}>
              <Text style={styles.historyTitle}>Message History</Text>
              <ScrollView
                style={styles.historyScroll}
                contentContainerStyle={styles.historyContent}
              >
                {messages.map((message, index) => (
                  <View
                    key={message.id}
                    style={[
                      styles.historyItem,
                      index === currentMessageIndex &&
                        styles.historyItemActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.historyItemText,
                        index === currentMessageIndex &&
                          styles.historyItemTextActive,
                      ]}
                      numberOfLines={2}
                    >
                      {index + 1}. {message.text}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          </>
        )}
        </KeyboardAvoidingView>
      </LinearGradient>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  header: {
    alignItems: "center",
    paddingVertical: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E1E8ED",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  characterName: {
    fontSize: 24,
    fontWeight: "700" as const,
    color: "#1A1A1A",
    marginBottom: 4,
  },
  characterTitle: {
    fontSize: 16,
    fontWeight: "400" as const,
    color: "#666666",
  },
  avatarContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  avatarStage: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3B5998",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
    gap: 8,
  },
  speakingBadge: {
    backgroundColor: "#4CAF50",
  },
  idleBadge: {
    backgroundColor: "#9E9E9E",
  },
  statusText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600" as const,
  },
  messageDisplay: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    maxWidth: 500,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#1A1A1A",
    marginBottom: 8,
  },
  messageTime: {
    fontSize: 12,
    color: "#999999",
    textAlign: "right",
  },
  inputSection: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E1E8ED",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  inputContainer: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#1A1A1A",
    minHeight: 80,
    maxHeight: 140,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#3B5998",
  },
  speakButton: {
    backgroundColor: "#3B5998",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#3B5998",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  speakButtonDisabled: {
    backgroundColor: "#CCCCCC",
    shadowOpacity: 0,
  },
  speakButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600" as const,
  },
  navigationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 12,
  },
  navButton: {
    flex: 1,
    backgroundColor: "#5C7CBA",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  navButtonDisabled: {
    backgroundColor: "#CCCCCC",
    opacity: 0.5,
  },
  navButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600" as const,
  },
  messageCounter: {
    backgroundColor: "#E1E8ED",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    minWidth: 70,
    alignItems: "center",
  },
  counterText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#1A1A1A",
  },
  historySection: {
    marginTop: 8,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#666666",
    marginBottom: 8,
  },
  historyScroll: {
    maxHeight: 120,
  },
  historyContent: {
    gap: 6,
  },
  historyItem: {
    backgroundColor: "#F5F7FA",
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E1E8ED",
  },
  historyItemActive: {
    backgroundColor: "#E3F2FD",
    borderColor: "#3B5998",
  },
  historyItemText: {
    fontSize: 13,
    color: "#666666",
  },
  historyItemTextActive: {
    color: "#1A1A1A",
    fontWeight: "600" as const,
  },
});
