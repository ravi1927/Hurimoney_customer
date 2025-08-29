import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  FlatList,
  Dimensions,
  StatusBar,
  Platform,
  TouchableOpacity,
  TextInput,
  ScrollView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

const Myqr = () => {
    const navigation = useNavigation();

  const onDownload = () => {
    Alert.alert('Download', 'Implement download logic here.');
  };

  const onShare = () => {
    Alert.alert('Share', 'Implement share logic here.');
  };

  return (
   <View style={styles.container}>
      <StatusBarPlaceholder />

      {/* Card */}
      <View >
        <View style={styles.headerRow}>
  <View style={styles.leftGroup}>
    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backTouchable}>
      <Image
        source={require('../assets/backarrow.png')}
        style={styles.backIcon}
        resizeMode="contain"
      />
    </TouchableOpacity>
    <Text style={styles.title}>My QR code</Text>
  </View>
  <Image source={require('../assets/merchant.jpg')} style={styles.logo} resizeMode="contain" />
</View>

        <Text style={styles.subtitle}>Primary account to receive money</Text>

        {/* QR box */}
        <View style={styles.qrWrapper}>
          <View style={styles.qrInner}>
            {/* Replace the Image below with a real QRCode component when ready */}
            <Image
              source={require('../assets/Sample.png')}
              style={styles.qrImage}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Download / Share row */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={onDownload}>
            <Image
              source={require('../assets/download.png')}
              style={styles.smallIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={onShare}>
            <Image
              source={require('../assets/share.png')}
              style={styles.smallIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Close button */}
      <View style={styles.bottom}>
  <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.9}>
    <LinearGradient
      colors={['#730101', '#A20101']}
      style={styles.closeButtonGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
    >
      <Text style={styles.closeText}>Close</Text>
    </LinearGradient>
  </TouchableOpacity>
</View>
    </View>
  )
}

const StatusBarPlaceholder = () => (
  <View
    style={{
      height: Platform.OS === 'ios' ? 44 : 24,
      backgroundColor: '#fff',
    }}
  />
);

export default Myqr


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF', 
    alignItems: 'center',
    paddingTop: 0,
  },
 
 headerRow: {
  flexDirection: 'row',
  alignItems: 'center', // vertically center arrow+title and logo
  justifyContent: 'space-between',
  paddingHorizontal: 16,
  paddingTop: 14,
  paddingBottom: '24%',
},

leftGroup: {
    flex: 1,
  flexDirection: 'row',
  alignItems: 'center',
},
  backTouchable: {
    padding: 6,
  },
  backIcon: {
    width: 18,
    height: 18,
    tintColor: '#222',
  },
  title: {
    fontSize: 20,
  fontWeight: '700',
  color: '#A20101',
  marginLeft: 6,
  fontFamily: 'Montserrat',
  },
  logo: {
    width: 36,
    height: 36,
    marginLeft: 50,
  },
  subtitle: {
    fontSize: 11,
    color: '#03224C',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
    fontFamily: 'Montserrat',
    fontWeight:'400'
  },
  qrWrapper: {
    backgroundColor: '#000',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrInner: {
    width: 250,
    height: 250,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  qrImage: {
    width: '90%',
    height: '90%',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    marginTop: '5%',
    gap: 12,
    marginBottom:'15%'
  },
  actionBtn: {
    padding: 8,
  },
  smallIcon: {
    width: 20,
    height: 20,
    tintColor: '#444',
  },
  bottom: {
  marginTop: 40,
  width: '100%',
  alignItems: 'center',
},
closeButtonGradient: {
  width: 300,
  borderRadius: 10,
  paddingVertical: 16,
  alignItems: 'center',
  justifyContent: 'center',
},
  closeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Montserrat',
    fontStyle:'normal'
  },
});
