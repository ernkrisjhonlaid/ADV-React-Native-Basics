import { useState } from "react";
import { Alert, FlatList, Image, Text, TextInput, TouchableOpacity, View } from "react-native";

const Orders = () => {
  const [searchText, setSearchText] = useState("");

  // Burger data
  const burgerData = [
    {
      id: "1",
      name: "Classic Burger",
      image: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
    },
    {
      id: "2",
      name: "Cheese Burger",
      image: "https://cdn-icons-png.flaticon.com/512/1046/1046790.png",
    },
    {
      id: "3",
      name: "Bacon Burger",
      image: "https://cdn-icons-png.flaticon.com/512/1046/1046792.png",
    },
  ];

  // Filter burgers based on search
  const filteredBurgers = burgerData.filter((burger) =>
    burger.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // Render each burger
  const renderItem = ({ item }: { item: typeof burgerData[0] }) => (
    <TouchableOpacity
      onPress={() => Alert.alert(`You selected: ${item.name}`)}
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
      }}
    >
      <Image
        source={{ uri: item.image }}
        style={{ width: 60, height: 60, marginRight: 15 }}
      />
      <Text style={{ fontSize: 16 }}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ padding: 15, flex: 1 }}>
      {/* SearchBar */}
      <TextInput
        placeholder="Search burger..."
        value={searchText}
        onChangeText={setSearchText}
        style={{
          borderWidth: 1,
          padding: 8,
          borderRadius: 5,
          marginBottom: 15,
        }}
      />

      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Orders Screen
      </Text>

      {/* Burger List */}
      <FlatList
        data={filteredBurgers}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default Orders;