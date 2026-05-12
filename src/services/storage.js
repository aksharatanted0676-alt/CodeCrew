const USERS_KEY = "cc_users";
const CURRENT_KEY = "cc_current_user";

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUserName() {
  return localStorage.getItem(CURRENT_KEY);
}

export function setCurrentUserName(username) {
  localStorage.setItem(CURRENT_KEY, username);
}

export function clearCurrentUser() {
  localStorage.removeItem(CURRENT_KEY);
}

export function upsertUser(user) {
  const users = getUsers();
  const index = users.findIndex((item) => item.username === user.username);
  if (index === -1) users.push(user);
  else users[index] = user;
  saveUsers(users);
}

export function getCurrentUser() {
  const name = getCurrentUserName();
  if (!name) return null;
  return getUsers().find((u) => u.username === name) || null;
}
