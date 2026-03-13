# manga-viewer

## プロジェクト概要
Windows用のシンプルなコミックビューアアプリケーション

## 技術スタック
- **フレームワーク**: Tauri
- **UI**: React + TypeScript
- **スタイリング**: Tailwind CSS + shadcn/ui（部分的に使用）
- **開発環境**: Docker (WSL2上)

## 機能要件

### 初期バージョン
- イメージファイルの簡単な閲覧機能のみ
- 画像ファイルのキャッシュ機能

### 設計方針
- シンプルな構成
- 軽量で高速な動作
- 最小限の機能から開始

## 開発環境

### ポート設定
- Tauri開発サーバー: 1420
- Vite開発サーバー: 5174(コンテナ内は5173)

### Docker構成
- Node.js 20
- Rust (Tauri用)
- npm パッケージマネージャー

## セットアップ手順
1. `docker-compose up -d` でコンテナ起動
2. `docker-compose exec manga-viewer bash` でコンテナに入る
3. 依存関係のインストール: `npm install`
4. 開発サーバー起動: `npm run dev`
