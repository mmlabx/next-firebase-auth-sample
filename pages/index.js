// Next.jsのリンクコンポーネント
import Link from 'next/link';

/**
 * ホームページコンポーネント
 * アプリケーションのトップページ
 * 各ページへのナビゲーションリンクを提供します
 */
export default function Home() {
  return (
    <div className="container">
      <div className="home-wrapper">
        {/* アプリケーションのタイトル */}
        <h1>Firebase認証アプリ</h1>
        
        {/* アプリケーションの説明 */}
        <p className="description">
          Next.js Page RouterとFirebase Authenticationを使用した認証システムのデモアプリケーションです。
        </p>
        
        {/* 各ページへのナビゲーションリンク */}
        <div className="nav-links">
          <Link href="/signup" className="btn-primary">
            サインアップ
          </Link>
          <Link href="/signin" className="btn-secondary">
            サインイン
          </Link>
          <Link href="/page-b" className="btn-secondary">
            保護されたページB
          </Link>
          <Link href="/page-c" className="btn-secondary">
            保護されたページC
          </Link>
        </div>
      </div>
    </div>
  );
}
