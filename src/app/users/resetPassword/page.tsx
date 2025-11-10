import type { JSX } from 'react';
import ResetPasswordForm from './ResetPasswordForm';

export default function ResetPassword(): JSX.Element {
  return (
    <section className="bg-ten flex flex-col justify-center items-center py-20 ">
      <ResetPasswordForm />
    </section>
  );
}
