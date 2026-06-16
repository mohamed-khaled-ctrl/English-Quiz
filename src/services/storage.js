const storage = {
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  getUsers() {
    return this.get('registeredUsers') || [];
  },

  saveUsers(users) {
    this.set('registeredUsers', users);
  },

  findUser(username) {
    const users = this.getUsers();
    return users.find((u) => u.username === username);
  },

  findUserByEmail(email) {
    const users = this.getUsers();
    return users.find((u) => u.email === email);
  },

  registerUser(user) {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  },

  getCurrentUser() {
    return this.get('currentUser');
  },

  setCurrentUser(user) {
    this.set('currentUser', user);
  },

  isAuthenticated() {
    return this.get('isAuthenticated') === true;
  },

  setAuthenticated(value) {
    this.set('isAuthenticated', value);
  },

  logout() {
    this.remove('currentUser');
    this.set('isAuthenticated', false);
  },

  getExamProgress(userId, category, unit) {
    const key = `exam_${userId}_${category}_${unit}`;
    return this.get(key);
  },

  saveExamProgress(userId, category, unit, progress) {
    const key = `exam_${userId}_${category}_${unit}`;
    this.set(key, progress);
  },

  getCompletedExams(userId) {
    const key = `completedExams_${userId}`;
    return this.get(key) || {};
  },

  markExamCompleted(userId, category, unit, result) {
    const completed = this.getCompletedExams(userId);
    const examKey = `${category}_${unit}`;
    completed[examKey] = result;
    this.set(`completedExams_${userId}`, completed);
  },

  resetExamProgress(userId, category, unit) {
    const key = `exam_${userId}_${category}_${unit}`;
    this.remove(key);
  },

  resetAllExamProgress(userId) {
    const keys = Object.keys(localStorage);
    keys.forEach((key) => {
      if (key.startsWith(`exam_${userId}_`)) {
        localStorage.removeItem(key);
      }
    });
    this.remove(`completedExams_${userId}`);
  },
};

export default storage;
