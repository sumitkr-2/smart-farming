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
import { useAuth } from '../../context/AuthContext';
import { databaseServices } from '../../services/firebase';
import { INDIAN_STATES } from '../../types';

type DonorStackParamList = {
  DonorMain: undefined;
  OrgList: { state: string; categories: string[] };
  OrgDetails: { orgKey: string };
  DonateForm: { orgKey: string; orgName: string };
  HostEvent: undefined;
};

type HostEventScreenProps = StackScreenProps<DonorStackParamList, 'HostEvent'>;

const HostEventScreen: React.FC<HostEventScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [eventDetails, setEventDetails] = useState({
    event_Details: '',
    date: '',
    time: '',
    type: '',
    state: '',
    city: '',
  });
  const [loading, setLoading] = useState(false);

  const updateField = (key: string, value: string) => {
    setEventDetails((prev) => ({ ...prev, [key]: value }));
  };

  const handleCreateEvent = async () => {
    if (!eventDetails.event_Details.trim()) {
      Alert.alert('Error', 'Please enter event details');
      return;
    }
    if (!eventDetails.date.trim()) {
      Alert.alert('Error', 'Please enter event date');
      return;
    }
    if (!eventDetails.time.trim()) {
      Alert.alert('Error', 'Please enter event time');
      return;
    }
    if (!eventDetails.type.trim()) {
      Alert.alert('Error', 'Please enter event type');
      return;
    }
    if (!eventDetails.state) {
      Alert.alert('Error', 'Please select a state');
      return;
    }
    if (!eventDetails.city.trim()) {
      Alert.alert('Error', 'Please enter city');
      return;
    }

    setLoading(true);
    try {
      await databaseServices.createEvent({
        ...eventDetails,
        createdBy: user?.email || '',
      });
      Alert.alert('Success', 'Event created successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to create event. Please try again.');
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Host an Event</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Create a New Event</Text>
          <Text style={styles.cardSubtitle}>
            Host an event for your cause and let others know about it
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Event Details *</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              placeholder="Describe your event..."
              placeholderTextColor="#999"
              value={eventDetails.event_Details}
              onChangeText={(text) => updateField('event_Details', text)}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.inputLabel}>Date *</Text>
              <TextInput
                style={styles.input}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#999"
                value={eventDetails.date}
                onChangeText={(text) => updateField('date', text)}
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Time *</Text>
              <TextInput
                style={styles.input}
                placeholder="HH:MM AM/PM"
                placeholderTextColor="#999"
                value={eventDetails.time}
                onChangeText={(text) => updateField('time', text)}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Event Type *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Blood Donation Camp, Food Distribution"
              placeholderTextColor="#999"
              value={eventDetails.type}
              onChangeText={(text) => updateField('type', text)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>State *</Text>
            <View style={styles.pickerContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {INDIAN_STATES.map((state) => (
                  <TouchableOpacity
                    key={state}
                    style={[
                      styles.stateChip,
                      eventDetails.state === state && styles.stateChipActive,
                    ]}
                    onPress={() => updateField('state', state)}
                  >
                    <Text
                      style={[
                        styles.stateText,
                        eventDetails.state === state && styles.stateTextActive,
                      ]}
                    >
                      {state}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>City *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter city name"
              placeholderTextColor="#999"
              value={eventDetails.city}
              onChangeText={(text) => updateField('city', text)}
            />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.buttonDisabled]}
          onPress={handleCreateEvent}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>
            {loading ? 'Creating...' : 'Create Event'}
          </Text>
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
  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
  },
  pickerContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  stateChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  stateChipActive: {
    backgroundColor: '#e91e63',
  },
  stateText: {
    fontSize: 14,
    color: '#666',
  },
  stateTextActive: {
    color: '#fff',
    fontWeight: '600',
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
});

export default HostEventScreen;

