// Reactのフック関数をインポート
import { useState } from 'react';
// Firebase Authentication関数
import { sendPasswordResetEmail } from 'firebase/auth';
// Firebase設定
import { auth } from '@/lib/firebase';
// Next.jsのリンクコンポーネント
import Link from 'next/link';
// Next.jsのルーティング機能
import { useRouter } from 'next/router';

/**
 * パスワードリセットページコンポーネント
 * メールアドレスを入力してパスワードリセット用のメールを送信します
 */
export default function ChangePassword() {
  // フォーム入力の状態管理
  const [email, setEmail] = useState(''); // メールアドレス
  const [error, setError] = useState(''); // エラーメッセージ
  const [message, setMessage] = useState(''); // 成功メッセージ
    const router = useRouter(); // ページ遷移用

  /**
   * パスワードリセットメール送信処理
   * @param {Event} e - フォーム送信イベント
   */
  const handleResetPassword = async (e) => {
    e.preventDefault(); // フォームのデフォルト送信を防ぐ
    setError(''); // エラーメッセージをクリア
    setMessage(''); // 成功メッセージをクリア

    try {
      // Firebaseでパスワードリセットメールを送信
      await sendPasswordResetEmail(auth, email);
      
      // 成功メッセージを表示
      setMessage('パスワードリセットメールを送信しました。メールをご確認ください。');
      
      // メールアドレス入力欄をクリア
      setEmail('');
    } catch (error) {
      // Firebaseのエラーコードに応じて適切なメッセージを表示
      switch (error.code) {
        case 'auth/invalid-email':
          setError('無効なメールアドレスです');
          break;
        case 'auth/user-not-found':
          setError('ユーザーが見つかりません');
          break;
        default:
          // その他のエラー
          setError('エラーが発生しました: ' + error.message);
      }
    }
  };

  // リダイレクト先を作成
  const redirectTo = router.query.redirect || '/';

  return (
    <div className="container">
      <div className="form-wrapper">
        <h1>パスワードリセット</h1>
        <p className="description">
          登録されているメールアドレスを入力してください。
          パスワードリセット用のリンクを送信します。
        </p>
        <form onSubmit={handleResetPassword}>
          <div className="form-group">
            <label htmlFor="email">メールアドレス</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="example@email.com"
            />
          </div>
          {error && <div className="error">{error}</div>}
          {message && <div className="success">{message}</div>}
          <button type="submit" className="btn-primary">リセットメールを送信</button>
        </form>
        <div className="link-section">
          <p>
            <Link href={`/signin?redirect=${redirectTo}`}>サインインに戻る</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
