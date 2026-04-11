import { XStack, Text, Button, Input, YStack } from "@paya/ui";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Convert() {
  return (
    <SafeAreaView style={{ flex: 1, margin: "auto", position: "relative" }}>
      <YStack height="100%" justify="center" gap="$2">
        <XStack gap="$2" style={{ alignItems: "center" }}>
          <Input
            size="$4"
            placeholder="Enter Amount"
            inputMode="numeric"
            keyboardType="numeric"
          />

          <Text>=</Text>

          <Input
            size="$4"
            placeholder="Enter Amount"
            inputMode="numeric"
            keyboardType="numeric"
          />
        </XStack>
        <Button size="$4">Convert</Button>
      </YStack>
      <Button
        size="$6"
        circular={true}
        position="absolute"
        bottom={10}
        right={0}
      >
        +
      </Button>
    </SafeAreaView>
  );
}
