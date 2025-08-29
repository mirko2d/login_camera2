import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Inicio() {
  const router = useRouter();
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-xl mb-4">Bienvenido al home</Text>
      
      <TouchableOpacity onPress={() => router.push("/")} className="mt-4 bg-white border-2 px-4 py-2 rounded">
        <Text className="font-bold">Cerrar sessión
        </Text>
      </TouchableOpacity>
    </View>
  );
}
