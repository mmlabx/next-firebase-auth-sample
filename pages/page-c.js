// Reactのフック関数をインポート
import { useEffect } from 'react';
// Next.jsのルーティング機能
import { useRouter } from 'next/router';
// 認証コンテキストのカスタムフック
import { useAuth } from '@/context/AuthContext';

/**
 * 保護されたページCコンポーネント
 * ログインしているユーザーのみがアクセスできます
 * 未ログインの場合は自動的にサインインページへリダイレクトします
 */
export default function PageC() {
  // 認証状態を取得
  const { user, loading, signOut } = useAuth();
  const router = useRouter(); // ページ遷移用

  /**
   * 認証状態の監視
   * ユーザーがログインしていない場合、サインインページへリダイレクト
   */
  useEffect(() => {
    // 読み込み完了後、ユーザーがログインしていない場合
    if (!loading && !user) {
      // 現在のページURLをクエリパラメータとして渡す
      router.push(`/signin?redirect=${router.pathname}`);
    }
  }, [user, loading, router]); // これらの値が変更されたら再実行

  // 認証状態の読み込み中は「読み込み中...」を表示
  if (loading) {
    return (
      <div className="container">
        <div className="loading">読み込み中...</div>
      </div>
    );
  }

  // ユーザーがログインしていない場合は何も表示しない
  // （useEffectでリダイレクト処理が行われる）
  if (!user) {
    return null;
  }

  /**
   * サインアウト処理
   * ログアウト後、サインインページへ遷移
   */
  const handleSignOut = async () => {
    await signOut(); // Firebaseからログアウト
    router.push('/signin'); // サインインページへ遷移
  };

  return (
    <div className="container">
      <div className="page-content">
        <h1>ページC</h1>
        <div className="user-info">
          <p>ようこそ、{user.email}さん</p>
          <p>メール確認: {user.emailVerified ? '✓ 確認済み' : '未確認'}</p>
        </div>
        <div className="content-section">
          <h2>ページCのコンテンツ</h2>
          <p>このページもログインしたユーザーのみが閲覧できます。</p>
          <p>ページBとは別の保護されたページの例です。</p>
        </div>
        <button onClick={handleSignOut} className="btn-secondary">
          ログアウト
        </button>
      </div>
    </div>
  );
}
