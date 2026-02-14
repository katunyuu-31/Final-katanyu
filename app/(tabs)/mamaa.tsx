
import React, { useEffect, useState } from "react";
import {View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";


const STORAGE_KEY = "@mamaa_flavors";

const MamaaStorageScreen = () => {
  const router = useRouter();
  const [flavor, setFlavor] = useState("");
  const [flavors, setFlavors] = useState<string[]>([]);

  // โหลดข้อมูลตอนเปิดแอพ
  useEffect(() => {
    loadFlavors();
  }, []);

  // โหลดข้อมูลจาก AsyncStorage
  const loadFlavors = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data !== null) {
        setFlavors(JSON.parse(data));
      }
    } catch (error) {
      console.log("Error loading flavors:", error);
    }
  };

  // บันทึกข้อมูลลง AsyncStorage
  const saveFlavors = async (newFlavors: string[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newFlavors));
      setFlavors(newFlavors);
    } catch (error) {
      console.log("Error saving flavors:", error);
    }
  };

  // เพิ่มรสชาติ
  const addFlavor = () => {
    if (flavor.trim() === "") return;

    const newFlavors = [...flavors, flavor];
    saveFlavors(newFlavors);
    setFlavor("");
  };

  // ลบรสชาติ
  const removeFlavor = (index: number) => {
    const newFlavors = flavors.filter((_, i) => i !== index);
    saveFlavors(newFlavors);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍜  บันทึกรสชาติมาม่า</Text>

      <TextInput
        placeholder="ใส่รสชาติ"
        value={flavor}
        onChangeText={setFlavor}
        style={styles.input}
      />

      <Button title="เพิ่มรสชาติ" onPress={addFlavor} />

      <FlatList
        data={flavors}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => removeFlavor(index)}
            style={styles.item}
          >
            <Text style={styles.itemText}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      <Button
        title="ไปหน้าโปรไฟล์"
        onPress={() => router.push("/profile")}
      />

    </View>
  );
};

export default MamaaStorageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  item: {
    padding: 15,
    backgroundColor: "#f2f2f2",
    marginTop: 10,
    borderRadius: 8,
  },
  itemText: {
    fontSize: 16,
  },
});