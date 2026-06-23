import DateTimePicker from "@react-native-community/datetimepicker";
import { ArrowRightIcon } from "lucide-react-native";
import React, { useState } from "react";
import { Platform, TouchableOpacity } from "react-native";

import { AppText } from "@ui/components/AppText";
import { Button } from "@ui/components/Button";
import { theme } from "@ui/styles/theme";
import {
  Step,
  StepContent,
  StepFooter,
  StepHeader,
  StepSubtitle,
  StepTitle,
} from "../components/Step";
import { useOnboarding } from "../context/useOnboarding";

export function BirthDateStep() {
  const { currentStepIndex, nextStep, previousStep } = useOnboarding();

  const [isDatePickerVisible, setIsDatePickerVisible] = useState(true);

  return (
    <Step>
      <StepHeader>
        <StepTitle>Que dia você nasceu?</StepTitle>
        <StepSubtitle>Cada faixa etária responde de forma única</StepSubtitle>
      </StepHeader>

      <StepContent position="center">
        <>
          {isDatePickerVisible && (
            <DateTimePicker
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "calendar"}
              value={new Date()}
              onChange={() => {}}
            />
          )}

          {Platform.OS === "android" && (
            <TouchableOpacity onPress={() => setIsDatePickerVisible(true)}>
              <AppText
                weight="semiBold"
                size="3xl"
                color={theme.colors.gray[700]}
              >
                {formatDate(new Date())}
              </AppText>
            </TouchableOpacity>
          )}
        </>
      </StepContent>

      <StepFooter>
        <Button size="icon" onPress={nextStep}>
          <ArrowRightIcon size={20} color={theme.colors.black[700]} />
        </Button>
      </StepFooter>
    </Step>
  );
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}
