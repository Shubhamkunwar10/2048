// authActions.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import { setCredentials, setLoading } from './authSlice';
import Request from '../../../Backend/apiCall';

interface LoginArgs {
  phone: string;
  password: string;
  countryCode: string;
  onFormSuccess?: () => void;
}

interface SignUpArgs {
  countryCode: string;
  phone: string;
  onFormSuccess?: () => void;
  password:string
}

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ phone, password, onFormSuccess }: LoginArgs, { rejectWithValue, dispatch }) => {
    try {
      dispatch(setLoading({ isLoading: true }));

      const response = await Request({
        endpointId: "ADMINLOGGIN",
        data: { phone, password },
      });

      const { authToken, refreshToken } = response.data;

      dispatch(setCredentials({
        user: response.data.phone,
        token: { authToken, refreshToken },
        userType:response.data.userType,
        isLoading: false
      }));

      if (onFormSuccess) onFormSuccess();

      return response.data;
    } catch (error) {
      dispatch(setLoading({ isLoading: false }));
      return rejectWithValue(error);
    }
  }
);

export const signUpUser = createAsyncThunk(
  'auth/signUp',
  async ({ countryCode, phone, onFormSuccess }: SignUpArgs, { rejectWithValue, dispatch }) => {
    try {
      dispatch(setLoading({ isLoading: true }));

      const response = await Request({
        endpointId: "SELLER_SIGNUP",
        data: { countryCode, phone },
      });

      const { authToken, refreshToken } = response.data;

      dispatch(setCredentials({
        user: phone,
        token: { authToken, refreshToken },
        userType:response.data.userType,
        isLoading: false
      }));

      if (onFormSuccess) onFormSuccess();
      return response.data;
    } catch (error) {
      dispatch(setLoading({ isLoading: false }));
      return rejectWithValue(error);
    }
  }
);
