export const storage = {
  getToken: () => localStorage.getItem('cw_token'),
  setToken: (token: string) => localStorage.setItem('cw_token', token),
  removeToken: () => localStorage.removeItem('cw_token'),

  getUsername: () => localStorage.getItem('cw_username'),
  setUsername: (username: string) => localStorage.setItem('cw_username', username),
  removeUsername: () => localStorage.removeItem('cw_username'),

  clear: () => {
    localStorage.removeItem('cw_token');
    localStorage.removeItem('cw_username');
  },
};
