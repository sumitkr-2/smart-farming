import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { databaseServices, encodeEmail } from '../../services/firebase';
import { OrgDetails } from '../../types';

type DonorStackParamList = {
  DonorMain: undefined;
  OrgList: { state: string; categories: string[] };
  OrgDetails: { orgKey: string };
  DonateForm: { orgKey: string; orgName: string };
  HostEvent: undefined;
};

type OrgListScreenProps = StackScreenProps<DonorStackParamList, 'OrgList'>;

const OrgListScreen: React.FC<OrgListScreenProps> = ({ route, navigation }) => {
  const { state = 'All States', categories = [] } = route.params || {};
  const [orgs, setOrgs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadOrganizations();
  }, [state, categories]);

  const loadOrganizations = async () => {
    try {
      const orgsData = await databaseServices.getOrgsByFilter(state, categories);
      setOrgs(orgsData);
    } catch (error) {
      console.error('Error loading organizations:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrgs = orgs.filter((org) =>
    org.head?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderOrgItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.orgCard}
      onPress={() => navigation.navigate('OrgDetails', { orgKey: item.key })}
    >
      <View style={styles.orgHeader}>
        <Text style={styles.orgName}>{item.head}</Text>
        <View style={styles.verifiedBadge}>
          <Ionicons name="checkmark-circle" size={20} color="#4caf50" />
          <Text style={styles.verifiedText}>Verified</Text>
        </View>
      </View>
      <Text style={styles.orgLocation}>{item.city}, {item.state}</Text>
      <View style={styles.categoriesRow}>
        {item.food === 1 && <Text style={styles.categoryTag}>🍔 Food</Text>}
        {item.clothes === 1 && <Text style={styles.categoryTag}>👕 Clothes</Text>}
        {item.book === 1 && <Text style={styles.categoryTag}>📚 Books</Text>}
        {item.medicine === 1 && <Text style={styles.categoryTag}>💊 Medicine</Text>}
        {item.blood === 1 && <Text style={styles.categoryTag}>🩸 Blood</Text>}
        {item.money === 1 && <Text style={styles.categoryTag}>💰 Money</Text>}
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#e91e63" />
          <Text style={styles.loadingText}>Loading organizations...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Organizations</Text>
        <Text style={styles.headerSubtitle}>
          {state} • {categories.join(', ')}
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search organizations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {filteredOrgs.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🏢</Text>
          <Text style={styles.emptyTitle}>No Organizations Found</Text>
          <Text style={styles.emptyText}>
            No organizations match your criteria in {state}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredOrgs}
          renderItem={renderOrgItem}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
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
  loadingText: {
    marginTop: 16,
    color: '#666',
    fontSize: 16,
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  orgCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orgHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orgName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedText: {
    fontSize: 12,
    color: '#4caf50',
    marginLeft: 4,
  },
  orgLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  categoryTag: {
    fontSize: 12,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 4,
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

export default OrgListScreen;

