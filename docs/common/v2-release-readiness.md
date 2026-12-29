# v2公開前の確認資料

公開前の検討で確認した内容と、試用版の公開文案です。公開済みの版は[GitHub Releases](https://github.com/gorillaimo/ai-driven-dev-template/releases)で確認できます。

初回調査の基準はmain `680599431deadb67cff9b134d687abc613428a16` です。新しいコピーでの導入と段階移行は `91dc223ef77d77d29e512feec5a2164f5a62795d` で確認しました。各検査の実行条件・対象commit・結果は[Issue #91](https://github.com/gorillaimo/ai-driven-dev-template/issues/91)と対応PRで確認できます。試用版の版番号・案内と検証結果は[Issue #101](https://github.com/gorillaimo/ai-driven-dev-template/issues/101)と対応PRに記録します。

最初の試用版は**`v2.0.0-alpha.1`**です。初期の機能を一式で試せる状態にし、採用先での確認を進めています。stableの判断には[既存の公開基準](versioning-policy.md#5-v2系)を使用します。

<a id="alpha-2-release-notes"></a>

## v2.0.0-alpha.2 の公開文案

開発体制を初回に確認し、次の会話に引き継げるようになりました。1人開発と明示した場合は、原則として必要な検証後に通常PRを直接作成します。チーム開発や体制が不明な場合は、担当者確認までDraftを維持します。

文書や設定も含め、修正依頼ではAIが既存Issueを探し、なければ発行して担当者を確認します。必要な検証を終えた後はコミット・push・PR提出まで進めます。最終確認とマージは人間が行います。

- **互換性**　alpha.1から実行コードとスキーマの変更はありません。
- **更新方法**　既存の利用先には自動反映されません。AGENTS.md、CLAUDE.md、docs/common/ の開発規約・運用手順・初期設定の差分を取り込みます。docs/development-team.md は未作成の場合だけ追加し、記入済みの内容を維持してください。
- **切り戻し**　更新前の記録を保存し、更新で取り込んだ文書の差分だけを戻します。
- **既知の制約**　AI向けの手順です。記録や提出を強制する仕組みはありません。GitHubへの操作には権限が必要です。alpha.1の試用上の制約も引き続き適用されます。

<a id="alpha-6-release-notes"></a>

## v2.0.0-alpha.6 の公開文案

テンプレートからリポジトリを作成したときに引き継がれるSecurity Validationの設定を、初期セットアップで確認します。AIは初回PRの前に、実行先、検査プロファイル、承認・期限、追跡Issueを確認します。コピー元向けの設定が残っていれば、初回の設定PRで利用先に合わせます。[初期セットアップ](operations-setup.md#security-adoption)

実行先とプロファイルのリポジトリ名が一致しない場合、CIはスキャン前に停止し、`policy_repository_mismatch` と設定手順を表示します。失敗時の終了状態と、承認・期限・参照の検査条件は従来どおりです。[利用先の設定手順](../../.ai-workflow/security/README.md#adopt-security-policy)

### alpha.5からの更新と切り戻し

- 更新PRで、初期設定と運用の文書、`tools/workflow-security/admission.mjs` と関連する回帰テストを取り込みます。[変更内容](https://github.com/gorillaimo/ai-driven-dev-template/pull/136)
- 利用先で確認・承認済みのセキュリティプロファイルとCIの追跡Issueを保持します。コピー元向けの設定が残る場合は、設定手順に沿って利用先の承認と検査範囲を確認してから反映します。
- 最新コミットのSecurity Validationで、対象と検査結果を確認します。切り戻す場合は更新PRの差分を戻し、新しく記録した承認や利用先の設定は保存します。

<a id="alpha-5-release-notes"></a>

## v2.0.0-alpha.5 の公開文案

初期セットアップで、AIがシステムコンテキストとアーキテクチャを整理した後、後続Issueの候補・優先順位・依存関係・実施順序をまとめて提案します。人間と合意した範囲のIssueを発行し、順序と参照先を `docs/development-plan.md` または既存の計画に記録します。テンプレートガイドに初期計画の図を追加しました。[後続Issueの計画手順](development-rules.md#project-issue-plan) · [初期計画の図](template-guide.md#初期設定で後続issueを計画する)

テンプレート本体のPRでは、作業完了後、最新コミットの全CIが成功してから、日本語を指定してCodexにレビューを依頼します。利用先プロジェクトでは、各プロジェクトのレビュー方針を適用します。[レビュー指針](../../AGENTS.md#review-guidelines)

### alpha.4からの更新と切り戻し

- 更新PRで、AI向け入口、初期設定、開発規約、運用手順、テンプレートガイドの差分を取り込みます。[計画手順の変更](https://github.com/gorillaimo/ai-driven-dev-template/pull/129) · [日本語レビューの変更](https://github.com/gorillaimo/ai-driven-dev-template/pull/131)
- 記入済みの開発体制、レビュー方針、開発計画、発行済みIssueは保持します。次の作業を決めるときは、既存計画と現在のIssueを照合します。
- 更新後は、初期設定からIssue発行までの流れと、利用先の既存方針が読めることを確認します。切り戻しは更新PRの差分を戻し、更新後に記録した計画や判断を保管します。
- alpha.4からの変更は文書と版番号です。AI連携の動作は利用先の設定に従います。

<a id="alpha-4-release-notes"></a>

## v2.0.0-alpha.4 の公開文案

「外部AIレビュー」の表現を「PR上のAIレビュー」に揃えました。たとえば、最新コミットのCIがすべて成功した後にAIから `@codex review` とコメントして依頼する方法と、サービスがPRのイベントを受けて自動起動する方法を、初期設定で選べます。

同じリポジトリで利用できる依頼方法は既存の設定と記録から確認します。AIは、使う方法や設定に不明点がある場合に確認箇所を案内します。合意済みの手順でAIがコメントする運用は、既存のコメント依頼をそのまま利用できます。[PR上でAIにレビューを依頼する手順](operations-reference.md#external-ai-review)

### alpha.3からの更新と切り戻し

- 更新PRで、AI向け入口、初期設定、開発規約、運用手順、ガイドと図、PR本文ひな形の変更を取り込みます。[変更内容](https://github.com/gorillaimo/ai-driven-dev-template/pull/124)
- [開発体制とPR方針](../development-team.md)は、旧見出し「PRの外部AIレビュー」の回答も有効です。記入済みの内容を保持し、未確認の項目だけを確認します。
- 更新後に従来の依頼条件とPRの記録を確認します。切り戻す場合は更新PRの差分を戻し、その後に記録した利用先の回答を保管します。
- alpha.3からの変更は文書・図・版番号です。連携の動作は利用先のサービス設定に従います。

<a id="alpha-3-release-notes"></a>

## v2.0.0-alpha.3 の公開文案

AIを利用する際の情報の扱い、操作権限、利用記録、事故時の対応を追加しました。生成コード向けのレビュー観点も用意しています。

初期設定では、AIが開発体制、Issue発行後の対応、PRの外部AIレビューのうち、未確認の項目をまとめて尋ねます。Issue対応とPRレビューには別のエージェントを指定できます。連携を使う場合は、誰が依頼でき、どの設定で動くかも確認します。外部AIレビューは任意です。依頼する場合は、作業完了後、最新コミットのCIがすべて成功してから行います。既存の独立レビューと人間の最終判断も行います。

Security Validationでは、1,000件超の対象などで検査結果を保存できなかった問題を修正しました。Flutter標準の `@` を含むファイル名と、追加した検査のSummary表示にも対応します。同梱のWorkflow Validationは、利用先で `AGENTS.md` や `docs/common/development-rules.md` を編集しても、テスト用のハッシュ値の手動更新が不要です。

<a id="alpha-3-upgrade"></a>

### alpha.2からの更新と切り戻し

1. **更新前の状態を残す。** 現在のコミットと利用先の設定を確認し、更新用ブランチで差分を取り込みます。テンプレートから作成済みのリポジトリへの反映は、利用先で行います。
2. **記録と規約を更新する。** [開発体制とPR方針](../development-team.md)に記入済みの回答を残し、新しい欄を追加します。[AI利用設定](../ai-usage.md)は未作成ならひな形を追加し、記入済みなら既存設定を維持します。AI向け入口、開発規約、品質ゲート、運用手順、PRひな形の差分を、利用先固有の規約と照合して取り込みます。
3. **検査を一式で更新する。** Security Validationの実装と変更された共通パス・検証結果の両スキーマを一緒に取り込み、依存関係を再導入します。利用先で承認済みの検査プロファイル・対象・停止条件は維持します。アプリの追加や設定の変更が必要な場合は[利用先の設定例](../../.ai-workflow/security/README.md)を参照してください。Workflow Validationは、両方の同梱例・テストと共通の `example-root.mjs` を一緒に更新します。[検査ツールガイド](workflow-tools-guide.md#workflow-state)
4. **適用結果を確認する。** Workflow Validation、Golden Test、Security Validationを実行します。外部連携を使う場合は、個別に設定と起動条件を確認します。利用先の既存設定と確認済みの回答が残っていることもレビューしてください。
5. **必要なら切り戻す。** 更新PRの差分をまとめて戻し、更新後に追加した利用先の判断・記録は保存します。旧版では `@` を含むファイル名や、拡張した件数を扱えない場合があります。旧版で検査できない状態なら、検査結果が揃うまでマージを止めます。

**既知の制約**　AI連携の起動には利用先で設定と動作確認が必要です。Security Validationの10,000件は結果形式の上限です。実際に扱える規模はファイルサイズ、計画・入力サイズ、実行時間などにも依存します。Dartの静的解析には、アプリ側で `flutter analyze` などを用意します。

## 必須範囲の対応

以下は実装入口の対応表です。静的・合成検査の成功と、利用先での採用・実際の承認は区別します。

| 必須範囲 | 実装・確認の入口 |
| :--- | :--- |
| Issueの共通schema・成果物テンプレート | [schema](../../.ai-workflow/schemas/issue/v1/) / [利用手順](workflow-tools-guide.md#issue-artifacts) |
| モジュール式ルール解決 | [resolver](../../tools/workflow-rules/resolve.mjs)。AGENTS/共通規約をalways-onで参照 |
| 適応的計画・状態遷移・再開の静的検査 | [workflow checker](../../tools/workflow-check/check.mjs) |
| フェーズ境界の追跡性検査 | [traceability checker](../../tools/workflow-trace/check.mjs) |
| Brownfield解析 | [調査ガイド](brownfield-analysis-guide.md) / [schema](../../.ai-workflow/schemas/issue/v1/brownfield.schema.json) |
| Low/Medium/High・ProjectのGoldenとPR CI | [Golden](../../tools/workflow-golden/run.mjs) / [Workflow Validation](../../.github/workflows/workflow-validation.yml) |
| Project成果物・feature依存DAG/wave | [テンプレート](../../.ai-workflow/templates/project/v1/README.md) / [checker](../../tools/workflow-project/check.mjs) |
| member・ownershipの検査 | [member checker](../../tools/workflow-project/members.mjs) |
| 手動Coordinator・claim・交代/復旧 | [担当調整の手順](manual-coordinator.md) / [詳細](manual-coordinator-reference.md) |
| 明示したGitHub/Issue記録の集約・不整合検出と次作業の推薦 | [aggregator](../../tools/workflow-project/aggregate.mjs) / [recommender](../../tools/workflow-project/recommend.mjs) |

通常の会話方式は、設定・作業選択・検証・PR・保存/報告と限定試用を含む範囲で[#52](https://github.com/gorillaimo/ai-driven-dev-template/issues/52)を受け入れ済みです。[担当者確認から正式レビューへの手順](development-rules.md#pr-owner-confirmation)も提供します。これらの自然言語ルールと、ツールによる機械検査の範囲を区別します。

## 品質・移行と残る判断

| 条件 | 確認済みの範囲と公開前の判断 |
| :--- | :--- |
| 新しいコピーでの導入 | 導入確認時のcommitの依存なしのコピーへ既存lockfileで14packageを導入。既存回帰・Goldenを確認し、元のtracked fileは不変 |
| v1移行とfallback | v1基準・独自変更・backupを保持し、現在版rules/checkの選択導入を合成projectで確認。正常入力、未知version/不足入力による停止・元入力不変・人間への引継ぎを確認。実案件の採用/復旧は別確認 |
| schema互換性・版の扱い | [版の方針](versioning-policy.md)と[段階移行](migration-v1-to-v2.md)を提供。templateの版とschemaの版は独立。利用先の独自変更は差分レビュー |
| CI・Security/Privacy/NFR/Resiliency | 更新した採用設定を取り込んだこの資料のPRで、必要CIとセキュリティ検査の結果を確認。公開時は最終commit・検査対象・結果・DB鮮度と設定の有効期限を再照合。未実行・skip・0対象・未評価を安全性の証明にしない。残る制約の許容範囲は人間が判断 |
| 文書と公開承認 | CHANGELOG・移行ガイドと下記公開文案をレビュー。alpha/stable、対象version/commit、残る条件を人間が確定し、公開を別途明示承認 |

初期導入例の固定commit・7package・1267件は[当時の記録](../examples/v2-adoption/README.md)として保持しています。今回のコピーの検証や最新CIと混在させません。

## 未提供・未実証と任意の部品

- 利用枠の自動取得・常時監視/強制停止・設定の機械合成、担当者確認前のDraft解除を機械的に防ぐ機能は未提供です。残量を取得できない環境では件数・時間で区切ります。
- 実サービスの強制中断からの復旧、実チーム立会い、全AI環境/全言語/アプリ機能一般の自律成功は未実証です。並行試用は文書2 Issueの範囲で、担当者確認手順の例は机上確認です。
- Projects/Dispatcher/外部Runnerは必須依存にしません。実験用部品と合成検査は維持し、[#66](https://github.com/gorillaimo/ai-driven-dev-template/issues/66)は保留。production Runner・無人運転は有効化しません。[部品ごとの条件](v2-adoption-checklist.md#optional-components)を参照します。
- テンプレート自身の検査とアプリのテストは別です。利用先の対象・データ・権限・実行環境に応じた検証が必要です。

<a id="alpha-release-notes"></a>

## v2.0.0-alpha.1 の公開文案

AIとGitHub Issues・Pull Requestsを使って開発を進めるテンプレートのv2試用版です。具体的な作業を指示することも、次の作業の選択をAIに任せることもできます。人間は目的・必要な承認・成果物を確認し、マージを判断します。

- 作業計画・状態・追跡性・既存コード調査の共通形式、モジュール式ルール、オフライン検査とGolden/CIを提供します。
- チームの計画・担当・依存・手動調整・記録集約・次作業推薦を、必要な範囲で採用できます。
- 必要なテスト・セキュリティ検査・AIレビューを行い、指摘・修正・再確認の結果をPRの「AIレビューと指摘への対応」欄で確認できます。人間はその結果と残る課題を見てマージを判断します。[PRの読み方](operations-manual.md#pr本文の項目ごとの読み方)
- 共通仕様を各Issueの受け入れ条件に結びつけ、デモを使った場合は合意した画面の版と採用範囲も本実装に引き継ぎます。[共通仕様とデモの引き継ぎ](operations-manual.md#spec-handoff)
- 継続作業の上限、途中保存と再開、担当者確認から正式レビューへの手順を用意しています。実行できる範囲は利用環境に応じて確認します。
- [テンプレートガイド](template-guide.md)の図で、人間・AI・検査ツールの役割と開発の流れを確認できます。導入は[セットアップ](operations-setup.md)から始め、v1利用中なら[移行ガイド](migration-v1-to-v2.md)を参照してください。通常の会話開発に独自RunnerやGitHub Appの一律導入は不要です。Node.jsは管理ツール用で、アプリの言語は限定しません。

alphaは試用版で、成果物の形式や運用が変わる可能性があります。v1から試す場合は、独自ルールと作業履歴を保存し、必要な機能から段階的に導入してください。移行を続けられない場合は、保存した記録から従来のIssue・PR運用へ戻れます。[v1からの移行手順](migration-v1-to-v2.md)

利用枠を取得できない環境では、作業するIssueの件数と時間で区切ります。利用枠の常時監視・強制停止や無人運転は試用範囲外です。実チームでの運用、実サービスでの中断後の復旧、利用先アプリのテストとセキュリティ検査は採用先で確認してください。[試用前の確認表](v2-adoption-checklist.md)

## 公開までに残る操作

1. 試用版の版番号と変更履歴を反映するPRをレビューする。
2. マージ後のmainで、公開対象のcommitを確定して記録する。
3. 最終commitで必要CI・Golden・移行時の復旧手順と検査の鮮度を確認する。GitHub Release用の公開文では、文書への相対リンクを対象commitに固定したURLに置き換え、人間が公開文と公開を明示承認する。
4. 承認したcommitへのタグとGitHub Releaseを作成し、版・参照先・内容の一致を公開後にも確認する。公開済みタグは移動しない。
