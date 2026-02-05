import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { databaseServices, encodeEmail } from '../../services/firebase';

type DonorStackParamList = {
  DonorMain: undefined;
  OrgList: { state: string; categories: string[] };
  OrgDetails: { orgKey: string };
  DonateForm: { orgKey: string; orgName: string };
  HostEvent: undefined;
};

type OrgDetailsScreenProps = StackScreenProps<DonorStackParamList, 'OrgDetails'>;

const OrgDetailsScreen: React.FC<OrgDetailsScreenProps> = ({ route, navigation }) => {
  const { orgKey } = route.params;
  const [org, setOrg] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrgDetails();
  }, [orgKey]);

  const loadOrgDetails = async () => {
    try {
      // Load org details from Firebase
      // For now, using mock data
      setOrg({
        head: 'Sample Organization',
        address: '123, Sample Street, Sample City',
        city: 'Mumbai',
        state: 'Maharashtra',
        phone: '+91 9876543210',
        desc: 'We are a non-profit organization working for the welfare of underprivileged people.',
        strength: 100,
        area: 500,
        food: 1,
        clothes: 1,
        book: 0,
        medicine: 1,
        blood: 1,
        money: 0,
      });
    } catch (error) {
      console.error('Error loading org details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCall = () => {
    if (org?.phone) {
      Linking.openURL(`tel:${org.phone}`);
    }
  };

  const handleMessage = () => {
    // Open WhatsApp or messaging
    if (org?.phone) {
      Linking.openURL(`https://wa.me/${org.phone.replace(/\D/g, '')}`);
    }
  };

  const handleLocation = () => {
    // Open maps with org location
    const query = encodeURIComponent(`${org.address}, ${org.city}, ${org.state}`);
    Linking.openURL(`https://maps.google.com/?q=${query}`);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Organization Details</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.orgName}>{org?.head}</Text>
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={20} color="#4caf50" />
            <Text style={styles.verifiedText}>Verified Organization</Text>
          </View>

          <Text style={styles.description}>{org?.desc}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={20} color="#666" />
            <Text style={styles.infoText}>
              {org?.address}, {org?.city}, {org?.state}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color="#666" />
            <Text style={styles.infoText}>{org?.phone}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="people-outline" size={20} color="#666" />
            <Text style={styles.infoText}>Strength: {org?.strength}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="resize-outline" size={20} color="#666" />
            <Text style={styles.infoText}>Area: {org?.area} sq ft</Text>
          </View>
        </View>

        <View style={styles.needsCard}>
          <Text style={styles.cardTitle}>What they need</Text>
          <View style={styles.needsContainer}>
            {org?.food === 1 && <Text style={styles.needTag}>🍔 Food</Text>}
            {org?.clothes === 1 && <Text style={styles.needTag}>👕 Clothes</Text>}
            {org?.book === 1 && <Text style={styles.needTag}>📚 Books</Text>}
            {org?.medicine === 1 && <Text style={styles.needTag}>💊 Medicine</Text>}
            {org?.blood === 1 && <Text style={styles.needTag}>🩸 Blood</Text>}
            {org?.money === 1 && <Text style={styles.needTag}>💰 Money</Text>}
          </View>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={handleLocation}>
            <Ionicons name="location" size={24} color="#fff" />
            <Text style={styles.actionText}>Location</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
            <Ionicons name="call" size={24} color="#fff" />
            <Text style={styles.actionText}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleMessage}>
            <Ionicons name="chatbubble-ellipses" size={24} color="#fff" />
            <Text style={styles.actionText}>Message</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.donateButton}
          onPress={() => navigation.navigate('DonateForm', { orgKey, orgName: org?.head })}
        >
          <Text style={styles.donateButtonText}>Donate Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginLeft: 16,
  },
  card: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  orgName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  verifiedText: {
    fontSize: 14,
    color: '#4caf50',
    marginLeft: 4,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  infoCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
  needsCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  needsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  needTag: {
    fontSize: 14,
    backgroundColor: '#fce4ec',
    color: '#c2185b',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  actionButton: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#e91e63',
    borderRadius: 12,
    width: '30%',
  },
  actionText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
  },
  donateButton: {
    height: 56,
    backgroundColor: '#4caf50',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  donateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default OrgDetailsScreen;

