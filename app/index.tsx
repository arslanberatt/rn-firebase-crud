import { View, Text, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '@/services/firebaseConfig';
import { Button } from '@/components/Button';

export type Product = {
  id: string;
  title: string;
};

const Index = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [title, setTitle] = useState('');

  const getProducts = async () => {
    const productsRef = collection(db, 'products');
    const snapshot = await getDocs(productsRef);
    const snapProducts = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setProducts(snapProducts as Product[]);
  };

  useEffect(() => {
    getProducts();
  }, []); // sadece bir kez çağrılmalı

  const handleAddProduct = async () => {
    if (!title.trim()) return;
    const productsRef = collection(db, 'products');
    await addDoc(productsRef, { title: title, createdAt: new Date() });
    getProducts();
    setTitle('');
  };

  const handleDelete = async (id: string) => {
    const productsRef = doc(db, 'products', id);
    await deleteDoc(productsRef);
    getProducts();
  };

  const handleUpdate = async (id: string) => {
    const productsRef = doc(db, 'products', id);
    await updateDoc(productsRef, { title: title, updatedAt: new Date() });
    getProducts();
  };

  return (
    <View className="p-4">
      <TextInput
        className="mb-2 rounded border p-2"
        placeholder="Product title"
        value={title}
        onChangeText={setTitle}
      />
      <Button title="Add" onPress={handleAddProduct} />

      {products.map((product) => (
        <View key={product.id} className="m-4 flex-row items-center justify-between">
          <Text>{product.title}</Text>
          <View className="flex-row space-x-4">
            <Text className="text-red-500" onPress={() => handleDelete(product.id)}>
              Delete
            </Text>
            <Text className="text-blue-500" onPress={() => handleUpdate(product.id)}>
              Update
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
};

export default Index;
