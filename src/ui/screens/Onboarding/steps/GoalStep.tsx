import { View } from "react-native";

import { AppText } from "@ui/components/AppText";

export function GoalStep() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <AppText size="3xl" weight="semiBold">
        GoalStep
      </AppText>
    </View>
  );
}
