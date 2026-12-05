import axios from 'axios';

const API = axios.create({
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

const LOGIN_URL = 'https://www.vervemobi.com/login_service/';

const USERS_URL = 'https://www.vervemobi.com/android_service/';

// Login API
export const loginApi = async (email, password) => {
  try {
    const response = await API.post(LOGIN_URL, {
      email,
      password,
    });

    const data = response.data;

    if (typeof data === 'string') {
      throw new Error('Invalid server response.');
    }

    if (data?.success !== 1) {
      throw new Error(data?.message || 'Invalid email or password.');
    }

    if (!data?.accessToken) {
      throw new Error('Access token not received.');
    }

    return data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data?.message || 'Login failed. Please try again.',
      );
    }

    throw new Error(error.message || 'Unable to connect to server.');
  }
};

// Users API

export const getUsersApi = async start => {
  try {
    const response = await API.post(USERS_URL, {
      start: start,
    });

    const data = response.data;

    if (!data || typeof data !== 'object') {
      throw new Error('Invalid server response.');
    }

    if (String(data.success) !== '1') {
      throw new Error(data.message || 'Unable to fetch users.');
    }

    if (!Array.isArray(data.response)) {
      throw new Error('Invalid users data format.');
    }

    return data.response;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        error.message ||
        'Unable to load users. Please try again.',
    );
  }
};
