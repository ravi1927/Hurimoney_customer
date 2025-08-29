import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const TopupScreen = () => {
  const navigation = useNavigation();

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

      {/* My Number Card */}
      <View style={styles.myNumberCard}>
        <Image
          source={{ uri: 'https://api.a0.dev/assets/image?text=Z&aspect=1:1&seed=123' }}
          style={styles.avatar}
        />
        <View style={styles.myNumberInfo}>
          <Text style={styles.myNumberLabel}>Top-up my number</Text>
          <Text style={styles.myNumber}>+269 32 02154</Text>
          <Text style={styles.lastRecharge}>Last recharge on 18 June 2025 • 200KMF</Text>
        </View>
      </View>

      {/* Top-up Other Number Input and Button */}
      <View style={styles.topupRow}>
        <TextInput
          placeholder="Enter phone number"
          placeholderTextColor="#999"
          style={styles.input}
          keyboardType="phone-pad"
        />
        <TouchableOpacity style={styles.addButton}>
          <Icon name="user-plus" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Contact List */}
      <ScrollView contentContainerStyle={styles.listContainer}>
  {Array.from({ length: 8 }).map((_, index) => (
    <TouchableOpacity
      key={index}
      style={styles.contactItem}
      onPress={() => navigation.navigate('TopupDetails', {
        phoneNumber: '+269 32 04567',
      })}
    >
      <View style={styles.contactLeft}>
        <Icon name="user-circle" size={40} color="#ccc" style={styles.userIcon} />
        <View style={styles.contactInfo}>
          <Text style={styles.contactNumber}>+269 32 04567</Text>
          <Text style={styles.rechargeDate}>Last recharge on 18 June 2025</Text>
        </View>
      </View>
      <Text style={styles.amount}>390KMF</Text>
    </TouchableOpacity>
  ))}
</ScrollView>
    </View>
  );
};

export default TopupScreen;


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
  myNumberCard: {
    flexDirection: 'row',
    backgroundColor: '#FDECEC',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  myNumberInfo: {
    flex: 1,
  },
  myNumberLabel: {
    fontSize: 14,
    color: '#000',
  },
  myNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#A30000',
  },
  lastRecharge: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  topupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
  flex: 1,
  backgroundColor: '#fff',           // White background for better contrast
  borderRadius: 15,
  paddingHorizontal: 15,
  paddingVertical: 10,
  fontSize: 14,
  color: '#000',
  borderWidth: 1,                    // Add border
  borderColor: '#818181',            // Light gray color (you can change this)
},
  addButton: {
    backgroundColor: '#A30000',
    borderRadius: 30,
    padding: 12,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    paddingBottom: 100,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#EEE',
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userIcon: {
    marginRight: 12,
  },
  contactInfo: {
    justifyContent: 'center',
  },
  contactNumber: {
    fontSize: 14,
    fontWeight: '500',
    color: '#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  rechargeDate: {
    fontSize: 8,
    color: '#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  amount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
});