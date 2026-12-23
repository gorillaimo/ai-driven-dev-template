# AI Driven Development Template

AIエージェントと人間が、GitHub issueを作業契約として共有しながら開発を進めるための、**AI駆動開発向けテンプレート**です。

このテンプレートは、要件定義、設計、API定義、テスト先行の実装、検査、AIレビュー、PR作成までをIssue起点で進めます。営業デモ、要件確認、画面遷移確認、技術検証が必要な場合は、通常の本実装に入る前に任意でプロトタイプを作成し、動く試作品から得た知見を要件定義や設計へ反映できます。

また、要件、設計、API仕様、テスト観点、運用ルールをリポジトリ内のファイルとして管理する **Everything as Code** の考え方に沿っています。AIエージェントは、口頭の指示や暗黙知ではなく、GitHub issue と `docs/` 配下のドキュメントを根拠に作業します。

このガイドでは、テンプレートの機能と仕組みを紹介します。リポジトリのREADMEには、テンプレートの入口と、利用先でアプリの情報を記入するひな形があります。[README](../../README.md)

初回の依頼は[セットアップ](operations-setup.md)にある新規開発・既存導入のプロンプトを使います。作業内容を具体的に指示でき、次に行う作業の判断をAIに任せたいときは「進めてください」と依頼することもできます。準備後の依頼方法やレビューは[運用マニュアル](operations-manual.md)で確認できます。詳しい依頼例は[参考資料](operations-reference.md)、コマンドは[検査ツールの利用詳細](workflow-tools-guide.md)を必要なときに参照します。v2の採用範囲と確認状況は[試用前の確認表](v2-adoption-checklist.md)、再現手順は[隔離した導入・移行例](../examples/v2-adoption/README.md)にあります。

## 特徴と利点

**GitHubのIssue・PRを使い、AIへの依頼から成果物の確認まで、共通の手順で進められます。**
初回の依頼例と運用手順があるため、AIへの頼み方や、次にどの工程へ進むかに迷ったときの手がかりになります。

| 特徴 | 開発で役立つこと |
| :--- | :--- |
| GitHubのIssue・PRを中心に進める | 目的・担当・作業記録・レビューを、コードと同じ場所で共有できます。判断の経緯を後から確認でき、既存のGitHub運用にも組み込めます |
| 次の作業の判断をAIに任せられる | AIがIssueや記録を読み、必要な調査・設計・実装・テスト・検査・AIレビューを整理します。具体的な指示もでき、工程ごとの長いプロンプトや検査コマンドを人間が毎回用意する負担を減らせます |
| 必要な範囲から導入できる | 単一Issueの運用から始め、計画・担当・進捗を扱うProjectの仕組みは必要に応じて追加できます。専用の常駐実行基盤を用意せずに始められます |
| 担当と作業範囲を明確にする | Issueごとに責任を持つ人間を決め、複数人・複数AIでは担当領域と統合担当を共有します。作業の分担や、記録を使った引継ぎを進めやすくします |
| 人間の最終レビュー前にAIがレビューする | AIはテストやセキュリティ検査を実行し、要件・差分・実際の検証結果をレビューします。独立レビューが必要な変更は、実装とは別のAIがレビューします。指摘を承認された範囲で修正・再検証し、PRに結果と残る課題をまとめます |
| 要件と検証結果を対応付ける | 受け入れ条件に対する設計・テスト・検証の記録を残し、検査コードでも形式や対応関係を確認できます。人間がPRで確認する根拠を揃えられます |
| AIツールや開発対象に合わせて使える | 共通の規約・Issue・文書をCodexやClaude Codeなどで共有できます。管理用の検査はNode.jsで動き、開発するアプリの言語や本番環境とは分けて利用できます |

利用にはAI開発ツールの設定とGitHubへの接続が必要です。人間は目的・必要な設計・成果物を確認します。
複数人での担当割当や競合の調整は、人間の判断を前提にしています。
通常の会話開発では、作業中のAIがテスト・検査・AIレビュー・指摘対応を進め、結果をPRにまとめます。並列作業や独立レビューに使える機能は、AIが利用中の環境で確認します。実行できない検査・レビューは未実施として報告します。

## 現在使える範囲と導入条件

まず通常の会話開発から始め、必要な機能を追加します。

