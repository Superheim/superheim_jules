import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          login: 'Login',
          signup: 'Sign Up',
          dashboard: 'Dashboard',
          logout: 'Logout',
          email: 'Email',
          password: 'Password',
          confirmPassword: 'Confirm Password',
          dontHaveAccount: "Don't have an account? ",
          alreadyHaveAccount: 'Already have an account? ',
        },
      },
      es: {
        translation: {
          login: 'Iniciar Sesión',
          signup: 'Registrarse',
          dashboard: 'Tablero',
          logout: 'Cerrar Sesión',
          email: 'Correo Electrónico',
          password: 'Contraseña',
          confirmPassword: 'Confirmar Contraseña',
          dontHaveAccount: '¿No tienes una cuenta? ',
          alreadyHaveAccount: '¿Ya tienes una cuenta? ',
        },
      },
    },
  });

export default i18n;
