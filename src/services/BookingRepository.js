import FirebaseService from './FirebaseService';
import Booking from '../models/Booking';

class BookingRepository {
  constructor() {
    this.collection = 'bookings';
  }

  async createBooking(bookingData) {
    try {
      const docId = await FirebaseService.createDocument(this.collection, bookingData.toFirestore());
      return docId;
    } catch (error) {
      throw error;
    }
  }

  async getBookingById(bookingId) {
    try {
      const bookingData = await FirebaseService.getDocument(this.collection, bookingId);
      if (!bookingData) return null;
      
      return Booking.fromFirestore({ id: bookingData.id, data: () => bookingData });
    } catch (error) {
      throw error;
    }
  }

  async updateBooking(bookingId, updateData) {
    try {
      await FirebaseService.updateDocument(this.collection, bookingId, {
        ...updateData,
        updatedAt: new Date()
      });
    } catch (error) {
      throw error;
    }
  }

  async getBookingsByParent(parentId) {
    try {
      const bookings = await FirebaseService.getDocuments(
        this.collection,
        { field: 'parentId', operator: '==', value: parentId },
        { field: 'createdAt', direction: 'desc' }
      );
      
      return bookings.map(booking => 
        Booking.fromFirestore({ id: booking.id, data: () => booking })
      );
    } catch (error) {
      throw error;
    }
  }

  async getBookingsBySitter(sitterId) {
    try {
      const bookings = await FirebaseService.getDocuments(
        this.collection,
        { field: 'sitterId', operator: '==', value: sitterId },
        { field: 'createdAt', direction: 'desc' }
      );
      
      return bookings.map(booking => 
        Booking.fromFirestore({ id: booking.id, data: () => booking })
      );
    } catch (error) {
      throw error;
    }
  }

  async getAvailableBookings(location = null) {
    try {
      let whereClause = { field: 'status', operator: '==', value: 'open' };
      
      if (location) {
        // Note: Firestore doesn't support multiple where clauses on different fields without a composite index
        // You might need to create a composite index or handle location filtering on the client side
        const bookings = await FirebaseService.getDocuments(
          this.collection,
          whereClause,
          { field: 'createdAt', direction: 'desc' }
        );
        
        return bookings
          .filter(booking => !location || booking.location === location)
          .map(booking => Booking.fromFirestore({ id: booking.id, data: () => booking }));
      } else {
        const bookings = await FirebaseService.getDocuments(
          this.collection,
          whereClause,
          { field: 'createdAt', direction: 'desc' }
        );
        
        return bookings.map(booking => 
          Booking.fromFirestore({ id: booking.id, data: () => booking })
        );
      }
    } catch (error) {
      throw error;
    }
  }

  async confirmBooking(bookingId, sitterId, totalAmount, commission) {
    try {
      const sitterEarnings = totalAmount - commission;
      
      await this.updateBooking(bookingId, {
        status: 'confirmed',
        sitterId: sitterId,
        totalAmount: totalAmount,
        commission: commission,
        sitterEarnings: sitterEarnings
      });
    } catch (error) {
      throw error;
    }
  }

  async completeBooking(bookingId) {
    try {
      await this.updateBooking(bookingId, {
        status: 'completed'
      });
    } catch (error) {
      throw error;
    }
  }

  async cancelBooking(bookingId) {
    try {
      await this.updateBooking(bookingId, {
        status: 'cancelled'
      });
    } catch (error) {
      throw error;
    }
  }

  async getAllBookings() {
    try {
      const bookings = await FirebaseService.getDocuments(
        this.collection,
        null,
        { field: 'createdAt', direction: 'desc' }
      );
      
      return bookings.map(booking => 
        Booking.fromFirestore({ id: booking.id, data: () => booking })
      );
    } catch (error) {
      throw error;
    }
  }

  onBookingChange(bookingId, callback) {
    return FirebaseService.onDocumentChange(this.collection, bookingId, (snapshot) => {
      if (snapshot.exists) {
        const booking = Booking.fromFirestore(snapshot);
        callback(booking);
      } else {
        callback(null);
      }
    });
  }

  onBookingsChange(callback, whereClause = null) {
    return FirebaseService.onCollectionChange(this.collection, (snapshot) => {
      const bookings = snapshot.docs.map(doc => Booking.fromFirestore(doc));
      callback(bookings);
    }, whereClause);
  }
}

export default new BookingRepository();

