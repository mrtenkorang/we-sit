import User from './User';

class Parent extends User {
  constructor(uid, email, firstName, lastName, phone, location, children = []) {
    super(uid, email, 'parent');
    this.firstName = firstName;
    this.lastName = lastName;
    this.phone = phone;
    this.location = location;
    this.children = children;
  }

  toFirestore() {
    return {
      ...super.toFirestore(),
      firstName: this.firstName,
      lastName: this.lastName,
      phone: this.phone,
      location: this.location,
      children: this.children,
    };
  }

  static fromFirestore(snapshot) {
    const data = snapshot.data();
    return new Parent(
      snapshot.id,
      data.email,
      data.firstName,
      data.lastName,
      data.phone,
      data.location,
      data.children || []
    );
  }
}

export default Parent;

