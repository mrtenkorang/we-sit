import User from './User';

class Sitter extends User {
  constructor(
    uid,
    email,
    firstName,
    lastName,
    phone,
    location,
    bio = '',
    profilePhoto = null,
    isApproved = false,
    documents = {},
    availability = {},
    rating = 0,
    reviewCount = 0
  ) {
    super(uid, email, 'sitter');
    this.firstName = firstName;
    this.lastName = lastName;
    this.phone = phone;
    this.location = location;
    this.bio = bio;
    this.profilePhoto = profilePhoto;
    this.isApproved = isApproved;
    this.documents = documents;
    this.availability = availability;
    this.rating = rating;
    this.reviewCount = reviewCount;
  }

  toFirestore() {
    return {
      ...super.toFirestore(),
      firstName: this.firstName,
      lastName: this.lastName,
      phone: this.phone,
      location: this.location,
      bio: this.bio,
      profilePhoto: this.profilePhoto,
      isApproved: this.isApproved,
      documents: this.documents,
      availability: this.availability,
      rating: this.rating,
      reviewCount: this.reviewCount,
    };
  }

  static fromFirestore(snapshot) {
    const data = snapshot.data();
    return new Sitter(
      snapshot.id,
      data.email,
      data.firstName,
      data.lastName,
      data.phone,
      data.location,
      data.bio,
      data.profilePhoto,
      data.isApproved,
      data.documents || {},
      data.availability || {},
      data.rating || 0,
      data.reviewCount || 0
    );
  }
}

export default Sitter;

