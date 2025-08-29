import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
const TopupConfirmScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [modalVisible, setModalVisible] = useState(false);

   const Handleproceed = () => {
    setModalVisible(true);
  };

  const Modalpress = () =>{
    setModalVisible(false);
    navigation.navigate('TopupPin')
  }

  const { price = 200, validity = '30 days', desc = 'Data - 30GB' } = route.params || {};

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
        <Text style={styles.userName}>Nawamafziaan Bushaqar</Text>
        <Text style={styles.userNumber}>+269 32 26258</Text>
      </View>

      {/* Top-up Amount */}
      <View style={styles.amountSection}>
        <Text style={styles.topupLabel}>Top-up amount</Text>
        <Text style={styles.amountValue}>{price}</Text>
        <Text style={styles.amountCurrency}>KMF</Text>
      </View>

      {/* Plan Details */}
      <View style={styles.detailRow}>
        <View style={styles.detailItem}>
          <Text style={styles.detailValue}>{validity.split(' ')[0]}</Text>
          <Text style={styles.detailLabel}>Validity</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailValue}>{desc.match(/\d+GB/)?.[0] || '0GB'}</Text>
          <Text style={styles.detailLabel}>Data</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailValue}>0</Text>
          <Text style={styles.detailLabel}>Voice Calls</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailValue}>0</Text>
          <Text style={styles.detailLabel}>Charges</Text>
        </View>
      </View>

      {/* Change Plan */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.changePlan}>Change plan</Text>
      </TouchableOpacity>

      {/* Confirm Button */}
      


     <View style={styles.buttonWrapper}>
             <TouchableOpacity style={styles.proceedButton} onPress={Handleproceed}>
               <LinearGradient
                 colors={['#730101', '#A20101']}
                 style={styles.gradient}
                 start={{ x: 0, y: 0 }}
                 end={{ x: 1, y: 0 }}
               >
                 <Text style={styles.proceedText}>Confirm</Text>
               </LinearGradient>
             </TouchableOpacity>
           </View>

      {/* Promo Image */}
      <Image
        source={require('../assets/banner.png')} // Replace with your banner asset
        style={styles.banner}
      />


<Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Payment</Text>
              <TouchableOpacity>
                <Text style={styles.modalAdd}>Add</Text>
              </TouchableOpacity>
            </View>

            {/* Account List */}
            <TouchableOpacity style={styles.accountRow}>
              <View style={styles.accountText}>
                <Text style={styles.accountName}>My Wallet</Text>
                <Text style={styles.accountSub}>Zuberimangwi</Text>
              </View>
              <Icon name="radio-button-on" size={22} color="#A20101" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.accountRow}>
              <View style={styles.accountText}>
                <Text style={styles.accountName}>Visa Credit Card</Text>
                <Text style={styles.accountSub}>4367 XXXX XXXX 3258</Text>
              </View>
              <Icon name="radio-button-off" size={22} color="#A20101" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.accountRow}>
              <View style={styles.accountText}>
                <Text style={styles.accountName}>Visa Credit Card</Text>
                <Text style={styles.accountSub}>4866 XXXX XXXX 4422</Text>
              </View>
              <Icon name="radio-button-off" size={22} color="#A20101" />
            </TouchableOpacity>

            {/* Modal Proceed Button */}
            <TouchableOpacity style={styles.modalButton} onPress={Modalpress}>
              <LinearGradient
                colors={['#730101', '#A20101']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.modalGradient}
              >
                <Text style={styles.modalButtonText}>Proceed</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>



    </View>
  );
};

export default TopupConfirmScreen;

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
  amountSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  topupLabel: {
    fontSize: 11,
    color: '#212121',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight: '500',
  },
  amountValue: {
    fontSize: 36,
    color: '#A30000',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight: '700',
  },
  amountCurrency: {
    fontSize: 14,
    color: '#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  detailValue: {
    fontSize: 30,
    color: '#828181',
    fontWeight: '400',
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
  detailLabel: {
    fontSize: 12,
    color: '#828181',
    marginBottom:'40%'
  },
  changePlan: {
    textAlign: 'center',
    color: '#A30000',
    fontWeight: '600',
    marginVertical: 20,
    marginBottom:'10%'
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
  banner: {
    width: '100%',
    height: '18%',
    resizeMode: 'cover',
    borderRadius: 8,
  },



  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalCard: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 10,
    maxHeight: '80%',
    justifyContent: 'flex-start',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    color: '#A20101',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Montserrat',
  },
  modalAdd: {
    color: '#A20101',
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'Montserrat',
  },
  accountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 12,
  },
  accountText: {
    flexDirection: 'column',
  },
  accountName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    fontFamily: 'Montserrat',
  },
  accountSub: {
    fontSize: 12,
    color: '#666',
    fontFamily: 'Montserrat',
  },
  modalButton: {
    marginTop: 25,
    borderRadius: 10,
    overflow: 'hidden',
  },
  modalGradient: {
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Montserrat',
  },
});
