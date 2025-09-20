import React, { useState } from 'react';
import { Button, SafeAreaView, Text, TextInput, View, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [note, setNote] = useState('');
  const [items, setItems] = useState([]);

  const add = async () => {
    const entry = { id: Date.now().toString(), note };
    const next = [...items, entry];
    setItems(next);
    setNote('');
    await AsyncStorage.setItem('offline_items', JSON.stringify(next));
  };

  const load = async () => {
    const raw = await AsyncStorage.getItem('offline_items');
    if (raw) setItems(JSON.parse(raw));
  };

  const sync = async () => {
    // TODO: POST to backend when online
    alert('Sync placeholder');
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '600' }}>Blue-Carbon Field App</Text>
      <View style={{ marginTop: 12 }}>
        <TextInput placeholder="Enter note" value={note} onChangeText={setNote} style={{ borderWidth: 1, padding: 8 }} />
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          <Button title="Add" onPress={add} />
          <View style={{ width: 8 }} />
          <Button title="Load" onPress={load} />
          <View style={{ width: 8 }} />
          <Button title="Sync" onPress={sync} />
        </View>
      </View>
      <FlatList style={{ marginTop: 16 }} data={items} keyExtractor={(i) => i.id} renderItem={({ item }) => <Text>- {item.note}</Text>} />
    </SafeAreaView>
  );
}
