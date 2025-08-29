import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

const TransferDetails = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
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

      {/* Recipient Info */}
      <View style={styles.userInfo}>
        <Text style={styles.name}>Zuberi Mwangi</Text>
        <Text style={styles.phone}>+269 32 26258</Text>
      </View>

      {/* Illustration */}
      <View style={styles.imageWrapper}>
        <Image
          source={require('../assets/transfer1.jpg')}
          style={styles.transferImage}
          resizeMode="contain"
        />
      </View>

      {/* Proceed Button */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.proceedButton} onPress={()=> navigation.navigate('Transfermoney')}>
          <LinearGradient
            colors={['#730101', '#A20101']}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.proceedText}>Proceed</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      
    </SafeAreaView>
  );
};

export default TransferDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingTop: 20,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingBottom: '2%',
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#A20101',
    marginLeft: 10,
    fontFamily: 'Montserrat',
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  userInfo: {
    alignItems: 'center',
    marginTop: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#A20101',
    fontFamily: 'Montserrat',
  },
  phone: {
    fontSize: 16,
    color: '#818181',
    fontFamily: 'Montserrat',
    fontWeight:'500',
    fontStyle:'normal',
    marginTop: 2,
  },
  imageWrapper: {
    alignItems: 'center',
    marginTop: 20,
  },
  transferImage: {
    width: '100%',
    height: '50%',
  },
  buttonWrapper: {
    marginTop: '10%',
    alignItems: 'center',
    marginBottom: '20%',
  },
  proceedButton: {
    width: '90%',
    borderRadius: 10,
    overflow: 'hidden',
  },
  gradient: {
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 10,
  },
  proceedText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Montserrat',
    fontStyle:'normal'
  },
 
});
