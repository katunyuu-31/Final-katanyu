import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>👤 หน้าโปรไฟล์</Text>

      <Button
        title="กลับหน้ามาม่า"
        onPress={() => router.push("/mamaa")}
      />
    </View>
  );
}