| 使いたいこと | 現在の範囲 | 用意するもの・読む資料 |
| :--- | :--- | :--- |
| AIに依頼してIssue・設計・実装・レビュー・PRを進める | 規約と記録をAIが読み、許可された作業を進める通常の使い方 | AI開発ツールとGitHub接続。[初期セットアップ](operations-setup.md)から始める |
| 計画・現在地・要件とテストの対応を検査する | schema/checker/Goldenを必要な範囲で利用可能 | Node.js 22以上と採用するツールの依存。[検査ツール](workflow-tools-guide.md) |
| 複数人の担当・依存・進捗を整理する | Project台帳、手動Coordinator、集約・推薦を任意で利用可能 | 調整する人間と必要な記録。[担当調整](manual-coordinator.md) |
| セキュリティ検査やGitHub操作をコードで接続する | 固定scanner、取得・操作仲介の部品を提供。利用先の設定・採用は個別に確認 | [セキュリティ検査](workflow-tools-guide.md#security) / [GitHub接続準備](github-boundary-setup.md) |
| 自律実行の作業量・停止条件を決める | 設定と適合検査、AIが上限・保存・再開を確認する手順を提供。残量自動取得・常時監視/強制停止は未実装 | [自律実行の既定値と設定](operations-manual.md#autonomous-settings) |

必要な開発環境と接続は、利用するAIツール・アプリ・採用する検査に合わせて確認します。AIツールへのGitHub接続と、任意の操作仲介部品が使うGitHub Appは区別します。

IssueのイベントでAIを起動する場合は、利用先でサービスを設定します。PR上のAIレビューは、設定済みのCodexなどにPRコメントで依頼できます。サービス側で自動起動する方法を選ぶ場合は起動条件を確認します。初期設定ではAIが、利用する方法、依頼できる人、実行先や利用枠のうち未確認の点を尋ねます。[連携の確認手順](operations-reference.md#ai-connection-identity)

## 全体像：誰が何をするか

**人間が目的と必要な判断を伝え、AIが次の作業を選びます。AIは実装、テスト・検査、AIレビューまで進め、結果をPRにまとめます。**
人間が工程ごとの指示や検査コマンドを覚える負担を減らします。図では、人間を青、AIを緑、ローカルの検査コードを黄、GitHub Actionsを紫、共有する記録を灰色で示します。

![人間が目的・承認・マージを判断し、AIが作業を選んで実装・検査・AIレビューを進める役割図](../assets/template-guide/responsibility-map.svg)

[図を拡大する](../assets/template-guide/responsibility-map.svg) / [Mermaidの原本](../assets/template-guide/responsibility-map.mmd)

| 担当 | 行うこと |
| :--- | :--- |
| 人間 | 目的・優先順位を決め、必要な設計・担当調整を確認し、承認とPRの最終レビュー・マージを判断する |
| AI | Issue・文書・実際の作業状況から次の作業を選び、調査、Issue発行、文書更新、テスト先行の実装、検査、AIレビューと指摘対応を進め、結果をPRにまとめる |
| ローカルの検査コード | AIが用意した元入力を決められた規則で検査し、結果・不足・停止理由・次の候補を返す |
| GitHub Actions | IssueやPR等のイベントを契機に、Issue・PRの記載、テンプレートのテスト、保存したIssue成果物、セキュリティを検査する |

AIは自然言語の規約やIssueを読みます。検査コードには、計画・状態・確認記録などをYAML/JSONの元入力として渡します。
Issue/PRには作業契約・担当・着手・レビューの記録を残し、リポジトリには文書と各Issueの成果物を保存します。全員が手編集する共有Project状態ファイルは作りません。

## 開発フロー：依頼から次の作業まで

初回は[セットアップ](operations-setup.md)の依頼例を使います。AIは開発体制、Issue発行後の対応、PR上のAIレビューのうち、未確認の項目をまとめて質問します。回答は次回も参照できるよう [開発体制とPR方針](../development-team.md) に記録します。扱える情報や操作の範囲も、[AI利用方針](ai-usage-policy.md)と[利用先の設定](../ai-usage.md)で確認します。
### 初期設定で後続Issueを計画する

全体要件と構成を整理した後、AIが後続Issueの候補・優先順位・依存関係をまとめて提示します。人間が順序と発行する範囲を確認し、AIが合意したIssueを発行して計画に参照先を残します。準備のための調査・全体設計Issueは、この計画を作る前に発行できます。[後続Issueの計画手順](development-rules.md#project-issue-plan)

```mermaid
flowchart TD
  accTitle: 初期設定から後続Issueを発行するまで
  accDescr: AIが全体要件と構成を整理し、後続Issueの候補・優先順位・依存関係を提示する。人間と順序・発行範囲を合意した後、AIが合意したIssueを発行して計画を記録する。
  context["全体要件・構成を整理"]
  candidates["Issue候補・優先順位・依存を提示"]
  agreement["人間と実施順序・発行範囲を合意"]
  record["Issueを発行し、計画に記録"]
  context --> candidates --> agreement --> record
```

### 1件のIssueを進める

初期設定後は、開発計画と着手条件を照合して対象Issueを選びます。対象が決まっている単発の修正も、ここから進められます。

作業中は具体的な指示で進め方を調整できます。次の作業の判断をAIに任せる場合は、AIが記録から進捗と次に必要な作業を確認します。

![Issueの整理、実装・検査、PR提出の流れ。チーム・体制不明ではDraftで担当者が提出を確認する。PR上のAIレビューを使う場合は最新の変更でCIがすべて成功してから依頼し、人間が最終判断する](../assets/template-guide/development-flow.svg)

[図を拡大する](../assets/template-guide/development-flow.svg) / [Mermaidの原本](../assets/template-guide/development-flow.mmd)

図は1件のIssueを進める代表例です。AIは担当者・着手条件・依存関係・必要な承認を確認し、変更内容に応じて工程を選びます。実装を含むIssueではテストを先に用意し、必要なセキュリティ検査とAIレビューを行います。必須の検査やレビューが揃わない場合は保留し、修正や人間への確認を行います。

実装中のAIレビューには、変更に応じて必要な独立レビューも含まれます。PR上のAIレビューは、PR提出後に行う任意の追加工程です。利用する設定がある場合は、作業が完了し、最新の変更でCIがすべて成功してから、同じ変更に対する依頼がないことを確認して依頼します。結果や指摘への対応はPRに記録し、最終レビューとマージは人間が判断します。[PR上のAIレビューの手順](operations-reference.md#external-ai-review)

AIレビューの指摘、対応、再確認の結果は、PR本文の「AIレビューと指摘への対応」欄で確認できます。[PR本文の読み方](operations-manual.md#pr本文の項目ごとの読み方)

**チーム開発や体制が不明な場合は、Draft PRを用意します。** 現在のIssue担当者が最新の変更を確認し、必要な検証とAIレビューが揃ってから正式レビューへ進めます。1人開発と明示されている場合は、原則として通常PRを直接作成し、担当者確認と最終レビューをまとめられます。[担当者確認とPRレビュー](operations-manual.md#担当者確認から正式レビューへ進む)

複数人・複数AIでの作業が必要になったら、AIが[担当調整の手順](manual-coordinator.md)から必要な箇所と判断事項を案内します。マージ・本番反映・Releaseは、それぞれの対象と影響を確認して判断します。

### 自律実行：作業・保存・再確認を繰り返す

AIは[継続依頼の手順](development-rules.md#continuation-procedure)に従い、合意済みの開発計画と現在のIssueを照合し、設定・上限・担当Issueを確認して、許可範囲で作業・保存・次候補の確認を行います。人間が毎回、次のIssueを指定する必要はありません。コードは保存設定を検査し、任意の[判断補助](workflow-tools-guide.md#autonomy-budget)で上限や停止条件も判定できます。AIは工程の区切りで実態と結果を確認し、作業・保存・停止へ進みます。残量自動取得・常時監視による強制停止・別AIの自動起動は未実装です。

![継続依頼を受けたAIが記録と上限を確認し、着手できるIssueの作業・検査・AIレビューと保存を繰り返す。着手できないときは作業を区切って報告する](../assets/template-guide/autonomous-flow.svg)

[図を拡大する](../assets/template-guide/autonomous-flow.svg) / [Mermaidの原本](../assets/template-guide/autonomous-flow.mmd)

再開時はAIが保存した記録と現在のIssue・PRの状態を照合します。利用枠を取得できない環境では、残量を不明と記録し、件数と時間で区切ります。保存に失敗した場合は、確認できた保存先と残る作業を報告します。

各Issueの作業には、必要なテスト・セキュリティ検査・AIによるレビューを含みます。独立レビューが必要な変更では、実装担当とは別の実行コンテキストのAIが、要件・差分・検証結果を確認します。指摘があれば修正・再検証し、必要な再レビューを行います。必須レビューを実行できない場合は未実施として保留します。人間はその結果を確認し、マージを判断します。

並列に進める場合は、環境の対応と分担を確認し、変更の競合や組合せも検証します。条件が揃わない作業は保留します。

準備できたPRは人間が随時確認できます。判断待ちのIssueは保留し、AIは他の独立したIssueを進められます。マージが必要な下流Issueは待ちます。進められる候補がなくなったときや上限で止まるときは、成果・未完了・再開手順を報告します。既定値と変更の依頼例は[自律実行の設定](operations-manual.md#autonomous-settings)にまとめています。

## コードが担当する領域

### ローカルの検査ツール

これらは開発管理用のNode.jsコードです。開発するアプリの言語や本番runtimeは問いません。必要な検査をAIや開発者が呼び出し、元入力を渡して使います。

| コード | 主な入力 | 返す結果・確認すること |
| :--- | :--- | :--- |
| `tools/workflow-schema/` | 同梱のIssue/Project成果物・調査結果の記入例とテスト入力 | schemaで定義した形式への適合をテストする。任意ファイルを指定する汎用CLIではない |
| `tools/workflow-rules/` | ルールのmetadataと適用条件 | 適用するルールと順序、依存・競合・未知条件。既存規約を常時維持する |
| `tools/workflow-check/` | 計画・状態・履歴と確認記録 | 工程や改訂の整合性、停止理由、再開する工程の候補 |
| `tools/workflow-trace/` | 受け入れ条件・設計・テスト・検証等の対応表 | 対応漏れや参照先の不整合 |
| `tools/workflow-project/` | 計画・メンバー台帳、確認済みの担当やIssueの情報 | 開発順序・担当条件・進捗の集約・次の作業候補。採用は任意 |
| `tools/workflow-execution/` | 検証・別AIレビュー等の記録 | 提出記録の対象・鮮度・参照・指摘対応が整合するか。実検証やAI起動は別 |
| `tools/workflow-security/` | 検査profile・実scannerと結果 | 対象/版/鮮度・実結果を検査。templateと利用先アプリを区別 |
| `tools/workflow-github/` | GitHub実状態、署名付き依頼・承認、有限の操作要求 | 取得の不足・権限・headを照合し、許可した操作と読戻しを記録。利用には別途接続設定が必要 |
| `tools/workflow-dispatch/` | Project v2、全量snapshot、承認・claimの記録 | 候補と共有領域・実行枠を照合し、専用台帳で予約・停止・復旧を管理。AIの起動は別 |
| `tools/workflow-integration/` | 固定したmain/PR/head、検査profile | PRの組合せを一時環境で検証し、失効・修正要求を記録。実モデル起動は行わない |
| `tools/workflow-continuation/` | 任意の判断補助は設定・累積・時刻・残量、実験hostは合成依頼/全量候補/run | [判断補助](workflow-tools-guide.md#autonomy-budget)は上限と停止理由を返す。実験hostは次batch選択・照合・報告。実会話/実モデルへの自動接続は未提供 |
| `tools/workflow-golden/` | 固定した入力と正解見本 | テンプレートの判定が見本から変わっていないか。既存12＋Project25の37ケースを比較 |
| `tools/workflow-ci/` | 保存されたIssue成果物 | 形式や識別子・参照の整合性。保存Projectの自動走査は行わない |

検査コードが返すpassや候補は、担当の確定や実行の承認ではありません。GitHubの実状態・本人・権限・証拠の確認は、AIや人間が接続ツール等で行い、必要な記録を元入力へ反映します。`workflow-project`自体が実GitHubを収集・更新することはありません。

### GitHub Actionsで自動実行する検査

| 契機 | workflow | 行うこと |
| :--- | :--- | :--- |
| Issueの作成・更新等 | `issue-contract-check.yml` | 必要項目の有無を調べ、ready-for-ai/needs-info等のラベルや不足のコメントを反映する。仕様や承認の妥当性は判断しない |
| PRの作成・更新等 | `pr-issue-link-check.yml` | 対応Issueのリンクと「実行した検証」の記載を確認する |
| PRの作成・更新、main更新、手動起動 | `workflow-validation.yml` | Node.js 22/24の回帰・Golden・保存Issue検査と、模擬応答による実CLI/Dockerの隔離境界を検査する |
| PRの作成・更新、main更新、手動起動、定期実行 | `security-validation.yml` | 固定scannerでテンプレート自身のsecret・依存・ソース・構成を検査する |

`Workflow Validation`は読み取り専用です。Issue契約チェックによるラベル更新と区別し、自動承認・マージ・デプロイは行いません。
GitHub上の隔離境界試験は実モデルを呼ばず、通常の利用者に同じDocker環境を必須化しません。scannerの版・DB取得やimage準備には通信を使うため、CI全体をオフラインとは扱いません。
AIが実際のstep/logを確認し、結果と未検証事項をPRへまとめます。

### 開発するアプリのコードとテスト

アプリの機能、API、画面、データ処理などは、AIが承認された範囲で実装し、そのアプリに適したテストを用意して実行します。続いて、必要な検査とAIレビューを行い、結果と指摘への対応をPRにまとめます。
上記のテンプレート運用テストとは別に、利用先アプリのbuild/testやCIを設定します。このテンプレートの`Workflow Validation`がアプリのテストまで自動実行するわけではありません。
具体的なコマンドと入力・結果の読み方は[検査ツールの利用詳細](workflow-tools-guide.md)を参照してください。

## バージョンとリリース

- 手元のテンプレートの版は[VERSION](../../VERSION)、公開済みの版は[GitHub Releases](https://github.com/gorillaimo/ai-driven-dev-template/releases)を参照
- 変更履歴: [CHANGELOG](../../CHANGELOG.md)
- Release基準: [バージョン方針](versioning-policy.md)
- 移行と試用: [移行ガイド](migration-v1-to-v2.md) / [試用前の確認表](v2-adoption-checklist.md)

v1は文書と人間承認を中心に進める運用です。v2には、Issueの計画・状態・再開候補・対応関係や、任意のProject計画・メンバー確認・集約・推薦を検査する機構を追加しています。`alpha`は試用版で、成果物の形式や運用が変わる可能性があります。提供範囲は上記の確認表にまとめています。
template本体のversionと成果物の`schema_version`は独立しており、template v2で`schema_version: 1`を使っていても矛盾しません。`VERSION`は利用先アプリのversionとは別です。

## 目的

- issueを開発の最小単位として扱う
- AIが推測で実装しないよう、要件・設計・受け入れ条件を明文化する
- 実際に動くプロトタイプを使い、営業デモや要件・設計の解像度向上に活用する
- 要件、設計、API、テスト、運用ルールを Everything as Code として管理する
- GitHub Issue Form と GitHub Actions で作業契約の不足を検出する
- PRに対応issue、実行した検証、残課題を残す
- プロジェクトごとの `AGENTS.md` とツール別入口ファイルからAIエージェントへ規約を伝える

## 含まれるもの

- `.ai-workflow/templates/brownfield/v1/`: 読み取り専用調査のLow/Medium/HighのMD/YAML合成例
- `docs/common/brownfield-analysis-guide.md`: 調査scope・上限・High承認・停止・引き継ぎの手順
- `.ai-workflow/schemas/issue/v1/`: 共通定義と4種類のIssue成果物schema
- `.ai-workflow/templates/issue/v1/`: schemaに適合する合成YAML記入例
- `tests/workflow-schema/`: schema適合テストの正常・異常fixtureとcase一覧
- `.ai-workflow/schemas/trace-checks/v1/`と`.ai-workflow/templates/trace-checks/v1/`: 対応表検査の台帳・結果・抑制scope
- `tools/workflow-trace/`と`tests/workflow-trace/`: 5境界の追跡性・参照・期限付き抑制の検査とテスト
- `.ai-workflow/schemas/checks/v1/`と`.ai-workflow/templates/checks/v1/`: 検査context/result/state拡張の契約と例
- `tools/workflow-check/`と`tests/workflow-check/`: 計画・履歴・再開候補のread-only検査とテスト
- `.ai-workflow/schemas/rules/v1/`と`.ai-workflow/templates/rules/v1/`: rule/context/resolutionの契約と例
- `docs/common/rules/legacy/`: 既存2文書を維持するalways-on参照
- `tools/workflow-rules/`と`tests/workflow-rules/`: オフライン解決・plan投影と回帰テスト
- `tools/workflow-schema/`: Node.js 22以上を使用する独立した検証用パッケージ
- `README.md`: テンプレートの入口と利用先プロジェクトのREADMEひな形
- `VERSION`: template本体の現在の目標version
- `CHANGELOG.md`: template本体の変更履歴とrelease境界
- `AGENTS.md`: AIエージェント共通の入口
- `CLAUDE.md`: Claude Code向けの入口
- `.gitattributes`: Git上の改行コードとテキスト判定の基本設定
- `docs/common/development-rules.md`: AI向け開発規約
- `docs/common/adaptive-workflow-design.md`: Issue内部の適応的な実行計画、状態管理と再開、追跡性検査、モジュール式ルール、Brownfield解析、Golden Testの共通設計
- `docs/common/project-orchestration-design.md`: 複数feature、Issue、開発者、AIエージェントをまたぐ計画、割当、進捗、競合防止の共通設計
- `docs/common/versioning-policy.md`: template release、pre-release、schema version、保守branchの方針
- `docs/common/migration-v1-to-v2.md`: v1からv2への段階移行とfallback
- `docs/common/operations-manual.md`: 人間向けの具体的な運用手順
- `docs/common/operations-setup.md`: 初回の依頼とAIによる導入準備
- `docs/common/operations-reference.md`: 詳しい依頼例・レビュー・設定資料
- `docs/common/workflow-tools-guide.md`: 検査ツールのコマンドと入出力
- `docs/common/manual-coordinator.md`と`manual-coordinator-reference.md`: 担当調整の案内と詳細手順
- `docs/common/v2-adoption-checklist.md`: 実装・検証・試用前の人間確認の対応
- `tools/workflow-project/`: Projectの計画・担当条件・集約・次作業候補の検査
- `tools/workflow-golden/`: 固定した入力と正解見本の比較
- `tools/workflow-ci/`: 保存Issue成果物の検査
- `docs/common/quality-gates.md`: NFR、Security、Resiliency の品質ゲート
- `docs/common/template-guide.md`: テンプレート本体の説明、公開設定、利用時の読み替えガイド
- `docs/common/issue-template.md`: issue本文テンプレート
- `docs/architecture.md`: 利用先プロジェクトの採用アーキテクチャ、デフォルト構成との差分、設計判断
- `docs/prototype.md`: 営業デモ、要件確認、画面遷移確認、技術検証のためのプロトタイプ範囲と結果
- `docs/examples/issues/001-user-profile-edit.md`: issue記載例
- `.github/ISSUE_TEMPLATE/feature.yml`: GitHub Issue Form
- `.github/pull_request_template.md`: PRテンプレート
- `.github/workflows/issue-contract-check.yml`: issue契約チェック
- `.github/workflows/pr-issue-link-check.yml`: PR本文チェック

`docs/common/adaptive-workflow-design.md`の4.1～4.3が実装済みschemaの契約です。templateは実際のIDや状態へ置換して利用します。形式検証の成功は承認・工程完了・参照先の存在を保証しません。利用・検証コマンドは`docs/common/workflow-tools-guide.md`、移行・fallbackは`docs/common/versioning-policy.md`を参照してください。計画・状態・再開候補の意味検査は第5.4・6.4節のcheckerで提供します。対応表の網羅と参照は第7章の追跡性checkerで検査します。Projectの3成果物の形式はproject-orchestration-design第5.5節を参照してください。依存DAG・wave・改訂の検査は第8.4節のvalidatorで追加利用できます。member/ownership/capacityは第9.4節でsnapshotを追加検査できます。従来のIssueベース運用を維持します。

通常の初期計画はIssueと文書で管理します。Issue内部の工程選択と再開には適応的なワークフローの検査を使えます。依存関係の検査や担当割当・進捗集約が必要な場合は、プロジェクト統制と手動Coordinatorを追加できます。

## テンプレート本体の運用

このテンプレートリポジトリ自体も、issueを起点に変更内容を管理します。

テンプレート本体のPRでは、作業完了と最新コミットの全CI成功後に、AIがPRコメントでCodexに日本語のレビューを依頼します。依頼文、重複の確認、結果の記録方法は[レビュー指針](../../AGENTS.md#review-guidelines)を参照してください。

ただし、テンプレート本体はアプリケーションプログラムではないため、利用先プロジェクトと同じ要件定義、設計、API定義、実装、テストの全工程を必須とはしません。テンプレート本体の運用で従うのは、主に **issueで目的、スコープ、受け入れ条件、検証観点を明確にしてから変更する** という issue 運用です。

GitHubへ公開して Actions を有効にすると、テンプレート本体に対する issue や PR にも以下のチェックが働きます。

- issue作成・更新時に、Issue Formの必須項目が揃っているかを確認する
- 必須項目が揃っているissueには `ready-for-ai` ラベルを付ける
- 不足があるissueには `needs-info` ラベルを付け、確認コメントを追加する
- PR本文に `Closes #123` 形式の対応issueと `実行した検証` が含まれるかを確認する

テンプレート本体を変更するissueでは、例えば以下のように記載します。

- アプリ名: AI Driven Development Template
- 対象プラットフォーム: Documentation
- 目的: テンプレートガイドにテンプレート本体の運用方針を追記する
- スコープ: `docs/common/template-guide.md` の「テンプレート本体の運用」セクションを更新する
- 非スコープ: 利用先プロジェクトの開発規約やGitHub Actionsの仕様変更は含めない
- 受け入れ条件: テンプレート本体ではissue運用のみを適用することがテンプレートガイドから読み取れる
- テスト観点: テンプレートガイドの記載が現在の `.github/` ファイル構成と矛盾していないことを確認する
- 参照ドキュメント: `docs/common/template-guide.md`, `.github/ISSUE_TEMPLATE/feature.yml`, `.github/workflows/issue-contract-check.yml`

この運用により、テンプレート自体の改善も issue とPRの履歴として残せます。

## マルチエージェント運用

このテンプレートでは、マルチエージェント運用を特定ツール専用の機能ではなく、Codex、Claude Code、その他AI開発ツールを含む一般ルールとして扱います。

`ready-for-ai` はAIに依頼できる状態を示すラベルであり、自動着手や担当確定を意味しません。AIエージェントに作業させるissueには、事前に担当（assignee）を設定します。ここでいう担当（assignee）は、issueの責任を持つ人間のGitHubアカウントです。

人間は、通常のissue依頼時にマルチエージェント機能を意識する必要はありません。AIが必要性を判断し、有効な場合は分割案を提示します。人間が承認した場合にのみ、複数エージェントで作業します。

1つのissueを複数エージェントに分割する場合は、primary agentまたは統合担当者、各エージェントの担当範囲、変更予定ファイルを事前に明確にします。

具体的な運用手順は `docs/common/operations-manual.md` を参照してください。

## GitHubを使わない場合

このテンプレートは、GitHub Issues、Pull Request、GitHub Actions を使う運用を標準としています。

GitHubを使わないプロジェクトでは、利用する管理ツールに合わせて、以下の対応関係を決めてから運用してください。

- GitHub issue に相当する作業単位。
- issue番号に相当するID。
- `ready-for-ai` ラベルに相当する状態、タグ、カスタムフィールド。
- 担当（assignee）に相当する担当者フィールド。
- Pull Request に相当するレビュー単位。
- `Closes #123` に相当する完了リンクまたは参照形式。
- GitHub Actions によるチェックに相当する確認方法。

例:

- Jira / Linear / Backlog のチケットを作業契約として扱う。
- Notion / Markdown ファイルで `docs/common/issue-template.md` 相当の項目を管理する。
- `ready-for-ai` はステータス、タグ、カスタムフィールドで表現する。
- 担当（assignee）は担当者フィールドで表現する。
- Pull Request がない場合は、Merge Request、変更レビュー記録、レビュー済みコミットで代替する。

GitHubを使わない場合でも、以下の原則は維持してください。

- 作業単位を明確にする。
- 作業契約に目的、スコープ、非スコープ、受け入れ条件、検証観点を書く。
- アーキテクチャ設計を `docs/architecture.md` 相当のドキュメントに残し、デフォルト構成から外れる場合は理由と承認結果を書く。
- 営業デモや要件確認のためにプロトタイプを作る場合は、`docs/prototype.md` 相当のドキュメントに範囲、差分、検証結果、後続issue候補を残す。
- 多言語対応を今すぐ行わない場合でも、ユーザー向け文言はメッセージ定義ファイルへ集約する。
- AIに依頼できる状態を明確にする。
- 担当者を明確にする。
- AIは作業契約外の変更をしない。
- 完了時に検証結果と残課題を残す。

### GitHubを使わない場合に編集するファイル

GitHubを使わない場合は、以下のファイルに含まれる GitHub 固有の表現を、利用する管理ツールに合わせて書き換えてください。

AIが読むファイル:

- `AGENTS.md`
  - `GitHub issue本文` を、利用する管理ツールの作業チケット、タスク、または `docs/issues/*.md` に置き換える。
  - `ready-for-ai` ラベルを、管理ツール上のステータス、タグ、カスタムフィールドに置き換える。
  - `担当（assignee）` を、管理ツール上の担当者フィールドに置き換える。
  - `PR本文` や `Closes #123` を、利用するレビュー・完了記録の形式に置き換える。
- `docs/common/development-rules.md`
  - `GitHub issue`、`GitHub Issue Form`、`ready-for-ai`、`担当（assignee）`、`PR`、`Closes #123` などの用語を、利用する管理ツールの用語へ置き換える。
  - AIが作業開始時に確認する作業契約の場所を明記する。
  - AIが完了時に検証結果や残課題を残す場所を明記する。
- `CLAUDE.md`
  - Claude Codeを使う場合、`GitHub issue本文` や `ready-for-ai` の参照先を、利用する管理ツールに合わせて置き換える。
- `docs/common/issue-template.md`
  - GitHub issue番号またはURLの欄を、チケットID、タスクURL、またはMarkdownファイルパスに置き換える。
  - 管理ツールで入力する項目名に合わせる。

人間向けの運用ファイル:

- `docs/common/operations-manual.md`
  - GitHub issue作成、PR作成、GitHub Actions確認の手順を、利用する管理ツールとCIの手順へ置き換える。
  - 人間がAIへ依頼するときのプロンプト例を、GitHub issue番号ではなく、チケットIDやファイルパスを渡す形に変更する。
- `docs/common/template-guide.md`
  - GitHub以外の運用を正式に採用する場合は、テンプレートの利用方法としてその前提を追記する。

GitHub専用ファイル:

- `.github/ISSUE_TEMPLATE/feature.yml`
- `.github/pull_request_template.md`
- `.github/workflows/issue-contract-check.yml`
- `.github/workflows/pr-issue-link-check.yml`

GitHubを使わない場合、これらはそのままでは機能しません。不要なら削除し、利用する管理ツールやCIに合わせて代替ファイルを用意してください。

## デフォルト構成

`docs/common/development-rules.md` では、特に理由がない場合に採用するデフォルト構成として以下を定義しています。

- Frontend: Flutter または Next.js
- Backend: Hono
- Infrastructure: AWS CDK v2
- Runtime: AWS Lambda + AWS Lambda Web Adapter
- Auth / Hosting: AWS Amplify

利用先プロジェクトでは、STEP 0で `docs/system-context.md` とあわせて `docs/architecture.md` を作成し、デフォルト構成を採用するか、要件や制約に応じて別構成にするかを判断します。デフォルト構成から外れる場合は、採用理由、比較した選択肢、影響範囲、未決事項、人間の承認結果を `docs/architecture.md` に記録してください。

営業デモや要件確認のために、STEP 0の後に任意でプロトタイプを作成できます。`docs/prototype.md` にデモで確認したことと、合意済み・仮仕様・未決事項を分けて記録します。採用する画面の版と範囲を人間が確認し、AIが合意した仕様と画面を関連Issueの受け入れ条件へ引き継ぎます。[共通仕様やデモを実装に引き継ぐ手順](operations-manual.md#spec-handoff)

ユーザーに表示する文言は、画面、バリデーション、エラー、通知、メール文面を含めてメッセージ定義ファイルまたはメッセージ管理モジュールに集約します。多言語対応を今すぐ行わない場合でも、後から言語を追加できるキー設計にしてください。APIは表示文言そのものではなく、可能な限り安定したエラーコードを返し、Frontend側で表示文言に変換します。

実際のプロジェクトで使う技術スタックは、最初に `docs/architecture.md` へ明記してください。

## AIエージェントへの依頼方法

作業を依頼するときは、GitHub issue本文またはissue番号を起点にしてください。

例:

```text
issue #123 に着手します。
AGENTS.md、docs/common/development-rules.md、docs/system-context.md、docs/architecture.md、issue本文を読み、
目的、受け入れ条件、影響範囲、不明点、実装前に更新すべきドキュメントを報告してください。
```

`ready-for-ai` ラベルがないissueは、実装前に不足情報を確認する運用を推奨します。

## ライセンス

MIT License

## ワークフローのGolden Test

`tools/workflow-golden/`と`tests/workflow-golden/`は、固定した合成入力から既存checkerを呼び、期待見本・禁止結果と比較する追加の開発ツールです。
アプリケーションの言語に依存せず、PCやCIのNode.js 22以上で動きます。アプリや本番環境へのNode.js導入は不要です。
対象システム自身のテストは各言語の仕組みで別途実行します。

利用時は`.ai-workflow/schemas/`、既存の`tools/workflow-{rules,check,trace}/`、新しい`tools/workflow-golden/`と`tests/workflow-golden/`をまとめて保持します。
既存checkerと新パッケージそれぞれの依存を導入した後、テスト中の外部通信はありません。
セットアップ、実行、fixture契約、見本の手動更新、失敗時の扱いは[検査ツールの利用詳細](workflow-tools-guide.md#golden-testの実行)を参照してください。
Golden Testの成功は同梱例の回帰確認であり、利用先Issueの承認・完了・安全性の証明ではありません。GitHub Actions接続は利用可能で、AI意味評価は後続実装です。

## GitHub Actionsへの接続

`Workflow Validation`は全PR/main更新/手動操作でテンプレートの静的テスト・Golden Testと保存Issue成果物を検査します。
既存2workflowとは独立し、UbuntuのNode.js 22/24、contents:read、credential非保持で動きます。
必要な10tool package（schema/rules/check/trace/golden/ci/project/execution/security/github）、tests、.ai-workflow/schemas、workflowをまとめて保持してください。
アプリ自身のテストは別途用意します。Secrets/自動承認/merge/deploy/AI評価は追加しません。
導入・結果の見方・未評価・無効化・required checkの段階導入は運用マニュアルの「GitHub Actionsでのワークフロー検査」を参照してください。

## Project成果物の追加利用

Project設定・開発計画・人間のメンバー台帳の記入例は`.ai-workflow/templates/project/v1/`、正本schemaは`.ai-workflow/schemas/project/v1/`です。
既存Issue共通schemaとworkflow-schemaの依存を使い、Issues-only/manualの形式を確認できます。
`npm run test:project --prefix tools/workflow-schema`は同梱例の形式テストで、既存CIでも実行します。
利用先の保存Projectファイルのruntime検査、依存・member・権限の意味検査、割当やclaim操作を提供するものではありません。
採用時は実案件へ明示置換し、人間がレビューします。詳しくは記入例README、運用マニュアル、project-orchestration-design第5.5節を参照してください。
## Project計画の意味検査を追加する

`tools/workflow-project/`、`tests/workflow-project/`と`.ai-workflow/schemas/`全体、既存workflow-rulesを保持します。canonical/digestの再利用にもrules schemaが必要です。
`checkProjectPlan`は依存DAG、ID、共有area、計画revisionを読み取り専用で検査し、waveと待機理由を返します。
`loadProjectPlan`は明示pathだけを読みます。保存Projectの自動探索やGitHub照会、担当・claim操作は行いません。
確認snapshotは入力revision/digestに結び付けますが、人間本人・実権限・事実の鮮度を認証しません。scope非重複を確認できない共有領域は保守的に直列化します。
`npm test --prefix tools/workflow-project`は専用テストで、既存CIにも接続しています。Projectを含む共通Golden Testも利用できます。固定例と保証範囲は[project-golden](../examples/project-golden/README.md)を参照してください。
実案件への入力方法、結果の読み方、改訂・復旧は[検査ツールの利用詳細](workflow-tools-guide.md)、契約と上限はproject-orchestration-design第8.4節を参照してください。

## メンバーと担当条件の追加検査

`tools/workflow-project/`のmember検査、`tests/workflow-members/`、`.ai-workflow/schemas/`全体と既存workflow-rulesを保持します。
`checkProjectMembers`は指定人間1人のmembership/役割/area/権限/必要Team、Coordinator・統合責任、active claimに基づく同時担当数を検査します。
`loadProjectMembers`はproject/team/contextの明示pathだけを読みます。確認snapshotは対象台帳のrevision/digestに結び付けますが、実API取得・本人認証・権限付与・担当/claim変更は行いません。
`npm run test:members --prefix tools/workflow-project`は専用の合成テストで、既存CIのNode22/24でも実行します。Project全体Goldenや保存Projectの自動走査とは区別します。
実案件への明示導入、candidate/assigned_owner、bot代理・所有上書き・capacity・結果の見方は運用マニュアルの「指定した人間の担当条件を検査する」、契約と上限はproject-orchestration-design第9.4節を参照してください。

## 手動Coordinator運用を追加する

[手順](manual-coordinator.md)、[コメント様式v1](../../.ai-workflow/templates/project-manual/v1/README.md)、[机上例](../examples/project-manual/walkthrough.md)をまとめて参照します。
担当割当、着手記録、進捗、解除/再割当、Coordinator交代、部分失敗の照合を、人間がGitHub Issue上で記録します。
status_mappingとheartbeat/stale方針は導入時に合意し、操作後の実際の状態を確認します。stale/blocked/inactiveでも自動解放しません。
任意導入で、従来の単一Issue運用は継続できます。様式v1は人間向けMarkdownの版であり、既存schema/checker/CIに新しい機械契約を追加しません。
この手動手順自体は自動割当・原子的claimを提供しません。読み取り専用の集約・推薦とProject Goldenは別の検査として利用できます。実案件の同時操作やAPI障害復旧は机上確認の保証範囲外です。

## Project進捗の読み取り専用集約

`tools/workflow-project/`のaggregate用modules、`tests/workflow-aggregate/`、`.ai-workflow/schemas/project-aggregate/v1/`を、既存rules/check/project・schemaと一緒に参照します。
`aggregateProject`は明示GitHub確認snapshotと既存checkWorkflowの元入力を再検査し、Issue/featureの現在地・保守的状態・不整合・event checkpointを返します。
`loadProjectAggregate`は列挙pathだけを読みます。人間向けコメントを解析せず、通信・Git・自動保存・担当/状態変更は行いません。
`npm run test:aggregate --prefix tools/workflow-project`は同梱合成テストです。実案件の取得方法や本人性を証明するものではありません。
実行例・元入力・checkpoint/復旧は[検査ツールの利用詳細](workflow-tools-guide.md)、契約はproject-orchestration-design第13.0節を参照します。任意導入で、単一Issue運用も継続できます。

## 安全な次作業の提案を追加する

`tools/workflow-project/recommend.mjs`は確認済み元入力を既存checkerで再検査し、本人の既存作業またはCoordinatorへ相談する候補を決定的に返します。担当・claim・工程を自動実行しません。
`recommend-load.mjs`と`project-recommend/v1`の独立context/result、[合成入力](../../tests/workflow-recommend/fixtures/README.md)を任意で導入します。初回依存導入後はオフラインのNode.js 22以上で動き、開発対象の言語には依存しません。
利用方法・確認項目・停止/復旧・上限・not_evaluatedは[検査ツールの利用詳細](workflow-tools-guide.md)を参照してください。専用合成テストは`npm run test:recommend --prefix tools/workflow-project`で実行し、CIのNode22/24でも検証します。保存Projectの自動走査は対象外です。Projectを含む共通Golden Testは利用できます。

## Projectの統合Golden Test

計画・member・集約・推薦の固定運用例も既存Goldenハーネスで検証します。既存12caseと新25caseの計37caseが対象で、既存Workflow ValidationのNode22/24でも同じ命令を実行します。
新しいProject adapterを読み込むため、Golden利用時に既存workflow-projectの依存も導入します。tool/fixtureは同じtemplate commitの一式を保持し、25必須caseを落としたsuiteを成功としません。利用先Projectの設定・成果物保存を強制するものではありません。
[検査ツールの利用詳細](workflow-tools-guide.md)と[固定例](../examples/project-golden/README.md)に導入、比較/禁止条件、手動見本更新、停止時の復旧、第16章14観点との対応・保証境界を記載しています。実GitHub操作・原子的claim・実Dispatcher障害やアプリ自身のテストは含みません。

## 検証・AIレビュー結果の記録

execution/v1はProjectなしでも使える記録形式と読み取り専用の整合検査です。人間はGitHubのIssue/PRで要約を確認し、必要に応じてYAMLや保護ログを参照します。設計書は現在の仕様・判断理由、Issue/PRは承認や作業の経緯、構造化記録は進捗・検査の詳細という役割に分けます。
利用法・保証範囲は[ツールガイド](workflow-tools-guide.md#execution)を参照してください。検査の成功は実際のAIレビュー/scanner実行・実行権限・安全性の証明ではありません。

実scannerと既存アプリCIを接続する手順は[セキュリティ検査](workflow-tools-guide.md#security)を参照してください。GitHubのSecurity Validationと既存のオフライン検査は独立しています。
