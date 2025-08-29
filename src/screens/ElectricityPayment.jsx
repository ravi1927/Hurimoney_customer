import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
const ElectricityPayment = () => {

    const navigation = useNavigation();
             const [modalVisible, setModalVisible] = useState(false);

             const [selected, setSelected] = useState(2);

             const paymentMethods = [
  { title: 'My Wallet', sub: 'Zuberimangwi' },
  { title: 'Visa Credit Card', sub: '4367 XXXX XXXX 3258' },
  { title: 'Visa Credit Card', sub: '4866 XXXX XXXX 4422', balance: '32,469 KMF' }
];

             const Handleproceed = () =>{
            //navigation.replace('Bottom');
            setModalVisible(true)
          }
    
        const handleModalProceed = () => {
        setModalVisible(false);
        navigation.navigate('Paybillpin')
        };
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require('../assets/backarrow.png')} style={styles.backIcon} />
        <Text style={styles.title}>Electricity Bill</Text>
        <Image source={require('../assets/merchant.jpg')} style={styles.topLogo} />
      </View>

      {/* Card Content */}
      <ScrollView contentContainerStyle={styles.card}>
        {/* Header row inside card */}
        <View style={styles.cardTopRow}>
          <Image source={require('../assets/paybills1.png')} style={styles.billLogo} />
          <Text style={styles.cardTitle}>Electricity bill for the month of July 2025</Text>
        </View>

        {/* Information rows */}
        <View style={styles.infoRow}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.valueRed}>Zanele Okonkwo</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>403 East 4th Street,{"\n"}Santa Ana</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone number</Text>
          <Text style={styles.value}>+269 34 98765</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Subscriber Number</Text>
          <Text style={styles.valueRed}>#2343543</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>From</Text>
          <Text style={styles.value}>01/05/2025</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>To</Text>
          <Text style={styles.value}>01/06/2025</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Due date</Text>
          <Text style={styles.value}>22/06/2025</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Amount</Text>
          <Text style={styles.value}>108</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Tax</Text>
          <Text style={styles.value}>20</Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.infoRow}>
          <Text style={styles.totalLabel}>TOTAL</Text>
          <Text style={styles.totalValue}>128</Text>
        </View>
      </ScrollView>

      {/* Proceed Button */}
      {/* <TouchableOpacity style={styles.proceedButton}>
        <Text style={styles.proceedButtonText}></Text>
      </TouchableOpacity> */}

       <View style={styles.proceedWrapper}>
  <TouchableOpacity style={styles.proceedBtn} onPress={Handleproceed}>
    <LinearGradient
      colors={['#730101', '#A20101']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradientBtn}
    >
      <Text style={styles.proceedText}>Proceed</Text>
    </LinearGradient>
  </TouchableOpacity>
</View>



<Modal
  animationType="fade"
  transparent={true}
  visible={modalVisible}
  onRequestClose={() => setModalVisible(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.paymentModalCard}>
      {/* Header Row */}
      <View style={styles.modalHeader}>
        <Text style={styles.paymentTitle}>Select payment</Text>
        <TouchableOpacity>
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Payment Options */}
      {paymentMethods.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.paymentOption}
          onPress={() => setSelected(index)}
        >
          <View>
            <Text style={styles.methodTitle}>{item.title}</Text>
            <Text style={styles.methodSub}>{item.sub}</Text>
          </View>
          <View style={styles.methodRight}>
            {item.balance && (
              <Text style={styles.balanceText}>Balance{'\n'}{item.balance}</Text>
            )}
            <View style={[
              styles.radioOuter,
              selected === index && styles.radioOuterSelected,
            ]}>
              {selected === index && <View style={styles.radioInner} />}
            </View>
          </View>
        </TouchableOpacity>
      ))}

      {/* Proceed Button */}
      <TouchableOpacity style={styles.modalProceedButton} onPress={handleModalProceed}>
        <LinearGradient
          colors={['#730101', '#A20101']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.modalGradientBtn}
        >
          <Text style={styles.modalProceedText}>Proceed</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  </View>
</Modal>
    </View>
  );
};

export default ElectricityPayment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefeff',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginRight: 10,
  },
  title: {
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
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    marginBottom: 20,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  billLogo: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginRight: 12,
  },
  cardTitle: {
    fontWeight: '600',
    fontSize: 14,
    flex: 1,
    color: '#333',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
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
  valueRed: {
    fontSize: 13,
    color: '#A20101',
    fontWeight: '600',
    textAlign: 'right',
  },
  separator: {
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#A20101',
  },
  proceedWrapper: {
  alignItems: 'center',
  marginBottom: '20%',
},
proceedBtn: {
  width: '100%',
  borderRadius: 12,
  elevation: 5,
},
  gradientBtn: {
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  proceedText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },




  paymentModalCard: {
  backgroundColor: '#fff',
  borderRadius: 16,
  padding: 20,
  width: '80%', // Increase width from default
  maxWidth: 380, // Optional: keeps it neat on tablets
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 8,
  elevation: 10,
},

modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'center',
  alignItems: 'center',
},

modalHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 20,
},

paymentTitle: {
  fontSize: 16,
  fontWeight: '600',
  color: '#A20101',
},

addText: {
  fontSize: 14,
  color: '#A20101',
  fontWeight: '500',
},

paymentOption: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingVertical: 12,
  borderBottomWidth: 1,
  borderBottomColor: '#f1f1f1',
},

methodTitle: {
  fontSize: 14,
  color: '#000',
  fontWeight: '500',
},

methodSub: {
  fontSize: 12,
  color: '#666',
},

methodRight: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
},

balanceText: {
  fontSize: 12,
  color: '#A20101',
  textAlign: 'right',
  marginRight: 8,
},

radioOuter: {
  width: 18,
  height: 18,
  borderRadius: 9,
  borderWidth: 1.5,
  borderColor: '#A20101',
  justifyContent: 'center',
  alignItems: 'center',
},

radioOuterSelected: {
  borderColor: '#A20101',
},

radioInner: {
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: '#A20101',
},

modalProceedButton: {
  marginTop: 20,
},

modalGradientBtn: {
  paddingVertical: 14,
  borderRadius: 10,
  alignItems: 'center',
},

modalProceedText: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '500',
},
});