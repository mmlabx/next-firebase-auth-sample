// グローバルスタイルをインポート
import "@/styles/globals.css";
// 認証プロバイダーをインポート
import { AuthProvider } from '@/context/AuthContext';

/**
 * Next.jsのカスタムAppコンポーネント
 * 全ページで共通の処理やレイアウトを定義します
 * @param {Object} props
 * @param {React.Component} props.Component - 現在表示するページコンポーネント
 * @param {Object} props.pageProps - ページコンポーネントに渡すプロパティ
 */
export default function App({ Component, pageProps }) {
  return (
    // AuthProviderでアプリ全体を包むことで、
    // すべてのページで認証状態にアクセスできるようにする
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}
