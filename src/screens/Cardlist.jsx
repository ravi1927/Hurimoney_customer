import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const cardImages = [
  require('../assets/Walletcard1.png'),
  require('../assets/Walletcard2.png'),
];

const Cardlist = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const onScroll = (e) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
  <Text style={styles.headerTitle}>My Cards</Text>
  <Image source={require('../assets/merchant.jpg')} style={styles.logo} />
</View>

      <View>
        <FlatList
          data={cardImages}
          keyExtractor={(_, index) => index.toString()}
          horizontal
          pagingEnabled
          onScroll={onScroll}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Image source={item} style={styles.cardImage} />
          )}
        />

        <View style={styles.dotsRow}>
          {cardImages.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                activeIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.detailBox}>
        <DetailItem label="Name on the Card" value="Zanele Okankowo" />
        <DetailItem label="Card Type" value="Platinum" />
        <DetailItem label="Card Number" value="4756 2028 7744 3359" />
        <DetailItem label="Valid through" value="22.08.2022" />
        <DetailItem
          label="Address"
          value={`Maison blanche, Quartier Mtsangani\nMoroni, Grande Comore\nComores`}
        />
      </View>

      <TouchableOpacity style={styles.deleteButton}>
        <Text style={styles.deleteText}>Delete Card</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const DetailItem = ({ label, value }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

export default Cardlist;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  header: {
    color: '#A20101',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    paddingHorizontal: 20,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },


  headerContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 20,
  marginBottom: 20,
},
headerTitle: {
  color: '#A20101',
  fontSize: 20,
  fontWeight: '700',
  fontFamily: 'Montserrat',
  fontStyle: 'normal',
},
logo: {
  width: 40, // adjust to desired size
  height: 40,
  resizeMode: 'contain',
  borderRadius: 8, // optional
},


  cardImage: {
    width: width - 40,
    height: 240,
    borderRadius: 16,
    resizeMode: 'contain',
    marginHorizontal: 20,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 6,
  },
  activeDot: {
    backgroundColor: 'crimson',
  },
  detailBox: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  label: {
    fontSize: 10,
    color: '#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight:'400'
  },
  value: {
    fontSize: 16,
    fontWeight: '400',
    color: '#828181',
    marginTop: 2,
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
  deleteButton: {
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  deleteText: {
    color: '#A20101',
    fontWeight: '400',
    fontSize: 14,
    fontFamily:'Montserrat',
    fontStyle:'normal',
  },
});
