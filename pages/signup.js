// Reactのフック関数をインポート
import { useState } from 'react';
// Next.jsのルーティング機能
import { useRouter } from 'next/router';
// Firebase Authentication関数
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
// Firebase設定
import { auth } from '@/lib/firebase';
// Next.jsのリンクコンポーネント
import Link from 'next/link';

/**
 * サインアップページコンポーネント
 * 新規ユーザー登録とメール認証を行います
 */
export default function SignUp() {
  // フォーム入力の状態管理
  const [email, setEmail] = useState(''); // メールアドレス
  const [password, setPassword] = useState(''); // パスワード
  const [confirmPassword, setConfirmPassword] = useState(''); // パスワード確認
  const [error, setError] = useState(''); // エラーメッセージ
  const [message, setMessage] = useState(''); // 成功メッセージ
  const router = useRouter(); // ページ遷移用

  /**
   * サインアップ処理
   * @param {Event} e - フォーム送信イベント
   */
  const handleSignUp = async (e) => {
    e.preventDefault(); // フォームのデフォルト送信を防ぐ
    setError(''); // エラーメッセージをクリア
    setMessage(''); // 成功メッセージをクリア

    // パスワードの一致確認
    if (password !== confirmPassword) {
      setError('パスワードが一致しません');
      return;
    }

    // パスワードの長さチェック（Firebaseの最小要件）
    if (password.length < 6) {
      setError('パスワードは6文字以上にしてください');
      return;
    }

    try {
        // Firebaseで新規ユーザーを作成
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        
        // 確認メールを送信
        await sendEmailVerification(userCredential.user);
        
        // ダイアログボックスで成功メッセージを表示
        alert('登録が完了しました。確認メールを送信しました。メールをご確認ください。');

        // リダイレクト先を作成
        const redirectTo = router.query.redirect || '/';
      
        // OKが押されたらサインインページへ遷移
        // 現在のページURLをクエリパラメータとして渡す
        router.push(`/signin?redirect=${redirectTo}`);
    } catch (error) {
      // Firebaseのエラーコードに応じて適切なメッセージを表示
      switch (error.code) {
        case 'auth/email-already-in-use':
          setError('このメールアドレスは既に使用されています');
          break;
        case 'auth/invalid-email':
          setError('無効なメールアドレスです');
          break;
        case 'auth/weak-password':
          setError('パスワードが弱すぎます');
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
        <h1>サインアップ</h1>
        <form onSubmit={handleSignUp}>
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
              placeholder="6文字以上"
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">パスワード(確認)</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="パスワードを再入力"
            />
          </div>
          {error && <div className="error">{error}</div>}
          {message && <div className="success">{message}</div>}
          <button type="submit" className="btn-primary">登録</button>
        </form>
        <div className="link-section">
          <p>
            既にアカウントをお持ちですか？{' '}
            <Link href={`/signin?redirect=${redirectTo}`}>サインイン</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
