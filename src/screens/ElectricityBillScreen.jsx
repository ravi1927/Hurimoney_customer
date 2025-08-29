import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const recents = [
  {
    id: '1',
    name: 'Zanele Okonkwo',
    subscriberId: '2343540',
    amount: '2800KMF',
    date: '2025-06-09 11:28',
  },
  {
    id: '2',
    name: 'Zanele Okonkwo',
    subscriberId: '2343540',
    amount: '2800KMF',
    date: '2025-05-09 11:28',
  },
];

const ElectricityBillScreen = () => {

const navigation = useNavigation();

const Handlepress = () =>{
navigation.navigate('ElectricityPayment')
}



  const renderRecentItem = ({ item }) => (
    <View style={styles.recentItem}>
      <View>
        <Text style={styles.recentName}>{item.name}</Text>
        <Text style={styles.recentDetails}>Last paid</Text>
        <Text style={styles.recentDetails}>
          Amount: {item.amount}, on {item.date}
        </Text>
      </View>
      <Text style={styles.subscriberId}>{item.subscriberId}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Pay Bills</Text>
        <Image source={require('../assets/merchant.jpg')} style={styles.topLogo} />
      </View>

      {/* Card 1: Electricity Info */}
      <TouchableOpacity onPress={Handlepress}>
            <View style={styles.card}>
        <View style={styles.cardTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.country}>Electricity bill</Text>
            <Text style={styles.desc}>
              National Electricity Company of Comoros (SONELEC)
            </Text>
          </View>
          <Image source={require('../assets/paybills1.png')} style={styles.logo} />
        </View>
      </View>
      </TouchableOpacity>
      

      {/* Card 2: Input Field */}
      <View style={styles.inputCard}>
        <View style={styles.inputWrapper}>
            <Text style={{color:'#979797',marginBottom:'10%',textAlign:'flex-start',fontFamily:'Montserrat',
    fontStyle:'normal'}}>Enter Client ID or Subscriber number</Text>
          <TextInput
            placeholder="Enter Client ID or Subscriber number"
            placeholderTextColor="#A0A0A0"
            style={styles.input}
          />
          <Image
            source={require('../assets/search-icon.png')}
            style={styles.searchIcon}
          />
        </View>
      </View>

      {/* Recents */}
      <Text style={styles.recentsTitle}>Recents</Text>
      <FlatList
        data={recents}
        keyExtractor={(item) => item.id}
        renderItem={renderRecentItem}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
    </View>
  );
};

export default ElectricityBillScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefeff',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  topLogo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'crimson',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 3,
    marginBottom: '15%',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  country: {
    fontSize: 14,
    color: '#343434',
    fontWeight: '600',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  desc: {
    color: '#979797',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  logo: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  inputCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    marginBottom: '55%',
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    backgroundColor: '#f6f6f6',
    borderRadius: 10,
    height: 45,
    paddingHorizontal: 16,
    paddingRight: 40,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchIcon: {
    position: 'absolute',
    right: 12,
    top: '65%',
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  recentsTitle: {
    color: '#A20101',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  recentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    elevation: 1,
  },
  recentName: {
    fontWeight: '500',
    fontSize: 12,
    color: '#464646',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  recentDetails: {
    color: '#828181',
    fontSize: 12,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  subscriberId: {
    fontSize: 12,
    color: '#828181',
    alignSelf: 'flex-start',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
});