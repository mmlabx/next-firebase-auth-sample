import { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, // 認証状態の変化を監視
  signOut as firebaseSignOut, // Firebase サインアウト関数
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

/**
 * 認証コンテキスト
 * アプリ全体で認証状態を共有するためのContext
 */
const AuthContext = createContext({});

/**
 * 認証コンテキストを利用するためのカスタムフック
 * @returns {Object} user - 現在のユーザー情報, loading - 読み込み状態, signOut - ログアウト関数
 */
export const useAuth = () => useContext(AuthContext);

/**
 * 認証プロバイダーコンポーネント
 * アプリ全体を包み、認証状態を提供します
 * @param {Object} props - コンポーネントのプロパティ
 * @param {React.ReactNode} props.children - 子要素
 */
export const AuthProvider = ({ children }) => {
  // 現在ログインしているユーザー情報を保持
  const [user, setUser] = useState(null);
  
  // 認証状態の読み込み中かどうかを示すフラグ
  const [loading, setLoading] = useState(true);

  /**
 * useEffect: コンポーネントのマウント時に実行
   * Firebase Authenticationの状態変化を監視します
   */
  useEffect(() => {
    // 認証状態の変化を監視するリスナーを設定
    // ユーザーがログイン/ログアウトすると自動的に呼ばれる
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user); // ユーザー情報を更新
      setLoading(false); // 読み込み完了
    });

    // クリーンアップ関数: コンポーネントのアンマウント時にリスナーを解除
    return () => unsubscribe();
  }, []);

  /**
   * サインアウト関数
   * Firebaseからユーザーをログアウトさせます
   */
  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  // 認証情報を子コンポーネントに提供
  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
