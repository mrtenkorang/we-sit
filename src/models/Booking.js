class Booking {
  constructor(
    id,
    parentId,
    sitterId = null,
    date,
    startTime,
    hours,
    children,
    location,
    status = 'open',
    totalAmount = 0,
    commission = 0,
    sitterEarnings = 0,
    createdAt = new Date(),
    updatedAt = new Date()
  ) {
    this.id = id;
    this.parentId = parentId;
    this.sitterId = sitterId;
    this.date = date;
    this.startTime = startTime;
    this.hours = hours;
    this.children = children;
    this.location = location;
    this.status = status; // 'open', 'confirmed', 'completed', 'cancelled'
    this.totalAmount = totalAmount;
    this.commission = commission;
    this.sitterEarnings = sitterEarnings;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  toFirestore() {
    return {
      parentId: this.parentId,
      sitterId: this.sitterId,
      date: this.date,
      startTime: this.startTime,
      hours: this.hours,
      children: this.children,
      location: this.location,
      status: this.status,
      totalAmount: this.totalAmount,
      commission: this.commission,
      sitterEarnings: this.sitterEarnings,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromFirestore(snapshot) {
    const data = snapshot.data();
    return new Booking(
      snapshot.id,
      data.parentId,
      data.sitterId,
      data.date,
      data.startTime,
      data.hours,
      data.children,
      data.location,
      data.status,
      data.totalAmount,
      data.commission,
      data.sitterEarnings,
      data.createdAt?.toDate() || new Date(),
      data.updatedAt?.toDate() || new Date()
    );
  }
}

export default Booking;

