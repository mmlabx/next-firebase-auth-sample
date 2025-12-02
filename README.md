# Firebase認証アプリ

Next.js (Page Router) と Firebase Authentication を使用した認証システムのデモアプリケーションです。

## 機能

- ✅ サインアップ(メール認証付き)
- ✅ サインイン
- ✅ パスワードリセット
- ✅ 認証保護されたページ(ページB, ページC)
- ✅ ログイン状態の管理

## セットアップ

### 1. Firebase プロジェクトの作成

1. [Firebase Console](https://console.firebase.google.com/) にアクセス
2. 新しいプロジェクトを作成
3. Authentication を有効化
4. Sign-in method で「メール/パスワード」を有効化

### 2. Firebase 設定の取得

1. プロジェクト設定 > 全般 > マイアプリ から Web アプリを追加
2. Firebase SDK の設定情報をコピー

### 3. 環境変数の設定

`.env.local` ファイルを編集し、Firebase の設定情報を入力してください:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
```

### 4. 依存関係のインストールと起動

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## ページ構成

- `/` - ホームページ
- `/signup` - サインアップページ
- `/signin` - サインインページ
- `/change-password` - パスワードリセットページ
- `/page-b` - 認証保護されたページ
- `/page-c` - 認証保護されたページ

## 使用技術

- **Next.js** (Page Router) - Reactフレームワーク
- **Firebase Authentication** - 認証サービス
- **React Context API** - 状態管理

## メール認証について

サインアップ時に確認メールが送信されます。メールのリンクをクリックしてメールアドレスを確認してください。メール認証が完了していない場合、ログインできません。

## 注意事項

- `.env.local` ファイルは Git にコミットしないでください
- 本番環境では適切なセキュリティ設定を行ってください
- Firebase のセキュリティルールを適切に設定してください
