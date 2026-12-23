# AI Driven Development Template

GitHubのIssueとPRを使って、人間とAIが開発を進めるためのテンプレートです。AIが設計・実装・テスト・検査・AIレビューを進め、結果をPRにまとめます。人間は目的を伝え、必要な承認を行い、最終レビューでマージを判断します。作業を具体的に指示することも、「進めてください」と次の作業の選択を任せることもできます。

- 特徴と開発の流れを確認する。[テンプレートガイド](docs/common/template-guide.md)
- 新規開発や既存プロジェクトへの導入を始める。[初期セットアップと最初の依頼例](docs/common/operations-setup.md)
- 普段の依頼、PRレビュー、中断後の再開を確認する。[運用マニュアル](docs/common/operations-manual.md)

初期設定でAIが開発体制、Issue発行後の対応、PR上のAIレビューのうち未確認の項目を尋ね、回答を [開発体制とPR方針](docs/development-team.md) に記録します。全体要件と構成を整理した後は、後続Issueの候補と依存関係・順序をまとめて示し、合意した範囲を発行します。

テンプレート本体のバージョンは[VERSION](VERSION)に記載しています。`alpha`は試用版です。公開済みの版と利用上の注意は[GitHub Releases](https://github.com/gorillaimo/ai-driven-dev-template/releases)で確認できます。

[変更履歴](CHANGELOG.md) / [公開方針](docs/common/versioning-policy.md) / [移行ガイド](docs/common/migration-v1-to-v2.md) / [試用前の確認表](docs/common/v2-adoption-checklist.md)

## 利用先プロジェクトのREADMEひな形

このテンプレートからリポジトリを作成したら、初期セットアップでREADMEのタイトルと冒頭の紹介をアプリの説明に書き換えます。以下の欄を埋め、利用者がセットアップから起動・開発まで進められるようにしてください。READMEの更新もAIに依頼できます。

### 概要

TBD

### 対象ユーザー

TBD

### 主な機能

- TBD

### 技術スタック

- Frontend: TBD
- Backend: TBD
- Infrastructure: TBD
- Auth / Hosting: TBD

### セットアップと起動

```bash
TBD
```

### 開発コマンド

```bash
TBD
```

## AI駆動開発の進め方

AIはリポジトリの規約とIssueを確認して作業します。準備後の依頼方法とPRレビューは[運用マニュアル](docs/common/operations-manual.md)、AI向けの入口は[AGENTS.md](AGENTS.md)を参照してください。

開発管理用の検査ツールはNode.jsで動きます。アプリの言語に合わせた起動・ビルド・テスト手順は、このREADMEの開発コマンド欄に記載してください。[検査ツールの利用詳細](docs/common/workflow-tools-guide.md)

## ライセンス

MIT License
