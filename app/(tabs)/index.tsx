import { useEffect } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const data = [
  { id: '1', name: 'Andi' },
  { id: '2', name: 'Budi' },
  { id: '3', name: 'Citra' },
  { id: '4', name: 'Dewi' },
];

function Row({ item }) {
  console.log('Data item yang diterima oleh Row:', item);
  return (
    <View style={st.row}><Text>{item.name}</Text></View>
  );
}

export default function ListDemo() {
useEffect(() => {
  console.log('Komponen mount sekali');
  return () => console.log('Cleanup saat unmount');
}, []);

  return (
    <FlatList
      data={data}
      keyExtractor={(it) => it.id}
      renderItem={({ item }) => <Row item={item} />}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      contentContainerStyle={{ padding: 16 }}
    />
  );
}

const st = StyleSheet.create({
  row: { backgroundColor: '#FFF8E1', padding: 12, borderRadius: 8 }
});
