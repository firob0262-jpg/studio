// @ts-nocheck
// DO NOT EDIT
const firebaseConfig = {
  apiKey: 'AIzaSyDsgjm6rEcDefvpGIMueOVvyhJ80I-Cqmk',
  authDomain: 'studio-8297104235-d5076.firebaseapp.com',
  projectId: 'studio-8297104235-d5076',
  storageBucket: 'studio-8297104235-d5076.appspot.com',
  messagingSenderId: '895341238206',
  appId: '1:895341238206:web:689449af0f73ebbbcfcbef',
  measurementId: '',
};

export function getFirebaseConfig() {
  if (!firebaseConfig || !firebaseConfig.apiKey) {
    throw new Error(
      'No Firebase configuration object provided.' +
        'Add your web app\'s configuration object to firebase-config.ts'
    );
  } else {
    return firebaseConfig;
  }
}
