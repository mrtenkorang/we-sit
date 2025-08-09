import FirebaseService from './FirebaseService';
import Bid from '../models/Bid';

class BidRepository {
  constructor() {
    this.collection = 'bids';
  }

  async createBid(bidData) {
    try {
      const docId = await FirebaseService.createDocument(this.collection, bidData.toFirestore());
      return docId;
    } catch (error) {
      throw error;
    }
  }

  async getBidById(bidId) {
    try {
      const bidData = await FirebaseService.getDocument(this.collection, bidId);
      if (!bidData) return null;
      
      return Bid.fromFirestore({ id: bidData.id, data: () => bidData });
    } catch (error) {
      throw error;
    }
  }

  async updateBid(bidId, updateData) {
    try {
      await FirebaseService.updateDocument(this.collection, bidId, updateData);
    } catch (error) {
      throw error;
    }
  }

  async getBidsByBooking(bookingId) {
    try {
      const bids = await FirebaseService.getDocuments(
        this.collection,
        { field: 'bookingId', operator: '==', value: bookingId },
        { field: 'createdAt', direction: 'asc' }
      );
      
      return bids.map(bid => 
        Bid.fromFirestore({ id: bid.id, data: () => bid })
      );
    } catch (error) {
      throw error;
    }
  }

  async getBidsBySitter(sitterId) {
    try {
      const bids = await FirebaseService.getDocuments(
        this.collection,
        { field: 'sitterId', operator: '==', value: sitterId },
        { field: 'createdAt', direction: 'desc' }
      );
      
      return bids.map(bid => 
        Bid.fromFirestore({ id: bid.id, data: () => bid })
      );
    } catch (error) {
      throw error;
    }
  }

  async acceptBid(bidId) {
    try {
      await this.updateBid(bidId, { status: 'accepted' });
    } catch (error) {
      throw error;
    }
  }

  async rejectBid(bidId) {
    try {
      await this.updateBid(bidId, { status: 'rejected' });
    } catch (error) {
      throw error;
    }
  }

  async rejectAllOtherBids(bookingId, acceptedBidId) {
    try {
      const bids = await this.getBidsByBooking(bookingId);
      
      const updatePromises = bids
        .filter(bid => bid.id !== acceptedBidId && bid.status === 'pending')
        .map(bid => this.rejectBid(bid.id));
      
      await Promise.all(updatePromises);
    } catch (error) {
      throw error;
    }
  }

  async deleteBid(bidId) {
    try {
      await FirebaseService.deleteDocument(this.collection, bidId);
    } catch (error) {
      throw error;
    }
  }

  async hasSitterBidOnBooking(sitterId, bookingId) {
    try {
      const bids = await FirebaseService.getDocuments(
        this.collection,
        { field: 'sitterId', operator: '==', value: sitterId }
      );
      
      return bids.some(bid => bid.bookingId === bookingId);
    } catch (error) {
      throw error;
    }
  }

  onBidsChange(bookingId, callback) {
    return FirebaseService.onCollectionChange(
      this.collection,
      (snapshot) => {
        const bids = snapshot.docs.map(doc => Bid.fromFirestore(doc));
        callback(bids);
      },
      { field: 'bookingId', operator: '==', value: bookingId }
    );
  }
}

export default new BidRepository();

