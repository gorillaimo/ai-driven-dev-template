# このrepository用のSecurity Validation設定

profile.yaml / execution-profile.yamlは、テンプレート管理コード自身を検査する採用設定です。利用先アプリの設定や実行grantではありません。対象repo・owner・承認参照・期限を確認し、他のrepositoryへはAIが対象に合わせた採用PRを準備します。

GitHub ActionsのSecurity Validationが、固定tool/DB取得→合成入力で実toolの検出能力確認→指定commitの実code/依存検査→終了照合→安全な要約の順で実行します。PR/main/手動と週1回の再確認を別のread-only workflowで行います。既存のオフラインWorkflow Validationは独立して動きます。

現在の設定の期限は2027-01-06 10:34:01 UTCです。期限やtool/rules/除外/対象を更新する場合は、人間レビューを経た設定PRで変更します。時刻だけを書き換えて再承認や検証を補完しません。

CIの追跡用Issueは、この検査設定を導入した実Issue #47です。自律開発の担当/claim/工程着手を表すものではありません。将来のGitHub collectorやRunnerの権限確認を代行しません。

CIのSummaryは成否と件数・未評価を示します。raw出力はuploadせず、詳細ファイルはjob終了後の永続保存を保証しません。詳細確認は対象commitを保ち、承認済み保護保存先への保存を設定するか、[手動手順](../templates/security/v1/README.md)でローカル再検査します。取得失敗や未保存を成功・保存済みの証拠へ読み替えません。

取得stepでは`WORKFLOW_SECURITY_TIMING=1`を設定し、Pythonによるtool取得・checksum・展開/配置とDB取得・検証の時間をstderrのJSON行へ記録します。ローカルでも、既存の`acquire.py`呼出しにこの環境変数を付けた場合だけ有効です。引数・stdoutの取得結果・終了codeは変えません。設定なしや`1`以外では計測しません。

診断は`format_version: 1`、`artifact_kind: security-preparation-timing`、`stages`（固定`stage_id`、`status`、`duration_ms`）、`truncated`から成り、最大32工程/16KiBです。未計測時間は`null`、未着手工程は記録なしで、いずれも0秒や成功とみなしません。時計やstderrの故障で取得結果を変更せず、強制終了時は最終診断が残らない場合があります。Semgrep image pullとinventory作成などは計測外です。[項目の読み方・計測範囲](../../docs/common/workflow-tools-guide.md#security)を参照してください。

この診断はActionsのstepログで確認する参考情報で、security/v1の判定・承認記録ではありません。URL・path・例外本文・環境値・検査原文を含めず、新しいartifact uploadや保存処理は追加しません。cacheやDB/合否結果の再利用、検査回数・取得元/checksum・鮮度条件の変更は行いません。

required checks/branch protection/公開範囲/課金設定は変更しません。Actionsの利用枠は消費します。v2 stable Releaseを作成する設定ではありません。

<a id="adopt-security-policy"></a>

## テンプレートから作成したリポジトリで最初に行うこと

`Validate adopted policy` のログやActionsのエラーに `policy_repository_mismatch` が出た場合は、このリポジトリ向けの設定が残っているかを確認します。この段階で検査は未実施です。最初の設定PRで次を揃えます。

1. `profile.yaml` と `execution-profile.yaml` の `repository` と `human_owner` を利用先に合わせます。検査対象と実行権限を確認し、利用先の人間による承認根拠、レビュー時刻、期限を記録します。
2. 更新した実行プロファイルの参照（id・revision・digest）を `profile.yaml` と一致させます。計算の例は下の手順を参照してください。
3. `.github/workflows/security-validation.yml` の走査コマンドに渡す `--issue 47` は、利用先で検査設定を追跡するIssue番号に置き換えます。
4. 対象コミットでSecurity Validationを実行し、検査結果と対象を確認します。利用先の承認・範囲・期限が揃うまで、コピー元の承認を使って検査済みとして扱うことはできません。

## 利用先のアプリを検査対象に加える

以下は既存のテンプレート検査を保ったまま、`packages/` にFlutterアプリ、TypeScript API、CDKを置く場合の差分例です。CIが使うのはこのディレクトリの2ファイルです。対象repo・責任者・期限・承認根拠は利用先のものに変更し、検査範囲と実行権限を人間が確認してください。

1. `execution-profile.yaml` の `allowed_paths` にアプリのルートを追加します。既存の許可・禁止パスを確認し、禁止範囲や検査除外を広げません。

   ```diff
    allowed_paths:
      - .ai-workflow
   +  - packages
   +  - package-lock.json
   ```

2. `profile.yaml` の既存の各 `checks` に、次の対象を**追記**します。下表は追加分だけを示します。ルートのlockfileがない構成ではその行を省き、別のルートに置いた設定やファイルも両方の設定に反映します。

   | check_id | targets に追加 | 検査範囲 |
   | --- | --- | --- |
   | secrets | `packages`, `package-lock.json` | 画像を含む全対象。Flutterの `Icon-App-20x20@1x.png` は改名不要 |
   | static | `packages` | 現在のSemgrepはJavaScript・TypeScript・Python。DartにはアプリCIで別途 `flutter analyze` と `flutter test` を実施 |
   | dependencies | `packages`, `package-lock.json` | 現設定はnpmのlockfile。Pubは別途対応するDB取得・検証が必要 |
   | infrastructure | `packages` | 検出対象のIaC形式がある場合。CDKのTypeScriptはstaticで扱う |

   例として、staticの対象は次のようになります。

   ```yaml
   targets: [tools, tests, packages]
   formats: [javascript, typescript, python]
   ```

3. 両方のrevisionと承認記録を更新します。変更後の実行設定を正規化してダイジェストを求め、`profile.yaml` の `execution_profile` のid・revision・digestを一致させます。以下はリポジトリ直下で依存導入後に行う読取り専用の計算例です。

   ```sh
   node --input-type=module <<'JS'
   import {readFileSync} from 'node:fs';
   import {parseYaml} from './tools/workflow-rules/load.mjs';
   import {hash} from './tools/workflow-security/core.mjs';
   const profile = parseYaml(readFileSync('.ai-workflow/security/execution-profile.yaml', 'utf8'));
   console.log(profile.artifact_id, profile.revision, hash(profile));
   JS
   ```

4. [手動検査](../templates/security/v1/README.md)または採用PRのSecurity Validationで、対象commitの計画と結果を照合します。`coverage: all_targets` は各ファイルがどれかの検査に入る条件です。秘密情報検査だけでも満たし得るため、`plan.json` の各検査の `targets` に必要なソースやlockfileがあることも確認します。詳細は保護された環境で確認し、公開ログには貼りません。

### 件数と診断

対象はスナップショット全体で最大10,000件、検査ごとの `verification.scope` は10,000件、`argv_redacted` は固定引数10個を含め最大10,010件です。検査を分割せず、対象と引数の全件を照合します。件数内でも計画1 MiB、通常入力5 MiB、OSの引数長、実行時間などの制限があります。10,000件の実行を保証する値ではありません。

`security_limit` の場合はActionsのログで `check_id`（snapshot・planまたは検査ID）、`field`、`actual`、`limit` を確認してください。検査固有の場合は `tool` も表示します。`source_files` はGitの一覧件数、`plan_bytes` は計画全体のバイト数です。対象を切り捨てたり、検査を省略して通したりしません。Summaryには `secrets-app` など追加した検査IDも表示します。
