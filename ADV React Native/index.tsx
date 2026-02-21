import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Image, ScrollView, Text, View } from "react-native";
import HomeModal from "../components/HomeModal"; // <-- new path

const Home = () => {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={{ padding: 20, alignItems: "center" }}>
        {/* Title Text */}
        <Text style={{ fontSize: 24, fontWeight: "bold", marginVertical: 15 }}>
          Burger ka Sakin
        </Text>

        {/* Food App Logo */}
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png" }}
          style={{ width: 120, height: 120, marginBottom: 20 }}
        />

        {/* Navigation Button */}
        <Button
          title="Go to Orders"
          onPress={() => router.push("/orders")}
        />

        {/* Button to show Modal */}
        <View style={{ marginTop: 20 }}>
          <Button
            title="Show Modal"
            onPress={() => setModalVisible(true)}
          />
        </View>

        {/* Modal Component */}
        <HomeModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
        />
      </View>
    </ScrollView>
  );
};

export default Home;