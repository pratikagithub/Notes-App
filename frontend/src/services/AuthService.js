class AuthService {
  constructor(apiBase) {
    this.apiBase = apiBase;
  }

  async login(credentials) {
    try {
      const response = await fetch(`${this.apiBase}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();
      
      if (data.success && data.data.token) {
        // Ensure token is stored as a plain string, not JSON stringified
        const token = typeof data.data.token === 'string' ? data.data.token : JSON.stringify(data.data.token);
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(data.data.user));
      }
      
      return data;
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: 'Network error. Please try again.',
      };
    }
  }

  async register(userData) {
    try {
      const response = await fetch(`${this.apiBase}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      
      if (data.success && data.data.token) {
        localStorage.setItem('authToken', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data.user));
      }
      
      return data;
    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        message: 'Network error. Please try again.',
      };
    }
  }

  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }

  storeAuth(token, user) {
    // Ensure token is stored as a plain string
    const cleanToken = typeof token === 'string' ? token : JSON.stringify(token);
    localStorage.setItem('authToken', cleanToken);
    localStorage.setItem('user', JSON.stringify(user));
  }

  clearAuth() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }

  getToken() {
    const token = localStorage.getItem('authToken');
    if (!token) return null;
    
    // Handle case where token might be double-stringified
    try {
      // If token starts and ends with quotes, it's been JSON stringified
      if (token.startsWith('"') && token.endsWith('"')) {
        return JSON.parse(token);
      }
      return token;
    } catch (error) {
      // If parsing fails, return the token as-is
      return token;
    }
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  getStoredAuth() {
    const token = this.getToken();
    const user = this.getCurrentUser();
    
    if (token && user) {
      return { token, user };
    }
    
    return null;
  }

  async verifyToken() {
    const token = this.getToken();
    if (!token) return false;

    try {
      const response = await fetch(`${this.apiBase}/api/auth/verify`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      return response.ok;
    } catch (error) {
      console.error('Token verification error:', error);
      return false;
    }
  }
}

export default AuthService;
