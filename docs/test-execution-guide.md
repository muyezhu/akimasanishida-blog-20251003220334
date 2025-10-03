# テスト実行ガイド - ページネーション機能

このドキュメントでは、`src/lib/pagination.ts` のテストを実行する方法を初心者向けに説明します。

## 前提条件

このプロジェクトでは以下のツールを使用しています：
- **Node.js**: JavaScriptランタイム（バージョン18以上推奨）
- **pnpm**: パッケージマネージャー
- **Jest**: テストフレームワーク

## セットアップ

### 1. 依存関係のインストール

まず、プロジェクトのルートディレクトリで以下のコマンドを実行して、必要なパッケージをインストールします：

```bash
pnpm install
```

このコマンドは `package.json` に記載されているすべての依存関係をインストールします。

## テストの実行方法

### 方法1: 特定のテストファイルを実行する

ページネーションのテストのみを実行する場合：

```bash
pnpm test src/lib/__tests__/pagination.test.ts
```

### 方法2: すべてのテストを実行する

プロジェクト全体のテストを実行する場合：

```bash
pnpm test
```

### 方法3: ウォッチモードでテストを実行する

ファイルを変更するたびに自動的にテストを再実行する場合：

```bash
pnpm test:watch
```

ウォッチモードを終了するには、`q` キーを押します。

## テスト結果の見方

テストを実行すると、以下のような出力が表示されます：

```
 PASS  src/lib/__tests__/pagination.test.ts
  paginatePost
    Basic functionality
      ✓ should return posts for the first page (2 ms)
      ✓ should return remaining posts for the last page (1 ms)
      ... (その他のテスト)

Test Suites: 1 passed, 1 total
Tests:       20 passed, 20 total
```

- **✓**: テストが成功したことを示します
- **✗**: テストが失敗したことを示します（失敗した場合）
- **Test Suites**: テストファイルの総数と成功/失敗数
- **Tests**: 個別のテストケースの総数と成功/失敗数

## テストカバレッジの確認

テストがコードのどれくらいをカバーしているかを確認するには：

```bash
pnpm test -- --coverage src/lib/__tests__/pagination.test.ts
```

これにより、以下のような情報が表示されます：
- **Statements**: 実行されたステートメントの割合
- **Branches**: テストされた条件分岐の割合
- **Functions**: 呼び出された関数の割合
- **Lines**: 実行された行の割合

## テストファイルの構造

`src/lib/__tests__/pagination.test.ts` には以下のテストカテゴリが含まれています：

1. **Basic functionality**: 基本的な機能のテスト
   - 最初のページの取得
   - 最後のページの取得
   - 正確な件数の返却

2. **Edge cases**: エッジケースのテスト
   - 存在しないページ
   - 無効なページ番号（0、負の数）
   - 空の配列の処理

3. **Large dataset handling**: 大量データの処理
   - 1000件のデータでのページネーション

4. **Data integrity**: データの整合性
   - 元の配列が変更されないこと
   - 正しい順序でデータが返されること

## トラブルシューティング

### エラー: `jest: not found`

依存関係がインストールされていない場合に発生します。以下を実行してください：

```bash
pnpm install
```

### エラー: `Cannot find module '@/types/post'`

TypeScriptのパスエイリアスが正しく設定されていない場合に発生します。`jest.config.js` と `tsconfig.json` が正しく設定されていることを確認してください。

### テストが失敗する場合

1. エラーメッセージを確認して、どのテストが失敗したかを特定
2. 失敗したテストのアサーション（`expect`文）を確認
3. 実装コード（`src/lib/pagination.ts`）が仕様通りに動作しているか確認

## 開発のヒント

### デバッグモードでテストを実行

より詳細な情報を見たい場合：

```bash
NODE_ENV=test pnpm test -- --verbose
```

### 特定のテストケースのみを実行

`describe.only()` または `it.only()` を使用して、特定のテストケースのみを実行できます：

```typescript
it.only('should return posts for the first page', () => {
  // このテストのみが実行される
});
```

### テストをスキップ

一時的にテストをスキップしたい場合は、`describe.skip()` または `it.skip()` を使用：

```typescript
it.skip('should handle large number of posts', () => {
  // このテストはスキップされる
});
```

## まとめ

テストは品質の高いコードを維持するために重要です。定期的にテストを実行し、新しい機能を追加する際は必ずテストも追加するようにしましょう。