import { UseFormRegister, FieldError } from 'react-hook-form';
import styles from './css/AuthPages.module.css';

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  register: UseFormRegister<any>;
  error: FieldError | undefined;
  additionalButton?: React.ReactNode;
}

const FormField = ({
  label,
  name,
  type = 'text',
  placeholder,
  register,
  error,
  additionalButton,
}: FormFieldProps) => {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>

      <div className={styles.inputWrapper}>
        <input
          {...register(name)}
          type={type}
          className={`${styles.input} ${additionalButton ? styles.inputWithToggle : ''} ${error ? styles.inputError : ''}`}
          placeholder={placeholder}
        />
        {additionalButton}
      </div>

      {error && <span className={styles.errorMessage}>{error.message}</span>}
    </div>
  );
};

export default FormField;
