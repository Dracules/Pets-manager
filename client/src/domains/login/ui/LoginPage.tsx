import { SubmitHandler, useForm } from 'react-hook-form';
import { isApiError } from '../../../shared/api/apiClient';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Auth from '../../../shared/api/authApi';
import { yupResolver } from '@hookform/resolvers/yup';
import loginSchema from '../model/validation/loginSchema';
import { LoginFormInput } from '../model/form-input.interface';
import styles from './css/AuthPages.module.css';
import FormField from './FormField';
import AuthLayout from './AuthLayout';
import SubmitButton from './SubmitButton';
import { useLocation } from 'react-router';
import { ROUTES } from '../../../shared/routes/constants/routes';
import PasswordField from './PasswordField';

export default function LoginPage() {
  const methods = useForm<LoginFormInput>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      login: '',
      password: '',
    },
  });

  const location = useLocation();
  const state = location.state as { isJwtExpired: boolean | undefined } | null;
  const isJwtExpired = state?.isJwtExpired ?? false;

  const [message, setMessage] = useState(() => {
    if (isJwtExpired)
      return {
        text: 'Your session has expired. Please, log in again.',
        error: true,
      };
    return { text: '', error: false };
  });
  const { token, login } = useAuth();

  const [isButtonClicked, setIsButtonClicked] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;
  const errors = methods.formState.errors;

  const onSubmit: SubmitHandler<LoginFormInput> = async (data) => {
    setMessage({ text: '', error: false });
    setIsButtonClicked(true);
    try {
      const result = await Auth.signIn(data.login, data.password);
      if (result.access_token && result.refresh_token) {
        login(result);
      } else setMessage({ text: 'Something wrong!', error: true });
    } catch (e) {
      setIsButtonClicked(false);
      if (isApiError(e) && e.response?.status === 401) {
        setMessage({ text: 'Wrong login or password!', error: true });
      } else {
        setMessage({
          text: 'Error: ' + (e instanceof Error ? e.message : String(e)),
          error: true,
        });
      }
    }
  };
  if (token.access_token && !isButtonClicked) {
    return <AuthLayout title={'You have already been authorized!'} />;
  }

  return (
    <AuthLayout
      title={'Login'}
      message={message}
      footerLink={{
        to: ROUTES.REGISTER,
        text: "Don't have an account? Sign up",
      }}
    >
      {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset disabled={isSubmitting} className={styles.fieldset}>
          <FormField
            label={'Login'}
            name={'login'}
            placeholder={'Enter login'}
            register={register}
            error={errors.login}
          />
          <PasswordField
            label={'Password'}
            name={'password'}
            placeholder={'Enter password'}
            register={register}
            error={errors.password}
          />
          <SubmitButton title={'Login'} isSubmitting={isSubmitting} />
        </fieldset>
      </form>
    </AuthLayout>
  );
}
