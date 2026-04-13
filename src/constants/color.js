export const COLORS = {
  // Base theme (matching the uploaded UI)
  background: "#FFFFFF",
  surface: "#FFE1B8",
  sunphase: "#FFBB57",
  Buttonsun: "#FFF6EA",
  surfaceSoft: "#FAEACC",
  Mooncolor: "#66EAE5",
  Marscolor: "#FF8049",
  Rahucolor: "#7B61FF",
  Jupitercolor: "#FFC107",

  // Typography
  textPrimary: "#053B3A",
  textSecondary: "#6E7B78",
  textLight: "#FFFFFF",

  // Accent / status
  warning: "#F27E1E",
  borderSoft: "#F6B079",
  lock: "#8A4B20",

  // Gradient stops
  sunGradientStart: "rgba(255, 255, 255, 0.5)",
  sunGradientMiddle: "rgba(255, 210, 150, 0.18)",
  sunGradientEnd: "rgba(255, 225, 255, 0.1)",
  mercuryGradientStart: "rgba(100, 199, 181, 0.92)",
  mercuryGradientEnd: "rgba(44, 158, 140, 0.78)",
  sunsetStart: "rgba(245, 157, 61, 0.92)",
  sunsetEnd: "rgba(235, 225, 255, 0.78)",
};

export const GRADIENTS = {
  sunMahadasha: {
    colors: [
      COLORS.sunGradientStart,
      COLORS.sunGradientMiddle,
      COLORS.sunGradientEnd,
    ],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
    locations: [0, 0.7, 1],
  },

  mercuryAntardasha: {
    colors: [COLORS.mercuryGradientStart, COLORS.mercuryGradientEnd],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
    locations: [0, 1],
  },

  sunset: {
    colors: [COLORS.sunsetStart, COLORS.sunsetEnd],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
    locations: [0, 1],
  },
};

export default COLORS;
