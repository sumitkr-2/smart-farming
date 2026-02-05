
import React, { useState, useEffect } from 'react';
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
import { databaseServices, encodeEmail } from '../../services/firebase';

type OrgStackParamList = {
  OrgMain: undefined;
  OrgDetailsForm: undefined;
  UploadDoc: undefined;
  Previous: undefined;
  Current: undefined;
  Profile: undefined;
};

type OrgProfileScreenProps = StackScreenProps<OrgStackParamList, 'Profile'>;

const OrgProfileScreen: React.FC<OrgProfileScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [userData, setUserData] = useState<any>(null);
  const [orgData, setOrgData] = useState<any>(null);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const email = user?.email || '';
      const userDetails = await databaseServices.getUserByEmail(email);
      const orgDetails = await databaseServices.getOrgDetails(email);
      setUserData(userDetails);
      setOrgData(orgDetails);
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const handleChangePassword = () => {
    navigation.navigate('UpdatePassword' as any);
  };

  const handleLogout = async () => {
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
              // Navigation will be handled by the auth state change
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
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userData?.fullName?.charAt(0) || 'O'}
            </Text>
          </View>
          <Text style={styles.name}>{userData?.fullName || 'Organization'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.cardTitle}>Verification Status</Text>
          <View style={styles.statusRow}>
            <View style={styles.statusItem}>
              <Ionicons
                name={orgData?.details_status === 1 ? 'checkmark-circle' : 'ellipse-outline'}
                size={24}
                color={orgData?.details_status === 1 ? '#4caf50' : '#ccc'}
              />
              <Text style={styles.statusLabel}>Details</Text>
            </View>
            <View style={styles.statusItem}>
              <Ionicons
                name={orgData?.docs_status === 1 ? 'checkmark-circle' : 'ellipse-outline'}
                size={24}
                color={orgData?.docs_status === 1 ? '#4caf50' : '#ccc'}
              />
              <Text style={styles.statusLabel}>Documents</Text>
            </View>
            <View style={styles.statusItem}>
              <Ionicons
                name={orgData?.verify === 1 ? 'checkmark-circle' : 'ellipse-outline'}
                size={24}
                color={orgData?.verify === 1 ? '#4caf50' : '#ccc'}
              />
              <Text style={styles.statusLabel}>Verified</Text>
            </View>
          </View>
        </View>

        <View style={styles.menuCard}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('OrgDetailsForm' as any)}
          >
            <Ionicons name="create-outline" size={24} color="#e91e63" />
            <Text style={styles.menuText}>Edit Details</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('UploadDoc' as any)}
          >
            <Ionicons name="document-text-outline" size={24} color="#e91e63" />
            <Text style={styles.menuText}>Upload Documents</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={handleChangePassword}>
            <Ionicons name="lock-closed-outline" size={24} color="#e91e63" />
            <Text style={styles.menuText}>Change Password</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="help-circle-outline" size={24} color="#e91e63" />
            <Text style={styles.menuText}>Help & Support</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#e91e63" />
            <Text style={styles.menuText}>Logout</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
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
  scrollContent: {
    paddingBottom: 20,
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
  profileCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 24,
    alignItems: 'center',
    borderRadius: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e91e63',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  name: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
  },
  email: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  statusCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statusItem: {
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  menuCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 16,
  },
});

export default OrgProfileScreen;

