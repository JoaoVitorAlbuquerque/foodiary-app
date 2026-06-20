import { View } from "react-native";

import { AuthStackScreenProps } from "@app/navigation/AuthStack";
import { AppText } from "@ui/components/AppText";

export function Onboarding(props: AuthStackScreenProps<"Onboarding">) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <AppText size="3xl" weight="semiBold">
        Onboarding
      </AppText>
    </View>
  );
}
