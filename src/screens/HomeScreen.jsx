import React, { useEffect, useRef, useState } from 'react';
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
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import axios from 'axios';
const { width,height } = Dimensions.get('window');

const reducedPadding = Platform.OS === 'android'
  ? Math.max((StatusBar.currentHeight || 0) - 10, 0)
  : 0;

const cards = [
  { id: '1', image: require('../assets/card1.png') },
  { id: '2', image: require('../assets/card2.png') },
  { id: '3', image: require('../assets/card3.png') },
];

const HomeScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef();
  const phone = useSelector((state) => state.user.phone);

  // console.log('assadsa', phone)

  const [home,Sethome] = useState([]);
const navigation = useNavigation();
  const onScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / (width - 40));
    setActiveIndex(index);
  };

   const handleServicePress = (label) => {
    switch (label) {
      case 'TransferMoney':
        navigation.navigate('TransferMoney');
        break;
      case 'Topup':
        navigation.navigate('Topup');
        break;
      case 'Paybills':
        navigation.navigate('Paybills');
        break;
      case 'Profile':
        navigation.navigate('Profile');
        break;
    }
  };



  useEffect(() => {

    axios
      .post("https://aptiway.com/hurimoney/home.php", {
        phone: `+269${phone}`
      })
      .then((response) => {
        const data = response?.data;
        console.log('rere',response)
        if (data?.statusCode === 200) {
        Sethome(response?.data)
        } 
      })
      .catch((error) => {
        //Toast.error('Server error. Please try again later.');
        console.error('Login error:', error);
      });

  },[phone])


  // console.log('home',home?.homeData[0]?.fullname)


  const renderCard = ({ item }) => (
  <View style={styles.cardWrapper}>
    <Image source={item.image} style={styles.cardImage} resizeMode="cover" />

    {/* Overlay only on Card 1 */}
    {item.id === '1' && (
      <View style={styles.cardOverlay}>
        {/* Top Row */}
        <View style={styles.cardTopRow}>
          <Image source={require('../assets/mywallet.png')} style={styles.walletIcon} />
          <Text style={styles.walletLabel}>My Wallet</Text>
          <TouchableOpacity onPress={()=>navigation.navigate('Myqr')}><Image source={require('../assets/qr.png')} style={[styles.qrIcon, { tintColor: '#03224C' }]} /></TouchableOpacity>
        </View>

        {/* Balance */}
        <View style={styles.balanceSection}>
          <Text style={styles.balanceAmount}>14,260 <Text style={styles.currency}>KMF</Text></Text>
          <Text style={styles.balanceDate}>as on 26 June 2025, 11:35pm</Text>
        </View>

        
       
      </View>
    )}
  </View>
);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require('../assets/homebackground.jpg')}
        style={styles.header}
        resizeMode="cover"
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View style={styles.userInfoContainer}>
            <TouchableOpacity onPress={()=>navigation.navigate('Profile')}>
            {/* <Image
              source={require('../assets/profile.jpg')}
              style={styles.profileImage}
            /> */}

            <Image
  source={{ uri: `https://aptiway.com/hurimoney/${home?.homeData?.[0]?.image}` }}
  style={styles.profileImage}
/>
            
            
            </TouchableOpacity>
            <View style={styles.userTextContainer}>
              <Text style={styles.welcomeText}>Welcome</Text>
              <Text style={styles.userName}>{home?.homeData?.[0]?.fullname ?? "Loading..."}</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Icon name="bell-o" size={26} color="#fff" style={{ paddingRight: '2%' }} />
          </TouchableOpacity>
        </View>

        {/* Scrollable Card List */}
        <FlatList
          ref={flatListRef}
            data={cards}
            keyExtractor={(item) => item.id}
            renderItem={renderCard}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={onScroll}
            contentContainerStyle={styles.cardList}
                  />

        {/* Dot indicators */}
        <View style={styles.dotsContainer}>
          {cards.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                activeIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>
      </ImageBackground>
       <View style={styles.servicesContainer}>
  <Text style={styles.servicesTitle}>Services</Text>
  <View style={styles.servicesGrid}>
    <View style={styles.serviceItem}>
  <TouchableOpacity onPress={() => handleServicePress('TransferMoney')}>
    <View style={styles.iconWrapper}>
      <Image source={require('../assets/Ellipse.jpg')} style={styles.ellipseImage} />
      <Image source={require('../assets/transfermoney.jpg')} style={styles.centerIcon} />
    </View>
  </TouchableOpacity>
  <Text style={styles.serviceLabel}>Transfer Money</Text>
</View>
    <View style={styles.serviceItem}>
      <TouchableOpacity onPress={() => handleServicePress('Topup')}>
      <Image  source={require('../assets/topup.jpg')}/></TouchableOpacity>
      <Text style={styles.serviceLabel}>Top-up</Text>
    </View>
    <View style={styles.serviceItem}>
      <TouchableOpacity onPress={() => handleServicePress('Paybills')}>
      <Image  source={require('../assets/paybills.jpg')}/></TouchableOpacity>
      <Text style={styles.serviceLabel}>Pay Bills</Text>
    </View>
    <View style={styles.serviceItem}>
      <TouchableOpacity onPress={() => handleServicePress('Profile')}>
      <Image  source={require('../assets/Profile.png')}/></TouchableOpacity>
      <Text style={styles.serviceLabel}>My Accounts</Text>
    </View>
  </View>
</View>




 <View style={styles.transactionsContainer}>
          <Text style={styles.sectionTitle}>Recent transactions</Text>
          <ScrollView
    style={{ maxHeight: height * 0.3 }}  
    contentContainerStyle={{ paddingBottom: 20 }}
    showsVerticalScrollIndicator={false}
  >
          {[
            { phone: '+269 582 3225', amount: '600KMF' },
            { phone: '+269 582 1891', amount: '520KMF' },
            { phone: '+269 582 1975', amount: '100KMF' },
            { phone: '+269 582 2022', amount: '860KMF' },
            { phone: '+269 582 2022', amount: '5700KMF', isLast: true },
          ].map((t, i) => (
            <TransactionItem key={i} phoneNumber={t.phone} date="18 June 2025, 10:16am" amount={t.amount} isLast={t.isLast} />
          ))}
          </ScrollView>
        </View>
    </View>
  );
};

