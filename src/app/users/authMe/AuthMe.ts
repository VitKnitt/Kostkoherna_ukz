import type { AppDispatch } from '@/src/redux/store';
import { authUser } from '@/src/data access/UserData';
import { saveUsersName } from '../../../redux/users/usersSlice';

export const AuthMe = async (dispatch: AppDispatch): Promise<void> => {
  try {
    const result = await authUser();
    if (result.ok) {
      const data: { userName: string } = await result.json();

      if (data.userName) {
        dispatch(saveUsersName(data.userName));
        console.log('Uživatel:', data.userName);
      } else {
        console.log('Neplatný token nebo chybí data');
      }
    } else {
      console.log('Uživatel není přihlášen:', result.status);
    }
  } catch (err) {
    console.log('Chyba při ověřování přihlášení:', err);
  }
};
