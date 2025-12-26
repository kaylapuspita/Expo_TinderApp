import SwipeableCard from '@/components/SwipeableCard';
import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';

const INITIAL_CARDS = [
  { id: 1, title: 'Card 1', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb' },
  { id: 2, title: 'Card 2', image: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6' },
  { id: 3, title: 'Card 3', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b' },
  { id: 4, title: 'Card 4', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470' },
];

const Settings = () => {
  const [data, setData] = useState(INITIAL_CARDS);

  const handleSwipe = (id: number, type: string) => {
    console.log(`Card ${id} - Action: ${type}`);
    // Hapus kartu teratas dari array setelah animasi lempar selesai
    setTimeout(() => {
        setData((prev) => prev.filter((item) => item.id !== id));
    }, 200);
  };

  return (
    <View style={styles.container}>
      <View style={styles.stackArea}>
        {data.length > 0 ? (
          data.map((item, index) => (
            <SwipeableCard
              key={item.id}
              item={item}
              index={index}
              isFirst={index === 0}
              onSwipeLeft={() => handleSwipe(item.id, 'DELETE')}
              onSwipeRight={() => handleSwipe(item.id, 'FAVORITE')}
            />
          )).reverse() // Reverse agar kartu index 0 tampil di tumpukan teratas
        ) : (
          <Text style={styles.noMore}>No more cards!</Text>
        )}
      </View>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDEDED',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stackArea: {
    width: '100%',
    height: 550,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noMore: {
    fontSize: 20,
    color: '#999',
    fontWeight: 'bold'
  }
});