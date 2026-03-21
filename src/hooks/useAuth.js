import { useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  EmailAuthProvider,
  linkWithCredential,
  sendPasswordResetEmail,
  fetchSignInMethodsForEmail,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase/config';
import useStore from '../store/useStore';

const googleProvider = new GoogleAuthProvider();

export function useAuth() {
  const { user, setUser } = useStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });
    return unsubscribe;
  }, []);

  const loginWithEmail = async (email, password) => {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  };

  const registerWithEmail = async (name, email, password) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName: name });
    return result.user;
  };

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  };

  // Отправить письмо для сброса/установки пароля
  const resetPassword = async (email) => {
    await sendPasswordResetEmail(auth, email);
  };

  // Привязать email+пароль к уже существующему Google аккаунту
  const linkEmailPassword = async (password) => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.email) throw new Error('Нет активного пользователя');
    const credential = EmailAuthProvider.credential(currentUser.email, password);
    await linkWithCredential(currentUser, credential);
    setUser({ ...currentUser });
  };

  // Проверить какими методами зарегистрирован email
  const getSignInMethods = async (email) => {
    return await fetchSignInMethodsForEmail(auth, email);
  };

  // Есть ли у текущего пользователя email/password провайдер
  const hasPasswordProvider = () => {
    if (!auth.currentUser) return false;
    return auth.currentUser.providerData.some(p => p.providerId === 'password');
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return {
    user,
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle,
    resetPassword,
    linkEmailPassword,
    getSignInMethods,
    hasPasswordProvider,
    logout,
  };
}
