import { View } from "react-native";

import { AuthStackScreenProps } from "@app/navigation/AuthStack";
import { AppText } from "@ui/components/AppText";
import { OnboardingStack } from "./OnboardingStack";

export function Onboarding(props: AuthStackScreenProps<"Onboarding">) {
  return (
    <View style={{ flex: 1 }}>
      <AppText size="3xl" weight="semiBold" style={{ marginTop: 32 }}>
        Onboarding
      </AppText>
      <OnboardingStack />
    </View>
  );
}
