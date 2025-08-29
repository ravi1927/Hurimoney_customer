import React from 'react';
import { View, Text, StyleSheet, Image, FlatList } from 'react-native';


const transfers = [
  {
    id: '1',
    name: 'Mix',
    country: 'Tanzania',
    logo: require('../assets/international1.png'),
  },
  {
    id: '2',
    name: '2go',
    country: 'Nigeria',
    logo: require('../assets/international2.png'),
  },
  {
    id: '3',
    name: 'Waplog',
    country: 'Africa',
    logo: require('../assets/international3.png'),
  },
  {
    id: '4',
    name: 'Sendwave',
    country: 'Kenya\nGhana\nTanzania',
    logo: require('../assets/international4.png'),
  },


  {
  id: '5',
  name: 'Cashback & Offers',
  country: 'Enjoy upto 100% cashback',
  
},
];

const International = () => {
    const renderItem = ({ item }) => {
  if (item.id === '5') {
    // Special layout for Cashback card
    return (
      <View style={styles.cashbackCard}>
        <Text style={styles.cashbackTitle}>{item.name}</Text>
        <Text style={styles.cashbackSubtitle}>{item.country}</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Image source={item.logo} style={styles.logo} />
      <View style={styles.textContainer}>
        <Text style={styles.country}>{item.country}</Text>
      </View>
    </View>
  );
};
  return (
     <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>International transfers</Text>
        <Image source={require('../assets/merchant.jpg')} style={styles.topLogo} />
      </View>
      <FlatList
        data={transfers}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  )
}

export default International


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
  marginBottom: '10%',
  marginTop:'5%'
},
topLogo: {
  width: '10%',
  height: '70%',
  resizeMode: 'contain',
},
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'crimson',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 17,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  logo: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    marginRight: 12,
  },
  textContainer: {
  flex: 1,
  alignItems: 'flex-end',
  
},
  country: {
    paddingTop:'10%',
    fontSize: 14,
    color: '#343434',
    flex: 1,
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight:'600'
  },

  cashbackCard: {
  backgroundColor: '#FFF',
  borderRadius: 12,
  padding: 16,
  marginBottom: 17,
  justifyContent: 'center',
  alignItems: 'center',
  elevation: 3,
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowRadius: 3,
  shadowOffset: { width: 0, height: 1 },
},

cashbackTitle: {
  fontSize: 14,
  fontWeight: '600',
  color: '#343434',
  fontFamily: 'Montserrat',
  marginBottom: 4,
},

cashbackSubtitle: {
  fontSize: 12,
  color: '#979797',
  textAlign: 'center',
  fontFamily: 'Montserrat',
  fontWeight: '500',
},
});
