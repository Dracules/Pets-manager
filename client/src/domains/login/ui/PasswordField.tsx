import { useState } from 'react';
import FormField from './FormField';
import styles from './css/AuthPages.module.css';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import { FieldError, UseFormRegister } from 'react-hook-form';

interface PasswordFieldProps {
  label: string;
  name: string;
  placeholder: string;
  register: UseFormRegister<any>;
  error: FieldError | undefined;
}

const PasswordField = ({
  label,
  name,
  placeholder,
  register,
  error,
}: PasswordFieldProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <FormField
      label={label}
      name={name}
      type={isPasswordVisible ? 'text' : 'password'}
      placeholder={placeholder}
      register={register}
      error={error}
      additionalButton={
        <button
          type="button"
          className={styles.toggleButton}
          onClick={() => setIsPasswordVisible((prev) => !prev)}
        >
          {isPasswordVisible ? <FaRegEyeSlash /> : <FaRegEye />}
        </button>
      }
    />
  );
};

export default PasswordField;
