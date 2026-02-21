import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyAot5bsQsk9NGk3dsaK-gjIgM6Kox6x8Po",
  authDomain: "e-commerce-stainless-steel.firebaseapp.com",
  projectId: "e-commerce-stainless-steel",
  storageBucket: "e-commerce-stainless-steel.firebasestorage.app",
  messagingSenderId: "652485329853",
  appId: "1:652485329853:web:08650c708652f1cc3808d4",
  measurementId: "G-Y1X324GTSP"
};
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(withEventReplay())
  ]
};
