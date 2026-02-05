import React from 'react';
import { 
  ScrollView, 
  View, 
  Image, 
  StyleSheet, 
  Linking, 
  Dimensions,
  TouchableOpacity 
} from 'react-native';
import { 
  Appbar, 
  Button, 
  Card, 
  Text, 
  Divider, 
  IconButton, 
  Surface 
} from 'react-native-paper';

const { width } = Dimensions.get('window');

export default function Landing() {
  const openURL = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      }
    } catch (error) {
      console.error('Error opening URL:', error);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <Surface style={styles.header} elevation={0}>
        <View style={styles.headerContent}>
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📧</Text>
              <Text style={styles.headerText}>taruna@smktarunabhakti.net</Text>
            </View>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📞</Text>
              <Text style={styles.headerText}>(021) 8744810</Text>
            </View>
          </View>
        </View>
      </Surface>

      {/* Navbar */}
      <Appbar.Header style={styles.appbar} elevated>
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text variant="headlineMedium" style={styles.logoText}>
            LitSpace
          </Text>
        </View>
      </Appbar.Header>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Image
          source={require('../assets/images/logo TEBE.jpg')}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay}>
          <View style={styles.heroContent}>
            <Text variant="displaySmall" style={styles.heroTitle}>
              Selamat Datang di
            </Text>
            <Text variant="headlineMedium" style={styles.heroSubtitleMain}>
              Perpustakaan SMK Taruna Bhakti
            </Text>
            <Text variant="bodyLarge" style={styles.heroSubtitle}>
              Pusat literasi dan sumber belajar untuk masa depan yang lebih cerah
            </Text>
            <Button 
              mode="contained" 
              style={styles.heroButton}
              buttonColor="#0a4e75"
              contentStyle={styles.heroButtonContent}
              labelStyle={styles.heroButtonLabel}
              onPress={() => console.log('Navigate to register')}
            >
              Ayo Mulai Sekarang
            </Button>
          </View>
        </View>
      </View>

      {/* Tentang Kami */}
      <View style={styles.section}>
        <Text variant="headlineLarge" style={styles.sectionHeader}>
          Tentang Kami
        </Text>
        <Card style={styles.aboutCard} elevation={3}>
          <Card.Content style={styles.aboutContent}>
            <View style={styles.aboutIcon}>
              <Text style={styles.iconLarge}>📚</Text>
            </View>
            <Text variant="headlineSmall" style={styles.sectionTitle}>
              Perpustakaan SMK Taruna Bhakti Depok
            </Text>
            <Text variant="bodyLarge" style={styles.aboutText}>
              Kami adalah pusat sumber belajar yang mendukung kegiatan akademik dan 
              pengembangan literasi digital bagi seluruh warga sekolah dengan koleksi 
              lengkap dan fasilitas modern.
            </Text>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>1000+</Text>
                <Text style={styles.statLabel}>Koleksi Buku</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>500+</Text>
                <Text style={styles.statLabel}>Anggota Aktif</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>24/7</Text>
                <Text style={styles.statLabel}>E-Library</Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Visi Misi */}
      <View style={[styles.section, styles.grayBg]}>
        <Text variant="headlineLarge" style={styles.sectionHeader}>
          Visi dan Misi
        </Text>
        
        <Card style={styles.card} elevation={2}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>🎯</Text>
              <Text variant="headlineSmall" style={styles.cardTitle}>
                Visi Perpustakaan
              </Text>
            </View>
            <View style={styles.visionBox}>
              <Text variant="bodyLarge" style={styles.visionText}>
                "Menjadi pusat literasi digital yang inovatif, inspiratif, dan mendukung 
                terciptanya budaya membaca di lingkungan SMK Taruna Bhakti Depok."
              </Text>
            </View>
          </Card.Content>
        </Card>

        <Card style={[styles.card, styles.marginTop]} elevation={2}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>🚀</Text>
              <Text variant="headlineSmall" style={styles.cardTitle}>
                Misi Perpustakaan
              </Text>
            </View>
            <View style={styles.missionList}>
              {[
                'Menyediakan koleksi bahan pustaka yang relevan, mutakhir, dan berkualitas',
                'Mengembangkan layanan perpustakaan berbasis teknologi informasi',
                'Meningkatkan minat baca dan literasi digital siswa',
                'Menciptakan lingkungan perpustakaan yang nyaman dan modern',
                'Mendorong siswa aktif dalam pengelolaan perpustakaan'
              ].map((item, index) => (
                <View key={index} style={styles.missionItemContainer}>
                  <View style={styles.missionNumber}>
                    <Text style={styles.missionNumberText}>{index + 1}</Text>
                  </View>
                  <Text variant="bodyLarge" style={styles.missionItem}>
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Admin */}
      <View style={styles.section}>
        <Text variant="headlineLarge" style={styles.sectionHeader}>
          Tim Pustakawan
        </Text>
        
        <Card style={styles.adminCard} elevation={4}>
          <Card.Cover 
            source={require('../assets/images/admin.png')}
            style={styles.adminImage}
          />
          <Card.Content style={styles.adminContent}>
            <View style={styles.adminBadge}>
              <Text style={styles.badgeText}>Pustakawan</Text>
            </View>
            <Text variant="headlineSmall" style={styles.adminName}>
              Pustakawan SMK Taruna Bhakti
            </Text>
            <Text variant="bodyMedium" style={styles.adminDesc}>
              Siap melayani kebutuhan literasi Anda dengan sepenuh hati
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Kontak */}
      <View style={[styles.section, styles.contactBg]}>
        <Text variant="headlineLarge" style={styles.sectionHeader}>
          Hubungi Kami
        </Text>
        
        <View style={styles.contactGrid}>
          <Card style={styles.contactCard} elevation={2}>
            <Card.Content style={styles.contactContent}>
              <View style={styles.contactIconCircle}>
                <Text style={styles.contactIconLarge}>📞</Text>
              </View>
              <Text variant="titleMedium" style={styles.contactTitle}>
                Telepon
              </Text>
              <Text variant="bodyMedium" style={styles.contactText}>
                (021) 8744810
              </Text>
              <Button 
                mode="outlined" 
                compact 
                style={styles.contactButton}
                onPress={() => openURL('tel:+622187448210')}
              >
                Hubungi
              </Button>
            </Card.Content>
          </Card>

          <Card style={styles.contactCard} elevation={2}>
            <Card.Content style={styles.contactContent}>
              <View style={styles.contactIconCircle}>
                <Text style={styles.contactIconLarge}>🕒</Text>
              </View>
              <Text variant="titleMedium" style={styles.contactTitle}>
                Jam Operasional
              </Text>
              <Text variant="bodyMedium" style={styles.contactText}>
                Senin–Jumat: 07.30–16.00
              </Text>
              <Text variant="bodyMedium" style={styles.contactText}>
                Sabtu: 07.30–12.30
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.contactCard} elevation={2}>
            <Card.Content style={styles.contactContent}>
              <View style={styles.contactIconCircle}>
                <Text style={styles.contactIconLarge}>📍</Text>
              </View>
              <Text variant="titleMedium" style={styles.contactTitle}>
                Alamat
              </Text>
              <Text variant="bodyMedium" style={styles.contactText}>
                Jln. Pekapuran Kel. Curug,
              </Text>
              <Text variant="bodyMedium" style={styles.contactText}>
                Kec. Cimanggis Depok
              </Text>
            </Card.Content>
          </Card>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerTop}>
          <View style={styles.footerLogo}>
            <Image
              source={require('../assets/images/logo.png')}
              style={styles.footerLogoImage}
              resizeMode="contain"
            />
            <Text variant="headlineSmall" style={styles.footerLogoText}>
              LitSpace
            </Text>
          </View>

          <TouchableOpacity 
            style={styles.socialButton}
            onPress={() => openURL('https://www.instagram.com/starbhak.official/')}
          >
            <IconButton
              icon="instagram"
              iconColor="#fff"
              size={28}
            />
          </TouchableOpacity>
        </View>

        <Divider style={styles.footerDivider} />

        <View style={styles.footerLinks}>
          <View style={styles.footerColumn}>
            <Text variant="titleMedium" style={styles.footerHeading}>
              Tautan Cepat
            </Text>
            {['Beranda', 'Tentang Kami', 'Pustakawan', 'Kontak'].map((link, index) => (
              <TouchableOpacity key={index}>
                <Text style={styles.footerLink}>{link}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.footerColumn}>
            <Text variant="titleMedium" style={styles.footerHeading}>
              Informasi
            </Text>
            {['Tentang Kami', 'Syarat & Ketentuan', 'Kebijakan Privasi', 'Dokumentasi'].map((link, index) => (
              <TouchableOpacity key={index}>
                <Text style={styles.footerLink}>{link}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.footerAbout}>
          <Text variant="titleMedium" style={styles.footerHeading}>
            Tentang LitSpace
          </Text>
          <Text variant="bodyMedium" style={styles.footerAboutText}>
            Perpustakaan SMK Taruna Bhakti Depok - Pusat literasi digital yang mendukung 
            pengembangan akademik dan budaya membaca untuk masa depan yang lebih cerah.
          </Text>
        </View>

        <Divider style={styles.footerDivider} />

        <Text variant="bodySmall" style={styles.copyright}>
          © {new Date().getFullYear()} Perpustakaan LitSpace. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#0a4e75',
  },
  headerContent: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  contactInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  contactIcon: {
    fontSize: 16,
  },
  headerText: {
    color: '#fff',
    fontSize: 13,
  },
  appbar: {
    backgroundColor: '#fff',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 16,
  },
  logo: {
    width: 45,
    height: 45,
  },
  logoText: {
    fontWeight: '700',
    color: '#0a4e75',
    marginLeft: 12,
  },
  hero: {
    height: 500,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10, 78, 117, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroContent: {
    paddingHorizontal: 30,
    alignItems: 'center',
    maxWidth: 600,
  },
  heroTitle: {
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitleMain: {
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroSubtitle: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.95,
  },
  heroButton: {
    marginTop: 10,
    borderRadius: 25,
  },
  heroButtonContent: {
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  heroButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  grayBg: {
    backgroundColor: '#f8f9fa',
  },
  contactBg: {
    backgroundColor: '#f0f7ff',
  },
  sectionHeader: {
    fontWeight: 'bold',
    color: '#0a4e75',
    textAlign: 'center',
    marginBottom: 30,
  },
  aboutCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
  },
  aboutContent: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  aboutIcon: {
    marginBottom: 20,
  },
  iconLarge: {
    fontSize: 60,
  },
  sectionTitle: {
    fontWeight: '700',
    color: '#0a4e75',
    textAlign: 'center',
    marginBottom: 16,
  },
  aboutText: {
    color: '#555',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 30,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0a4e75',
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#ddd',
  },
  card: {
    marginBottom: 16,
    borderRadius: 12,
  },
  marginTop: {
    marginTop: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  cardTitle: {
    fontWeight: '700',
    color: '#0a4e75',
  },
  visionBox: {
    backgroundColor: '#f0f7ff',
    borderLeftWidth: 5,
    borderLeftColor: '#0a4e75',
    paddingLeft: 20,
    paddingRight: 16,
    paddingVertical: 16,
    borderRadius: 8,
  },
  visionText: {
    fontStyle: 'italic',
    color: '#444',
    lineHeight: 26,
  },
  missionList: {
    gap: 16,
  },
  missionItemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  missionNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0a4e75',
    justifyContent: 'center',
    alignItems: 'center',
  },
  missionNumberText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  missionItem: {
    flex: 1,
    color: '#555',
    lineHeight: 24,
  },
  adminCard: {
    maxWidth: 350,
    alignSelf: 'center',
    borderRadius: 16,
    overflow: 'hidden',
  },
  adminImage: {
    height: 350,
  },
  adminContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  adminBadge: {
    backgroundColor: '#0a4e75',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  adminName: {
    fontWeight: '700',
    color: '#0a4e75',
    marginBottom: 8,
    textAlign: 'center',
  },
  adminDesc: {
    color: '#666',
    textAlign: 'center',
  },
  contactGrid: {
    gap: 20,
  },
  contactCard: {
    borderRadius: 12,
  },
  contactContent: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  contactIconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#f0f7ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactIconLarge: {
    fontSize: 32,
  },
  contactTitle: {
    fontWeight: '700',
    color: '#0a4e75',
    marginBottom: 12,
  },
  contactText: {
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  contactButton: {
    marginTop: 12,
    borderColor: '#0a4e75',
  },
  footer: {
    backgroundColor: '#1e293b',
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  footerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  footerLogo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerLogoImage: {
    width: 45,
    height: 45,
  },
  footerLogoText: {
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 12,
  },
  socialButton: {
    backgroundColor: 'linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)',
    borderRadius: 50,
  },
  footerDivider: {
    backgroundColor: '#475569',
    height: 1,
    marginVertical: 20,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  footerColumn: {
    flex: 1,
  },
  footerHeading: {
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
  },
  footerLink: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 12,
  },
  footerAbout: {
    marginBottom: 24,
  },
  footerAboutText: {
    color: '#94a3b8',
    lineHeight: 22,
  },
  copyright: {
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 20,
  },
});