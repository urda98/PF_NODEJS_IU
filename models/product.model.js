import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db } from '../config/firebase.config.js';

const COLLECTION_NAME = 'products';

export const ProductModel = {
  async findAll() {
    const snapshot = await getDocs(collection(db, COLLECTION_NAME));
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
  },

  async findById(id) {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    return { id: docSnap.id, ...docSnap.data() };
  },

  async create(productData) {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), productData);
    return { id: docRef.id, ...productData };
  },

  async updateById(id, productData) {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    await updateDoc(docRef, productData);
    return { id, ...docSnap.data(), ...productData };
  },

  async deleteById(id) {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return false;
    }

    await deleteDoc(docRef);
    return true;
  },
};
