import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';

class FirebaseService {
  constructor() {
    this.db = firestore();
    this.auth = auth();
    this.storage = storage();
  }

  // Authentication methods
  async signUp(email, password) {
    try {
      const userCredential = await this.auth.createUserWithEmailAndPassword(email, password);
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  }

  async signIn(email, password) {
    try {
      const userCredential = await this.auth.signInWithEmailAndPassword(email, password);
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  }

  async signOut() {
    try {
      await this.auth.signOut();
    } catch (error) {
      throw error;
    }
  }

  getCurrentUser() {
    return this.auth.currentUser;
  }

  onAuthStateChanged(callback) {
    return this.auth.onAuthStateChanged(callback);
  }

  // Firestore methods
  async createDocument(collection, data) {
    try {
      const docRef = await this.db.collection(collection).add(data);
      return docRef.id;
    } catch (error) {
      throw error;
    }
  }

  async updateDocument(collection, docId, data) {
    try {
      await this.db.collection(collection).doc(docId).update(data);
    } catch (error) {
      throw error;
    }
  }

  async getDocument(collection, docId) {
    try {
      const doc = await this.db.collection(collection).doc(docId).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (error) {
      throw error;
    }
  }

  async getDocuments(collection, whereClause = null, orderBy = null, limit = null) {
    try {
      let query = this.db.collection(collection);
      
      if (whereClause) {
        query = query.where(whereClause.field, whereClause.operator, whereClause.value);
      }
      
      if (orderBy) {
        query = query.orderBy(orderBy.field, orderBy.direction || 'asc');
      }
      
      if (limit) {
        query = query.limit(limit);
      }
      
      const snapshot = await query.get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw error;
    }
  }

  async deleteDocument(collection, docId) {
    try {
      await this.db.collection(collection).doc(docId).delete();
    } catch (error) {
      throw error;
    }
  }

  // Real-time listeners
  onDocumentChange(collection, docId, callback) {
    return this.db.collection(collection).doc(docId).onSnapshot(callback);
  }

  onCollectionChange(collection, callback, whereClause = null) {
    let query = this.db.collection(collection);
    
    if (whereClause) {
      query = query.where(whereClause.field, whereClause.operator, whereClause.value);
    }
    
    return query.onSnapshot(callback);
  }

  // Storage methods
  async uploadFile(path, file) {
    try {
      const reference = this.storage.ref(path);
      await reference.putFile(file);
      const downloadURL = await reference.getDownloadURL();
      return downloadURL;
    } catch (error) {
      throw error;
    }
  }

  async deleteFile(path) {
    try {
      const reference = this.storage.ref(path);
      await reference.delete();
    } catch (error) {
      throw error;
    }
  }
}

export default new FirebaseService();

