import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import * as MailComposer from 'expo-mail-composer';
import { useAuth } from '../../context/AuthContext';
import { databaseServices, encodeEmail } from '../../services/firebase';
import { DONATION_CATEGORIES } from '../../types';

type DonorStackParamList = {
  DonorMain: undefined;
  OrgList: { state: string; categories: string[] };
  OrgDetails: { orgKey: string };
  DonateForm: { orgKey: string; orgName: string };
  HostEvent: undefined;
};

type DonateFormScreenProps = StackScreenProps<DonorStackParamList, 'DonateForm'>;

const DonateFormScreen: React.FC<DonateFormScreenProps> = ({ route, navigation }) => {
  const { orgKey, orgName } = route.params;
  const { user } = useAuth();
  const [donationItems, setDonationItems] = useState({
    food: '',
    clothes: '',
    books: '',
    medicines: '',
    blood: '',
    money: '',
  });
  const [loading, setLoading] = useState(false);

  const updateDonation = (key: string, value: string) => {
    setDonationItems((prev) => ({ ...prev, [key]: value }));
  };

  const handleDonate = async () => {
    const hasDonation = Object.values(donationItems).some((v) => v.trim() !== '');
    if (!hasDonation) {
      Alert.alert('Error', 'Please enter at least one item to donate');
      return;
    }

    setLoading(true);
    try {
      const donationData = {
        email: user?.email || '',
        name: user?.displayName || '',
        ...donationItems,
        date_donated: new Date().toISOString(),
        date_received: '',
        complete: false,
      };

      await databaseServices.saveDonation(orgKey, donationData);

      // Send email to organization
      await sendEmailToOrg();

      Alert.alert('Success', 'Thank you for your donation! The organization will be notified.');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to submit donation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const sendEmailToOrg = async () => {
    const items = Object.entries(donationItems)
      .filter(([_, value]) => value.trim() !== '')
      .map(([key, value]) => `${DONATION_CATEGORIES.find(c => c.id === key)?.label}: ${value}`)
      .join('\n');

    const subject = encodeURIComponent('Donation Details - Sevaarth');
    const body = encodeURIComponent(
      `Hello,\n\nI would like to donate the following items:\n\n${items}\n\nPlease contact me to arrange the pickup.\n\nThank you!`
    );

    // This would typically send to the actual org email from Firebase
    await MailComposer.composeAsync({
      subject,
      body,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Donate to {orgName}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>What would you like to donate?</Text>
          <Text style={styles.cardSubtitle}>
            Enter the quantity or details for each item you want to donate
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>🍔 Food</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 5 kg rice, 10 packets of noodles"
              placeholderTextColor="#999"
              value={donationItems.food}
              onChangeText={(text) => updateDonation('food', text)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>👕 Clothes</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 5 shirts, 3 pants"
              placeholderTextColor="#999"
              value={donationItems.clothes}
              onChangeText={(text) => updateDonation('clothes', text)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>📚 Books</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 10 story books, 5 notebooks"
              placeholderTextColor="#999"
              value={donationItems.books}
              onChangeText={(text) => updateDonation('books', text)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>💊 Medicines</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Crocin 10 strips, bandages"
              placeholderTextColor="#999"
              value={donationItems.medicines}
              onChangeText={(text) => updateDonation('medicines', text)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>🩸 Blood (in pints)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 1 pint, 2 pints"
              placeholderTextColor="#999"
              value={donationItems.blood}
              onChangeText={(text) => updateDonation('blood', text)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>💰 Money (₹)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 5000"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={donationItems.money}
              onChangeText={(text) => updateDonation('money', text)}
            />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.buttonDisabled]}
          onPress={handleDonate}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>
            {loading ? 'Submitting...' : 'Submit Donation'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          Note: Your donation details will be sent to the organization. They will contact you to arrange pickup/delivery.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingBottom: 40,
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
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  submitButton: {
    height: 56,
    backgroundColor: '#e91e63',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  buttonDisabled: {
    backgroundColor: '#f48fb1',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  note: {
    fontSize: 12,
    color: '#999',
    marginHorizontal: 32,
    marginTop: 16,
    textAlign: 'center',
  },
});

export default DonateFormScreen;

