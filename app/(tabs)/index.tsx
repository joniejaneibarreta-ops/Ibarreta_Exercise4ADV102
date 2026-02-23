import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

interface ImageItem {
  id: string;
  source: any;
}

const SLIDES: ImageItem[] = [
  { id: "1", source: require("../../assets/images/img1.jpg") },
  { id: "2", source: require("../../assets/images/img2.jpg") },
  { id: "3", source: require("../../assets/images/img3.jpg") },
];

export default function HomeScreen() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollOffset / width);
    setActiveIndex(currentIndex);
  };

  const renderItem = ({ item }: { item: ImageItem }) => (
    <View style={styles.imageWrapper}>
      <Image source={item.source} style={styles.image} resizeMode="cover" />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainCard}>
        <View style={styles.header}>
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person-outline" size={40} color="black" />
          </View>
          <Text style={styles.username}>sunset_xd</Text>
        </View>

        <View style={styles.flatListContainer}>
          <FlatList
            data={SLIDES}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            bounces={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          />
        </View>

        <View style={styles.paginationRow}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                activeIndex === index ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>

        <View style={styles.footer}>
          <TouchableOpacity>
            <Ionicons name="thumbs-up" size={32} color="black" />
          </TouchableOpacity>

          <TouchableOpacity>
            <Ionicons name="chatbubble" size={30} color="black" />
          </TouchableOpacity>

          <TouchableOpacity>
            <Ionicons name="bookmark" size={32} color="black" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
  mainCard: {
    backgroundColor: "#fff",
    alignSelf: "center",
    width: width,
    height: "90%",
  },
  header: {
    alignItems: "center",
    paddingVertical: 20,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "black",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5,
  },
  username: {
    fontSize: 18,
    fontWeight: "500",
  },
  flatListContainer: {
    height: 400,
  },
  imageWrapper: {
    width: width,
    height: 400,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  paginationRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#0095f6",
    width: 10,
    height: 10,
  },
  inactiveDot: {
    backgroundColor: "#dbdbdb",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 30,
  },
});
