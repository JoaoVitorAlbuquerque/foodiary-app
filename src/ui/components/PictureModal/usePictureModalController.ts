import { useCreateMeal } from "@app/hooks/mutations/useCreateMeal";
import { useMeal } from "@app/hooks/queries/useMeal";
import { MealStatus } from "@app/types/Meal";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useEffect, useRef, useState } from "react";
import { Alert } from "react-native";

interface IUsePictureModalControllerParams {
  onClose: () => void;
  onCreate?: () => void;
}

export function usePictureModalController({
  onClose,
  onCreate,
}: IUsePictureModalControllerParams) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [photoUri, setPhotoUri] = useState<null | string>(null);

  // const queryClient = useQueryClient();

  // const memoizedOnClose = useRef(onClose);
  // useLayoutEffect(() => {
  //   memoizedOnClose.current = onClose;
  // }, [onClose]);

  // const memoizedOnCreate = useRef(onCreate);
  // useLayoutEffect(() => {
  //   memoizedOnCreate.current = onCreate;
  // }, [onCreate]);

  const {
    createMeal,
    isLoading: isCreatingMeal,
    createdMealId,
  } = useCreateMeal();
  const {
    meal,
    isLoading: isLoadingMeal,
    isProcessing: isProcessingMeal,
  } = useMeal(createdMealId);

  useEffect(() => {
    if (meal?.status === MealStatus.FAILED) {
      Alert.alert(
        "Oops!",
        "Ocorreu um erro ao criar a sua refeição! Tente novamente!",
      );
    }

    if (meal?.status === MealStatus.SUCCESS) {
      Alert.alert("Deu Boaa!!");
      // memoizedOnClose.current();
      // memoizedOnCreate.current?.();
      // queryClient.invalidateQueries({ queryKey: ["meals"] });
      // navigate('MealDetails', { mealId: meal.id });
    }
  }, [meal?.status, meal?.id]);
  // }, [meal?.status, meal?.id, navigate, queryClient]);

  async function handleTakePicture() {
    if (!cameraRef.current) {
      return;
    }

    const picture = await cameraRef.current.takePictureAsync({
      imageType: "jpg",
    });

    setPhotoUri(picture.uri);
  }

  function handleTryAgain() {
    setPhotoUri(null);
  }

  async function handleConfirm() {
    if (!photoUri) {
      return;
    }

    try {
      await createMeal(photoUri);
    } catch (error) {
      console.error(error);

      Alert.alert(
        "Oops!",
        "Ocorreu um erro ao criar a sua refeição! Tente novamente.",
      );
    }
  }

  return {
    isLoading: isCreatingMeal || isLoadingMeal || isProcessingMeal,
    permission,
    cameraRef,
    photoUri,
    requestPermission,
    handleTryAgain,
    handleConfirm,
    handleTakePicture,
  };
}
