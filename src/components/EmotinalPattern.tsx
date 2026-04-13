import React from "react";
import { StyleSheet, Text, View } from "react-native";

const BAR_WIDTH = 70;

const EMOTION_BARS = [
  { label: "Amazing", height: 37 },
  { label: "Happy", height: 74 },
  { label: "Sad", height: 111 },
  { label: "Angry", height: 100 },
  { label: "Anxious", height: 148 },
];

export default function EmotinalPattern() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emotional Pattern</Text>

      <Text style={styles.subtitle}>
        Based on your mood check-ins during this phase.
      </Text>

      {/* CHART */}
      <View style={styles.chartWrap}>
        <View style={styles.barRow}>
          {EMOTION_BARS.map((item) => (
            <View key={item.label} style={styles.barItem}>
              <View
                style={[
                  styles.bar,
                  {
                    height: item.height,
                  },
                ]}
              />
            </View>
          ))}
        </View>

        {/* LABELS */}
        <View style={styles.labelRow}>
          {EMOTION_BARS.map((item) => (
            <Text key={item.label} style={styles.barLabel}>
              {item.label}
            </Text>
          ))}
        </View>
      </View>

      {/* FOOTER */}
      <View style={styles.footerRow}>
        <Text style={styles.footerText}>
          Peak Mood: <Text style={styles.highlight}>Focused</Text>
        </Text>

        <Text style={styles.footerText}>
          Stability: <Text style={styles.highlight}>+15%</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },

  title: {
    fontFamily: "Outfit",
    fontSize: 18,
    lineHeight: 25,
    fontWeight: "600",
    color: "#053B3A",
  },

  subtitle: {
    marginTop: 4,
    fontFamily: "Outfit",
    fontSize: 13,
    lineHeight: 13,
    fontWeight: "300",
    color: "#053B3A",
    opacity: 0.92,
  },

  chartWrap: {
    marginTop: 18,
  },

  barRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 148,
  },

  barItem: {
    width: BAR_WIDTH,
    alignItems: "center",
    justifyContent: "flex-end",
  },

  bar: {
    width: BAR_WIDTH,
    backgroundColor: "#FAA61F",
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
  },

  labelRow: {
    marginTop: 10,
    flexDirection: "row",
  },

  barLabel: {
    width: BAR_WIDTH,
    textAlign: "center",
    fontFamily: "Outfit",
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "400",
    color: "#787878",
  },

  footerRow: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  footerText: {
    fontFamily: "Outfit",
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "400",
    color: "#053B3A",
  },

  highlight: {
    color: "#FA9218",
    fontWeight: "600",
  },
});