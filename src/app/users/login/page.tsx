import { GoogleOAuthProvider } from '@react-oauth/google';
import type { JSX } from 'react';
import LogIn from './LogIn';

export default function Login(): JSX.Element {
  return (
    <section className="bg-ten flex flex-col justify-center items-center py-20 pt-40">
      <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
        <LogIn />
      </GoogleOAuthProvider>
    </section>
  );
}
