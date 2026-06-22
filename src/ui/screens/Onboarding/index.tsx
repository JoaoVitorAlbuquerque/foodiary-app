import { View } from "react-native";

import { AuthStackScreenProps } from "@app/navigation/AuthStack";
import { OnboardingStack } from "./OnboardingStack";
import { OnboardingHeader } from "./components/OnboardingHeader";
import { OnboardingProvider } from "./context/OnboardingProvider";

export function Onboarding(props: AuthStackScreenProps<"Onboarding">) {
  return (
    <OnboardingProvider>
      <View style={{ flex: 1 }}>
        <OnboardingHeader />

        <OnboardingStack />
      </View>
    </OnboardingProvider>
  );
}
