import React from 'react';
import { ScrollView, View, Image, StyleSheet, Linking,Dimensions } from 'react-native';
import { Appbar, Button, Card, Text, Divider, IconButton, Surface} from 'react-native-paper';

const { width } = Dimensions.get('window');

export default function Landing() {
const openURL = (url: string) => {
  Linking.openURL(url);
};

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <Surface style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.contactInfo}>
            <Text style={styles.headerText}>📧 taruna@smktarunabhakti.net</Text>
            <Text style={styles.headerText}>📞 (021) 8744810</Text>
          </View>
        </View>
      </Surface>

      {/* Navbar */}
      <Appbar.Header style={styles.appbar}>
        <View style={styles.logoContainer}>
          <Image
            source={{ uri: '/logo.png' }}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.logoText}>LitSpace</Text>
        </View>
      </Appbar.Header>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Image
          source={{ uri: '/logo TEBE.jpg' }}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>
            Selamat Datang di{'\n'}Perpustakaan SMK Taruna Bhakti
          </Text>
          <Text style={styles.heroSubtitle}>
            Pusat literasi dan sumber belajar untuk masa depan yang lebih cerah
          </Text>
          <Button 
            mode="contained" 
            style={styles.heroButton}
            buttonColor="#0a4e75"
            onPress={() => console.log('Navigate to register')}
          >
            Ayo Mulai
          </Button>
        </View>
      </View>

      {/* Tentang Kami */}
      <View style={styles.section}>
        <Card style={styles.aboutCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>
              Kami Adalah{'\n'}Perpustakaan SMK Taruna Bhakti Depok
            </Text>
            <Text style={styles.aboutText}>
              Kami adalah Perpustakaan SMK Taruna Bhakti Depok, pusat sumber belajar
              yang mendukung kegiatan akademik dan pengembangan literasi digital bagi
              seluruh warga sekolah.
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Visi Misi */}
      <View style={[styles.section, styles.grayBg]}>
        <Text style={styles.sectionHeader}>Visi dan Misi</Text>
        
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>
              Visi Perpustakaan SMK Taruna Bhakti Depok
            </Text>
            <View style={styles.visionBox}>
              <Text style={styles.visionText}>
                "Menjadi pusat literasi digital yang inovatif, inspiratif, dan mendukung terciptanya 
                budaya membaca di lingkungan SMK Taruna Bhakti Depok."
              </Text>
            </View>
          </Card.Content>
        </Card>

        <Card style={[styles.card, styles.marginTop]}>
          <Card.Content>
            <Text style={styles.cardTitle}>
              Misi Perpustakaan SMK Taruna Bhakti Depok
            </Text>
            <View style={styles.missionList}>
              <Text style={styles.missionItem}>
                1. Menyediakan koleksi bahan pustaka yang relevan, mutakhir, dan berkualitas.
              </Text>
              <Text style={styles.missionItem}>
                2. Mengembangkan layanan perpustakaan berbasis teknologi informasi.
              </Text>
              <Text style={styles.missionItem}>
                3. Meningkatkan minat baca dan literasi digital siswa.
              </Text>
              <Text style={styles.missionItem}>
                4. Menciptakan lingkungan perpustakaan yang nyaman dan modern.
              </Text>
              <Text style={styles.missionItem}>
                5. Mendorong siswa aktif dalam pengelolaan perpustakaan.
              </Text>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Admin */}
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Admin Perpustakaan</Text>
        
        <Card style={styles.adminCard}>
          <Card.Cover 
            source={{ uri: '/admin.png' }} 
            style={styles.adminImage}
          />
          <Card.Content style={styles.adminContent}>
            <Text style={styles.adminName}>
              Pustakawan SMK Taruna Bhakti
            </Text>
            <Text style={styles.adminDesc}>
              Siap melayani kebutuhan literasi Anda
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Kontak */}
      <View style={[styles.section, styles.contactBg]}>
        <Text style={styles.sectionHeader}>Hubungi Kami</Text>
        
        <View style={styles.contactGrid}>
          <Card style={styles.contactCard}>
            <Card.Content style={styles.contactContent}>
              <Text style={styles.contactIcon}>📞</Text>
              <Text style={styles.contactTitle}>Telepon</Text>
              <Text style={styles.contactText}>(021) 8744810</Text>
            </Card.Content>
          </Card>

          <Card style={styles.contactCard}>
            <Card.Content style={styles.contactContent}>
              <Text style={styles.contactIcon}>🕒</Text>
              <Text style={styles.contactTitle}>Jam Operasional</Text>
              <Text style={styles.contactText}>
                Senin–Jumat: 07.30–16.00{'\n'}Sabtu: 07.30–12.30
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.contactCard}>
            <Card.Content style={styles.contactContent}>
              <Text style={styles.contactIcon}>📍</Text>
              <Text style={styles.contactTitle}>Alamat</Text>
              <Text style={styles.contactText}>
                Jln. Pekapuran Kel. Curug,{'\n'}Kec. Cimanggis Depok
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
              source={{ uri: '/logo.png' }}
              style={styles.footerLogoImage}
              resizeMode="contain"
            />
            <Text style={styles.footerLogoText}>LitSpace</Text>
          </View>

          <IconButton
            icon="instagram"
            iconColor="#fff"
            size={24}
            style={styles.socialButton}
            onPress={() => openURL('https://www.instagram.com/starbhak.official/')}
          />
        </View>

        <Divider style={styles.footerDivider} />

        <View style={styles.footerLinks}>
          <View style={styles.footerColumn}>
            <Text style={styles.footerHeading}>Useful Links</Text>
            <Text style={styles.footerLink}>Beranda</Text>
            <Text style={styles.footerLink}>Tentang Kami</Text>
            <Text style={styles.footerLink}>Pustakawan</Text>
          </View>

          <View style={styles.footerColumn}>
            <Text style={styles.footerHeading}>Information</Text>
            <Text style={styles.footerLink}>Tentang Kami</Text>
            <Text style={styles.footerLink}>Syarat & Ketentuan</Text>
            <Text style={styles.footerLink}>Kebijakan Privasi</Text>
            <Text style={styles.footerLink}>Kontak</Text>
          </View>
        </View>

        <View style={styles.footerAbout}>
          <Text style={styles.footerHeading}>Tentang LitSpace</Text>
          <Text style={styles.footerAboutText}>
            Perpustakaan SMK Taruna Bhakti Depok - Pusat literasi digital yang mendukung 
            pengembangan akademik dan budaya membaca untuk masa depan yang lebih cerah.
          </Text>
        </View>

        <Divider style={styles.footerDivider} />

        <Text style={styles.copyright}>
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
    elevation: 0,
  },
  headerContent: {
    padding: 12,
  },
  contactInfo: {
    flexDirection: 'row',
    gap: 20,
  },
  headerText: {
    color: '#fff',
    fontSize: 14,
  },
  appbar: {
    backgroundColor: '#fff',
    elevation: 2,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 16,
  },
  logo: {
    width: 40,
    height: 40,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#0a4e75',
    marginLeft: 12,
  },
  hero: {
    height: 400,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 24,
  },
  heroButton: {
    marginTop: 16,
  },
  section: {
    padding: 20,
  },
  grayBg: {
    backgroundColor: '#f5f5f5',
  },
  contactBg: {
    backgroundColor: '#f5f8fc',
  },
  sectionHeader: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0a4e75',
    textAlign: 'center',
    marginBottom: 24,
  },
  aboutCard: {
    backgroundColor: '#f5f8fc',
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0a4e75',
    marginBottom: 16,
    lineHeight: 34,
  },
  aboutText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  marginTop: {
    marginTop: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0a4e75',
    marginBottom: 16,
  },
  visionBox: {
    borderLeftWidth: 4,
    borderLeftColor: '#0a4e75',
    paddingLeft: 16,
    paddingVertical: 8,
  },
  visionText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#666',
    lineHeight: 24,
  },
  missionList: {
    gap: 12,
  },
  missionItem: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  adminCard: {
    maxWidth: 320,
    alignSelf: 'center',
    elevation: 4,
  },
  adminImage: {
    height: 320,
  },
  adminContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  adminName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0a4e75',
    marginBottom: 8,
  },
  adminDesc: {
    fontSize: 14,
    color: '#666',
  },
  contactGrid: {
    gap: 16,
  },
  contactCard: {
    elevation: 2,
  },
  contactContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  contactIcon: {
    fontSize: 36,
    marginBottom: 12,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a4e75',
    marginBottom: 12,
  },
  contactText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#0f172a',
    padding: 24,
  },
  footerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  footerLogo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerLogoImage: {
    width: 40,
    height: 40,
  },
  footerLogoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 12,
  },
  socialButton: {
    backgroundColor: '#E1306C',
  },
  footerDivider: {
    backgroundColor: '#374151',
    marginVertical: 16,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  footerColumn: {
    flex: 1,
  },
  footerHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  footerLink: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 12,
  },
  footerAbout: {
    marginBottom: 24,
  },
  footerAboutText: {
    fontSize: 13,
    color: '#9ca3af',
    lineHeight: 20,
  },
  copyright: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 16,
  },
});