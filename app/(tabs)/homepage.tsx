import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";
import { Text, Searchbar, Card, Avatar, Badge, BottomNavigation } from "react-native-paper";
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [index, setIndex] = useState(0);

  // Dummy data buku
  const buku = [
    {
      id: 1,
      judul: "Laskar Pelangi",
      kategori: "Novel",
      gambar: "https://cdn.gramedia.com/uploads/items/9789793062792_New-Edition-Laskar-Pelangi.jpg",
    },
    {
      id: 2,
      judul: "Bumi Manusia",
      kategori: "Sejarah",
      gambar: "https://down-id.img.susercontent.com/file/2a9c1484553a21ac8e1ef8cb27ed0085_tn.webp",
    },
    {
      id: 3,
      judul: "Harry Potter",
      kategori: "Fantasi",
      gambar: "https://img1.od-cdn.com/ImageType-400/3450-1/%7B61D4E042-B1A6-40CC-8B9A-36933D6B4E75%7DIMG400.JPG",
    },
    {
      id: 4,
      judul: "Pemrograman Web",
      kategori: "Teknologi",
      gambar: "https://elexmedia.s3.amazonaws.com/product/9786020264691.jpg",
    },
  ];

  // Routes untuk bottom navigation
  const [routes] = useState([
    { key: 'beranda', title: 'Beranda', focusedIcon: 'home', unfocusedIcon: 'home-outline' },
    { key: 'kategori', title: 'Kategori', focusedIcon: 'view-grid', unfocusedIcon: 'view-grid-outline' },
    { key: 'wishlist', title: 'Wishlist', focusedIcon: 'heart', unfocusedIcon: 'heart-outline' },
    { key: 'peminjaman', title: 'Peminjaman', focusedIcon: 'book-clock', unfocusedIcon: 'book-clock-outline' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    beranda: BerandaRoute,
    kategori: KategoriRoute,
    wishlist: WishlistRoute,
    peminjaman: PeminjamanRoute,
  });

  // Route Components
  function BerandaRoute() {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header Profile */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <Avatar.Image 
              size={50} 
              source={{ uri: 'https://via.placeholder.com/100/083A6F/FFFFFF?text=User' }} 
            />
            <View style={styles.profileText}>
              <Text style={styles.greeting}>Halo, Selamat Datang!</Text>
              <Text style={styles.userName}>Nur Fatihah Damayanti</Text>
            </View>
          </View>
          <TouchableOpacity>
            <MaterialCommunityIcons name="bell-outline" size={24} color="#083A6F" />
            <Badge style={styles.badge}>3</Badge>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <Searchbar
          placeholder="Cari judul buku..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          iconColor="#083A6F"
        />

        {/* Banner */}
        <Card style={styles.banner}>
          <Card.Content>
            <View style={styles.bannerContent}>
              <View>
                <Text style={styles.bannerTitle}>Selamat Membaca!</Text>
                <Text style={styles.bannerSubtitle}>
                  Temukan buku favoritmu di Starbhak Library
                </Text>
              </View>
              <MaterialCommunityIcons name="book-open-variant" size={60} color="#FFFFFF" />
            </View>
          </Card.Content>
        </Card>

        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Daftar Buku</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        {/* Grid Buku */}
        <View style={styles.bookGrid}>
          {buku.map((item) => (
            <Card key={item.id} style={styles.bookCard}>
              <Card.Cover 
                source={{ uri: item.gambar }} 
                style={styles.bookCover}
              />
              <Card.Content style={styles.bookContent}>
                <Text style={styles.bookTitle} numberOfLines={2}>
                  {item.judul}
                </Text>
                <Text style={styles.bookCategory}>{item.kategori}</Text>
                
                <View style={styles.bookActions}>
                  <TouchableOpacity style={styles.detailButton}>
                    <Text style={styles.detailButtonText}>Detail</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.wishlistButton}>
                    <MaterialCommunityIcons name="heart-outline" size={20} color="#E63946" />
                  </TouchableOpacity>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>
      </ScrollView>
    );
  }

  function KategoriRoute() {
    const categories = [
      { name: "Novel", icon: "book-open-page-variant", color: "#FF6B6B", count: 45 },
      { name: "Sejarah", icon: "castle", color: "#4ECDC4", count: 32 },
      { name: "Fantasi", icon: "wizard-hat", color: "#95E1D3", count: 28 },
      { name: "Teknologi", icon: "laptop", color: "#FFE66D", count: 56 },
      { name: "Sains", icon: "flask", color: "#A8DADC", count: 41 },
      { name: "Biografi", icon: "account-star", color: "#F4A261", count: 23 },
    ];

    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Kategori Buku</Text>
          <Text style={styles.pageSubtitle}>Jelajahi koleksi berdasarkan kategori</Text>
        </View>

        <View style={styles.categoryGrid}>
        {categories.map((cat, idx) => (
          <TouchableOpacity key={idx} style={styles.categoryCard}>
            <View style={[styles.categoryIcon, { backgroundColor: cat.color }]}>
              <MaterialCommunityIcons name={cat.icon as any} size={32} color="#FFFFFF" />
            </View>
            <Text style={styles.categoryName}>{cat.name}</Text>
            <Text style={styles.categoryCount}>{cat.count} Buku</Text>
          </TouchableOpacity>
        ))}
</View>

      </ScrollView>
    );
  }

  function WishlistRoute() {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Wishlist Saya</Text>
          <Text style={styles.pageSubtitle}>Buku yang ingin kamu baca</Text>
        </View>

        <View style={styles.bookGrid}>
          {buku.slice(0, 2).map((item) => (
            <Card key={item.id} style={styles.bookCard}>
              <Card.Cover 
                source={{ uri: item.gambar }} 
                style={styles.bookCover}
              />
              <Card.Content style={styles.bookContent}>
                <Text style={styles.bookTitle} numberOfLines={2}>
                  {item.judul}
                </Text>
                <Text style={styles.bookCategory}>{item.kategori}</Text>
                
                <View style={styles.bookActions}>
                  <TouchableOpacity style={styles.detailButton}>
                    <Text style={styles.detailButtonText}>Detail</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.removeButton}>
                    <MaterialCommunityIcons name="close" size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>
      </ScrollView>
    );
  }

  function PeminjamanRoute() {
    const pinjaman = [
      { id: 1, judul: "Laskar Pelangi", tanggalPinjam: "20 Nov 2024", tanggalKembali: "27 Nov 2024", status: "Dipinjam" },
      { id: 2, judul: "Bumi Manusia", tanggalPinjam: "15 Nov 2024", tanggalKembali: "22 Nov 2024", status: "Terlambat" },
    ];

    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Peminjaman Saya</Text>
          <Text style={styles.pageSubtitle}>Riwayat dan status peminjaman</Text>
        </View>

        {pinjaman.map((item) => (
          <Card key={item.id} style={styles.peminjamanCard}>
            <Card.Content>
              <View style={styles.peminjamanHeader}>
                <Text style={styles.peminjamanJudul}>{item.judul}</Text>
                <Badge 
                  style={[
                    styles.statusBadge,
                    item.status === "Terlambat" ? styles.statusTerlambat : styles.statusDipinjam
                  ]}
                >
                  {item.status}
                </Badge>
              </View>
              
              <View style={styles.peminjamanInfo}>
                <View style={styles.infoRow}>
                  <MaterialCommunityIcons name="calendar-check" size={16} color="#5A7A9B" />
                  <Text style={styles.infoText}>Pinjam: {item.tanggalPinjam}</Text>
                </View>
                <View style={styles.infoRow}>
                  <MaterialCommunityIcons name="calendar-clock" size={16} color="#5A7A9B" />
                  <Text style={styles.infoText}>Kembali: {item.tanggalKembali}</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.perpanjangButton}>
                <Text style={styles.perpanjangText}>Perpanjang Peminjaman</Text>
              </TouchableOpacity>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    );
  }

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
      barStyle={styles.bottomBar}
      activeColor="#083A6F"
      inactiveColor="#9E9E9E"
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FD",
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 20,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  profileText: {
    gap: 2,
  },
  greeting: {
    fontSize: 14,
    color: "#5A7A9B",
  },
  userName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#083A6F",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#E63946",
  },
  searchBar: {
    marginBottom: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    elevation: 2,
  },
  banner: {
    marginBottom: 24,
    backgroundColor: "#083A6F",
    borderRadius: 16,
    elevation: 4,
  },
  bannerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: "#E8F1F8",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#083A6F",
  },
  seeAll: {
    fontSize: 14,
    color: "#083A6F",
    fontWeight: "500",
  },
  bookGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  bookCard: {
    width: "48%",
    marginBottom: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    elevation: 3,
  },
  bookCover: {
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  bookContent: {
    paddingTop: 8,
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#083A6F",
    marginBottom: 4,
  },
  bookCategory: {
    fontSize: 12,
    color: "#5A7A9B",
    marginBottom: 12,
  },
  bookActions: {
    flexDirection: "row",
    gap: 8,
  },
  detailButton: {
    flex: 1,
    backgroundColor: "#083A6F",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  detailButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  wishlistButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#E63946",
    justifyContent: "center",
    alignItems: "center",
  },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#E63946",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomBar: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  pageHeader: {
    paddingTop: 50,
    paddingBottom: 24,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#083A6F",
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: "#5A7A9B",
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  categoryCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: "center",
    elevation: 3,
  },
  categoryIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#083A6F",
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
    color: "#5A7A9B",
  },
  peminjamanCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3,
  },
  peminjamanHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  peminjamanJudul: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#083A6F",
    flex: 1,
  },
  statusBadge: {
    fontSize: 10,
  },
  statusDipinjam: {
    backgroundColor: "#4CAF50",
  },
  statusTerlambat: {
    backgroundColor: "#E63946",
  },
  peminjamanInfo: {
    gap: 8,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoText: {
    fontSize: 13,
    color: "#5A7A9B",
  },
  perpanjangButton: {
    backgroundColor: "#E8F1F8",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  perpanjangText: {
    color: "#083A6F",
    fontSize: 14,
    fontWeight: "600",
  },
});