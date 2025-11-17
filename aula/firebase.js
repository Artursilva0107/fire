
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCY226RqYYJFHaZpUyFMnEedDZGaIOqrvI",
    authDomain: "aula1-e347f.firebaseapp.com",
    projectId: "aula1-e347f",
    storageBucket: "aula1-e347f.firebasestorage.app",
    messagingSenderId: "537569494674",
    appId: "1:537569494674:web:0c5ab56b0753ee30a3c84b",
    measurementId: "G-DW6KT9WZRT"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  console.log(app);