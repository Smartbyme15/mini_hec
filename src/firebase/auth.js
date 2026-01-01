import { app } from './firebase/config.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, FacebookAuthProvider, OAuthProvider } from "firebase/auth";

// Signup
export const signupUser = (email, password) => createUserWithEmailAndPassword(auth, email, password);

// Login
export const loginUser = (email, password) => signInWithEmailAndPassword(auth, email, password);

// Social login
export const socialLogin = async (providerName) => {
  let provider;
  if (providerName === "google") provider = new GoogleAuthProvider();
  if (providerName === "facebook") provider = new FacebookAuthProvider();
  if (providerName === "apple") provider = new OAuthProvider("apple.com");

  return await signInWithPopup(auth, provider);
};
export default{auth};