class Review {
  constructor(
    id,
    bookingId,
    reviewerId,
    revieweeId,
    rating,
    comment = '',
    isVisible = true,
    createdAt = new Date()
  ) {
    this.id = id;
    this.bookingId = bookingId;
    this.reviewerId = reviewerId;
    this.revieweeId = revieweeId;
    this.rating = rating;
    this.comment = comment;
    this.isVisible = isVisible;
    this.createdAt = createdAt;
  }

  toFirestore() {
    return {
      bookingId: this.bookingId,
      reviewerId: this.reviewerId,
      revieweeId: this.revieweeId,
      rating: this.rating,
      comment: this.comment,
      isVisible: this.isVisible,
      createdAt: this.createdAt,
    };
  }

  static fromFirestore(snapshot) {
    const data = snapshot.data();
    return new Review(
      snapshot.id,
      data.bookingId,
      data.reviewerId,
      data.revieweeId,
      data.rating,
      data.comment,
      data.isVisible,
      data.createdAt?.toDate() || new Date()
    );
  }
}

export default Review;

