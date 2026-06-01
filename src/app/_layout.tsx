import { BlankStack } from "@/layouts/blank";

export default function RootLayout() {
  return (
    <BlankStack>
      <BlankStack.Screen name="index" />
      <BlankStack.Screen
        name="other"
        options={{
          navigationMaskEnabled: true,
          gestureEnabled: true,
          gestureDirection: ["vertical", "horizontal"],
          gestureProgressMode: "freeform",
          screenStyleInterpolator: ({ active, bounds }) => {
            "worklet";
            const id = "hero";
            return bounds({ id }).navigation.zoom({
              borderRadius: 58,
              maxSensitivity: 0.8,
              velocityDepth: 0.5,
            });
          },
        }}
      />
    </BlankStack>
  );
}
