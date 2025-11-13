import React, { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { AuthContext } from "../AuthContext/AuthContext";
import { auth } from "../Firebase/firebase.init";

const googleProvider = new GoogleAuthProvider();
const AuthProvider = ({ children }) => {
  //declare state that will use:
  const [user, setUser] = useState(null);
  //set loading state:
  const [loading, setLoading] = useState(true);
  //---------------------(start)-----------------------function for registration command,value:
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
  //---------------------(end)-----------------------function for registration command,value:
  //-------------------(start)--------------login korar command, value:
  const loginUser = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };
  //-------------------(end)--------------login korar command, value:

  //---------------(start)---------------google login ar command,value:
  const googleLogin = () => {
    return signInWithPopup(auth, googleProvider);
  };
  //---------------(end)---------------google login ar command,value:

  //-----------------(start)------------------signOut ar command, value:
  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  };

  //-----------------(end)------------------signOut ar command, value:

  //-----------------(start)--------------------ovserber set korlam,jeno data gulu save thake authProvider er moddhe:

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    //এটা cleanup function

    // এই অংশটা চলে যখন component বন্ধ (unmount) হয়ে যায় বা effect আবার চালু হওয়ার আগে।
    //***এখন, এই listener চলতেই থাকবে

    // যতক্ষণ না তুমি একে বন্ধ করো,
    // এটা Firebase-এর সাথে যুক্ত থাকবে, আর তোমার setUser() বারবার চলতে থাকবে।

    //  কিন্তু তুমি যখন unsubscribe() চালাও:
    // unsubscribe();

    // তখন তুমি Firebase-কে basically বলছো —

    // “এখন থেকে আমাকে আর ইউজারের পরিবর্তন সম্পর্কে জানিও না।”

    // মানে listener disconnect হয়ে যায়।
    //  তাই Firebase আর setUser()-এ নতুন data পাঠাবে না।

    //  কিন্তু — “পুরোনো data থাকবে না” কথাটা একটু আলাদা

    // Firebase listener বন্ধ হয়ে গেছে

    // কিন্তু তোমার React state (user) এখনো আগের মতোই থাকবে

    // মানে তুমি setUser(currentUser) দিয়ে যা state-এ রাখছো,
    // unsubscribe() সেটা delete করে না — শুধু update বন্ধ করে দেয়। */
    return () => {
      unsubscribe();
    };
  }, []);
  //-----------------(end)--------------------ovserber set korlam,jeno data gulu save thake authProvider er moddhe:
  const authInfo = {
    createUser,
    user,
    loading,
    loginUser,
    googleLogin,
    logOut,
  };
  return (
    <div>
      <AuthContext value={authInfo}>{children}</AuthContext>
    </div>
  );
};

export default AuthProvider;
