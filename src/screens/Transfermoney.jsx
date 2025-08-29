import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
  TextInput,
  Modal
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const Transfermoney = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);

  const Handleproceed = () => {
    setModalVisible(true);
  };

  const Modalpress = () =>{
    setModalVisible(false);
    navigation.navigate('TransferPin')
  }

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

      {/* Main Content */}
      <View style={styles.content}>
        <View style={styles.userInfo}>
          <Text style={styles.name}>Zuberi Mwangi</Text>
          <Text style={styles.phone}>+269 32 26258</Text>
        </View>

        <View style={styles.imageWrapper}>
          <Image
            source={require('../assets/transfer1.jpg')}
            style={styles.transferImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Enter the amount to send</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="2800"
              keyboardType="numeric"
              style={styles.amountInput}
              placeholderTextColor="#A20101"
            />
            <Text style={styles.currency}>KMF</Text>
          </View>
        </View>
      </View>

      {/* Proceed Button */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.proceedButton} onPress={Handleproceed}>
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

      {/* Modal */}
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
    </SafeAreaView>
  );
};

export default Transfermoney;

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
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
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
    fontWeight: '500',
    fontStyle: 'normal',
    marginTop: 2,
  },
  imageWrapper: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
    width: '100%',
  },
  transferImage: {
    width: '80%',
    height: 180,
  },
  inputSection: {
    alignItems: 'center',
    marginTop: 10,
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: 'Montserrat',
    fontWeight: '500',
    color: '#828181',
    marginBottom: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 2,
    width: '70%',
    justifyContent: 'space-between',
  },
  amountInput: {
    fontSize: 24,
    fontFamily: 'Montserrat',
    fontWeight: '700',
    color: '#A20101',
    flex: 1,
  },
  currency: {
    fontSize: 16,
    fontFamily: 'Montserrat',
    fontWeight: '600',
    color: '#828181',
    marginLeft: 10,
  },
  buttonWrapper: {
    alignItems: 'center',
    marginBottom: '10%',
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


