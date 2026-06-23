import { AppText } from "@ui/components/AppText";
import { Button } from "@ui/components/Button";
import { theme } from "@ui/styles/theme";
import { ArrowRightIcon } from "lucide-react-native";
import {
  Step,
  StepContent,
  StepFooter,
  StepHeader,
  StepSubtitle,
  StepTitle,
} from "../components/Step";
import { useOnboarding } from "../context/useOnboarding";

export function GoalStep() {
  const { currentStepIndex, nextStep, previousStep } = useOnboarding();

  return (
    <Step>
      <StepHeader>
        <StepTitle>Qual é seu objetivo?</StepTitle>
        <StepSubtitle>Qual é seu objetivo?</StepSubtitle>
      </StepHeader>

      <StepContent>
        <AppText>Objetivo - content</AppText>
      </StepContent>

      <StepFooter>
        <Button size="icon" onPress={nextStep}>
          <ArrowRightIcon size={20} color={theme.colors.black[700]} />
        </Button>
      </StepFooter>
    </Step>
  );
}
