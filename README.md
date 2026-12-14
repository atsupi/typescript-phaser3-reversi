# typescript-phaser3-reversi

[![CI](https://github.com/atsupi/typescript-phaser3-reversi/actions/workflows/ci.yml/badge.svg)](https://github.com/atsupi/typescript-phaser3-reversi/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Phaser 3](https://img.shields.io/badge/Phaser-3.x-8A2BE2)

TypeScript と Phaser 3 で実装したブラウザ動作のリバーシ（オセロ）ゲームです。盤面判定・石の反転ロジックを純粋な TypeScript モジュールに分離し、Vitest で単体テストを検証しています。

## Tech Stack

- **Language:** TypeScript (Strict Mode)
- **Game Framework & Bundler:** Phaser 3, Vite
- **Testing & CI:** Vitest, GitHub Actions

## Getting Started

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev

# 型チェック & 盤面ロジック単体テストの実行
npx tsc --noEmit && npx vitest run
```
