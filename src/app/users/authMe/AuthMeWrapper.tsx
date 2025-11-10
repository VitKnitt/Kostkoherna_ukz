'use client';

import { AuthMe } from './AuthMe';
import { useAppDispatch } from '../../../redux/hook';
import { useEffect } from 'react';

const AuthMeWrapper = (): null => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    AuthMe(dispatch);
  }, [dispatch]);

  return null;
};

export default AuthMeWrapper;
