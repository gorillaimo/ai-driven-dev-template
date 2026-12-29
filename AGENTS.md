# AGENTS.md

このリポジトリで作業するAIエージェントは、最初にこのファイルを読み、詳細規約として `docs/common/development-rules.md` を必ず参照すること。

## 最重要ルール

- 作業対象の読取り・送信・操作前に[AI利用方針](docs/common/ai-usage-policy.md)と[利用先の設定](docs/ai-usage.md)を確認する。事故の疑いがあれば該当作業を止め、非公開で報告する。
- issueを開発の最小単位として扱う。
- 新規立ち上げ・既存導入の初期設定では、全体設計の整理後に[後続Issueの計画](docs/common/development-rules.md#project-issue-plan)を先に提示する。候補・優先順位・依存関係・最初に進める範囲をまとめて合意し、発行したIssueと実施順序を記録してから個別機能へ着手する。
- 会話からの修正依頼も、文書・設定を含めて[依頼からPR提出までの手順](docs/common/development-rules.md#request-to-pr)に従う。変更前に既存Issueを確認し、なければ発行する。担当と着手条件を確認し、原則として検証・コミット・push・PR作成まで進める。
- GitHub issue本文、関連ドキュメント、受け入れ条件を作業契約とする。
- issue外の改善、リファクタリング、仕様追加を勝手に実装しない。
- 不明点は推測で埋めず、確認事項としてユーザーに提示する。
- 実装前に要件、設計、API定義、テスト観点を確認する。
- 担当（assignee）未設定のissueには着手しない。
- issue確認時にマルチエージェント化が有効か判断し、有効な場合は分割案を提示して人間の承認を得る。
- 複数エージェントで作業する場合は、primary agentまたは統合担当者、担当範囲、変更予定ファイルを確認してから着手する。
- 実装は最小差分で行い、作業完了時に検証結果と未検証事項を報告する。

## 必ず読むドキュメント

- `docs/common/development-rules.md`: AI向けの開発規約
- `docs/common/operations-manual.md`: 人間向けの運用手順
- `docs/common/quality-gates.md`: NFR、Security、Resiliency の品質ゲート
- 作業の選択・継続を任された場合は、[継続依頼の手順](docs/common/development-rules.md#continuation-procedure)と[設定・停止・再開の設計](docs/common/native-continuation-design.md)を確認し、設定・上限・候補・保存記録を照合してから進める。
- `docs/system-context.md`: アプリ全体の前提、存在する場合は必ず参照
- `docs/architecture.md`: 採用アーキテクチャ、技術スタック、デフォルト構成との差分、存在する場合は必ず参照
- `docs/prototype.md`: プロトタイプの範囲、合意した画面、仕様への反映先。関連するissueの準備・着手時に必ず参照
- GitHub issue本文: 対応issueがある場合は必ず参照

## 作業開始時の確認

初期設定・着手・再開時に[開発体制とPR方針](docs/development-team.md)を参照する。開発体制・Issue発行後の対応・PR上のAIレビューについて、未確認の項目を初回にまとめて人間へ質問し、[確認と記録の手順](docs/common/development-rules.md#development-team)に従って回答を記録する。連携を利用する場合は、[実行先の確認手順](docs/common/operations-reference.md#ai-connection-identity)に従い、設定や記録で確認できない点をAIから尋ねる。

テンプレートから作成したリポジトリの初回準備では、最初のPR前に[Security Validationの利用先設定](docs/common/operations-setup.md#security-adoption)を確認する。コピー元用の設定が残っていれば、導入作業として扱い、利用先で承認済みの設定を確認するか、初回の設定PRに含める。

対応issueがある場合、AIは実装前に以下を要約すること。

- issueの目的
- 受け入れ条件
- スコープと非スコープ
- 影響範囲
- 参照したドキュメント
- 不明点
- 実装前に更新すべきドキュメント

`ready-for-ai` ラベルがないissueは、実装前に不足情報を確認すること。
担当（assignee）はissueの責任を持つ人間のGitHubアカウントとして扱うこと。担当（assignee）が未設定のissueは、実装前に担当の設定を確認すること。
複数エージェント化が有効な場合は、各エージェントの担当範囲、変更可能ファイル、統合担当者、単一エージェントで進める場合と比べた利点とリスクを提示し、人間の承認を得ること。

## 実装前の原則

- STEP 0: `docs/system-context.md` の合意済み共通仕様と参照先、`docs/architecture.md` の技術構成を確認する。
- 任意 STEP 0.5: デモを使った場合は、合意した仕様・画面を人間と確認し、仕様文書と関連issueに反映する。手順は[開発規約](docs/common/development-rules.md#prototype-handoff)を参照する。
- issueの準備・着手時は、関連する共通仕様や採用画面を受け入れ条件に結びつける。仕様の不足・矛盾や変更の必要があれば実装前に確認する。
- STEP 1: `docs/requirements/[issue-number]-[feature].md` を作成または更新する。
- STEP 2: `docs/design/[issue-number]-[feature].md` を作成または更新する。
- STEP 3: API変更がある場合は `docs/api/openapi.yaml` を更新する。
- STEP 3.5: `docs/common/quality-gates.md` を確認し、NFR、Security、Resiliency の該当有無を整理する。
- STEP 4: 受け入れ条件に対応するテストを先に作成し、その後に実装する。

テンプレート本体の改善issueでは、利用先プロジェクトに不要な履歴ドキュメントを残さないため、原則として `docs/requirements/` や `docs/design/` にissue別ドキュメントを作成しない。issue本文と既存共通ドキュメント更新で要件・設計整理を代替する。

## GitHub運用

- PR作成・修正push後は、記録された方法と[PR上のAIレビューの依頼条件](docs/common/operations-reference.md#external-ai-review)を確認する。利用合意があり、作業完了かつ最新headの全CI成功後に限り、依頼済みかを照合してから依頼する。

- PR本文には対応issueを `Closes #123` の形式で記載する。
- PRの提出は[担当者確認から正式レビューへの手順](docs/common/development-rules.md#pr-owner-confirmation)に従う。チーム開発・体制不明では担当者確認までDraftを維持し、明示された1人開発では原則として必要な検証後に通常PRを直接作成し、担当者確認と最終レビューをまとめる。
- PR本文には受け入れ条件ごとの対応、更新したドキュメント、実行した検証、残課題を記載する。
- アーキテクチャ、共通定義、API、認証、Infrastructureに影響する変更は、実装前に人間の承認を得る。

## Review guidelines

以下はテンプレート本体 `gorillaimo/ai-driven-dev-template` をマージ先とするPRに適用する。利用先プロジェクトでは、それぞれの `docs/development-team.md` に記録したレビュー方針に従う。

- Codexは、レビューの指摘、指摘の理由、全体の要約を日本語で記述する。ファイルパス、識別子、引用は確認に必要な表記を使う。
- PRを提出するAIは、作業完了かつ最新のheadの全CI成功後に、同じheadへの依頼がないことを確認して以下のコメントを投稿する。結果と対象headをPRの「AIレビューと指摘への対応」に記録する。最終レビューとマージは人間が判断する。

```text
@codex review

このPRをレビューしてください。指摘とレビューの要約は日本語でお願いします。
```
