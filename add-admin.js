import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCxApqYlFhtKiI_U7rnXvtz-lAfxprZ6M4",
  authDomain: "asit-exam-site.firebaseapp.com",
  databaseURL: "https://asit-exam-site-default-rtdb.firebaseio.com",
  projectId: "asit-exam-site",
  storageBucket: "asit-exam-site.firebasestorage.app",
  messagingSenderId: "986244711873",
  appId: "1:986244711873:web:498c6d389c59ebe0ecdb40"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Add admin credentials
async function addAdminCredentials() {
  try {
    await set(ref(database, 'admin/credentials'), {
      username: 'asit_admin',
      passwordHash: 'Admin@1234'
    });
    console.log('Admin credentials added successfully!');
  } catch (error) {
    console.error('Error adding admin credentials:', error);
  }
}

addAdminCredentials();