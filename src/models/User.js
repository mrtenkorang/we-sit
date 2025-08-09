class User {
  constructor(uid, email, role) {
    this.uid = uid;
    this.email = email;
    this.role = role;
  }

  toFirestore() {
    return {
      uid: this.uid,
      email: this.email,
      role: this.role,
    };
  }

  static fromFirestore(snapshot) {
    const data = snapshot.data();
    return new User(snapshot.id, data.email, data.role);
  }
}

export default User;

