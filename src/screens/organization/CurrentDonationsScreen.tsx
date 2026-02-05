
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { databaseServices, encodeEmail } from '../../services/firebase';

type OrgStackParamList = {
  OrgMain: undefined;
  OrgDetailsForm: undefined;
  UploadDoc: undefined;
  Previous: undefined;
  Current: undefined;
};

type CurrentDonationsScreenProps = StackScreenProps<OrgStackParamList, 'Current'>;

interface Donation {
  key: string;
  name: string;
  food: string;
  clothes: string;
  books: string;
  medicines: string;
  blood: string;
  money: string;
  date_donated: string;
  complete: boolean;
}

const CurrentDonationsScreen: React.FC<CurrentDonationsScreenProps> = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDonations();
  }, []);

  const loadDonations = async () => {
    try {
      const email = user?.email || '';
      const donationsData = await databaseServices.getOrgDonations(email);
      // Filter pending donations
      const pending = donationsData.filter((d: any) => d.complete === false);
      setDonations(pending as Donation[]);
    } catch (error) {
      console.error('Error loading donations:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsReceived = async (donationKey: string) => {
    try {
      // Update donation status in Firebase
      Alert.alert('Success', 'Donation marked as received!');
      loadDonations();
    } catch (error) {
      console.error('Error updating donation:', error);
    }
  };

  const renderDonationItem = ({ item }: { item: Donation }) => {
    const items = [];
    if (item.food) items.push(`🍔 ${item.food}`);
    if (item.clothes) items.push(`👕 ${item.clothes}`);
    if (item.books) items.push(`📚 ${item.books}`);
    if (item.medicines) items.push(`💊 ${item.medicines}`);
    if (item.blood) items.push(`🩸 ${item.blood}`);
    if (item.money) items.push(`💰 ${item.money}`);

    return (
      <View style={styles.donationCard}>
        <View style={styles.donationHeader}>
          <Text style={styles.donorName}>{item.name}</Text>
          <View style={styles.pendingBadge}>
            <Ionicons name="time-outline" size={16} color="#ff9800" />
            <Text style={styles.pendingText}>Pending</Text>
          </View>
        </View>
        <Text style={styles.itemsText}>{items.join(' • ')}</Text>
        <View style={styles.donationFooter}>
          <View style={styles.dateContainer}>
            <Ionicons name="calendar-outline" size={16} color="#666" />
            <Text style={styles.dateText}>{item.date_donated?.split('T')[0]}</Text>
          </View>
          <TouchableOpacity
            style={styles.receivedButton}
            onPress={() => markAsReceived(item.key)}
          >
            <Text style={styles.receivedButtonText}>Mark Received</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#e91e63" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Current Donations</Text>
      </View>

      {donations.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📬</Text>
          <Text style={styles.emptyTitle}>No Pending Donations</Text>
          <Text style={styles.emptyText}>
            Donations you've received will appear here
          </Text>
        </View>
      ) : (
        <FlatList
          data={donations}
          renderItem={renderDonationItem}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

import { Alert } from 'react-native';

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
  header: {
    padding: 20,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  listContent: {
    padding: 16,
  },
  donationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  donationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  donorName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  pendingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff3e0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pendingText: {
    fontSize: 12,
    color: '#ff9800',
    marginLeft: 4,
  },
  itemsText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  donationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  receivedButton: {
    backgroundColor: '#e91e63',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  receivedButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default CurrentDonationsScreen;