export default HomeScreen;


const TransactionItem = ({ phoneNumber, date, amount, isLast }) => (
  <View style={[styles.transactionItem, isLast && styles.lastTransactionItem]}>
    <View style={styles.transactionLeft}>
      {/* <Icon  size={40} color="#999" style={{ marginRight: 15 }} /> */}
      <Image source={require('../assets/homearrow.png')} style={{ marginRight: 15,width:'15%' }}/>
      <View style={styles.transactionDetails}>
        <Text style={styles.transactionPhone}>{phoneNumber}</Text>
        <Text style={styles.transactionDate}>{date}</Text>
      </View>
    </View>
    <Text style={styles.transactionAmount}>{amount}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    width: '100%',
    height: '60%',
    paddingTop: reducedPadding,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 10,
  },
  userInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userTextContainer: {
    justifyContent: 'center',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  welcomeText: {
    color: '#FFFFFF',
    opacity: 0.8,
    fontSize: 14,
    marginBottom: 2,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardList: {
    paddingHorizontal: 22,
    marginTop:'6%',
    paddingBottom: 0,
  },
  cardWrapper: {
    // borderRadius: 16,
    // overflow: 'hidden',
    // width: width - 40,
    // height: '60%',
    // marginRight: 12,

    borderRadius: 16,
  overflow: 'hidden',
  width: width - 40,
  height: 220, 
  marginRight: 12,
  
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  dotsContainer: {
    flexDirection: 'row',
  justifyContent: 'flex-start', // align to left
  paddingHorizontal: 20,        // align with cardList
     marginTop: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
    marginTop:'-39%'
  },
  activeDot: {
    backgroundColor: '#A20101',
    width: 10,
    height: 10,
    
  },


  servicesContainer: {
  paddingHorizontal: 20,
  marginTop:'-30%'
},

servicesTitle: {
  fontSize: 16,
  fontWeight: '700',
  color: '#03224C',
  marginBottom: 10,
  fontFamily: 'Montserrat',
    fontStyle: 'normal',
},

servicesGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
},

serviceItem: {
  width: '22%',
  alignItems: 'center',
 marginBottom:'-15%'
},

serviceLabel: {
  fontSize: 12,
  textAlign: 'center',
  marginTop: 5,
  color: '#212121',
},


transactionsContainer: {
    paddingHorizontal: 20,
    paddingTop: '20%',
  },
sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#03224C',
    marginBottom: 15,
     fontFamily: 'Montserrat',
    fontStyle: 'normal',
  },

 searchBoxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 11,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 15,
    marginTop: 5,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchTextInput: {
    flex: 1,
    fontSize: 14,
    color: '#828181',
    fontFamily: 'Montserrat',
    fontStyle: 'normal',
  },
  horizontalLine: {
    height: 1,
    backgroundColor: '#DDDDDD',
    marginBottom: 15,
  },

  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  lastTransactionItem: {
    borderBottomWidth: 0,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionDetails: {
    justifyContent: 'center',
  },
  transactionPhone: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
    marginVertical: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: '#999999',
  },
  transactionAmount: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
  },

  walletOverlay: {
  position: 'absolute',
  top: 20, // adjust as needed
  left: 20, // adjust as needed
  width: '13%', // adjust as needed
  height: '13%', // adjust as needed
},

cardOverlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  padding: 20,
  justifyContent: 'space-between',
},

cardTopRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
},

walletIcon: {
  width: 24,
  height: 24,
},

walletLabel: {
  fontSize: 16,
  fontWeight: '600',
  color: '#03224C',
  marginLeft: 8,
  flex: 1,
},

qrIcon: {
  width: 28,
  height: 28,
  
},

balanceSection: {
  position: 'absolute',
  bottom: 30,
  left: 20,
},

balanceAmount: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#03224C',
},

currency: {
  fontSize: 16,
  fontWeight: '500',
},

balanceDate: {
  fontSize: 12,
  color: '#666',
  marginTop: 4,
},

iconWrapper: {
  width: 60, // adjust size as needed
  height: 60,
  justifyContent: 'center',
  alignItems: 'center',
  position: 'relative',
},

ellipseImage: {
  width: 60,
  height: 60,
  resizeMode: 'contain',
},

centerIcon: {
  position: 'absolute',
  width: 24,
  height: 24,
  resizeMode: 'contain',
},

});
