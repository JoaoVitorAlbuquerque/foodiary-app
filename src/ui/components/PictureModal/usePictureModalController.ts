import { CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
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
      Alert.alert("Enviar para API!");
    } catch (error) {
      console.error(error);

      Alert.alert(
        "Oops!",
        "Ocorreu um erro ao criar a sua refeição! Tente novamente.",
      );
    }
  }

  return {
    isLoading: false,
    permission,
    cameraRef,
    photoUri,
    requestPermission,
    handleTryAgain,
    handleConfirm,
    handleTakePicture,
  };
}
