import React from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';


const merchants = [
  {
    id: '1',
    name: 'Mafa Shop',
    date: '18 June 2025',
    amount: '17306 KMF',
    image: require('../assets/merchant1.png'),
  },
  {
    id: '2',
    name: 'Smart Bazar',
    date: '22 June 2025',
    amount: '8650 KMF',
    image: require('../assets/merchant2.png'),
  },
  {
    id: '3',
    name: 'Mag Market',
    date: '22 June 2025',
    amount: '9390 KMF',
    image: require('../assets/merchant2.png'),
  },
 {
    id: '4',
    name: 'Inti Shop',
    date: '22 June 2025',
    amount: '9390 KMF',
    image: require('../assets/merchant3.png'),
  },
  {
    id: '5',
    name: 'Mafa Shop',
    date: '18 June 2025',
    amount: '17306 KMF',
    image: require('../assets/merchant1.png'),
  },
  {
    id: '6',
    name: 'Smart Bazar',
    date: '22 June 2025',
    amount: '8650 KMF',
    image: require('../assets/merchant2.png'),
  },
  {
    id: '7',
    name: 'Mag Market',
    date: '22 June 2025',
    amount: '9390 KMF',
    image: require('../assets/merchant2.png'),
  },
 {
    id: '8',
    name: 'Inti Shop',
    date: '22 June 2025',
    amount: '9390 KMF',
    image: require('../assets/merchant3.png'),
  },
  {
    id: '9',
    name: 'Mag Market',
    date: '18 June 2025',
    amount: '17306 KMF',
    image: require('../assets/merchant1.png'),
  },
  
];

const Merchant = () => {

     const renderItem = ({ item }) => (
  <View style={styles.item}>
    <Image source={item.image} style={styles.itemImage} />
    <View style={styles.itemDetails}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.date}>Paid on {item.date}</Text>
    </View>
    <Text style={styles.amount}>{item.amount}</Text>
  </View>
);


  return (
     <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Merchants</Text>
        <Image source={require('../assets/merchant.jpg')} style={styles.logo} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <TextInput placeholder="Search for a Merchant" style={styles.searchInput} />
        <Icon name="search" size={18} color="#999" style={styles.searchIcon} />
      </View>

      {/* Merchant List */}
      <FlatList
        data={merchants}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 80 }}
      />

    </View>
  )
}

export default Merchant

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '8%',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#A20101',fontFamily:'Montserrat',fontStyle:'normal' },
  logo: { width: '10%', height: '80%', resizeMode: 'contain' },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginVertical: 16,
  },
  searchInput: { flex: 1, height: 40,width:'auto' },
  searchIcon: { marginLeft: 8 },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  itemImage: {
  width: 30,
  height: 30,
  borderRadius: 6,
  marginRight: 12,
  resizeMode: 'contain',
},
  itemDetails: { flex: 1 },
  name: { fontSize: 14, fontWeight: '500',color:'#828181',fontFamily:'Montserrat',fontStyle:'normal' },
  date: { fontSize: 8, color: '#828181',fontWeight: '400',fontFamily:'Montserrat',fontStyle:'normal'},
  amount: { fontSize: 14, fontWeight: '500',fontFamily:'Montserrat',fontStyle:'normal',color: '#828181' },

 
  
});
