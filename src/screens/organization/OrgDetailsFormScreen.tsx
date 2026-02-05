
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { databaseServices, encodeEmail } from '../../services/firebase';
import { INDIAN_STATES } from '../../types';

type OrgStackParamList = {
  OrgMain: undefined;
  OrgDetailsForm: undefined;
  UploadDoc: undefined;
};

type OrgDetailsFormScreenProps = StackScreenProps<OrgStackParamList, 'OrgDetailsForm'>;

const OrgDetailsFormScreen: React.FC<OrgDetailsFormScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    head: '',
    address: '',
    city: '',
    state: '',
    strength: '',
    area: '',
    phone: '',
    desc: '',
    food: false,
    clothes: false,
    medicine: false,
    book: false,
    blood: false,
    money: false,
  });

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!formData.head.trim()) {
      Alert.alert('Error', 'Organization Name is required');
      return;
    }
    if (!formData.address.trim()) {
      Alert.alert('Error', 'Address is required');
      return;
    }
    if (!formData.phone.trim()) {
      Alert.alert('Error', 'Phone number is required');
      return;
    }

    setLoading(true);
    try {
      const orgData = {
        head: formData.head,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        strength: parseInt(formData.strength) || 0,
        area: parseInt(formData.area) || 0,
        phone: formData.phone,
        desc: formData.desc,
        food: formData.food ? 1 : 0,
        clothes: formData.clothes ? 1 : 0,
        medicine: formData.medicine ? 1 : 0,
        book: formData.book ? 1 : 0,
        blood: formData.blood ? 1 : 0,
        money: formData.money ? 1 : 0,
        details_verify: 0,
        docs_verify: 0,
        verify: 0,
        docs_status: 0,
        details_status: 1,
      };

      await databaseServices.saveOrgDetails(user?.email || '', orgData);
      Alert.alert('Success', 'Details saved successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const CategorySwitch = ({
    label,
    icon,
    value,
    onValueChange,
  }: {
    label: string;
    icon: string;
    value: boolean;
    onValueChange: (val: boolean) => void;
  }) => (
    <View style={styles.categoryRow}>
      <Text style={styles.categoryLabel}>{icon} {label}</Text>
      <Switch value={value} onValueChange={onValueChange} trackColor={{ false: '#ccc', true: '#e91e63' }} />
    </View>
  );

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
          <Text style={styles.sectionTitle}>Basic Information</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Organization Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter organization name"
              value={formData.head}
              onChangeText={(text) => updateField('head', text)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Address *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter full address"
              value={formData.address}
              onChangeText={(text) => updateField('address', text)}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>City</Text>
              <TextInput
                style={styles.input}
                placeholder="City"
                value={formData.city}
                onChangeText={(text) => updateField('city', text)}
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>State</Text>
              <View style={styles.pickerContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {INDIAN_STATES.slice(0, 15).map((state) => (
                    <TouchableOpacity
                      key={state}
                      style={[
                        styles.stateChip,
                        formData.state === state && styles.stateChipActive,
                      ]}
                      onPress={() => updateField('state', state)}
                    >
                      <Text
                        style={[
                          styles.stateText,
                          formData.state === state && styles.stateTextActive,
                        ]}
                      >
                        {state}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>Strength</Text>
              <TextInput
                style={styles.input}
                placeholder="Number of people"
                keyboardType="numeric"
                value={formData.strength}
                onChangeText={(text) => updateField('strength', text)}
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Area (sq ft)</Text>
              <TextInput
                style={styles.input}
                placeholder="Area"
                keyboardType="numeric"
                value={formData.area}
                onChangeText={(text) => updateField('area', text)}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="Contact number"
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={(text) => updateField('phone', text)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              placeholder="Describe your organization..."
              value={formData.desc}
              onChangeText={(text) => updateField('desc', text)}
              multiline
              numberOfLines={4}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>What You Need</Text>
          <Text style={styles.subtitle}>Select categories of donations you accept</Text>

          <CategorySwitch
            label="Food"
            icon="🍔"
            value={formData.food}
            onValueChange={(val) => updateField('food', val)}
          />
          <CategorySwitch
            label="Clothes"
            icon="👕"
            value={formData.clothes}
            onValueChange={(val) => updateField('clothes', val)}
          />
          <CategorySwitch
            label="Books"
            icon="📚"
            value={formData.book}
            onValueChange={(val) => updateField('book', val)}
          />
          <CategorySwitch
            label="Medicines"
            icon="💊"
            value={formData.medicine}
            onValueChange={(val) => updateField('medicine', val)}
          />
          <CategorySwitch
            label="Blood"
            icon="🩸"
            value={formData.blood}
            onValueChange={(val) => updateField('blood', val)}
          />
          <CategorySwitch
            label="Money"
            icon="💰"
            value={formData.money}
            onValueChange={(val) => updateField('money', val)}
          />
        </View>

        <TouchableOpacity
          style={[styles.saveButton, loading && styles.buttonDisabled]}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'Saving...' : 'Save Details'}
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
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
  },
  stateChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    marginRight: 6,
  },
  stateChipActive: {
    backgroundColor: '#e91e63',
  },
  stateText: {
    fontSize: 12,
    color: '#666',
  },
  stateTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  categoryLabel: {
    fontSize: 16,
    color: '#333',
  },
  saveButton: {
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
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default OrgDetailsFormScreen;

