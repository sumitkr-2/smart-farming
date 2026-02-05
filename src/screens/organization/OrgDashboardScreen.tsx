
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { databaseServices, encodeEmail } from '../../services/firebase';

type OrgStackParamList = {
  OrgMain: undefined;
  OrgDetailsForm: undefined;
  UploadDoc: undefined;
};

type OrgDashboardScreenProps = StackScreenProps<OrgStackParamList, 'OrgMain'>;

const OrgDashboardScreen: React.FC<OrgDashboardScreenProps> = ({ navigation }) => {
  const { user, logout } = useAuth();
  const [orgDetails, setOrgDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadOrgDetails();
  }, []);

  const loadOrgDetails = async () => {
    try {
      const email = user?.email || '';
      const details = await databaseServices.getOrgDetails(email);
      setOrgDetails(details);
    } catch (error) {
      console.error('Error loading org details:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadOrgDetails();
    setRefreshing(false);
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

  const getVerificationStatus = () => {
    if (!orgDetails) return { text: 'Not Started', color: '#999' };
    if (orgDetails.verify === 1) return { text: 'Verified ✓', color: '#4caf50' };
    if (orgDetails.details_verify === 1 && orgDetails.docs_verify === 1) {
      return { text: 'Pending Verification', color: '#ff9800' };
    }
    return { text: 'Incomplete', color: '#f44336' };
  };

  const status = getVerificationStatus();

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
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.welcomeText}>Welcome</Text>
            <Text style={styles.nameText}>{orgDetails?.head || 'Organization'}</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#e91e63" />
          </TouchableOpacity>
        </View>

        <View style={styles.verificationCard}>
          <Text style={styles.cardTitle}>Verification Status</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.color + '20' }]}>
            <Text style={[styles.statusText, { color: status.color }]}>{status.text}</Text>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.progressItem}>
              <Ionicons
                name={orgDetails?.image_status === 1 ? 'checkmark-circle' : 'ellipse-outline'}
                size={24}
                color={orgDetails?.image_status === 1 ? '#4caf50' : '#ccc'}
              />
              <Text style={styles.progressText}>Profile Image</Text>
            </View>
            <View style={styles.progressItem}>
              <Ionicons
                name={orgDetails?.details_status === 1 ? 'checkmark-circle' : 'ellipse-outline'}
                size={24}
                color={orgDetails?.details_status === 1 ? '#4caf50' : '#ccc'}
              />
              <Text style={styles.progressText}>Details Filled</Text>
            </View>
            <View style={styles.progressItem}>
              <Ionicons
                name={orgDetails?.docs_status === 1 ? 'checkmark-circle' : 'ellipse-outline'}
                size={24}
                color={orgDetails?.docs_status === 1 ? '#4caf50' : '#ccc'}
              />
              <Text style={styles.progressText}>Documents Uploaded</Text>
            </View>
          </View>
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.cardTitle}>Quick Stats</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Total Donations</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>7</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionsCard}>
          <Text style={styles.cardTitle}>Actions Required</Text>
          {orgDetails?.image_status !== 1 && (
            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => navigation.navigate('OrgDetailsForm' as any)}
            >
              <Ionicons name="image-outline" size={24} color="#e91e63" />
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>Upload Profile Image</Text>
                <Text style={styles.actionSubtitle}>Add an image for your organization</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          )}
          {orgDetails?.details_status !== 1 && (
            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => navigation.navigate('OrgDetailsForm' as any)}
            >
              <Ionicons name="create-outline" size={24} color="#e91e63" />
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>Complete Details</Text>
                <Text style={styles.actionSubtitle}>Fill in your organization details</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          )}
          {orgDetails?.docs_status !== 1 && (
            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => navigation.navigate('UploadDoc' as any)}
            >
              <Ionicons name="document-text-outline" size={24} color="#e91e63" />
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>Upload Documents</Text>
                <Text style={styles.actionSubtitle}>Submit verification documents</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          )}
          {orgDetails?.image_status === 1 &&
            orgDetails?.details_status === 1 &&
            orgDetails?.docs_status === 1 && (
              <View style={styles.completedContainer}>
                <Ionicons name="checkmark-circle" size={48} color="#4caf50" />
                <Text style={styles.completedText}>All tasks completed!</Text>
              </View>
            )}
        </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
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
  logoutButton: {
    padding: 8,
    backgroundColor: '#ffebee',
    borderRadius: 20,
  },
  welcomeText: {
    fontSize: 14,
    color: '#666',
  },
  nameText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  verificationCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressItem: {
    alignItems: 'center',
    flex: 1,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  statsCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#e91e63',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  actionsCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 12,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  actionContent: {
    flex: 1,
    marginLeft: 16,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  completedContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  completedText: {
    fontSize: 16,
    color: '#4caf50',
    marginTop: 8,
    fontWeight: '600',
  },
});

export default OrgDashboardScreen;

