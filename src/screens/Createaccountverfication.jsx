import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

const Createaccountverfication = () => {
   const navigation = useNavigation();
    const { t } = useTranslation();
      const [modalVisible, setModalVisible] = useState(false);

       const Handleproceed = () => {
    setModalVisible(true)
  }

  const Handleclose = () =>{
    setModalVisible(false)
    navigation.navigate('Login')
  }
  return (
     <SafeAreaView style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.navigate('Createaccountpin')}>
              {/* <Icon name="arrow-left" size={22} color="#000" /> */}
              <Image source={require('../assets/arrow.png')} />
            </TouchableOpacity>
            <Text style={styles.title}>{t('Create Account')}</Text>
            <Image source={require('../assets/homecardlogo.png')} 
                    style={styles.logoimage}
                    resizeMode="contain"/>
          </View>
    
          {/* Steps */}
          <View style={styles.steps}>
            <Step label={t('Personal Details')} completed />
            <Step label={t('Phone number Verification')} completed />
            <Step label={t('Document upload')} completed />
            <Step label={t('Photo capture')} completed/>
            <Step label={t('Set Secure PIN')} completed/>
          </View>
    
          {/* Illustration */}
          <Image
            source={require('../assets/verification.jpg')} 
            style={styles.image}
            resizeMode="contain"
          />
    
          
    
          
{!modalVisible && (
 <TouchableOpacity style={styles.proceedBtnverification} onPress={Handleproceed}>
  <LinearGradient
    colors={['#730101', '#A20101']}
    style={styles.gradientButton}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
  >
    <Text style={styles.proceedBtnTextverification}>{t('Proceed for Verification')}</Text>
  </LinearGradient>
</TouchableOpacity>
)}
         
    
    
    
    
    
          <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalCard}>
                <Image source={require('../assets/sucess.png')} style={styles.successImage}/>         
                <Text style={styles.modalTitle}>{t('Success')}</Text>
                <Text style={styles.modalSubtitle}>{t('Application has been successfully sent')} {'\n'} {t('for Validation')}</Text>

                <Text style={styles.modalSub_subtitle}>{t('Account is excepted to be activated in')} {'\n'} 24 hours</Text>

                    <TouchableOpacity style={styles.modalButton} onPress={Handleclose}>
  <LinearGradient
    colors={['#730101', '#A20101']}
    style={styles.modalGradientButton}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
  >
    <Text style={styles.modalButtonText}>{t('Close')}</Text>
  </LinearGradient>
</TouchableOpacity>
              </View>
            </View>
          </Modal>
        </SafeAreaView>
  )
}

const Step = ({ label, completed }) => (
  <View style={styles.stepRow}>
    <Icon
      name={completed ? 'check-circle' : 'circle-thin'}
      size={16}
      color={completed ? 'green' : '#999'}
      style={{ marginRight: 8 }}
    />
    <Text style={{ color: '#333' }}>{label}</Text>
  </View>
);

export default Createaccountverfication


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 15,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
   justifyContent:'space-between'
  },
  
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginRight: '25%',
    color: '#A20101',
    fontFamily:'Montserrat'
  },
  logoimage:{
    width: 55,
  height: 27,
  },
  steps: {
    marginBottom: 2,
    color:'#212121',
    fontFamily:'Montserrat',
    fontSize:11,
    fontWeight:'500'
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  image: {
    height: '50%',
    alignSelf: 'center',
    marginVertical: 30,
  },
  proceedBtn: {
    alignSelf: 'center', // remove backgroundColor and padding here
  borderRadius: 10,
  marginHorizontal: 25,
  },


  proceedBtnverification: {
     alignSelf: 'center', 
  borderRadius: 10,
  marginHorizontal: 25,
  marginTop:20,
  shadowOpacity: 0.2, shadowRadius: 5, shadowOffset: { width: 0, height: 3 }, boxShadow:'0 4px 8px 0 rgba(0, 0, 0, 0.25)'
  },

  gradientButton: {
  paddingVertical: 22,
  paddingHorizontal: 45,
  borderRadius: 10,
  alignItems: 'center',
  elevation: 5,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
},

  proceedBtnTextverification: {
    color: '#fff',
  fontSize: 14,
  fontWeight: '400',
  textAlign: 'center',
  flexWrap: 'nowrap',
  fontFamily:'Montserrat',
  fontStyle:'normal'
  },


  proceedBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    width: 300,
    elevation: 10,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#A20101',
    marginBottom: 8,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#828181',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
modalButton: {
  borderRadius: 8,
  alignSelf: 'center',
  overflow: 'hidden', // clip gradient nicely
  marginTop: 10,
},

modalGradientButton: {
  width: 250, // set width for proper look
  paddingVertical: 17,
  borderRadius: 8,
  alignItems: 'center',
  justifyContent: 'center',
},

modalButtonText: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '400',
  textAlign: 'center',
  fontFamily:'Montserrat',
    fontStyle:'normal'
},
  modalSub_subtitle:{
    color:'#A20101',
    paddingBottom:'9%',
    textAlign:'center',
    fontSize:12,
    fontStyle:'normal',
    fontWeight:'500',
    lineHeight:18
  },
  successImage: {
  width: 190,
  height: 130,
  resizeMode: 'contain',
  marginBottom: 20,
}
});
