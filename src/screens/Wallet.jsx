import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ScrollView 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const transactions = [
  { id: '1', phone: '+269 582 3225', amount: '600 KMF', date: '18 June 2025, 10:35am' },
  { id: '2', phone: '+269 582 1891', amount: '520 KMF', date: '18 June 2025, 10:35am' },
  { id: '3', phone: '+269 582 1975', amount: '100 KMF', date: '18 June 2025, 10:35am' },
  { id: '4', phone: '+269 582 2022', amount: '860 KMF', date: '18 June 2025, 10:35am' },
  { id: '5', phone: '+269 582 2022', amount: '5700 KMF', date: '18 June 2025, 10:35am' },
];

const { width,height } = Dimensions.get('window');


const cardImages = [
  require('../assets/Walletcard1.png'),
  require('../assets/Walletcard2.png'),
  
];



const Wallet = () => {

     const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState('Wallet');

    const renderItem = ({ item }) => (
    <View style={styles.transactionItem}>
      {/* <Icon name="arrow-up-right" size={20} color="#888" /> */}
      <Image source={require('../assets/homearrow.png')} style={{ marginRight: 15,width:'5%' }}/>
      <View style={{ marginLeft: 10, flex: 1 }}>
        <Text style={styles.transactionText}>Transferred to</Text>
        <Text style={styles.transactionPhone}>{item.phone}</Text>
        <Text style={styles.transactionDate}>{item.date}</Text>
      </View>
      <Text style={styles.amount}>{item.amount}</Text>
    </View>
  );


  return (
      <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Wallet</Text>
        <Image source={require('../assets/merchant.jpg')} style={styles.headerIcon} />
      </View>

      {/* Tabs */}
     <View style={styles.tabs}>
  <TouchableOpacity
    style={[styles.tabButton, activeTab === 'Wallet' ? styles.activeTab : styles.inactiveTab]}
    onPress={() => setActiveTab('Wallet')}
  >
    <Text style={activeTab === 'Wallet' ? styles.activeTabText : styles.inactiveTabText}>Wallet</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[styles.tabButton, activeTab === 'Cards' ? styles.activeTab : styles.inactiveTab]}
    onPress={() => setActiveTab('Cards')}
  >
    <Text style={activeTab === 'Cards' ? styles.activeTabText : styles.inactiveTabText}>Cards</Text>
  </TouchableOpacity>
</View>

      {/* Content */}
      {activeTab === 'Wallet' ? (
        <>
          {/* Wallet Card */}
          <View style={styles.cardWrapper}>
            <Image source={require('../assets/card1.png')} style={styles.cardImage} resizeMode="cover" />
            <View style={styles.cardOverlay}>
              <View style={styles.cardTopRow}>
                <Image source={require('../assets/mywallet.png')} style={styles.walletIcon} />
                <Text style={styles.walletLabel}>My Wallet</Text>
                <Image source={require('../assets/qr.png')}  style={[styles.qrIcon, { tintColor: '#03224C' }]} />
              </View>
              <View style={styles.balanceSection}>
                <Text style={styles.balanceAmount}>14,260 <Text style={styles.currency}>KMF</Text></Text>
                <Text style={styles.balanceDate}>as on 26 June 2025, 11:35pm</Text>
              </View>
            </View>
          </View>

          {/* Generate QR */}
          <TouchableOpacity onPress={() => navigation.navigate('Generateqr')}>
            <Text style={styles.generateQR}>Generate custom QR</Text>
          </TouchableOpacity>

          {/* Transactions */}
          <Text style={styles.recentTitle}>Recent transactions</Text>
          <FlatList
            data={transactions}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 120 }}
          />
        </>
      ) : (
        <>
         <ScrollView contentContainerStyle={styles.cardcontainer}>
      {cardImages.map((image, index) => (
          <TouchableOpacity
    
    onPress={() => navigation.navigate('Cardlist')}
  >
        <Image
          key={index}
          source={image}
          style={styles.card}
          resizeMode="cover"
        /></TouchableOpacity>
      ))}
    </ScrollView>
        </>
      )}
    </View>
  )
}

export default Wallet



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#A20101',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  headerIcon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  tabs: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom:'10%'
  },
  activeTab: {
    flex: 1,
    backgroundColor: '#fff',
    borderColor: '#A20101',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  activeTabText: {
    color: '#A20101',
    fontWeight: '700',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontSize:16
  },
  inactiveTab: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    marginLeft: 10,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  inactiveTabText: {
    color: '#818181',
  },
  cardWrapper: {
    // borderRadius: 16,
    // overflow: 'hidden',
    // width: width - 40,
    // height: '60%',
    // marginRight: 12,

    borderRadius: 16,
  overflow: 'hidden',
  width: width - 40,
  height: 220, 
  marginRight: 12,
  
  },

  cardImage: {
    width: '100%',
    height: '100%',
  },


  cardOverlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  padding: 20,
  justifyContent: 'space-between',
},

cardTopRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
},

walletIcon: {
  width: 24,
  height: 24,
},

walletLabel: {
  fontSize: 16,
  fontWeight: '600',
  color: '#03224C',
  marginLeft: 8,
  flex: 1,
},

qrIcon: {
  width: 28,
  height: 28,
},

balanceSection: {
  position: 'absolute',
  bottom: 30,
  left: 20,
},

balanceAmount: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#03224C',
},

currency: {
  fontSize: 16,
  fontWeight: '500',
},

balanceDate: {
  fontSize: 12,
  color: '#666',
  marginTop: 4,
},

  generateQR: {
    marginTop: 15,
    color: '#A20101',
    fontWeight: '500',
    textAlign: 'center',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontSize:11
  },
  recentTitle: {
    marginTop: 20,
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 10,
    color:'#03224C',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  transactionText: {
    fontSize: 8,
    color: '#999',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight:'400'
  },
  transactionPhone: {
    fontSize: 14,
    color:'#828181',
    fontWeight:'500',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  transactionDate: {
    fontSize: 8,
    color: '#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight:'400'
  },
  amount: {
    fontWeight: '500',
    fontSize: 12,
    color: '#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },

  cardcontainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  card: {
    width: width - 40,
    height: 220,
    borderRadius: 16,
    marginBottom: 20,
  },
  
  
});
