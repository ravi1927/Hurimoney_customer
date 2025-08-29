import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  ScrollView,
  ActivityIndicator
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { launchImageLibrary } from 'react-native-image-picker';
import i18n from '../i18n';
import axios from 'axios';
const CreateaccountDocuments = () => {
  const navigation = useNavigation();
    const { t } = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);
const [loading, setLoading] = useState(false);
const idnumber = useSelector((state) => state.user.idNumber);

console.log('idnumber',idnumber)
  // const Handleproceed = () => {
  //   setModalVisible(true)
  // }


   const [fileBase64, setFileBase64] = useState('');
const [fileType, setFileType] = useState('');
const [fileName, setFileName] = useState('');
 
 
const pickDocument = () => {
  launchImageLibrary(
    {
      mediaType: 'mixed',
      selectionLimit: 1,
      includeBase64: true, // ✅ Important for base64
    },
    (response) => {
      if (response.didCancel) {
        console.log('User cancelled');
      } else if (response.errorCode) {
        console.log('Error:', response.errorMessage);
      } else {
        const asset = response.assets[0];
        const fileSizeInKB = asset.fileSize / 1024;
        const allowedTypes = [
          'image/jpeg',
          'image/jpg',
          'image/png',
          'image/svg+xml',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ];
 
        if (!allowedTypes.includes(asset.type)) {
          alert('Invalid file type! Only JPG, PNG, SVG, DOC, DOCX allowed.');
          return;
        }
 
        if (fileSizeInKB > 1000) {
          alert('File exceeds 1000 KB!');
          return;
        }
 
        setFileBase64(asset.base64); // ✅ Get base64 directly
        setFileType(asset.type);
        setFileName(asset.fileName);
 
        console.log('Base64 length:', asset.base64);
      }
    }
  );
 
};
const handleProceed = async () => {
  if (!fileBase64) {
    alert('Please upload a valid file before proceeding.');
    return;
  }
 
  
 
  // Replace with actual user ID
  const payload = {
    "idnumber": idnumber,
    "document": fileBase64,
  };

  setLoading(true);
 
  try {
    const response = await axios.post(
      'https://aptiway.com/hurimoney/customerdoc.php',
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    setLoading(false);
    console.log('API Responsess:', response.data);
    setModalVisible(true);
    navigation.navigate('Createaccountcapture');
  } catch (error) {
    console.error('API Error:', error);
    alert('Upload failed. Try again.');
  }
};
 
 


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Createaccountotp')}>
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
        <Step label={t('Document upload')} />
        <Step label={t('Photo capture')} />
        <Step label={t('Set Secure PIN')} />
      </View>

      <Text style={{color:'#818181',textAlign:'center',fontFamily:'Montserrat',fontSize:18,fontStyle:'normal',fontWeight:'500',marginTop:'2%'}}>{t('Upload Document')}</Text>

      {/* Illustration */}
      <Image
        source={require('../assets/document.jpg')} 
        style={styles.image}
        resizeMode="contain"
      />

      {/* Upload Box */}
      <View style={styles.uploadBox}>
        <Text style={styles.uploadLabel}>{t('Upload Photo or Scan of the ID Document')}</Text>
        <View style={styles.uploadInput}>
  {/* File Name Text (left side) */}
  <Text style={styles.fileNameText}>
    {fileName ? fileName : t('Choose a file')}
  </Text>

  {/* Paperclip Icon (right side) */}
  <TouchableOpacity onPress={pickDocument} style={styles.paperclipIcon}>
    <Icon name="paperclip" size={18} color="#888" />
  </TouchableOpacity>
</View>
        <Text style={styles.fileNote}>{t('Max size')} <Text style={{ color: '#818181',fontFamily:'Montserrat',fontStyle:'normal',fontSize:11 }}>{t('600 kb')}</Text></Text>
      </View>

     

      
 {!modalVisible && (
<TouchableOpacity onPress={handleProceed} style={styles.proceedBtn} disabled={loading}>
            <LinearGradient
                colors={['#730101', '#A20101']} 
                style={[styles.button, { paddingVertical: '5%', paddingHorizontal: '30%', borderRadius: 8 }]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                
              >
                 {loading ? (
                                              <ActivityIndicator size="small" color="#fff" /> // ✅ Loader inside button
                                            ) : (
                <Text style={styles.proceedBtnText}>{t('Proceed')}</Text>
                )}
              </LinearGradient>
              </TouchableOpacity>
 )}
      


</ScrollView>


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
            <Text style={styles.modalSubtitle}>{t('Document has been successfully uploaded')}</Text>
      
           {/* <Image source={require('../assets/sucessmodal.jpg')} style={styles.logo} /> */}
      
            {/* Proceed Button */}
            <TouchableOpacity
  onPress={() => {
    setModalVisible(false);
    navigation.navigate('Createaccountcapture');
  }}
  style={styles.modalButtonWrapper}   // shadow container
>
  <LinearGradient
    colors={['#730101', '#A20101']}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    style={styles.modalButton}
  >
    <Text style={styles.modalButtonText}>{t('Proceed')}</Text>
  </LinearGradient>
</TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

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



export default CreateaccountDocuments;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
    paddingLeft:20,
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
   marginRight: '21%',
    color: '#A20101',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  steps: {
    marginVertical: 10,
    color:'#212121',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontSize:11,
    fontWeight:'500'
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  logoimage: {
    height: 27,
    alignSelf: 'center',
    marginVertical: 20,
  },
  image:{
     width: 238,
  height: 201,
  alignSelf: 'center',   // ✅ centers the image horizontally
  marginVertical: 20 
  },
  uploadBox: {
    marginBottom: 10,
  },
  uploadLabel: {
    textAlign: 'center',
    fontSize: 11,
    marginBottom: 10,
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight:500,
    lineHeight:12
  },
 uploadInput: {
  borderWidth: 1,
  borderColor: '#818181',
  borderRadius:12,
  backgroundColor:'#F5F5F5',
  height: 50,
  flexDirection: 'row',
  justifyContent:'space-between',
  alignItems: 'center',
  paddingHorizontal: '5%',
  width: '80%',             
  alignSelf: 'center',       
},

fileNameText: {
  flex: 1,
  color: '#333',
  fontSize: 12,
  marginRight: 10,
  fontFamily: 'Montserrat',
  padding: 8,
},
paperclipIcon: {
  position: 'absolute',
  right: 15,              
  top: '50%',
  transform: [{ translateY: -9 }], 
},
  fileNote: {
    fontSize: 12,
    color: '#818181',
    padding:15,
    marginLeft:'10%',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  uploadButton: {
    color: '#A30000',
    fontWeight: '450',
    fontSize: 25,
    textAlign: 'center',
    padding:10
  },
  proceedBtn: {
     alignSelf: 'center',
  marginTop: 20,
  borderRadius: 8,
  overflow: 'hidden',

  shadowOpacity: 0.2,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 3 },
  boxShadow:'0 4px 8px 0 rgba(0, 0, 0, 0.25)'
  
  },
  proceedBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
    fontFamily:'Montserrat',
    fontStyle:'normal'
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
  backgroundColor: '#3B82F6', // blue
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
  fontStyle:'normal',
  fontWeight: '500',
},
modalButtonWrapper: {
  
  
  
  shadowOffset: { width: 0, height: 3 },
  elevation: 5, // for Android shadow
  borderRadius: 8,
  overflow: 'visible', 


  shadowOpacity: 0.2, 
  shadowRadius: 5, 
  shadowOffset: { width: 0, height: 3 }, 
  boxShadow:'0 4px 8px 0 rgba(0, 0, 0, 0.25)'
},

modalButton: {
  paddingVertical: 19,
  borderRadius: 8,
  width: 250,
  alignItems: 'center',
  justifyContent: 'center',
},

modalButtonText: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '600',
  textAlign: 'center',
  fontFamily: 'Montserrat',
},


successImage: {
  width: 190,
  height: 150,
  resizeMode: 'contain',
  marginBottom: 20,
}
});
