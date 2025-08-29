import React from 'react';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const bills = [
  {
    id: '1',
    name: 'Electricity bill',
    desc: 'National Electricity Company of Comoros (SONELEC)',
    logo: require('../assets/paybills1.png'),
  },
  {
    id: '2',
    name: 'Water bill',
    desc: 'Pay water bill this month',
    logos: [
      require('../assets/paybills2-1.png'),
      require('../assets/paybills2-2.png'),
      require('../assets/paybill2-4.png'),
      require('../assets/paybills2-3.png'),
    ],
  },
  {
    id: '3',
    name: 'Postpaid Mobile bill',
    desc: 'Pay mobile bill this month',
    logos: [
      require('../assets/paybill2-4.png'),
      require('../assets/paybill2-4.png'),
      require('../assets/paybills3-2.png'),
      require('../assets/paybills3-1.png'),
    ],
  },
  {
    id: '4',
    name: 'Broadband bill',
    desc: 'Pay your internet bill',
    logos: [
      require('../assets/paybill2-4.png'),
      require('../assets/paybills4.png'),
      require('../assets/paybills4-1.png'),
      require('../assets/paybills2-3.png'),
    ],
  },
  {
    id: '5',
    name: 'Cashback & Offers',
    desc: 'Enjoy upto 100% cashback',
    logo: require('../assets/paybills5.png'),
  },
];

const Paybills = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }) => {
    const isWaterBill = item.id === '2';
    const isPostpaidBill = item.id === '3';
    const isBroadbandBill = item.id === '4';
    const isElectricityBill = item.id === '1';

    const cardContent = (
      <View style={styles.card}>
        <View style={styles.textContainer}>
          <Text style={styles.country}>{item.name}</Text>
          <Text style={styles.desc}>{item.desc}</Text>
        </View>

        {/* Electricity bill logo */}
        {isElectricityBill && (
          <Image source={item.logo} style={styles.logo} />
        )}

        {/* Water bill composite logo */}
        {isWaterBill && (
          <View style={styles.compositeWrapper}>
            <Image source={item.logos[2]} style={styles.baseImage} />
            <Image source={item.logos[1]} style={styles.overlayImage} />
            <Image source={item.logos[0]} style={styles.bottomLeftIcon} />
            <Image source={item.logos[3]} style={styles.bottomRightIcon} />
            <View style={styles.payButton}>
              <Text style={styles.payButtonText}>Pay</Text>
            </View>
          </View>
        )}

        {/* Postpaid */}
        {isPostpaidBill && (
          <View style={styles.postpaidContainer}>
            <View style={styles.smallImageWrapper}>
              <Image source={item.logos[1]} style={styles.smallImage} />
              <Image source={item.logos[3]} style={styles.smallImageOverlay} />
            </View>
            <View style={styles.largeImageWrapper}>
              <Image source={item.logos[0]} style={styles.largeImage} />
              <Image source={item.logos[2]} style={styles.overlayInsideLarge} />
              <TouchableOpacity style={styles.payButtonPostpaid}>
                <Text style={styles.payButtonText}>Pay</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Broadband */}
        {isBroadbandBill && (
          <View style={styles.broadbandContainer}>
            <View style={styles.broadbandSmallWrapper}>
              <Image source={item.logos[1]} style={styles.broadbandSmallImage} />
              <Image source={item.logos[3]} style={styles.broadbandOverlaySmall} />
            </View>
            <View style={styles.broadbandLargeWrapper}>
              <Image source={item.logos[0]} style={styles.broadbandLargeImage} />
              <Image source={item.logos[2]} style={styles.broadbandOverlayLarge} />
              <TouchableOpacity style={styles.broadbandPayButton}>
                <Text style={styles.payButtonText}>Pay</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Cashback default logo */}
        {!isWaterBill && !isPostpaidBill && !isBroadbandBill && !isElectricityBill && (
          <Image source={item.logo} style={styles.logo} />
        )}
      </View>
    );

    return isElectricityBill ? (
      <TouchableOpacity onPress={() => navigation.navigate('ElectricityBillScreen')}>
        {cardContent}
      </TouchableOpacity>
    ) : (
      cardContent
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pay Bills</Text>
        <Image source={require('../assets/merchant.jpg')} style={styles.topLogo} />
      </View>

      <FlatList
        data={bills}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default Paybills;

// StyleSheet remains unchanged from your last version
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
    marginTop: '5%',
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
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    minHeight: 110,
  },
  textContainer: {
    flex: 1,
  },
  country: {
    fontSize: 14,
    color: '#343434',
    fontFamily: 'Montserrat',
    fontWeight: '600',
  },
  desc: {
    color: '#979797',
    fontFamily: 'Montserrat',
    fontWeight: '500',
  },
  logo: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },

  // Water bill
  compositeWrapper: {
    width: 70,
    height: 70,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  baseImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  overlayImage: {
    width: 25,
    height: 25,
    position: 'absolute',
    top: '20%',
    left: '35%',
    resizeMode: 'contain',
  },
  bottomLeftIcon: {
    width: 18,
    height: 18,
    position: 'absolute',
    bottom: 4,
    left: 2,
    resizeMode: 'contain',
  },
  bottomRightIcon: {
    width: 18,
    height: 18,
    position: 'absolute',
    bottom: 4,
    right: 2,
    resizeMode: 'contain',
  },
  payButton: {
    position: 'absolute',
    bottom: 2,
    alignSelf: 'center',
    backgroundColor: '#A20101',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  payButtonText: {
    color: 'white',
    fontSize: 8,
    fontWeight: '600',
  },

  // Postpaid
  postpaidContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
  },
  largeImageWrapper: {
    width: 70,
    height: 70,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  largeImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  overlayInsideLarge: {
    width: 50,
    height: 50,
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
    resizeMode: 'contain',
  },
  smallImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  payButtonPostpaid: {
    position: 'absolute',
    bottom: 6,
    alignSelf: 'center',
    backgroundColor: '#A20101',
    paddingHorizontal: 4,
    paddingVertical: -1,
    borderRadius: 10,
  },
  smallImageWrapper: {
    width: 40,
    height: 40,
    position: 'relative',
    marginRight: 6,
  },
  smallImageOverlay: {
    position: 'absolute',
    top: 10,
    left: 18,
    width: 15,
    height: 15,
    resizeMode: 'contain',
  },

  // Broadband
  broadbandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
  },
  broadbandSmallWrapper: {
    width: 50,
    height: 50,
    position: 'relative',
    marginRight: 6,
  },
  broadbandSmallImage: {
    width: 60,
    height: 50,
    resizeMode: 'contain',
  },
  broadbandOverlaySmall: {
    position: 'absolute',
    top: 15,
    left: 24,
    width: 15,
    height: 15,
    resizeMode: 'contain',
  },
  broadbandLargeWrapper: {
    width: 70,
    height: 70,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  broadbandLargeImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  broadbandOverlayLarge: {
    width: 30,
    height: 30,
    position: 'absolute',
    top: '50%',
    left: '65%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
    resizeMode: 'contain',
  },
  broadbandPayButton: {
    position: 'absolute',
    bottom: 8,
    alignSelf: 'center',
    backgroundColor: '#A20101',
    paddingHorizontal: 3,
    paddingVertical: -1,
    borderRadius: 10,
  },
});
