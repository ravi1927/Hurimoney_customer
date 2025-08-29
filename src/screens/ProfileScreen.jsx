import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Linking,
  Alert,
  Modal,
  Pressable
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { WebView } from 'react-native-webview'; 

const ProfileScreen = () => {
  const navigation = useNavigation();
  const phone = useSelector((state) => state.user.phone);
  const [profiledata, SetProfiledata] = useState([]);
  const [docVisible, setDocVisible] = useState(false); // modal state

  useEffect(() => {
    axios
      .post("https://aptiway.com/hurimoney/Profile.php", {
        phone: `+269${phone}`
      })
      .then((response) => {
        const data = response?.data;
        if (data?.statusCode === 200) {
          SetProfiledata(response.data?.profileData ?? []);
        }
      })
      .catch(() => {});
  }, [phone]);

  const docUrl = profiledata?.[0]?.docimage 
    ? `https://aptiway.com/hurimoney/${profiledata[0].docimage}` 
    : null;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image source={require('../assets/arrow.png')} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>My Profile</Text>
            <TouchableOpacity style={styles.editWrapper}>
              <Icon name="edit" size={20} color="#818181" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity>
            <Image source={require('../assets/merchant.jpg')} style={styles.merchantImage} />
          </TouchableOpacity>
        </View>

        {/* Profile Info */}
        <View style={styles.profileContainer}>
          <Image
            source={{ uri: `https://aptiway.com/hurimoney/${profiledata[0]?.image}` }}
            style={styles.profileImage}
          />
          <Text style={styles.name}>
            {profiledata.length > 0 ? profiledata[0]?.fullname : "Loading..."}
          </Text>
          <View style={styles.divider} />
        </View>

        {/* Details */}
        <View style={styles.detailSection}>
          <DetailItem label="Account number" value={profiledata[0]?.phone ?? "Loading..."} />
          <DetailItem label="Phone number" value={profiledata[0]?.phone ?? "Loading..."} />
          <DetailItem label="NIN number" value={profiledata[0]?.idnumber ?? "Loading..."} />
          <DetailItem label="Email ID" value={profiledata[0]?.email_id ?? "Loading..."} />
          <DetailItem label="Expiry Date" value={profiledata[0]?.expirydate ?? "Loading..."} />
          <DetailItem label="Address" value={profiledata[0]?.address ?? "Loading..."} />
          <DetailItem label="Preferred language" value="English" />

          {/* My Documents */}
          <DetailItem
            label="My Documents"
            value="ID Card"
            icon="file"
            onPress={() => {
              if (docUrl) {
                setDocVisible(true); // show modal
              }
            }}
          />
        </View>
      </ScrollView>

      {/* Modal Preview */}
      <Modal
        visible={docVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setDocVisible(false)}
      >
        <View style={styles.modalContainer}>
          <Pressable style={styles.closeBtn} onPress={() => setDocVisible(false)}>
            <Text style={styles.closeText}>✕</Text>
          </Pressable>

          {docUrl?.endsWith('.pdf') ? (
            // PDF inside WebView
            <WebView source={{ uri: docUrl }} style={{ flex: 1 }} />
          ) : (
            // Image preview
            <Image source={{ uri: docUrl }} style={styles.docImage} resizeMode="contain" />
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const DetailItem = ({ label, value, icon, onPress }) => (
  <TouchableOpacity 
    style={styles.detailItem} 
    disabled={!onPress} 
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Text style={styles.detailLabel}>{label}</Text>
    <View style={styles.detailValueRow}>
      <Text style={styles.detailValue}>{value}</Text>
      {icon && <Icon name={icon} size={16} color="#888" style={{ marginLeft: 5 }} />}
    </View>
  </TouchableOpacity>
);

export default ProfileScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  contentContainer: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    
    alignItems: 'center',
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    color: '#A20101',
    fontWeight: '600',
    marginLeft: 10,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  merchantImage:{
    width:35,
    height:24
  },
  editWrapper: {
    marginLeft: 12, // space between title and edit icon
  },
  avatarRight: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#A20101',
    marginBottom: 4,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E8E8',
    alignSelf: 'stretch',
    marginTop: 8,
  },
  balanceLabel: {
    fontSize: 12,
    color: '#999',
  },
  balance: {
    fontSize: 16,
    color: '#000',
    marginTop: 2,
    fontWeight: '600',
  },
  detailSection: {
    marginTop: 10,

  },
  detailItem: {
    marginBottom: 20,
  },
  detailLabel: {
    fontSize: 10,
    color: '#818181',
    marginBottom: 4,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  detailValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontSize:16,
    color:'#818181'
  },
  detailValue: {
    fontSize: 16,
    color: '#818181',
    fontWeight: '500',
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
  modalContainer: { flex: 1, backgroundColor: '#000' },
  closeBtn: { position: 'absolute', top: 40, right: 20, zIndex: 1 },
  closeText: { color: '#fff', fontSize: 22 },
  docImage: { flex: 1, width: '100%', height: '100%' },
});
