import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Svg, { Path } from "react-native-svg";

type FooterTab = "home" | "phases" | "connections" | "chat";

type FooterProps = {
  activeTab?: FooterTab;
  onTabPress?: (tab: FooterTab) => void;
};

const tabs: Array<{
  key: FooterTab;
  label: string;
  icon: keyof typeof Feather.glyphMap;
}> = [
  { key: "home", label: "Home", icon: "home" },
  { key: "phases", label: "My Phases", icon: "repeat" },
  { key: "connections", label: "Connections", icon: "users" },
  { key: "chat", label: "AI Chat", icon: "message-circle" },
];

export default function Footer({
  activeTab = "home",
  onTabPress,
}: FooterProps) {
  const router = useRouter();

  const handlePress = (tab: FooterTab) => {
    if (tab === "home") {
      router.push("/home");
    } else if (tab === "phases") {
      router.push("/phase");
    }
  };

  return (
    <View
      className="w-full items-center"
      style={{
        paddingBottom: 0,
        paddingHorizontal: 8,
      }}
    >
      <View
        className="w-full bg-white shadow-sm"
        style={{
          height: 111,
          width: 393,
          justifyContent: "space-between",
          paddingTop: 12,
          paddingRight: 32,
          paddingBottom: 20,
          paddingLeft: 32,
          borderTopLeftRadius: 50,
          borderTopRightRadius: 50,
          opacity: 1,
        }}
      >
        <View className="flex-row items-center justify-between">
          {tabs.map((tab) => {
            const isActive = tab.key === activeTab;
            const isHomeTab = tab.key === "home";
            const isPhasesTab = tab.key === "phases";
            const isConnectionsTab = tab.key === "connections";
            const isChatTab = tab.key === "chat";
            const activeColor =
              tab.key === "phases"
                ? "#FA7D23"
                : tab.key === "home"
                  ? "#00BA95"
                  : "#00b59b";
            const iconColor = isActive ? activeColor : "#7b7b7b";
            const labelColor = isActive ? activeColor : "#7b7b7b";
            const iconSize = isHomeTab
              ? 17.78
              : isConnectionsTab
                ? 24
                : isChatTab
                  ? 22
                  : 23;
            const iconStyle = isHomeTab
              ? {
                  width: 17.77777862548828,
                  height: 17.77842140197754,
                  top: 1.11,
                  left: 1.11,
                  opacity: 1,
                  position: "relative" as const,
                }
              : { opacity: 1 };

            return (
              <Pressable
                key={tab.key}
                onPress={() => {
                  onTabPress?.(tab.key);
                  handlePress(tab.key);
                }}
                className="items-center"
                style={
                  isHomeTab
                    ? {
                        width: 62,
                        height: 67,
                        paddingTop: 10,
                        paddingRight: 24,
                        paddingBottom: 10,
                        paddingLeft: 24,
                        gap: 8,
                        opacity: 1,
                      }
                    : isPhasesTab
                      ? {
                          width: 76,
                          height: 67,
                          paddingTop: 10,
                          paddingRight: 24,
                          paddingBottom: 10,
                          paddingLeft: 24,
                          gap: 8,
                          opacity: 1,
                        }
                      : isConnectionsTab || isChatTab
                        ? {
                            width: 76,
                            height: 67,
                            paddingTop: 10,
                            paddingRight: 24,
                            paddingBottom: 10,
                            paddingLeft: 24,
                            gap: 8,
                            opacity: 1,
                          }
                        : { minWidth: 70 }
                }
              >
                {isPhasesTab ? (
                  <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
                    <Path
                      d="M16.5 3.6665H5.95833C4.58333 3.6665 1.83333 4.58317 1.83333 7.33317C1.83333 10.0832 4.58333 10.9998 5.95833 10.9998H16.0417C17.4167 10.9998 20.1667 11.9165 20.1667 14.6665C20.1667 17.4165 17.4167 18.3332 16.0417 18.3332H5.49999"
                      stroke={iconColor}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <Path
                      d="M18.3333 5.49992C18.8196 5.49992 19.2859 5.30676 19.6297 4.96295C19.9735 4.61913 20.1667 4.15282 20.1667 3.66659C20.1667 3.18036 19.9735 2.71404 19.6297 2.37022C19.2859 2.02641 18.8196 1.83325 18.3333 1.83325C17.8471 1.83325 17.3808 2.02641 17.037 2.37022C16.6931 2.71404 16.5 3.18036 16.5 3.66659C16.5 4.15282 16.6931 4.61913 17.037 4.96295C17.3808 5.30676 17.8471 5.49992 18.3333 5.49992ZM3.66666 20.1666C4.15289 20.1666 4.61921 19.9734 4.96302 19.6296C5.30684 19.2858 5.49999 18.8195 5.49999 18.3333C5.49999 17.847 5.30684 17.3807 4.96302 17.0369C4.61921 16.6931 4.15289 16.4999 3.66666 16.4999C3.18043 16.4999 2.71412 16.6931 2.3703 17.0369C2.02648 17.3807 1.83333 17.847 1.83333 18.3333C1.83333 18.8195 2.02648 19.2858 2.3703 19.6296C2.71412 19.9734 3.18043 20.1666 3.66666 20.1666Z"
                      stroke={iconColor}
                      strokeLinejoin="round"
                    />
                  </Svg>
                ) : isConnectionsTab ? (
                  <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
                    <Path
                      d="M10.5 4L14 7.5M4 10.5L7.5 14M7.5 4L4 7.5M14 10.5L10.5 14"
                      stroke={iconColor}
                      strokeLinecap="round"
                    />
                    <Path
                      d="M9 4.5C10.1046 4.5 11 3.60457 11 2.5C11 1.39543 10.1046 0.5 9 0.5C7.89543 0.5 7 1.39543 7 2.5C7 3.60457 7.89543 4.5 9 4.5Z"
                      stroke={iconColor}
                    />
                    <Path
                      d="M9 17.5C10.1046 17.5 11 16.6046 11 15.5C11 14.3954 10.1046 13.5 9 13.5C7.89543 13.5 7 14.3954 7 15.5C7 16.6046 7.89543 17.5 9 17.5Z"
                      stroke={iconColor}
                    />
                    <Path
                      d="M2.5 11C3.60457 11 4.5 10.1046 4.5 9C4.5 7.89543 3.60457 7 2.5 7C1.39543 7 0.5 7.89543 0.5 9C0.5 10.1046 1.39543 11 2.5 11Z"
                      stroke={iconColor}
                    />
                    <Path
                      d="M15.5 11C16.6046 11 17.5 10.1046 17.5 9C17.5 7.89543 16.6046 7 15.5 7C14.3954 7 13.5 7.89543 13.5 9C13.5 10.1046 14.3954 11 15.5 11Z"
                      stroke={iconColor}
                    />
                    <Path
                      d="M2.5 9.5C2.77614 9.5 3 9.27614 3 9C3 8.72386 2.77614 8.5 2.5 8.5C2.22386 8.5 2 8.72386 2 9C2 9.27614 2.22386 9.5 2.5 9.5Z"
                      stroke={iconColor}
                    />
                  </Svg>
                ) : isChatTab ? (
                  <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
                    <Path d="M7 9.5H15" stroke={iconColor} strokeLinecap="round" />
                    <Path
                      d="M7 13H12.5"
                      stroke={iconColor}
                      strokeLinecap="round"
                    />
                    <Path
                      d="M16 2.33782C14.5291 1.48697 12.8214 1 11 1C5.47715 1 1 5.47715 1 11C1 12.5997 1.37562 14.1116 2.04346 15.4525C2.22094 15.8088 2.28001 16.2161 2.17712 16.6006L1.58151 18.8267C1.32295 19.793 2.20701 20.677 3.17335 20.4185L5.39939 19.8229C5.78393 19.72 6.19121 19.7791 6.54753 19.9565C7.88837 20.6244 9.4003 21 11 21C16.5228 21 21 16.5228 21 11C21 9.1786 20.513 7.47087 19.6622 6"
                      stroke={iconColor}
                      strokeLinecap="round"
                    />
                  </Svg>
                ) : (
                  <Feather
                    name={tab.icon}
                    size={iconSize}
                    color={iconColor}
                    strokeWidth={isHomeTab ? 1.15 : undefined}
                    style={iconStyle}
                  />
                )}
                <Text
                  className="mt-2"
                  style={{
                    fontFamily: "Outfit",
                    fontWeight: isHomeTab
                      ? "600"
                      : isPhasesTab
                        ? "300"
                        : isConnectionsTab
                          ? "300"
                          : isChatTab
                            ? "300"
                            : isActive
                              ? "700"
                              : "500",
                    fontSize: isHomeTab
                      ? 13
                      : isPhasesTab || isConnectionsTab || isChatTab
                        ? 11
                        : 11,
                    lineHeight: isHomeTab
                      ? 21
                      : isPhasesTab || isConnectionsTab || isChatTab
                        ? 19
                        : 16,
                    letterSpacing: 0,
                    textAlign: "center",
                    textAlignVertical: "center",
                    width: isHomeTab
                      ? 36
                      : isPhasesTab
                        ? 57
                        : isConnectionsTab
                          ? 66
                          : isChatTab
                            ? 40
                            : undefined,
                    height: isHomeTab
                      ? 21
                      : isPhasesTab
                        ? 19
                        : isConnectionsTab
                          ? 19
                          : isChatTab
                            ? 19
                            : undefined,
                    opacity:
                      isHomeTab || isPhasesTab || isConnectionsTab || isChatTab
                        ? 1
                        : undefined,
                    color: labelColor,
                  }}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}
