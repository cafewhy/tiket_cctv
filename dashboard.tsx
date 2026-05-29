import { FlatList, Text, TouchableOpacity, View } from "react-native";

import { useEffect, useState } from "react";

import { router } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Dashboard() {
  const [username, setUsername] = useState("");

  const tickets = [
    { id: "1", lokasi: "Lobby", status: "Pending" },
    { id: "2", lokasi: "Parkiran", status: "Selesai" },
    { id: "3", lokasi: "Gudang", status: "Perbaikan" },
    { id: "4", lokasi: "Ruang Server", status: "Rusak" },
  ];

  const getData = async () => {
    try {
      const savedUsername = await AsyncStorage.getItem("username");

      if (savedUsername) {
        setUsername(savedUsername);
      }
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* TITLE */}
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Dashboard Tiketing CCTV
      </Text>

      {/* USERNAME */}
      <Text
        style={{
          fontSize: 16,
          marginBottom: 20,
        }}
      >
        Welcome, {username}
      </Text>

      {/* BUTTON TAMBAH TICKET */}
      <TouchableOpacity
        onPress={() => router.push("/tambah-ticket")}
        style={{
          backgroundColor: "orange",
          padding: 15,
          borderRadius: 10,
          marginBottom: 10,
        }}
      >
        <Text
          style={{
            color: "#fff",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          + Tambah Ticket
        </Text>
      </TouchableOpacity>

      {/* BUTTON API */}
      <TouchableOpacity
        onPress={() => router.push("/api-cctv")}
        style={{
          backgroundColor: "blue",
          padding: 15,
          borderRadius: 10,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            color: "#fff",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          📡 Lihat Data API CCTV
        </Text>
      </TouchableOpacity>

      {/* LIST TICKET */}
      <FlatList
        data={tickets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "#fff",
              padding: 15,
              borderRadius: 10,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: "#ddd",
            }}
          >
            <Text style={{ fontWeight: "bold" }}>📍 Lokasi: {item.lokasi}</Text>

            <Text>📌 Status: {item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}
