import { AuthService } from "@app/services/AuthService";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import React, { useImperativeHandle, useRef } from "react";
import { useForm } from "react-hook-form";
import { Alert } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ISignInBottomSheet } from "./ISignInBottomSheet";
import { signInSchema } from "./schema";

export function useSignInBottomSheetController(
  ref: React.Ref<ISignInBottomSheet>,
) {
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const { bottom } = useSafeAreaInsets();
  const passwordInputRef = useRef<TextInput>(null);

  const form = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useImperativeHandle(
    ref,
    () => ({
      open: () => bottomSheetModalRef.current?.present(),
    }),
    [],
  );

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      const response = await AuthService.signIn(data);
      Alert.alert(`${JSON.stringify(response, null, 2)}`);
    } catch (error) {
      if (isAxiosError(error)) {
        Alert.alert("Oops!", "As credenciais informadas são inválidas");
      }
    }
  });

  return {
    bottomSheetModalRef,
    bottom,
    passwordInputRef,
    form,
    handleSubmit,
  };
}
