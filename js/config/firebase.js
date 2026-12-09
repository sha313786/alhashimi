/**
 * Al Hashimi Electrical Installation Works LLC
 * Firebase Cloud Sync & Email Dispatch Configuration
 * 
 * Google Cloud Firestore integration for real-time portfolio synchronization
 * and Web3Forms Free Email Dispatch (Zero recurring costs forever).
 */

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBRe3t0tC0NAJ8y3Kysn8y5Hf8gUwBrslw",
  authDomain: "alhashimillc.firebaseapp.com",
  databaseURL: "https://alhashimillc-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "alhashimillc",
  storageBucket: "alhashimillc.firebasestorage.app",
  messagingSenderId: "323621606602",
  appId: "1:323621606602:web:243a54e7a527ab83849033",
  measurementId: "G-KCVL7NN33M"
};

const EMAIL_CONFIG = {
  // Web3Forms Access Key: Free tier (250 submissions/month, 100% free forever)
  // When an access key is set, all website submissions are instantly emailed to info@alhashimillc.com
  web3FormsAccessKey: "c4de919d-7b83-43dd-ad00-cb0daa27a760"
};

if (typeof window !== 'undefined') {
  window.FIREBASE_CONFIG = FIREBASE_CONFIG;
  window.EMAIL_CONFIG = EMAIL_CONFIG;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FIREBASE_CONFIG, EMAIL_CONFIG };
}
