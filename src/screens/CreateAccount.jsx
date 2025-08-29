import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator
} from 'react-native';
import { CheckBox } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setIdNumber } from '../features/userSlice';
import ToastManager, { Toast } from 'toastify-react-native';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

const CreateAccount = () => {
  const navigation = useNavigation();
    const { t } = useTranslation();
    const dispatch = useDispatch();
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isDatePickerVisible1, setDatePickerVisibility1] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDate1, setSelectedDate1] = useState(null);
  const [agree, setAgree] = useState(false);

  const [fname, setFname] = useState('');
  const [phone, setPhone] = useState('');
  const [idnumber, setIdnumber] = useState(''); 
  const [expirydate, setExpiryDate] = useState('');
  const [dateofbirth,SetDateofbirth]= useState('');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('');

  const [loading, setLoading] = useState(false);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const showDatePicker1 = () => {
    setDatePickerVisibility1(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const hideDatePicker1 = () => {
    setDatePickerVisibility1(false);
  };

 const handleConfirm = (date) => {
  setSelectedDate(date);
  setExpiryDate(moment(date).format('YYYY-MM-DD')); 
  hideDatePicker();
};


  const handleConfirm1 = (date) => {
  setSelectedDate1(date);
  SetDateofbirth(moment(date).format('YYYY-MM-DD')); // ✅ save in dateofbirth
  hideDatePicker1();
};


const nameRegex = /^[A-Za-z\s]+$/; 
const phoneRegex = /^[0-9]+$/; 
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  const Handleproceed = () =>{

    dispatch(setIdNumber(idnumber));

    
    if(!fname){
      Toast.error('Please Enter Full Name');
    }else if(!phone){
      Toast.error('Please Enter Phone Number');
    }else if(!idnumber){
      Toast.error('Please Enter ID Number');
    }else if(!expirydate){
      Toast.error('Please Enter Expiry Date');
    }else if(!dateofbirth){
      Toast.error('Please Enter Date of Birth');
    }else if(!location){
      Toast.error('Please Enter Location');
    }else if (!emailRegex.test(email.trim())){
      Toast.error('Please Enter Email');
    }else if(!agree)
    Toast.error('Please accept the terms and conditions');
    else{
      setLoading(true);
      axios
    .post("https://aptiway.com/hurimoney/Registration.php", 
      { fullname: fname,
        phone: `+269${phone}`,
        idnumber: idnumber,
        expirydate: expirydate,
        dob: dateofbirth,
        address: location,
        email_id: email
      }).then((response) => {
        setLoading(false);
        Toast.success('User Details Submitted Successfully');
      console.log('response',response)
      navigation.navigate('Createaccountotp')
    })
    .catch((err) => {
      setLoading(false);
      console.log("API error:", err);
      Sethomedata([]); // ✅ prevent crash
    });
    }
    
    
  }


  

  return (
     <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header with Back Arrow and Title */}
        <View style={styles.header}>
  <TouchableOpacity onPress={() => navigation.navigate('Login')}>
    {/* <Icon name="arrow-left" size={22} color="#888" style={styles.backIcon} /> */}
    <Image source={require('../assets/arrow.png')} style={styles.backIcon}/>
  </TouchableOpacity>
  <Text style={styles.heading}>{t('Create Account')}</Text>

  <Image source={require('../assets/homecardlogo.png')} 
        style={styles.logo}
        resizeMode="contain"/>
</View>

        {/* Full Name Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('Full Name')}</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.inputWithIcon}
              placeholderTextColor="#888"
              value={fname}
              // onChangeText={setFname}
               onChangeText={(text) => {
                // allow only alphabets & spaces
                if (text === '' || nameRegex.test(text)) {
                  setFname(text);
                }
              }}
            />
            <Icon name="user-o" size={20} color="#888" style={styles.iconRight} />
          </View>
        </View>

        {/* Phone Number Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('Phone Number(linked to a mobile account)')}</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.inputWithIcon}
              value={phone}
              maxLength={7}
              placeholderTextColor="#888"
              keyboardType="email-address"
              // onChangeText={setPhone}
                          onChangeText={(text) => {
                // allow only digits
                if (text === '' || phoneRegex.test(text)) {
                  setPhone(text);
                }
              }}
            />
            <Image source={require('../assets/phone.png')} style={styles.iconRight} />
          </View>
        </View>



        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('Id Number')}</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.inputWithIcon}
              value={idnumber}
              placeholderTextColor="#888"
              keyboardType="email-address"
              onChangeText={setIdnumber}
            />
            {/* <Icon name="envelope-o" size={18} color="#888" style={styles.iconRight} /> */}
            <Image source={require('../assets/idcard.png')} style={styles.iconRight} />
          </View>
        </View>


        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('Expiry Date')}</Text>
          <TouchableOpacity style={styles.inputWrapper} onPress={showDatePicker}>
            <Text style={styles.inputWithIcon}>
              {selectedDate ? moment(selectedDate).format('YYYY-MM-DD') : ''}
            </Text>
            <Icon name="calendar" size={20} color="#888" style={styles.iconRight} />
          </TouchableOpacity>
        </View>

        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          value={selectedDate}
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        />


        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('Date of Birth')}</Text>
          <TouchableOpacity style={styles.inputWrapper} onPress={showDatePicker1}>
            <Text style={styles.inputWithIcon}>
              {selectedDate1 ? moment(selectedDate1).format('YYYY-MM-DD') : ''}
            </Text>
            <Icon name="calendar" size={20} color="#888" style={styles.iconRight} />
          </TouchableOpacity>
        </View>

        <DateTimePickerModal
          isVisible={isDatePickerVisible1}
          mode="date"
          value={selectedDate1}
          onConfirm={handleConfirm1}
          onCancel={hideDatePicker1}
        />

        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('Location')}</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.inputWithIcon}
              value={location}
              placeholderTextColor="#888"
              keyboardType="Location"
              onChangeText={setLocation}
            />
            {/* <Icon name="map-marker" size={18} color="#888" style={styles.iconRight} /> */}
            <Image source={require('../assets/location.png')} style={styles.iconRight}  />
          </View>
        </View>


        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('Email')}</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.inputWithIcon}
              value={email}
              placeholderTextColor="#888"
              keyboardType="Email"
              onChangeText={setEmail}
            />
            {/* <Icon name="envelope-open-o" size={18} color="#888" style={styles.iconRight} /> */}

            <Image source={require('../assets/enevelop.png')} style={styles.iconRight}  />
          </View>
        </View>


       <View style={styles.checkboxContainer}>
  <CheckBox
    checked={agree}
    onPress={() => setAgree(!agree)}
    checkedColor="#BEBEBE"       // White tick
    uncheckedColor="#BEBEBE"     // Gray border when unchecked
    containerStyle={styles.checkbox}
    textStyle={{ display: 'none' }} // Hide default label
    iconType="material"
    checkedIcon="check-box"
    uncheckedIcon="check-box-outline-blank"
  />
  <Text style={[styles.checkboxText, agree && styles.checkedText]}>
    {t('I agree to the')}{' '}
    <Text style={styles.linkText} onPress={() => console.log('Terms Clicked')}>
      {t('terms and conditions')}
    </Text>{'\n'}
    {t('to open and operate the mobile account')}
  </Text>
