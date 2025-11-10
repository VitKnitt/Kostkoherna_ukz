'use client';

import CartButton from './CartButton';
import type { JSX } from 'react';
import LoginButton from './LoginButton';

const UserComponents = (): JSX.Element => {
  return (
    <div className="flex gap-3">
      <LoginButton />
      <CartButton />
    </div>
  );
};

export default UserComponents;
