import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-gray-50 justify-center items-center px-6">
      <Text className="text-4xl font-extrabold mb-12 text-gray-800 text-center">
        Bienvenido a la Aplicación
      </Text>

      {/* Login */}
      <View className="w-full mb-6">
        <Text className="text-lg text-gray-700 mb-2 text-center">
          ¿Tienes una cuenta?
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/login")}
          className="bg-green-500 py-3 rounded-xl shadow-md"
        >
          <Text className="text-center text-white text-lg font-semibold">
            Iniciar sesión
          </Text>
        </TouchableOpacity>
      </View>

      {/* Registro */}
      <View className="w-full">
        <Text className="text-lg text-gray-700 mb-2 text-center">
          ¿Quieres registrarte?
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/register")}
          className="bg-blue-600 py-3 rounded-xl shadow-md"
        >
          <Text className="text-center text-white text-lg font-semibold">
            Registrarme
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
