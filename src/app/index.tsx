import { Image } from "expo-image";
import { useRouter } from "expo-router";
import Transition from "react-native-screen-transitions";

export default function Index() {
  const router = useRouter();
  return (
    <Transition.Boundary.Trigger
      id="hero"
      onPress={() => {
        router.push("/other");
      }}
      style={{ height: 200, width: 200 }}
    >
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1775309679005-1854413248b2?q=80&w=748&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        }}
        style={{ height: "100%", width: "100%" }}
      />
    </Transition.Boundary.Trigger>
  );
}
