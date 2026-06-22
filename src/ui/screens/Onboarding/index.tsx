import { View } from "react-native";

import { AuthStackScreenProps } from "@app/navigation/AuthStack";
import { AppText } from "@ui/components/AppText";
import { OnboardingStack } from "./OnboardingStack";
import { OnboardingProvider } from "./context/OnboardingProvider";

export function Onboarding(props: AuthStackScreenProps<"Onboarding">) {
  return (
    <OnboardingProvider>
      <View style={{ flex: 1 }}>
        <AppText size="3xl" weight="semiBold" style={{ marginTop: 32 }}>
          Onboarding
        </AppText>
        <OnboardingStack />
      </View>
    </OnboardingProvider>
  );
}
