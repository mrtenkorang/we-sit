class Bid {
  constructor(
    id,
    bookingId,
    sitterId,
    proposedRate,
    reason = '',
    status = 'pending',
    createdAt = new Date()
  ) {
    this.id = id;
    this.bookingId = bookingId;
    this.sitterId = sitterId;
    this.proposedRate = proposedRate;
    this.reason = reason;
    this.status = status; // 'pending', 'accepted', 'rejected'
    this.createdAt = createdAt;
  }

  toFirestore() {
    return {
      bookingId: this.bookingId,
      sitterId: this.sitterId,
      proposedRate: this.proposedRate,
      reason: this.reason,
      status: this.status,
      createdAt: this.createdAt,
    };
  }

  static fromFirestore(snapshot) {
    const data = snapshot.data();
    return new Bid(
      snapshot.id,
      data.bookingId,
      data.sitterId,
      data.proposedRate,
      data.reason,
      data.status,
      data.createdAt?.toDate() || new Date()
    );
  }
}

export default Bid;

