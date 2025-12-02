// Reactのフック関数をインポート
import { useState } from 'react';
// Next.jsのルーティング機能
import { useRouter } from 'next/router';
// Firebase Authentication関数
import { signInWithEmailAndPassword } from 'firebase/auth';
// Firebase設定
import { auth } from '@/lib/firebase';
// Next.jsのリンクコンポーネント
import Link from 'next/link';

/**
 * サインインページコンポーネント
 * メールアドレスとパスワードでログインします
 */
export default function SignIn() {
  // フォーム入力の状態管理
  const [email, setEmail] = useState(''); // メールアドレス
  const [password, setPassword] = useState(''); // パスワード
  const [error, setError] = useState(''); // エラーメッセージ
  const router = useRouter(); // ページ遷移用

  /**
   * サインイン処理
   * @param {Event} e - フォーム送信イベント
   */
  const handleSignIn = async (e) => {
    e.preventDefault(); // フォームのデフォルト送信を防ぐ
    setError(''); // エラーメッセージをクリア

    try {
      // Firebaseでメール/パスワード認証を実行
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // メールアドレスの確認状態をチェック
      if (!userCredential.user.emailVerified) {
        setError('メールアドレスが確認されていません。確認メールをご確認ください。');
        // 未確認の場合はログアウト
        await auth.signOut();
        return;
      }

      // ログイン成功後、元々アクセスしようとしていたページ、
      // またはクエリパラメータで指定されたページへ遷移
      // 指定がない場合はページBへ
      const redirectTo = router.query.redirect || '/';
      router.push(redirectTo);
    } catch (error) {
      // Firebaseのエラーコードに応じて適切なメッセージを表示
      switch (error.code) {
        case 'auth/invalid-email':
          setError('無効なメールアドレスです');
          break;
        case 'auth/user-disabled':
          setError('このアカウントは無効化されています');
          break;
        case 'auth/user-not-found':
          setError('ユーザーが見つかりません');
          break;
        case 'auth/wrong-password':
          setError('パスワードが間違っています');
          break;
        case 'auth/invalid-credential':
          // 最新のFirebaseではこのエラーコードが使われる
          setError('メールアドレスまたはパスワードが間違っています');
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
        <h1>サインイン</h1>
        <form onSubmit={handleSignIn}>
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
          <div className="form-group">
            <label htmlFor="password">パスワード</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="パスワードを入力"
            />
          </div>
          {error && <div className="error">{error}</div>}
          <button type="submit" className="btn-primary">ログイン</button>
        </form>
        <div className="link-section">
          <p>
            <Link href={`/change-password?redirect=${redirectTo}`}>パスワードを忘れた方</Link>
          </p>
          <p>
            アカウントをお持ちでない方は{' '}
            <Link href={`/signup?redirect=${redirectTo}`}>サインアップ</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
