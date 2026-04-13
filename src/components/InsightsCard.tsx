import React from "react";
import { StyleProp, StyleSheet, Text, TextStyle, View } from "react-native";
import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";

type InfoBlockProps = {
  icon: React.ReactNode;
  label: string;
  text: string;
  color: string;
  labelStyle?: StyleProp<TextStyle>;
  textStyle?: StyleProp<TextStyle>;
  lineColor?: string;
  lineHeight?: number;
};

const InfoBlock = ({
  icon,
  label,
  text,
  color,
  labelStyle,
  textStyle,
  lineColor,
  lineHeight,
}: InfoBlockProps) => {
  return (
    <View style={styles.block}>
      <View style={styles.blockRow}>
        {lineColor && lineHeight ? (
          <View style={styles.lineWrap}>
            <Svg
              width={3}
              height={lineHeight}
              viewBox={`0 0 3 ${lineHeight}`}
              fill="none"
            >
              <Path
                d={`M1.5 ${lineHeight - 1.5}L1.5 1.5`}
                stroke={lineColor}
                strokeWidth={3}
                strokeLinecap="round"
              />
            </Svg>
          </View>
        ) : null}

        <View style={styles.blockContent}>
          {/* Header Row */}
          <View style={styles.row}>
            <View style={styles.iconWrap}>{icon}</View>
            <Text style={[styles.label, labelStyle]}>{label}</Text>
          </View>

          {/* Content */}
          <Text style={[styles.blockText, { color }, textStyle]}>{text}</Text>
        </View>
      </View>
    </View>
  );
};

const PrimaryFocusIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <G clipPath="url(#clip0_1_690)">
      <Path
        d="M12.6667 7.99998C12.6667 9.23766 12.175 10.4246 11.2999 11.2998C10.4247 12.175 9.23772 12.6666 8.00004 12.6666M12.6667 7.99998C12.6667 6.7623 12.175 5.57532 11.2999 4.70015C10.4247 3.82498 9.23772 3.33331 8.00004 3.33331M12.6667 7.99998H14.6667M8.00004 12.6666C6.76236 12.6666 5.57538 12.175 4.70021 11.2998C3.82504 10.4246 3.33337 9.23766 3.33337 7.99998M8.00004 12.6666V14.6666M8.00004 3.33331C6.76236 3.33331 5.57538 3.82498 4.70021 4.70015C3.82504 5.57532 3.33337 6.7623 3.33337 7.99998M8.00004 3.33331V1.33331M3.33337 7.99998H1.33337M8.66671 7.99998C8.66671 8.17679 8.59647 8.34636 8.47144 8.47138C8.34642 8.59641 8.17685 8.66665 8.00004 8.66665C7.82323 8.66665 7.65366 8.59641 7.52864 8.47138C7.40361 8.34636 7.33337 8.17679 7.33337 7.99998C7.33337 7.82317 7.40361 7.6536 7.52864 7.52857C7.65366 7.40355 7.82323 7.33331 8.00004 7.33331C8.17685 7.33331 8.34642 7.40355 8.47144 7.52857C8.59647 7.6536 8.66671 7.82317 8.66671 7.99998Z"
        stroke="#757575"
        strokeLinecap="square"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_1_690">
        <Rect width={16} height={16} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);

