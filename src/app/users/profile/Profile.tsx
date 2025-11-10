'use client';

import type { EditableFieldType, ProfileType } from '../../../types/userTypes';
import { getUserInfo, updateUserInfo } from '../../../data access/UserData';
import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import type { JSX } from 'react';

const Profile = (): JSX.Element => {
  const [profile, setProfile] = useState<ProfileType>({
    userName: '',
    email: '',
    firstName: '',
    secondName: '',
    phoneNumber: '',
    street: '',
    houseNumber: '',
    town: '',
    zipCode: '',
  });
  const [successChange, setSuccessChange] = useState(false);

  useEffect(() => {
    const UserInfo = async (): Promise<void> => {
      try {
        const user = await getUserInfo();
        setProfile(user);
      } catch (err) {
        console.error('Chyba fetch:', err);
      }
    };
    UserInfo();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (): Promise<void> => {
    try {
      const updatedData = await updateUserInfo(profile);
      setProfile(updatedData);
      setSuccessChange(true);
    } catch (err) {
      console.error('Chyba fetch při ukládání:', err);
    }

    setTimeout(() => setSuccessChange(false), 5000);
  };

  const editableFields: EditableFieldType[] = [
    { name: 'firstName', label: 'jméno', type: 'text' },
    { name: 'secondName', label: 'příjmení', type: 'text' },
    {
      name: 'phoneNumber',
      label: 'telefonní číslo',
      type: 'tel',
      placeholder: '+420 123 456 789',
      pattern: '^\\+?[0-9\\s]*$',
    },
    { name: 'street', label: 'ulice', type: 'text' },
    { name: 'houseNumber', label: 'číslo domu', type: 'text' },
    { name: 'town', label: 'město', type: 'text' },
    { name: 'zipCode', label: 'PSČ', type: 'text' },
  ] as const;

  return (
    <div className="profile-form flex flex-col gap-4 max-w-md mx-auto pt-32">
      <h2>Můj profil</h2>

      <div className="flex justify-between">
        <div>uživatelské jméno:</div>
        <label>{profile.userName}</label>
      </div>
      <div className="flex justify-between">
        <div>email:</div>
        <label>{profile.email}</label>
      </div>

      {editableFields.map((field) => (
        <div key={field.name} className="flex flex-col">
          <label>
            {field.label}:
            <input
              type={field.type}
              name={field.name}
              value={profile[field.name] || ''}
              onChange={handleChange}
              placeholder={field.placeholder}
              pattern={field.pattern}
              className="border px-2 py-1 rounded w-full"
            />
          </label>
        </div>
      ))}

      <button
        onClick={handleSave}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mt-4"
      >
        Uložit změny
      </button>

      {successChange && <div className="text-green-600 mt-2">změny uloženy</div>}
    </div>
  );
};

export default Profile;
