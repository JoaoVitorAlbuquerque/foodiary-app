import { View } from "react-native";

import { AppText } from "@ui/components/AppText";
import { Button } from "@ui/components/Button";
import { OnboardingStackScreenProps } from "../OnboardingStack";

export function ActivityLevelStep({
  navigation,
}: OnboardingStackScreenProps<"ActivityLevel">) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <AppText size="3xl" weight="semiBold">
        ActivityLevelStep
      </AppText>
      <Button onPress={() => navigation.navigate("Goal")}>Próximo</Button>
    </View>
  );
}
