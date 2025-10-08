
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";

import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faComment, faSearch, faXmark } from "@fortawesome/free-solid-svg-icons";




export default function App() {

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Home");


  const tabs = ["Home", "My Network", "Post", "Notifications", "Jobs"];



  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileContainer}>
            {/* 👤 Profile Image */}
            <Image
              source={{ uri: "https://randomuser.me/api/portraits/women/68.jpg" }}
              style={styles.profilePic}
            />


          </View>

          <View style={styles.searchContainer}>
            <FontAwesomeIcon icon={faSearch} color="#000" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#888"
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <FontAwesomeIcon icon={faComment} color="#000" size={20} />


        </View>

        <View style={styles.postHeader}>
          <View style={styles.profileSection}>
            <Image
              source={{ uri: "https://randomuser.me/api/portraits/men/45.jpg" }}
              style={styles.profilePic2}
            />
            <View>
              <Text style={styles.name}>Sumit solapurkar like this </Text>
            </View>
          </View>
          <TouchableOpacity>
            <FontAwesomeIcon icon={faXmark} color="#000" size={20} />
          </TouchableOpacity>
        </View>

        {/* Post Header */}
        <View style={styles.postHeader}>
          <View style={styles.profileSection}>
            <Image
              source={{ uri: "https://randomuser.me/api/portraits/men/45.jpg" }}
              style={styles.profilePic}
            />
            <View>
              <Text style={styles.name}>Vipul Raj 🔗</Text>
              <Text style={styles.designation}>VP - Growth (We’re Hiring), Insta...</Text>
              <Text style={styles.timeAgo}>3h · 🌐</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Text style={styles.followBtn}>+ Follow</Text>
          </TouchableOpacity>
        </View>

        {/* Post Text */}
        <Text style={styles.postText}>
          Cafeteria chalogi? Ek minute small talk karni hai...
        </Text>

        {/* Image Section */}
        <View style={styles.imageSection}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6" }}
            style={styles.postImage}
          />
          <View style={styles.overlayTextContainer}>
            <Text style={styles.overlayText}>CHIPAKNA{"\n"}BAND{"\n"}KAR !!!</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.navItem,
              activeTab === tab && styles.activeNavItem,
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.navLabel,
                activeTab === tab && styles.activeNavLabel,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const IMAGE_SIZE = 60;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    padding: 10,
    alignItems: "center",
    marginTop: 14,
    gap: 10,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f2f6",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 6,
    flex: 1,
  },
  searchIcon: { marginRight: 6 },
  searchInput: {
    // flex: 1,
    fontSize: 16,
    color: "#000",
    paddingVertical: 4,
  },



  // Post Header
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    alignItems: "center",
  },
  profileSection: { flexDirection: "row", alignItems: "center", gap: 12 },
  profilePic: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profilePic2: {
    width: 40,
    height: 40,
    borderRadius: 30,
  },
  badge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#6A0DAD",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#fff",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  name: { fontSize: 16, fontWeight: "bold" },
  designation: { fontSize: 13, color: "#555" },
  timeAgo: { fontSize: 12, color: "#777" },
  followBtn: { color: "#0077B5", fontWeight: "bold", fontSize: 14 },

  postText: { fontSize: 16, paddingHorizontal: 12, paddingBottom: 10 },

  imageSection: { position: "relative", marginHorizontal: 10, borderRadius: 8, overflow: "hidden" },
  postImage: { width: "100%", height: 400, borderRadius: 8 },
  overlayTextContainer: {
    position: "absolute",
    bottom: 20,
    left: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 20,
    borderRadius: 8,
  },
  overlayText: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 36,
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 0.5,
    borderTopColor: "#ccc",
    backgroundColor: "#fff",
  },

  navLabel: { fontSize: 14, marginTop: 2 },
  navItem: {
    alignItems: "center",
    paddingBottom: 40,
    borderTopWidth: 3,
    borderTopColor: "transparent",
  },
  activeNavItem: {
    borderTopColor: "#000",
  },
  activeNavLabel: {
    color: "#000",
    fontWeight: "500",
    fontSize: 15,
  },

  profileContainer: {
    position: "relative",
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  profileImage: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: IMAGE_SIZE / 2,
    borderWidth: 2,
    borderColor: "#fff",
  },
  hiringBadge: {
    position: "absolute",
    bottom: -6,
    alignSelf: "center",
    backgroundColor: "#7A1FA2",
    paddingHorizontal: 14,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#fff",
    transform: [{ rotate: "-5deg" }],
  },
  hiringText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});