</View>

<View style={{ alignItems: 'center' }}>
  
  <TouchableOpacity style={styles.button} onPress={Handleproceed} disabled={loading}>
          <LinearGradient
            colors={['#730101','#A20101']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientBtn}
          >
            {loading ? (
                              <ActivityIndicator size="small" color="#fff" /> // ✅ Loader inside button
                            ) : (
            <Text style={styles.buttonText}>{t('Proceed')}</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop:-10
  },
  linkText: {
  color: '#0866FF',
  fontFamily:'Montserrat',
  fontSize:14,
  fontStyle:'normal'
},
  scrollContainer: {
    padding: 22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    justifyContent:'space-between'
  },
  backIcon: {
    marginRight: 10,
  },
  heading: {
    fontSize: 20,
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight: '700',
    color: '#A20101',
    marginRight:'33%'
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: '#464646',
    fontWeight:'700',
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
  inputWrapper: {
    flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 12,
  paddingHorizontal: 10,
  height: 47,
  },
  inputWithIcon: {
    flex: 1,
  fontSize: 16,
  paddingVertical: 0,
  color: '#000',
  },
  iconRight: {
     
    // color:'#A6A1A1',
    // width:18,
    // height:18

    width: 22,   // give enough space
  height: 22,
  resizeMode: 'contain',  // keeps full icon visible
  marginLeft: 8,
  },

  checkboxContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  marginVertical: 20,
},
checkbox: {
  padding: 0,
  margin: 0,
  marginRight: 10,
  //backgroundColor: 'transparent',
  borderWidth: 0,
  borderRadius:'50%'
},
checkboxText: {
  fontSize: 14,
  color: '#828181',
  fontFamily:'Montserrat',
  fontStyle:'normal',
  letterSpacing:-0.408
},
button: {
    paddingVertical: 0, 
  borderRadius: 10,
  width: '97%',
  elevation: 5,
  overflow: 'hidden',
    shadowOpacity: 0.2,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 3 },
  boxShadow:'0 4px 8px 0 rgba(0, 0, 0, 0.25)'
  },

  gradientBtn: {
  paddingVertical: 17,
  borderRadius: 10,
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
},
  buttonText: {
    color: '#fff',
    fontWeight: '400',
    fontSize: 14,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  logo: {
//   width: '10%',
//   height: '20%',
  width: 55,
  height: 27,

},
});

export default CreateAccount;
