// src/firebase.ts
import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: 'AIzaSyDhoy-wGoj_CAVqkVby5jOSquwTYZITIeU',
    authDomain: 'apihub-137a5.firebaseapp.com',
    projectId: 'apihub-137a5',
    storageBucket: 'apihub-137a5.firebasestorage.app',
    messagingSenderId: '1049839155965',
    appId: '1:1049839155965:web:e05eff75a2a692b0de9c94',
    measurementId: 'G-S64M492MST',
};

const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

export { storage };
