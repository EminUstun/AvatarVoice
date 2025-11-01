import { useAvatar } from "@/contexts/AvatarContext";
import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import Svg, { Circle, Ellipse, Path } from "react-native-svg";

export function Avatar() {
  const { avatarState, isMouthOpen } = useAvatar();
  const blinkAnim = useRef(new Animated.Value(1)).current;
  const headBobAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const blinkSequence = Animated.loop(
      Animated.sequence([
        Animated.delay(Math.random() * 3000 + 2000),
        Animated.timing(blinkAnim, {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(blinkAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ])
    );

    const headBob = Animated.loop(
      Animated.sequence([
        Animated.timing(headBobAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(headBobAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    blinkSequence.start();
    if (avatarState === "idle") {
      headBob.start();
    }

    return () => {
      blinkSequence.stop();
      headBob.stop();
    };
  }, [blinkAnim, headBobAnim, avatarState]);

  useEffect(() => {
    if (avatarState === "speaking") {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    } else {
      pulseAnim.setValue(1);
    }
  }, [avatarState, pulseAnim]);

  const translateY = headBobAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -8],
  });

  const eyeScaleY = blinkAnim;

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.avatarWrapper,
          {
            transform: [
              { translateY },
              { scale: pulseAnim },
            ],
          },
        ]}
      >
        <Svg width="200" height="240" viewBox="0 0 200 240">
          <Circle
            cx="100"
            cy="110"
            r="80"
            fill="#FFE4C4"
            stroke="#D4A574"
            strokeWidth="3"
          />

          <Circle cx="100" cy="110" r="70" fill="#FFE4C4" />

          <Path
            d="M 60 90 Q 60 80 70 80 Q 75 80 75 90"
            stroke="#8B6F47"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <Path
            d="M 125 90 Q 125 80 135 80 Q 140 80 140 90"
            stroke="#8B6F47"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          <Animated.View style={{ transform: [{ scaleY: eyeScaleY }] }}>
            <Circle cx="75" cy="100" r="8" fill="#2C1810" />
            <Circle cx="75" cy="98" r="3" fill="#FFFFFF" />
          </Animated.View>

          <Animated.View style={{ transform: [{ scaleY: eyeScaleY }] }}>
            <Circle cx="125" cy="100" r="8" fill="#2C1810" />
            <Circle cx="125" cy="98" r="3" fill="#FFFFFF" />
          </Animated.View>

          <Ellipse
            cx="60"
            cy="120"
            rx="15"
            ry="12"
            fill="#FFB6A3"
            opacity="0.4"
          />
          <Ellipse
            cx="140"
            cy="120"
            rx="15"
            ry="12"
            fill="#FFB6A3"
            opacity="0.4"
          />

          <Path
            d="M 85 130 Q 100 135 115 130"
            stroke="#8B6F47"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          {isMouthOpen ? (
            <Ellipse
              cx="100"
              cy="145"
              rx="18"
              ry="15"
              fill="#8B4545"
              stroke="#6B3535"
              strokeWidth="2"
            />
          ) : (
            <Path
              d="M 85 145 Q 100 150 115 145"
              stroke="#8B4545"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          )}

          <Path
            d="M 40 80 Q 50 60 100 55 Q 150 60 160 80"
            fill="#4A3728"
            stroke="#3A2718"
            strokeWidth="2"
          />

          <Circle cx="100" cy="190" r="55" fill="#3B5998" />
          <Path
            d="M 60 185 Q 100 220 140 185"
            fill="#2D4373"
            stroke="#1E2E5A"
            strokeWidth="2"
          />
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  avatarWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
});
