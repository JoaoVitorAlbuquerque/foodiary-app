import { useRoute } from "@react-navigation/native";
import { FlatList, View } from "react-native";

import { AppStackRouteProps } from "@app/navigation/AppStack";
import { AppText } from "@ui/components/AppText";

import { useMeal } from "@app/hooks/queries/useMeal";
// import { Skeleton } from "moti/skeleton";
import { Header } from "./components/Header";
import { styles } from "./styles";

export function MealDetails() {
  const { params } = useRoute<AppStackRouteProps<"MealDetails">>();
  const { meal, isLoading = true } = useMeal(params.mealId);

  return (
    <View style={styles.container}>
      <FlatList
        data={meal?.foods ?? []}
        ListHeaderComponent={<Header meal={meal} isLoading={isLoading} />}
        ListEmptyComponent={
          !isLoading ? null : (
            <>
              <View style={styles.food}>
                {/* <Skeleton width="100%" height={24} colorMode="light" /> */}
                <AppText>Carregando...</AppText>
              </View>
              <View style={styles.food}>
                {/* <Skeleton width="100%" height={24} colorMode="light" /> */}
                <AppText>Carregando...</AppText>
              </View>
              <View style={styles.food}>
                {/* <Skeleton width="100%" height={24} colorMode="light" /> */}
                <AppText>Carregando...</AppText>
              </View>
            </>
          )
        }
        renderItem={({ item: food }) => (
          <View style={styles.food}>
            <AppText>
              {food.quantity} {food.name}
            </AppText>
          </View>
        )}
      />
    </View>
  );
}
