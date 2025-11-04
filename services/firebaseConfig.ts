// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyCg76Bm-9kQvgfi5PlrEQRzzV4L9VJmXRA',
  authDomain: 'rn-ecomm-fc6d8.firebaseapp.com',
  projectId: 'rn-ecomm-fc6d8',
  storageBucket: 'rn-ecomm-fc6d8.firebasestorage.app',
  messagingSenderId: '175257354351',
  appId: '1:175257354351:web:7a64dd6da30a717deccd9a',
  measurementId: 'G-9N7D9EBYY4',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