const GrowthChallengeIcon = () => (
  <Svg width={12} height={13} viewBox="0 0 12 13" fill="none">
    <Path
      d="M9.20051 0C9.09442 0 8.99268 0.0421428 8.91766 0.117157C8.84265 0.192172 8.80051 0.293913 8.80051 0.4C8.80051 0.506087 8.84265 0.607828 8.91766 0.682843C8.99268 0.757857 9.09442 0.8 9.20051 0.8H10.6349L6.80051 4.6344L4.68371 2.5168C4.64655 2.47955 4.60241 2.44999 4.55381 2.42983C4.50522 2.40966 4.45312 2.39929 4.40051 2.39929C4.34789 2.39929 4.29579 2.40966 4.2472 2.42983C4.1986 2.44999 4.15446 2.47955 4.11731 2.5168L0.117305 6.5168C0.0421959 6.59191 -2.50264e-09 6.69378 0 6.8C2.50264e-09 6.90622 0.0421959 7.00809 0.117305 7.0832C0.192414 7.15831 0.294285 7.20051 0.400505 7.20051C0.506726 7.20051 0.608596 7.15831 0.683705 7.0832L4.40051 3.3656L6.51731 5.4832C6.55446 5.52045 6.5986 5.55 6.6472 5.57017C6.69579 5.59034 6.74789 5.60071 6.80051 5.60071C6.85312 5.60071 6.90522 5.59034 6.95381 5.57017C7.00241 5.55 7.04655 5.52045 7.08371 5.4832L11.2005 1.3656V2.8C11.2005 2.90609 11.2426 3.00783 11.3177 3.08284C11.3927 3.15786 11.4944 3.2 11.6005 3.2C11.7066 3.2 11.8083 3.15786 11.8833 3.08284C11.9584 3.00783 12.0005 2.90609 12.0005 2.8V0.4C12.0005 0.293913 11.9584 0.192172 11.8833 0.117157C11.8083 0.0421428 11.7066 0 11.6005 0H9.20051ZM10.0005 5.6C9.89442 5.6 9.79268 5.64214 9.71766 5.71716C9.64265 5.79217 9.60051 5.89391 9.60051 6V12.4C9.60051 12.5061 9.64265 12.6078 9.71766 12.6828C9.79268 12.7579 9.89442 12.8 10.0005 12.8C10.1066 12.8 10.2083 12.7579 10.2833 12.6828C10.3584 12.6078 10.4005 12.5061 10.4005 12.4V6C10.4005 5.89391 10.3584 5.79217 10.2833 5.71716C10.2083 5.64214 10.1066 5.6 10.0005 5.6ZM3.60051 7.2C3.49442 7.2 3.39268 7.24214 3.31766 7.31716C3.24265 7.39217 3.20051 7.49391 3.20051 7.6V12.4C3.20051 12.5061 3.24265 12.6078 3.31766 12.6828C3.39268 12.7579 3.49442 12.8 3.60051 12.8C3.70659 12.8 3.80833 12.7579 3.88335 12.6828C3.95836 12.6078 4.00051 12.5061 4.00051 12.4V7.6C4.00051 7.49391 3.95836 7.39217 3.88335 7.31716C3.80833 7.24214 3.70659 7.2 3.60051 7.2ZM6.40051 9.2C6.40051 9.09391 6.44265 8.99217 6.51766 8.91716C6.59268 8.84214 6.69442 8.8 6.80051 8.8C6.90659 8.8 7.00833 8.84214 7.08335 8.91716C7.15836 8.99217 7.20051 9.09391 7.20051 9.2V12.4C7.20051 12.5061 7.15836 12.6078 7.08335 12.6828C7.00833 12.7579 6.90659 12.8 6.80051 12.8C6.69442 12.8 6.59268 12.7579 6.51766 12.6828C6.44265 12.6078 6.40051 12.5061 6.40051 12.4V9.2ZM0.000505257 10C0.000505257 9.89391 0.0426481 9.79217 0.117663 9.71716C0.192677 9.64214 0.294419 9.6 0.400505 9.6C0.506592 9.6 0.608333 9.64214 0.683348 9.71716C0.758362 9.79217 0.800505 9.89391 0.800505 10V12.4C0.800505 12.5061 0.758362 12.6078 0.683348 12.6828C0.608333 12.7579 0.506592 12.8 0.400505 12.8C0.294419 12.8 0.192677 12.7579 0.117663 12.6828C0.0426481 12.6078 0.000505257 12.5061 0.000505257 12.4V10Z"
      fill="#757575"
    />
  </Svg>
);

export default function InsightsCard() {
  return (
    <View>
      {/* Title */}
      <Text style={styles.title}>Insights</Text>

      {/* Description */}
      <Text style={styles.description}>
        You have entered a major life chapter of building.{"\n"}
        Saturn asks for patience and structure. It is not about speed, but about
        laying stones that will last a lifetime.{"\n"}
        This is your "Career Peak" era.
      </Text>

      {/* Primary Focus */}
      <InfoBlock
        icon={<PrimaryFocusIcon />}
        label="PRIMARY FOCUS"
        labelStyle={styles.primaryFocusLabel}
        text="Prioritize structure over speed."
        color="#00B894"
        lineColor="#00BA95"
        lineHeight={42}
      />

      {/* Growth Challenge */}
      <InfoBlock
        icon={<GrowthChallengeIcon />}
        label="GROWTH CHALLENGE"
        labelStyle={styles.growthChallengeLabel}
        textStyle={styles.growthChallengeText}
        text="Feeling the weight of responsibility and occasional isolation."
        color="#FF6A00"
        lineColor="#FA7D23"
        lineHeight={65}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "700",
    fontFamily: "Outfit",
    color: "#0F172A",

    lineHeight: 28,
    letterSpacing: 0,
    textAlignVertical: "center", // Android only
    includeFontPadding: false, // Android fix

    opacity: 1,
  },

  description: {
    width: 361,
    height: 88,

    fontSize: 15,
    fontWeight: "300",
    fontFamily: "Outfit",

    lineHeight: 22,
    letterSpacing: 0,

    color: "#334155",

    textAlignVertical: "center",
    includeFontPadding: false,

    opacity: 1,
    marginTop: 12,

    marginBottom: 30,
  },

  block: {
    marginTop: 14,
  },

  blockRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  lineWrap: {
    marginRight: 10,
    paddingTop: 2,
  },

  blockContent: {
    flex: 1,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconWrap: {
    marginRight: 6,
    alignItems: "center",
    justifyContent: "center",
  },

  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#64748B",
    letterSpacing: 0.5,
    fontFamily: "Outfit",
  },

  primaryFocusLabel: {
    width: 319,
    height: 14,
    fontFamily: "Outfit",
    fontWeight: "300",
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0,
    textAlignVertical: "center",
    opacity: 1,
  },

  growthChallengeLabel: {
    width: 319,
    height: 14,
    fontFamily: "Outfit",
    fontWeight: "300",
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0,
    textAlignVertical: "center",
    opacity: 1,
  },

  blockText: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: "500",
    fontFamily: "Outfit",
  },

  growthChallengeText: {
    width: 341,
    height: 40,
    fontFamily: "Outfit",
    fontWeight: "500",
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0,
    textAlignVertical: "center",
    opacity: 1,
    color: "#FA7D23",
  },
});
