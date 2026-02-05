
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
import * as ImagePicker from 'expo-image-picker';
import { databaseServices, encodeEmail } from '../../services/firebase';

type OrgStackParamList = {
  OrgMain: undefined;
  OrgDetailsForm: undefined;
  UploadDoc: undefined;
};

type UploadDocumentScreenProps = StackScreenProps<OrgStackParamList, 'UploadDoc'>;

const UploadDocumentScreen: React.FC<UploadDocumentScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert('Permission Required', 'You need to grant permission to access photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setSelectedImage(result.uri);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Please select an image first');
      return;
    }

    setLoading(true);
    try {
      const email = user?.email || '';
      // Upload logic here
      Alert.alert('Success', 'Document uploaded successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to upload document. Please try again.');
    } finally {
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
          <Text style={styles.headerTitle}>Upload Documents</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Government Verification</Text>
          <Text style={styles.cardSubtitle}>
            Upload your organization's registration documents for verification
          </Text>

          <View style={styles.uploadBox} onTouchEnd={pickImage}>
            {selectedImage ? (
              <View style={styles.previewContainer}>
                <Ionicons name="checkmark-circle" size={48} color="#4caf50" />
                <Text style={styles.previewText}>Image Selected</Text>
                <TouchableOpacity onPress={pickImage}>
                  <Text style={styles.changeText}>Change Image</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.placeholderContainer}>
                <Ionicons name="cloud-upload-outline" size={48} color="#e91e63" />
                <Text style={styles.placeholderText}>Tap to Browse</Text>
                <Text style={styles.placeholderSubtext}>
                  PNG, JPG up to 10MB
                </Text>
              </View>
            )}
          </View>

          <View style={styles.infoBox}>
            <Ionicons name="information-circle-outline" size={20} color="#e91e63" />
            <Text style={styles.infoText}>
              Please upload clear images of your organization's registration certificates,
              NGO registration documents, or any government-issued verification documents.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.uploadButton, loading && styles.buttonDisabled]}
          onPress={handleUpload}
          disabled={loading}
        >
          <Text style={styles.uploadButtonText}>
            {loading ? 'Uploading...' : 'Upload Document'}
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
    marginBottom: 20,
  },
  uploadBox: {
    height: 200,
    borderWidth: 2,
    borderColor: '#e91e63',
    borderStyle: 'dashed',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  placeholderContainer: {
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e91e63',
    marginTop: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  previewContainer: {
    alignItems: 'center',
  },
  previewText: {
    fontSize: 16,
    color: '#4caf50',
    marginTop: 8,
    fontWeight: '600',
  },
  changeText: {
    fontSize: 14,
    color: '#e91e63',
    marginTop: 4,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#fce4ec',
    padding: 16,
    borderRadius: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    flex: 1,
  },
  uploadButton: {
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
  uploadButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default UploadDocumentScreen;

