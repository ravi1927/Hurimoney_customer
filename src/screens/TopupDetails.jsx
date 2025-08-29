import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const TopupDetails = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Data');

  const topupPlans = [
    { price: 20, validity: '1 day', desc: 'Data - Unlimited' },
    { price: 50, validity: '7 days', desc: 'Data - 5GB' },
    { price: 100, validity: '15 days', desc: 'Data - 20GB' },
    { price: 200, validity: '30 days', desc: 'Data - 30GB' },
    { price: 500, validity: '90 days', desc: 'Data - 60GB' },
    { price: 900, validity: '365 days', desc: 'Data - 100GB' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Image source={require('../assets/backarrow.png')} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Top-up</Text>
        <Image source={require('../assets/merchant.jpg')} style={styles.logo} />
      </View>

      {/* User Info */}
      <View style={styles.userInfo}>
        <Text style={styles.userName}>Nawamafaziaan Bushaqar</Text>
        <Text style={styles.userNumber}>+269 32 26258</Text>
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search pack"
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {['Data', 'Voice', 'Entertainment'].map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tabButton,
              activeTab === tab && styles.activeTab,
            ]}
          >
            <Text style={[
              styles.tabText,
              activeTab === tab && styles.activeTabText,
            ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Top-up Plan List */}
      <ScrollView style={styles.scrollView}>
  {topupPlans.map((plan, index) => (
    <TouchableOpacity
      key={index}
      style={styles.planItem}
      onPress={() => navigation.navigate('TopupConfirmScreen', {
        price: plan.price,
        validity: plan.validity,
        desc: plan.desc
      })}
    >
      <Text style={styles.planPrice}>
        {plan.price} <Text style={styles.kmf}>KMF</Text>
      </Text>
      <View style={styles.planInfo}>
        <Text style={styles.planValidity}>Validity {plan.validity}</Text>
        <Text style={styles.planDesc}>{plan.desc}</Text>
      </View>
    </TouchableOpacity>
  ))}
</ScrollView>
    </View>
  );
};

export default TopupDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backButton: {
    paddingRight: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#A30000',
    flex: 1,
    
  },
  logo: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  userInfo: {
    marginBottom: 20,
  },
  userName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  userNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#A30000',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  searchContainer: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#818181',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 2,
    marginBottom: 20,
  },
  searchInput: {
    fontSize: 14,
    color: '#000',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderColor: '#D9D9D9',
    paddingBottom: 5,
  },
  tabButton: {
    paddingVertical: 6,
  },
  tabText: {
    fontSize: 12,
    color: '#464646',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight:'400'
  },
  activeTab: {
    borderBottomWidth: 2,
    borderColor: '#A30000',
  },
  activeTabText: {
    color: '#A30000',
    fontWeight: 'bold',
  },
  scrollView: {
    marginTop: 10,
  },
  planItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  planPrice: {
    fontSize: 30,
    color: '#A30000',
    fontWeight: '400',
    width: 70,
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
  kmf: {
    fontSize: 12,
    fontWeight: '400',
    color:'#A6A1A1',
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
  planInfo: {
    flex: 1,
    justifyContent: 'center',
    color:'#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
  planValidity: {
    fontSize: 12,
    color:'#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
  planDesc: {
    fontSize: 12,
    color:'#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
});
