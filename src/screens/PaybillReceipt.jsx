import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const PaybillReceipt = () => {
    const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={require('../assets/backarrow.png')} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Electricity Bill</Text>
        <Image source={require('../assets/merchant.jpg')} style={styles.topLogo} />
      </View>

      {/* Main Card */}
      <View style={styles.card}>
        <Image source={require('../assets/paybills1.png')} style={styles.billLogo} />
        <Text style={styles.subtitle}>Electricity bill for the month of July 2025</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>Zanele Okonkwo</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>403 East 4th Street,{'\n'}Santa Ana</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone number</Text>
          <Text style={styles.value}>+269 34 98765</Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.infoRow}>
          <Text style={styles.totalLabel}>TOTAL</Text>
          <Text style={styles.totalAmount}>128 <Text style={styles.kmf}>KMF</Text></Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Payment Mode</Text>
          <Text style={styles.value}>Visa Card ending 4422</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Transaction ID</Text>
          <Text style={styles.value}>TXN9756ABQX2941</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Payment Date</Text>
          <Text style={styles.value}>10.07.2025</Text>
        </View>
    
    <View style={styles.dottedLine} />

        <View style={{flexDirection:'row',gap:'9%',justifyContent: 'flex-end',marginTop:'5%'}}>
            <View><Image source={require('../assets/download.png')} /></View>
            <View><Image source={require('../assets/share.png')} /></View>
        </View>
      </View>

      {/* Bottom Buttons */}
      <TouchableOpacity style={styles.closeButton} onPress={()=>navigation.navigate('HomeMain')}>
        <Text style={styles.closeText}>Close</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={()=>navigation.navigate('Paybills')}>
        <Text style={styles.makeAnother}>Make another payment</Text>
      </TouchableOpacity>

      
    </View>
  )
}

export default PaybillReceipt

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefeff',
    alignItems: 'center',
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    marginBottom: 30,
  },
  backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'crimson',
    flex: 1,
  },
  topLogo: {
    width: 35,
    height: 35,
    resizeMode: 'contain',
  },
  card: {
    backgroundColor: '#fff',
    width: '90%',
    borderRadius: 16,
    padding: 20,
    elevation: 5,
  },
  billLogo: {
    width: 40,
    height: 40,
    alignSelf: 'center',
    resizeMode: 'contain',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 13,
    color: '#444',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  label: {
    fontSize: 13,
    color: '#444',
  },
  value: {
    fontSize: 13,
    color: '#333',
    textAlign: 'right',
  },
  separator: {
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#A20101',
  },
  kmf: {
    fontSize: 12,
    color: '#A20101',
  },
  closeButton: {
    backgroundColor: '#A20101',
    paddingVertical: 14,
    width: '85%',
    borderRadius: 10,
    alignItems: 'center',
    marginTop: '30%',
    elevation: 4,
  },
  closeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  makeAnother: {
    color: '#A20101',
    fontSize: 14,
    marginTop: '5%',
    fontWeight: '500',
  },
  bottomMenu: {
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
  },
  qrIcon: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
  },
  dottedLine: {
  borderBottomWidth: 1,
  borderStyle: 'dotted',
  borderColor: '#ccc',
  marginVertical: 16,
},
});
