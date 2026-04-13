import React from "react";
import { ScrollView } from "react-native";
import DayItem from "./DayItem";

export type DayData = {
  label?: string;
  title?: string;
  locked?: boolean;
};

type DaySelectorProps = {
  days: DayData[];
  selectedDayIndex: number;
  onSelectDay: (index: number) => void;
};

export default function DaySelector({
  days,
  selectedDayIndex,
  onSelectDay,
}: DaySelectorProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginTop: 22 }}
      contentContainerStyle={{
        alignItems: "center",
        gap: 4,
        paddingRight: 4,
      }}
    >
      {days.map((day, index) => {
        const locked = !!day.locked;
        const active = !locked && selectedDayIndex === index;

        return (
          <DayItem
            key={`${day.label ?? "locked"}-${index}`}
            label={day.label}
            locked={locked}
            active={active}
            onPress={() => onSelectDay(index)}
          />
        );
      })}
    </ScrollView>
  );
}
