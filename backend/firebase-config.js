const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');

if (fs.existsSync(serviceAccountPath)) {
  const serviceAccount = require(serviceAccountPath);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  console.log('Firebase Admin Initialized.');
} else {
  console.warn('\nWARNING: serviceAccountKey.json not found in backend directory!');
  console.warn('Firebase Admin SDK is NOT initialized. Google Login will fail on the backend.');
  console.warn('Please generate a Service Account Key from Firebase Console and save it as backend/serviceAccountKey.json\n');
}

module.exports = admin;
