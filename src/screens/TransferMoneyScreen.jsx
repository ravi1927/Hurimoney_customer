import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';




const sampleData = [
  { id: '1', phone: '+269 32 04567', date: '18 June 2025', amount: '200KMF' },
  { id: '2', phone: '+269 32 05007', date: '18 June 2025', amount: '100KMF' },
  { id: '3', phone: '+269 32 04220', date: '18 June 2025', amount: '50KMF' },
  { id: '4', phone: '+269 32 04888', date: '18 June 2025', amount: '150KMF' },
  { id: '5', phone: '+269 32 25874', date: '18 June 2025', amount: '100KMF' },
  { id: '6', phone: '+269 32 04888', date: '18 June 2025', amount: '200KMF' },
  { id: '7', phone: '+269 32 04567', date: '18 June 2025', amount: '50KMF' },
  { id: '8', phone: '+269 32 05007', date: '18 June 2025', amount: '100KMF' },
];

const TransferMoneyScreen = () => {
    const navigation = useNavigation();

    const renderItem = ({ item }) => (
  <TouchableOpacity
    onPress={() => navigation.navigate('TransferDetails', { item })}
    style={styles.listItem}
  >
    <View style={styles.userRow}>
      <Icon name="user-circle" size={40} color="#ccc" style={styles.userIcon} />
      <View style={{ marginLeft: 10 }}>
        <Text style={styles.phone}>{item.phone}</Text>
        <Text style={styles.date}>Received on {item.date}</Text>
      </View>
    </View>
    <Text style={styles.amount}>{item.amount}</Text>
  </TouchableOpacity>
);


  return (
     <View style={styles.container}>
      {/* Header */}
     <View style={styles.header}>
  <View style={styles.leftGroup}>
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <Image source={require('../assets/backarrow.png')} />
    </TouchableOpacity>
    <Text style={styles.headerTitle}>Transfer Money</Text>
  </View>

  <Image source={require('../assets/merchant.jpg')} style={styles.logo} />
</View>

      {/* Search + Add */}
      <View style={styles.searchRow}>
        <TextInput
          placeholder="Enter phone or account number"
          style={styles.input}
          placeholderTextColor="#888"
        />
        <TouchableOpacity style={styles.addButton}>
          <Icon name="user-plus" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={sampleData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

export default TransferMoneyScreen



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingTop: 20,
  },
  header: {
   flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingTop: 20,
  paddingBottom: '5%',
  },
  leftGroup:{
    flexDirection: 'row',
  alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
  fontWeight: '700',
  color: '#A20101',
  marginLeft: 10, 
  fontFamily: 'Montserrat',
  fontStyle:'normal'
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  input: {
     width: 300, 
  height: 45,
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 10,
  paddingHorizontal: 25,
  fontSize: 14,
  color: '#000',
  marginLeft:'4%',
  fontFamily: 'Montserrat',
  fontStyle:'normal'
  },
  addButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#A30000',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '3%',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phone: {
    fontSize: 14,
    fontWeight: '700',
    color:'#828181',
    fontFamily: 'Montserrat',
  fontStyle:'normal'
  },
  date: {
    fontSize: 8,
    color:'#828181',
    fontFamily: 'Montserrat',
  fontStyle:'normal'

  },
  amount: {
    fontWeight: '500',
    color: '#828181',
    fontSize: 8,
    fontFamily: 'Montserrat',
  fontStyle:'normal'
  },
});

