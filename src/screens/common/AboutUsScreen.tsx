
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const AboutUsScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>About Sevaarth</Text>
        </View>

        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Connecting Donors with Organizations</Text>
          <Text style={styles.heroSubtitle}>
            Bridging the gap between those who want to help and those who need help
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What We Do</Text>
          <Text style={styles.sectionText}>
            Sevaarth is a donation platform that connects donors directly with trusted
            organizations. We eliminate the middleman, ensuring that your donations
            reach the needy efficiently and transparently.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.sectionText}>
            To create a seamless bridge between generous donors and verified organizations,
            making it easy to donate food, clothes, books, medicines, blood, and money
            to those who need it most.
          </Text>
        </View>

        <View style={styles.featuresContainer}>
          <Text style={styles.sectionTitle}>Features</Text>
          
          <View style={styles.featureCard}>
            <Ionicons name="location-outline" size={32} color="#e91e63" />
            <Text style={styles.featureTitle}>Location-Based</Text>
            <Text style={styles.featureText}>
              Find organizations near you based on your location
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Ionicons name="shield-checkmark-outline" size={32} color="#e91e63" />
            <Text style={styles.featureTitle}>Verified Organizations</Text>
            <Text style={styles.featureText}>
              All organizations are verified by our team
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Ionicons name="gift-outline" size={32} color="#e91e63" />
            <Text style={styles.featureTitle}>Multiple Categories</Text>
            <Text style={styles.featureText}>
              Donate food, clothes, books, medicines, blood, or money
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Ionicons name="calendar-outline" size={32} color="#e91e63" />
            <Text style={styles.featureTitle}>Event Hosting</Text>
            <Text style={styles.featureText}>
              Host and participate in donation events
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  heroSection: {
    padding: 24,
    backgroundColor: '#e91e63',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  featuresContainer: {
    padding: 20,
  },
  featureCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 12,
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default AboutUsScreen;

