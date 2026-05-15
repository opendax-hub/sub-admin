import { APP_BASE_URL } from '../../constants/index';
import React from 'react';
import { NavigateOptions, useNavigate } from 'react-router-dom';

const useAppNavigate = () => {
  const navigate = useNavigate();

  const appNavigate = (path: string | number, options?: NavigateOptions) => {
    if (typeof path === 'number') {
      return navigate(path);
    }
    if (path.includes(APP_BASE_URL)) {
      return navigate(path, options);
    }
    if (path.startsWith('/')) {
      navigate(`/${APP_BASE_URL}${path}`, options);
    } else {
      navigate(`/${APP_BASE_URL}/${path}`, options);
    }
  };

  return appNavigate;
};

export default useAppNavigate;
