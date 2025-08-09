import FirebaseService from './FirebaseService';
import User from '../models/User';
import Parent from '../models/Parent';
import Sitter from '../models/Sitter';

class UserRepository {
  constructor() {
    this.collection = 'users';
  }

  async createUser(userData) {
    try {
      const docId = await FirebaseService.createDocument(this.collection, userData.toFirestore());
      return docId;
    } catch (error) {
      throw error;
    }
  }

  async getUserById(userId) {
    try {
      const userData = await FirebaseService.getDocument(this.collection, userId);
      if (!userData) return null;

      switch (userData.role) {
        case 'parent':
          return Parent.fromFirestore({ id: userData.id, data: () => userData });
        case 'sitter':
          return Sitter.fromFirestore({ id: userData.id, data: () => userData });
        default:
          return User.fromFirestore({ id: userData.id, data: () => userData });
      }
    } catch (error) {
      throw error;
    }
  }

  async updateUser(userId, updateData) {
    try {
      await FirebaseService.updateDocument(this.collection, userId, updateData);
    } catch (error) {
      throw error;
    }
  }

  async getUserByEmail(email) {
    try {
      const users = await FirebaseService.getDocuments(
        this.collection,
        { field: 'email', operator: '==', value: email }
      );
      
      if (users.length === 0) return null;
      
      const userData = users[0];
      switch (userData.role) {
        case 'parent':
          return Parent.fromFirestore({ id: userData.id, data: () => userData });
        case 'sitter':
          return Sitter.fromFirestore({ id: userData.id, data: () => userData });
        default:
          return User.fromFirestore({ id: userData.id, data: () => userData });
      }
    } catch (error) {
      throw error;
    }
  }

  async getSittersByLocation(location) {
    try {
      const sitters = await FirebaseService.getDocuments(
        this.collection,
        { field: 'location', operator: '==', value: location }
      );
      
      return sitters
        .filter(sitter => sitter.role === 'sitter' && sitter.isApproved)
        .map(sitter => Sitter.fromFirestore({ id: sitter.id, data: () => sitter }));
    } catch (error) {
      throw error;
    }
  }

  async getApprovedSitters() {
    try {
      const sitters = await FirebaseService.getDocuments(
        this.collection,
        { field: 'isApproved', operator: '==', value: true }
      );
      
      return sitters
        .filter(sitter => sitter.role === 'sitter')
        .map(sitter => Sitter.fromFirestore({ id: sitter.id, data: () => sitter }));
    } catch (error) {
      throw error;
    }
  }

  async getPendingSitters() {
    try {
      const sitters = await FirebaseService.getDocuments(
        this.collection,
        { field: 'isApproved', operator: '==', value: false }
      );
      
      return sitters
        .filter(sitter => sitter.role === 'sitter')
        .map(sitter => Sitter.fromFirestore({ id: sitter.id, data: () => sitter }));
    } catch (error) {
      throw error;
    }
  }

  async approveSitter(sitterId) {
    try {
      await this.updateUser(sitterId, { isApproved: true });
    } catch (error) {
      throw error;
    }
  }

  async rejectSitter(sitterId) {
    try {
      await this.updateUser(sitterId, { isApproved: false });
    } catch (error) {
      throw error;
    }
  }

  onUserChange(userId, callback) {
    return FirebaseService.onDocumentChange(this.collection, userId, (snapshot) => {
      if (snapshot.exists) {
        const userData = { id: snapshot.id, ...snapshot.data() };
        let user;
        
        switch (userData.role) {
          case 'parent':
            user = Parent.fromFirestore({ id: userData.id, data: () => userData });
            break;
          case 'sitter':
            user = Sitter.fromFirestore({ id: userData.id, data: () => userData });
            break;
          default:
            user = User.fromFirestore({ id: userData.id, data: () => userData });
        }
        
        callback(user);
      } else {
        callback(null);
      }
    });
  }
}

export default new UserRepository();

