import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const TransactionScreen = () => {
const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState('10');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const tabs = [
    { label: 'Last 10 days', value: '10' },
    { label: 'Last 30 days', value: '30' },
    { label: 'Last 3 months', value: '90' },
  ];


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Icon name="arrow-left" size={20} color="#000" onPress={() => navigation.goBack()}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transactions</Text>
        <View style={{ width: 20 }} />
      </View>

      {/* User Info */}
      <View style={styles.userCard}>
        <Image
          source={{ uri: 'https://api.a0.dev/assets/image?text=Z' }}
          style={styles.userImage}
        />
        <Text style={styles.userName}>Zanele Okonkwo</Text>
        <Text style={styles.balanceLabel}>Available balance</Text>
        <Text style={styles.balanceAmount}>63800 KMF</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.value}
            style={[styles.tabItem, activeTab === tab.value && styles.activeTab]}
            onPress={() => handleTabChange(tab.value)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.value && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
        <Icon name="calendar" size={20} color="#999" style={{ marginLeft: 10 }} />
      </View>

      {/* Transactions List */}
      <ScrollView style={styles.transactionsList}>
        {Array.from({ length: 8 }).map((_, index) => (
          <View key={index} style={styles.transactionItem}>
            <View style={styles.transactionLeft}>
              <Icon name="user-circle" size={40} color="#ccc" style={styles.userIcon} />
              <View>
                <Text style={styles.transactionNumber}>+269 32 04567</Text>
                <Text style={styles.transactionDetails}>Transaction ID 2125687324</Text>
                <Text style={styles.transactionDetails}>Received on 18 June 2025</Text>
              </View>
            </View>
            <Text style={[styles.transactionAmount, index % 2 === 0 ? styles.credit : styles.debit]}>
              {index % 2 === 0 ? '220KMF Cr' : '860KMF Dr'}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

export default TransactionScreen



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 15,
  },
  userIcon: {
  marginRight: 12,
},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#A30000',
  },
  userCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  userImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#A30000',
  },
  balanceLabel: {
    fontSize: 12,
    color: '#666',
  },
  balanceAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
    color: '#000',
  },
  tabsContainer: {
     flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between', // spreads tabs evenly
  paddingVertical: 10,
  marginBottom: 10,
  paddingHorizontal: 5,
  borderBottomWidth: 1,
  borderColor: '#EEE',
    
  },
  tabItem: {
    paddingBottom: 4,
  paddingHorizontal: 8,
  },
  tabText: {
    fontSize: 14,
    color: '#999',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderColor: '#A30000',
  },
  activeTabText: {
    color: '#A30000',
    fontWeight: 'bold',
  },
  transactionsList: {
    flex: 1,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#EEE',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  transactionNumber: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },
  transactionDetails: {
    fontSize: 12,
    color: '#666',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '500',
  },
  credit: {
    color: 'green',
  },
  debit: {
    color: '#A30000',
  },
});
