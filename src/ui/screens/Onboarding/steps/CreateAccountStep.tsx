import { Alert, View } from "react-native";

import { Button } from "@ui/components/Button";
import { FormGroup } from "@ui/components/FormGroup";
import { Input } from "@ui/components/Input";
import {
  Step,
  StepContent,
  StepFooter,
  StepHeader,
  StepSubtitle,
  StepTitle,
} from "../components/Step";
import { useOnboarding } from "../context/useOnboarding";

export function CreateAccountStep() {
  const { currentStepIndex, nextStep, previousStep } = useOnboarding();

  function handleSubmit() {
    return Alert.alert("Conta criada...");
  }

  return (
    <Step>
      <StepHeader>
        <StepTitle>Crie sua conta</StepTitle>
        <StepSubtitle>Para poder visualizar seu progresso</StepSubtitle>
      </StepHeader>

      <StepContent>
        <View style={{ gap: 24 }}>
          <FormGroup label="Nome">
            <Input
              autoFocus
              placeholder="João Silva"
              autoCapitalize="words"
              autoCorrect={false}
              autoComplete="name"
              returnKeyType="next"
              // onSubmitEditing={() => emailInputRef.current?.focus()}
              // value={field.value}
              // onChangeText={field.onChange}
              // disabled={form.formState.isSubmitting}
            />
          </FormGroup>

          <FormGroup label="E-mail">
            <Input
              // ref={emailInputRef}
              placeholder="joaosilva@gmail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              returnKeyType="next"
              // onSubmitEditing={() => passwordInputRef.current?.focus()}
              // value={field.value}
              // onChangeText={field.onChange}
              // disabled={form.formState.isSubmitting}
            />
          </FormGroup>

          <FormGroup label="Senha">
            <Input
              // ref={passwordInputRef}
              placeholder="Mínimo 8 caracteres"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
              returnKeyType="next"
              // onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
              // value={field.value}
              // onChangeText={field.onChange}
              // disabled={form.formState.isSubmitting}
            />
          </FormGroup>

          <FormGroup label="Confirmar Senha">
            <Input
              // ref={confirmPasswordInputRef}
              placeholder="Mínimo 8 caracteres"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
              // value={field.value}
              // onChangeText={field.onChange}
              // disabled={form.formState.isSubmitting}
            />
          </FormGroup>
        </View>
      </StepContent>

      <StepFooter align="start">
        <Button
          onPress={handleSubmit}
          style={{ width: "100%" }}
          // isLoading={form.formState.isSubmitting}
        >
          Criar conta
        </Button>
      </StepFooter>
    </Step>
  );
}
