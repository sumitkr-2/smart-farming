import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { DONATION_CATEGORIES, INDIAN_STATES } from '../../types';

type DonorStackParamList = {
  DonorMain: undefined;
  OrgList: { state: string; categories: string[] };
  OrgDetails: { orgKey: string };
  DonateForm: { orgKey: string; orgName: string };
  HostEvent: undefined;
};

type DonorDashboardScreenProps = StackScreenProps<DonorStackParamList, 'DonorMain'>;

const DonorDashboardScreen: React.FC<DonorDashboardScreenProps> = ({ navigation }) => {
  const { logout } = useAuth();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedState, setSelectedState] = useState<string>('');

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleFindOrganizations = () => {
    if (selectedCategories.length === 0) {
      alert('Please select at least one donation category');
      return;
    }
    if (!selectedState) {
      alert('Please select a state');
      return;
    }
    navigation.navigate('OrgList', {
      state: selectedState,
      categories: selectedCategories,
    });
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              Alert.alert('Error', 'Failed to logout');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#e91e63" />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.title}>Find Organizations</Text>
          <Text style={styles.subtitle}>
            Select what you want to donate and your location
          </Text>

          <Text style={styles.sectionTitle}>I want to donate</Text>
          <View style={styles.categoriesContainer}>
            {DONATION_CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  selectedCategories.includes(category.id) && styles.categoryButtonActive,
                ]}
                onPress={() => toggleCategory(category.id)}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text
                  style={[
                    styles.categoryLabel,
                    selectedCategories.includes(category.id) && styles.categoryLabelActive,
                  ]}
                >
                  {category.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Select State</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.statesContainer}>
              {INDIAN_STATES.slice(0, 10).map((state) => (
                <TouchableOpacity
                  key={state}
                  style={[
                    styles.stateChip,
                    selectedState === state && styles.stateChipActive,
                  ]}
                  onPress={() => setSelectedState(state)}
                >
                  <Text
                    style={[
                      styles.stateText,
                      selectedState === state && styles.stateTextActive,
                    ]}
                  >
                    {state}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
          <Text style={styles.moreStatesText}>
            {selectedState ? `Selected: ${selectedState}` : 'Select a state from the dropdown above'}
          </Text>

          <TouchableOpacity
            style={styles.findButton}
            onPress={handleFindOrganizations}
          >
            <Text style={styles.findButtonText}>Find Organizations</Text>
          </TouchableOpacity>

          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => navigation.navigate('HostEvent')}
            >
              <Text style={styles.quickActionText}>🎉 Host an Event</Text>
            </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e91e63',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  logoutButton: {
    padding: 8,
    backgroundColor: '#ffebee',
    borderRadius: 20,
  },
  welcomeCard: {
    margin: 20,
    borderRadius: 16,
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    overflow: 'hidden',
  },
  welcomeContent: {
    padding: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    lineHeight: 22,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  categoryButton: {
    width: '30%',
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    marginHorizontal: '1.5%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  categoryButtonActive: {
    backgroundColor: '#fff5f7',
    borderWidth: 2,
    borderColor: '#e91e63',
    shadowColor: '#e91e63',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
  },
  categoryLabelActive: {
    color: '#e91e63',
  },
  statesContainer: {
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
  moreStatesText: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    marginBottom: 16,
  },
  findButton: {
    height: 56,
    backgroundColor: '#e91e63',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  findButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  quickActions: {
    marginTop: 32,
  },
  quickActionButton: {
    padding: 16,
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
  },
  quickActionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976d2',
  },
});

export default DonorDashboardScreen;

