# Changelog

AI Driven Development Templateの利用者へ影響する変更を記録する。

形式は[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)を参考にし、template release versionは[Semantic Versioning](https://semver.org/)に従う。成果物の`schema_version`、rule version、prompt versionはtemplate release versionとは独立して管理する。

## Unreleased

## 2.0.0-alpha.6

### Fixed

- テンプレートからの初期導入でSecurity Validationの利用先設定を最初のPR前に確認し、実行先が一致しない場合はCIに `policy_repository_mismatch` と確認箇所を表示します（#135）。

[更新方法](docs/common/v2-release-readiness.md#alpha-6-release-notes)

## 2.0.0-alpha.5

### Changed

- 初期設定で全体設計を整理した後、後続Issueの候補・優先順位・依存関係・実施順序をまとめて合意します。AIは合意した範囲のIssueを発行し、参照先と順序を開発計画に記録します（#128）。

- テンプレート本体のPRで、最新コミットの全CI成功後にCodexへ日本語でレビューを依頼する手順を記載しました（#130）。

[更新方法](docs/common/v2-release-readiness.md#alpha-5-release-notes)

## 2.0.0-alpha.4

### Changed

- 「外部AIレビュー」の表現を「PR上のAIレビュー」に揃えました。設定済みのサービスへのPRコメント依頼と、サービス側のイベント起動の違いを案内します。AIは既存設定を確認してから、未確認の項目だけを質問します（#123）。

[更新方法](docs/common/v2-release-readiness.md#alpha-4-release-notes)

## 2.0.0-alpha.3

### Added

- [AI利用方針](docs/common/ai-usage-policy.md)、利用先の設定ひな形、生成コードの確認観点、Issue・PRでの利用記録と事故時の初動を追加。既存の利用先は `docs/ai-usage.md` がない場合だけ追加し、記入済みの設定を維持してください。
- 開発体制・Issue発行後の対応・外部AIレビューを初期設定でまとめて確認します。Issue対応とPRレビューには別々のエージェントを指定でき、依頼者・実行先・権限・利用枠の未確認事項をAIが尋ねます（#111、#116、#118）。

### Fixed

- Security Validationの検査結果が保持できる対象数を10,000件、引数数を10,010件に拡張しました。Semgrepの検査済みパスを照合し、Flutter標準の `@` を含むファイル名、上限超過の診断、追加した検査IDのSummary表示に対応します（#110）。
- `AGENTS.md` や `docs/common/development-rules.md` を編集しても、同梱テストのハッシュ値を手で更新する必要がなくなりました。保存した計画と現在のルールの不一致は引き続き検出します（#113）。

[更新方法と既知の制約](docs/common/v2-release-readiness.md#alpha-3-release-notes)

## 2.0.0-alpha.2

### Changed

- 初回に開発体制が不明ならAIが質問し、回答とPR方針を記録します。1人開発と明示した場合は原則として検証後に通常PRを直接作成します（#104）。
- 会話での修正依頼も、文書や設定を含め、既存Issueの確認から必要な発行、コミット、push、PR提出まで進めます（#105）。

[更新方法と既知の制約](docs/common/v2-release-readiness.md#alpha-2-release-notes)

## 2.0.0-alpha.1

v2の最初の試用版です。通常の会話開発から始め、計画・状態・依存関係などの検査を必要に応じて追加できます。導入方法と既知の制約は[公開文案](docs/common/v2-release-readiness.md#alpha-release-notes)にまとめています。公開済みの版と公開日は[GitHub Releases](https://github.com/gorillaimo/ai-driven-dev-template/releases)で確認できます。

### Security

- 管理ツール6か所の間接依存fast-uriを3.1.8から3.1.9へ更新し、URI解析・正規化に関する4つの既知問題を修正。各ツールが実際に使用する依存を対象に、安全な文字列入力による回帰テストを追加。

### Added

- READMEにテンプレートの利用案内を追加。テンプレートガイドの図で、人間・AI・検査ツールの役割と、AIレビューから人間のレビューへ進む流れを説明。
- 複数PRの検査計画・隔離Git/固定command実行・証拠失効・元Issueへの修正要求をintegration/v1として追加。保存済み結果からP1へ投影し、安全なIssue要約を専用permitとgithub/v2の別journalで公開する。合成権限と実Git/隔離試験を区別し、実モデル・production Runner・無人運転・自動mergeは有効化しない。
- 共通仕様とデモで合意した画面を、関連Issueの受け入れ条件、テスト、PRの画面比較へ引き継ぐ手順を追加。
- PR本文に「AIレビューと指摘への対応」欄を追加。実施方法と対象commit、指摘ごとの対応、再確認と未対応の内容を確認できる。
- v2公開前の確認資料を追加。必須機構、導入と段階移行、既知の制約、公開手順を整理し、通常の会話で確認済みの範囲を採用確認表へ反映。
- チーム開発でDraft PRをIssue担当者が確認してから正式レビューへ進める手順を、AGENTS/開発規約・マニュアル・記録/PR様式へ追加。確認対象commitと本人の回答を記録し、head/担当変更時に再確認。明示された1人開発は担当者確認と最終レビューをまとめられる。GitHub側の機械的な強制チェックは追加しない。
- 上限判定APIを合成入力で実行する例と、複数Issueの継続開発・個別PR・AIレビュー・保存/報告の会話例を追加。確認表と初期導入例に目的別の案内を設け、文書2 Issueの限定した並行開発で確認した範囲と未実証の条件を整理。初期導入例の固定commit・当時の検査範囲は保持。
- 設定・累積・注入した時計/残量から継続/新規停止/保存優先を返す任意の`decideContinuationBudget`を既存continuation入口へ追加。操作別候補・修正の局所保留、残量の複数枠/鮮度/故障を有限な入力と固定codeで確認。既存P7試験入口で検査し、実残量取得・AI起動・実停止/保存・会話手順への自動接続は行わない。
- AIが自律実行の設定・環境能力・候補・上限を確認し、保存・再開へ進む手順をAGENTS/開発規約へ接続。GitHub向けの開始・保存/終了・再開の記録例を追加し、累積や未実施の検査を引き継ぐ方法を案内。残量自動取得・常時監視/強制停止・別AIの自動起動は含まない。
- 自律実行の既定設定`.ai-workflow/autonomy.yaml`、独立したautonomy/v1形式、既存schema入口のオフライン適合検査を追加。型・範囲・閾値順序/並列数の不整合を拒否し、設定変更と手編集/検査方法を案内。設定の合成・自動適用、利用枠取得・実行時停止は有効化しない。
- 自律実行の既定値・設定変更と停止・再開の設計を追加。運用マニュアルに作業量・時間・残量による停止の既定値、今回だけの指定・今後の既定値変更・設定確認の依頼例を整理。テンプレートガイドには作業選択・保存・再確認・停止を説明する別図を掲載。残量取得や自動制御の実装、Releaseの有効化は含まない。
- Security Validationの取得準備に任意の時間診断を追加。固定tool/DB工程の単調時計計測を、機密情報を含まない有限のstderr JSONへ分離し、時計/出力故障時も既存の取得結果を維持。cache・検査省略・合否再利用は導入せず、Semgrep image pullなどの未計測範囲も案内。
- v2ガイドの提供範囲を通常の会話開発・任意の検査/管理ツール・実験用接続に整理。GitHub/P1〜P7とCIの現在の入口・必要環境を案内し、固定した初期導入の7package/1267件と現行全CIを区別。実運用の保留とRelease条件は維持。
- 運用マニュアルにPRテンプレート全項目の意味・確認先・人間のレビュー観点を追加。参考資料でQuality Gates、チェック欄、CI結果と未検証の読み方、説明・修正依頼、承認とマージの違いを案内。
- AIに任せるセキュリティ検査・AIレビュー・指摘修正を運用マニュアルへ明記。変更影響と工程境界での検査、pushごとの現行CI、結果の自動再利用の未実装を区別し、必須検査や証拠条件を維持。

- 次の許可済みIssueを選び直す継続制御の合成host library、continuation/v1の5成果物、保護journal・停止/照合・合算上限・安全な要約を追加。既存P3/P4/P5/P6を通す合成E2Eと境界試験をNode22/24 CIへ接続。native接続・実モデル/料金・実GitHubの一般run投稿・production採用・無人運転は未評価で、v2 stableは作成しない。

- 認証済み依頼・上限付き台帳・モデル仲介・固定Codex CLI/Docker adapterを持つ隔離Runnerの実験実装と、模擬応答による境界試験を追加。実provider・永続書込み容量制限・単一/2Issueの実AI試行・production採用は後続Issue #66で扱い、実験実装のマージ後もproduction起動を拒否する。P4の読戻し専用revalidate APIを追加し、既存v1契約と手動運用を維持。

- Project v2の明示移行・純粋batch plannerと単一LinuxホストのPython/SQLite排他台帳を追加。共有領域・変更パス・実行枠/claim枠・世代・停止/復旧を検査し、P3署名/限定GitHub仲介と接続。合成例、読み取り専用CLI、導入/復旧文書、実並行プロセス/COMMIT前後の強制終了試験をNode22/24のCIへ接続。Project v1と既存推薦は維持。実AI起動・隔離・会話からの自律継続とstable Releaseは含まない。

- GitHub限定実証用のcontroller・固定manifestと手動Actions入口の接続を追加。専用stepでApp鍵をrepo外へ保存し、発行/失効を含むAPI予算、mutation前の実読戻し、公開可能な結果JSON、失効/cleanup不明での停止を検査。合成issuerと実GitHubの評価を分け、本番の自律運用は有効化しない。

- GitHub全量snapshot、Ed25519依頼/承認の照合、最小権限App transport、有限操作broker、repo外の永続journalと応答不明の読戻し、P1 event投影をgithub/v1として追加。合成テストをWorkflow Validationへ接続し、人間とAIの接続準備を分けた手順と限定実証入口を追加。実証環境の採用、会話認証・worker起動・複数Issue予約は別途確認。

- アプリ/テンプレート/実行環境を分けるsecurity/v1、固定Gitleaks/OSV-Scanner/Semgrep CE/Trivy adapterと隔離実行、アプリCI→P1の検証記録接続、合成例・負のテスト、独立したread-only Security Validationを追加。secret/原文を公開せず、未実行・古いDB・故障・期限切れ例外を成功にしない。実Agent Runner/自動修正/実host・LLMへの検査は有効化しない。

- execution/v1の検証・別AIレビュー・セキュリティ/統合結果・実行条件・報告/eventの記録形式、合成YAML例、読み取り専用の整合checkerと明示path loaderを追加。対象commit・改訂・鮮度・指摘の再確認を検査し、Node22/24の既存CIへ専用テストを接続。実scanner/AI起動や自律実行の有効化は含まない。設計書・作業経緯・詳細記録の役割を明記。

- 継続依頼を起点にAIが担当Issueを選んで自律的に進め、人間へ報告する追加設計を承認し、後続実装Issue #46〜#52を整理。検証・別AIレビュー・修正反復、セキュリティ検査、統合検証、停止/復旧と段階実装を記載。夜間実行・朝の確認は利用例であり、既存規約・コード・schema・CI・VERSIONの変更や新機構の有効化は含まない。
- テンプレートの特徴と利点を、GitHubでの記録共有、AIへの指示負担の軽減、段階的な導入、分担・引継ぎ、人間レビュー前のAIによる検証・修正・再検証、検証根拠、ツール・開発言語への対応として整理。現在の運用と、未提供の別AIレビューの標準工程管理・複数Issue自動並行実行を区別。
- テンプレートガイドに役割・情報の受け渡しと開発フローのグラフ図を追加し、人間・AI・検査コード・GitHub Actionsの役割、アプリ自身のテストとの違いを明記。Mermaid原本とSVGを同梱。
- 具体的な作業の指示と、次に行う作業の判断をAIに任せる依頼の両方に対応するv2運用マニュアルへ刷新し、初回プロンプトの掲載先をセットアップへ統一。AIによるIssue発行・文書準備と、人間が判断する点を明確化。
- 初期設定・詳しい依頼例・検査ツール・担当調整の詳細手順を別資料へ整理。担当調整は、必要な場面と人間が決めることを先に案内し、開発体制を確認するタイミングも明記。各案内の日本語表現を校正。
- v2試用前の実装/Release条件の確認表と、隔離した導入・v1段階移行・手動fallbackの合成例を追加。推薦/Project Goldenの提供状況と、全回帰7package/Golden最小5packageの案内を整合。実案件への採用承認とRelease判断は別途行う。

- 既存GoldenハーネスへのProject用4adapterと25固定合成case、共通原本/重要値/禁止結果・非変更/オフラインの統合テスト、既存CI接続の契約確認と導入/限界/fallback文書。既存12caseと合わせ37caseを検証し、実排他・Dispatcher障害・Releaseの保証とは区別する。

- 確認済み台帳/集約元入力/人間・AI依頼を既存checkerで再検査し、本人の次作業1件またはCoordinator向け候補を決定的に返す読み取り専用推薦library、独立context/result v1、安全loader、合成例・専用テストと最小CI接続。待機/不明/競合は停止し、担当・claim・工程を自動実行しない。

- 明示GitHub確認snapshotとIssue checker元入力を読み取り専用集約するlibrary、context/checkpoint/result schema v1、安全な明示path loader、event prefix照合、不整合検出・保守的feature状態、合成例と専用テスト・最小CI接続。実GitHub取得・自動修復・次Issue推薦は行わない。

- Issues-onlyの手動Coordinator運用手順、担当割当・claim・進捗・解除・交代・不整合照合の6種類のMarkdownコメント様式、正常/復旧の机上検証例。自動操作・原子的排他・自動stale解放は提供しない。

- 指定人間のmember・ownership・capacityを確認snapshotから検査するオフラインlibrary、独立context/result schema v1、明示path loader、合成例と専用テスト・最小CI接続。実認証・権限付与・担当/claim操作は行わない。

- feature依存DAG・共有領域の保守的なwave・計画改訂を検査するオフラインlibrary、明示path loader、独立context/result schema v1、テストと最小CI接続。割当・claim操作は行わない。

- Project設定・静的delivery plan・人間のteam台帳のschema v1、Issues-only/manualの合成YAML記入例、既存共通定義を再利用するオフライン形式テストと最小CI接続。

- Node.js 22/24でテンプレートの静的テスト・Golden Testを自動実行するread-only GitHub Actionsと、保存Issue成果物の形式・参照検査、CI契約テスト。

- ワークフローのオフラインGolden Testハーネス、必須11観点の固定合成fixture、期待・禁止結果の比較、入力境界と非実行・非変更のテスト。

- Brownfield解析の読み取り専用ガイド、Low/Medium/HighのMD/YAML記入例、同梱例のオフライン適合テスト。

- フェーズ境界の追跡性checker、正本AC/変更台帳、型付き対応経路、参照確認、期限付き抑制、追加schemaとオフラインテスト。

- 適応的計画・状態遷移・履歴改訂・再開候補を検査するオフラインlibrary、context/result/state拡張schema v1、合成fixtureと回帰テスト。

- モジュール式ルールのmetadata/context/resolution schema v1、legacy always-on参照、オフライン解決・plan v1投影library、条件・依存・競合・循環・ファイル境界の回帰テスト。

- Issue成果物の共通定義とplan/state/traceability/BrownfieldのJSON Schema v1、YAMLテンプレート、合成fixtureのオフライン形式テスト。
- Issue内部の適応的実行計画、状態管理と再開、追跡性検査、モジュール式ルール、Brownfield解析、Golden Testの設計。
- 複数feature、Issue、開発者、AIエージェントを対象とするproject orchestration、依存DAG、team、claim、手動Coordinatorの設計。
- v1 / v2のrelease policy、`VERSION`、v1からv2へのmigration guide。

### Important

- alphaの試用結果に応じて、成果物の形式や運用手順が変わる可能性があります。v1からは独自変更と作業履歴を保持し、必要な機能から[段階的に導入](docs/common/migration-v1-to-v2.md)してください。
- schema v1、template、モジュール式ルール解決libraryは利用可能。計画・状態・再開候補の静的checkerも利用可能。追跡性checkerとBrownfield手順・深度別テンプレートも利用可能。オフラインGolden Testも利用可能。Issue内部ワークフローのGitHub Actions統合も利用可能であり、運用は従来のIssue契約と人間承認を維持する。
- GitHub Projects、中央Dispatcher、外部Agent Runnerはv2.0.0の必須条件ではなく、運用実績に応じたopt-in候補。

## [1.0.0] - 2026-08-07

### Added

- フェーズ境界の追跡性checker、正本AC/変更台帳、型付き対応経路、参照確認、期限付き抑制、追加schemaとオフラインテスト。

- 適応的計画・状態遷移・履歴改訂・再開候補を検査するオフラインlibrary、context/result/state拡張schema v1、合成fixtureと回帰テスト。

- モジュール式ルールのmetadata/context/resolution schema v1、legacy always-on参照、オフライン解決・plan v1投影library、条件・依存・競合・循環・ファイル境界の回帰テスト。

- GitHub Issueを開発の最小単位とするIssue First運用。
- assignee、`ready-for-ai`、着手コメント、branch、PRによる人間とAIの責務境界。
- 要件、設計、API、テスト、実装をリポジトリで管理するEverything as Code運用。
- 変更リスク分類、Quality Gates、TDD、Architecture、Prototype、Brownfield事前調査の運用規約。
- Issue契約とPRリンクを確認するGitHub Actions。

### Release boundary

- Tag: `v1.0.0`
- Commit: `f343151ef62cdc1d5ec3fe0cb2d3cfea7d4a0921`
- 位置付け: Issue #8でv2向けadaptive workflow設計を追加する直前の履歴基準。

[1.0.0]: https://github.com/gorillaimo/ai-driven-dev-template/releases/tag/v1.0.0
