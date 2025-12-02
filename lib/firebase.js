// Firebase SDKから必要な関数をインポート
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

/**
 * Firebase設定オブジェクト
 * 環境変数から各種認証情報を取得
 * .env.localファイルに設定する必要があります
 */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY, // FirebaseプロジェクトのAPIキー
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, // 認証ドメイン
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID, // プロジェクトID
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET, // ストレージバケット
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID, // メッセージング送信者ID
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID, // アプリID
};

/**
 * Firebaseアプリの初期化
 * 既に初期化されている場合は既存のインスタンスを使用
 * これにより、重複初期化を防ぎます
 */
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

/**
 * Firebase Authentication インスタンス
 * ユーザー認証に使用します
 */
const auth = getAuth(app);

// 他のファイルで使用できるようにエクスポート
export { app, auth };
