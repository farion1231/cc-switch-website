# 更新履歴

CC Switch の重要なリリース更新記録です。

## [4.0.56] - 2026-12-15

今回は主に「アプリ」ページを改善しました。CLI をインストールするときに、公式のインストール方法から選べるようになりました。すでにインストールされているものは 1 つずつインストール元、バージョン、パスを確認でき、元のインストール方法で更新やアンインストールができます。プロバイダーのフォームでは「保存」ボタンがグレーにならなくなり、保存をクリックするとすべての問題を一度に表示します。「アカウント」では、使わないサービスを非表示にしたり、並べ替えたりできます。

Codex では 4 つの問題を修正しました。モデルに推論強度を設定すると Persistent Mode（∞）が消える問題、Codex を更新したあと新しいモデルの最初のリクエストが非常に大きくなる問題、DeepSeek などの上流でセッションが途中から 400 エラーになり続ける問題、Codex を再起動しても「古いモデル一覧」の通知が消えない問題です。ほかにも、上流が返した本来のエラーが形式変換エラーと表示されることがなくなり、セッションのコピーとエクスポートには現在の表示の内容だけが含まれるようになりました。

---

### 「アプリ」ページ

- **インストール方法を選べるように**（[#9781](https://github.com/farion1231/cc-switch/pull/9781)、[#10591](https://github.com/farion1231/cc-switch/pull/10591)、[#10595](https://github.com/farion1231/cc-switch/pull/10595)）：「インストール」をクリックすると、curl、Homebrew、npm、pnpm、Yarn、Bun、PowerShell、WinGet など、そのアプリの公式のインストール方法がプラットフォームに応じて一覧表示されます。多くはそのままインストールでき、コマンドをコピーしてターミナルで実行することもできます。パッケージマネージャーが見つからない場合、その方法のインストールボタンは押せません。Claude Desktop、WorkBuddy、ZCode にも公式のダウンロードページへのリンクを追加し、Claude Desktop は macOS で Homebrew からそのままインストールできます。
- **インストールを 1 つずつ管理**（[#8354](https://github.com/farion1231/cc-switch/issues/8354) を参照）：同じ CLI が複数インストールされている場合、ツールの行の ⋯ メニューにある「管理」で、それぞれのインストール方法、バージョン、パスを確認し、CC Switch が使うものを選べます。ページ上のバージョン、更新の案内、更新ボタンは、選んだものに合わせて変わります。この選択は CC Switch 内部からの呼び出しだけに適用され、「ターミナルを開く」には影響しません。
- **更新とアンインストールに元のパッケージマネージャーを使用**（[#10591](https://github.com/farion1231/cc-switch/pull/10591)）：これまで pnpm、Bun、Yarn、Vite+ でインストールした CLI を更新すると、npm でもう 1 つインストールされることがありました。現在は、インストールしたときと同じ方法で更新とアンインストールを行います。
- **その他の変更**：アプリは既定で名前順に並び、ドラッグで変えた順序はそのまま残ります。OpenCode には v2 への移行の案内を表示します。Windows での PowerShell によるサイレントインストールも安定しました。

### プロバイダーのフォーム

- **「保存」がグレーにならないように**：これまで一部のフォームでは、入力が足りないと理由の説明なしに「保存」がグレーになっていました。現在はいつでもクリックできます。修正が必要な問題はすべて赤く表示され、最初の箇所に移動します。使えない可能性があるだけの問題は 1 つの確認ダイアログにまとめて表示され、「それでも保存」をクリックすれば保存できます。プロバイダー名はすべてのアプリで必須になりました。
- **編集内容が失われる問題を修正**：Grok Build の config.toml に構文エラーがある状態で上のフィールドを編集すると、ほかのグローバル設定が失われていました。OpenCode と ZCode でモデルの ID を既存の ID に変えると、元のモデルが上書きされていました。Gemini CLI と Antigravity で正しくない settings.json を保存すると、変更が何の表示もなく破棄されていました。いずれも起こらなくなりました。
- **コンテキストウィンドウと最大出力トークンで省略表記に対応**：`128k` や `1.5M` と入力できます。
- **Antigravity と Claude Desktop でプロバイダーの料金倍率を設定可能に**：ルーティングを経由するリクエストに適用されます。
- **OpenCode、MiniMax Code、DeepSeek Harness でのモデル一覧の取得**：Anthropic 形式や Gemini 形式のエンドポイントで、認証方法の違いによって失敗することがなくなりました。
- **Pi と Oh My Pi のプロバイダーキーを変更可能に**（[#7172](https://github.com/farion1231/cc-switch/pull/7172)）：先にプロバイダーをアプリの設定から削除し、そのあとキーを編集してください。
- **WorkBuddy のエンドポイントで `${VAR}` の環境変数を再び使えるように**：また、Grok Build では、カードが環境変数から Key を読み取る場合に API Key の入力を求めなくなりました。

### アカウント

- **サービスの非表示と並べ替え**（[#10543](https://github.com/farion1231/cc-switch/pull/10543)、[#9657](https://github.com/farion1231/cc-switch/issues/9657)、[#10031](https://github.com/farion1231/cc-switch/issues/10031) を参照）：右上の「カスタマイズ」をクリックすると、使わないサービスを非表示にしたり、ドラッグで並べ替えたりできます。非表示のサービスは自動で取得されず、サイドバーの赤い点も表示されません。

### Codex

- **推論強度を設定すると Persistent Mode（∞）が消える**（[#10489](https://github.com/farion1231/cc-switch/issues/10489) を参照）：フォームで `gpt-6.3-astra` の推論強度を選ぶと、Codex から ∞ が消えていました。現在は、公式のモデルがPersistent Modeに対応していれば残ります。Chat 形式の上流には対応する機能がないため、表示されません。
- **Codex を更新したあと、新しいモデルの最初のリクエストが非常に大きくなる**（[#10608](https://github.com/farion1231/cc-switch/issues/10608) を参照）：CC Switch はこれまで、Codex に同梱されている公式のモデル一覧を一度しか読み取っていませんでした。そのため Codex を更新しても `gpt-6.3-astra` のような新しいモデルは汎用モデルとして扱われ、最初のリクエストにすべての MCP ツールの定義が含まれて、コンテキストを大量に消費していました。現在は、CC Switch の起動後と、「アプリ」ページで Codex を更新したあとに読み取り直します。ほかの方法で Codex を更新した場合は、CC Switch を一度再起動してから Codex を再起動してください。
- **DeepSeek などの上流で、セッションが途中から 400 エラーになり続ける**（[#10599](https://github.com/farion1231/cc-switch/issues/10599) を参照）：目標をクリアしたときなど、ツールの実行中にユーザーメッセージが挿入されると、変換後のメッセージの順序が DeepSeek に拒否され、その後のすべてのターンが失敗していました。現在はツールの結果を先に、そのメッセージを後に置きます。すでに止まっていたセッションも続けられます。
- **Codex を再起動しても「Codex が古いモデル一覧を使っている」という通知が消えない**（[#10602](https://github.com/farion1231/cc-switch/issues/10602) を参照）：CC Switch のウィンドウに戻ったときに確認し直すようになりました。

### ルーティング

- **上流の本来のエラーが形式変換エラーと表示される**（[#7787](https://github.com/farion1231/cc-switch/pull/7787)、[#7581](https://github.com/farion1231/cc-switch/issues/7581) を修正）：一部の上流はエラーのときも HTTP 200 を返し、エラーを本文にだけ書き込みます。CC Switch はこれを 422 の形式変換エラーとして報告していました。現在は 502 を返し、上流が示したエラーの種類とメッセージを表示します。

### セッション

- **コピーとエクスポートが現在の表示に従うように**（[#10596](https://github.com/farion1231/cc-switch/issues/10596) を参照）：「会話」の表示で Markdown をコピーまたはエクスポートすると、質問と最終的な返信だけが含まれます。「変更」の表示では質問とファイルの変更だけが含まれます。「すべて」はこれまでどおりです。
- **「セッションの保存場所」ダイアログの内容が長いときにスクロールできるように**（[#10601](https://github.com/farion1231/cc-switch/pull/10601)）。

### その他

- **ZCode のカード名が再起動後に元に戻る**：CC Switch で変更した ZCode のカード名が、再起動後も残るようになりました。
- **Pi の LongCat プリセット**（[#7201](https://github.com/farion1231/cc-switch/pull/7201)）：思考はオフとオンの 2 段階だけになり、コンテキストウィンドウは 1048576 になりました。
- **ユーザーマニュアル**：ディープリンクの節に、プロバイダーのインポートにはエンドポイントと API Key が必要であることを明記しました（[#8133](https://github.com/farion1231/cc-switch/pull/8133)）。「アプリ」ページ、「アカウント」、プロバイダーの保存、セッションのエクスポートの説明も更新しました。

---

### 謝辞

[@iSanae233](https://github.com/iSanae233)（「アプリ」ページのインストール方法と複数インストールの管理）、[@funkpopo](https://github.com/funkpopo)（「アプリ」ページの追加修正）、[@khazic](https://github.com/khazic)（「アカウント」の非表示と並べ替え）、[@SailingLoong](https://github.com/SailingLoong)（上流のエラー表示）、[@ramonmi](https://github.com/ramonmi)（Pi と Oh My Pi のプロバイダーキー）、[@mantoujun12](https://github.com/mantoujun12)（セッションの保存場所ダイアログ）、[@ffyuuu](https://github.com/ffyuuu)（Pi の LongCat プリセット）、[@zydo](https://github.com/zydo)（ディープリンクのマニュアル）、[@qihangzhang-272](https://github.com/qihangzhang-272)（Codex モデルカタログのログ）、[@ntdatt812](https://github.com/ntdatt812)（TypeScript の設定）の各氏の貢献に感謝します。

[@Hydrogenated233](https://github.com/Hydrogenated233) 氏に特に感謝します。[#10500](https://github.com/farion1231/cc-switch/pull/10500) は Codex の Persistent Mode に対応した最初の実装で、今回の修正はこれを基にしています。

問題の報告と再現情報の提供に協力してくださった [@dongyue-19](https://github.com/dongyue-19)、[@WindowsXP-PLUS](https://github.com/WindowsXP-PLUS)、[@jiangtejie](https://github.com/jiangtejie)、[@PorkneckRon](https://github.com/PorkneckRon)、[@hoyogang](https://github.com/hoyogang)、[@Djhhhhhh](https://github.com/Djhhhhhh) の各氏に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) を参照してください。

## [4.0.55] - 2026-12-14

今回はメンテナンスリリースです。まず、一部の古くからのユーザーがアップデート後に起動できなくなる問題を修正しました。Antigravity で Unified Google Session をオンにしていても、アカウントを正しく追加・切り替えできるようになりました。Codex で音声対応を宣言したモデルに音声を添付すると、音声として上流に送られるようになりました。Codex でウェブ検索を自動でオフにするリストも見直し、MiniMax と Zhipu GLM はオフにしなくなりました。

ほかにも、Windows と Linux でサイレント起動をオンにしているとディープリンクのインポートダイアログが表示されない問題、トレイに Codex OAuth カードの残量が表示されない問題、Windows でアンインストールした Claude Desktop が「インストール済み」に残り続ける問題を修正しました。設定で 2 つのスイッチを続けてすばやく変更したとき、OpenCode に V1 の設定を貼り付けたとき、一部のプリセットのモデルが価格未設定と表示されるといった問題もあわせて修正しました。ユーザーマニュアルと README も更新し、19 個すべてのアプリを網羅しました。

---

### アップデートと起動

- **アップデート後にエラーが出て起動できない**（[#10558](https://github.com/farion1231/cc-switch/issues/10558) を参照）：アップデート時にルーティング設定のテーブルを作り直しますが、一部の古いデータベースではこのテーブルに空の値があり、既存のデータをコピーする段階で失敗してアップデート全体がロールバックされ、アプリが開けなくなっていました。現在はコピー時に空の値を既定値で埋め、それ以外の値はそのまま残します。

### Antigravity

- **Unified Google Session をオンにすると、アカウントの追加も切り替えも効かない**（[#10556](https://github.com/farion1231/cc-switch/pull/10556)、[#10496](https://github.com/farion1231/cc-switch/issues/10496) をクローズ）：agy 1.5.30 と Antigravity デスクトップ版 2.40.0 で Unified Google Session をオンにすると、ログイン情報は別のキーチェーン項目に保存され、ログインコマンドも `agy login` に変わります。CC Switch はこれまで古い項目にある古いアカウントを読み続けていたため、切り替えが効かず、アカウントを追加しても有効なログインリンクが返されなかったというエラーになっていました。現在は Unified がオンのときは新しい項目を読み書きし、アプリ内のログインでは `agy login --no-browser` を優先して使います。古いバージョンの agy ではこれまでどおりの方法を使います。
- **セッションから使用量を取り込むとき、分岐した会話が親セッションの履歴をもう一度数えていた**（[#10537](https://github.com/farion1231/cc-switch/pull/10537)、[#10536](https://github.com/farion1231/cc-switch/issues/10536) をクローズ）：分岐した会話には親セッションの履歴のステップがコピーされますが、これらのステップでリクエストが再び送られることはありません。現在は分岐後に実際に送られたリクエストだけを数え、すでに重複して記録された使用量はアップデート後に自動で削除します。
- **「プラグイン」ページで、マーケットプレイスからインストールしていないプラグインが「最新です」と表示される**（[#10570](https://github.com/farion1231/cc-switch/issues/10570) を参照）：GitHub の URL やローカルのフォルダーからインストールしたプラグイン、またはほかのツールから取り込んだプラグインは、CC Switch では新しいバージョンを確認できません。現在は、元のインストール元で更新するよう案内します。たとえばターミナルで `agy plugin install <address>` をもう一度実行します。

### Codex

- **音声の添付がファイルパスとしてしか送られなかった**：Codex は、モデルカタログで音声に対応すると宣言されているモデルにだけ、添付を音声として送ります。CC Switch はこれまでモデルカタログを書き込むときにこの宣言を落としていました。また、ルーティングで Chat 形式に変換するときにも音声が落ち、上流には文字だけが届いていました。現在は音声を宣言したモデルではこの能力を保ち、変換時にも音声を渡します。モデル一覧からモデルを選ぶときは、models.dev の情報に基づいて音声の能力を設定します。Xiaomi MiMo と Xiaomi MiMo Token Plan (China) のプリセット、および OpenCode Go プリセットの MiMo V2.6 Pro は音声対応を宣言済みです。音声に対応していない上流は音声を受け取るとそのままエラーを返すため、CC Switch は宣言のないモデルについて推測はしません。
- **ウェブ検索を自動でオフにするリストを見直し**（[#10519](https://github.com/farion1231/cc-switch/issues/10519) を参照）：Codex は毎回のリクエストにウェブ検索ツールを付けます。上流が対応していない場合、CC Switch は直接接続ではこれをオフにし、ルーティングでは取り除きます。今回、各社の最新のドキュメントに基づいて見直しました。MiniMax と Zhipu GLM の Responses API はウェブ検索に対応したため、オフにしなくなりました。TeleAI と Ollama Cloud は自動でオフにするようにしました（ローカルの Ollama には影響しません）。
- **Linux で ChatGPT デスクトップ版だけをインストールしていると、GPT-6.3 Astra が表示されない**（[#10554](https://github.com/farion1231/cc-switch/issues/10554) を参照）：公式のモデル一覧を取得するときは Codex のバージョンを送ります。これまで Linux ではデスクトップ版に同梱の CLI のバージョンを読み取れず、古いセッションに記録されたバージョンしか使えなかったため、サーバーは新しいバージョンが必要なモデルを返しませんでした。現在はデスクトップ版に同梱の CLI のバージョンを読み取ります。

### トレイと「アプリ」ページ

- **トレイに Codex OAuth カードの残量が表示されない**（[#10548](https://github.com/farion1231/cc-switch/issues/10548) を参照）：Codex OAuth カードを Claude Code や Claude Desktop で使っていると（トレイパネルの集約メンバーを含む）、トレイにはアカウントだけが表示され、5 時間と週ごとの残量は表示されませんでした。現在はメイン画面と同じく、紐付けたアカウントの残量を表示します。アカウントを紐付けていないカードは「アカウント」の既定のアカウントの残量を表示します。
- **Windows で Claude Desktop をアンインストールしても、「アプリ」ページでインストール済みと表示される**（[#10546](https://github.com/farion1231/cc-switch/issues/10546) を参照）：アンインストール後もデータフォルダーが残り、これまではこのフォルダーがあるだけでインストール済みとみなしていたため、「アプリ」ページに「未接続」と表示され続け、消すこともできませんでした。現在はシステムのインストール済みプログラムの一覧と MSIX のインストールフォルダーを確認します。
- **残量の有効期限やリセットまでのカウントダウンが照会した時点で止まっていた**（[#10508](https://github.com/farion1231/cc-switch/pull/10508)）：ChatGPT の「保存したリセット」と WorkBuddy、CodeBuddy のクレジットの有効期限、および階層の内訳にあるリセットまでのカウントダウンが、時間とともに更新されるようになりました。表示言語を切り替えたときもすぐに新しい言語に変わります。

### ディープリンク

- **Windows と Linux でサイレント起動をオンにしていると、ディープリンクでコールドスタートしてもインポートダイアログが出ない**：ディープリンクで起動したときにはウィンドウがすでに表示されていますが、サイレント起動がそれを再び隠してしまうため、インポートダイアログはトレイからメイン画面を開くまで表示されませんでした。現在はディープリンクでコールドスタートしたときはサイレント起動を行いません。macOS には影響しません。
- **設定を含む ZCode のリンクが「Invalid app type」エラーになる**：正しくインポートできるようになりました。
- **ディープリンク生成ツールとサイト運営者向け連携ガイドがすべてのアプリに対応**：Claude Desktop、MiniMax Code、Kimi Code、DeepSeek Harness、Oh My Pi、GitHub Copilot CLI、WorkBuddy、ZCode を追加し、各アプリに必要なモデルと最低バージョンを明記しました。

### その他

- **設定で 2 つのスイッチを続けてすばやく変更すると、先に変えたほうが元の値に戻される**（[#10526](https://github.com/farion1231/cc-switch/pull/10526)、[#10212](https://github.com/farion1231/cc-switch/issues/10212) をクローズ）：自動保存を順番に実行するようにし、毎回直前に保存した結果の上に変更を加えます。「起動時に自動実行」など設定の変化に応じて動く処理も、最新の保存値と比較するようにしました。
- **OpenCode にモデル一覧を含む V1 の設定を貼り付けても、モデルを少なくとも 1 つ追加するよう求められる**（[#10571](https://github.com/farion1231/cc-switch/issues/10571) を参照）：現在は JSON に実際に保存される内容を確認し、フォームのモデル一覧にも貼り付けた内容を反映します。
- **OpenClaw の「千问AI平台 Token Plan」プリセットが 404 になる**（[#10542](https://github.com/farion1231/cc-switch/issues/10542) を参照）：プリセットを OpenAI 互換のインターフェースに変更し、Qwen が公開している段階に合わせて qwen3.8 の推論強度を宣言しました。追加済みのカードは追加し直す必要があります。
- **一部のプリセットのモデルが使用量統計で価格未設定と表示される**（[#10574](https://github.com/farion1231/cc-switch/issues/10574) を参照）：DeepSeek Harness などで使われる `deepseek-v4.1-flash-1017`、Fireworks がバージョン番号のドットを `p` と書くモデル（`glm-5p3` など）、TokenPlus の `minimax/m3.1-flash` が、いずれも価格と一致するようになりました。
- **MiniMax 公式プリセットを Token Plan 版と従量課金版の 2 つに分割**（[#10547](https://github.com/farion1231/cc-switch/pull/10547)）：Token Plan 版には DeepSeek-Flash を加え、小型モデルの枠（Claude Code の Haiku、Claude Desktop の Haiku ルート、Hermes のタイトル生成）にこれを使います。従量課金版は元のモデルのままです。追加済みのカードは変わりません。
- **Pi のセッションのリクエスト所要時間**（[#10541](https://github.com/farion1231/cc-switch/pull/10541)）：Pi 1.10.0 以降は各リクエストの実際の所要時間を記録するため、それをそのまま使うようにしました。サブエージェント内のリクエストも 0 と表示されなくなりました。
- **Windows のユーザー名にアポストロフィが含まれていると、PowerShell でターミナルを開けない**（[#10520](https://github.com/farion1231/cc-switch/pull/10520)）：たとえば `C:\Users\O'Neil` です。現在はパス内のアポストロフィを正しくエスケープします。
- **macOS で一部のコピーと外部リンクが反応しない**（[#10561](https://github.com/farion1231/cc-switch/pull/10561)、[#10576](https://github.com/farion1231/cc-switch/pull/10576)）：セッションページで再開に失敗したときに自動でコピーするコマンド、プロンプトの内容、インストールコマンド、プロバイダーエディター内のコピー、切り替え失敗の通知にある「コピー」を、すべてシステムのクリップボード経由にしました。プロバイダーフォームの「API Key を取得」、xAI のログインリンク、為替レートのデータ提供元のリンクは、システムのブラウザーで開くようにしました。
- **トルコ語の表示の翻訳を補完**（[#10549](https://github.com/farion1231/cc-switch/pull/10549)）。
- **ユーザーマニュアルと README が 19 個すべてのアプリに対応**：比較的新しいアプリの設定ファイルの場所、Claude Desktop の直接接続・ルーティング・集約の 3 つのモード、「プラグイン」ページ、トレイパネル、新しい設定項目を追加しました。

---

### 謝辞

[@jsiu93](https://github.com/jsiu93)、[@funkpopo](https://github.com/funkpopo)（Antigravity の Unified Google Session）、[@Rain-Swift](https://github.com/Rain-Swift)（Antigravity の分岐した会話の使用量）、[@Can1017](https://github.com/Can1017)（設定の自動保存）、[@jimpablo](https://github.com/jimpablo)（残量の有効期限のリアルタイム更新）、[@SaladDay](https://github.com/SaladDay)（MiniMax のプリセット）、[@lyfuci](https://github.com/lyfuci)（Pi のリクエスト所要時間）、[@YuranStephan](https://github.com/YuranStephan)（PowerShell のアポストロフィを含むパス）、[@woodti](https://github.com/woodti)（macOS のクリップボードと外部リンク）、[@abdullahhardal](https://github.com/abdullahhardal)（トルコ語の翻訳）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@framefutura](https://github.com/framefutura)、[@cokeeven](https://github.com/cokeeven)、[@playjjw](https://github.com/playjjw)、[@joeylu0805](https://github.com/joeylu0805)、[@ink1453](https://github.com/ink1453)、[@hoyogang](https://github.com/hoyogang)、[@PorkneckRon](https://github.com/PorkneckRon)、[@linancn](https://github.com/linancn)、[@Orange-Long320](https://github.com/Orange-Long320)、[@shuhuNB515](https://github.com/shuhuNB515) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.54] - 2026-12-13

今回はメンテナンスリリースです。Antigravity でサードパーティのゲートウェイカードに切り替えたものの公式カードがなかった場合でも、公式ログインに戻せるようになりました。残量の照会も早く返るようになり、5 分以内に見直すときは結果を再利用します。Codex は、ログインが 8 日以上更新されていないだけで期限切れと判定しなくなり、新しいアカウントモデル（GPT-6.3 Astra など）が正しく表示されます。集約モードで公式のモデル一覧を取得できないときも、設定済みのモデルが選択肢から消えなくなりました。また、Codex 0.177 でプロバイダーカードからターミナルを開けるようになりました。

ルーティングでは、Responses への変換で DeepSeek の平文の思考内容が失われて 400 になる問題、GPT-6.3 Astra のシステムプロンプトがキャッシュに当たらない問題、Claude のリクエスト先をフルのエンドポイントで入力したときにパスが重複して 404 になる問題を修正しました。ほかにも、セッションページが既定ですべてのアプリを表示するようになり、同じリポジトリ内の同名スキルを区別できるようになり、Windows で Tern が管理する OMP を重複して検出しなくなり、長時間バックグラウンドで動かしたときに使われていないメモリを解放するようになりました。

---

### Antigravity

- **サードパーティのゲートウェイカードを使うと公式に戻せなかった**（[#10539](https://github.com/farion1231/cc-switch/issues/10539) を参照）：サードパーティのカードを使っている間はゲートウェイが `~/.gemini/config/config.json` に書かれ、agy は Google にログインしないため、「アカウント」でアカウントを追加できず、プロバイダー一覧にも切り替え先の公式カードがありませんでした。現在は、一覧にサードパーティのカードがあり、表示される公式カードがない場合、この端末のログインに従う公式カード「Antigravity」を自動で追加します。これに切り替えるとゲートウェイが外れます。すでに戻れなくなっていた場合も、アップデートして起動すれば表示されます。ゲートウェイが有効なためにアカウントの追加に失敗したときは、その理由と、先に公式カードへ切り替えるよう（システム全体のゲートウェイなら管理者に連絡するよう）表示します。
- **残量の照会が速くなりました**（[#10318](https://github.com/farion1231/cc-switch/pull/10318)）：`agy /usage` は結果を出力した時点で返り、プロセスの完全な終了を待たなくなったため、1 回あたり約 1 秒速くなりました。取得した残量は 5 分以内なら再利用し（手動更新では改めて照会します）、再起動やアカウント切り替えの後も、その期間内なら前回の結果を先に使います。トレイで更新した残量はメイン画面にも反映され、いくつかの画面操作は残量の再照会を待たずに応答するようになりました。
- **ゲートウェイ使用中に残量を手動更新しても反応がなかった**：この場合 CC Switch は公式の残量を照会せず前回の結果を返すだけなので、更新を押しても一瞬回るだけでした。現在は、公式の残量は公式カードに戻してから更新できること、表示は前回取得した内容であることを知らせます。

### Codex

- **ログインが 8 日以上更新されていないと期限切れ扱いになり、公式のモデル一覧を取得できなかった**（[#10509](https://github.com/farion1231/cc-switch/issues/10509) を参照）：Codex 自身はログイントークンの有効期限で更新するかどうかを決め、期限が切れるまでは更新しないため、「8 日以上更新されていない」状態はよくあります。CC Switch はこれを期限切れとみなして Codex 内蔵のモデル一覧に切り替えていたため、新しく出たアカウントモデル（GPT-6.3 Astra など）が表示されませんでした。現在は Codex と同じくトークンの有効期限で判定します。
- **集約モードで、設定済みのモデルがすべて選択肢から消えた**（[#10522](https://github.com/farion1231/cc-switch/issues/10522) を参照）：ログインの期限が切れていて Codex CLI も見つからないと、公式の一覧も内蔵の一覧も取得できず、CC Switch はモデル一覧を書き出していませんでした。現在は、ログインの期限が切れているときはそのアカウントで以前キャッシュした公式の一覧を使います。ネットワークにはアクセスせず、トークンも更新しません。
- **Codex 0.177 でプロバイダーカードからターミナルを開くと、unknown configuration field ですぐ終了した**（[#10510](https://github.com/farion1231/cc-switch/issues/10510) を参照）：Codex 0.177 は `model_supports_reasoning_summaries` を受け付けなくなったため、CC Switch は `-c` で渡さないようにしました。

### ルーティング

- **Responses API 経由で DeepSeek を使うと、ツールを使う複数ターンの会話で 400 になった**（[#8140](https://github.com/farion1231/cc-switch/pull/8140)、[#8135](https://github.com/farion1231/cc-switch/issues/8135) をクローズ）：DeepSeek は思考内容を平文で返しますが、CC Switch は暗号化された思考内容しか認識せず、変換時に捨てていました。次のターンで DeepSeek は思考内容を送り返すよう求めるため、エラーになっていました。現在はそのまま保持して送り返します。
- **GPT-6.3 Astra の複数ターンの会話でシステムプロンプトがキャッシュに当たらなかった**（[#10517](https://github.com/farion1231/cc-switch/pull/10517)、[#10516](https://github.com/farion1231/cc-switch/issues/10516) をクローズ）：GPT-6.2 Sol、Astra と同じ扱いにし、システムプロンプトをリクエストの先頭に置くことで、キャッシュが安定して当たるようになりました。
- **Claude プロバイダーのリクエスト先をフルのエンドポイントで入力すると 404 になった**（[#6292](https://github.com/farion1231/cc-switch/pull/6292)）：「フル URL」がオフのとき、アドレスが `/v1/chat/completions` や `/v1/messages` などで終わっていると、さらにパスを付け足して `.../chat/completions/v1/messages` になり、Claude Code にはモデルの問題としか表示されませんでした。現在はその末尾を先に取り除きます。
- **ツールの結果にたまたまツール宣言の構造が含まれていると、新しいツールとしてリクエストに追加されていた**（[#7563](https://github.com/farion1231/cc-switch/pull/7563)）：現在はリクエストの最上位にあるツール宣言だけを認識します。

### その他

- **セッションページが既定ですべてのアプリを表示**（[#10538](https://github.com/farion1231/cc-switch/issues/10538) を参照）：以前のセッションページは常にサイドバーで最後に選んだアプリで絞り込まれ、「すべてのアプリ」を選んでも、ページを離れて戻ると元に戻っていました。現在はサイドバーから開いたとき（または起動時にセッションページを復元したとき）はすべてのアプリを表示し、アプリページの「セッションを見る」から開いたときだけそのアプリに絞り込みます。
- **同じリポジトリ内のパスの違う同名スキルを、一覧で区別できなかった**（[#10524](https://github.com/farion1231/cc-switch/issues/10524) を参照）：この場合、リポジトリ名の後ろにリポジトリ内でのスキルのパスを表示します。
- **Windows で Tern が管理する OMP が別の独立したインストールとして扱われ、エラーが出続けた**（[#10037](https://github.com/farion1231/cc-switch/pull/10037)、[#10035](https://github.com/farion1231/cc-switch/issues/10035) をクローズ）：Tern が管理する OMP は「アプリ」ページに表示されなくなりました。
- **長時間バックグラウンドで動かすとメモリが増える一方だった**（[#9919](https://github.com/farion1231/cc-switch/pull/9919)）：定期バックアップやバックグラウンドのセッション同期の後、および軽量モードに入ったときに、データベースの使われていないキャッシュとセッション検索の使われていない接続を解放します。Codex のセッションリプレイのキャッシュにも件数の上限を設けました。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)、[@allenxu09](https://github.com/allenxu09)（Antigravity の残量照会）、[@subbareddypalagiri](https://github.com/subbareddypalagiri)（DeepSeek の平文の思考内容）、[@azharpratama](https://github.com/azharpratama)（GPT-6.3 Astra のキャッシュ）、[@practicehub](https://github.com/practicehub)（Claude のフルエンドポイントのアドレス）、[@SailingLoong](https://github.com/SailingLoong)（ツール宣言の走査）、[@wlndysky](https://github.com/wlndysky)（Tern が管理する OMP）、[@ZhenWang-BIT](https://github.com/ZhenWang-BIT)（使われていないメモリの解放）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@Jrzq-MEMZ](https://github.com/Jrzq-MEMZ)、[@ZFirozen](https://github.com/ZFirozen)、[@joeylu0805](https://github.com/joeylu0805)、[@learner20230724](https://github.com/learner20230724)、[@heavenkiller2018](https://github.com/heavenkiller2018)、[@feng0219k](https://github.com/feng0219k)、[@Rick0525](https://github.com/Rick0525)、[@iSanae233](https://github.com/iSanae233) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.53] - 2026-12-12

今回のリリースでは、「アカウント」にある公式アカウントのそれぞれに専用のプロバイダーカードが付き、複数の公式アカウントをプロバイダー一覧でひと目で確認できるようになりました。ルーティングモードでは、上流に送るリクエストをプロバイダーごとにストリーミングか非ストリーミングに変えられるようになり、どちらか一方しか受け付けない上流にも対応できます。MCP ページでは、この端末にある MCP のうち CC Switch で管理されていないものを知らせ、選んで取り込めるようになりました。

修正では、形式変換を経由する Grok Build の上流（OpenAI Chat、Anthropic）が再び使えるようになり、Responses の上流でときどきフィールドが欠けてもエラーにならなくなりました。Codex では、自分で付けた `model_provider` が `custom` に書き換えられなくなり、以前のセッションをそのまま続けられます。ほかに、OpenCode v2 の MCP 設定、Volcengine（火山引擎）の Coding Plan の使用量、OpenAI 公式に切り替えた後に圧縮済みのセッションを続けるとエラーになる問題、Windows で Scoop からインストールしたツールのアップグレードなども修正しました。

---

### 新機能

#### 公式アカウントごとに 1 枚のカード

「アカウント」にある公式アカウントは、Qoder と同じように、対応するアプリのプロバイダー一覧にそれぞれ専用のカードを持つようになりました。Claude Code、Codex、Grok Build、Antigravity、Copilot CLI、WorkBuddy、CodeBuddy に対応しています。（[#10007](https://github.com/farion1231/cc-switch/pull/10007)）

- アカウントにログインまたはインポートすると、カードが自動で作成されます。カードは保存され、クラウド同期の対象にもなります。アカウントがこの端末にない場合（または WorkBuddy のもう一方のエディションのアカウントの場合）、カードはプロバイダー一覧とトレイで非表示になるだけで、削除はされません。
- アカウントの追加と削除は「アカウント」でのみ行います。アカウントを削除するとそのカードも削除されます。そのうちの 1 枚が使用中、ルーティング先、または集約リストに入っている場合は、先にアカウントを紐付けていない、この端末のログインに従う公式カードに切り替えます。ログアウトしてもカードは削除されません。
- アカウントを紐付けた公式カードは、一覧や編集ページから削除することも、別のアカウントに紐付け直すこともできません。
- アップグレード前に「アカウント」でアカウントを削除していた場合、そのアカウントの古いカードは非表示になります。それがちょうど使用中のカードだった場合は、起動時に自動でこの端末のログインに従う公式カードに切り替えます。クライアントの設定ファイルは変更しません。

#### 上流のストリーミングの切り替え

ストリーミングのリクエストしか受け付けない上流もあれば（[#8884](https://github.com/farion1231/cc-switch/issues/8884)）、ストリーミングにするとエラーになる上流もあります（[#10139](https://github.com/farion1231/cc-switch/issues/10139)）。Claude Code、Claude Desktop、Codex、Grok Build のプロバイダーフォームに「上流のストリーミング」を追加しました。ルーティングモードと集約モードでのみ有効です：

- **変更しない（既定）**：これまでと同じです。
- **ストリーミングにする**：上流がストリーミングしか受け付けない場合に使います。
- **非ストリーミングにする**：上流のストリーミングに不具合がある場合に使います。回答全体ができるまで何も表示されず、とても長い回答はタイムアウトすることがあります。

変わるのは CC Switch がこのプロバイダーに送るリクエストだけで、クライアントが受け取る形式は変わりません。上流が JSON を返し、クライアントがストリーミングを求めている場合は、CC Switch がストリーミングに変換します。逆の場合も同様です。Codex と Grok Build の公式ログイン、および Copilot はこの設定の影響を受けません。Gemini CLI にはまだこのオプションがありません。

#### MCP ページで管理外のローカル MCP をお知らせ

各アプリ自身の設定ファイルに、CC Switch でまだ管理していない MCP がある場合、MCP ページに「この端末に CC Switch で管理されていない MCP が N 件あります。」と表示されます。「確認して取り込む」をクリックすると取り込む MCP を選べ、選ばなかったもの（既存の MCP と同じ名前のものを含む）はそのままです。「無視」をクリックすると、これらの MCP に変化があるまで再び表示しません。CodeBuddy と ZCode も確認対象になりました。（[#8567](https://github.com/farion1231/cc-switch/pull/8567)、[#8566](https://github.com/farion1231/cc-switch/issues/8566) をクローズ）

#### その他の新機能

- **Grok Build の公式カードで `config.toml` を編集可能に**（[#7817](https://github.com/farion1231/cc-switch/pull/7817)、[#7724](https://github.com/farion1231/cc-switch/issues/7724) をクローズ）：Codex や Gemini CLI の公式カードと同じように、編集ページの下部に設定ファイルが表示され、変更は `~/.grok/config.toml` に書き込まれます。
- **会話の目次を「チャプターのみ」に絞り込み可能に**（[#9837](https://github.com/farion1231/cc-switch/pull/9837)）：チャプターのあるセッションでは目次の上部にスイッチが加わり、オンにするとチャプターだけを表示するので、長いセッションでもすばやく移動できます。
- **Claude の公式カードに Claude Code が記録したプラン名を表示**（[#10450](https://github.com/farion1231/cc-switch/pull/10450)）：アカウントを紐付けていない Claude の公式カードは、Claude Code 自身がキャッシュしているプラン名を優先して使います。今後公式がプラン名を変えても、CC Switch の更新を待つ必要はありません。
- **料金**（[#10490](https://github.com/farion1231/cc-switch/pull/10490)）：GPT-6.3 Astra、Qwen4 35B-A3B の価格を追加しました。Codex で Fast をオンにしている場合、Fast に対応する 8 つの GPT-6 モデルは 2 倍の料金で計算します。入力が 272K（キャッシュを含む）を超えるリクエストはロングコンテキストの料金で計算します（入力とキャッシュは 2 倍、出力は 1.5 倍で、Fast と重ねて適用）。既存の Codex のセッション使用量は、次回の同期時に新しいルールで一度だけ再計算します。
- **プリセット**：WorkBuddy に AICodeMirror、AWS Bedrock を追加しました。
- **Windows のインストーラーに会社名などのプロパティを追加**（[#8114](https://github.com/farion1231/cc-switch/pull/8114)、[#8050](https://github.com/farion1231/cc-switch/issues/8050) をクローズ）：企業のデスクトップ管理ソフトが、インストーラーのプロパティで CC Switch を識別できるようになります。アップグレード時は引き続き、以前選んだインストール先にインストールします。

---

### 変更

- **Codex で自分で付けた `model_provider` を保持**：Codex 0.168 以降、セッションは作成時に記録された `model_provider` で再開されます。CC Switch はこれまで、サードパーティのカードをすべて `custom` として書き込み、ユーザーが自分で書いたテーブルを削除していたため、CC Switch を使う前に作成したセッションや、エディターで id を変えたセッションが `modelProviderNotConfigured` エラーになっていました。現在は、CC Switch 自身が作成したカード（プリセット、フォーム、ディープリンク）だけを `custom` として書き込み、それ以外の id はそのまま書き込みます。切り替えた後もそのテーブルは残します。
- **Codex 0.177 に追従**：ChatGPT ログインのリクエストは Codex 0.177.3 として送信します（GPT-6.3 Astra に必要）。`gcp` は Bedrock と同じく Codex 内蔵のプロバイダーとして扱います。切り替え時の通知、「Codex セッション履歴を統一」の確認ダイアログ、セッションメニューにあった「切り替え後のセッションは閲覧のみ」といった説明は古くなっていたため、「古いセッションはそれぞれ自分のプロバイダーで続く」という内容に改めました。
- **CodeBuddy を CodeBuddy CLI に改名**：CC Switch が管理しているのは CodeBuddy のコマンドライン版なので、サイドバー、トレイ、「アプリ」ページ、README の表記を CodeBuddy CLI に変更しました。
- **`~/.cc-switch` ディレクトリを本人だけが読み書きできるように**（[#10116](https://github.com/farion1231/cc-switch/pull/10116)、[#3265](https://github.com/farion1231/cc-switch/issues/3265) をクローズ）：macOS と Linux で、データディレクトリの権限を `0700` に変更しました。シンボリックリンクや、ほかのユーザーが所有するディレクトリは変更しません。
- **プリセット**：APINebula、PackyCode、9527CODE、AICodeMirror、RunAPI が新しいドメインに変わりました。影響するのは新しく追加するプロバイダーだけです。
- **アクセシビリティ**（[#10469](https://github.com/farion1231/cc-switch/pull/10469)）：エンドポイントの削除ボタンをキーボードでも表示・操作できるようになり、プロバイダーフォーム、バックアップ、アプリ設定のドロップダウンとアイコンボタンにスクリーンリーダー向けの名前が付きました。

---

### 修正

#### Grok Build

- **OpenAI Chat、Anthropic の上流経由で使うと毎回エラーになる**（[#7908](https://github.com/farion1231/cc-switch/pull/7908)、[#6390](https://github.com/farion1231/cc-switch/issues/6390) を参照）：CC Switch が変換したストリーミング応答に Grok Build が必須とするフィールドが欠けていたため、すべてのリクエストが失敗していました。
- **Responses の上流でときどき `missing field` エラーになる**（[#8387](https://github.com/farion1231/cc-switch/issues/8387) を参照）：一部のサードパーティの上流は、ツール呼び出しの `arguments` やイベントの連番をときどき省くため、Grok Build がそのターンを中断していました。現在は欠けているフィールドだけを補い、既存の値は変更しません。

#### Codex

- **OpenAI 公式に切り替えた後、圧縮済みのセッションを続けると encrypted content を検証できないというエラーになる**（[#10459](https://github.com/farion1231/cc-switch/issues/10459) を参照）：CC Switch は本来 1 回自動で再試行しますが、このエラーには compaction という語が含まれていないため、再試行時に圧縮記録が置き換えられず、もう一度失敗していました。
- **OpenAI Chat の上流経由で、Codex が途中経過の説明と最終回答を区別できない**（[#6718](https://github.com/farion1231/cc-switch/pull/6718)、[#6529](https://github.com/farion1231/cc-switch/issues/6529) を参照）。
- **Codex 組み込みの `node_repl`、`computer-use` が通常の MCP として同期される**（[#10261](https://github.com/farion1231/cc-switch/pull/10261)、[#5697](https://github.com/farion1231/cc-switch/issues/5697) をクローズ）：Codex を更新するとパスが無効になり、Windows では UAC が繰り返し表示されていました。
- **Linux で ChatGPT デスクトップ版だけをインストールしていると、「プラグイン」ページなどで Codex が見つからない**（[#10445](https://github.com/farion1231/cc-switch/issues/10445) を参照）：現在はデスクトップ版に同梱の CLI を使います。

#### OpenCode

- **OpenCode v2 の MCP 設定を読み書きする場所が違う**（[#7382](https://github.com/farion1231/cc-switch/issues/7382) を参照）：OpenCode v2 は MCP を `mcp.servers` の下に置きますが、CC Switch はこれまで `servers`、`timeout` を 2 つの MCP としてインポートし、新しく追加した MCP も誤った場所に書き込んでいました。現在はどちらの書き方も読み込み、ファイルで使われている書き方に合わせて書き込みます。
- **モデル名が空のとき、OpenCode のモデル一覧で名前が空白になる**（[#7543](https://github.com/farion1231/cc-switch/pull/7543)、[#7523](https://github.com/farion1231/cc-switch/issues/7523) をクローズ）：現在はモデル ID で代用します。

#### ルーティング

- **Claude Desktop で Opus、Sonnet を使うと requires adaptive thinking エラーになる**（[#10460](https://github.com/farion1231/cc-switch/pull/10460)）、**OpenRouter の思考モデルで Reasoning is mandatory エラーになる**（[#10446](https://github.com/farion1231/cc-switch/pull/10446)、[#8887](https://github.com/farion1231/cc-switch/issues/8887)、[#9671](https://github.com/farion1231/cc-switch/issues/9671) を参照）：この 2 種類の上流は、思考をオフにしたリクエスト（Claude Code の Auto Mode の分類器のリクエストなど）を拒否します。現在はどちらも認識し、その指定を取り除いて自動で 1 回再試行します。
- **ストリーミング応答の先頭に `content` フィールドがなく、公式の構造どおりに厳密に解析するクライアントがクラッシュする**（[#7396](https://github.com/farion1231/cc-switch/pull/7396)、[#7390](https://github.com/farion1231/cc-switch/issues/7390) をクローズ）。

#### その他

- **Volcengine（火山引擎）の Agent Plan と Coding Plan を両方契約していると、Coding Plan のカードに Agent Plan の使用量が表示される**（[#6070](https://github.com/farion1231/cc-switch/issues/6070) を参照）：現在はカードのリクエスト先アドレスに合ったプランを照会します。
- **Windows で Scoop からインストールしたツールを、アップグレード時に npm でもう一度インストールしてしまう**（[#10452](https://github.com/farion1231/cc-switch/pull/10452)、[#9789](https://github.com/farion1231/cc-switch/issues/9789) をクローズ）：現在は `scoop update` でアップグレードします。
- **Windows の「アプリ」ページで、インストールパスのスラッシュとバックスラッシュが混在する**（[#10454](https://github.com/farion1231/cc-switch/issues/10454) を参照）：表示だけの問題で、検出、アップグレード、アンインストールは正常に動作していました。
- **Antigravity のアカウントをすばやく切り替えると、前のアカウントのクォータが新しいアカウントに記録される**（[#10405](https://github.com/farion1231/cc-switch/pull/10405)）。
- **Linux の X11 でトレイパネルを展開できない**（[#10311](https://github.com/farion1231/cc-switch/pull/10311)）：あわせて、スケーリング時のトレイパネルの位置と、メインウィンドウの起動時のサイズも修正しました。
- **WorkBuddy、CodeBuddy のクレジットの有効期限までのカウントダウンが自動で更新されない**（[#10499](https://github.com/farion1231/cc-switch/pull/10499)、[#10498](https://github.com/farion1231/cc-switch/issues/10498) をクローズ）。
- **モデルの料金一覧が大文字と小文字で分かれて並ぶ**（[#10479](https://github.com/farion1231/cc-switch/pull/10479)）。
- **編集ページで Cmd/Ctrl+F を押した後、一覧に戻ると「一致するプロバイダーがありません。」と表示される**（[#7720](https://github.com/farion1231/cc-switch/pull/7720)）。
- **セッションページを開いた直後に「なし」「すべてのアプリ 0」と表示される**（[#10492](https://github.com/farion1231/cc-switch/issues/10492) を参照）：セッションの読み込み中は読み込み中の表示になり、履歴が消えたと誤解されないようにしました。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)、[@YUZHEthefool](https://github.com/YUZHEthefool)（公式アカウントのカード）、[@qshanx](https://github.com/qshanx)（管理外のローカル MCP）、[@Mr-xn](https://github.com/Mr-xn)、[@likangjie110](https://github.com/likangjie110)（Grok Build の変換上流）、[@ggbdpq](https://github.com/ggbdpq)（Grok の公式設定の編集、safeguards のパススルーのテスト）、[@leecobaby](https://github.com/leecobaby)（チャプターのみ表示）、[@Eureka0w0v0](https://github.com/Eureka0w0v0)（Claude のプラン名）、[@2164312714-svg](https://github.com/2164312714-svg)、[@syxscott](https://github.com/syxscott)（GPT-6.3 Astra と Codex Fast の料金）、[@MisonL](https://github.com/MisonL)（Windows インストーラーのプロパティ）、[@fatelei](https://github.com/fatelei)（データディレクトリの権限）、[@skywalker512](https://github.com/skywalker512)（Codex の途中経過と回答）、[@foorgange](https://github.com/foorgange)（Codex のシステム MCP）、[@GalaxyKW](https://github.com/GalaxyKW)（OpenCode のモデル名）、[@SonicAge1](https://github.com/SonicAge1)（adaptive thinking の再試行）、[@CaffeineShawn](https://github.com/CaffeineShawn)（OpenRouter の思考の整流）、[@HP-network](https://github.com/HP-network)（ストリーミングの content フィールド）、[@haveqqq](https://github.com/haveqqq)（Scoop でのアップグレード）、[@element-17](https://github.com/element-17)（Antigravity のクォータの競合）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Linux X11 のトレイ）、[@jimpablo](https://github.com/jimpablo)（クレジット有効期限の更新）、[@AtseazzZ](https://github.com/AtseazzZ)（料金一覧の並び順）、[@mo2g](https://github.com/mo2g)（編集ページの検索ショートカット）、[@652036](https://github.com/652036)（アクセシビリティ）、[@allenxu09](https://github.com/allenxu09)（複数の PR の共同作者と CI）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@R-Tsubasa](https://github.com/R-Tsubasa)、[@wenyinos](https://github.com/wenyinos)、[@feiyehua](https://github.com/feiyehua)、[@zhaojing614](https://github.com/zhaojing614)、[@LHY0125](https://github.com/LHY0125)、[@wuyak](https://github.com/wuyak)、[@joeylu0805](https://github.com/joeylu0805)、[@hoyogang](https://github.com/hoyogang)、[@zicongtang](https://github.com/zicongtang)、[@Enough1122](https://github.com/Enough1122)、[@20130101](https://github.com/20130101)、[@FuKua0](https://github.com/FuKua0)、[@xovow](https://github.com/xovow)、[@liangwhGH](https://github.com/liangwhGH)、[@leafsnow](https://github.com/leafsnow)、[@mouse8867](https://github.com/mouse8867)、[@BigStrongSun](https://github.com/BigStrongSun)、[@ljc2221788-commits](https://github.com/ljc2221788-commits)、[@wenyixiaoqingnian](https://github.com/wenyixiaoqingnian)、[@yansheng836](https://github.com/yansheng836) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.52] - 2026-12-10

今回のリリースでは、WorkBuddy の国際版である WorkBuddy AI に対応しました。中国版と 1 つのアプリにまとめ、「アプリ」ページでエディションを選びます。クォータバーには時間の進捗線が加わり、クォータを使うペースが速いか遅いかがひと目でわかります。Codex の集約モードでは、サードパーティのメインモデルからサブタスクを公式モデルに任せられるようになりました。

修正では、集約に入っている Antigravity のプロバイダーを削除しても CC Switch が固まらなくなりました。WorkBuddy 5.13 でアカウントを正しく切り替えられ、Windows の Antigravity でも同期したスキルを読み込めるようになりました。ほかに、Claude のモデルが価格未設定と表示される問題、モデルを変更した後に Codex が画像に対応していないと表示する問題、GitHub Copilot の MAI Code モデルが使えない問題なども修正しました。

---

### 新機能

#### WorkBuddy AI（国際版）

WorkBuddy AI と中国版の WorkBuddy は同じアプリになりました。Qoder と同じように、どちらのエディションを管理するかを「アプリ」ページで選びます。アカウント、クォータ、モデル、MCP、Skills、`MEMORY.md` は選んだエディションに従い、セッションと使用量は両方のエディションから読み込みます。（[#10154](https://github.com/farion1231/cc-switch/pull/10154)、[#9649](https://github.com/farion1231/cc-switch/issues/9649) をクローズ）

- エディションを選んだことがない場合：片方だけインストールされていればそれを使います。両方インストールされている場合は画面の言語で選び、中国語の画面では中国版、それ以外の言語では国際版になります。**両方のエディションをインストールしていて、画面の言語が中国語ではなく、普段は中国版を使っている場合は、アップグレード後に「アプリ」ページでエディションを中国版に戻してください。**
- Windows で既定以外のフォルダにインストールした WorkBuddy も検出できるようになりました。

#### クォータバーの時間進捗線

「アカウント」ページ、展開したクォータバー、トレイパネルのクォータバーに縦線が加わり、一定のペースで使った場合に今どこまで使っているはずかを示します。プロバイダーカードのクォータ列と各枠のクォータの詳細には、ラベルも表示されます。

- **余裕**、**適正**（緑）：時間の進み具合より使用量が少ないか、ほぼ同じ（差が 2% 以内）です。
- **速め**（オレンジ）：時間の進み具合より 3%〜19% 多く使っています。
- **速すぎ**（赤）：20% 以上多く使っています。

進捗はクォータを照会した時点で計算するため、クォータが長い間更新されていなくても、計算がずれていくことはありません。Grok のクォータ期間は推測値なので、進捗は表示しません。（[#10388](https://github.com/farion1231/cc-switch/pull/10388)、[#10386](https://github.com/farion1231/cc-switch/issues/10386) をクローズ）

#### Codex の集約：サブエージェントで公式モデルを使用可能に

既定のプロバイダーが OpenAI Official のとき、集約に入ってモデルカタログを公開すると、「集約設定」のサブエージェントのモデルで公式のモデルも選べるようになりました（非表示のモデルと、サブエージェントを無効にするモデルを除く）。これにより、サードパーティのモデルをメインエージェントにして、サブタスクを公式モデルに実行させられます。既定のプロバイダーをサードパーティに切り替えると、この設定は一時的に外れ、公式に戻すと自動で復元されます。（[#8776](https://github.com/farion1231/cc-switch/pull/8776)、[#8774](https://github.com/farion1231/cc-switch/issues/8774) をクローズ）

#### その他の新機能

- **ディープリンクで Fable モデルを指定可能に**（[#10413](https://github.com/farion1231/cc-switch/issues/10413) を参照）：Claude と Claude Desktop のリンクに、省略可能なパラメーター `fableModel` を追加しました。Claude Desktop のモデルマッピングカードの 4 番目の枠（Fable）もリンクで入力できるようになり、メニューに最大 4 つの異なるモデルを並べられます。これまでのリンクのインポート結果は変わりません。サイト運営者は[ディープリンク生成ツール](https://ccswitch.io/deplink)で入力できます。

---

### 変更

- **Claude の公式プランを新しい名称で表示**（[#10435](https://github.com/farion1231/cc-switch/pull/10435)、[#10434](https://github.com/farion1231/cc-switch/issues/10434) をクローズ）：Anthropic が 2026 年 10 月 30 日にプラン名を変更したため、これまでの Max 20x は Ultra、Max 5x は Max と表示されます。
- **Gemini CLI の個人アカウントで「ログインの有効期限切れ」と表示しないように**：Google は 2026 年 6 月 18 日に、個人アカウント（無料、Google AI Pro、Google AI Ultra）向けの Gemini CLI の提供を終了しました。これらのアカウントの公式カードとトレイでは、これまでログインの有効期限切れと表示され、再ログインしても解決しませんでした。現在は理由を説明し、Antigravity または API キーへの切り替えを勧めます。Gemini Code Assist の企業向けエディション（Standard / Enterprise）は影響を受けません。
- **インストールされていないデスクトップアプリに「検出されませんでした」と表示**（[#10369](https://github.com/farion1231/cc-switch/issues/10369) を参照）：「アプリ」ページで、Claude Desktop、ZCode、WorkBuddy がインストールされておらず設定ファイルもない場合、これまでは「未接続」と表示されていたため、検出済みと誤解されやすくなっていました。
- **プリセット**：AICodeMirror が新しいエンドポイントに変わり、予備のエンドポイントも追加しました。影響するのは新しく追加するプロバイダーだけです。

---

### 修正

#### Antigravity

- **集約に入っているプロバイダーを削除すると、CC Switch が固まり、終了もできなくなる**（[#10426](https://github.com/farion1231/cc-switch/issues/10426) を参照）：集約リストに入っている Antigravity のプロバイダーを削除すると処理が止まり、その後はほかのプロバイダーの削除もトレイからの終了も反応しなくなって、プロセスを強制終了するしかありませんでした。
- **Windows で Antigravity に同期したスキルが読み込まれない**（[#10422](https://github.com/farion1231/cc-switch/pull/10422)）：シンボリックリンクを作成する権限がないとき、CC Switch はディレクトリジャンクションを使いますが、Antigravity はこの種のディレクトリをスキップします。現在、Windows で Antigravity に同期するスキルは常に実際のディレクトリとしてコピーし、すでに同期済みのものも起動時に自動でコピーに切り替えます。

#### WorkBuddy

- **WorkBuddy 5.13 でアカウントの切り替えが反映されない**（[#10428](https://github.com/farion1231/cc-switch/issues/10428) を参照）：WorkBuddy 5.13 はログインファイルを新しい場所に移しましたが、CC Switch は古い場所に書き込んでいたため、切り替え成功と表示されても WorkBuddy は元のアカウントのままでした。現在は WorkBuddy が実際に使っている場所で切り替えます。5.12 以前のバージョンは影響を受けません。

#### Codex

- **モデルを変更すると、Codex が「このモデルは画像入力に対応していません」と表示する**（[#7688](https://github.com/farion1231/cc-switch/issues/7688) を参照）：一部のプリセットのモデルには「テキストのみ対応」という宣言が付いており、その行を別のモデルに変えても宣言が残っていました。たとえば `glm-5.3` を画像に対応した `glm-5.3-flash` に変えても、Codex では画像を送れませんでした。現在はモデル ID を変更すると古い宣言を外します。すでに保存済みの行は自動では直らないため、その行を削除して追加し直してください。
- **集約モードで LiteLLM 経由の AWS Bedrock に切り替えた後、会話を続けると invalid encrypted reasoning エラーになる**（[#10421](https://github.com/farion1231/cc-switch/issues/10421) を参照）：Bedrock はほかのプロバイダーが残した推論内容を検証できません。現在はこのエラーを認識し、これらの内容を取り除いてから自動で 1 回再試行します。
- **OpenCode 経由で Muse モデルを使うと、Codex が MCP ツールの呼び出しを拒否する**（[#10432](https://github.com/farion1231/cc-switch/pull/10432)、[#10431](https://github.com/farion1231/cc-switch/issues/10431) をクローズ）。
- **「プラグイン」ページの「インストール済み」一覧がずっとタイムアウトする**（[#10412](https://github.com/farion1231/cc-switch/issues/10412) を参照）：Codex が ChatGPT にログインしていると、プラグイン一覧を読み込む前にオンラインからプラグインカタログを取得する必要があり、キャッシュの期限が切れると約 2 分かかります。これは CC Switch の 90 秒の制限を超えており、再試行しても同じようにタイムアウトしていました。現在は Codex に 5 分を割り当てています。

#### その他

- **models.dev からインポートした Claude の価格が一致せず、価格未設定と表示される**（[#10433](https://github.com/farion1231/cc-switch/issues/10433) を参照）：一部のソースでは Claude のモデルが `claude-mythos-5.2` のようにドット付きで書かれていますが、Claude Code のログでは `claude-mythos-5-2` です。現在はどちらの書き方でも一致します。すでに価格が付いているモデルの価格は変わりません。また、Claude Mythos 5.2 の価格を内蔵しました。
- **GitHub Copilot の MAI Code モデルが Claude Code、Claude Desktop で使えない**（[#10419](https://github.com/farion1231/cc-switch/issues/10419) を参照）：これらのモデルは Responses インターフェースを使うようになりました。Copilot は Chat Completions での呼び出しを受け付けません。
- **Command Code アカウントのクォータが 0 なのに「毎月の残り 100%」と表示される**（[#10414](https://github.com/farion1231/cc-switch/issues/10414) を参照）：サブスクリプションがなく、すべてのクォータが 0 のアカウントは、使い切りとして表示されるようになりました。
- **macOS で Ghostty を使ってセッションを再開できない**（[#5572](https://github.com/farion1231/cc-switch/pull/5572)、[#5557](https://github.com/farion1231/cc-switch/issues/5557) をクローズ）。
- **使用量統計の上部にあるアプリの絞り込みとサイドバーの順序が一致しない**（[#10439](https://github.com/farion1231/cc-switch/pull/10439)、[#10438](https://github.com/farion1231/cc-switch/issues/10438) をクローズ）。
- **ディープリンク生成ツールの Base64 入力欄の名前をスクリーンリーダーが読み上げられない**（[#10443](https://github.com/farion1231/cc-switch/pull/10443)、[#10442](https://github.com/farion1231/cc-switch/issues/10442) をクローズ）。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（WorkBuddy AI、Windows の Antigravity のスキル）、[@YUZHEthefool](https://github.com/YUZHEthefool)（WorkBuddy AI）、[@zpljd258](https://github.com/zpljd258)（クォータの時間進捗線）、[@Cordis798](https://github.com/Cordis798)（集約のサブエージェントで公式モデルを使用）、[@feiwell](https://github.com/feiwell)（Ghostty のセッション再開）、[@allenxu09](https://github.com/allenxu09)（クォータの時間進捗線、Ghostty のセッション再開）、[@Wandering233](https://github.com/Wandering233)（OpenCode の Muse モデル）、[@Eureka0w0v0](https://github.com/Eureka0w0v0)（Claude のプラン名）、[@jimpablo](https://github.com/jimpablo)（使用量統計のアプリの並び順）、[@652036](https://github.com/652036)（ディープリンク生成ツールのアクセシビリティ）の貢献に感謝します。

[@xwil1](https://github.com/xwil1)（[#7502](https://github.com/farion1231/cc-switch/pull/7502)、Claude Desktop のカスタムリクエストヘッダー。4.0.51 で実装済み）と [@WeilianC](https://github.com/WeilianC)（[#10436](https://github.com/farion1231/cc-switch/pull/10436)、Claude の価格が一致しない原因を正確に突き止めてくれました）に特に感謝します。お二人の PR は実際の問題を見つけ出し、最終的には別の修正として取り込まれました。

問題の報告と再現情報の提供に協力してくださった [@herman925](https://github.com/herman925)、[@sunsiyuan](https://github.com/sunsiyuan)、[@qkz3es](https://github.com/qkz3es)、[@shermanwan](https://github.com/shermanwan)、[@rookiemike](https://github.com/rookiemike)、[@Richard-Zhang1019](https://github.com/Richard-Zhang1019)、[@yunhaotx](https://github.com/yunhaotx)、[@ypdgy](https://github.com/ypdgy)、[@changfeng1130](https://github.com/changfeng1130)、[@31uefa11](https://github.com/31uefa11) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.51] - 2026-12-08

今回のリリースは修正が中心です。Codex で形式変換を通して DeepSeek、Kimi、Claude などのモデルを使うとき、バックグラウンドコマンドを実行してもキャッシュが繰り返し無効にならなくなりました。公式クォータ保護は、しきい値に達した後、照会の失敗や並行リクエストが原因で早く解除されることがなくなりました。Antigravity では Google 公式の Gemini API キーをそのまま使えるようになり、集約モードで内蔵モデルだけになる問題も修正しました。

新機能では、Codex でモデルごとにツールモードを選べるようになり、MCP ツールが多すぎて上流に拒否されるときは Code Mode に切り替えられます。Claude Desktop では User-Agent、リクエストヘッダー、リクエストボディをカスタマイズできます。使用量統計の表は、列見出しをクリックして並べ替えられます。設定の「アプリ設定」ページの右側にはアイコンの列が加わり、クリックすると該当するアプリへ移動します。

---

### 新機能

#### Codex：モデルごとにツールモードを選択可能に

上流によっては 1 回のリクエストに含められるツールの数に上限があり、MCP ツールを多く入れているとリクエストがそのまま拒否されます。Codex のカスタムツールに対応していない上流もあります。今回から、「Responses（ネイティブ）」のプロバイダーのモデル一覧で、モデルごとに「ツールモード」を選べます。

- **Code Mode**：少数のツールだけを送り、残りはモデルがコードを書いて呼び出します。MCP ツールが多すぎる場合に向いています。
- **直接呼び出し**：ツールを 1 つずつ送ります。カスタムツールに対応していない上流に向いています。
- **既定**：これまでと同じです。

集約モードでも有効です。変更後は Codex を再起動してください。（[#10378](https://github.com/farion1231/cc-switch/issues/10378)、[#9280](https://github.com/farion1231/cc-switch/issues/9280) を参照）

#### Claude Desktop：User-Agent、リクエストヘッダー、リクエストボディをカスタマイズ可能に

プロバイダーのフォームに「詳細オプション」を追加しました。Claude Code と同じように、カスタム User-Agent、Header 上書き、Body 上書きを設定できます。上流が追加のリクエストヘッダーを必要とする場合や、決まったパラメーターしか受け付けない場合は、ここに入力してください。ルーティングと集約モードでのみ有効です。（[#10358](https://github.com/farion1231/cc-switch/issues/10358)、[#7478](https://github.com/farion1231/cc-switch/issues/7478) を参照）

#### その他の新機能

- **使用量統計の表を並べ替え可能に**（[#10383](https://github.com/farion1231/cc-switch/pull/10383)、[#7752](https://github.com/farion1231/cc-switch/issues/7752) をクローズ）：「モデル統計」と「プロバイダー統計」で列見出しをクリックすると、リクエスト数、コスト、トークン、ヒット率、速度などで並べ替えられます。もう一度クリックすると逆順になります。
- **「アプリ設定」ですばやく移動可能に**（[#10347](https://github.com/farion1231/cc-switch/pull/10347)）：設定のこのページの右側にアプリのアイコンが並び、クリックすると該当するアプリへ移動します。ディレクトリに未保存の変更があるときは、アイコンに点が付きます。
- **Orca の Antigravity セッションを認識**（[#10363](https://github.com/farion1231/cc-switch/issues/10363) を参照）：新しいバージョンの Orca は Antigravity の会話ごとに専用のディレクトリを作るため、これまではこれらのセッションも使用量も表示されませんでした。現在はセッションを閲覧でき、使用量も集計されます。
- **macOS のターミナルに OxideTerm を追加**（[#10389](https://github.com/farion1231/cc-switch/issues/10389) を参照）：OxideTerm 2.3.2 以降が必要です。
- **88API の残高照会**（[#8773](https://github.com/farion1231/cc-switch/pull/8773)）：88API のプロバイダーを新しく追加すると、自動で有効になります（Antigravity、WorkBuddy など一部のアプリを除く）。事前に 88API コンソールでキーの「ユーザーのクォータ照会を許可」をオンにしておく必要があります。
- **プリセット**：Antigravity で、さらに 9 件のプリセットが Gemini 4 のモデルと思考レベルを自動で入力するようになりました。影響するのは新しく追加するプロバイダーだけです。

---

### 変更

- **アプリの並び順を統一**（[#10347](https://github.com/farion1231/cc-switch/pull/10347)）：サイドバーと「アプリ設定」も「アプリ」ページと同じく、インストール済みのアプリが先、未インストールのアプリが後になり、それぞれの中では自分で調整した順序が保たれます。アップグレード後は、サイドバーの順序がこれまでと変わることがあります。
- **韓国語の画面とトレイの翻訳をより自然に改善**（[#10325](https://github.com/farion1231/cc-switch/pull/10325)）。

---

### 修正

#### Codex

- **バックグラウンドコマンドを実行するとキャッシュが無効になり、費用が増える**（[#10394](https://github.com/farion1231/cc-switch/issues/10394) を参照）：Codex 0.174.0 以降は、バックグラウンドコマンドが開始または終了するたびに状態メッセージが 1 件付きます。Chat または Anthropic 形式に変換するとき、このメッセージがリクエストの先頭に移されていたため、それまでの履歴がすべてキャッシュにヒットしなくなっていました。現在は元の位置に残ります。
- **公式クォータ保護がしきい値に達した後、再びリクエストを通してしまう**（[#10385](https://github.com/farion1231/cc-switch/issues/10385) を参照）：クォータの照会に失敗したとき、並行リクエストが古い値を返したとき、または特定のモデルだけに適用される上限があるときに、保護が早く解除されることがありました。現在は、クォータのウィンドウがリセットされるか、再照会した使用率がしきい値を下回るまで停止を続けます。ログインの期限が切れているときは、Codex 自身がログインを更新できるよう、これまでどおりリクエストを通します。

#### Antigravity

- **Google 公式の Gemini API キーを使うと必ず 401 エラーになる**（[#10365](https://github.com/farion1231/cc-switch/issues/10365) を参照）：直接接続、ルーティング、集約モードのすべてで修正しました。このキーを直接接続で使用中のカードは、アップグレード後に編集画面を開いて一度保存し、Antigravity を再起動してください。
- **集約モードで内蔵の Gemini 3 モデルしか表示されない**（[#10238](https://github.com/farion1231/cc-switch/issues/10238) を参照）：既定のプロバイダーにモデル一覧を入力しておらず、上流が圧縮した一覧を返す場合に、ほかのメンバーのモデルも一緒に消えていました。現在は正しく読み取れます。既定のプロバイダーの一覧をどうしても取得できない場合も、ほかのメンバーのモデルは通常どおり表示されます。
- **2026 年 10 月 10 日より前の使用量が集計されない**（[#8914](https://github.com/farion1231/cc-switch/pull/8914)）：初期のセッション記録にはトークン数が含まれていません。現在は Antigravity 自身のデータベースから補完します。アップグレード後に過去のセッションを一度スキャンし直すため、以前の使用量が増えることがあります。
- **「アカウント」ページで、使用中のアカウントに前回取得したクォータが表示されない**（[#10316](https://github.com/farion1231/cc-switch/pull/10316)、[#10315](https://github.com/farion1231/cc-switch/issues/10315) をクローズ）：現在はまず前回の結果を表示し、更新に失敗してもそのまま残します。
- **公式カードのメモがアカウントのメールアドレスで隠れる**（[#10404](https://github.com/farion1231/cc-switch/pull/10404)）：メモを書いたカードには、再びメモが表示されます。
- **ターミナルを開けなかったのに、ログインアカウントが切り替わる**：サードパーティのプロバイダーを使用しているときは、公式カードからターミナルを開こうとしても拒否されます。その際にアカウントまで切り替わることはなくなりました。
- **プロバイダーの追加時に統合プロバイダーを選べるのに、追加しても表示されない**：統合プロバイダーの同期先は Claude Code、Codex、Gemini CLI だけなので、Antigravity ではこの項目を表示しないようにしました。

#### 画面とシステム

- **ウィンドウの幅が狭いと、「アプリ」ページの名前が 1 文字しか表示されない**（[#10369](https://github.com/farion1231/cc-switch/issues/10369) を参照）：4.0.50 で「再試行」ボタンを追加したことによる問題です。現在、「再試行」はアイコンだけで表示されます。
- **Windows で表示スケールが大きいと、ウィンドウが画面からはみ出す**（[#10369](https://github.com/farion1231/cc-switch/issues/10369) を参照）：ウィンドウの最小の高さを小さくし、1080p の画面で 175% に拡大していても収まるようにしました。
- **インストーラーを使わずに導入した Antigravity Desktop が「未インストール」と表示される**（[#10369](https://github.com/farion1231/cc-switch/issues/10369) を参照）：表示を「検出されませんでした」に変更し、サイドバーの項目は Antigravity CLI の行のスイッチで切り替えることを説明に加えました。
- **アプリを WSL にインストールしていると、「プラグイン」ページに未インストールと表示される**（[#10371](https://github.com/farion1231/cc-switch/issues/10371) を参照）：設定ディレクトリが WSL 内を指していると、「プラグイン」ページでも OpenCode のモデル一覧でも WSL 内のコマンドを呼び出せませんでした。現在は正常に動作します。
- **Linux Mint 22 でアプリ内アップデートを行うと、すべてのアプリのトレイアイコンが消える**（[#10367](https://github.com/farion1231/cc-switch/issues/10367) を参照）：CC Switch の再起動時の不要な処理が、システムのトレイサービスをクラッシュさせることがあったため、この処理を取り除きました。このバージョンへの更新時に終了するのはまだ古いバージョンなので、今回に限り、同じ問題が起きることがあります。
- **ターミナルを開くとシェルのエイリアスが効かない**（[#9015](https://github.com/farion1231/cc-switch/pull/9015)、[#9013](https://github.com/farion1231/cc-switch/issues/9013) をクローズ）：macOS で bash を使っている場合、`~/.bash_profile` に書いたエイリアスが読み込まれるようになりました。起動時に環境変数を別途設定するカード（アカウントを紐付けた Claude 公式カードなど）でも、`claude` などのコマンドのエイリアスが効きます（fish を除く）。
- **「プロンプト」ページの「このフォルダを開く」で別のディレクトリが開く**（[#10376](https://github.com/farion1231/cc-switch/pull/10376)、[#10375](https://github.com/farion1231/cc-switch/issues/10375) をクローズ）：Antigravity と WorkBuddy で起きていた問題です。現在は、プロンプトファイルのあるフォルダが開きます。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（「アプリ設定」のクイック移動と並び順の統一）、[@YUZHEthefool](https://github.com/YUZHEthefool)（並び順の修正）、[@bigben446](https://github.com/bigben446)（使用量の表の並べ替え）、[@allen546](https://github.com/allen546)（Antigravity の過去の使用量）、[@maskshell](https://github.com/maskshell)（ターミナルのエイリアス）、[@jimpablo](https://github.com/jimpablo)（プロンプトのフォルダ、Antigravity のクォータ表示）、[@element-17](https://github.com/element-17)（Antigravity カードのメモ）、[@blackdm666](https://github.com/blackdm666)（88API の残高照会）、[@cuiyf5516](https://github.com/cuiyf5516)（韓国語の翻訳）、[@allenxu09](https://github.com/allenxu09)（CI の高速化とルーティングのコード整理）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@youyeyejie](https://github.com/youyeyejie)、[@kirin233x](https://github.com/kirin233x)、[@sanfengliao](https://github.com/sanfengliao)、[@zkxiaoyao](https://github.com/zkxiaoyao)、[@boorto](https://github.com/boorto)、[@NUZzHmuj](https://github.com/NUZzHmuj)、[@Audrey-cn](https://github.com/Audrey-cn)、[@Nickdong123](https://github.com/Nickdong123)、[@benshgit](https://github.com/benshgit)、[@suiducrossing](https://github.com/suiducrossing)、[@TYzzt](https://github.com/TYzzt)、[@v-lpli](https://github.com/v-lpli)、[@Matthew-Laplace](https://github.com/Matthew-Laplace)、[@navysummer](https://github.com/navysummer)、[@TomNewChao](https://github.com/TomNewChao) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.50] - 2026-12-07

今回のリリースでは、Antigravity で思考の強さを調整しやすくなりました。サードパーティのプロバイダーに直接接続しているときも Gemini 4 の思考レベルを使えるようになり、ルーティングと集約モードでは CLI の `/effort` で切り替えられます。34 のプリセットで Gemini 4 のモデルと思考レベルが自動で入力され、ディープリンクにもモデル一覧を含められるようになりました。WorkBuddy には 73 件のプロバイダープリセットを追加しました。

このほか、Windows で新しいバージョンの WorkBuddy が起動中なのに起動していないと判定され、クレジットがまったく更新されない問題、「アプリ」ページで検出に失敗したツールが「未インストール」と表示され、しばらく元に戻らない問題、Gemini プロトコルで New API の中継からモデル一覧を取得するとモデルがないと表示される問題、Claude Code でフォークしたセッションが「不明なディレクトリ」に分類される問題、DeepSeek Harness のコンテキスト圧縮の使用量が集計されない問題を修正しました。

---

### 新機能

#### Antigravity：直接接続でも Gemini 4 の思考レベルを調整可能に

これまで、モデルに選んだ思考レベルはルーティングと集約モードでしか反映されませんでした。今回から、直接接続でも Gemini 4 Argon、Carbon、Hydrogen、Neon で使えます。中継が提供するモデルでもかまいませんが、モデル ID は `gemini-4-argon` の形で書く必要があります。

- 使えるのは low、medium、high です。xhigh は Gemini ネイティブプロトコルの Hydrogen と Neon だけで使え、max は使えません。
- DeepSeek、Claude、GPT などほかのモデルでは、直接接続では引き続き反映されません。ルーティングまたは集約モードを使ってください。
- 既存のカードは、思考レベルを選んで保存し、Antigravity を再起動すれば使えます。

詳しくはユーザーマニュアルの [Antigravity のモデルオプション](/ja/docs?section=providers&item=add#antigravity-のモデルオプション) をご覧ください。

#### Antigravity：ルーティングと集約モードで `/effort` による切り替えに対応

モデルに思考レベルを 2 つ以上選んでいると、Antigravity の CLI で `/effort` を使ってそのままレベルを切り替えられます。これまでは調整できないと表示され、別のモデルに切り替えるしかありませんでした。デスクトップ版では、これまでどおり「Thinking effort」サブメニューで切り替えます。

アップグレード後に以前の CLI のセッションを続けると、既定のレベルに戻ります。もう一度選び直してください。

#### Antigravity：プリセットで Gemini 4 を自動入力

Antigravity でプロバイダーを追加するとき、Gemini 4 を提供する 34 のプリセットでは、モデル、コンテキスト、出力上限、思考レベルが自動で入力されます。モデル一覧を入力すると、Antigravity には一覧のモデルだけが表示されます。ほかのモデルを使うときは行を追加し、上流の全モデルを表示したいときは一覧を空にしてください。既存のカードは変わりません。

#### Antigravity：ディープリンクにモデル一覧を含められるように

- リンクのモデルが上記の 4 つの Gemini 4 モデルのいずれかであれば、インポート時に思考レベルが自動で入力されます。既存のリンクを変更する必要はありません。
- 1 つのリンクに複数のモデルを含め、それぞれに表示名、コンテキスト、出力上限、思考レベル、画像に対応するかどうかを指定することもできます。インポート前の確認ダイアログには、各モデルとその思考レベルが表示されます。

サイト運営者の方は [ディープリンク連携ガイド](/ja/tutorials/deeplink-site-integration-guide) をご覧ください。リンク生成ツールにも対応するテンプレートを追加しました。

#### プリセット

WorkBuddy に 73 件のプロバイダープリセットを追加しました。中継サービスのプリセットの主力 GPT モデルを `gpt-6.2-sol` に、88API のアドレスを `88api.net` に変更しました。影響するのは新しく追加するプロバイダーだけです。

---

### 変更

- **「アプリ」ページでツールを検出できないときに再試行が可能に**（[#8396](https://github.com/farion1231/cc-switch/pull/8396)、[#8362](https://github.com/farion1231/cc-switch/issues/8362) を参照）：これまでは検出がたまたま一度失敗しただけで、ツールが約 10 分間「未インストール」と表示され続けていました。現在は自動でもう一度試し、その後もページを開き直したときやウィンドウに戻ったときに再確認します。状態の表示は「検出されませんでした」に変わり、横に「再試行」ボタンが付きます。
- **システムに別の Antigravity 設定があるときに警告を表示**（[#10362](https://github.com/farion1231/cc-switch/issues/10362) を参照）：Antigravity は、管理者がシステムのディレクトリに置いた `admin_settings.json` を優先して読み込みます。このファイルでゲートウェイが有効になっていると、CC Switch でプロバイダーを切り替えたり Google ログインに戻したりしても反映されないことがあります。現在は Antigravity のページにファイルの場所と対処方法が表示されます。CC Switch がこのファイルを変更することはありません。

---

### 修正

- **Windows で新しいバージョンの WorkBuddy が起動中でも、起動していないと判定される**（[#10353](https://github.com/farion1231/cc-switch/issues/10353) を参照）：WorkBuddy 5.12.1 でプロセス名が変わったため、クレジットが更新されず、起動中のアカウントの切り替えも止められていませんでした。
- **インストールしただけでまだ開いていない ZCode と WorkBuddy が未インストールと表示される**：「アプリ」ページでアプリ本体も探すようにしました（macOS と Windows）。Linux では、これまでどおり一度開く必要があります。
- **Antigravity の Gemini ネイティブプロトコルで xhigh を選べない**（[#10355](https://github.com/farion1231/cc-switch/pull/10355)、[#10351](https://github.com/farion1231/cc-switch/issues/10351) をクローズ）：ルーティングと集約モードで、これまではこのレベルがありませんでした。現在は選択でき、上流にも xhigh として送ります。
- **Gemini CLI と Antigravity の「API エンドポイント」に `/` を入力できない**（[#10336](https://github.com/farion1231/cc-switch/pull/10336)、[#10335](https://github.com/farion1231/cc-switch/issues/10335) をクローズ）：これまでは貼り付けるしかありませんでした。
- **New API の中継から Gemini のモデル一覧を取得すると、モデルがないと表示される**：Gemini プロトコルで取得すると、New API が返すモデル名の書式が Google と異なるため、これまではすべてスキップされていました。
- **Windows で Claude デスクトップ版だけをインストールしていると、「プラグイン」ページに Claude Code がインストールされていないと表示される**（[#10352](https://github.com/farion1231/cc-switch/issues/10352) を参照）：現在はデスクトップ版に付属する Claude Code でプラグインを管理します。「アプリ」ページが認識するのは、引き続き単独でインストールした Claude Code だけです。
- **Claude Code でフォークまたは再開したセッションが「不明なディレクトリ」に分類される**（[#10341](https://github.com/farion1231/cc-switch/pull/10341)、[#10293](https://github.com/farion1231/cc-switch/issues/10293) をクローズ）：こうしたセッションは先頭に大量のスナップショットの記録があり、これまではプロジェクトのディレクトリを読み取れませんでした。
- **DeepSeek Harness のコンテキスト圧縮の使用量が集計されない**（[#10361](https://github.com/farion1231/cc-switch/issues/10361) を参照）：`/compact` と自動圧縮のどちらも集計するようにしました。アップグレード前に読み込み済みの圧縮の記録は、さかのぼって補完されません。
- **WebDAV のアップロードが接続の切断で失敗する**（[#10320](https://github.com/farion1231/cc-switch/pull/10320)、[#9559](https://github.com/farion1231/cc-switch/issues/9559) をクローズ）：サーバーが先に接続を閉じた場合、自動で一度再試行するようにしました。
- **OpenCode のプロバイダーの保存に失敗すると、カードと設定ファイルが一致しなくなる**（[#7829](https://github.com/farion1231/cc-switch/pull/7829)、[#7826](https://github.com/farion1231/cc-switch/issues/7826) をクローズ）：`opencode.json` への書き込みに失敗した場合、カードを変更前の内容に戻します。

---

### 謝辞

[@allenxu09](https://github.com/allenxu09)（Antigravity の xhigh と API エンドポイント、Claude Code のセッションのディレクトリ）、[@Zhong-fan](https://github.com/Zhong-fan)（「アプリ」ページの検出の再試行）、[@zy19940510](https://github.com/zy19940510)（WebDAV アップロードの再試行）、[@ggbdpq](https://github.com/ggbdpq)（OpenCode の保存失敗時の復元）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@y76880649](https://github.com/y76880649)、[@ejprc](https://github.com/ejprc)、[@w2xx](https://github.com/w2xx)、[@MoonYueya](https://github.com/MoonYueya)、[@arduino2018](https://github.com/arduino2018)、[@chz-cn](https://github.com/chz-cn)、[@WindowsXP-PLUS](https://github.com/WindowsXP-PLUS)、[@hulkbig](https://github.com/hulkbig)、[@xiaomaozjj666](https://github.com/xiaomaozjj666)、[@zuoliangyu](https://github.com/zuoliangyu) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.49] - 2026-12-06

今回のリリースでは、19 のアプリすべてで「設定 → アプリ設定」から設定ディレクトリを指定できるようになりました。新たに加わったのは Claude Desktop、MiniMax Code、Kimi Code、Antigravity、GitHub Copilot CLI、WorkBuddy、CodeBuddy、Qoder CLI です。Codex の Chat 形式のプロバイダーでは、思考の切り替えに使うフィールドを選べるようになり、Linux のターミナル一覧には Ptyxis など 5 つのターミナルが加わり、Antigravity のディープリンクで OpenAI 互換ゲートウェイをインポートできるようになりました。

4.0.48 から Linux では WebView のアクセラレーションが既定で有効になりましたが、古い WebKitGTK では NVIDIA のグラフィックスで長時間動かすとウィンドウが固まります。今回のリリースではアクセラレーションの条件を WebKitGTK 2.54.4 以降に引き上げ、それより古いバージョンはソフトウェアレンダリングに戻しました。このほか、Claude Code に添付したテキストファイルが形式の変換で失われる問題、GPT-6.2 を OpenAI Responses 形式のプロバイダー経由で使うとキャッシュのヒット率が低い問題、上流が空の `finish_reason` を返すとツール呼び出しが正常終了として扱われる問題、Grok Build が `annotations` のない返答を受け取るとエラーになる問題、Azure OpenAI の Codex プリセットが入力した Key を使わない問題、WSL で nvm / mise でインストールした npm が見つからない問題、同期やデータのインポートの後にグローバルプロキシが更新されない問題、Codex の公式クォータ保護が残量を更新した後もリクエストを止め続ける問題を修正しました。

---

### 新機能

#### すべてのアプリで設定ディレクトリを指定可能に

（[#10319](https://github.com/farion1231/cc-switch/pull/10319)）

「設定 → アプリ設定」では、アプリごとに「設定ディレクトリ」の行がアプリの順に並びます。これまで変更できたのは 11 のアプリだけでしたが、今回残りの 8 つを追加しました。

- **Claude Desktop**：`Claude-3p` ディレクトリ、その下の `configLibrary`、またはそれらの親ディレクトリのどれを選んでもかまいません。
- **Antigravity**：`~/.gemini` の階層を指定します。Skills、プラグイン、セッション、「ターミナルを開く」もそれに従います。
- **GitHub Copilot CLI**：ターミナルを開くときとセッションを再開するときに、このディレクトリを渡します。
- **Qoder CLI**：国際版と国内版でそれぞれ 1 つずつディレクトリを設定し、現在選択している版にだけ適用されます。
- MiniMax Code、Kimi Code、WorkBuddy、CodeBuddy は、そのまま新しいディレクトリに切り替わります。

ここで設定したディレクトリは、各アプリ自身の環境変数（`MINIMAX_DATA_DIR`、`KIMI_CODE_HOME`、`COPILOT_HOME` など）より優先されます。詳しくはユーザーマニュアルの [設定ディレクトリ](/ja/docs?section=getting-started&item=settings#設定ディレクトリ) をご覧ください。

#### Codex：思考の切り替えに使うフィールドを選択

（[#8970](https://github.com/farion1231/cc-switch/issues/8970) をクローズ）

上流の形式が Chat Completions の Codex プロバイダーで「思考モードに対応」または「思考レベルに対応」をオンにすると、「思考の切り替えフィールド」の項目が加わります。`thinking`（既定）、`enable_thinking`、`reasoning_split`、「送信しない」から選べます。これまでは常に `thinking` フィールドを送っていたため、`reasoning_effort` だけを受け付ける上流（AMD の DeepSeek エンドポイントなど）ではすべてのリクエストがエラーになっていましたが、「送信しない」を選べば使えるようになりました。

#### Linux に 5 つのターミナルを追加

（[#2589](https://github.com/farion1231/cc-switch/issues/2589) をクローズ）

「ターミナルを開く」で Ptyxis（Fedora 41 以降と最近の Ubuntu の既定のターミナル）、GNOME Console、Terminator、WezTerm、foot を選べるようになりました。ターミナルを選んでいないときも、まずこれらを探し、見つからなければシステムの既定のターミナルを使います。

#### Antigravity のディープリンクが OpenAI 互換ゲートウェイに対応

これまで Antigravity のディープリンクでインポートできたのは Gemini ネイティブ形式だけでしたが、`apiFormat=openai_chat` を指定すると OpenAI ゲートウェイとしてインポートされるようになりました。このリンクにはアドレスが必須です。リンクに含まれるモデルも、ゲートウェイのモデル一覧に書き込んで既定のモデルに設定するようにしました。これまでは書き込む場所が間違っていたため、インポートしたサードパーティのカードにモデルがありませんでした。サイト運営者向けのリンク生成ツールにも Antigravity CLI を追加しました。

---

### 変更

#### GPT-6.2 を OpenAI Responses 形式のプロバイダー経由で使うときのキャッシュヒット率を改善

（[#10136](https://github.com/farion1231/cc-switch/pull/10136)）

Claude Code や Claude Desktop が OpenAI Responses 形式のプロバイダー（公式 API または中継）を経由して `gpt-6.2-sol` / `gpt-6.2-astra` を使う場合：

- システムプロンプトを最初の `developer` メッセージに入れるようにしました。GPT-6.2 はトップレベルの `instructions` を一切キャッシュしないため、これまでは毎ターン、この部分をキャッシュされない入力として余分に支払っていました。
- キャッシュキーをセッションごとのランダムな ID ではなく、モデル、ツール、システムプロンプトから計算するようにしたため、新しいセッションやサブエージェントの最初のターンからキャッシュにヒットします。

ほかのモデルと Codex の公式アカウントのリクエストには影響しません。

#### その他

- MiniMax Code、Kimi Code、Qoder CLI のプリセットから、Pi から引き継いだ `cc-switch-` プレフィックスを外しました。新しく追加するプロバイダーの識別子は `kimi-for-coding`、`deep-seek` のようになり、Kimi Code と Qoder CLI ではモデルが `deep-seek/<model>` と表示されます。追加済みのプロバイダーは変わりません。
- 使用量スクリプトの取得に失敗したときにログに記録し、原因を調べやすくしました。ログのアドレスはスキームとドメインだけを残し、Key、アクセストークン、ユーザー ID は伏せられます（[#7098](https://github.com/farion1231/cc-switch/issues/7098) をクローズ）。

---

### 修正

- **Linux でしばらく使うとウィンドウが固まる**（[#10333](https://github.com/farion1231/cc-switch/issues/10333) を参照）：WebKitGTK 2.54.4 より前のバージョンでは、NVIDIA のドライバーでアクセラレーションを有効にするとフレームごとにファイルハンドルが 1 つ漏れ、数時間後にトレイからウィンドウを開くと固まっていました（Ubuntu 22.04 に付属するのは 2.50.4）。現在は 2.54.4 以降でだけアクセラレーションを有効にし、それより古いバージョンは 4.0.48 より前と同じくソフトウェアレンダリングを使います。
- **VMware の仮想マシンで Linux の画面の描画が乱れる**（[#10324](https://github.com/farion1231/cc-switch/pull/10324)、[#10323](https://github.com/farion1231/cc-switch/issues/10323) を参照）：VMware のグラフィックスではアクセラレーテッドコンポジティングだけをオフにし、その他のアクセラレーションは残します。
- **Claude Code に添付したテキストファイルが形式の変換で失われる**（[#10327](https://github.com/farion1231/cc-switch/issues/10327) を参照）：.log や .txt などのファイルを添付すると、Responses 形式への変換ではファイルが失われ、Chat 形式ではすべてのドキュメントが失われ、Gemini 形式ではリクエスト全体が失敗していました（画像は正常でした）。現在はファイル名と全文をテキストとしてモデルに渡します。
- **上流が空の `finish_reason` を返すと、ツール呼び出しが正常終了として扱われる**（[#5087](https://github.com/farion1231/cc-switch/issues/5087) を参照）：一部の OpenAI 互換の上流はすべてのチャンクに `"finish_reason": ""` を付けるため、これまで Claude Code が Chat 形式の変換を経由すると、ツール呼び出しで終わるターンが正常終了として報告され、思考と本文も途中で打ち切られていました。
- **Grok Build が `annotations` のない返答を受け取るとエラーになる**（[#6820](https://github.com/farion1231/cc-switch/pull/6820)、[#6819](https://github.com/farion1231/cc-switch/issues/6819) をクローズ）：ネイティブ Responses の上流がこのフィールドを返さないと、Grok Build は「missing field annotations」と報告していました。現在は CC Switch が補い、サードパーティのプロバイダーでも同様です。
- **Codex の公式クォータ保護が、残量を更新した後もリクエストを止め続ける**（[#10276](https://github.com/farion1231/cc-switch/pull/10276)、[#10235](https://github.com/farion1231/cc-switch/issues/10235) を参照）：ウェブでリセットカードを使い、CC Switch で残量を更新した後も、公式のリクエストが最長 5 分間 403 を返していました。現在は更新に成功するとすぐに解除されます。
- **同期、インポート、復元の後にグローバルプロキシが更新されない**（[#10322](https://github.com/farion1231/cc-switch/issues/10322) を参照）：WebDAV / S3 のダウンロード、SQL のインポート、バックアップからの復元の後、設定ページには新しいプロキシが表示されるのに、実際のリクエストや `agy -p /usage` などの子プロセスは古いプロキシを使い続け、再起動しないと反映されませんでした。
- **企業のプロキシやウイルス対策ソフトが TLS を検査する環境で、一部のリクエストのハンドシェイクが失敗する**（[#6581](https://github.com/farion1231/cc-switch/issues/6581) を参照）：あるリクエスト経路が内蔵のルート証明書しか信頼していませんでした。現在はほかの経路と同じくシステムの証明書も信頼します。
- **Azure OpenAI の Codex プリセットが入力した Key を使わない**（[#429](https://github.com/farion1231/cc-switch/issues/429) をクローズ）：これまで Codex は環境変数 `OPENAI_API_KEY` から Key を読んでいたため、ターミナルごとに手動で設定する必要がありました。
- **Claude のネイティブ API でモデル一覧の取得が 401 になる**（[#3738](https://github.com/farion1231/cc-switch/issues/3738) をクローズ）：`ANTHROPIC_API_KEY` を使うカードは、Claude Code と同じく `x-api-key` でリクエストするようにしました。
- **統一セッション履歴をオンにすると、Codex の履歴一覧が空になる**（[#4289](https://github.com/farion1231/cc-switch/issues/4289) をクローズ）：Codex デスクトップ版の状態データベースは `~/.codex/sqlite/` に置かれることがあり、これまではここを探していませんでした。
- **WSL でツールをインストール・アップグレードするとき、nvm / mise / fnm でインストールした npm が見つからない**（[#8110](https://github.com/farion1231/cc-switch/issues/8110) をクローズ）：シェルが自動のとき、bash と zsh ではログインシェルでインストールコマンドを実行するようにしました。「アプリ」ページで WSL のシェルを指定している場合に、インストールスクリプトの変数が先に展開されてしまい、curl でのインストールが失敗したり、Hermes のインストーラーが何もインストールせずに終了したりする問題も併せて修正しました。
- **Xfce のターミナルを開くと空のシェルが開くだけになる**（[#3907](https://github.com/farion1231/cc-switch/issues/3907) をクローズ）
- **macOS でトレイに閉じてから終了すると、ウィンドウのサイズが失われる**（[#7562](https://github.com/farion1231/cc-switch/issues/7562) を参照）
- **Windows でウィンドウを閉じて終了するとき、一瞬白い画面が表示される**（[#6640](https://github.com/farion1231/cc-switch/issues/6640) をクローズ）：「閉じるときトレイへ最小化」をオフにしているときに発生していました。
- **複製したプロバイダーが一覧の末尾に並ぶことがある**（[#4234](https://github.com/farion1231/cc-switch/issues/4234) をクローズ）：現在は常に元のカードのすぐ後ろに並びます。
- **Pi の Skills ディレクトリに CC Switch のものではない同名の項目があると、スキルの更新がすべて失敗する**（[#6675](https://github.com/farion1231/cc-switch/issues/6675) をクローズ）：Pi と Oh My Pi では、こうした項目をスキップして通知し、残りは通常どおり更新します。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo) と [@YUZHEthefool](https://github.com/YUZHEthefool)（すべてのアプリの設定ディレクトリ）、[@652036](https://github.com/652036)（GPT-6.2 のキャッシュ）、[@moyuan10086](https://github.com/moyuan10086)（Grok Build の `annotations`）、[@Fangwenky](https://github.com/Fangwenky) と [@allenxu09](https://github.com/allenxu09)（Codex のクォータ保護の更新）、[@Railgun-wiki](https://github.com/Railgun-wiki)（VMware の描画）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@What410802](https://github.com/What410802)、[@twinkle311](https://github.com/twinkle311)、[@ZhongLinFan](https://github.com/ZhongLinFan)、[@destineylu](https://github.com/destineylu)、[@lqy007700](https://github.com/lqy007700)、[@Peng-io](https://github.com/Peng-io)、[@3622754884](https://github.com/3622754884)、[@Lemon00](https://github.com/Lemon00)、[@Cathgao](https://github.com/Cathgao)、[@TinsFox](https://github.com/TinsFox)、[@thedavidweng](https://github.com/thedavidweng)、[@vi226035](https://github.com/vi226035)、[@zdev0x](https://github.com/zdev0x)、[@takeseem](https://github.com/takeseem)、[@4pure](https://github.com/4pure)、[@FishV6A](https://github.com/FishV6A)、[@XiaoQ-xwx](https://github.com/XiaoQ-xwx)、[@qixiaobo](https://github.com/qixiaobo)、[@Baker4real](https://github.com/Baker4real) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.48] - 2026-12-04

今回のリリースでは、19 番目のアプリとして Qoder CLI に対応しました。国際版と国内版は 1 つのアプリとして管理します。ウェルカムダイアログはガイドツアーに置き換わり、既存のユーザーも更新後に一度表示され、その後は「バージョン情報」から見直せます。Antigravity のアカウントはアプリ内でログインできるようになり、トレイにはすべてのアプリが表示され（共存型アプリはトレイからプロバイダーを追加できます）、Codex のセッションはアーカイブ状態で絞り込めるようになりました。Linux では WebView のアクセラレーションが既定で有効になり、ぼかしに対応した Wayland デスクトップではトレイパネルがすりガラスの背景になります。

このほか、システムプロキシのソフトを終了した後にローカルルーティングが 502 を返し続ける問題、OpenAI 形式のプロバイダー経由で Claude Code のセッションログの使用量が 0 になる問題、Codex で思考だけで返答のないターンが正常終了として扱われる問題、`temperature` / `top_p` を受け付けない Responses ゲートウェイでリクエストが失敗する問題、Codex の組み込み検索が Gemini の中継と集約モードでエラーになる問題、使えるログインがないときに Antigravity の残量を取得するとログインページが開く問題、Linux でトレイから復元するたびにウィンドウが大きくなる問題、Windows で Microsoft Store 版の Codex が見つからない問題、BOM 付きの DeepSeek Harness の設定を読み込めない問題を修正しました。

---

### 新機能

#### Qoder CLI

（[#8706](https://github.com/farion1231/cc-switch/pull/8706)）

Qoder CLI の国際版と国内版は同じ 1 つのアプリです。「アプリ」ページで版を選び（選んでいないときは表示言語に従います）、CC Switch は選んだ版の `~/.qoder` または `~/.qoder-cn` だけを読み書きします。

- **プロバイダー**：Kimi Code などの共存型アプリと同じく、カードの「追加」で Qoder の `settings.json` に書き込み、「削除」でファイルから取り除いてカードは残します。ファイルにすでにあるプロバイダーは、開いたときに自動でカードとして取り込まれます。2 つの版はカードを共有し、「追加済み」は現在の版のファイルから判定します。カードのメニューの「既定にする」で Qoder のデフォルトモデルを設定します。
- **公式アカウント**：「アカウント」に取り込んだ Qoder のアカウントごとに公式カードが 1 枚ずつあり、別のアカウントのカードを「追加」すると Qoder のログインが切り替わります。取り込みはユーザーが求めたときだけで、アカウントを削除しても Qoder からログアウトしません。
- MCP、Skills、`AGENTS.md` は選んだ版に同期され、両方の版のセッションと使用量を取り込みます。トレイからプロバイダーを追加できます。ローカルルーティングにはまだ対応していません。

#### ガイドツアー

（[#9236](https://github.com/farion1231/cc-switch/pull/9236)）

ウェルカムダイアログを、手順ごとにハイライトするガイドツアーに置き換えました。サイドバーのアプリ、プロバイダーカード、追加ボタン、接続モード、MCP / Skills / プラグイン / プロンプト / セッション、アプリページ、使用量、アカウント、設定を案内します。新規インストールでは初回起動時に開き、既存のユーザーもこのバージョンに更新した後に一度表示されます。スキップするか最後まで見ると自動では開かなくなり、「設定 → 情報 → チュートリアル」から見直せます。すでに 4.x を使っているユーザーには、ツアーの後に続けてこのバージョンの更新の概要が表示されます。

#### Antigravity のアカウントにアプリ内でログイン

（[#10103](https://github.com/farion1231/cc-switch/pull/10103)、[#10100](https://github.com/farion1231/cc-switch/issues/10100) を参照）

「アカウント」で Antigravity のアカウントを追加するとき、ターミナルを開く必要がなくなりました。ブラウザで Google のログインページが開くので、認可した後にページに表示されたコードかコールバック URL を CC Switch に貼り付けるだけです。「ログイン時にブラウザを自動で開く」をオフにしている場合は、ログインリンクをコピーするだけです。古い agy はこのログインに対応していないため、引き続きターミナルを開きます。

#### トレイにすべてのアプリを表示

（[#9061](https://github.com/farion1231/cc-switch/pull/9061)）

トレイに表示されるのは 6 つの切り替え式アプリだけではなくなり、表示するアプリとその順番は「アプリ」ページと同じになります。共存型アプリのサブメニューには「N 件追加済み」と表示され、まだ追加していないプロバイダーをクリックすると追加されます。削除は引き続きメイン画面で行います。Copilot CLI、WorkBuddy、CodeBuddy、Qoder CLI の公式ログインカードをクリックすると、そのアプリのページが開きます。

#### Codex のセッションをアーカイブ状態で絞り込み

（[#10190](https://github.com/farion1231/cc-switch/pull/10190)、[#9614](https://github.com/farion1231/cc-switch/issues/9614) をクローズ）

セッションページで Codex を選んでいるとき、「アーカイブ済み」または「未アーカイブ」のセッションだけを表示できます。すべて選択と一括削除はどちらも現在の絞り込みに従い、削除の確認ダイアログにはアーカイブ状態と検索語が表示されます。

#### Linux：WebView のアクセラレーションとトレイのすりガラス

（[#10298](https://github.com/farion1231/cc-switch/pull/10298)）

WebKitGTK 2.44 以降で GPU のレンダリングデバイスが使える場合、CC Switch は既定で WebView のアクセラレーションを有効にし、共有メモリで画面を転送します。古い WebKitGTK やレンダリングデバイスがない環境では、これまでどおりソフトウェアレンダリングです。画面が白くなる、描画がおかしい、ウィンドウのサイズ変更時にクラッシュするといった場合は、`CC_SWITCH_DISABLE_GPU=1` を付けて起動するとソフトウェアレンダリングに戻せます。ネイティブ Wayland セッションで、コンポジターがぼかしに対応し（最近の KDE Plasma など）、WebView のアクセラレーションが有効な場合は、トレイパネルがシステムのすりガラスの背景を使います。XWayland（AppImage の既定）、ソフトウェアレンダリング、その他のコンポジターでは単色のままです。

#### プリセットと料金

MiniMax 公式プリセットは、大きいモデルの枠を MiniMax-M4、小さいモデルの枠を MiniMax-M3.1-Flash に変更し（[#10285](https://github.com/farion1231/cc-switch/pull/10285)）、M4 と GLM-5.4 の料金を追加しました。GPT-5.6 Sol と Gemini 4 Argon / Carbon の期間限定割引は終了したため、通常料金に戻しました。

---

### 変更

#### 画面の文字が既定で選択できないように

（[#8761](https://github.com/farion1231/cc-switch/pull/8761)、[#8756](https://github.com/farion1231/cc-switch/issues/8756) をクローズ）

画面上の文字を不用意にドラッグして選択できなくなり、システムの右クリックメニュー（調べる、共有、サービスなど）も表示されなくなりました。入力欄、エディター、コードブロック、セッションのメッセージ、エラーの詳細、トーストメッセージは引き続き選択してコピーでき、文字を選択した状態での右クリックもこれまでどおり使えます。

#### 手動で残量を取得するときは DeepSeek と Kimi もネットワークに接続しない

（[#10022](https://github.com/farion1231/cc-switch/pull/10022)）

「アカウント」の「残量を自動で取得」をオフにすると、DeepSeek アカウントの残高も、ページを開いたときやウィンドウに戻ったときに自動で取得しなくなり、↻ か「すべて更新」をクリックしたときに 1 回だけ取得します。ログイン状態は引き続きローカルのファイルから更新されます。Kimi アカウントもニックネームをオンラインで取得しなくなりました（新しいアカウントでログインしたときを除く）。スイッチをオンに戻すとすぐに取得し直します。

#### 未ログインのとき Antigravity の残量取得でログインページが開かないように

（[#10232](https://github.com/farion1231/cc-switch/pull/10232)、[#10233](https://github.com/farion1231/cc-switch/pull/10233)、[#10248](https://github.com/farion1231/cc-switch/pull/10248)、[#10101](https://github.com/farion1231/cc-switch/pull/10101)、[#10259](https://github.com/farion1231/cc-switch/pull/10259)、[#10066](https://github.com/farion1231/cc-switch/issues/10066) を参照）

残量を取得する前に、このコンピューターに使えるログインがあるかを確認し、なければ agy にブラウザを開かせず、アプリ内でログインを促します。SSH セッションや、認証情報をファイルに保存するよう強制している場合はこの確認を省き、agy 自身が読み取ります。取得がタイムアウトした後の 20 秒間は agy を再び起動しません。手動で ↻ や「すべて更新」をクリックした場合はこの制限を受けません。バックグラウンドで動く agy がついでに自動更新することはなくなり、プロバイダーの切り替えも残量の取得が終わるのを待たなくなりました。保存済みのログインの更新に失敗した場合は、agy がブラウザを 1 回開くことがあります。

#### Antigravity カードの残量列

（[#10169](https://github.com/farion1231/cc-switch/pull/10169)）

カードの残量の概要は常に各グループの 5 時間の残量を表示し、表示密度が「標準」のときも途切れなくなりました。更新ボタンと展開の矢印の位置がそろい、「Claude/GPT」は「Claude」になりました。

#### その他

- Claude Code プロバイダーの Tool Search のスイッチを「Tool Search を明示的に有効化」に改名し、チェックを外すと Claude Code の既定の動作に戻ること、明示的に無効にするには JSON の `env` で `ENABLE_TOOL_SEARCH` を `"false"` に設定することを説明に明記しました（[#10225](https://github.com/farion1231/cc-switch/pull/10225)）。
- スクロールバーがマウスを重ねたときとドラッグ中に太くなり、つかみやすくなりました（[#10292](https://github.com/farion1231/cc-switch/issues/10292) を参照）。

---

### 修正

- **システムプロキシのソフトを終了した後、ローカルルーティングが 502 を返し続ける**（[#10229](https://github.com/farion1231/cc-switch/pull/10229)）：Clash や Shadowrocket などを終了したりポートを変えたりした後もリクエストが古いポートに送られ、CC Switch を再起動するまで直りませんでした。現在は接続が拒否されたときに新しく作った接続で 1 回だけ再試行し、成功した場合にだけ元の接続と置き換えます。
- **OpenAI 形式のプロバイダー経由で、Claude Code のセッションログの使用量が 0 になる**（[#10284](https://github.com/farion1231/cc-switch/pull/10284)、[#10283](https://github.com/farion1231/cc-switch/issues/10283) をクローズ）：リクエストログの使用量は正しいのに、Claude Code 自身が記録した値は 0 でした。
- **Codex で思考だけで返答のないターンが正常終了として扱われる**（[#8528](https://github.com/farion1231/cc-switch/pull/8528)）：形式を変換しているとき、上流が思考だけを返して途中で切れたり終わったりすると、これまで Codex には空の返答が届いていました。現在は未完了または失敗として終了し、使用量も記録します。
- **`temperature` / `top_p` を受け付けない Responses ゲートウェイでリクエストが失敗する**（[#10171](https://github.com/farion1231/cc-switch/pull/10171)、[#6394](https://github.com/farion1231/cc-switch/issues/6394) をクローズ）：Claude Code が OpenAI Responses 形式のプロバイダーを経由するとき、ゲートウェイがこの 2 つのパラメーターを非対応と返した場合は、そのパラメーターを外して 1 回だけ再試行します。
- **Codex の組み込み検索が Gemini の中継と集約モードでエラーになる**（[#10175](https://github.com/farion1231/cc-switch/pull/10175)、[#10173](https://github.com/farion1231/cc-switch/issues/10173) をクローズ、[#10230](https://github.com/farion1231/cc-switch/issues/10230) を参照）：集約モードでは、メンバーのプロバイダーでオフにしたウェブ検索に従うようになりました。Responses 形式の Gemini モデルは、MiMo、MiniMax、GLM と同じく組み込み検索を常にオフにします。
- **Codex で GitHub Copilot のモデルの思考が表示されない**（[#10242](https://github.com/farion1231/cc-switch/issues/10242) を参照）：gemini-4-neon などのモデルの思考内容が表示されるようになり、思考だけのターンも空の返答ではなくなりました。
- **Codex をルーティングで Chat 形式に変換すると、モデルの基本指示（`baseInstructions`）が効かない**（[#10166](https://github.com/farion1231/cc-switch/pull/10166)、[#5969](https://github.com/farion1231/cc-switch/issues/5969) をクローズ）：基本指示を設定したモデルが GPT-5 ベースだと名乗らなくなりました。
- **SSE のレスポンスヘッダーが付いた JSON の返答を解析できない**（[#10286](https://github.com/farion1231/cc-switch/pull/10286)）
- **別のプログラムがデータベースを変更した後も、フェイルオーバーが古いプロバイダーのキューを使い続ける**（[#10185](https://github.com/farion1231/cc-switch/pull/10185)、[#10184](https://github.com/farion1231/cc-switch/issues/10184) をクローズ）
- **Antigravity の一部のリクエストの使用量が集計されない**（[#10144](https://github.com/farion1231/cc-switch/pull/10144)、[#10143](https://github.com/farion1231/cc-switch/issues/10143) をクローズ）：セッションログにないステップは、Antigravity の会話データベースから使用量を補います。
- **「アカウント」で Antigravity のアカウントを切り替えた後も、カードが元のアカウントのままになる**（[#10312](https://github.com/farion1231/cc-switch/pull/10312)）：使用中のカードが別のアカウントに紐付いた公式カードの場合、切り替え先のアカウントの公式カードにも一緒に切り替わり、プロバイダーの一覧とトレイもそれに合わせて更新されます。
- **Antigravity のアカウントに古いアバターが表示される**（[#9984](https://github.com/farion1231/cc-switch/pull/9984)、[#9983](https://github.com/farion1231/cc-switch/issues/9983) をクローズ）：イニシャルを表示するようにしました。ほかのアカウントのアバターは、読み込みに失敗した後に再試行します。
- **agy をインストールしていない、または PATH をシェルの設定でだけ設定している場合、残量を取得するたびに対話型シェルが起動する**（[#10138](https://github.com/farion1231/cc-switch/pull/10138)）
- **アプリを切り替えた後、プロバイダーのダイアログと残量表示に前のアプリやアカウントの状態が残る**（[#9997](https://github.com/farion1231/cc-switch/pull/9997)）
- **Linux でトレイから復元するたびにウィンドウが大きくなる**（[#10241](https://github.com/farion1231/cc-switch/pull/10241)、[#7480](https://github.com/farion1231/cc-switch/issues/7480) をクローズ）
- **Windows で Microsoft Store 版の Codex と PATH 上の `codex.cmd` が見つからない**（[#10234](https://github.com/farion1231/cc-switch/pull/10234)、[#9890](https://github.com/farion1231/cc-switch/issues/9890) をクローズ）：複数のバージョンがインストールされている場合は、最新のものでモデル一覧を読み取ります。
- **WSL の Tilix ターミナルで CLI を終了した後に「no job control in background」と表示される**（[#10145](https://github.com/farion1231/cc-switch/pull/10145)）
- **Windows と Linux で、セッションの詳細やバックアップの場所からディレクトリを開くと 1 つ上のフォルダーが開く**（[#10290](https://github.com/farion1231/cc-switch/issues/10290) を参照）
- **UTF-8 BOM 付きの DeepSeek Harness の設定を読み込めない**（[#10295](https://github.com/farion1231/cc-switch/pull/10295)）：PowerShell 5.1 や古いメモ帳で保存したファイルには BOM が付き、これまではプロバイダーの一覧が空になり、書き込みもすべてエラーになっていました。
- **MCP の一括インポートが一部失敗した後に再試行すると、成功した項目の Pi の設定がオフになる**（[#10201](https://github.com/farion1231/cc-switch/pull/10201)、[#10198](https://github.com/farion1231/cc-switch/issues/10198) をクローズ）
- **セッションをコピー・エクスポートすると、最終返答の画像ラベルが失われる**（[#10203](https://github.com/farion1231/cc-switch/pull/10203)、[#10202](https://github.com/farion1231/cc-switch/issues/10202) をクローズ）
- **既定で OpenSSL 4 を使う Linux ディストリビューションで、RPM / DEB をインストールすると起動できない**（[#10301](https://github.com/farion1231/cc-switch/pull/10301)、[#9741](https://github.com/farion1231/cc-switch/issues/9741) を参照）：インストールパッケージが OpenSSL 3 への依存を宣言するようになりました。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（Qoder CLI、ガイドツアー、トレイのすべてのアプリ、アプリ間の状態の分離）、[@jimpablo](https://github.com/jimpablo)（Antigravity のアプリ内ログイン、残量の取得、アバター、agy の検索キャッシュ）、[@ruixiazS2023](https://github.com/ruixiazS2023)（Antigravity の残量取得でログインページを開かない）、[@allenxu09](https://github.com/allenxu09)（Antigravity の残量列、アカウント切り替え時のカードの同期）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Linux の WebView アクセラレーションとトレイのすりガラス、ウィンドウサイズ、OpenSSL 3 への依存）、[@zhiwuyazhe-fjr](https://github.com/zhiwuyazhe-fjr)（Codex のアーカイブ絞り込み、Tool Search の説明、MCP の一括インポート、セッションのエクスポートの画像）、[@Lingbou](https://github.com/Lingbou)（ProxyChat の基本指示、Responses の任意パラメーターの再試行）、[@SaladDay](https://github.com/SaladDay)（MiniMax-M4 プリセット、手動の残量取得モード）、[@genffy](https://github.com/genffy)（システムプロキシ終了後の 502）、[@yunboer](https://github.com/yunboer)（Claude Code の使用量が 0）、[@A0150315](https://github.com/A0150315)（Codex の思考だけのターン）、[@NostalgiaJohn](https://github.com/NostalgiaJohn)（集約モードのウェブ検索）、[@ZeeyeC](https://github.com/ZeeyeC)（Antigravity の使用量の補完）、[@UncleLiu-0306](https://github.com/UncleLiu-0306)（フェイルオーバーキューの更新）、[@zydo](https://github.com/zydo)（画面の文字の選択と右クリックメニュー）、[@LeeAstra](https://github.com/LeeAstra)（Microsoft Store 版の Codex）、[@odison](https://github.com/odison)（SSE ヘッダー付きの JSON の返答）、[@thisTom](https://github.com/thisTom)（DeepSeek Harness の BOM）、[@ramonmi](https://github.com/ramonmi)（WSL ターミナルのジョブ制御）、[@minc-nice-100](https://github.com/minc-nice-100)（rustls のセキュリティ更新）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@hacknexus](https://github.com/hacknexus)、[@lilongsky](https://github.com/lilongsky)、[@a65566230](https://github.com/a65566230)、[@zhuzhumiemie-cell](https://github.com/zhuzhumiemie-cell)、[@sevenstars77](https://github.com/sevenstars77)、[@nil-pointer-panic](https://github.com/nil-pointer-panic)、[@guide520](https://github.com/guide520)、[@cz0707](https://github.com/cz0707)、[@youyangkeji](https://github.com/youyangkeji)、[@hoyogang](https://github.com/hoyogang)、[@XuJinNet](https://github.com/XuJinNet) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.47] - 2026-12-01

今回のリリースでは、クラウド同期に暗号化を追加しました。暗号化キーを入力すると、WebDAV と S3 の同期データはこのコンピューターで暗号化してからアップロードされるため、ストレージ事業者は中の API Key を見られず、キーが一致しないデバイスがクラウドのデータを誤って上書きすることもありません。「使用量」のヒートマップでは、ある日をクリックするとその場でその日の合計と時間別の推移を確認でき、Shift を押しながらクリックすると連続した期間を選べます。「アカウント」は、自分で追加していないログインを自動で取り込まなくなりました。Antigravity のサードパーティモデルは Gemini ネイティブプロトコルで画像を読めるようになり、CodeBuddy IDE プラグインの使用量も取り込めるようになりました。

このほか、Windows で Antigravity のアカウントを追加するときにターミナルを閉じてもタイムアウトまで待たされる問題、Antigravity デスクトップ版だけをインストールしていると残量が表示されない問題、Codex CLI 0.172 がログインを更新した後に管理対象の公式アカウントのリクエストが失敗する問題、`codex login --with-api-key` のログインが初めてサードパーティに切り替えたときに削除される問題、集約モードで Codex のセッションリクエストヘッダーが失われる問題、Windows でプロバイダー ID に中国語が含まれると Claude Code のターミナルを開けない問題、Claude Code が stable チャネルのときに更新ありと表示され続ける問題、OpenClaw の編集中に追加したモデルを選べない問題、OpenCode の OMO の書き込みに失敗した後に状態が食い違う問題、macOS の右クリックメニューが常に英語になる問題を修正しました。

---

### 新機能

#### クラウド同期の暗号化

（[#10152](https://github.com/farion1231/cc-switch/pull/10152)）

設定の WebDAV と S3 の同期に「クラウドデータ暗号化キー」が加わりました。入力すると、アップロードするデータベースと Skills の圧縮ファイルはまずこのコンピューターで AES-256-GCM により暗号化され、クラウドには暗号文だけが保存されます。ダウンロード時は同じキーで復号します。

- **すべてのデバイスに同じキーを入力**：キーはこのコンピューターにだけ保存され、クラウド同期されません。キーを忘れるとクラウドのデータを復号できず、CC Switch でも復元できません。
- **誤って上書きしない**：クラウドのデータが暗号化されている場合、キーが一致しないデバイスはアップロードできません。キーを入力していないデバイスでダウンロードすると、先にキーを入力するよう案内されます。クラウドの暗号化データを平文で上書きする操作は、自動同期では一切行わず、手動アップロードでは確認のチェックが必要です。
- 空欄の場合はこれまでどおり平文でアップロードし、旧バージョンのデバイスも引き続き読み込めます。

#### 使用量ヒートマップでその場で詳細を表示

（[#9994](https://github.com/farion1231/cc-switch/pull/9994)）

「使用量」のヒートマップである日をクリックすると、その下にその日のトークン、リクエスト数、コスト、キャッシュヒット率と時間別の推移グラフが展開され、日付のフィルターを変える必要はありません。Shift を押しながら別の日をクリックすると、その間の連続した日付を選び、期間の合計と日別の推移を確認できます。「フィルターに適用」でその期間をページ上部のフィルターに反映すると、下のリクエストログと明細表も連動して変わります。

#### Antigravity のサードパーティモデルで画像を読む

（[#10219](https://github.com/farion1231/cc-switch/issues/10219) を参照）

agy はモデル ID に gemini、claude、gpt を含むゲートウェイのモデルにしか画像を読ませず、それ以外のモデル（DeepSeek、Kimi など）で画像を読もうとすると「not supported by the current model」というエラーになります。Antigravity のフォームのモデルの「その他のオプション」に「画像入力に対応」を追加しました。上流のモデルが画像を扱えるならオンにしてください。一覧からモデルを選ぶと models.dev に従って自動でオンになります。

- Gemini ネイティブプロトコルでのみ有効です。OpenAI 互換プロトコルでは agy が画像を上流に送らないため、スイッチはグレーアウトされます。
- ルーティングと集約モードでは Gemini ネイティブプロトコルでモデル一覧を書き込まないため、このスイッチは今のところ反映されません。

#### CodeBuddy IDE プラグインの使用量

（[#10011](https://github.com/farion1231/cc-switch/issues/10011) を参照）

JetBrains と VS Code の CodeBuddy プラグイン、および CodeBuddy IDE の使用量を「使用量」に取り込みます。完了したリクエストごとに 1 回記録し、キャッシュの読み取りと書き込みは分けて記録します。CodeBuddy の credit は米ドルではなくポイントなので、費用としては扱いません。

#### プリセット

Codex に Gemini（Google 公式の OpenAI 互換エンドポイント、[#9822](https://github.com/farion1231/cc-switch/pull/9822)）を追加しました。TeleAI は XingChenAGI に名称を変更しました。

---

### 変更

#### 「アカウント」でログインを自動で取り込まないように

（[#10140](https://github.com/farion1231/cc-switch/pull/10140)、[#10153](https://github.com/farion1231/cc-switch/pull/10153)）

「アカウント」には、自分で追加したアカウントだけが取り込まれます。これまでは「アカウント」を開くと、Antigravity や WorkBuddy でログイン中のアカウントが自動で一覧に追加されていました。現在は案内に名前を表示するだけで、「現在のアカウントを取り込む」（WorkBuddy は「取り込む」）をクリックしたときだけ追加されます。公式カードのフォームにも同じ案内があります。

アカウントの切り替えや追加で外れた、まだ取り込んでいないログインは、CC Switch がこのコンピューターに別途保存するため失われず、一覧に自動で追加されることもありません。後でそのアカウントを取り込むと、別途保存した分は削除されます。Claude Code で別のアカウントを紐付けた公式カードに切り替えたときも同様です。WorkBuddy の「別のアカウントでログイン」は、ログインが終わるのを待って新しいアカウントを自動で取り込むようになりました。

#### Skills ページを 3 つのタブに

（[#10050](https://github.com/farion1231/cc-switch/pull/10050)）

Skills ページはプラグインページと同じく、上部に「インストール済み」「リポジトリ」「skills.sh」の 3 つのタブを置きました。3 つのタブのツールバーは同じ並びで、左に検索ボックス、右に現在のタブの操作があります。「インストール済み」「リポジトリ」の状態、ソース、「見つける」で使うリポジトリは 1 つの「フィルター」にまとめました。「更新を確認」「リポジトリを更新」はヘッダーに移しました。

#### トレイの残量表示をコンパクトに

（[#10036](https://github.com/farion1231/cc-switch/pull/10036)）

トレイのクイックパネルの残量行は短いラベル（5h、7d など）を使い、進捗バーを縦にそろえ、リセットまでのカウントダウンを短くしました。残高が 1 行だけのときはタイトルの横に表示します。Antigravity の 5 時間と週間の残量はそれぞれ 1 行に分けました（Gemini 5h / 7d、Claude 5h / 7d、Pro アカウントはさらに Argon 7d）。これまでは 1 行にまとめて使用率の高いほうだけを表示していたため、週間の上限が見えないことがよくありました。残量ブロックは 3 行で切り詰めなくなりました。「使用済み」モードでは、進捗バーが使用済みの部分を表示します。

#### 不要なバックグラウンド呼び出しを削減

（[#10163](https://github.com/farion1231/cc-switch/pull/10163)）

ページの切り替え、プラグインページや「アカウント」を開くときに送っていた大量の重複したバックグラウンドリクエストを減らしました。ある CLI がインストールされていないことでプラグインページがエラーになることもなくなりました。Windows の起動時にトレイのツールチップを余計に 1 回更新しなくなりました。

---

### 修正

- **Windows で Antigravity のアカウントを追加するとき、ターミナルを閉じてもタイムアウトまで待たされる**（[#10167](https://github.com/farion1231/cc-switch/pull/10167)、[#10105](https://github.com/farion1231/cc-switch/issues/10105) をクローズ）：現在は agy が終了するかターミナルウィンドウが閉じられるとすぐに待機を終え、元のログインを書き戻します。macOS や Linux と同じ動作です。cmd、PowerShell、Windows Terminal のいずれにも対応します。
- **Antigravity デスクトップ版だけをインストールしていると、トレイとカードに残量が表示されない**（[#10162](https://github.com/farion1231/cc-switch/issues/10162) を参照）：デスクトップ版は agy を `~/.gemini/bin` に置き、PATH に追加しないため、macOS と Linux ではこれまで見つけられませんでした。公式 CLI が `~/.local/bin` にインストールされている場合は、引き続きそちらを優先します。
- **Antigravity デスクトップ版をインストールしていないのに「インストール済み」に表示される**（[#10189](https://github.com/farion1231/cc-switch/pull/10189)、[#10177](https://github.com/farion1231/cc-switch/issues/10177) をクローズ）
- **Codex CLI 0.172 がログインを更新した後、管理対象の公式アカウントのリクエストが失敗する**（[#10157](https://github.com/farion1231/cc-switch/issues/10157) を参照）：新しい Codex は `auth.json` にいくつかのフィールドを追加で書き込むため、CC Switch は自分が管理するログインだと認識できず、ルーティング経由のリクエストは「現在の Codex セッションに選択した ChatGPT アカウントが読み込まれていない」という意味のエラーになり続け、Codex を再起動しても直りませんでした。
- **`codex login --with-api-key` のログインが、初めてサードパーティに切り替えたときに削除される**（[#10195](https://github.com/farion1231/cc-switch/issues/10195) を参照）：このログインが旧バージョンの残したサードパーティの Key と誤認され、「直接切替時に公式ログインを保持」をオンにしていても削除されていたため、公式カードに戻すと Codex がログアウトした状態になっていました。
- **集約モードで Codex のセッションリクエストヘッダーが失われる**（[#10155](https://github.com/farion1231/cc-switch/pull/10155)、[#10147](https://github.com/farion1231/cc-switch/issues/10147) をクローズ）：集約モードでもルーティングモードと同じく、Codex のセッションリクエストヘッダーとプロンプトキャッシュキーを保持するようになりました。
- **Windows でプロバイダー ID に中国語が含まれると、Claude Code のターミナルを開けない**（[#10156](https://github.com/farion1231/cc-switch/issues/10156) を参照）：一時設定ファイル名の中国語が cmd で文字化けし、「Settings file not found」と表示されていました。現在はファイル名に英字や数字などの文字だけを使います。
- **Claude Code が stable 更新チャネルのとき、更新ありと表示され続ける**（[#7102](https://github.com/farion1231/cc-switch/issues/7102) をクローズ、[#10168](https://github.com/farion1231/cc-switch/pull/10168) を参照）：`~/.claude/settings.json` で `autoUpdatesChannel: "stable"` を設定していると、`claude update` は stable 版しかインストールしないのに、「アプリ」ページは最新版と比較していたため、更新を押しても何も変わりませんでした。現在は stable 版と比較します。Homebrew でインストールしたものは引き続き最新版と比較します。
- **OpenClaw でプロバイダーの編集中に追加したモデルを `/model` で選べない**（[#10191](https://github.com/farion1231/cc-switch/pull/10191)、[#6729](https://github.com/farion1231/cc-switch/issues/6729) をクローズ）
- **OpenCode の OMO 設定の書き込みに失敗した後、カードと実際に有効な設定が食い違う**（[#10209](https://github.com/farion1231/cc-switch/issues/10209)、[#10210](https://github.com/farion1231/cc-switch/issues/10210)、[#10211](https://github.com/farion1231/cc-switch/issues/10211) を参照）：OMO / OMO Slim の削除、無効化、切り替えでファイルの書き込みに失敗したとき、これまではレコードや現在のポインターが変わってしまっていましたが、現在は元の状態を保つか元に戻します。
- **2 つの Skill を同時にオン・オフしたとき、一方が失敗するともう一方も元に戻される**（[#10216](https://github.com/farion1231/cc-switch/issues/10216) を参照）
- **時間別の使用量推移で最後の 1 時間のリクエストの一部が欠ける**（[#10200](https://github.com/farion1231/cc-switch/pull/10200)、[#10196](https://github.com/farion1231/cc-switch/issues/10196) をクローズ）
- **macOS で右クリックメニューが常に英語になる**（[#4557](https://github.com/farion1231/cc-switch/pull/4557)）：コピーや貼り付けなどのネイティブメニューがシステムの言語に従うようになりました。
- **Linux で VS Code に同梱された copilot のプレースホルダープログラムを、インストール済みの Copilot CLI とみなしてしまう**（[#10228](https://github.com/farion1231/cc-switch/issues/10228) を参照）：「アプリ」ページで正しく未インストールと表示されるようになりました。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（「アカウント」で自動で取り込まない、バックグラウンド呼び出しの削減、Windows の agy ログイン用ターミナル）、[@allenxu09](https://github.com/allenxu09)（Skills ページ、トレイの残量レイアウト）、[@fodangithub](https://github.com/fodangithub)（クラウド同期の暗号化）、[@RLlufee](https://github.com/RLlufee)（ヒートマップの詳細）、[@NostalgiaJohn](https://github.com/NostalgiaJohn)（集約モードのセッションリクエストヘッダー）、[@SaladDay](https://github.com/SaladDay)（OpenClaw のモデル）、[@zhiwuyazhe-fjr](https://github.com/zhiwuyazhe-fjr)（Antigravity デスクトップ版の検出、時間別の推移）、[@chengww5217](https://github.com/chengww5217)（macOS の右クリックメニュー）、[@HadesScience](https://github.com/HadesScience)（Codex の Gemini プリセット）の貢献に感謝します。

[@Lingbou](https://github.com/Lingbou) に特に感謝します：[#10168](https://github.com/farion1231/cc-switch/pull/10168) で Claude Code の stable チャネルの更新が成功したように見えて実際には変わらない問題を見つけてくださり、今回のチャネルに応じてバージョンを比較する修正はこの発見をもとにしています。

問題の報告と再現情報の提供に協力してくださった [@eugenewang5425](https://github.com/eugenewang5425)、[@PHOENIX-collab-bot](https://github.com/PHOENIX-collab-bot)、[@qing-ke](https://github.com/qing-ke)、[@feiyun260](https://github.com/feiyun260)、[@sunshine-demo](https://github.com/sunshine-demo)、[@shuhuNB515](https://github.com/shuhuNB515)、[@Zeng-BY](https://github.com/Zeng-BY)、[@yhsder](https://github.com/yhsder)、[@xingjunfeng](https://github.com/xingjunfeng)、[@mangohl](https://github.com/mangohl)、[@clearoce](https://github.com/clearoce) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.46] - 2026-11-30

今回のリリースでは、Antigravity にルーティング、フェイルオーバー、集約モードを追加しました。Claude Code や Codex と同じく、ローカルルーティング経由で転送して使用量を記録し、1 つのプロバイダーでエラーが起きると自動で次のプロバイダーに切り替えられます。複数のプロバイダーのモデルを agy の 1 つのモデル一覧にまとめることもできます。Antigravity のルーティングと集約モードは、OpenAI Responses や Anthropic Messages 形式との変換にはまだ対応しておらず、今後対応する予定です。Antigravity のモデルには表示名、コンテキストウィンドウ、最大出力、思考レベルを設定でき、ルーティング中は agy のモデルメニューで思考の強さを直接切り替えられます。設定のグローバルプロキシは、CC Switch が起動するすべてのプログラムに適用されるようになりました。ターミナルを開く操作、ツールのインストールとアップグレード、MCP の接続チェック、ログイン用ターミナルのいずれもこのプロキシを使います。

このほか、Claude Code で OpenAI 互換の中継経由で Gemini モデルを使うとキャッシュヒット率がゼロになる問題、モデルマッピング後に Claude Code が思考ブロックを失う問題、Codex の明示的なモデル一覧でコンテキストが早めに圧縮される問題、Windows でバックグラウンドで Antigravity の残量を照会するとターミナルが開く問題、Antigravity の公式カードにデフォルトで残量が表示されない問題、Claude Code で長い添付ファイルを含むリクエストの所要時間と最初のトークンまでの時間が失われる問題、WorkBuddy の「モデル一覧を取得」で画像モデルが除外される問題、Antigravity でアカウントを追加するときの複数の問題を修正しました。

> ⚠️ Antigravity の直接接続モードは、サードパーティモデルの思考レベルにまだ対応していません。直接接続では agy がゲートウェイのモデルに思考の強さを送らないため、選んだ段階は反映されません。サードパーティのプラットフォームが提供するモデル（中継の Gemini モデルなど）で思考レベルを調整するには、ルーティングまたは集約モードをオンにしてください。

---

### 新機能

#### Antigravity のルーティングモード

アプリのページ上部の「ルーティング」タブが Antigravity にも対応しました。ルーティングに入ると、CC Switch は `~/.gemini/config/config.json` のゲートウェイをローカルルーティングに向け、agy のリクエストは CC Switch 経由でルーティング先のプロバイダーに転送されます。

- **プロバイダーを替えてもファイルは変わらない**：Gemini ネイティブ（genai）プロトコルでは、モデル一覧にはルーティングが代わりに応答するため、同じプロトコルのプロバイダー間で切り替えてもルーティング先が変わるだけで `config.json` には触れず、次のリクエストから新しいプロバイダーに送られます。OpenAI 互換プロトコルでは、これまでどおりモデル一覧を書き込みます。
- **ルーティング先にできるカード**：公式カードはルーティング先にできません（利用規約に従うため）。API Key を入力していないカードと、CA 証明書を設定したカードも直接接続のみです。
- **使用量**：Gemini ネイティブプロトコルのリクエストはルーティングが使用量を記録します。セッションログから取り込むものと同じ 1 件として扱うため、二重に計上されません。OpenAI 互換プロトコルのリクエストは、これまでどおりセッションログから取り込みます。
- Antigravity デスクトップ版は起動時にしかモデル一覧を読まないため、ルーティングに入ったり出たり、モデルを変えたりした後は、デスクトップ版を再起動すると反映されます。

#### Antigravity のフェイルオーバー

ルーティングモードではフェイルオーバーをオンにでき、Claude Code や Codex と同じくキューを組めます。ルーティング先のプロバイダーでエラーが起きると、リクエストは自動でキューの次のプロバイダーに送られます。1 つのゲートウェイは 1 つのプロトコルしか使えないため、キューに追加できるのは、ルーティング先と同じプロトコルで、ルーティング先にできるカードだけです。その後ルーティング先を別のプロトコルに替えると、プロトコルの異なるメンバーには「プロトコルが異なる」と表示され、フェイルオーバーでは飛ばされます。

#### Antigravity の集約モード

アプリのページ上部の「集約」タブも Antigravity に対応しました。ほかのプロバイダーのモデルが `ccs-` プレフィックス付きで agy のモデル選択に表示され、選んだモデルのプロバイダーにリクエストが送られるため、CC Switch に戻って切り替える必要はありません。追加できるのは、デフォルトのプロバイダーと同じプロトコルで、ルーティング先にできるカードだけです。デフォルトのプロバイダーを別のプロトコルに替えると、古いプロトコルのメンバーはリストに残りますが、そのモデルは公開されません。

#### Antigravity のモデルオプション

Antigravity のフォームでは、モデルごとに「その他のオプション」を展開して、表示名、コンテキストウィンドウ、最大出力、思考レベルを設定できます。一覧からモデルを選んだときやモデル ID を手入力したときは、models.dev をもとにコンテキスト、最大出力、思考レベルを自動入力します。

- **コンテキストを設定する理由**：agy がコンテキストウィンドウを把握しているのは Gemini、GPT、Claude 系のモデルだけで、それ以外のモデル（DeepSeek、Kimi、Qwen など）は設定しないと会話を始めた途端にエラーになります。コンテキストだけを設定した場合、出力上限は 4096 トークンになります。保存前に、agy が拒否するケース（agy が認識しないモデルでコンテキストを設定していない、最大出力を設定してコンテキストを設定していない、コンテキストが最大出力の 2 倍未満）をチェックします。
- **思考レベル**：agy は実行中にゲートウェイのモデルの思考の強さを変えられないため、ルーティングと集約モードでは、選んだ段階の数だけこのモデルをバリアントとして公開します。たとえば `deepseek-flash@max` は「DeepSeek Flash (Max)」と表示されます。ルーティングはリクエストを受け取ると `@max` を取り除き、対応する思考の強さに書き換えて転送します。Antigravity デスクトップ版は同じモデルの複数の段階を 1 行にまとめ、「Thinking effort」サブメニューで切り替えます。段階を選んだモデルはバリアントだけを公開し、デフォルトモデルは先頭の行で選んだデフォルトの段階を指します。
- フォームでゲートウェイのカスタムリクエストヘッダーも編集できます。

#### トレイを「アプリ」ページの順に表示

「アプリ」ページでアプリの順序を変えると、トレイのメニューとパネルも同じ順序で表示されます。

#### 使用量統計でタイバーツに対応

（[#9966](https://github.com/farion1231/cc-switch/pull/9966)、[#9958](https://github.com/farion1231/cc-switch/issues/9958) をクローズ）

表示通貨にタイバーツ（THB）を選べるようになりました。

---

### 変更

#### グローバルプロキシをすべての子プロセスに適用

（[#10119](https://github.com/farion1231/cc-switch/issues/10119) を参照）

これまで設定のグローバルプロキシは、CC Switch 自身が送るリクエストにしか使われていませんでした。ターミナルのコマンドラインツールは `HTTPS_PROXY` のような環境変数しか見ずシステムプロキシを読まないため、ユーザーのシェルで設定していなければ直接接続になり、TUN モードを使っていない agy は Google に接続できませんでした。現在はグローバルプロキシを CC Switch が起動するすべてのプログラムに渡します。

- **ターミナルを開く**：カードからターミナルを開くとき、ターミナルでセッションを再開するとき、クライアントにグローバルプロキシを渡します。agy には SOCKS5 プロキシも渡します。その他のクライアントには HTTP(S) プロキシだけを渡し、ローカルアドレスは除外するため、ローカルルーティングは引き続き直接接続されます。カード自体にプロキシが設定されている場合はカードの設定が優先され、シェルの設定ファイルで自分で設定したプロキシも優先されます。プロキシのアドレスにユーザー名とパスワードが含まれる場合、コマンドがターミナルに表示されるため、セッションの再開ではプロキシを渡しません。
- **ツールのインストールとアップグレード**：「アプリ」ページのインストールとアップグレードのスクリプトにプロキシを渡し、npm と公式インストールスクリプトのどちらもこれを使います。
- **MCP の接続チェック**：ローカルで起動する MCP には、自身の環境変数で設定されていない限りプロキシを渡します（初回実行時に npx や uvx がダウンロードするため）。HTTP / SSE のチェックはグローバルプロキシを使うようになり、ローカルアドレスは引き続き直接接続します。
- **ログイン用ターミナル**：CodeBuddy のログインと Hermes ダッシュボードのターミナルにもプロキシを渡します。

#### Codex でモデルごとに Fast と Lite を設定

（[#10039](https://github.com/farion1231/cc-switch/pull/10039)、[#9695](https://github.com/farion1231/cc-switch/issues/9695) を参照）

Codex のモデル一覧で、モデルごとに Fast と Lite を設定できるようになりました。どちらもデフォルトはオフです。

- **Fast**：オンにすると、Codex でこのモデルに Fast 速度ティアを選べるようになり、集約モードでも有効です。カードにあった「公式の Fast ティアを残す」スイッチは削除しました。このスイッチをオンにしていたカードは、次にフォームを開いたときに GPT モデルの Fast が自動でオンになります。
- **Lite**：オンにすると、Codex はこのモデルに Responses Lite 形式でリクエストし、使用量は過去の推論を含むものとして計算されるため、過去の推論を二重に見積もってコンテキストを使い切る前に圧縮することはありません。この形式を受け付けるのは、公式 ChatGPT アカウントへ転送する中継だけです。

モデルカタログを再生成しても設定は保持されます。

#### Antigravity のカードに API アドレスを表示

Antigravity の Key カードは、サブタイトルにゲートウェイのデフォルトモデルを表示しなくなり、Claude Code や Codex と同じくメモ、Web サイト、または API アドレスを表示します。アカウントを紐付けた公式カードはアカウントだけを表示します。

#### CLI がなければ Antigravity デスクトップ版でログイン

（[#10122](https://github.com/farion1231/cc-switch/pull/10122)、[#10127](https://github.com/farion1231/cc-switch/pull/10127)）

「アカウント」ページで「アカウントを追加」するとき、agy がインストールされておらず Antigravity デスクトップ版がある場合は、デスクトップ版を開いてそこでログインしてもらいます。CC Switch は現在のログインを消去したり変更したりしません。キーチェーンにすでにあり、まだ取り込まれていないログインはそのまま取り込みます。Windows では `agy.exe` だけを認識し、優先ターミナルで直接起動するため、一時的な .bat を書き出さなくなりました。ユーザーフォルダーに `&`、`(`、`)` のような文字が含まれていても起動できます。

---

### 修正

- **Claude Code で OpenAI 互換の中継経由で Gemini モデルを使うと、キャッシュヒット率がゼロになる**（[#10125](https://github.com/farion1231/cc-switch/pull/10125)、[#10090](https://github.com/farion1231/cc-switch/issues/10090) を参照）：Claude Code は会話の途中にシステムメッセージを挿入しますが、中継がそれらをすべて Gemini のシステム指示に移すため、毎ターンプロンプトの先頭が書き換わっていました。現在は Gemini モデルに送るとき、会話途中のシステムメッセージをユーザーメッセージに変換します。OpenAI Chat と Responses の両方の形式に対応します。
- **モデルマッピング後に Claude Code が思考ブロックを失う**（[#10108](https://github.com/farion1231/cc-switch/pull/10108)、[#5578](https://github.com/farion1231/cc-switch/issues/5578) を参照）：上流がマッピング後のモデル名を返すと、Claude Code はそれまでの署名付き思考ブロックを捨てていました。現在はレスポンスのモデル名をクライアントがリクエストしたものに戻します。上流に送るリクエストは変わらず、使用量は引き続き上流の実際のモデルで記録します。
- **Windows でバックグラウンドで Antigravity の残量を照会するとターミナルが開く**（[#10124](https://github.com/farion1231/cc-switch/pull/10124)、[#10123](https://github.com/farion1231/cc-switch/issues/10123) をクローズ）
- **Antigravity の公式カードにデフォルトで残量が表示されない**：4.0.45 でトレイがプロバイダーカードを並べるようになってから、使用量の設定を保存したことのない公式カード（初回起動時に取り込んだカードを含む）は、トレイとカードのどちらにも残量が表示されませんでした。現在はデフォルトで公式の残量を照会します。アカウントを紐付けたカードはそのアカウントを、紐付けていないカードは agy の現在のログインを照会します。手動でオフにしたカードは引き続き照会しません。
- **Claude Code で長い添付ファイルを含むリクエストの所要時間と最初のトークンまでの時間が失われる**（[#10149](https://github.com/farion1231/cc-switch/pull/10149)、[#9954](https://github.com/farion1231/cc-switch/issues/9954) をクローズ）：リクエストとレスポンスの間に大量の添付データが書き込まれると、セッションログから取り込んだ使用量で所要時間と最初のトークンまでの時間が空になっていました。リクエストの開始位置が見つからないときは、もう一段さかのぼって読み直して探すようになりました。
- **WorkBuddy でモデル一覧を取得すると画像モデルが除外される**（[#10129](https://github.com/farion1231/cc-switch/issues/10129) を参照）：4.0.44 から「モデル一覧を取得」は画像や動画などの会話用でないモデルを除外するようになり、WorkBuddy で中継の画像生成モデル（gpt-image など）を選べなくなっていました。現在は WorkBuddy では除外せず、ほかのアプリはこれまでどおりです。
- **Antigravity でアカウントを追加するときの複数の問題**（[#10102](https://github.com/farion1231/cc-switch/pull/10102)、[#10099](https://github.com/farion1231/cc-switch/issues/10099) をクローズ）：macOS と Linux では、ターミナルで agy が終了するとすぐに待機を終え、元のログインを書き戻します（Windows は引き続きログインかタイムアウトまで待ちます）。ログイン用ターミナルはすべてのプラットフォームでグローバルプロキシを使います。Ghostty がすでに開いている場合は前面に表示されます。PATH をシェルの設定ファイルにだけ書いている場合も agy を見つけられます。agy 1.5 で `/logout` を実行した後に残るメタデータを、ログイン済みとみなさなくなりました。
- **Warp で Oh My Pi のセッションを再開できない**：Warp の起動スクリプトで `exec env` を使うようにしました。

---

### 謝辞

[@allenxu09](https://github.com/allenxu09)（Gemini の中継のキャッシュ、レスポンスのモデル名、CI の高速化）、[@fightingnoble](https://github.com/fightingnoble)（Codex のモデルごとの Fast と Lite）、[@codexvn](https://github.com/codexvn)（レスポンスのモデル名）、[@jimpablo](https://github.com/jimpablo)（Antigravity のログイン用ターミナル）、[@funkpopo](https://github.com/funkpopo)（Antigravity デスクトップ版でのログイン）、[@z570093689](https://github.com/z570093689)（Windows のバックグラウンドでの残量照会でターミナルを開かない）、[@awakenginexe](https://github.com/awakenginexe)（タイバーツ）、[@YUZHEthefool](https://github.com/YUZHEthefool)（CI の高速化）、[@The-Minion-oOo](https://github.com/The-Minion-oOo)（長い添付ファイルを含むリクエストの所要時間）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@niruiqing](https://github.com/niruiqing)、[@kingys1992](https://github.com/kingys1992)、[@Leafseaquiet](https://github.com/Leafseaquiet)、[@ref4rain](https://github.com/ref4rain)、[@NovumOrbis](https://github.com/NovumOrbis)、[@PHOENIX-collab-bot](https://github.com/PHOENIX-collab-bot) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.45] - 2026-11-29

今回のリリースでは、Antigravity のサードパーティプロバイダーを、Claude Code と同じく切り替えるだけで反映されるようにしました。切り替えると、このカードを `~/.gemini/config/config.json` の Enterprise Gateway に書き込み、新しく起動した agy と再起動後の Antigravity デスクトップ版がそれを使うため、カードからターミナルを開く必要はなくなりました。トレイからも Antigravity のプロバイダーカードを直接切り替えられます。Antigravity デスクトップ版のログインは、アカウントの切り替えに合わせて同期されます。Claude Desktop のモデルマッピングのカードに「フル URL」スイッチを追加し、Skills の「見つける」ページでは変更のないリポジトリを何度もダウンロードしなくなりました。

このほか、Windows のユーザー名に空白と括弧が含まれると「アプリ」ページでツールをインストールできない問題、Codex で Fable 5.2 を使うとツールの続きのターンがブロックされる問題、agy の残量照会がグローバルプロキシを使わず、デスクトップ版のインストーラーが入れた `agy.exe` を見つけられない問題、AppImage が新しめの Wayland 環境で起動直後にクラッシュする問題、Windows で Skills の「シンボリックリンクのみ」が使えない問題、トレイに GitHub Copilot の残量が表示されない問題、Kimi For Coding Global の残量を取得できない問題、Codex の集約モードで単独の Web 検索が別のプロバイダーに送られる問題、ストリーミングのツール呼び出しで名前が空になる問題、Pi の大きなセッションの使用量が取り込まれなくなる問題、Hermes と OpenCode のリモート MCP が SSE として保存される問題、MCP の空の引数が失われる問題、さらに多くのフォームでの IME 入力の問題、スクリーンリーダーが英語の画面を中国語として読み上げる問題を修正しました。

---

### 変更

#### Antigravity のサードパーティカードを切り替え式に

これまで Antigravity のサードパーティカードは、CC Switch のカードから開いたターミナルの中でしか有効になりませんでした。現在は Antigravity も Claude Code や Codex と同じ切り替え式のアプリです。

- **反映のしかた**：切り替えると、このカードのアドレス、Key、プロトコル、モデルを `~/.gemini/config/config.json` のトップレベルの `gateway` と `models` に書き込みます。同じファイルのプラグインやその他の設定には触れません。agy CLI と Antigravity デスクトップ版は同じファイルを読みます。新しく起動した agy にはすぐ反映されますが、デスクトップ版は起動時にしか読まないため、再起動が必要です。
- **公式カード**：公式カードに切り替えるとゲートウェイを削除し、agy は自身の Google ログインに戻ります。「アカウント」ページのアカウントを紐付けた公式カードは、先に agy のログインを切り替え、それができなければ何も切り替えません。ゲートウェイと Google ログインは同時に使えないため、サードパーティカードの使用中は、公式カードでターミナルを開くことはできません。
- **カード**：使用中のカードには「使用中」と表示され、削除できません。ほかのカードのメインボタンは「ターミナルを開く」から「切り替え」に変わり、ターミナルはカードのターミナルアイコン（「このプロバイダーでターミナルを開く」）から開きます。カードにはゲートウェイのデフォルトモデルを表示します。
- **フォーム**：プロトコル（Gemini ネイティブの genai か、OpenAI 互換の Chat Completions）を選べます。モデル ID は 1 行に 1 つ入力し（先頭の行がデフォルトです。「モデル一覧を取得」から選ぶこともできます）、自己署名証明書や社内証明書を使う場合は CA 証明書のパスを入力できます。モデルを入力しなければ、agy がこのアドレスから自分でモデル一覧を取得します。下部にはこのカードに切り替えた後の `config.json` が表示され、そこで変更したその他の設定は、保存するとすべてのカードに適用されます。
- **残量**：サードパーティカードの使用中は agy が Google ログインを使わないため、残量は切り替える前に最後に取得したものを表示し、残量の照会のために agy を起動することはなくなりました。
- **トレイ**：Antigravity も Gemini CLI と同じくトレイに専用の行があり、展開するとプロバイダーカードが並び、クリックすると切り替わります。アカウントを紐付けた公式カードにはアカウント名を表示します。これまでのアカウント一覧は削除しました。
- **その他**：Antigravity にまだカードがない場合、起動時に `config.json` ですでに有効になっているゲートウェイをデフォルトのカードとして取り込みます（「現在の設定をインポート」をクリックしても取り込めます）。ディープリンクに `enabled=true` が付いている場合は、取り込んだ後にこのカードに切り替えます。Key カードでターミナルを開くときは、これまでどおりカードごとに専用の設定ディレクトリを使います。

アップグレードしても `config.json` は自動では変更されず、既存の Key カードはそのまま残ります。agy で特定の Key カードを使うには、Antigravity ページでそのカードの「切り替え」をクリックしてください。古いカードに入力したモデルは表示名で、ゲートウェイでは認識されないため書き込みません。モデルを限定したい場合は、フォームでモデル ID を入力し直してください。

#### Antigravity デスクトップ版のログインをアカウントの切り替えに合わせて同期

（[#9999](https://github.com/farion1231/cc-switch/pull/9999)）

- アカウントの切り替えやログインの確認に成功すると、Antigravity デスクトップ版がキャッシュしているログイン状態を消去し、既存の単独トークンファイルも同期するため、デスクトップ版を開き直すと新しいアカウントで使えます。Linux では Secret Service の login と default の 2 つのコレクションを両方読み書きします。
- 「アカウントを追加」では、現在のログインを一時保存してから消去するため、agy を開くとそのままログイン画面になります。キャンセルしたとき、ダイアログを閉じたとき、タイムアウトしたとき、ログインが終わる前に CC Switch を終了したときは、キーチェーンが空のままであれば元のログインを書き戻します。すでにログインを済ませた新しいアカウントはそのまま残します。
- 無効になったアカウントに再ログインするとき、同じアカウントでログインしたことを認識します。別のアカウントでログインした場合は通知します。
- アカウントの切り替え、ログイン、ターミナルを開く操作の前に、agy が実行中かどうかを確認して終了を促すことはなくなりました。アカウントを切り替えた後は、実行中の Antigravity は再起動すると反映されることを通知します。

#### Skills の「見つける」ページで同じリポジトリを何度もダウンロードしない

（[#10061](https://github.com/farion1231/cc-switch/pull/10061)）

「見つける」ページを開くとキャッシュをそのまま表示し、再起動のたびにすべてのリポジトリをダウンロードし直すことはなくなりました。リポジトリの更新を取得するには「更新」をクリックしてください。更新するときは先にリポジトリの最新コミットを確認し、変わっていなければダウンロードしません（作者の実測では、7 つのリポジトリの通信量が 67.74 MB から 26 KB に減りました）。同時にダウンロードするリポジトリは最大 3 つになり、更新中に画面が固まらなくなりました。ブランチが `HEAD` と書かれたリポジトリは、実際のデフォルトブランチを表示して記憶します。

---

### 新機能

#### Claude Desktop の「フル URL」スイッチ

（[#8713](https://github.com/farion1231/cc-switch/pull/8713)、[#8393](https://github.com/farion1231/cc-switch/issues/8393) をクローズ）

モデルマッピングのカードはローカルルーティング経由で転送されます。上流のアドレスにバージョンのパスが含まれている場合（たとえば Zhipu の `https://open.bigmodel.cn/api/paas/v4`）、ルーティングが後ろに `/v1/chat/completions` を付けると `/v4/v1/chat/completions` になり、リクエストが 404 になっていました。現在は Claude Desktop で「接続方式」が「モデルマッピング」のカードにも「フル URL」スイッチがあり、オンにして完全なリクエストアドレスを入力すると、ルーティングはそれをそのまま使います。「接続方式」を「直接接続」に戻したときやプリセットを変えたときは、スイッチが自動でオフになります。公式プロバイダーとマネージドログインのプロバイダーには、このスイッチはありません。

#### プリセット

APIONE を追加しました。

---

### 修正

- **Windows のユーザー名に空白と括弧が含まれると、「アプリ」ページでツールのインストールとアップグレードに失敗する**（[#10067](https://github.com/farion1231/cc-switch/issues/10067) を参照）：一時フォルダーのパスに空白と `(`、`)`、`&`、`^` のような文字が含まれていると、インストールとアップグレードのスクリプトが「内部コマンドまたは外部コマンド…として認識されていません」というエラーになっていました。現在はパスが途中で分割されなくなりました。
- **Codex で Fable 5.2 を使うと、ツールの続きのターンがブロックされる**（[#10070](https://github.com/farion1231/cc-switch/issues/10070) を参照）：ツールを呼び出したターンで思考ブロックが返されないと、次のターンでツールの結果を送るときに CC Switch がローカルで拒否していました。現在はこうしたリクエストに adaptive thinking を付けて上流に送ります。
- **agy の残量照会がグローバルプロキシを使わない**（[#10071](https://github.com/farion1231/cc-switch/issues/10071) を参照）：バックグラウンドで実行する agy（残量の照会、モデル一覧の取得）に、設定のグローバルプロキシを渡すようになりました。SOCKS5 にも対応します。
- **Windows で Antigravity デスクトップ版のインストーラーが入れた agy が見つからない**（[#10105](https://github.com/farion1231/cc-switch/issues/10105) を参照）：`%USERPROFILE%\.gemini\bin` も探すようになり、「アカウント」ページのログイン用ターミナル、残量の照会、モデル一覧の取得、「アプリ」ページのいずれでも見つかります。
- **「アカウント」ページで現在ログインしていない Antigravity アカウントの残量**（[#10073](https://github.com/farion1231/cc-switch/pull/10073)、[#10072](https://github.com/farion1231/cc-switch/issues/10072) をクローズ。[#10087](https://github.com/farion1231/cc-switch/pull/10087)）：現在ログインしていないアカウントはローカルに保存した残量だけを読み、更新ボタンはグレー表示になり、このアカウントに切り替えると確認できると表示します。アカウントを紐付けたプロバイダーカードで、現在ログインしていないアカウントを更新したときも、確認できるのは現在ログイン中のアカウントだけだと説明します。長い説明でアカウント名が隠れることはなくなり、省略されたときはホバーすると全文が表示されます。
- **Antigravity の残量照会が失敗すると、失敗の表示が続く**（[#10062](https://github.com/farion1231/cc-switch/pull/10062)）：失敗の結果を使い回すのは最長 20 秒になりました。照会中にアカウントを切り替えた場合、その結果を古いアカウントの残量として表示しなくなりました。タイムアウトしたときはプロセスツリー全体を終了し、自動で再試行して待ち時間が 60 秒に延びることもなくなりました。「アカウントを追加」で開くターミナルは、PATH に agy が見つからなくても agy を起動できます。
- **Antigravity デスクトップ版だけをインストールしていると「現在の設定をインポート」がエラーになる**（[#10107](https://github.com/farion1231/cc-switch/issues/10107) を参照）：これまでは設定ファイルがないと表示されていましたが、現在はエラーにならず、「まだプロバイダーがありません」と表示します。
- **AppImage が新しめの Wayland 環境で起動直後にクラッシュする**（[#10078](https://github.com/farion1231/cc-switch/issues/10078) をクローズ）：AppImage に Wayland のカーソルなど表示関連のライブラリを同梱せず、システムのものを使うようにしました。
- **Linux でウィンドウのアイコンが Wayland の汎用アイコンになる**（[#7639](https://github.com/farion1231/cc-switch/pull/7639)、[#7638](https://github.com/farion1231/cc-switch/issues/7638) をクローズ）：インストールされる desktop ファイルの名前を `cc-switch.desktop` に変更しました。アップグレード後、タスクバーに固定したアイコンを固定し直す必要がある場合があります。
- **Windows で Skills の「シンボリックリンクのみ」が使えない**（[#10081](https://github.com/farion1231/cc-switch/issues/10081) を参照）：開発者モードがオフで、管理者として実行していないときは、ディレクトリ ジャンクション（junction）を使うため、管理者権限は不要です。「自動」も、権限不足を理由にコピーに戻ることはなくなりました。
- **トレイに GitHub Copilot の残量が表示されない**（[#10106](https://github.com/farion1231/cc-switch/issues/10106) を参照）：プリセットから作成し、使用量の設定がない Copilot カードでも、トレイのメニューとパネルに残量を表示するようになりました。
- **Kimi For Coding Global の残量を取得できない**（[#9667](https://github.com/farion1231/cc-switch/pull/9667)）：Global のアドレスを認識し、その地域に合わせて照会するようになりました。カードの「月間」の行には、月の合計枠と月のコーディング枠のうち残りが少ないほうを表示し、展開すると両方を確認できます。
- **Codex の集約モードで、単独の Web 検索がデフォルトのプロバイダーに送られる**（[#9864](https://github.com/farion1231/cc-switch/pull/9864)）：検索リクエストのモデルに従って、選択したプロバイダーに送るようになりました。
- **Claude Code で Copilot にツールなしのリクエストを送ると 400 エラーになる**（[#9998](https://github.com/farion1231/cc-switch/pull/9998)）：こうしたリクエストはこれまでウォームアップとみなされて `gpt-5-mini` に切り替えられていましたが、現在は Auto のまま送ります。
- **Codex のツール呼び出しで `unsupported call` になる**（[#7912](https://github.com/farion1231/cc-switch/pull/7912)、[#7671](https://github.com/farion1231/cc-switch/issues/7671) をクローズ）：一部の Responses のストリーミング上流は、終了イベントのツール名と呼び出し ID を空で返します。現在は開始イベントの値で補います。
- **Responses の中継経由で Read ツールの引数が空になる**（[#6481](https://github.com/farion1231/cc-switch/pull/6481)）
- **Pi のセッションが 128 MiB を超えると使用量が取り込まれなくなる**（[#8122](https://github.com/farion1231/cc-switch/pull/8122)、[#8121](https://github.com/farion1231/cc-switch/issues/8121) をクローズ）
- **Hermes と OpenCode から取り込んだリモート MCP が SSE として保存される**（[#8824](https://github.com/farion1231/cc-switch/pull/8824)、[#8823](https://github.com/farion1231/cc-switch/issues/8823) をクローズ）：この 2 つのアプリはデフォルトで Streamable HTTP で接続するため、HTTP として取り込むようにしました。
- **MCP エディターで保存すると空の引数が失われる**（[#8561](https://github.com/farion1231/cc-switch/pull/8561)、[#8560](https://github.com/farion1231/cc-switch/issues/8560) をクローズ）
- **OMO と OMO Slim の選択肢に無効化されたバリアントが表示される**（[#8152](https://github.com/farion1231/cc-switch/pull/8152)、[#8149](https://github.com/farion1231/cc-switch/issues/8149) をクローズ）
- **Claude Desktop と Grok Build の公式プロバイダーを重複して追加すると「プロバイダーを追加しました」と表示される**（[#6297](https://github.com/farion1231/cc-switch/pull/6297)、[#6280](https://github.com/farion1231/cc-switch/issues/6280) をクローズ）：実際には何も追加されていませんでした。現在は既に存在すると表示します。
- **Claude、Pi、Claude Desktop のフォームで IME を使って入力すると、文字が重複したり抜けたりする**（[#6648](https://github.com/farion1231/cc-switch/pull/6648)）
- **使用量統計のカレンダーで 1 日だけを選ぶと、その日全体が選択されない**（[#4501](https://github.com/farion1231/cc-switch/pull/4501)）：現在はその日の 00:00:00 から 23:59:59 までになります。プロバイダーの絞り込み欄も広げました（[#7209](https://github.com/farion1231/cc-switch/pull/7209)）。
- **スクリーンリーダーが英語の画面を中国語として読み上げる**（[#10097](https://github.com/farion1231/cc-switch/issues/10097) を参照）：ページの言語属性が画面の言語に合わせて変わるようになりました。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（Antigravity デスクトップ版のログインの同期）、[@allenxu09](https://github.com/allenxu09)（Skills の「見つける」ページ、Copilot の Auto、テストの整理）、[@YUZHEthefool](https://github.com/YUZHEthefool)（Skills の「見つける」ページ）、[@jimpablo](https://github.com/jimpablo)（現在ログインしていない Antigravity アカウントの残量）、[@fnyfree](https://github.com/fnyfree)（Antigravity の残量照会の失敗とログイン用ターミナル）、[@SHYXIN](https://github.com/SHYXIN)（Claude Desktop のフル URL）、[@clarkchen](https://github.com/clarkchen)（Kimi For Coding Global）、[@MoMoJee](https://github.com/MoMoJee)（集約モードの単独 Web 検索）、[@yukitakasama](https://github.com/yukitakasama)（ストリーミングのツール呼び出し名）、[@ashel-wang](https://github.com/ashel-wang)（Read ツールの引数）、[@lyfuci](https://github.com/lyfuci)（Pi の大きなセッションの使用量）、[@L4XB](https://github.com/L4XB)（リモート MCP の取り込み）、[@Bortlesboat](https://github.com/Bortlesboat)（MCP の空の引数）、[@xue-ding-e](https://github.com/xue-ding-e)（OMO の無効化されたバリアント）、[@Lingbou](https://github.com/Lingbou)（Linux のウィンドウアイコン）、[@kakiuwang-ui](https://github.com/kakiuwang-ui)（公式プロバイダーを重複して追加したときの表示）、[@KtzeAbyss](https://github.com/KtzeAbyss)（IME 入力）、[@wxwwt](https://github.com/wxwwt)（使用量のカレンダー）、[@Chang-Yo](https://github.com/Chang-Yo)（使用量の絞り込み欄）、[@SailingLoong](https://github.com/SailingLoong)（回帰テスト）、[@zydo](https://github.com/zydo)（CI の整理）の貢献に感謝します。

[@ningjiang233](https://github.com/ningjiang233)（[#10048](https://github.com/farion1231/cc-switch/pull/10048)）に特に感謝します。署名のない Fable 5.2 のツールの続きのターンの直し方を突き止め、実際に試してくれました。[@kui123456789](https://github.com/kui123456789)（[#8490](https://github.com/farion1231/cc-switch/pull/8490)）は Skills の「見つける」ページの通信量の最適化に最初に取り組み、[#10061](https://github.com/farion1231/cc-switch/pull/10061) はその成果の上に完成したものです。[@jimpablo](https://github.com/jimpablo)（[#10056](https://github.com/farion1231/cc-switch/pull/10056)）は、トレイで Antigravity アカウントの残量を照会するときに手動照会のスイッチを見ていなかった問題を修正してくれました。この部分は、トレイにプロバイダーカードを並べる変更とあわせて置き換わりました。

問題の報告と再現情報の提供に協力してくださった [@BingWuJ](https://github.com/BingWuJ)、[@Peng-io](https://github.com/Peng-io)、[@fedlin](https://github.com/fedlin)、[@hongyonggang](https://github.com/hongyonggang)、[@kami-ay1](https://github.com/kami-ay1)、[@PHOENIX-collab-bot](https://github.com/PHOENIX-collab-bot)、[@PorkneckRon](https://github.com/PorkneckRon)、[@MegaWall3](https://github.com/MegaWall3)、[@zhouys0725](https://github.com/zhouys0725)、[@hmjBill](https://github.com/hmjBill)、[@ShenNannan](https://github.com/ShenNannan)、[@ZH-UCAS](https://github.com/ZH-UCAS) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.44] - 2026-11-27

今回のリリースでは、ZCode（Zhipu のコーディングクライアント）に対応しました。プロバイダーとモデルの上限、MCP、Skills、プロンプトを管理でき、セッションの表示と使用量の取り込みもできます。Antigravity のアカウントは、すべて agy 自身に任せるようになりました。アカウントを追加するとターミナルが開き、agy の中でログインします。残量は agy の `/usage` で確認し、CC Switch が agy の代わりにログイン、トークンの更新、残量の照会を行うことはなくなりました。Claude Desktop に Command Code のプリセットを追加しました。

このほか、Chat Completions の中継経由で Codex から Gemini を呼び出すとツール呼び出しが拒否される問題、アカウントファイルを読み込めないときに保存済みのアカウントが上書きされる問題、サードパーティの Key の残りを片付けるときに一時保存した ChatGPT のログインが失われる問題、競合する環境変数を削除すると同じ名前の行がすべて削除される問題、取得したモデル一覧に画像や動画など会話用以外のモデルが混ざる問題、`.claude/skills` の下にしかないスキルを skills.sh からインストールできない問題、トレイパネルに早い段階でスクロールバーが出る問題、Grok Build だけを表示しているときに「アカウント」ページに xAI のカードがない問題、ローカルルーティングでストリーミング応答を変換するときに 1 つのイベントの大きさに上限がない問題、いくつかのエラーメッセージと案内文を修正しました。

---

### 新機能

#### ZCode に対応

（[#9824](https://github.com/farion1231/cc-switch/pull/9824)。[#8076](https://github.com/farion1231/cc-switch/pull/8076)、[#5644](https://github.com/farion1231/cc-switch/pull/5644) を引き継いでいます）

ZCode は 18 番目の管理対象アプリで、OpenCode や Hermes と同じく、複数のプロバイダーを同時に追加できます。

- **プロバイダー**：`~/.zcode/v2/provider_config.json` の個人のプロバイダー層に書き込みます。ZCode で自分で追加したプロバイダーやログインしたアカウントは、CC Switch では取り込まず、変更もしません。ZCode はデスクトップアプリのため、保存した後に ZCode のプロバイダー選択でこのプロバイダーに切り替えると反映されます。
- **モデル**：「モデル一覧を取得」をクリックしてプロバイダーから取得することも、モデル ID を手動で入力することもできます。各モデルのコンテキストと出力の上限は、空欄なら ZCode の推奨値を使い、入力したものはプロバイダーと一緒に書き込み、一緒に削除します。ZCode にはモデルの表示名がないため、フォームにも表示名の欄はありません。
- **MCP、Skills、プロンプト**：MCP は `~/.zcode/cli/config.json` に書き込みます。プロンプトは `AGENTS.md` です。設定で ZCode の設定ディレクトリを変更できます。
- **セッションと使用量**：ZCode の `~/.zcode/cli/db/db.sqlite` から読み込みます。セッションは CC Switch では削除できず（履歴も使用量も ZCode 自身のデータベースに保存されているため）、ZCode で削除するよう案内します。
- **ディープリンク**：プロバイダーと MCP のリンクのどちらも `zcode` に対応し、プロバイダーのリンクにはモデルの指定が必要です。

GLM Coding Plan を使う ZCode のカードには、プランの残量を自動で表示します。「アプリ」ページでは ZCode のインストールとアップグレードを提供しません。ZCode が自分で更新します。

#### Claude Desktop の Command Code プリセット

（[#10045](https://github.com/farion1231/cc-switch/issues/10045) を参照）

Claude Code の Command Code プリセットと同じく、OpenAI Chat 形式でローカルルーティング経由で転送し、3 つのモデル枠すべてで `deepseek/deepseek-v4.1-flash`（1M コンテキスト）を使います。

#### プリセット

TeleAI（Xing4.1-Preview）、FastAIToken を追加しました。

---

### 変更

#### Antigravity のアカウントで agy のログインクライアントを使わないように

Google は最近、サードパーティのツールが Antigravity 付属の OAuth クライアントを使うことを認めないと明言しました。CC Switch はこれまでまさにそうしていました。agy に組み込まれたクライアント ID でログインとトークンの更新を行い、agy として Google に直接残量を問い合わせていました。今回これらのリクエストをすべて取り除き、CC Switch が Antigravity のアカウントのために独自のリクエストを送ることはなくなりました。

- **アカウントを追加**：ターミナルを開いて `agy` を実行します。agy の中で `/logout` してから `/login` すると、新しいログインが現れたところで「アカウント」ページが自動で取り込みます。それまでログインしていたアカウントは先に取り込むため、agy でログアウトしても失われません。
- **残量**：agy 自身の `/usage` だけで確認するため、agy に現在ログインしているアカウントの残量しか取得できません。ほかのアカウントには、切り替える前に最後に取得した残量を表示します。
- **プラン**：`/usage` はプランを返さないため、「アカウント」ページに Antigravity のプランの行を表示しなくなりました。
- **トークンの更新**は agy 自身に任せます。保存済みのアカウントはこれまでどおり切り替えられます。

[#10004](https://github.com/farion1231/cc-switch/pull/10004) で修正した残量照会の並列実行とリクエストの増幅、[#10047](https://github.com/farion1231/cc-switch/pull/10047) で修正した Windows で残量を照会するときに黒いウィンドウが一瞬表示される問題は、どちらも今回削除したコードに含まれていました。`/usage` に変更したことで、この 2 つの問題も起きなくなります。

---

### 修正

- **Chat Completions の中継経由で Codex から Gemini を呼び出すと、ツール呼び出しのたびに 400 エラーになる**（[#9168](https://github.com/farion1231/cc-switch/issues/9168)、[#10032](https://github.com/farion1231/cc-switch/issues/10032) を参照）：Codex のツール定義には、Gemini が受け付けない書き方が 2 つあります。1 つはマルチエージェントのツールのパラメーターに付く `"encrypted": true` マーカー、もう 1 つは `{"type": "boolean", "enum": [true]}` のような文字列以外の列挙値です。現在は Chat 形式に変換するときに `encrypted` マーカーを常に取り除きます。文字列以外の列挙値は Gemini のモデルに送るときだけ書き換え、ほかのモデルはこの点の影響を受けません。
- **アカウントファイルを読み込めないと、保存済みのアカウントが上書きされる**（[#10020](https://github.com/farion1231/cc-switch/pull/10020)）：WorkBuddy、Antigravity、CodeBuddy、Claude のアカウントファイルが壊れているか読み込めない場合、これまでは空の一覧として扱い、次に保存したときにすべてのアカウントを上書きしていました。現在は元のファイル名の後ろに `.unreadable-` とタイムスタンプを付けてその場に残し、空の一覧から始めます。
- **Codex でサードパーティの Key の残りを片付けるときに、一時保存した ChatGPT のログインが失われる**（[#10027](https://github.com/farion1231/cc-switch/pull/10027)）：サードパーティの Key が `OPENAI_API_KEY` として `auth.json` に残っている場合、それを片付ける操作が自分でログアウトしたものとみなされ、一時保存した ChatGPT のログインが無効になり、公式カードに戻してもログインできなくなっていました。
- **競合する環境変数を削除すると、同じ名前の行がすべて削除される**（[#10025](https://github.com/farion1231/cc-switch/pull/10025)）：現在は一覧に表示された行だけを削除します。スキャンした後にファイルが変更され、その行がもうこの変数を設定していない場合は削除を拒否します。
- **取得したモデル一覧に画像、動画、埋め込み、リランクのモデルが混ざる**（[#10026](https://github.com/farion1231/cc-switch/issues/10026) を参照）：new-api のような中継サーバーはモデル一覧に Nano Banana、Seedream、Seedance などを載せており、「すべて選択」すると Codex のモデルカタログに書き込まれ、それを会話用のモデルに選ぶとメッセージのたびにエラーになっていました。現在は中継サーバーが示すエンドポイントの種類に基づいてこれらのモデルを除外します。種類が示されていないモデルはこれまでどおり残します。
- **`.claude/skills` の下にしかないスキルを skills.sh からインストールできない**（[#10040](https://github.com/farion1231/cc-switch/issues/10040) を参照）：これまでは「スキルディレクトリが見つかりません」と表示されていました。現在は見えるディレクトリで見つからない場合、`.` で始まるディレクトリも探します。
- **トレイパネルに早い段階でスクロールバーが出る**（[#10034](https://github.com/farion1231/cc-switch/issues/10034) を参照）：各アプリに残量バーが付くようになり、アプリが 5 つあるだけで従来の上限 620 px を超え、最後のアプリがスクロール領域に押し出されていました。現在は上限を 760 px に引き上げました。画面の空きが足りない場合はこれまでどおりスクロールします。
- **Grok Build だけを表示していると、「アカウント」ページに xAI のカードがない**（[#10030](https://github.com/farion1231/cc-switch/pull/10030)、[#10029](https://github.com/farion1231/cc-switch/issues/10029) をクローズ）：xAI と GitHub Copilot のカードの説明にも、Grok Build、Codex、Copilot CLI を追記しました。
- **ローカルルーティングでストリーミングレスポンスを変換するとき、1 つのイベントのサイズに上限がない**（[#9938](https://github.com/farion1231/cc-switch/pull/9938)、[#9937](https://github.com/farion1231/cc-switch/issues/9937) をクローズ）：上流が区切りをいつまでも送らないと、メモリが増え続けていました。現在は 1 つのイベントの上限を 64 MiB とし、超えた場合はエラーにしてそのレスポンスを終了します。
- **プラグインの「マーケットプレイス」が CLI の出力を読み込めないと空で表示される**（[#10024](https://github.com/farion1231/cc-switch/pull/10024)）：現在は読み込みに失敗したことを表示します。
- **Skill の上書きを拒否したときのメッセージが常に Pi になっている**（[#10044](https://github.com/farion1231/cc-switch/pull/10044)）：Oh My Pi や MiniMax Code などのアプリで Skill の更新やアンインストールが拒否されたとき、メッセージには現在のアプリ名を表示します。

---

### 謝辞

[@sanqiuyef](https://github.com/sanqiuyef)（ZCode への対応）、[@allenxu09](https://github.com/allenxu09)（ZCode の使用量の取り込み、アカウントファイルの保護）、[@SaladDay](https://github.com/SaladDay)（アカウントファイルの保護、環境変数の削除、プラグインのマーケットプレイスのエラー表示、テスト専用コードの整理）、[@D1screteWave](https://github.com/D1screteWave)（Codex のログインの一時保存）、[@jimpablo](https://github.com/jimpablo)（「アカウント」ページの xAI カード）、[@wlndysky](https://github.com/wlndysky)（ストリーミングイベントの上限）、[@JackieJK](https://github.com/JackieJK)（Skill のメッセージ）の貢献に感謝します。

[@ericbyz](https://github.com/ericbyz)（[#8076](https://github.com/farion1231/cc-switch/pull/8076)）と [@xiaoyuyu6420](https://github.com/xiaoyuyu6420)（[#5644](https://github.com/farion1231/cc-switch/pull/5644)）に特に感謝します。お二人は最初に ZCode への対応に取り組み、ZCode のソースコードと照らし合わせて何度も確認してくれました。今回の ZCode 対応はその成果の上に完成したものです。[@fnyfree](https://github.com/fnyfree)（[#10051](https://github.com/farion1231/cc-switch/pull/10051)）は ZCode の使用量の取り込みの一括書き込みを実装し、[#10053](https://github.com/farion1231/cc-switch/pull/10053) はそれを簡潔にしたものです。[@Logic-Bin](https://github.com/Logic-Bin)（[#9335](https://github.com/farion1231/cc-switch/pull/9335)）は、Gemini が `encrypted` マーカーを拒否する問題を最初に突き止めました。[@jimpablo](https://github.com/jimpablo)（[#10004](https://github.com/farion1231/cc-switch/pull/10004)）と [@fodangithub](https://github.com/fodangithub)（[#10047](https://github.com/farion1231/cc-switch/pull/10047)）は Antigravity の残量照会の問題を修正してくれました。この部分のコードは今回の変更で削除されましたが、感謝します。

問題の報告と再現情報の提供に協力してくださった [@pp-craft610](https://github.com/pp-craft610)、[@youyeyejie](https://github.com/youyeyejie)、[@sunsiyuan](https://github.com/sunsiyuan)、[@HyskoaMorroh](https://github.com/HyskoaMorroh)、[@dengcb](https://github.com/dengcb)、[@cnczca](https://github.com/cnczca) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.43] - 2026-11-26

今回のリリースでは、「アカウント」ページに「残量を自動で取得」スイッチを追加しました。オフにすると、公式アカウントの残量は更新をクリックしたときだけ取得します。プロキシ経由でインターネットに接続していて、プロキシの準備が整う前に公式サービスへ直接接続したくない場合に便利です。トレイからも Antigravity の公式アカウントを直接切り替えられるようになり、各アカウントの横に残量を表示します。「アプリ」ページが OpenCode 2 を認識するようになり、更新の確認、アップグレード、アンインストールを正しく行えます。OpenCode 2.4 のセッションでも、アシスタントの返信が表示されるようになりました。使用量統計の速度は成功したリクエストだけで計算し、中継サーバーがバッファリングしてから一度にまとめて返した異常値を除外します。

このほか、Chat Completions のプロバイダーを使った後に直接接続モードで公式 ChatGPT に戻すと Codex のセッションを続けられない問題、macOS で終了するたびにメニューバーのアイコンの位置がリセットされる問題、`~/.gemini/.env` の引用符付きの値の扱い、ブロックコメントを含む OpenClaw の設定が壊れる問題、環境変数を削除すると shell 設定の末尾の改行が失われる問題、Pi のプラグインの認識と更新に関する問題を修正しました。

---

### 新機能

#### 「アカウント」ページの「残量を自動で取得」スイッチ

（[#9325](https://github.com/farion1231/cc-switch/pull/9325)、[#8990](https://github.com/farion1231/cc-switch/issues/8990) を参照）

「アカウント」ページを開いたとき、現在の公式カードの定期更新、トレイにマウスを重ねたときには、いずれも公式サービスにアカウントの残量を自動で問い合わせます。プロキシ経由でインターネットに接続している場合、プロキシの準備が整う前だと、これらのリクエストはプロキシを通らずに直接送られてしまいます。今回、「アカウント」ページ上部の「ログイン時にブラウザを自動で開く」の下に「残量を自動で取得」スイッチを追加しました。デフォルトはオンです。

- **オフにすると**：Claude、ChatGPT（Codex）、xAI、Kimi、Antigravity、GitHub Copilot、WorkBuddy、CodeBuddy などの公式アカウントの残量は、アカウントの行の ↻ か「すべて更新」をクリックしたときだけ取得します。「アカウント」ページを開いたとき、カードの定期更新、トレイへのマウスオーバーでは自動でリクエストを送らなくなります。取得済みの結果はこれまでどおり表示します。
- **まだ取得していないアカウント**：空白にはならず、「更新をクリックして残量を取得」と更新ボタンを表示します。
- **起動時**：設定を読み込むまでは残量を取得しないため、スイッチをオフにしているユーザーが起動した瞬間に 1 回だけリクエストを送ってしまうことはありません。
- **影響を受けないもの**：サードパーティのプロバイダーの残高スクリプトはこれまでどおり更新します。DeepSeek アカウントの残高はログイン状態と一緒に表示され、このスイッチの影響も受けません。

また、「すべて更新」はページ上のすべてのアカウントを更新するようになりました（自動取得をオフにしている場合も同じです）。WorkBuddy と CodeBuddy では、バックグラウンドの 5 分間のキャッシュも使わずに最新の数値を取得します。

#### トレイから Antigravity の公式アカウントを切り替え

トレイに Antigravity のセクションを追加しました。「アカウント」ページに保存した Antigravity のアカウントを一覧表示し、各アカウントの横に残量を表示します（Gemini、Claude/GPT、Argon のグループに分け、グループごとに最も残りの少ない枠を表示）。

- チェックが付いているのは、agy に現在ログインしているアカウントです。別のアカウントをクリックすると切り替わり、「アカウント」ページで切り替えたときと同じくシステムのキーチェーンに書き込みます。agy の実行中は、開いているセッションには再起動後に反映されることを表示します。
- 現在のアカウントの残量はトレイと一緒に更新し、ほかのアカウントは最大 5 分に 1 回更新します。それぞれのアカウントのログイン情報を使うため、先に切り替える必要はありません。「アカウント」ページで取得した残量もトレイに反映されます。
- 「アカウントを管理…」で「アカウント」ページを開きます。切り替えに失敗したときも「アカウント」ページを開きます。
- 「アカウント」ページに Antigravity のアカウントが保存されていない場合は、このセクションを表示せず、キーチェーンも読みません。

#### 「アプリ」ページで OpenCode 2 に対応

（[#8727](https://github.com/farion1231/cc-switch/pull/8727) の内容を含む）

OpenCode 2 は別の npm パッケージ（`@opencode/cli`、Homebrew では `anomalyco/tap/opencode-v2`）で、1.x の `opencode-ai` と共存します。これまで「アプリ」ページは `opencode-ai` しか認識しなかったため、OpenCode 2 をインストールしたユーザーには次の問題がありました。

- 最新バージョンを 1.x から取得していたため、ローカルの 2.x より低くなり、2.x の更新をいつまでも案内できませんでした。
- アップグレードで `opencode-ai@latest` をインストールしていました。npm では EEXIST エラーで失敗し、Windows の pnpm ではエラーにならないまま、`opencode` がインストールの完了していない 1.x に置き換わり、コマンドがそのまま使えなくなりました。
- アンインストールが npm や `opencode-v2` でインストールしたバージョンを認識せず、インストールスクリプトが作った `opencode2` エイリアスも残っていました。

現在の CC Switch は、実際のインストール場所から 1.x か 2.x かを判断し、更新の確認、アップグレードコマンド、npm のインストールスクリプトの設定、Node のバージョン要件のすべてで対応するパッケージを使います。アンインストールでは所属する npm パッケージを見つけられ（WSL を含む）、`opencode-v2` も認識し、`opencode2` は確かにインストールスクリプトが作ったものである場合にだけ削除します。新規インストールではこれまでどおり 1.x をインストールし、2 つの系統の間で勝手に切り替えることはありません。Volta でインストールしたものは区別できないため、引き続き 1.x として扱います。

---

### 変更

- **速度統計をより正確に**（[#9952](https://github.com/farion1231/cc-switch/pull/9952)、[#9950](https://github.com/farion1231/cc-switch/issues/9950) をクローズ）：そのまま転送するストリーミングレスポンスでは、プロトコル（Anthropic、OpenAI Responses、OpenAI Chat、Gemini）ごとに本当の最初の出力トークンを識別し、メタデータのイベントを最初のトークンとみなさなくなりました。速度と最初のトークンまでの時間は成功した（2xx）リクエストだけで計算します。10,000 tok/s を超えるものは中継サーバーがバッファリングしてから一度にまとめて返したものとみなして速度に含めず、リクエストの詳細にその理由を表示します。プロバイダー別、モデル別に集計した速度は、引き続き出力トークンの合計を生成時間の合計で割った値です。
- **Claude のセッションログの所要時間を実際にリクエストを送った時点から計算**：リクエストが止まったとき、Claude Code は同じリクエストを再送します。これまでローカルルーティングを使っていない場合、取り込んだ所要時間と最初のトークンまでの時間は、その返信のきっかけになったメッセージから計算していたため、止まっていた時間（十数分になることもよくあります）まで含まれ、推定速度が下がっていました。新しい Claude Code は実際にリクエストを送るたびにその時刻を記録するため、現在はその時点から計算します。古いバージョンのログはこれまでどおりに計算し、取り込み済みの記録は変わりません。
- **使用量統計のアプリの絞り込みをサイドバーと同じ順序に**（[#10006](https://github.com/farion1231/cc-switch/pull/10006)、[#10005](https://github.com/farion1231/cc-switch/issues/10005) をクローズ）：「アプリ」ページでドラッグして変えた順序も反映します。
- **Codex の「公式の Fast ティアを残す」の説明**（[#10000](https://github.com/farion1231/cc-switch/issues/10000) を参照）：カードにモデル一覧がない場合、このスイッチはオンにしても保存されなかったため、現在はロックし、先にモデル一覧に GPT モデルを追加するよう案内します。説明には、Codex のデスクトップ版は ChatGPT にログインしないと Fast を表示しないこと、サードパーティのカードを使うときは設定の「直接切替時に公式ログインを保持」をオンにする（またはルーティングモードを使う）こと、その場合もリクエストはこのカードに送られることも明記しました。CLI 版はログイン不要です（`/fast`）。
- **プラグインページに所属プロジェクトを表示**（[#9963](https://github.com/farion1231/cc-switch/pull/9963)、[#9962](https://github.com/farion1231/cc-switch/issues/9962) をクローズ）：Claude Code の `local` / `project` プラグインは、行の下に所属するプロジェクトのディレクトリを表示し、ディレクトリでも検索できます。複数のプロジェクトにある同名のプラグインを削除した後に、削除できない行が残ることもなくなりました。
- **Linux でシステムのデフォルトのターミナルに対応**（[#9987](https://github.com/farion1231/cc-switch/pull/9987)、[#9986](https://github.com/farion1231/cc-switch/issues/9986) をクローズ）：「ターミナルを開く」で既知のターミナルが見つからない場合に、`x-terminal-emulator` と `xdg-terminal-exec` を順に試すようになりました。優先するターミナルは引き続き最初に試します。
- **Skills ページの Pi 列の説明**（[#9971](https://github.com/farion1231/cc-switch/pull/9971)）：Pi は `~/.agents/skills` も読み込むため、そこにあるスキルはチェックしていなくてもそのまま使える、という説明に変更しました。

---

### 修正

- **直接接続モードで Codex のセッションを公式 ChatGPT に戻すと続けられない**（[#9054](https://github.com/farion1231/cc-switch/issues/9054) を参照）：先に Chat Completions のプロバイダーを使うと、変換された推論アイテムの ID は `rs_<response id>` になります。上流によっては返信 ID がちょうど 32 桁の 16 進数で、公式バックエンドが検索しにいく ID と同じ形になるため、直接接続モードで公式 ChatGPT に戻すと `Item with id 'rs_resp_...' not found` というエラーになり、セッションを続けられませんでした。現在は ID の末尾に連番を付けるため、公式バックエンドがこの ID を検索することはなくなりました。既存のセッションにすでに含まれているアイテムの ID は変わらないため、それらのセッションは直接接続モードでは引き続きエラーになります。新しいセッションを開始してください。
- **macOS で終了するたびにメニューバーのアイコンの位置がリセットされる**（[#6631](https://github.com/farion1231/cc-switch/pull/6631) を参照）：トレイから終了したとき、メインウィンドウを閉じて終了したとき、再起動したときに、CC Switch はまずトレイアイコンを削除していましたが、macOS はこの削除の際に ⌘ キーを押しながらドラッグして決めた位置を消してしまい、Hidden Bar のようなツールのグループ分けも効かなくなっていました。macOS では自分から削除しないようにしました。プロセスが終了すると、システムが自動でアイコンを片付けます。
- **OpenCode 2.4 のセッションでアシスタントの返信が表示されない**（[#9982](https://github.com/farion1231/cc-switch/issues/9982) を参照）：OpenCode 2.4 はアシスタントの返信の各パートを新しい `session_part` テーブルに保存するようになりましたが、セッション管理はこれまで古いテーブルしか読まなかったため、ご自身の質問しか表示されませんでした。現在は 2 つのテーブルを合わせて読み込み、セッションの検索と削除も新しいテーブルを対象にします。
- **`~/.gemini/.env` の引用符付きの値**（[#9928](https://github.com/farion1231/cc-switch/pull/9928)、[#9926](https://github.com/farion1231/cc-switch/issues/9926) をクローズ）：Gemini CLI の公式ドキュメントでも引用符を使って書かれていますが、これまではインポートすると Key とアドレスに引用符と行末のコメントが付いたままになり、ルーティングもそれをそのまま上流に送っていました。現在は Gemini CLI と同じく取り除きます。
- **OpenClaw の設定にブロックコメントがあると壊れる**（[#10002](https://github.com/farion1231/cc-switch/pull/10002)、[#10001](https://github.com/farion1231/cc-switch/issues/10001) をクローズ）：`openclaw.json` に `/* ... */` があると、CC Switch が書き込むたびに末尾の `/` が失われ、ファイルを読めなくなっていました。
- **競合する環境変数を削除すると shell 設定の末尾の改行が失われる**（[#9929](https://github.com/farion1231/cc-switch/pull/9929)、[#9927](https://github.com/farion1231/cc-switch/issues/9927) をクローズ）：その後ファイルの末尾に 1 行追加すると、最後の行とつながってしまっていました。現在は削除した行以外の内容（CRLF の改行や末尾の改行を含む）をそのまま保持します。
- **Vite+ でインストールした Pi のプラグインを認識できない**（[#9976](https://github.com/farion1231/cc-switch/pull/9976)、[#9960](https://github.com/farion1231/cc-switch/issues/9960) を参照）：デスクトップから起動した CC Switch は shell 設定にある `VP_HOME` などの変数を受け取れず、`pi list` が実際には `vp list` として実行されていました。現在はログイン shell から、Vite+ が使ういくつかのディレクトリ変数を補います。
- **Pi 公式インストーラーでインストールしたバージョンで更新をクリックすると、npm でもう 1 つインストールされる**（[#10015](https://github.com/farion1231/cc-switch/pull/10015)、[#10013](https://github.com/farion1231/cc-switch/issues/10013) をクローズ）：現在は Pi 自身の `pi update` を使います。
- **Antigravity のカードでアカウントの切り替えに失敗したとき、反映されていない紐付けをクラウド同期がアップロードすることがある**（[#9978](https://github.com/farion1231/cc-switch/pull/9978)）：WebDAV / S3 は、アカウントの切り替えが完了するかロールバックされるのを待ってからスナップショットを取るようになりました。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（残量の自動取得スイッチ、Skills の説明）、[@allenxu09](https://github.com/allenxu09)（残量の自動取得スイッチ、Pi のインストールとプラグイン、Antigravity のクラウド同期）、[@SnowGlow-aww](https://github.com/SnowGlow-aww)（速度統計）、[@HEOJUNFO](https://github.com/HEOJUNFO)（Gemini の .env、OpenClaw のブロックコメント、shell 設定の改行）、[@jimpablo](https://github.com/jimpablo)（プラグインページのプロジェクトディレクトリ、使用量の絞り込みの順序）、[@liusheng2020](https://github.com/liusheng2020)（Linux のターミナル）の貢献に感謝します。

[@xwil1](https://github.com/xwil1)（[#8727](https://github.com/farion1231/cc-switch/pull/8727) で OpenCode 2 のバージョン確認とアップグレードコマンドの問題を見つけて修正）と [@luantu](https://github.com/luantu)（[#6631](https://github.com/farion1231/cc-switch/pull/6631) で macOS のメニューバーのアイコンの位置が失われる原因を指摘）に特に感謝します。今回の修正はお二人の考え方を引き継いでいます。

問題の報告と再現情報の提供に協力してくださった [@wlc534](https://github.com/wlc534)、[@Duosl](https://github.com/Duosl)、[@crazyi](https://github.com/crazyi)、[@tomorrow1109](https://github.com/tomorrow1109)、[@BWrong](https://github.com/BWrong)、[@lonelyman0108](https://github.com/lonelyman0108)、[@yyw-code](https://github.com/yyw-code) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.42] - 2026-11-25

今回のリリースでは、**GitHub Copilot** のプロバイダーで Copilot の **Auto によるモデル自動選択**を使えるようになりました。Claude、Codex、Claude Desktop のモデル一覧で「GitHub Copilot 自動選択」を選ぶと、会話ごとにどのモデルを使うかを Copilot が決めます。Copilot Free のアカウントでも使えます。

このほか、4.0.41 で発生した問題を修正しました。すべてのアプリのプロバイダーカードに「agy で使用中」と表示され、サブタイトルも Antigravity のアカウントのメールアドレスに置き換わっていました。また、Antigravity の公式カードでアカウントを切り替えるとき、システムのキーチェーンからの最初の読み戻しに失敗しても、切り替え済みのアカウントの紐付けを取り消さなくなりました。

---

### 新機能

#### GitHub Copilot の Auto によるモデル自動選択

（[#9564](https://github.com/farion1231/cc-switch/pull/9564)、[#8197](https://github.com/farion1231/cc-switch/issues/8197) を参照）

Copilot の上流で Auto の利用方法が変わり、これまでのモデル名を省略するやり方は使えなくなりました。現在の CC Switch は、まず Copilot の `/auto` に今回使うモデルを問い合わせ、Copilot から受け取ったセッショントークンを付けてそのモデルにリクエストを送ります。

- **使い方**：Copilot プロバイダーのフォームで「モデル一覧を取得」を押すと、アカウントが Auto に対応している場合は一覧に「GitHub Copilot 自動選択」（モデル ID `copilot-fusion-auto`）が加わるので、それを選びます。Claude Code、Codex、Claude Desktop のいずれでも選べます。Claude Desktop では 1 つの枠だけにこれを入れ、ほかの枠にはこれまでどおり具体的なモデルを入れることもできます。
- **Copilot Free でも使える**：Free アカウントのモデル一覧には Auto に対応しているかどうかが記載されていないため、CC Switch がそのアカウントに代わって `/auto` に 1 回だけ問い合わせ（モデルを選ばせるだけで、会話は送りません）、モデルを選べた場合に Auto の選択肢を表示します。
- **同じ会話ではなるべく同じモデルを使う**：Copilot が選んだモデルは、認可の有効期間中は引き続き使います。30 分を超えてアイドル状態だったとき、認可の期限が切れたとき、アカウントが変わったとき、またはコンテキストの圧縮に成功した後は、改めて問い合わせるため、別のモデルに変わることがあります。
- **モデルを選べないとき**：Copilot が拒否した場合や、選ばれたモデルが現在のプロトコルで使えない場合は、リクエストはエラーになり、フェイルオーバーをオンにしていれば次のプロバイダーに切り替わります。固定のモデルを選んだリクエストはこれまでと変わりません。

ローカルルーティングをオンにする必要があります。詳しくはユーザーマニュアルの [GitHub Copilot Auto](/ja/docs?section=providers&item=add#github-copilot-auto) をご覧ください。

---

### 修正

- **すべてのプロバイダーカードに「agy で使用中」と表示される**（[#9975](https://github.com/farion1231/cc-switch/pull/9975)、[#9981](https://github.com/farion1231/cc-switch/issues/9981) をクローズ）：4.0.41 では、Antigravity のページや「アカウント」ページを一度開くと、ほかのアプリのカードや Antigravity の中継カードにも「agy で使用中」の緑色のラベルが表示され、サブタイトルが Antigravity のアカウントのメールアドレスに置き換わっていました。現在は Antigravity の公式カードにだけアカウントを表示します。
- **Antigravity の公式カードでアカウントを切り替えた後に紐付けが取り消される**（[#9979](https://github.com/farion1231/cc-switch/pull/9979)）：システムのキーチェーンが新しいログインを書き込んだのに最初の読み戻しでエラーを返すことがあり、そのとき CC Switch はカードのアカウントの紐付けを取り消していましたが、実際には agy はすでに新しいアカウントに切り替わっていました。現在はもう一度読み直し、それでも読めない場合は、ログインは書き込み済みであることを伝え、まず「アカウント」ページで現在どのアカウントでログインしているかを確認してから再試行するよう案内します。

---

### 謝辞

[@Railgun-wiki](https://github.com/Railgun-wiki)（Copilot Auto）、[@allenxu09](https://github.com/allenxu09)（Copilot Auto、Antigravity のカードの修正）の貢献に感謝します。

問題を報告してくださった [@wan-zhao](https://github.com/wan-zhao) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.41] - 2026-11-25

今回のリリースでは **CodeBuddy** に対応しました（Tencent の CLI 版とデスクトップ版は同じ設定を共有しています）。カスタムモデル、MCP、Skills、プロンプト、セッション、使用量を管理でき、「アカウント」ページに複数の公式アカウントを取り込んで、プラン、クレジット、有効期限を確認しながらいつでも切り替えられます。**Copilot CLI** のプロバイダーをワンクリックで VS Code の Copilot 拡張機能に同期できるようになりました。**Grok 公式カード**にはサブスクリプションのプランが表示されます。

このほか、Claude のネイティブ転送で上流への接続を再利用するようにし、メインウィンドウとトレイパネルの起動時に読み込むコードを減らし、バックグラウンドのリクエストやプロバイダーの接続チェックが失敗したときに理由を表示するようにしました。また、データベースファイルの権限、バックアップのファイル名、CONNECT プロキシ、ワンクリックインポートのリンクのセキュリティチェックを強化しました。さらに、Codex を Opus / Sonnet 5.5 にルーティングするとツール呼び出しの後に「requires adaptive thinking」になる問題、Gemini Native でツール呼び出しの履歴が長くなると 400 になる問題、古いリクエストのフェイルオーバーの結果が手動で選んだルートを上書きする問題、Antigravity のカードに紐付けたアカウントが「アカウント」ページと同期しない問題、Codex のフォークしたセッションの使用量がいつまでも集計されない問題、Pi のプラグインが pnpm として扱われる問題、Windows で Hermes のインストールが 2 か所表示される問題、macOS で更新後に Dock のアイコンが 1 つ増える問題などを修正しました。

---

### 新機能

#### CodeBuddy

CodeBuddy を追加しました（[#8758](https://github.com/farion1231/cc-switch/pull/8758)）。CodeBuddy のデスクトップ版と CLI は同じ設定ファイルを読むため、画面上ではまとめて CodeBuddy と呼びます。Kimi Code や WorkBuddy と同じく共存型で、複数のモデルを同時に追加できます。

- **カスタムモデル**：各カードは `~/.codebuddy/models.json` の 1 つのモデルで、カードの ID がそのまま上流に送るモデル名になります。保存後は変更できず、「複製」もありません。アドレスからモデル一覧を取得でき、モデルを選ぶとトークン上限と機能が自動で入力されます。ファイル内のほかのモデルや、ご自身で追加したフィールドはすべて保持します。コメントや末尾のカンマがあるファイルは書き換えません。`settings.json` でデフォルトに設定されているモデルは削除できません。DeepSeek、Xiaomi MiMo、LongCat のプリセットを追加しました。
- **MCP、Skills、プロンプト**：MCP は CodeBuddy が実際に読むユーザーレベルのファイル 1 つに書き込み、ご自身のサーバーは保持します。CC Switch で有効にしたサーバーは CodeBuddy の無効リストから外します。Skills は `~/.codebuddy/skills` に同期し、CC Switch がインストールしたものでないスキルは削除しません。プロンプトは `CODEBUDDY.md` に書き込みます。
- **セッションと使用量**：セッション一覧で CodeBuddy のセッションを表示し、ターミナルで再開できます（CC Switch から削除することはできません）。使用量統計にはメインセッションとサブエージェントの使用量を取り込み、サブエージェントの使用量は親のセッションに計上します。
- **公式アカウント**：「アカウント」ページに現在ログインしている CodeBuddy アカウントを取り込むか、ターミナルで新しいアカウントにログインできます。CodeBuddy がすでにログインしている場合は、まず確認してから CodeBuddy にログイン画面を表示させ、ログインをキャンセルすると元のアカウントに戻します。「CodeBuddy 公式ログイン」カードを追加しました。アカウントを 1 つ紐付け、「追加」を押すとそのアカウントに切り替わります。「アカウント」ページのアカウントの「…」メニューからも切り替えられます。アカウントの行とカードには、プラン、今期のクレジット、有効期限を表示します。アカウントのコピーはこのマシンにだけ保存され、同期の対象にはなりません。
- **「アプリ」ページ**：CodeBuddy CLI のインストール、更新、アンインストールができます。

#### Copilot CLI を VS Code Copilot 拡張機能に同期

「設定 → アプリ設定 → Copilot CLI」で「VS Code Copilot 拡張機能に適用」をオンにすると（[#9435](https://github.com/farion1231/cc-switch/pull/9435)、[#9433](https://github.com/farion1231/cc-switch/issues/9433) をクローズ）、Copilot CLI に追加したプロバイダーとモデルが VS Code Copilot 拡張機能のモデル設定に書き込まれ、それぞれのモデル一覧から選んで使えます。

- VS Code の正式版と Insiders のデフォルトプロファイルと名前付きプロファイルを自動で見つけ、すべてに同期します。その後、CC Switch で Copilot CLI のプロバイダーを追加、編集、削除すると自動で更新されます。
- 変更するのは CC Switch が書き込んだグループだけで、ほかの設定やコメントはすべて保持します。最初に変更する前に、同じ場所にバックアップを 1 つ残します。スイッチをオフにすると、このグループを削除します。
- 同期に失敗しても Copilot CLI 側の保存はそのまま反映され、通知に理由を表示して「再試行」を提供します。
- WebSocket や `apiVersion` 付きの Azure デプロイなど、一部の設定にはまだ対応していません。その場合は理由を表示します。

#### Grok 公式カードにサブスクリプションのプランを表示

Grok Build の公式カードで、アカウントの後ろにサブスクリプションのプランを表示します。例：`SuperGrok Heavy`（[#9923](https://github.com/farion1231/cc-switch/pull/9923)）。xAI アカウントを紐付けたカードでも「利用状況を設定」から自動更新の間隔を設定できます。使用量の照会をオフにすると、サブスクリプションのプランも一緒に非表示になります。

---

### 変更

- **Claude のネイティブ転送で上流への接続を再利用**（[#9914](https://github.com/farion1231/cc-switch/pull/9914)、[#9913](https://github.com/farion1231/cc-switch/issues/9913) をクローズ）：ローカルルーティングが Claude のリクエストをそのまま転送するとき、毎回上流への接続を張り直さなくなりました。直接接続でもプロキシ経由でも接続を再利用します。再利用した古い接続で失敗したときは、自動で新しい接続に切り替えて再送します。プロキシ経由の場合は、まだデータを何も受け取っていないときだけ新しい接続に切り替えます。
- **起動を軽量化**（[#9918](https://github.com/farion1231/cc-switch/pull/9918)、[#9920](https://github.com/farion1231/cc-switch/pull/9920)）：画面の言語パックは使用中の言語だけを読み込むようにしました。トレイパネルの「使用量」タブは切り替えたときに初めて読み込み、パネルを閉じている間はバックグラウンドの更新を止めます。トレイパネルの起動時に読み込むコードは約 3.5 MB から約 0.5 MB に減りました。バックエンドでは使用量の中央値を計算するときのメモリ確保を減らし、使わないネットワーククライアントを先に作成しないようにしました。
- **ネットワークの失敗時に理由を表示**（[#9911](https://github.com/farion1231/cc-switch/issues/9911) を参照）：起動時のバックグラウンドのリクエストが失敗すると、どのリクエストかを一度だけ通知します。アップデートの確認では dl.ccswitch.io / github.com にアクセスしていること、models.dev の同期では使用料金の計算に使う料金を取得するためであることを説明し、通知から「今後表示しない」を選ぶか、自動同期をそのままオフにできます。プロバイダーの接続チェックに失敗したときは、ファイアウォールによるブロック、ポートでサービスが動いていない、タイムアウト、DNS エラー、TLS エラーを区別し、それぞれに合ったアドバイスを表示します。
- **折りたたんだサイドバーを細く**（[#9941](https://github.com/farion1231/cc-switch/pull/9941)）：サイドバーを折りたたんだときの幅と、選択中の項目のハイライトを細くしました。表示密度が「標準」のときは「コンパクト」より少し広くなります。アイコンの大きさは変わりません。

---

### セキュリティ

- **データベース、バックアップ、プロキシ、ワンクリックインポートのリンク**（[#9835](https://github.com/farion1231/cc-switch/pull/9835)）：macOS / Linux では、エクスポートした SQL ファイルと `cc-switch.db` を現在のユーザーだけが読み書きできるようにしました。バックアップの復元、名前の変更、削除では、単一の `.db` ファイル名だけを受け付けます。HTTP プロキシ（CONNECT）経由で上流に接続するとき、プロキシのアドレスでエスケープされたユーザー名とパスワードを元に戻してから送信し（特殊文字を含むと 407 になる問題を修正）、プロキシが返すレスポンスヘッダーのサイズを制限します。ワンクリックインポートのリンクのリスクチェックでは、悪用されうる環境変数をより多く検出し、`node -e`、`python -c` のようにコードを直接実行するコマンドも警告します。

---

### 修正

- **Codex を Opus / Sonnet 5.5 にルーティングするとツール呼び出しの後に 400 になる**（[#9943](https://github.com/farion1231/cc-switch/issues/9943) を参照）：Codex がローカルルーティング経由で Anthropic API の Opus 5.5 または Sonnet 5.5 を使うと、ツール呼び出し以降のターンが毎回「requires adaptive thinking」になっていました。この 2 つのモデルは思考をオフにできないため、この場合は適応型思考を送るようにしました。Codex で `none` に設定した思考の強さは `low` として送ります。ほかのモデルのリクエストは変わりません。
- **Gemini Native でツール呼び出しの履歴が長くなると 400 になる**（[#9009](https://github.com/farion1231/cc-switch/pull/9009)）：会話が 64 ターンを超えると、古いツール呼び出しの署名が失われ、別の呼び出しと誤って対応付けられて Gemini に拒否されることがありました。現在は署名を別に、より長くキャッシュし、呼び出し ID で正確に対応付けます。どうしても署名を取り戻せない場合は、Gemini 3 以降に限り Google のドキュメントにある互換用のマーカーを使います。
- **古いリクエストのフェイルオーバーの結果が手動で選んだルートを上書きする**（[#9946](https://github.com/farion1231/cc-switch/pull/9946)、[#9944](https://github.com/farion1231/cc-switch/issues/9944) をクローズ）：手動でルートを切り替えたり自動フェイルオーバーをオフにしたりした後、まだ処理中の古いリクエストがルートを予備のプロバイダーに戻すことはなくなり、使用中のプロバイダーとして表示されることもなくなりました。
- **Antigravity のカードに紐付けたアカウントが「アカウント」ページと同期しない**（[#9945](https://github.com/farion1231/cc-switch/pull/9945)）：Antigravity の公式カードでアカウントを紐付けたり変更したりして保存すると、「アカウント」ページを通じて agy のログインを切り替え、切り替えに失敗した場合は保存しません。カード、アカウントの選択欄、「アカウント」ページには同じ現在のアカウントが表示されます。カードを複製してもアカウントは切り替わりません。
- **Codex のフォークしたセッションの使用量がいつまでも集計されない**（[#9638](https://github.com/farion1231/cc-switch/pull/9638)、[#9637](https://github.com/farion1231/cc-switch/issues/9637) をクローズ）：アイドル状態のセッションからフォークした旧バージョンの Codex セッションは、コピーされた履歴が親セッションのものであることを確認できた時点で使用量を取り込みます。判断できないものはこれまでどおり保留します。
- **グローバルプロキシの設定が半分しか反映されない**（[#9930](https://github.com/farion1231/cc-switch/pull/9930)）：グローバルプロキシを続けて 2 回保存すると、一部のリクエストがもう一方の保存時のプロキシ設定を使うことがありました。現在はプロキシのアドレスとネットワーククライアントをまとめて一度に置き換えます。
- **Pi のプラグインが pnpm として扱われる**（[#9964](https://github.com/farion1231/cc-switch/pull/9964)、[#9960](https://github.com/farion1231/cc-switch/issues/9960) を参照）：システムで見つかった `pi` が実際には pnpm だった場合、「プラグイン」画面に 0 個と表示され、「見つける」でインストールを押すと `~/.pi/agent` に npm パッケージがインストールされていました。現在は Pi の出力と判別できない場合はそのままエラーにします。あわせてツールのパスの判定も修正しました。pnpm、mise、volta のようなショートカット経由でインストールしたツールを誤認せず、ターミナルの起動スクリプトが出力したパスをツールの場所と見なすこともなく、macOS / Linux では pnpm のグローバルインストール先も探します。
- **Windows で Hermes のインストールが 2 か所表示される**（[#9931](https://github.com/farion1231/cc-switch/issues/9931) を参照）：同じフォルダーにある `hermes.cmd` と `hermes.exe` は 1 か所として表示し、Windows が実際に実行するほうを採用します。
- **macOS で更新後に Dock のアイコンが 1 つ増える**（[#9910](https://github.com/farion1231/cc-switch/pull/9910)、[#8329](https://github.com/farion1231/cc-switch/issues/8329) をクローズ）：アプリ内の更新や設定ディレクトリの変更の後に再起動するとき、古いプロセスが完全に終了するのを待ってから新しいプロセスを起動し、Dock に固定したアイコンをそのまま使います。
- **SQL のインポート後に同期が失敗しても成功と表示される**（[#9541](https://github.com/farion1231/cc-switch/pull/9541)、[#9536](https://github.com/farion1231/cc-switch/issues/9536) をクローズ）：インポート後にプロンプト、料金、設定の同期に失敗した場合は、それぞれに対応する警告を表示します。
- **クラウド同期後に Skills のスクリプトを実行できない**（[#9539](https://github.com/farion1231/cc-switch/pull/9539)、[#9534](https://github.com/farion1231/cc-switch/issues/9534) をクローズ）：WebDAV / S3 で同期した Skills は、スクリプトの実行権限を保持します。
- **設定を再び開くと読み込みアイコンが一瞬表示される**（[#9908](https://github.com/farion1231/cc-switch/pull/9908)、[#9907](https://github.com/farion1231/cc-switch/issues/9907) をクローズ）：キャッシュがある場合は設定の内容をすぐに表示します。
- **使用量ヒートマップの先頭の月が重なる**（[#9917](https://github.com/farion1231/cc-switch/issues/9917) を参照）：先頭で 1〜2 列しか残っていない月には月名を表示しないようにし、次の月と重ならなくなりました。
- **「アカウント」ページでクォータを更新するとプログレスバーが左右に揺れる**：更新中はアイコンを回すだけで文字を変えないため、その列の幅が変わりません。
- **WorkBuddy のクォータを手動で更新しても反応しない**：WorkBuddy が起動していない場合や、ログインしているのがこのアカウントでない場合は前回の結果しか取得できないため、その理由を表示するようにしました。

---

### アップグレード時の注意

- **データベースのバージョンが 27 から 28 に上がります**。MCP と Skills に CodeBuddy のスイッチを追加するためです。アップグレード前にデータベースは自動でバックアップされます。アップグレード後に旧バージョンに戻すと、旧バージョンではデータベースのバージョンが新しすぎると表示され、開けません。
- macOS で旧バージョンから 4.0.41 に更新するときの再起動は旧バージョンが行うため、Dock のアイコンが 1 つ増えることがあります。それ以降の更新と再起動では起きません。

---

### 謝辞

[@Owlbay](https://github.com/Owlbay)（CodeBuddy）、[@Arcueid77](https://github.com/Arcueid77)（Copilot CLI の VS Code への同期）、[@funkpopo](https://github.com/funkpopo)（Grok のサブスクリプションのプラン、CodeBuddy、折りたたんだサイドバーの幅）、[@wlndysky](https://github.com/wlndysky)（上流への接続の再利用、フェイルオーバー）、[@ZhenWang-BIT](https://github.com/ZhenWang-BIT)（起動とメモリの最適化）、[@YUZHEthefool](https://github.com/YUZHEthefool)（セキュリティの強化）、[@kannafay](https://github.com/kannafay)（Gemini の署名）、[@MarioJames](https://github.com/MarioJames)（Antigravity のアカウントの同期）、[@Thymos2027](https://github.com/Thymos2027)（Codex のフォークしたセッションの使用量）、[@allenxu09](https://github.com/allenxu09)（グローバルプロキシ、Pi のプラグイン、Dock のアイコン、CodeBuddy、テストの整理）、[@HaiYangBG1](https://github.com/HaiYangBG1)（SQL のインポートの通知、Skills のスクリプトの権限）、[@fuyundev](https://github.com/fuyundev)（設定ページの読み込み）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@larkzhang](https://github.com/larkzhang)、[@BWrong](https://github.com/BWrong)、[@liy-admin](https://github.com/liy-admin)、[@August-xiaoY226](https://github.com/August-xiaoY226)、[@zhmmartin](https://github.com/zhmmartin)、[@bigorange666888-ux](https://github.com/bigorange666888-ux) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.40] - 2026-11-23

今回のリリースでは、**Grok Build の公式カードに「アカウント」ページの xAI アカウントを紐付けられる**ようになり、Claude や Codex の公式カードと同じように複数の Grok アカウントを切り替えられます。**プラグイン画面**が Antigravity CLI に対応しました。**使用量統計**のプロバイダー別とモデル別の一覧にキャッシュヒット率が加わりました。**Xiaomi MiMo** の残高と Token Plan のクォータ照会を内蔵しました。「アカウント」ページのアカウントカードは、サイドバーのアプリの並び順と非表示の設定に従います。

このほか、ワンクリックインポートのリンクによる MCP のインポート、使用量スクリプト、SQL のインポート、ループバック以外の待ち受けアドレスのセキュリティチェックを強化し、データベース、ローカルルーティング、使用量の同期、セッション検索、「アプリ」ページを高速化しました。また、Kimi Code Desktop のメインエージェントの使用量が集計されない問題、4.0.38 から Antigravity の出力速度が実際より高く表示される問題、T3 Code や単独で実行した ACP の Antigravity セッションが表示されない問題、Mistral 公式 API で思考を有効にすると応答が空になる問題、Kimi のネイティブ Responses で画像を見るツールを並列に呼び出した後ずっと 400 になる問題、WorkBuddy の企業アカウントのクレジットが使い切ったと表示される問題、トレイに xAI のクォータが表示されず公式アカウントがサイトのドメインとして表示される問題、Skills ページの「見つける」に同じスキルが重複して表示される問題、「アプリ」ページがバージョンチェックの完了までインストール状態を表示しない問題などを修正しました。

---

### 新機能

#### Grok 公式カードに xAI アカウントを紐付け

Grok Build の Grok Official フォームに「ログイン方法」が追加されました（[#9321](https://github.com/farion1231/cc-switch/pull/9321)、[#8599](https://github.com/farion1231/cc-switch/issues/8599) をクローズ）。「アカウント」ページの xAI アカウントを選ぶか、「xAI アカウントを追加・管理」、または「Grok CLI のログインに従う」を選べます。使い方は Claude や Codex の公式カードと同じです。

- 紐付けたアカウントごとに別のカードになり、カード名にアカウントが付きます。カードはいくつでも追加できます。アカウントを紐付けないカードは、これまでどおりの固定のカードです。
- アカウントを紐付けたカードに切り替えると、CC Switch はまずそのアカウントのログインを更新してから、Grok CLI の `~/.grok/auth.json` に書き込みます。ファイルのほかの内容は変更しません。Grok CLI がすでにそのアカウントでログインしている場合は書き込みません。ネットワークが一時的に失敗したときはしばらくしてから再試行するよう表示し、アカウントが本当に無効になっている場合だけ「アカウント」ページで再ログインするよう表示します。
- アカウントを切り替える前に、Grok CLI で現在ログインしているアカウントを「アカウント」ページに取り込みます。「Grok CLI のログインに従う」カードに戻すと、初めて切り替える前のアカウントに戻ります。
- 「アカウント」ページでアカウントを削除したとき、Grok CLI が使っているのが CC Switch がそのアカウントのために書き込んだログインであれば、元のログインに戻します。元のアカウントもなくなっている場合はログアウトします。
- アカウントを紐付けたカードは、カード、使用量、トレイのクォータをすべてそのアカウントで照会します。アカウントを紐付けていないカードは、Grok CLI のログインの期限が切れているとき、「アカウント」ページにある同じユーザーのアカウントでクォータを照会します。

#### Antigravity CLI のプラグイン

「プラグイン」画面が Antigravity CLI に対応しました（[#9882](https://github.com/farion1231/cc-switch/pull/9882)、[#9885](https://github.com/farion1231/cc-switch/pull/9885)）。ほかのアプリと同じく `agy` 自身のコマンドラインを呼び出し、「見つける」で公式とパートナーのマーケットプレイスのプラグインを閲覧して、インストール、有効化、無効化、アンインストール、更新ができます。

- 更新の前にマーケットプレイスのバージョン番号を比較し、すでに最新なら再インストールしません。
- プラグインが実行中の Antigravity セッションやバックグラウンドサービスで使用中のときは、それらを閉じてから再試行するよう表示します。
- 旧バージョンの Antigravity アプリがインストールしたプラグインは数字の名前のフォルダーにあり、CC Switch では更新できないため、アンインストールしてから「見つける」で再インストールするよう表示します。

#### 使用量統計：プロバイダー別・モデル別のキャッシュヒット率

使用量統計の「プロバイダー」と「モデル」の一覧で、「トークン」の後ろに「ヒット率」の列が加わり、どのプロバイダー、どのモデルでキャッシュが効いていないかがわかります。計算方法はリクエストログのヒット率と同じ（キャッシュヒット ÷ キャッシュ可能な入力）で、各行のキャッシュヒットとキャッシュ可能な入力を合計すると上部の合計と一致します。キャッシュ可能な入力がない行は「—」と表示します。

#### Xiaomi MiMo の残高と Token Plan のクォータ

Xiaomi MiMo のプロバイダーに 2 種類の公式の照会を内蔵しました（[#9404](https://github.com/farion1231/cc-switch/issues/9404) をクローズ）。コンソールの Cookie を取得する使用量スクリプトに頼る必要はなくなりました：

- Token Plan（`tp-` で始まるキー）：使用量と合計クォータ、今期の終了日時を表示します。
- 残高（`sk-` で始まるキー）：利用可能な残高（凍結分を除く）を表示します。残高が 0 でもキーが無効とは判定しません。

#### 「アカウント」ページのカードがサイドバーのアプリに従う

「アカウント」ページのアカウントカードは、「アプリ」ページでドラッグしたアプリの順に並びます。そのアカウントを使うアプリがすべて非表示になっている場合だけカードを非表示にします（Copilot、ChatGPT、xAI のアカウントは Claude Code などのアプリのプロバイダーでも使われます）。プロバイダーフォームから移動してきたカードは常に表示されます。

#### 新しいプリセット

StringAI を追加しました。

---

### 変更

- **データベースとローカルルーティングを高速化**（[#9820](https://github.com/farion1231/cc-switch/pull/9820)、[#9821](https://github.com/farion1231/cc-switch/pull/9821)）：メインデータベースを WAL モードにし、ルーティングがリクエストごとに読む設定、ルート、料金、フェイルオーバーキューをキャッシュから読むようにしました。ルーティングのデータベース処理は別のスレッドで実行し、リクエストを処理するスレッドを占有しないようにしました。リクエストを転送するときに会話内容のコピーを 1 回減らし、書き換えていないリクエストではプライバシーフィルターを重ねて実行しないようにしました。
- **使用量の同期を高速化**（[#9817](https://github.com/farion1231/cc-switch/pull/9817)、[#9818](https://github.com/farion1231/cc-switch/pull/9818)）：各アプリのセッションログを並列にスキャンします。使用量スクリプトは別のスレッドで実行され、ほかのリクエストを遅くしなくなりました。
- **セッション内容の検索を高速化**（[#9827](https://github.com/farion1231/cc-switch/pull/9827)、[#9896](https://github.com/farion1231/cc-switch/pull/9896)）：1〜2 文字の検索で本文全体をスキャンしなくなりました。入力を続けると、前回の終わっていない検索はキャンセルされます。検索インデックスの形式が変わったため、アップグレード後の最初の検索でインデックスを再構築します。
- **「アプリ」ページの表示を高速化**（[#9418](https://github.com/farion1231/cc-switch/pull/9418)、[#9886](https://github.com/farion1231/cc-switch/pull/9886)、[#9884](https://github.com/farion1231/cc-switch/issues/9884) をクローズ）：各ツールのバージョンチェックを待たずに、まずこのマシンのインストールパスから「インストール済み」/「未インストール」のグループを表示します。各ツールのバージョンは同時にチェックし、終わったものから順に表示します。

---

### セキュリティ

- **ワンクリックインポートのリンクによる MCP のインポート**（[#9831](https://github.com/farion1231/cc-switch/pull/9831)）：確認ダイアログに MCP サーバーのすべてのフィールド（作業ディレクトリ、リクエストヘッダーなどを含む）を表示し、危険度の高いフィールドは赤で警告します。このマシンの環境変数を読み取る、補助コマンドを実行する、作業ディレクトリをネットワーク共有のパスに向ける、またはアドレスが http / https 以外の設定は、インポートを拒否します。
- **使用量スクリプト**（[#9829](https://github.com/farion1231/cc-switch/pull/9829)）：スクリプトが送るリクエストはリダイレクトに従わなくなり、CC Switch 自身のルーティングのポートには送れず、レスポンスは最大 2 MiB まで読み取ります。スクリプトに入れるキーやアドレスなどの変数は正しくエスケープされます。ワンクリックインポートのリンクに含まれる使用量照会のアドレスもチェックし、プライベートネットワークやこのマシンのアドレスの場合は確認ダイアログで警告します。
- **SQL のインポート**（[#9832](https://github.com/farion1231/cc-switch/pull/9832)）：SQL バックアップや WebDAV / S3 の同期スナップショットをインポートするとき、トリガーとビューは作成できず、ファイルは最大 512 MiB で、実行が 30 秒を超えると中止します。
- **ループバック以外の待ち受けアドレスでの Host チェック**（[#9833](https://github.com/farion1231/cc-switch/pull/9833)）：ルーティングサービスが `0.0.0.0` / `::` で待ち受けているとき、このマシンからのリクエストも DNS リバインディング対策の Host チェックを通る必要があります。

---

### 修正

- **Kimi Code Desktop のメインエージェントの使用量が集計されない**（[#9505](https://github.com/farion1231/cc-switch/pull/9505)、[#9498](https://github.com/farion1231/cc-switch/issues/9498) を参照）：Kimi Code Desktop 1.3.5 でセッションログの形式が変わり、メインエージェントの使用量が飛ばされ、サブエージェントのモデルが `unknown` と表示されていました。現在は両方の形式を読み取れ、重複して数えることもありません。アップグレード後に古いログを一度スキャンし直し、これまで漏れていた使用量とモデルを補います。
- **Antigravity の出力速度が実際より高く表示される**（[#9858](https://github.com/farion1231/cc-switch/pull/9858)）：4.0.38 から、思考に時間がかかったリクエストで数万 tok/s と表示されることがありました。Antigravity の出力トークンには隠れた思考が含まれ、最初のトークンまでの時間にも思考の時間が含まれるため、全体の所要時間で計算する方式に戻しました。
- **T3 Code と単独で実行した ACP の Antigravity セッションが表示されない**（[#9857](https://github.com/farion1231/cc-switch/pull/9857)、[#9838](https://github.com/farion1231/cc-switch/issues/9838) を参照）：これらのセッションがセッション一覧と使用量統計に表示されるようになりました。使える再開コマンドはなく、CC Switch から削除することもできません。T3 Code が質問の外側に付け加える説明は取り除き、タイトルには元の質問を表示します。
- **Mistral 公式 API で思考を有効にすると応答が空になる**（[#9902](https://github.com/farion1231/cc-switch/issues/9902) を参照）：思考を有効にした Mistral 公式 API（Mistral が提供するサードパーティのモデルを含む）は、応答を思考と本文の 2 種類のチャンクに分けて返すため、ローカルルーティングが読み取れず、応答が空になるか思考過程が表示されませんでした。現在は両方のチャンクを順番どおりに読み取ります。上流に送るリクエストは変わりません。
- **Kimi のネイティブ Responses で画像を見るツールを並列に呼び出した後、ずっと 400 になる**（[#8825](https://github.com/farion1231/cc-switch/pull/8825)、[#7504](https://github.com/farion1231/cc-switch/issues/7504) を参照）：Codex Desktop は並列ツール呼び出しの結果の間に通知を挿入しますが、Kimi のように厳格なネイティブ Responses の上流は呼び出しの直後にない結果を捨ててしまうため、そのセッションではそれ以降のターンが毎回 400 になっていました。現在はまずこの呼び出しの結果をまとめて並べ、挿入された通知はその後ろに置きます。
- **WorkBuddy の企業アカウントのクレジットが使い切ったと表示される**（[#9694](https://github.com/farion1231/cc-switch/issues/9694) を参照）：企業アカウントでは企業の使用量を照会し、合計クォータ、使用量、有効期限を表示します。無制限の場合は「無制限、使用 N」と表示し、クォータを取得できないときは「使い切りました（全 0）」ではなく照会の失敗として表示します。
- **トレイに xAI のクォータが表示されない**（[#9899](https://github.com/farion1231/cc-switch/issues/9899) を参照）：Codex と Claude Code の xAI OAuth プロバイダー（Codex の集約のメンバーを含む）も、トレイで紐付けた xAI アカウントのクォータを表示します。紐付けていない場合は「アカウント」ページのデフォルトアカウントを使い、メイン画面のカードと同じになります。
- **トレイで公式アカウントがサイトのドメインとして表示される**（[#9863](https://github.com/farion1231/cc-switch/pull/9863)）：管理アカウントを紐付けた Codex 公式カード、および Codex OAuth、GitHub Copilot、xAI OAuth のカードでは、トレイのサブタイトルにログインしているアカウントを表示します（手動のメモを優先）。メイン画面の xAI OAuth カードにもアカウントを表示します。「アカウント」ページでログイン、デフォルトアカウントの切り替え、削除、ログアウトをすると、トレイも更新されます。
- **Skills ページの「見つける」に同じスキルが重複して表示される**：同じリポジトリ内で末端のフォルダー名が同じ 2 つのスキルは同じフォルダーにインストールされるため、「見つける」でこれまで 2 行に分かれて表示されていました。現在はリポジトリのルートに最も近いものだけを表示します。
- **OpenCode Desktop に同梱の CLI に npm でのアップグレードを案内する**（[#9099](https://github.com/farion1231/cc-switch/pull/9099)）：この CLI のインストール元を OpenCode Desktop と表示し、Desktop アプリと一緒に更新されることを説明します。「すべて更新」の対象にも含めません。単体でインストールした OpenCode はこれまでどおりアップグレードできます。
- **64 MiB の上限に近いストリーミングイベントが誤って飛ばされる**（[#9867](https://github.com/farion1231/cc-switch/pull/9867)）：4.0.39 で追加したバッファーの上限をイベント単位で判定するようにしたため、上限に近い正常なイベントが同じチャンク内の次のイベントと一緒に捨てられることはなくなりました。

---

### アップグレード時の注意

- ルーティングサービスが `0.0.0.0` / `::` で待ち受けていて、このマシンからカスタムのホスト名（`.local`、`.internal`、`.localhost` で終わらないもの）でルーティングにアクセスしている場合、アップグレード後は 403 になります。設定の「ローカルルーティング」にある「接続先アドレス」にそのホスト名を入力してください（このアドレスは各クライアントの設定にも書き込まれます）。LAN、WSL、Docker 内のほかのデバイスには影響しません。
- セッション内容の検索インデックスはアップグレード後の最初の検索で再構築されるため、セッションが多い場合は最初の検索に少し時間がかかります。

---

### 謝辞

[@Owlbay](https://github.com/Owlbay)（Grok 公式カードへの xAI アカウントの紐付け）、[@funkpopo](https://github.com/funkpopo)（Antigravity のプラグイン、「アプリ」ページのバージョンチェックの高速化、CI の高速化、ルーティングの Host チェック）、[@YUZHEthefool](https://github.com/YUZHEthefool)（セキュリティの強化、データベースとルーティングの高速化、使用量の同期の高速化、セッション検索の高速化、トレイのアカウントのサブタイトル）、[@Chenning-Tao](https://github.com/Chenning-Tao)（Kimi Code Desktop の使用量）、[@ZhenWang-BIT](https://github.com/ZhenWang-BIT)（Antigravity の出力速度、T3 Code のセッション）、[@Fansway](https://github.com/Fansway)（Kimi の並列ツール呼び出し）、[@teddyli18000](https://github.com/teddyli18000)（OpenCode Desktop の CLI のアップグレード）、[@wlndysky](https://github.com/wlndysky)（「アプリ」ページのコールドスタート）、[@allenxu09](https://github.com/allenxu09)（トレイのアカウントのサブタイトル、レビューでの修正）、[@HaiYangBG1](https://github.com/HaiYangBG1)（ストリーミングのバッファー上限、コード整理）、[@SaladDay](https://github.com/SaladDay)（テストとコードの整理）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@yzw7489757](https://github.com/yzw7489757)、[@Fonsi479](https://github.com/Fonsi479)、[@spy123-1](https://github.com/spy123-1)、[@Xavier9896](https://github.com/Xavier9896)、[@PorkneckRon](https://github.com/PorkneckRon)、[@wintervault](https://github.com/wintervault)、[@cxhzzb](https://github.com/cxhzzb) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.39] - 2026-11-22

今回のリリースは修正が中心です。**API キー入力欄**にコピーボタンが付きました。**バックアップ**に合計サイズの上限を設定でき、超えると古いものから削除されます。Claude Code が Codex OAuth 経由で **GPT-6.2 Sol / Astra** を使うとき、システムプロンプトのキャッシュヒット率が大きく上がりました。

このほか、Claude Code と Claude Desktop のネイティブプロバイダーで上流が出力しないまま止まったとき、フェイルオーバーまで最大 600 秒待たされる問題、非常に長いストリーミング応答で使用量とログの収集に使うメモリが増え続ける問題、ワンクリックインポートのリンクで設定のマージに失敗しても確認ダイアログが開く問題、Codex デスクトップ版だけが入っているとプラグイン画面で Codex が未インストールと表示される問題、プラグイン画面がインストールされていないアプリの空の設定フォルダーを作る問題、OpenCode Go の DeepSeek V4.1 Flash に `max` の思考レベルがない問題、すばやくクリックするとポップオーバーやドロップダウンメニューがちらつく問題などを修正しました。

---

### 新機能

#### API キーをワンクリックでコピー

プロバイダーフォームの API キー入力欄にコピーボタンが付きました（[#9232](https://github.com/farion1231/cc-switch/pull/9232)）。前後の空白を除いたキーをコピーし、成功しても失敗しても通知が出ます。入力欄が空のときや編集できないときは表示されません。

#### バックアップの合計サイズ上限

バックアップ設定に「バックアップ合計サイズ上限」が追加されました（[#9011](https://github.com/farion1231/cc-switch/pull/9011)、関連 [#6706](https://github.com/farion1231/cc-switch/issues/6706)）。既定は「無制限」なので、アップグレードしてもバックアップは削除されません。

- 上限を設定すると、バックアップフォルダーがそのサイズを超えたときに、古いバックアップから順に削除されます。
- 最新のバックアップと、復元に使用中のバックアップは常に残るため、1 つのバックアップが上限より大きい場合はフォルダーが上限を超えることがあります。
- 上限は次回のバックアップか日次メンテナンスのときに適用されます。日次メンテナンスでは、途中でクラッシュしたバックアップが残した 24 時間以上前の一時ファイルも削除します。

---

### 変更

- **Claude Code が Codex OAuth 経由で GPT-6.2 Sol / Astra を使うときのキャッシュヒット率が向上**（[#9848](https://github.com/farion1231/cc-switch/pull/9848)、[#9847](https://github.com/farion1231/cc-switch/issues/9847) を参照）：システムプロンプトを最初の developer メッセージに置くようにしたため、ChatGPT のバックエンドが会話と一緒にキャッシュします。実測では 2 ターン目以降のヒット率が約 98% でした。ほかのモデルと API キーを使うルートは変わりません。
- **プライバシーフィルターを高速化**（[#9826](https://github.com/farion1231/cc-switch/pull/9826)）：フィルターの結果は変わりません。

---

### 修正

- **Claude Code と Claude Desktop のネイティブプロバイダーで上流が出力しないまま止まると、フェイルオーバーまで最大 600 秒待たされる**（[#9754](https://github.com/farion1231/cc-switch/pull/9754)）：これらのストリーミングリクエストは非ストリーミング用のタイムアウトを使っていました。現在はほかのストリーミングリクエストと同じく最初のバイトのタイムアウト（既定 60 秒）を使います。
- **非常に長い、または終わらないストリーミング応答で、使用量とログの収集に使うメモリが増え続ける**（[#9846](https://github.com/farion1231/cc-switch/pull/9846)、[#9843](https://github.com/farion1231/cc-switch/issues/9843) を参照）：バッファーの上限を 64 MiB にし、極端に大きいイベントのあとも続きを解析できるようにしました。
- **ワンクリックインポートのリンクで設定のマージに失敗しても、確認ダイアログが開く**（[#9844](https://github.com/farion1231/cc-switch/pull/9844)、[#9841](https://github.com/farion1231/cc-switch/issues/9841) を参照）：現在はエラーだけを表示し、確認ダイアログは開きません。
- **Codex デスクトップ版だけが入っていると、プラグイン画面で Codex が未インストールと表示される**（[#9850](https://github.com/farion1231/cc-switch/issues/9850) を参照）：たとえば Windows に Codex デスクトップ版（MSIX）だけを入れている場合です。単体でインストールされた `codex` が見つからないとき、プラグイン画面など Codex CLI を使う箇所はデスクトップ版に同梱されたものを使うようになりました。「アプリ」ページのインストール、アップグレード、アンインストールは引き続き単体でインストールされた Codex CLI だけを管理します。
- **プラグイン画面がインストールされていないアプリの空の設定フォルダーを作る**（[#9852](https://github.com/farion1231/cc-switch/issues/9852) を参照）：プラグイン画面を開くと、Codex、Grok Build、OpenClaw、Pi、MiniMax Code が入っていなくても `~/.codex` や `~/.grok` などの空のフォルダーが作られていました。現在は CLI が見つかってから作成し、入っていないアプリはこれまでどおり未インストールと表示されます。
- **OpenCode Go の DeepSeek V4.1 Flash に `max` の思考レベルがない**（[#9853](https://github.com/farion1231/cc-switch/issues/9853) を参照）：プリセットに OpenCode Go のモデル一覧どおり `low`、`high`、`max` の 3 段階を明記したため、OpenCode が汎用の `low` / `medium` / `high` に戻らなくなりました。
- **すばやくクリックすると、ポップオーバーやドロップダウンメニューがちらつく**（[#9176](https://github.com/farion1231/cc-switch/pull/9176)、[#9175](https://github.com/farion1231/cc-switch/issues/9175) を参照）：開閉のアニメーション中にもう一度クリックしても、2 回続けて切り替わらなくなりました。

---

### 謝辞

[@H15teve](https://github.com/H15teve)（GPT-6.2 のキャッシュヒット）、[@minimote](https://github.com/minimote)（API キーのコピー）、[@zayokami](https://github.com/zayokami)（バックアップの合計サイズ上限）、[@vastStage](https://github.com/vastStage)（ストリーミングリクエストのタイムアウト）、[@HaiYangBG1](https://github.com/HaiYangBG1)（ストリーミング応答のメモリ、ワンクリックインポートの失敗、テストの分離）、[@YUZHEthefool](https://github.com/YUZHEthefool)（プライバシーフィルターの高速化）、[@Delta1035](https://github.com/Delta1035)（ポップオーバーのちらつき）、[@allenxu09](https://github.com/allenxu09)（レビューでの修正）、[@SaladDay](https://github.com/SaladDay)（コード整理）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@IndexEeve](https://github.com/IndexEeve)、[@Thanatos-Z](https://github.com/Thanatos-Z)、[@beiqixingnang](https://github.com/beiqixingnang)、[@muchenkezhan](https://github.com/muchenkezhan) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.38] - 2026-11-21

今回のリリースは修正が中心です。ワンクリックインポートのリンクで **WorkBuddy** のプロバイダーをインポートできるようになり、Linux でも「アカウント」ページで **Antigravity** のアカウントを切り替えられるようになりました。Antigravity のセッション一覧に空のセッションや内部のサブセッションが混ざらなくなり、セッションリーダーで思考、ツール呼び出し、その結果を確認できます。

このほか、DeepSeek Harness の設定ファイルが一部の YAML ツールを経由すると、サードパーティのプロバイダーがすべて消える問題、Finder から CC Switch を開くと「アプリ」ページが正常に使える npm のインストールを「実行できません」と表示する問題、スキルリポジトリが GitHub / GitLab / Gitea でないときにエラーにならず「検出スキル: 0 件」とだけ表示される問題、Codex でモデルに選んだ思考レベルが反映されないことがある問題、Codex のルーティング経由での形式変換のいくつかの誤り、使用量の二重計上、セッションの本文検索に失敗したときに「含むセッションはありません」と表示される問題、メイン画面が細い白い帯になったり macOS のメニューバーに隠れたりする問題、Linux の AppImage でリンクをクリックしても反応しない問題などを修正しました。

---

### 新機能

#### WorkBuddy でワンクリックインポートのリンクに対応

`ccswitch://` のプロバイダーリンクで WorkBuddy のプロバイダーをインポートできるようになりました（[#9768](https://github.com/farion1231/cc-switch/pull/9768)）。作成されるカードは WorkBuddy ページで手動追加したものと同じです。

- リンクにはモデルが必須です。`apiFormat` は `openai_chat` のみ対応します。
- モデル ID がすでに別のカードで使われている場合、インポートは拒否され、作りかけのカードは残りません。

#### Linux で Antigravity のアカウントを切り替え

Linux でも「アカウント」ページで agy のログインを管理してアカウントを切り替えられるようになり、公式カードに紐付けたアカウントのクォータが表示されます（[#9774](https://github.com/farion1231/cc-switch/pull/9774)、関連：[#9245](https://github.com/farion1231/cc-switch/issues/9245)）。

- ログイン情報はシステムのキーリング（Secret Service）に保存されます。キーリングがロックされているあいだ、バックグラウンドでの状態とクォータの取得はスキップし、手動でアカウントを切り替えるときにロック解除を求めます。
- Linux でアカウントを紐付けたカードでは、「ターミナルを開く」ダイアログに「今回の起動には agy の現在のログインを使用する」が加わりました。紐付けたアカウントがこの端末にない場合やキーリングが使えない場合も、現在のログインでターミナルを開けます。カードの紐付けはそのまま残ります。

---

### 変更

- **Antigravity のセッション一覧とセッションリーダー**（[#9266](https://github.com/farion1231/cc-switch/pull/9266)、関連：[#9265](https://github.com/farion1231/cc-switch/issues/9265)）：ターミナルで `/usage` を確認しただけで終了したときに残る空のセッション（`Jan 1` と表示されるもの）、削除済みのセッションやほかの端末から同期されてきた残りの記録、`/boost` のサブエージェントと `/btw` の脇道の質問は一覧に表示されなくなりました。これらの使用量は引き続き集計します。タイトルのないセッションは、プレビューまたは最初の質問をタイトルにします。セッションリーダーでは思考、本文、ツール呼び出し（MCP やブラウザなどを含む）、ツールの結果（コマンドの終了コードや中断状態を含む）を表示し、ファイルの変更は追加・削除の行数を示します。アップグレード後、セッションの本文インデックスは自動で一度再構築されます。
- **セッション検索と使用量統計を高速化**（[#9823](https://github.com/farion1231/cc-switch/pull/9823)、[#9825](https://github.com/farion1231/cc-switch/pull/9825)）：セッションページでアプリを切り替えるたびに、各セッションの ID とパスの検索インデックスを作り直すことはなくなり、メモリ使用量も大幅に減りました。使用量統計のクエリはデータベースのインデックスを使えるようになり、最初のトークンまでの時間は一度だけ読み取り、価格はクエリごとに一度だけ読み込みます。
- **「アカウント」ページで Google アカウントのプラン名から余分な「Google」を削除**（[#9834](https://github.com/farion1231/cc-switch/pull/9834)）：Antigravity と Gemini CLI のアカウントの「Google AI Pro」は「AI Pro」と表示されます。

---

### 修正

- **DeepSeek Harness でサードパーティのプロバイダーが突然すべて消える問題**（関連：[#9785](https://github.com/farion1231/cc-switch/issues/9785)）：`cordis.patch.yml` を一部の YAML ツールで保存すると、思考レベルの `off` が `false` に変わります。CC Switch はこれまでそれをそのまま保存し、同期のたびに書き戻していたため、DeepSeek Harness はこの不正なキー 1 つのためにプロバイダー設定全体を無効と判定していました。現在は読み込み時と書き込み時の両方で修正します（`false` は `off` に戻し、認識できないレベルは削除します）。
- **Finder から CC Switch を開くと、「アプリ」ページが正常に使える npm のインストールを「実行できません」と表示する問題**（関連：[#9810](https://github.com/farion1231/cc-switch/issues/9810)）：インストールの検出に使う PATH から node が見つからないため、`npm --prefix`、volta、pnpm、bun などでインストールしたコマンドラインツールが実行できないと判定され、画面では再インストールやアンインストールまで勧めていました。現在は検出時にログインシェルの PATH を使います。CC Switch がほかのコマンドラインツールを実行するときと同じです。Windows には影響しません。
- **対応していないサイト（cnb.cool など）のスキルリポジトリを追加すると、エラーにならず「検出スキル: 0 件」とだけ表示される問題**（関連：[#9812](https://github.com/farion1231/cc-switch/issues/9812)）：こうしたサイトはどのアドレスにもウェブページを返します。これまではダウンロードしたウェブページを ZIP アーカイブとして扱い、失敗しても何も表示しませんでした。現在は「ダウンロードしたものは ZIP アーカイブではありません。このサイトは GitHub / GitLab / Gitea のリポジトリではない可能性があり、現在はサポートされていません」と表示します。
- **Codex でモデルに手動で選んだ思考レベル（`max`、`ultra` など）が反映されないことがある問題**（[#9017](https://github.com/farion1231/cc-switch/pull/9017)、関連：[#8952](https://github.com/farion1231/cc-switch/issues/8952)）：モデル名が Codex の公式モデルと一致すると、生成されるモデルカタログには公式の思考レベルが使われていました。現在はカードで選んだとおりに書き込みます。
- **Codex のルーティング経由で Chat 形式に変換するとき、似た名前のツールの名前が衝突する問題**（[#9554](https://github.com/farion1231/cc-switch/pull/9554)、関連：[#9551](https://github.com/farion1231/cc-switch/issues/9551)）：ツール名や名前空間に `__` が含まれていると、これまではツールが失われたり、呼び出しが別のツールに送られたりすることがありました。現在はツールごとに一意の名前を付け、呼び出しを正しく元のツールに対応付けます。
- **Codex のルーティング経由でサードパーティのモデルを使った会話を、公式モデルに切り替えると続けられない問題**（[#9756](https://github.com/farion1231/cc-switch/pull/9756)、関連：[#9054](https://github.com/farion1231/cc-switch/issues/9054)）：変換で生成したメッセージ ID は `resp_` で始まりますが、公式 API は `msg_` で始まることを求めるため、直接接続モードでは `invalid_id_prefix` エラーになっていました。新しく生成する ID は `msg_` で始まるようにしました。すでに保存されている過去の会話は変わりません。
- **Codex のルーティング経由で AWS Bedrock 上の Claude に接続すると、すべてのリクエストが 400 になる問題**（[#8659](https://github.com/farion1231/cc-switch/pull/8659)、関連：[#6118](https://github.com/farion1231/cc-switch/issues/6118)）：ツール定義に OpenAI 専用の `strict` フィールドが余計に含まれており、Bedrock がそれを受け付けませんでした。現在はこのフィールドを転送しません。
- **使用量の二重計上**：
  - モデル名にゲートウェイのプレフィックスが付いている場合（`antigravity/gemini-3.8-flash-high` など）、同じリクエストがルーティングの記録と Codex のセッションログで 1 回ずつ計上されていました（[#9249](https://github.com/farion1231/cc-switch/pull/9249)）。現在はプレフィックスを除いてから照合します。
  - Gemini の古いセッションファイルが更新されると、アーカイブ済みの使用量が再びインポートされていました。また、セッション内のトークン数が変わっても更新されませんでした（[#9527](https://github.com/farion1231/cc-switch/pull/9527)、関連：[#9523](https://github.com/farion1231/cc-switch/issues/9523)）。
- **使用量統計で Codex のキャッシュ書き込みが N/A と表示される問題**（[#8191](https://github.com/farion1231/cc-switch/pull/8191)）：現在は実際の値を表示し、N/A のままなのは Gemini と Grok Build だけです（キャッシュ書き込みを報告しないため）。リクエストログでも Codex のキャッシュ書き込みを新規入力に含めなくなりました。
- **Antigravity の出力速度が推定値で表示され、実際より低く出る問題**（[#9788](https://github.com/farion1231/cc-switch/pull/9788)、関連：[#9787](https://github.com/farion1231/cc-switch/issues/9787)）：Antigravity は最初のトークンまでの時間とストリーミング出力の時間を自分で記録していますが、これまでは使っておらず、速度を合計時間（最初のトークンまでの待ち時間を含む）から推定していました。現在はルーティング経由のリクエストと同じく、実際の出力時間で計算します。
- **セッションの本文検索でエラーが起きたときに、「含むセッションはありません」と表示される問題**（[#9512](https://github.com/farion1231/cc-switch/pull/9512)、関連：[#9511](https://github.com/farion1231/cc-switch/issues/9511)）：現在は「本文検索に失敗しました。今はタイトル・ディレクトリ・最初と最後のメッセージだけで検索しています」と表示し、「再試行」をクリックできます。再試行時にはセッションをインデックスに取り込み直します。
- **OpenCode のセッションに関する 2 つの境界ケース**（[#7982](https://github.com/farion1231/cc-switch/pull/7982)）：新しい形式に移行した後に OpenCode 1.x で続けたセッションは、これまで古い内容が表示されていました。新しい形式への移行が途中で中断された場合も、移行しきれていないセッションが隠れなくなりました。
- **Oh My Pi のセッション再開コマンドを Windows の PowerShell に貼り付けるとエラーになる問題**（[#9153](https://github.com/farion1231/cc-switch/pull/9153)、関連：[#9152](https://github.com/farion1231/cc-switch/issues/9152)）：Windows では PowerShell の書き方で生成するようにしました。macOS と Linux は変わりません。
- **Linux の AppImage でリンクをブラウザで開いたりフォルダーを開いたりしても何も起きない問題**（[#9113](https://github.com/farion1231/cc-switch/pull/9113)、関連：[#9112](https://github.com/farion1231/cc-switch/issues/9112)）：AppImage に同梱された古い xdg-open は KDE Plasma 6 では何もしません。現在はシステム自身の xdg-open を使います。deb / rpm、macOS、Windows には影響しません。
- **macOS でフルスクリーンのメイン画面をトレイに閉じ、再び開くとメニューバーと Dock に隠れる問題**（[#9770](https://github.com/farion1231/cc-switch/pull/9770)、関連：[#9769](https://github.com/farion1231/cc-switch/issues/9769)）：現在はトレイに閉じる前にフルスクリーンを解除し、トレイや Dock などから再び開くときにフルスクリーンに戻します。
- **メイン画面を開くと細い白い帯だけになる問題**（[#9504](https://github.com/farion1231/cc-switch/pull/9504)、関連：[#9496](https://github.com/farion1231/cc-switch/issues/9496)）：記憶したウィンドウサイズが異常に小さい場合は、開くときに既定のサイズに戻します。
- **プロバイダーの編集中に、保存中のエディターを閉じて開き直すと「保存」ボタンが回り続ける問題**（[#9593](https://github.com/farion1231/cc-switch/pull/9593)、関連：[#9592](https://github.com/farion1231/cc-switch/issues/9592)）。
- **Copilot の旧バージョンのログインの移行が、ネットワークのタイムアウトで諦めてしまい、再起動しないと再試行されない問題**（[#9549](https://github.com/farion1231/cc-switch/pull/9549)、関連：[#9544](https://github.com/farion1231/cc-switch/issues/9544)）：現在はネットワークが回復した後、次に Copilot を使うときに再起動なしで移行を続けます。諦めるのはトークンが無効（401 / 403）なときかログアウトしたときだけです。
- **中継サービスのアドレスが公式ベンダーと誤認される問題**（[#9648](https://github.com/farion1231/cc-switch/pull/9648)）：アドレスのパスやパラメーターに公式のドメインが含まれている場合や、ドメインが似ている場合（`api.x.ai.example.com` など）、これまではそのベンダーとして扱われ、xAI は専用の処理を受け、残高やプランのクォータもそのベンダーの公式テンプレートで照会していました。現在は実際のドメインだけを見ます。
- **設定のインポートやクラウド同期のダウンロードなどの操作で、累加型のアプリの一部のプロバイダーが設定ファイルに書き込まれていないのに成功と表示される問題**（[#9747](https://github.com/farion1231/cc-switch/pull/9747)）：現在は書き込みに失敗したプロバイダーを一覧表示します。
- **スキルの保存場所を移動した後、一部のアプリで再リンクに失敗したのに成功と表示される問題**（[#9748](https://github.com/farion1231/cc-switch/pull/9748)）：現在はそれらのアプリを通知に一覧表示します。

---

### 謝辞

[@thisTom](https://github.com/thisTom)（WorkBuddy のワンクリックインポートのリンク）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Linux での Antigravity のアカウント切り替え、Antigravity のセッション）、[@jimpablo](https://github.com/jimpablo)（Antigravity のセッション）、[@YUZHEthefool](https://github.com/YUZHEthefool)（セッション検索と使用量統計の高速化）、[@StrengW](https://github.com/StrengW)（Codex の思考レベル）、[@HaiYangBG1](https://github.com/HaiYangBG1)（Codex のツール名の衝突、Copilot のログインの移行、Gemini の使用量の二重計上）、[@Logic-Bin](https://github.com/Logic-Bin)（Codex のメッセージ ID）、[@zihenghe04](https://github.com/zihenghe04)（Bedrock の `strict` フィールド）、[@AkimioJR](https://github.com/AkimioJR)（ゲートウェイのプレフィックスによる使用量の重複排除）、[@Chaoqi31](https://github.com/Chaoqi31)（Codex のキャッシュ書き込み）、[@lyfuci](https://github.com/lyfuci)（Antigravity の出力速度）、[@jzcangshu](https://github.com/jzcangshu)（セッションの本文検索の失敗表示）、[@ISuuuu](https://github.com/ISuuuu)（OpenCode のセッション）、[@wlndysky](https://github.com/wlndysky)（Oh My Pi の再開コマンド）、[@NeoChen1024](https://github.com/NeoChen1024)（AppImage でのリンクの起動）、[@fuyundev](https://github.com/fuyundev)（macOS のフルスクリーンウィンドウ）、[@1clipse](https://github.com/1clipse)（メイン画面の白い帯）、[@MonsterXia](https://github.com/MonsterXia)（エディターの保存が回り続ける問題）、[@SaladDay](https://github.com/SaladDay)（中継アドレスの誤認、失敗の通知、コードの整理）、[@funkpopo](https://github.com/funkpopo)、[@allenxu09](https://github.com/allenxu09)（レビューでの修正）の貢献に感謝します。

[@kense-lab](https://github.com/kense-lab) に特に感謝します。あなたの PR は Codex のルーティング経由で Bedrock に接続したときに `strict` フィールドが拒否される問題を見つけて修正してくれましたが、同じ問題が後に別の方法で修正されたため、PR はクローズとなりました。

問題の報告と再現情報の提供に協力してくださった [@zhmmartin](https://github.com/zhmmartin)、[@308521201-stack](https://github.com/308521201-stack)（修正方法も提案してくれました）、[@Gitzzr](https://github.com/Gitzzr)、[@Duosl](https://github.com/Duosl)、[@LyciumRuthenicum](https://github.com/LyciumRuthenicum)、[@AlanQi1](https://github.com/AlanQi1) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.37] - 2026-11-20

今回のリリースは修正が中心です。読み取れないプロバイダーと MCP のエントリ（新しいバージョンが書き込み、WebDAV / S3 で同期されてきたものなど）は、空の設定として扱われて次回保存時に既定値で上書きされることはなくなり、別に一覧表示されて削除できるようになりました。Pi に **Mistral AI** プリセットを追加し、韓国語の UI 翻訳を全体的に改善しました。

このほか、ローカルルーティングの待ち受けアドレスに IPv6 を指定すると起動できない問題、「Claude Code 拡張に適用」が壊れた `~/.claude/config.json` を丸ごと空にしてしまう問題、回線が遅いときに大きなスキルリポジトリのダウンロードが途中で中断される問題、Finder から CC Switch を開くと Codex のモデルカタログの検出で Node が見つからない問題、ツール呼び出しの引数のうち `_` で始まるフィールドが削除されてから上流に送られる問題、フェイルオーバーキューから外して再度追加したプロバイダーが引き続きスキップされる問題、プラグインページで「再試行」をクリックしても反応がないように見える問題などを修正しました。

---

### 新機能

#### Pi に Mistral AI プリセットを追加

Pi に Mistral AI プリセットを追加しました。Pi 自身の Mistral プロトコル（`mistral-conversations`）を使うため、ストリーミングの思考内容が失われません（要望：[#9343](https://github.com/farion1231/cc-switch/issues/9343)、[#9344](https://github.com/farion1231/cc-switch/pull/9344)）。

- Mistral Large 4 と Mistral Small 4 を同梱し、思考レベルは Pi に組み込まれた Mistral のカタログと同じです。
- プロバイダー名は `cc-switch-mistral` で、Pi に組み込まれた `mistral` を覆い隠しません。
- Pi のフォームのプロトコル一覧でも `mistral-conversations` を選べます。Oh My Pi と Kimi Code はこのプロトコルに対応していないため、このプリセットは表示されません。

---

### 変更

- **読み取れないプロバイダーと MCP のエントリをそのまま保持し、個別に削除できるように**（[#9767](https://github.com/farion1231/cc-switch/pull/9767)）：これまではデータを読み取れないと空の設定として扱われ、次回保存時に既定値が書き戻されて元のデータが失われていました。現在はこうしたエントリをプロバイダーページと MCP ページに別に一覧表示して読み取れない理由を示し、編集や有効化はできませんが削除はできます（CC Switch 内の記録だけを削除し、各アプリの設定ファイルには触れません）。ほかのエントリは通常どおり表示・使用でき、フェイルオーバーはこのエントリをスキップします。このエントリを変更する操作は拒否され、こうしたエントリがあるあいだは、累加型のアプリ（OpenCode など）ですべてのプロバイダーを設定ファイルに同期する操作もエラーになります。読み取れるバージョンにアップグレードすれば元に戻ります。
- **Claude Code の 1M マーカーを小文字の `[1m]` で書き込むように**（関連：[#9757](https://github.com/farion1231/cc-switch/issues/9757)）：Claude Code のドキュメントの表記に合わせました。Claude Code はもともと大文字と小文字を区別しないため、既存の `[1M]` も引き続き使えます。
- **韓国語の UI 翻訳を改善**（[#9395](https://github.com/farion1231/cc-switch/pull/9395)、[#9349](https://github.com/farion1231/cc-switch/pull/9349)）。
- **「アカウント」ページのアカウント行を読みやすく**（[#9369](https://github.com/farion1231/cc-switch/pull/9369)）：「N 件のプロバイダーが使用中」を独立した行にし、クォータ名の列幅を最も長い名前に合わせました。ウィンドウが狭いときにプラン、ドメイン、ログイン日が省略記号に押しつぶされることはなくなり、ドイツ語やロシア語など長い翻訳でもパーセンテージが見えます。

---

### 修正

- **ローカルルーティングの待ち受けアドレスに IPv6（`::1` など）を指定すると起動できない問題**（関連：[#9743](https://github.com/farion1231/cc-switch/issues/9743)）：これまでは「invalid socket address syntax」と報告されていましたが、現在は正常に待ち受けできます。
- **「Claude Code 拡張に適用」をオンにすると、壊れた `~/.claude/config.json` が空にされる問題**（関連：[#9744](https://github.com/farion1231/cc-switch/issues/9744)）：ファイルが正しい JSON でない場合、これまでは空のファイルとして扱って書き直していたため、中のほかの設定がすべて失われていました。現在はファイルパスを示してエラーを報告し、ファイルはそのまま残します。書き込みも一時ファイルに書いてから置き換える方式に変えたため、途中で中断しても書きかけのファイルが残りません。
- **回線が遅いときに、大きなスキルリポジトリのダウンロードが途中で中断される問題**：インストール、更新、更新の確認、スキルの発見では、これまでダウンロード全体を 60 秒に制限していました。現在は 60 秒間続けてデータを受信できなかったときだけ中止し、「データを受信していません」と表示します。ダウンロード全体の上限は 10 分です。
- **Finder から CC Switch を開くと、Codex のモデルカタログの検出で Node が見つからない問題**（関連：[#9764](https://github.com/farion1231/cc-switch/issues/9764)）：そのため npm でインストールした Codex が実行に失敗し、CC Switch は Codex デスクトップ版に同梱されている、古い可能性のある CLI を代わりに使っていたため、集約モードの GPT モデルから公式の情報（検索ツールなど）が欠けていました。現在は検出時にログインシェルの PATH を使います。CC Switch がほかのコマンドラインツールを実行するときと同じです。
- **ツール呼び出しの引数のうち `_` で始まるフィールドが削除されてから上流に送られる問題**（[#9753](https://github.com/farion1231/cc-switch/pull/9753)）：MCP、データベース、GraphQL 系のツールは `_id`、`_meta`、`__typename` といったフィールドをよく使いますが、これまではプライベートフィールドとして削除されていたため、モデルが見る呼び出しと実際に実行された呼び出しが食い違い、厳格なプロバイダーではリクエストがそのまま拒否されるおそれもありました。現在はツール呼び出しの引数をそのまま保持します。
- **フェイルオーバーキューから外して再度追加したプロバイダーが、カードでは正常と表示されるのにしばらくスキップされ続ける問題**（[#9750](https://github.com/farion1231/cc-switch/pull/9750)）：キューから外したときや、あるアプリのルーティングを終了したときに、実行中のサーキットブレーカーの状態も同時にクリアするようにしました。OMO / OMO Slim を有効にしたときにもう一方のバリアントの設定ファイルを削除できなかった場合も、個別に通知するようになりました。
- **プラグインページで読み込みがタイムアウトした後、「再試行」をクリックしても反応がないように見える問題**（関連：[#9758](https://github.com/farion1231/cc-switch/issues/9758)）：「インストール済み」「見つける」「マーケットプレイス」の 3 つのタブで、再試行中は読み込み中と表示するようにしました。
- **プラグインページのいくつかの問題**（[#9742](https://github.com/farion1231/cc-switch/pull/9742)）：ほかのアプリに切り替えて戻っても、進行中の操作はスピナーが表示されたままになります。Codex でプラグインの更新中にそれを有効にし直した場合、更新が終わった後に再び無効化されることはなくなりました。表示名でも検索できるようになりました（Pi で git またはローカルフォルダーからインストールしたパッケージ）。固定バージョンの Pi パッケージをアンインストールしてから「見つける」でインストールすると、「見つける」に残らなくなりました。Windows で WSL 内にインストールしたプラグインのバージョン、名前、説明が表示されるようになりました。
- **メモリとリソースの使用**（[#9773](https://github.com/farion1231/cc-switch/pull/9773)）：セッションリーダーを離れるときにキャッシュした画像を解放し、自動更新をオフにしたときにダウンロード済みのインストーラーを解放します。一部のネットワークリクエストは HTTP 接続を再利用し、毎回新しく作らなくなりました。ローカルルーティングが受け取るリクエストボディ（展開後を含む）の上限を 200 MiB とし、超えると 413 を返します。
- **コマンドラインツールのインストールやアップグレードの直後の操作で、ときどき「アプリの操作が実行中です」と表示される問題**（[#9775](https://github.com/farion1231/cc-switch/pull/9775)）。

---

### 謝辞

[@SaladDay](https://github.com/SaladDay)（読み取れないエントリの保持、サーキットブレーカーの状態のクリア、ツールロックの解放順序、不要なコードの削除）、[@vastStage](https://github.com/vastStage)（ツール呼び出しの引数の `_` フィールドの保持）、[@funkpopo](https://github.com/funkpopo)（プラグインページの修正、「アカウント」ページのアカウント行）、[@alterxyz](https://github.com/alterxyz)（Pi の Mistral AI プリセット）、[@Owlbay](https://github.com/Owlbay)（メモリとリソースの使用）、[@allenxu09](https://github.com/allenxu09)（「アカウント」ページのアカウント行）、[@cuiyf5516](https://github.com/cuiyf5516)（韓国語の翻訳）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@vastStage](https://github.com/vastStage)、[@xxy9468615](https://github.com/xxy9468615)、[@tanghululalala](https://github.com/tanghululalala)、[@JohnZhong505](https://github.com/JohnZhong505) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.36] - 2026-11-19

今回のリリースでは**プラグイン**ページを追加しました。Claude Code、Codex、Grok Build、MiniMax Code、OpenClaw、Pi のプラグインを CC Switch からインストール、有効化、更新、アンインストールでき、Claude Code、Codex、Grok Build ではプラグインマーケットプレイスも管理できます。スキルリポジトリは**アクセストークンでプライベートリポジトリを読み取れる**ようになり、ローカルルーティングを経由するプロバイダーには**料金倍率**を設定でき、セッション管理で Claude Code デスクトップ版の**チャプター**を確認できるようになりました。

このほか、Codex で公式クォータ保護をオンにすると自動承認までブロックされる問題、Codex の集約モードで新しくリリースされた公式モデルが表示されるまで長くかかる問題、OpenCode を 2.x にアップグレードした後 1.x のセッションの使用量が集計されなくなる問題、使用量ページのカスタム日付で年を入力するとすぐに 1905 になる問題、Antigravity の複数のモデルが価格未設定と表示される問題などを修正しました。使用量統計では、価格が同じ推論レベルを 1 行にまとめるようになりました。

---

### 新機能

#### プラグインページ

サイドバーに「プラグイン」を追加しました。各アプリ自身のコマンドラインを使ってプラグインを管理します（要望：[#791](https://github.com/farion1231/cc-switch/issues/791)、[#9220](https://github.com/farion1231/cc-switch/pull/9220)）。

- Claude Code、Codex、Grok Build、MiniMax Code、OpenClaw、Pi に対応し、非表示にしていないアプリだけを表示します。
- 「インストール済み」では有効化、無効化、更新（MiniMax Code は更新できません）、アンインストールができ、「見つける」では検索してインストールできます。Claude Code、Codex、Grok Build では「マーケットプレイス」でプラグインマーケットプレイスを追加、更新、削除することもできます。アドレスには GitHub の `owner/repo`、Git の URL、ローカルフォルダーを指定できます。Pi のプラグインは npm 上の Pi パッケージです。
- Grok Build、OpenClaw、Pi ではインストール前に確認します。プラグインはあなたの権限で動作するため、信頼できる提供元のものだけをインストールしてください。Claude Code でターミナルでの同意が必要なプラグインは、CC Switch が代わりに同意することはなく、ターミナルで対応するインストールコマンドを実行するよう案内します。ログインが必要なアプリでは、ログインコマンドも案内します。
- Codex でプラグインを無効にするときは、`config.toml` にあるそのプラグインの `enabled` だけを変更し、ほかの内容やコメントには触れません。
- 大きなマーケットプレイスのリポジトリはダウンロードに数分かかることがあります。先にダイアログを閉じても構いません。完了すると通知します。

#### スキルリポジトリがプライベートリポジトリに対応

「スキルリポジトリを管理」でサイトごとにアクセストークンを設定でき、GitHub、GitLab、Gitea / Forgejo 上のプライベートリポジトリも閲覧、インストール、更新の確認ができるようになりました（要望：[#9666](https://github.com/farion1231/cc-switch/issues/9666)）。

- トークンはサイトごと（`github.com`、`gitlab.example.com` など）に、システムの資格情報ストア（macOS のキーチェーン、Windows の資格情報マネージャー、その他のシステムではこのコンピュータ上の本人だけが読めるファイル）に保存され、クラウド同期されません。読み取り権限だけで十分です。
- ダウンロードに失敗したときは、トークンが未設定なのか、トークンが拒否された（無効、期限切れ、またはこのリポジトリを読み取る権限がない）のかを区別して表示します。

#### プロバイダーの料金倍率

中継サービスが割引料金で課金している場合に、使用量統計の費用を倍率で見積もれるようになりました（[#9656](https://github.com/farion1231/cc-switch/pull/9656)）。Claude Code、Codex、Gemini CLI、Grok Build の公式以外のプロバイダーのフォームに「プロバイダーの料金倍率」を追加しました。このプロバイダーの全モデルの参考価格にこの値を掛けます。0.5 は半額、空欄は 1 倍です。

- ローカルルーティングを経由し、かつ設定した後のリクエストにのみ適用されます。直接接続のときにセッション記録から取り込んだ使用量は、引き続き 1 倍で集計されます。

#### セッション管理で Claude Code デスクトップ版のチャプターを表示

Claude Code デスクトップ版でモデルが会話に付けたチャプターは、これまで通常の MCP ツール呼び出しとして表示されていました（要望：[#9728](https://github.com/farion1231/cc-switch/issues/9728)、[#9729](https://github.com/farion1231/cc-switch/pull/9729)）。現在はチャプター行として表示され、タイムラインを折りたたんでも見えます。「会話の目次」にはチャプターが並び、クリックするとその位置へジャンプします。検索でもチャプターが見つかり、Markdown にエクスポートするとチャプターは見出しになります。

---

### 変更

- **使用量統計で価格が同じ推論レベルを 1 行にまとめるように**（[#8845](https://github.com/farion1231/cc-switch/pull/8845)、関連：[#9065](https://github.com/farion1231/cc-switch/issues/9065)）：同じモデルの推論強度違いのバリアントは、入力、出力、キャッシュ読み取り、キャッシュ書き込みの 4 つの価格がすべてベースモデルと同じで、かつベースモデルに完全一致の価格がある場合、ベースモデルの行にまとめます。絞り込み、日別集計、最初のトークンまでの時間もまとめた後の単位で集計し、リクエストログには元のモデル名をそのまま表示します。

---

### 修正

- **Codex で「公式クォータ保護」をオンにすると、しきい値に達したときに自動承認までブロックされる問題**（[#9733](https://github.com/farion1231/cc-switch/pull/9733)、関連：[#9732](https://github.com/farion1231/cc-switch/issues/9732)）：OpenAI は Codex の自動承認用モデル `codex-auto-review` を無料にし、プランのクォータにも数えないようにしました。現在はクォータ保護がこのモデルを常に通し、ほかの公式モデルはこれまでどおり一時停止します。
- **Codex の集約モードで、新しくリリースされた公式モデル（GPT-6.2 など）が表示されるまで長くかかる問題**：集約モードの Codex は CC Switch が書いたモデルカタログだけを読みます。公式モデル一覧のキャッシュを 6 時間から 1 時間に短縮しました。一覧を取得するときに名乗る Codex のバージョンも、デスクトップ版に同梱の CLI と Codex 自身が記録したバージョンを参照するようにしたため、デスクトップ版が自動更新された後に古いバージョン向けの一部が欠けた一覧を受け取ることはなくなります。
- **OpenCode を 2.x にアップグレードした後、1.x で新規作成または継続したセッションが使用量に含まれない問題**（[#8363](https://github.com/farion1231/cc-switch/pull/8363)、関連：[#8361](https://github.com/farion1231/cc-switch/issues/8361)）：新旧 2 つのデータが共存する場合は両方を読み、同じメッセージは 1 回だけ数えるようにしました。以前にスキャンしたデータベースは前回のスキャン位置から続行し、それより前の記録はさかのぼって取り込みません。
- **使用量ページのカスタム日付で年を手入力すると、入力したとたんに 1905 になる問題**（関連：[#9699](https://github.com/farion1231/cc-switch/issues/9699)）：現在は日付をすべて入力したときだけ反映し、入力の途中で書き換えられることはありません。
- **Antigravity の複数のモデルが使用量統計で「価格未設定」と表示される問題**：Gemini Flash の tiered 版（組み込みブラウザーのサブエージェントが使う `gemini-3.8-flash-tiered` など）は Flash の基本価格で計算します（[#9600](https://github.com/farion1231/cc-switch/pull/9600)）。Hydrogen の tiered 版は基本価格で計算します（[#9706](https://github.com/farion1231/cc-switch/pull/9706)、関連：[#9705](https://github.com/farion1231/cc-switch/issues/9705)）。Orchestrator を使うときの実行ステップは Gemini 4 Hydrogen に振り分け（[#9686](https://github.com/farion1231/cc-switch/pull/9686)、関連：[#9685](https://github.com/farion1231/cc-switch/issues/9685)）、計画ステップは Gemini 4 Neon に振り分けてその価格を追加しました（[#8845](https://github.com/farion1231/cc-switch/pull/8845)）。Claude の Thinking 版（Claude Opus 4.6 (Thinking) など）は対応するベースモデルの価格で計算します。既存の価格未設定の記録は自動的に再計算されます。
- **Claude Desktop のルーティングモードでモデル一覧を空欄にすると、プロバイダーのモデルではなく既定の Claude モデル名が使われる問題**（関連：[#9735](https://github.com/farion1231/cc-switch/issues/9735)）：ルーティングモードではもともとこの動作です。フォームの説明に、直接接続では空欄にすると `/v1/models` を自動で読み取り、ルーティングモードでプロバイダーのモデルを使うにはモデル一覧を入力する必要があることを明記しました。
- **DeepSeek Harness のホームレベルの `cordis.patch.yml` にある MCP が CC Switch に表示されず、説明もない問題**（関連：[#9714](https://github.com/farion1231/cc-switch/issues/9714)）：CC Switch が読み書きするのは各 profile のファイルだけです。MCP のインポートダイアログに、ホームレベルのファイルは読みも書きもしないこと、そこにある MCP はそのファイルで管理することを明記しました。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)、[@allenxu09](https://github.com/allenxu09)（プラグインページ）、[@DemosHume](https://github.com/DemosHume)（プロバイダーの料金倍率）、[@leecobaby](https://github.com/leecobaby)（セッションのチャプター）、[@jantodec](https://github.com/jantodec)（クォータ保護で自動承認を通す修正）、[@OrrHsiao](https://github.com/OrrHsiao)（OpenCode の新旧データベースが共存するときの使用量）、[@dsdbb520](https://github.com/dsdbb520)（同じ価格の推論レベルのまとめ、Gemini 4 Neon の価格）、[@jimpablo](https://github.com/jimpablo)（Gemini Flash tiered の価格計算、Orchestrator の実行ステップの振り分け）、[@ziyangxiami](https://github.com/ziyangxiami)（Hydrogen tiered の価格計算）の貢献に感謝します。

以下の貢献者にも特に感謝します。皆さんの PR は実際の問題を見つけて修正したものでしたが、同じ問題が後にメインラインで別途修正されたため、PR はクローズとなりました。[@wc7086](https://github.com/wc7086)（[#8743](https://github.com/farion1231/cc-switch/pull/8743)、プライベートの GitHub スキルリポジトリが匿名ダウンロードでは常に 404 になる問題。今回のアクセストークンによるダウンロード方法はこの PR のやり方を踏襲しています）、[@jimpablo](https://github.com/jimpablo)（[#9739](https://github.com/farion1231/cc-switch/pull/9739)、Antigravity Orchestrator の計画ステップが内部コード名で表示され、価格未設定になる問題）。

要望の提案、問題の報告、再現情報の提供に協力してくださった [@wqh17101](https://github.com/wqh17101)、[@fengzai6](https://github.com/fengzai6)、[@chencyan364](https://github.com/chencyan364)、[@I-have-an-intellectual-disability](https://github.com/I-have-an-intellectual-disability)、[@demo2099](https://github.com/demo2099)、[@CelianNew](https://github.com/CelianNew) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.35] - 2026-11-17

今回のリリースでは、Claude Code / Claude Desktop で ChatGPT アカウントを使う Codex カードで **GPT-6.2** を使えるようになり、セッション管理で Codex の `/goal` の**目標全文**を確認でき、リクエスト詳細のリクエスト ID を**ワンクリックでコピー**できるようになりました。

このほか、Claude Code の auto モードが思考をオフにできないモデルでまるごとブロックされる問題、Codex の集約モードと「ターミナルを開く」で Responses-Lite に `reasoning.context` が必要というエラーになる問題、Codex がコンテキストを圧縮した直後のリクエストが拒否される問題、使用量ページのカスタム日付でかなり昔の年を選ぶとフリーズする問題、CC Switch が管理する Skill のコピーがなくなるとアンインストールできない問題などを修正しました。

---

### 新機能

#### セッション管理で Codex `/goal` の目標全文を表示

目標が 700 バイトを超えると、Codex が挿入するコンテキストに目標の内容が書かれないため、セッション管理でも目標を確認できませんでした（関連：[#9647](https://github.com/farion1231/cc-switch/issues/9647)）。現在はセッション記録から目標全文を読み取り、「目標 · 状態」という 1 ステップとして表示し、展開すると全文を確認できます。目標と状態がどちらも変わらない重複した記録は表示しなくなりました。

#### リクエスト詳細でリクエスト ID 全体をコピー

リクエスト詳細では長い値が省略記号で切り詰められるため、Codex の `resp_...` のような長いリクエスト ID を全文コピーしてログと照らし合わせることができませんでした（関連：[#9681](https://github.com/farion1231/cc-switch/issues/9681)）。現在はリクエスト ID の後ろにコピーボタンを追加しました。

#### GPT-6.2 Sol / Astra の価格を追加

公式の標準料金（272K 以内）で計算します。長いコンテキストの料金や Batch / Fast などの区分は、GPT-6 と同じく現時点では区別していません。

---

### 修正

- **Claude Code / Claude Desktop で ChatGPT アカウントを使う Codex カードで GPT-6.2 を取得できず、手動で入力しても「not supported when using Codex with a ChatGPT account」になる問題**（[#9678](https://github.com/farion1231/cc-switch/pull/9678)、関連：[#9670](https://github.com/farion1231/cc-switch/issues/9670)）：OpenAI は Codex クライアントのバージョンによって提供するモデルを決めていますが、CC Switch が名乗っていたバージョンが古すぎました。現在は Codex 0.169.0 としてリクエストします。モデル ID はひとつもハードコードしていません。
- **Claude Code の auto モードで、思考をオフにできないモデルを使うと Bash や MCP などのツール呼び出しがすべて拒否される問題**（関連：[#8887](https://github.com/farion1231/cc-switch/issues/8887)、[#9671](https://github.com/farion1231/cc-switch/issues/9671)）：auto モードの判定リクエストは思考のオフを求めますが、MiniMax-M3.1-Flash のようなモデルはそれを 400 エラーで返すため、Claude Code は判定サービスが使えないと判断していました。現在はルーティング経由のとき（Claude Code と Claude Desktop）、Anthropic 形式の上流がこのエラーを返したら思考をオフにするフィールドを取り除き、同じプロバイダーで 1 回だけ再試行します。上流がもともと受け付けるリクエストはそのまま送るため、キャッシュには影響しません。
- **Codex の集約モードで「Responses-Lite requires `reasoning.context` to be `all_turns`」になるが、同じプロバイダーでも直接接続とルーティングでは正常に動く問題**（関連：[#9665](https://github.com/farion1231/cc-switch/issues/9665)）：カードにモデルカタログが書かれていない場合、集約モードでも直接接続と同じ GPT-6 の公式設定を使うようにしました。カードから「ターミナルを開く」ときに出ていた同じエラーもあわせて修正しています。
- **Codex をルーティング経由で Chat 形式に変換して使うとき、コンテキストを圧縮した後の最初のリクエストが厳格なゲートウェイに「message content cannot be empty」で拒否される問題**（関連：[#9660](https://github.com/farion1231/cc-switch/issues/9660)）：圧縮時に画像だけを含むユーザーメッセージが空のメッセージになっていたため、Chat 形式に変換するときに内容が空のユーザーメッセージを取り除くようにしました。ほかのメッセージは変わりません。
- **使用量ページのカスタム日付の開始日に 1905 年のようなかなり昔の年を選ぶと、クライアントがフリーズする問題**（関連：[#9691](https://github.com/farion1231/cc-switch/issues/9691)）：現在は最初の使用量記録から今日までの日付だけを選べるようにし、範囲外の日付は選択できず、手入力した日付も範囲内に戻します。
- **CC Switch が管理する Skill のコピーがすでに存在しないと、アンインストールできない問題**（[#9669](https://github.com/farion1231/cc-switch/pull/9669)、関連：[#9668](https://github.com/farion1231/cc-switch/issues/9668)）。

---

### 謝辞

[@imfuxiao](https://github.com/imfuxiao)（Codex カードの GPT-6.2 対応）、[@Maharramoff](https://github.com/Maharramoff)（管理コピーがなくなった Skill のアンインストール）、[@SaladDay](https://github.com/SaladDay)（ローカルルーティングの転送コードの分割、データベースアクセスのアプリ種別への移行）の貢献に感謝します。

以下の貢献者にも特に感謝します。皆さんの PR は実際の問題を見つけて修正したものでしたが、同じ問題が後にメインラインで別途修正されたため、PR はクローズとなりました。[@xunapro](https://github.com/xunapro)（[#4262](https://github.com/farion1231/cc-switch/pull/4262)、同種の PR の中で最初に、S3 のサービス選択が保持されない問題と、Alibaba Cloud OSS / Tencent Cloud COS がパス形式のアドレスのせいで 403 になる問題を指摘）、[@mercutiojohn](https://github.com/mercutiojohn)（[#8547](https://github.com/farion1231/cc-switch/pull/8547)、Gemini CLI のプロバイダーでモデル一覧の取得に失敗する 3 つの原因を正確に突き止めた）。

要望の提案、問題の報告、再現情報の提供に協力してくださった [@chencyan364](https://github.com/chencyan364)、[@DemosHume](https://github.com/DemosHume)、[@LAN-SHH](https://github.com/LAN-SHH)、[@mouse8867](https://github.com/mouse8867)、[@leafsnow](https://github.com/leafsnow)、[@zhuqiang1248](https://github.com/zhuqiang1248)、[@ramonmi](https://github.com/ramonmi)、[@zx2121651](https://github.com/zx2121651)、[@VICCC-0x90](https://github.com/VICCC-0x90) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.34] - 2026-11-16

今回のリリースでは、スキルリポジトリが **GitLab、Gitea、Forgejo**（セルフホストのインスタンスと Codeberg を含む）に対応し、GitHub 以外のリポジトリも追加できるようになりました。セッション管理から **Antigravity CLI** のセッションを直接削除でき、アップデートの自動ダウンロードをオンにしていれば、新しいバージョンが見つかった時点ですぐにダウンロードを始めます。また、WorkBuddy で手動追加したモデルに思考の強度を設定できるようになり、S3 同期でも WebDAV と同じように、このデバイスに保存した設定をクリアできるようになりました。

このほか、Gemini CLI のプロバイダーで「モデル一覧を取得」が Key 無効のエラーになる、または空の一覧が返る問題、Codex で GitHub Copilot のモデルが画像非対応として扱われる問題、Alibaba Cloud OSS、Tencent Cloud COS、Huawei Cloud OBS で S3 同期が使えない問題、Skills ディレクトリにリンク切れがあるとクラウド同期のアップロード全体が失敗する問題、ルーティングモードで Fable 5.2 が Fable 5 と表示される問題、Copilot 上の Gemini モデルのキャッシュヒット率が低い問題、Copilot で 1M にチェックを入れた Fable モデルのリクエストが失敗する問題などを修正しました。

---

### 新機能

#### スキルリポジトリが GitLab、Gitea、Forgejo に対応

「スキルリポジトリを管理」はこれまで github.com のアドレスしか受け付けませんでしたが、GitLab、Gitea、Forgejo 上の公開リポジトリも追加できるようになりました（要望は [#1324](https://github.com/farion1231/cc-switch/issues/1324)、[#4227](https://github.com/farion1231/cc-switch/pull/4227)）。セルフホストのインスタンスや Codeberg も対象です：

- `owner/name` と入力した場合は、これまでどおり GitHub として扱います。ほかのサイトの完全なアドレスを入力した場合は、CC Switch がまずそのサイトに Gitea / Forgejo か GitLab かを一度問い合わせ、それに合った方法でダウンロードします。カスタムポート、GitLab の多階層グループ、Gitea のページからコピーしたアドレスにも対応しています。
- スキルの閲覧、インストール、更新の確認、「ドキュメントを開く」リンクは、いずれもリポジトリのあるサイトにアクセスします。
- 対応するのは公開リポジトリだけで、アドレスは https のみ対応しています。Gitee は現時点では対応していません（ダウンロード API にトークンが必要なため）。
- 同じ `owner/name` は 1 つのサイトにしか置けません。別のサイトで同じ名前のリポジトリを追加すると、元のリポジトリと置き換わります。

#### セッション管理で Antigravity CLI のセッションを削除

これまで Antigravity のセッションは agy の中でしか削除できませんでした。セッション管理から Antigravity CLI のセッションを直接削除できるようになり、削除時には agy 自身と同じように、セッションのインデックスと要約もあわせて削除するため、agy を再起動しても再び現れることはありません。

- agy でセッションを開いている間は削除できません。先に agy で閉じてください。
- Antigravity IDE のセッションと、インデックスだけがあってセッション記録のないセッションは、引き続き Antigravity で削除する必要があります。

#### 新しいバージョンが見つかったらすぐに自動ダウンロード

「アップデートを自動でダウンロード」をオンにしても、これまでは起動から約 1 分後のバックグラウンドチェックまでダウンロードが始まらず、「情報」ページには新しいバージョンがあることしか表示されないため、スイッチが効いていないように見えていました。現在は起動時に新しいバージョンが見つかった時点でダウンロードを始め、「情報」ページの新バージョンのお知らせの下に「新しいバージョンをバックグラウンドでダウンロード中…」または「ダウンロード完了」と表示します。インストール確認ダイアログのアイコン、テキスト、ボタンの配置も整えました。

#### WorkBuddy で手動追加したモデルに思考の強度を設定

プリセットの WorkBuddy モデルは以前から WorkBuddy のモデルメニューで思考の強度を選べましたが、手動で追加したモデルやモデル一覧から選んだモデルには思考のオン / オフしかありませんでした（関連：[#9599](https://github.com/farion1231/cc-switch/issues/9599)）。現在は思考をオンにすると、モデルの詳細で提供する「思考の強度」を選び、「思考をオフにできる」を設定できます。どれも選ばなければ、これまでどおり思考のオン / オフだけを表示します。モデル一覧から取得したモデルにも、Pi のフォームと同じルールで使える強度が自動で入ります。

#### S3 同期でこのデバイスの設定をクリア

S3 同期の設定に、WebDAV と同じ「設定をクリア」を追加しました。保存したリージョン、バケット、キー、エンドポイント、リモートディレクトリをこのデバイスから削除し、自動同期を停止します。バケットにアップロード済みのデータは削除しません。

---

### 修正

- **Gemini CLI のプロバイダーで「モデル一覧を取得」が Key 無効のエラーになる、または互換ゲートウェイで空の一覧が返る問題**（関連：[#8546](https://github.com/farion1231/cc-switch/issues/8546)）：これまでは AI Studio の Key を `Authorization: Bearer` で送っていたため、Google に受け付けられませんでした。現在は Gemini ネイティブの方法で取得します。前回のリリースで修正したのは Claude Code / Claude Desktop で Gemini Native 形式を選んだプロバイダーで、今回修正したのは Gemini CLI 自身のプロバイダーです。
- **Codex で GitHub Copilot を使うとき、画像に対応したモデルがテキストのみ対応として扱われる問題**（[#8027](https://github.com/farion1231/cc-switch/pull/8027)、関連：[#7977](https://github.com/farion1231/cc-switch/issues/7977)）：モデル一覧の取得時に、Copilot が宣言している画像入力の対応状況を読み取るようにしました。追加済みの Copilot プロバイダーは、モデル一覧を取得し直して保存し、Codex を完全に終了してから再起動してください。
- **Alibaba Cloud OSS、Tencent Cloud COS、Huawei Cloud OBS で S3 同期が使えず、Access Key が間違っていると表示される問題**（関連：[#3996](https://github.com/farion1231/cc-switch/issues/3996)）：これら 3 社の新しいバケットは従来のパス形式のアドレスを拒否するため、バケットをドメイン名に含めるアドレスに自動で切り替えるようにしました。MinIO、R2 などほかのサービスは変わりません。
- **S3 同期の設定で選んだサービスが、設定ページを開き直すと保持されていない問題**（[#8644](https://github.com/farion1231/cc-switch/pull/8644)）。
- **Skills ディレクトリにリンク切れがあると、クラウド同期のアップロード全体が失敗する問題**（関連：[#9615](https://github.com/farion1231/cc-switch/issues/9615)）：リンク先が存在しないシンボリックリンクや、Windows で開けないディレクトリジャンクションがあると、これまではアップロード全体が中断し（Windows では `os error 5`）、ダウンロード時も既存の Skills をバックアップする段階で失敗していました。現在はこうしたリンクをスキップし、警告を記録します。
- **ルーティングモードで上流が Fable 5.2 のとき、Claude Code の `/model` に Fable 5 と表示される問題**（関連：[#9608](https://github.com/farion1231/cc-switch/issues/9608)）：Fable 5.2 / 5.1 は対応するバージョンのモデル ID で書き込むようにしました。Claude Desktop も同様に修正しています。
- **GitHub Copilot 経由で Gemini モデルを使うと、長いセッションのキャッシュヒット率が約 27% にとどまる問題**（関連：[#9613](https://github.com/farion1231/cc-switch/issues/9613)）：Claude Code は毎ターンシステムメッセージを 1 つ追加しますが、Copilot はそれらをすべてリクエストの先頭に移しているとみられ、リクエストの先頭が毎ターン変わっていました。現在は Copilot 上の Gemini モデルに限り、会話の途中のシステムメッセージを元の位置のままユーザーメッセージとして送るため、先頭が変わらなくなりました。ほかのプロバイダーやモデルには影響しません。
- **GitHub Copilot 経由で Fable モデルを使い 1M にチェックを入れると、リクエストが 400 になる問題**：Copilot には 1M 版の Claude モデルがないため、同じバージョンの通常モデルにフォールバックするようにしました。Copilot のモデル一覧を取得した後は、1M 版がなく、コンテキストも 1M に満たないモデルでは 1M にチェックを入れられなくなります。すでにチェックが入っているものは警告に一覧表示されるので、チェックを外すことをおすすめします。Claude Code は引き続き 1M としてコンテキストを計画するためです。
- **設定で Hermes の設定ディレクトリを変更した後、プロバイダーが新しいディレクトリに書き込まれない問題**（[#9567](https://github.com/farion1231/cc-switch/pull/9567)）。
- **MCP の接続テストや DeepSeek Harness のログインで一度内部エラーが起きると、CC Switch を再起動するまで使えなくなる問題**（[#9572](https://github.com/farion1231/cc-switch/pull/9572)）。
- **プロバイダー名、アドレス、モデル名に mistral という文字列が含まれていると、思考の強度の扱いで Mistral と判定される問題**（[#9573](https://github.com/farion1231/cc-switch/pull/9573)）：現在は公式アドレス `api.mistral.ai` だけで判定します。
- Qwen4 Max の価格を追加しました（[#9612](https://github.com/farion1231/cc-switch/pull/9612)）。

---

### アップグレードに関する注意

**データベースのバージョンが 26 から 27 に上がります**。スキルリポジトリがどのサイトにあるかを記録するためです。アップグレード前にデータベースは自動でバックアップされます。アップグレード後に旧バージョンに戻すと、旧バージョンではデータベースのバージョンが新しすぎると表示され、開けなくなります。

---

### 謝辞

[@SaladDay](https://github.com/SaladDay)（S3 の設定クリア、Hermes の設定ディレクトリの同期、Mistral の判定、ロックの復旧、および今回の約 45 件の PR によるコード整理：大きなファイルの分割、重複したロジックの統合、使われていないコードと UI 文言の削除、フロントエンドとバックエンドの整合性テストの追加）、[@paulo-t](https://github.com/paulo-t)（GitLab のスキルリポジトリ）、[@EdwinDigital](https://github.com/EdwinDigital)（Copilot モデルの画像対応）、[@Dopetaiga](https://github.com/Dopetaiga)（S3 サービスの選択の保持）、[@kilingzhang](https://github.com/kilingzhang)、[@xiaoyx1107](https://github.com/xiaoyx1107)（中国のクラウドサービスの S3 アドレス）、[@yreidev](https://github.com/yreidev)（Qwen4 Max の価格）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@xzxiaoshan](https://github.com/xzxiaoshan)、[@mercutiojohn](https://github.com/mercutiojohn)、[@axlrose](https://github.com/axlrose)、[@LeenixP](https://github.com/LeenixP)、[@loseheart-dev](https://github.com/loseheart-dev)、[@kebe7jun](https://github.com/kebe7jun)、[@hurleychin](https://github.com/hurleychin) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.33] - 2026-11-15

今回のリリースでは、サードパーティのプロバイダーから Claude 公式に切り替えた後も、すでに開いている Claude Code のセッションが前のプロバイダーにリクエストを送り続け、セッションを開き直さないと元に戻らない問題を修正しました。プランのクォータ照会に **Ollama Cloud** を追加し、「アカウント」ページの **Antigravity アカウントの切り替え**が Windows にも対応しました。

このほか、Claude Code / Claude Desktop のプロバイダーで Gemini Native 形式を選ぶと、モデル一覧の取得が常に「API Key が無効か、権限がありません」になる問題、一部のサービスでモデル一覧の取得が Cloudflare にブロックされる問題、Antigravity Orchestrator の一部のリクエストがまだ「価格未設定」と表示される問題、一部の NAS で WebDAV 同期がまったく使えない問題、WebDAV / S3 のアップロードに失敗すると「request build failed」としか表示されない問題、ネットワークの一時的な不調で xAI アカウントが再ログインを求められる問題、Skill の更新が途中で失敗すると元の Skill が削除される問題などを修正しました。

---

### 新機能

#### Ollama Cloud のプランのクォータ

アドレスが `ollama.com` のプロバイダーで、Token Plan のクォータを照会できるようになりました（要望は [#9382](https://github.com/farion1231/cc-switch/issues/9382)）。現行のプランでは今期のプラン内クォータの残り割合とリセット時刻を、旧プランでは 5 時間と週間の 2 つの枠の残り割合を表示します。別途購入したクレジットは表示しません。従量課金のアカウントにはプランのクォータがないため、その理由を表示します。ローカルで動かしている Ollama（`localhost:11434`）にはプランがないため、対象になりません。

- 新たに追加した、またはワンクリックでインポートした Ollama Cloud のプロバイダーは、クォータ照会がデフォルトでオンになります。既存のプロバイダーは、カードの「利用状況を設定」をクリックすると「Token Plan」テンプレートが自動で選ばれるので、「利用状況照会を有効にする」をオンにして保存してください。

#### Windows で Antigravity アカウントを切り替え

「アカウント」ページの Antigravity アカウントの切り替えはこれまで macOS だけの対応でしたが、Windows でも使えるようになりました。切り替えた後は agy が新しいアカウントを読み込みます。Antigravity の公式カードではアカウントを紐付けて、紐付けたアカウントのクォータを確認でき、ターミナルを開く前にはどのアカウントに切り替えるかも表示します。Linux はまだ対応していません。

---

### 修正

- **サードパーティのプロバイダーから Claude 公式に切り替えた後も、すでに開いている Claude Code のセッションが前のプロバイダーにリクエストを送り続け、セッションを開き直さないと元に戻らない問題**（[#9247](https://github.com/farion1231/cc-switch/pull/9247)、関連：[#7808](https://github.com/farion1231/cc-switch/issues/7808)、[#3057](https://github.com/farion1231/cc-switch/issues/3057)）：実行中の Claude Code は `settings.json` で追加・変更された環境変数しか読み込まず、削除された変数はセッションに残ったままになります。現在は切り替え時に、削除するアドレス、認証情報、モデルマッピングをまず空の値として書き込むため、開いているセッションでも次のリクエストから前のプロバイダーを使わなくなり、約 10 秒後にファイルから削除します。セッションの起動時に決まるメインモデル（`ANTHROPIC_MODEL`）は切り替わりません。前のプロバイダーでこれを設定していた場合は、切り替えた後にモデルメニューで一度 Default を選ぶか、新しいセッションを開いてください。
- **Claude Code / Claude Desktop のプロバイダーで Gemini Native 形式を選ぶと、「モデル一覧を取得」が常に「API Key が無効か、権限がありません」になる問題**：現在は Google が求める方法で Key を渡します。ルーティング経由の実際のリクエストはもともと正常で、影響を受けていたのはモデル一覧の取得だけです。また、Pi、Oh My Pi、Kimi Code で Google の API を使うプロバイダーは、これまでモデル一覧が最大 50 件まででしたが、すべて表示されるようになりました。
- **モデル一覧を取得するとき、Cloudflare の背後にある一部のサービスがリクエストをそのまま拒否し、「API Key が無効か、権限がありません」と誤って表示される問題**（[#7429](https://github.com/farion1231/cc-switch/pull/7429)、関連：[#7427](https://github.com/farion1231/cc-switch/issues/7427)）：リクエストにデフォルトで User-Agent を付けるようにしました。プロバイダーやリクエストヘッダーで User-Agent を設定している場合は、引き続きその設定が優先されます。
- **Antigravity で Orchestrator を選ぶと、一部のリクエストがまだ「価格未設定」と表示される問題**（[#9542](https://github.com/farion1231/cc-switch/pull/9542)、関連：[#9493](https://github.com/farion1231/cc-switch/issues/9493)）：「Gemini 4 Hydrogen (Orchestrator)」と表示されるステップは Gemini 4 Hydrogen の料金で計算し、直近 30 日以内の履歴にも料金を補います。カスタム価格は引き続き優先されます。
- **一部の NAS で WebDAV 同期がまったく使えず、接続テスト、アップロード、ダウンロードがすべて失敗する問題**（[#5623](https://github.com/farion1231/cc-switch/pull/5623)、関連：[#5621](https://github.com/farion1231/cc-switch/issues/5621)）：これらの NAS は、共有フォルダーがすでに存在していても「ディレクトリの作成」に 400 を返します。以前はそこで中断していましたが、現在はディレクトリが存在するかどうかをもう一度確認します。
- **WebDAV / S3 のアップロードがサーバーによって途中で切断されたとき、「request build failed」としか表示されない問題**（関連：[#9559](https://github.com/farion1231/cc-switch/issues/9559)）：現在は、リクエストを組み立てられなかったのか、送信中に失敗したのかを区別し、具体的な原因も添えるため、ネットワーク、TLS、サーバーのどこに問題があるのかを判断しやすくなりました。アドレスに含まれるパスワードや署名パラメーターはエラーに表示されません。
- **S3 の自動同期をオフにした後でも、もう一度アップロードされることがある問題**（[#9528](https://github.com/farion1231/cc-switch/pull/9528)）：別の同期の実行中に待機していた自動アップロードは、開始する前に設定を読み直すようになり、その間に自動同期または S3 同期をオフにした場合はアップロードしません。WebDAV はもともとこの動作です。
- **xAI アカウントのクォータを照会すると、ネットワークの一時的な不調や xAI 側のサービスエラーでも再ログインを求められる問題**（[#9526](https://github.com/farion1231/cc-switch/pull/9526)、関連：[#9522](https://github.com/farion1231/cc-switch/issues/9522)）：ログインが本当に無効になった場合だけ再ログインを求めるようにしました。一時的なエラーは通常どおりエラーとして表示し、前回取得したクォータを残したまま、次回の照会で再試行します。
- **デフォルトではない xAI アカウントの期限が切れると、「アカウント」ページで選んでいたデフォルトアカウントが別のアカウントに変わってしまう問題**（[#9548](https://github.com/farion1231/cc-switch/pull/9548)、関連：[#9543](https://github.com/farion1231/cc-switch/issues/9543)）。
- **Skill の更新中にコピーが途中で失敗すると、元の Skill が削除されているのに、一覧ではインストール済みと表示される問題**（関連：[#9521](https://github.com/farion1231/cc-switch/issues/9521)）：新しいバージョンを完全にコピーし終えてから置き換えるようにし、失敗した場合は元のバージョンを残します。
- **Codex がルーティング経由で Chat 形式に変換されるとき、ツール定義の `required: null` が検証の厳しい上流に拒否される問題**（[#7023](https://github.com/farion1231/cc-switch/pull/7023)、関連：[#7019](https://github.com/farion1231/cc-switch/issues/7019)）。
- **macOS / Linux でシェル設定ファイルのパスにコロンが含まれていると、「競合する環境変数を検出しました」で変数を削除または復元すると失敗する問題**（[#7170](https://github.com/farion1231/cc-switch/pull/7170)、関連：[#7169](https://github.com/farion1231/cc-switch/issues/7169)）。
- **PIPELLM、AICodeWith、E-FlowCode の Pi プリセットで、モデル選択に古いモデル名が表示される問題**（[#9514](https://github.com/farion1231/cc-switch/pull/9514)）：たとえば Claude Opus 5.5 が claude-opus-5 と表示されていましたが、実際にリクエストしていたのは新しいモデルです。これらのプリセットから生成される DeepSeek Harness、Copilot CLI、Oh My Pi、MiniMax Code、Kimi Code のプリセットもあわせて修正しました。追加済みのプロバイダーは、保存されていた名前をそのまま使います。
- **`api.commandcode.ai/providers` のようなアドレスのプロバイダーが、Command Code のプランとしてクォータを照会されてしまう問題**（[#9518](https://github.com/farion1231/cc-switch/pull/9518)）。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（Claude 公式に切り替えた後、開いているセッションも切り替わるようにする修正、および言語一覧の一元管理）、[@ziyangxiami](https://github.com/ziyangxiami)（Hydrogen Orchestrator の料金計算）、[@SailingLoong](https://github.com/SailingLoong)（モデル一覧取得時の User-Agent）、[@stofancy](https://github.com/stofancy)（WebDAV の NAS 互換性）、[@HaiYangBG1](https://github.com/HaiYangBG1)（xAI アカウントの 2 件の修正、Skill の更新に失敗したとき元のバージョンを残す修正）、[@GalaxyKW](https://github.com/GalaxyKW)（Codex のツール定義の `required`）、[@cuishuang](https://github.com/cuishuang)（環境変数のパスに含まれるコロン）、[@SaladDay](https://github.com/SaladDay)（Pi プリセットのモデル名、Command Code のアドレス判定、S3 の自動同期、および WebDAV と S3 の同期コードの統合、言語一覧の一元管理、フロントエンドとバックエンドの定数の照合などの内部整理）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@Lawgk](https://github.com/Lawgk)、[@eDramas](https://github.com/eDramas)、[@xinluke](https://github.com/xinluke)、[@JImmyHui2017](https://github.com/JImmyHui2017)、[@liuxixiang11](https://github.com/liuxixiang11)、[@WindowsXP-PLUS](https://github.com/WindowsXP-PLUS) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.32] - 2026-11-14

今回のリリースでは、**アップデートのバックグラウンド自動ダウンロード**を追加しました。「設定 → 情報」で「アップデートを自動でダウンロード」をオンにすると、新しいバージョンをバックグラウンドでダウンロードして検証し、右下にインストールするかどうかを確認する通知を表示します。確認なしに再起動することはありません。「設定 → ネットワーク」には **IP 診断**を追加し、CC Switch がグローバルプロキシ、一時プロキシ、または現在のネットワークで接続したときの出口 IP と地域を確認できるようになりました。

このほか、Codex がルーティング経由でプロバイダーを切り替えて古いセッションを再開すると、上流がいったん 200 を返した後に「復号できない」と報告し、そのターン全体が失敗する問題、Codex がルーティングまたは集約モードで Mistral AI に接続するとリクエストが 422 になる問題、CC Switch 内部のある操作が一度クラッシュすると、再起動するまでトレイが空になりプロバイダーを切り替えられなくなる問題、mise でインストールしたツールが「アプリ」ページに 2 件のインストールとして表示される問題などを修正しました。

---

### 新機能

#### アップデートのバックグラウンド自動ダウンロード

「設定 → 情報」に「アップデートを自動でダウンロード」スイッチを追加しました。デフォルトはオフで、デバイスごとに設定します。

- オンにすると、CC Switch の起動から 1 分後に 1 回確認し、その後は 6 時間ごとに確認します。新しいバージョンがあれば、バックグラウンドでダウンロードして検証します。
- ダウンロードが終わると、メイン画面の右下でインストールするかどうかを確認します。インストールすると CC Switch が再起動し、ローカルルーティングを経由中のリクエストは中断されるため、「インストールして再起動」をクリックしない限りインストールは行いません。ルーティングがオンのときは、通知にその旨を表示します。
- 「後で」をクリックしても、このバージョンの通知を再び出さなくなるだけです。設定の赤いドット、「情報」ページのボタン、トレイメニューとクイックパネルに追加された「再起動して vX に更新」からは引き続きインストールできます。
- ポータブル版と Linux の deb / rpm パッケージでは自動インストールができないため、スイッチはグレーアウトし、理由を表示します。

#### IP 診断

「設定 → ネットワーク」のグローバルプロキシの下に IP 診断を追加しました（[#9449](https://github.com/farion1231/cc-switch/pull/9449)、要望は [#9448](https://github.com/farion1231/cc-switch/issues/9448)）。保存済みのグローバルプロキシを選ぶか、一時プロキシ（今回の検査にだけ使い、保存しません）を入力して「IP を検査」をクリックすると、出口 IP、2 つの検査サービスの結果が一致しているかどうか、国・地域、都市、ISP などの情報を表示します。グローバルプロキシを設定していない場合は、システムプロキシまたは直接接続で検査します。プロキシを指定した場合、プロキシに接続できなくても直接接続には切り替えません。

- クリックしたときだけ実行し、icanhazip.com と ipify.org に接続して、観測した IP を ipwho.is に送って位置を照会します。
- 検査するのは CC Switch 自身がこの経路で接続したときの出口で、Claude Code や Codex などのクライアントの出口と同じとは限りません。

#### その他

- **GitHub Copilot リバースプロキシのプロバイダーカードに、紐付けた GitHub アカウントを表示**（[#9228](https://github.com/farion1231/cc-switch/pull/9228)、要望は [#9480](https://github.com/farion1231/cc-switch/issues/9480)）：これまでは GitHub Copilot の公式サイトの URL しか表示されず、複数のアカウントを使っていると区別できませんでした。紐付けていない場合は「アカウント」ページのデフォルトアカウントを表示し、メモを入力している場合はメモを優先します。

---

### 修正

- **Codex がルーティング経由でプロバイダーを切り替えて古いセッションを再開すると、上流がいったん 200 を返した後に「Encrypted function output content could not be decrypted or decoded」と報告し、Codex が 5 回再接続した後にそのターン全体が失敗する問題**（[#9476](https://github.com/farion1231/cc-switch/issues/9476)）：リクエストに前のプロバイダーが生成した思考の記録や暗号化された内容が含まれている場合、CC Switch は上流が出力を始めるまで待ってから Codex に渡します。その時点で拒否されたら、これらの内容を取り除いて同じプロバイダーで自動的に 1 回再試行するため、セッションを続けられます。こうした内容を含まないリクエストは、これまでどおりそのままストリーミングで返します。
- **Codex がルーティングまたは集約モードで Mistral AI に接続すると、リクエストが 422 `extra_forbidden` になる問題**（[#9507](https://github.com/farion1231/cc-switch/issues/9507)）：Codex が付ける Responses 専用のフィールド、Mistral 上の DeepSeek / GLM モデル向けに自動で付けていた思考パラメーター、ツールを一度使った後は毎ターン付く `reasoning_content` を、`api.mistral.ai` に送るときはすべて取り除くようにしました。ほかの上流には影響しません。
- **CC Switch 内部のある操作が一度クラッシュすると、トレイメニューが空になり、プロバイダーを切り替えられず、終了時に直接接続にも戻せなくなって、再起動するしかなかった問題**（[#9472](https://github.com/farion1231/cc-switch/pull/9472)、[#9483](https://github.com/farion1231/cc-switch/pull/9483)、関連：[#8058](https://github.com/farion1231/cc-switch/issues/8058)）：データベース、設定、設定ファイルの書き込み、MCP、プロンプト、料金、バックアップなどの操作は、クラッシュの後も回復できるようになりました。クラッシュ時に書き込みが終わっていなかった変更はロールバックされます。
- **GitHub Copilot 経由で Claude Code / Claude Desktop を使うと、Grok のように Copilot で Responses API にしか対応していないモデルが「not accessible via the /chat/completions endpoint」になる問題**（[#6954](https://github.com/farion1231/cc-switch/issues/6954)、[#9473](https://github.com/farion1231/cc-switch/pull/9473)）：こうしたモデルは Responses API を使うようにしました。両方の API に対応しているモデルは変わりません。
- **Antigravity で Orchestrator を選ぶと、使用量がすべて 1 つの仮想モデル名で記録され、料金が 0 になる問題**（[#9493](https://github.com/farion1231/cc-switch/issues/9493)、[#9494](https://github.com/farion1231/cc-switch/pull/9494)）：各ステップで実際に使われたモデルで料金を計算するようにし、Gemini 4 Hydrogen の料金を追加しました。取り込み済みの Antigravity の履歴は一度だけ解析し直し、料金を補います。
- **「Codex セッション履歴を統一」をオンにしたり履歴を移行したりした後、数か月前のセッションが `codex resume` の一番上に並ぶ問題**（[#3866](https://github.com/farion1231/cc-switch/issues/3866)、[#9471](https://github.com/farion1231/cc-switch/pull/9471)）：通常の `.jsonl` セッションファイルを書き換えるときも、元の更新日時を保持するようにしました。圧縮されたファイルはもともと保持されていました。すでに変わってしまった更新日時は元に戻りません。
- **Hermes で削除したプロバイダーが、CC Switch で削除ボタンがグレーアウトしたままになる問題**（[#4816](https://github.com/farion1231/cc-switch/issues/4816)、[#9470](https://github.com/farion1231/cc-switch/pull/9470)）：Hermes にもう存在しないプロバイダーは編集・削除できるようになりました。Hermes の設定を読み込めない場合は、これまでどおりロックされます。
- **プリセットから OpenClaw のプロバイダーを追加すると、`/model` に表示されるのがフォームで最終的に保存したモデルではなく、プリセットに含まれるモデルになる問題**（[#9474](https://github.com/farion1231/cc-switch/pull/9474)、関連：[#6729](https://github.com/farion1231/cc-switch/issues/6729)）：フォームで削除したモデルは表示されなくなり、追加したモデルも選べるようになりました。プリセットを変更せずにそのまま保存した場合は、プリセットのモデルをすべて登録します。既存のプロバイダーを編集した場合はまだ同期されず、#6729 で引き続き対応中です。
- **mise でインストールしたツールが「アプリ」ページに 2 件のインストールとして表示される問題（mise を Homebrew でインストールした場合は、そのうち 1 件が homebrew と表示される）**（[#9515](https://github.com/farion1231/cc-switch/issues/9515)）：mise の shim は、実際に指しているインストールとして数えるようにしました。
- **ウィンドウの高さが低いと、「ターミナルを開く」ダイアログの確認ボタンが画面外に押し出されてクリックできない問題**（[#9478](https://github.com/farion1231/cc-switch/issues/9478)）：ダイアログの内容だけをスクロールできるようにし、ボタンを下部に固定しました。「追加の引数（任意）」の入力欄で Enter キーを押しても、そのままターミナルを開けます。
- **使用量ページの為替レートの状態表示に句点がなく、後ろの説明とつながって見える問題**（[#9436](https://github.com/farion1231/cc-switch/pull/9436)）。

---

### 謝辞

[@khazic](https://github.com/khazic)（IP 診断）、[@SaladDay](https://github.com/SaladDay)（データベースのロックのクラッシュ後の回復、Copilot で Responses にしか対応していないモデル、Codex セッションの更新日時、Hermes で削除したプロバイダー、OpenClaw のモデル登録、およびアプリ機能表、管理アカウントの判定、プリセットのモデル一覧の重複解消、不要なコードの削除などの内部整理）、[@YUZHEthefool](https://github.com/YUZHEthefool)（設定と設定ファイルのロックのクラッシュ後の回復）、[@Yanxcyan](https://github.com/Yanxcyan)（データベースのロック回復の最初の案）、[@ziyangxiami](https://github.com/ziyangxiami)、[@lyfuci](https://github.com/lyfuci)（Antigravity Orchestrator の料金計算）、[@allenxu09](https://github.com/allenxu09)（Antigravity Orchestrator の料金計算、設定ファイルのロックのクラッシュ後の回復）、[@anysdk2023](https://github.com/anysdk2023)（Copilot カードのアカウント表示）、[@jantodec](https://github.com/jantodec)（Codex から Mistral への接続の 422）、[@minimote](https://github.com/minimote)（為替レートの状態表示の句点）、[@1clipse](https://github.com/1clipse)（使用量グラフの数値の書式）の貢献に感謝します。

問題の報告と再現情報の提供に協力してくださった [@JinLin-Yu](https://github.com/JinLin-Yu)、[@Swcmb](https://github.com/Swcmb)、[@w-up](https://github.com/w-up)、[@CWY963725470](https://github.com/CWY963725470)、[@mangohl](https://github.com/mangohl)、[@h0pely](https://github.com/h0pely)、[@xiaoqiu5307-max](https://github.com/xiaoqiu5307-max)、[@hueifeng](https://github.com/hueifeng) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.31] - 2026-11-12

今回のリリースでは、管理対象アプリに **Tencent WorkBuddy** を追加しました。カスタムモデルは WorkBuddy 自身のモデル設定に書き込まれ、WorkBuddy の中でそのまま選べます。また、複数の WorkBuddy アカウントを切り替えることができ、切り替える前に各アカウントのプラン、残りのクレジット、有効期限を確認できます。インターフェースに**ドイツ語**を追加し、README もインターフェースの 8 つの言語すべての版がそろいました。

このほか、Claude Code がルーティング経由で OpenAI Responses 形式の中継サービスに接続すると、同じ中継サービスによってセッションが別々の Azure リソースに振り分けられた後、毎ターン 400 になって続けられなくなる問題、ルーティング経由で Gemini Native 形式の上流に接続すると、並列ツール呼び出しで 400 になり、キャッシュヒット率も低い問題、macOS でトレイのツールチップが画面に表示されたままになる問題、Codex で再開した古い会話の使用量がまったく取り込まれない問題などを修正しました。

---

### 新機能

#### WorkBuddy

Tencent WorkBuddy が新しい管理対象アプリになりました（[#8757](https://github.com/farion1231/cc-switch/pull/8757)、要望は [#4802](https://github.com/farion1231/cc-switch/issues/4802)、[#5802](https://github.com/farion1231/cc-switch/issues/5802)、[#7419](https://github.com/farion1231/cc-switch/issues/7419)、[#7076](https://github.com/farion1231/cc-switch/issues/7076)）。OpenCode と同じく、複数のプロバイダーを同時に有効にできます：

- **カスタムモデル**：「追加」をクリックすると、プロバイダーのモデルが WorkBuddy 自身の `models.json` に書き込まれ、WorkBuddy のモデル選択に「名前:モデル ID」と表示されます（名前が空のときは「ベンダー表示名」を使います）。WorkBuddy の中で自分で追加したモデルはそのまま残ります。WorkBuddy のカスタムモデルは OpenAI Chat Completions 形式にのみ対応しています。
  - プリセットのモデルは WorkBuddy のモデル選択で思考レベルを選べます（たとえば Kimi K3.1 Pro の low / high / max）。
  - WorkBuddy は現在、同じモデル ID を 2 回使うことに対応していません。プリセットを選ぶと、ほかのカードですでに使われているモデルをスキップし、どのカードで使われているかを表示します。重複したモデル ID を手動で入力すると、その箇所が示され、保存できません。
- **公式アカウント**：WorkBuddy でログインしたことのあるアカウントは自動で「アカウント」ページに取り込まれ、ニックネーム、プラン、残りのクレジット、クレジットの有効期限（3 日以内に期限が切れる場合はオレンジ色）を表示します。アカウントを切り替える方法は 2 つあります：このアカウントを紐付けた「WorkBuddy 公式ログイン」カードを追加するか、「アカウント」ページでこのアカウントのメニューから「WorkBuddy をこのアカウントに切り替え」をクリックします。
  - **切り替える前に WorkBuddy を完全に終了してください**（メニューバー / トレイを含む）。終了しないと、WorkBuddy が現在のログインを書き戻してしまいます。
  - 「別のアカウントでログイン」は、このパソコン上で WorkBuddy をログイン画面で止めるだけで、サーバー側で現在のアカウントをログアウトすることはありません。取り込み済みのアカウントには引き続き切り替えて戻せます。
  - プランとクレジットは、WorkBuddy が起動していて、そのアカウントでログインしているときにのみ取得でき、取得した結果はキャッシュして表示します。
- **MCP、Skills、プロンプト**：WorkBuddy の `mcp.json`、Skills フォルダー、グローバルプロンプト `CODEBUDDY.md` に同期します。WorkBuddy のコネクタが管理する MCP エントリは変更しません。
- **セッション管理と使用量統計**：WorkBuddy のセッションを一覧表示し、セッションログから使用量を取り込みます。セッションをターミナルで再開することはできません。

#### ドイツ語のインターフェースと 8 言語の README

- **ドイツ語**：初回起動時にシステムの言語に合わせて自動で選ばれ、トレイメニューとクイックパネルも翻訳済みです。プライバシーフィルターのプレースホルダーは、ドイツ語のインターフェースでも韓国語・ロシア語と同じく当面は英語を使います。
- README に繁体字中国語、韓国語、トルコ語、ロシア語の版を追加し、インターフェースの 8 つの言語と一対一で対応するようになりました。

#### その他

- **Skills ページ右上の「⋯」メニューから直接「今すぐ再同期」を実行できるように**（[#9417](https://github.com/farion1231/cc-switch/issues/9417)）：「保存と同期」の中を探す必要がなくなりました。
- **セッション管理で「プロジェクト別」にグループ化したとき、Codex デスクトップ版でどのプロジェクトにも属さない会話を「Codex チャット」の 1 グループにまとめるように**（[#9415](https://github.com/farion1231/cc-switch/issues/9415)）：会話ごとに別々のグループになることはなくなりました。
- **リクエストログのステータスコードの絞り込みに 403、404、502、503、504、520、529 を追加**（[#9425](https://github.com/farion1231/cc-switch/issues/9425)）。

---

### 変更

- **プライバシーフィルターをリクエスト送信前の最後のステップで適用するように変更**（[#9460](https://github.com/farion1231/cc-switch/pull/9460)）：これまではリクエストがルーティングに入った直後にフィルタしていたため、フェイルオーバーの再試行や、CC Switch 自身が生成する圧縮の要約など、後からリクエストに加わる内容は処理されませんでした。現在は上流に送るたびにフィルタするため、対象範囲が広がりました。ツールの説明文は処理しません。検出も速くなり、結果は以前と同じです。
- **Codex の使用量の取り込みを高速化**（[#9400](https://github.com/farion1231/cc-switch/pull/9400)）：Codex のセッションログを読み込むときの重複した解析とメモリ割り当てを減らしました。

---

### 修正

- **Claude Code / Claude Desktop がルーティング経由で OpenAI Responses 形式の中継サービスに接続すると、ときどき 400「The requested item was created under a different Azure OpenAI resource」になり、その後は同じセッションで毎ターンエラーになる問題**（[#9424](https://github.com/farion1231/cc-switch/issues/9424)）。中継サービスが同じセッションを別々の Azure OpenAI リソースに振り分けたため、セッション履歴に別のリソースが生成した思考の記録が含まれていました。セッションの途中でプロバイダーを切り替えた場合も、同様の `invalid_encrypted_content` になります。現在は上流がこのように拒否した場合、これらの思考の記録を取り除いて自動で 1 回再試行するため、セッションを続けられます。正常なリクエストには影響しません。
- **Claude Code がルーティング経由で Gemini Native 形式の上流に接続すると、並列ツール呼び出しの後に 400「number of function response parts」になる問題**（[#9453](https://github.com/farion1231/cc-switch/issues/9453)）：複数のメッセージに分かれたツールの実行結果を、1 つにまとめてから送るようにしました。
- **Claude Code がルーティング経由で Gemini Native 形式の上流に接続すると、長いセッションのキャッシュヒット率が 2 割程度にとどまる問題**（[#9450](https://github.com/farion1231/cc-switch/issues/9450)）：Claude Code は毎ターン残りトークン数の通知を 1 件追加しますが、これまではそれが履歴全体の先頭に移されていたため、毎ターンの先頭部分が変わっていました。現在は元の位置に残すため、それより前の履歴は毎ターン変わらず、キャッシュにヒットします。
- **Claude Code がルーティング経由で Gemini Native 形式の上流に接続すると、ストリーミングリクエストで記録される使用量が少なく、キャッシュ読み取りがしばしば 0 と記録される問題**（[#9464](https://github.com/farion1231/cc-switch/issues/9464)）。
- **macOS でトレイアイコンの「CC Switch」のツールチップが画面に表示されたままになり、アプリを終了するしかなかった問題**（[#9445](https://github.com/farion1231/cc-switch/issues/9445)、[#9329](https://github.com/farion1231/cc-switch/issues/9329)、[#9446](https://github.com/farion1231/cc-switch/pull/9446)）：macOS ではこのツールチップを表示しないようにしました。問題があるときは、アイコンのドットとクイックパネルでこれまでどおりお知らせします。
- **macOS でほかのアプリがフルスクリーンのとき、メニューバーのアイコンをクリックしてもクイックパネルが表示されない問題**（[#9331](https://github.com/farion1231/cc-switch/issues/9331)）。
- **Claude Code のルーティングモードで、プロバイダーに設定した `CLAUDE_CODE_SUBAGENT_MODEL_FORCE` が `settings.json` に書き込まれない問題**（[#9451](https://github.com/farion1231/cc-switch/issues/9451)、[#9455](https://github.com/farion1231/cc-switch/pull/9455)）：現在はプロバイダーのほかの固有設定と同じくプロバイダーとともに書き込まれ、あなたがグローバルに設定した値も切り替えによって消されることはありません。
- **Codex で終了済みの古い会話を再開した後、新たに発生した使用量がいつまでも取り込まれない問題**（[#9420](https://github.com/farion1231/cc-switch/issues/9420)）。
- **Codex でサードパーティプロバイダーに直接接続しているとき、「直接切替時に公式ログインを保持」をオフにしてもすぐには反映されず、公式カードに切り替えてから戻す必要があった問題**（[#9367](https://github.com/farion1231/cc-switch/issues/9367)）：現在は設定を変更するとすぐに現在のプロバイダーの設定を書き直します。
- **Codex のサードパーティプロバイダーにある公式と同名の GPT モデルで、モデル選択に自分で設定した表示名が表示されない問題**（[#9380](https://github.com/farion1231/cc-switch/issues/9380)）。
- **macOS で Claude Desktop をアンインストールした後も、「アプリ」ページにインストール済みとして表示される問題**（[#9383](https://github.com/farion1231/cc-switch/issues/9383)）：現在は `Claude.app` だけで判定し、残ったデータフォルダーは数えません。
- **Linux の KDE Wayland で、コピーボタンが成功と表示するのに、クリップボードが空か古い内容のままになる問題**（[#9384](https://github.com/farion1231/cc-switch/issues/9384)）。
- **Copilot CLI 公式カードのアカウントのドロップダウンで、アカウントを紐付けない選択肢が「デフォルトアカウントを使用」と書かれていたのに、実際には Copilot CLI 自身の GitHub ログインを使っていた問題**（[#9408](https://github.com/farion1231/cc-switch/issues/9408)）：現在は「Copilot CLI 自身のログインに従う」と表示します。
- **DeepSeek Harness で手動追加したモデルに互換性オプションを設定できなかった問題**（[#9330](https://github.com/farion1231/cc-switch/issues/9330)）：現在は互換性エディターも表示されるため、百煉（DashScope）の互換モードのような `developer` ロールを受け付けないインターフェースでは、このロールをオフにできます。
- **Skill を有効にするときにシンボリックリンクの作成に失敗したと表示されるだけで、具体的な原因がわからない問題**（[#9439](https://github.com/farion1231/cc-switch/issues/9439)）：エラーメッセージにシステムが返したエラーコード（たとえば Windows の `os error 5`）を含めるようにし、権限の問題なのかほかの原因なのかを判断しやすくしました。
- **サイドバー下部の「アプリ」と「設定」が、ドイツ語・トルコ語・ロシア語のインターフェースで途中で切れて表示される問題**。

---

### アップグレードに関する注意

**データベースのバージョンが 25 から 26 に上がります。** MCP と Skills に WorkBuddy のスイッチを追加するためです。アップグレード前にデータベースは自動でバックアップされます。アップグレード後に旧バージョンに戻すと、旧バージョンはデータベースのバージョンが新しすぎると表示し、開けません。

---

### 謝辞

[@Owlbay](https://github.com/Owlbay)（WorkBuddy）、[@allenxu09](https://github.com/allenxu09)（プライバシーフィルターの送信直前での適用、Codex の使用量取り込みの高速化）、[@jinyule](https://github.com/jinyule)（macOS のトレイのツールチップ）、[@zhjyz2](https://github.com/zhjyz2)（`CLAUDE_CODE_SUBAGENT_MODEL_FORCE`）の貢献に感謝します。

要望の提案、問題の報告、再現情報の提供に協力してくださった [@CookieCN](https://github.com/CookieCN)、[@yanglei9491-hue](https://github.com/yanglei9491-hue)、[@pankejia2000](https://github.com/pankejia2000)、[@wengdongyang](https://github.com/wengdongyang)、[@cooper1x](https://github.com/cooper1x)、[@lemonight](https://github.com/lemonight)、[@qmy-it](https://github.com/qmy-it)、[@SunflowerNocturne](https://github.com/SunflowerNocturne)、[@WuFan-sl](https://github.com/WuFan-sl)、[@Ax-For](https://github.com/Ax-For)、[@2489055825](https://github.com/2489055825)、[@njwangcn](https://github.com/njwangcn)、[@hjingsuper](https://github.com/hjingsuper)、[@IT-coder-Yy](https://github.com/IT-coder-Yy)、[@hqing8156-prog](https://github.com/hqing8156-prog)、[@CrazyFigure](https://github.com/CrazyFigure)、[@declandragon](https://github.com/declandragon)、[@zhengzp2019](https://github.com/zhengzp2019)、[@TOBYmiz](https://github.com/TOBYmiz)、[@JiangHe12](https://github.com/JiangHe12) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.30] - 2026-11-11

今回のリリースでは、**プライバシーフィルター**を追加しました。ルーティングモードと集約モードで、ローカルルーティングがリクエストを転送する前に、ユーザー入力とシステムプロンプト内の個人情報とシークレットをプレースホルダーに置き換え、上流に送られないようにできます。既定ではオフで、スイッチは「設定 → データ」にあります。

このほか、Codex がルーティング経由でサードパーティのネイティブ Responses 上流に接続すると、OpenAI だけが受け付けるフィールドがリクエストに含まれてリクエスト全体が拒否される（400 になる）問題、ツール呼び出しの引数に重複したキーが現れると Codex の会話が毎ターン 400 になる問題、Windows でメインウィンドウがタスクバーの下に開いてボタンをクリックできない問題、Antigravity の無料アカウントでクォータを確認すると 403 になり、地域制限のあるアカウントでは原因がわからない問題、Antigravity の使用量同期が毎分すべてのセッションを読み直して CPU を占有する問題などを修正しました。

---

### 新機能

#### プライバシーフィルター

オンにすると、ローカルルーティングはリクエストを転送する前に、ユーザー入力とシステムプロンプト内の個人情報とシークレットを `[メール]`、`[シークレット]` のようなプレースホルダーに置き換えます（[#8951](https://github.com/farion1231/cc-switch/pull/8951)）。スイッチは「設定 → データ → プライバシーフィルター」にあり、既定ではオフです。

- **置き換えるもの**：メールアドレス、中国本土の携帯電話番号、身分証番号、銀行カード番号、IPv4 アドレス（127.0.0.1 のようなループバックアドレスを除く）、および API Key、Token、秘密鍵、「password: …」「api_key=…」のようなパスワード類。
- **変更しないもの**：モデルの応答、思考内容、ツール呼び出しの引数、画像。
- **ツールの実行結果**（ファイル内容、コマンド出力など）は既定では処理せず、「ツールの実行結果もフィルタする」サブスイッチでオンにできます。オンにするとモデルにはプレースホルダーしか見えないため、ファイルの編集が元のテキストと一致せずに失敗したり、ファイル全体を書き直すときにプレースホルダーがあなたのファイルに書き戻されたりすることがあります。許容できることを確認してからオンにしてください。
- ルーティングモードと集約モードでのみ有効です。直接接続モードではリクエストが CC Switch を経由しないため、フィルタされません。
- 処理はすべてこのパソコン上のルール照合で行い、モデルは一切呼び出しません。置き換えは元に戻せず、プレースホルダーは表示言語に合わせて切り替わります（韓国語・ロシア語の UI では当面英語のプレースホルダーを使います）。ルールは [packyme/privacy-filter](https://github.com/packyme/privacy-filter) から移植しました。

#### 新しいモデルの価格

- Claude Fable 5.2（[#9426](https://github.com/farion1231/cc-switch/pull/9426)）と Gemini 4 Carbon（[#9421](https://github.com/farion1231/cc-switch/pull/9421)、11 月 30 日までの導入価格）の価格を組み込み、使用量統計に「価格未設定」と表示されなくなりました。自分で価格を入力済みの場合は上書きしません。

---

### 変更

- **プロバイダー編集画面の表示を高速化**（[#9357](https://github.com/farion1231/cc-switch/pull/9357)）：これまでは再起動後に初めて編集をクリックすると 1〜2 秒待たされ、プロバイダーが多いと編集画面の開閉でも一瞬引っかかり、名前欄への入力も反応が鈍いことがありました。現在は起動後のアイドル時に編集画面を事前に読み込み、開く・閉じる・入力のいずれでもリスト全体が遅くならなくなりました。
- **Codex OAuth カードにアカウントを表示**（[#9300](https://github.com/farion1231/cc-switch/pull/9300)）：Claude Code と Claude Desktop の Codex OAuth プロバイダーカードのサブタイトルを、ChatGPT の料金ページの URL から「アカウント · プラン」に変更し、ほかの公式アカウントカードとそろえました。
- **Copilot の公式ログインカードを「追加済み」に統合**：独立したグループではなくなり、追加済みプロバイダーの先頭に並びます。
- **`SKILL.md` を手動で編集した後、Skills ページの名前と説明が更新されるように**（[#9316](https://github.com/farion1231/cc-switch/pull/9316)、関連 [#7848](https://github.com/farion1231/cc-switch/issues/7848)）：確認はバックグラウンドで行い、Skills ページを開いたときやスイッチを切り替えたときにすべてのスキルフォルダーをスキャンすることはなくなりました。

---

### 修正

- **Codex がルーティング経由でサードパーティのネイティブ Responses 上流に接続すると、リクエスト全体が拒否されて 400 になる問題**（[#9042](https://github.com/farion1231/cc-switch/issues/9042)、[#9077](https://github.com/farion1231/cc-switch/pull/9077)）。v4.0.28 から、ChatGPT にログインしている場合はサードパーティのルーティングも Codex 組み込みの `openai` として書き込むようになったため、Codex は OpenAI 自身しか受け付けないフィールドを含めて送るようになり、LM Studio、LiteLLM や一部の中継サービスのような検証の厳しい上流がリクエスト全体を拒否していました。現在はサードパーティに送るとき、Codex 自身が OpenAI 以外の上流に対して行う処理に合わせて、これらのフィールドをすべて取り除きます。公式カードと「アカウント」ページの ChatGPT アカウントには影響しません。
- **ツール呼び出しの引数に重複したキーが現れると、Codex の会話が毎ターン 400 になり、続けられなくなる問題**（[#9339](https://github.com/farion1231/cc-switch/issues/9339)、[#9341](https://github.com/farion1231/cc-switch/pull/9341)）。モデルはまれに 1 回のツール呼び出しで同じ引数を 2 回書くことがあり、Codex は毎ターン履歴をそのまま再送するため、検証の厳しい上流が拒否し続けていました。現在はサードパーティのネイティブ Responses 上流に送る前に、重複したキーは最後の 1 つだけを残します。公式には影響しません。
- **Windows でメインウィンドウを開くと下半分がタスクバーに隠れ、更新ダイアログのボタンをクリックできず、再起動しても同じだった問題**（[#9206](https://github.com/farion1231/cc-switch/issues/9206)、[#9336](https://github.com/farion1231/cc-switch/pull/9336)）。現在は起動時にウィンドウを画面の作業領域内に戻し、大きすぎる場合は縮小します。macOS で Dock に隠れる場合も同様です。
- **Antigravity の無料アカウントでクォータを確認すると「403 You do not have a valid license of this product」になる問題、地域制限のあるアカウントが「アカウント」ページでは通常どおりクォータを表示し、ログインできない理由がわからない問題**（[#9413](https://github.com/farion1231/cc-switch/issues/9413)、[#9414](https://github.com/farion1231/cc-switch/pull/9414)）。現在はクォータの確認方法を `agy` と同じにしました。Google がアカウントを利用不可と判断した場合（たとえば地域が対象外の場合）は、Google が示した理由を表示します。
- **`agy` を 1.5 にアップグレードすると、「アカウント」ページが使用中の Antigravity アカウントを認識できない問題、アカウントを切り替えても、アカウントを紐付けていない Antigravity 公式カードのクォータが前のアカウントのままになる問題**（[#9318](https://github.com/farion1231/cc-switch/issues/9318)、[#9320](https://github.com/farion1231/cc-switch/pull/9320)）。
- **Antigravity のセッションが多いと、CC Switch がバックグラウンドで CPU コアを 1 つ使い切り、大量のディスク読み込みを続ける問題**（[#9346](https://github.com/farion1231/cc-switch/pull/9346)）。これまでは毎分すべてのセッション記録を 2 回丸ごと読み込んでいましたが、現在は変化のないセッションをスキップします。
- **ルーティング経由で Gemini を使うと、ストリーミングリクエストの使用量が実際に応答したモデルではなくリクエスト内のモデル名で記録される問題、Vertex AI 形式の上流で成功したリクエストが使用量統計に記録されない問題**（[#7738](https://github.com/farion1231/cc-switch/issues/7738)、[#7740](https://github.com/farion1231/cc-switch/pull/7740)）。
- **Copilot の自前の Key を使うプロバイダーで、「コンテキストウィンドウ」と「最大出力トークン」を入力し「最大入力トークン」を入力していないモデルの入力が 128K に制限されたままになる問題**：現在は「コンテキストウィンドウ − 最大出力トークン」を最大入力トークンとして書き込みます。自分で入力した値は変更しません。
- **Windows で Copilot CLI がインストールされておらず VS Code がインストールされているとき、Copilot CLI が「インストール済み・実行不可」と表示される問題**：VS Code に付属する Copilot のプレースホルダープログラムを Copilot CLI と見なさなくなり、正しく未インストールと表示されます。
- **macOS と Linux で、アップグレード後に表示される更新の概要が押しつぶされ、1 行しか見えない問題**（[#9401](https://github.com/farion1231/cc-switch/pull/9401)）。
- **OpenCode の Oh My OpenCode Slim フォームで、どのボタンをクリックしても反応しない問題**（[#2067](https://github.com/farion1231/cc-switch/issues/2067)、[#3905](https://github.com/farion1231/cc-switch/pull/3905)）。
- **v3.7.0〜v3.8.0 のリリースノート下部の README / CHANGELOG リンクが開けない問題**（[#7744](https://github.com/farion1231/cc-switch/issues/7744)、[#7750](https://github.com/farion1231/cc-switch/pull/7750)）。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（プライバシーフィルター、プロバイダー編集画面の高速化）、[@allenxu09](https://github.com/allenxu09)（プライバシーフィルター、Codex OAuth カードのアカウント表示、更新の概要が押しつぶされる問題）、[@yukitakasama](https://github.com/yukitakasama)（OpenAI 専用の Codex フィールド）、[@mo2g](https://github.com/mo2g)（ツール引数の重複キー）、[@HEOJUNFO](https://github.com/HEOJUNFO)（タスクバーに隠れるウィンドウ）、[@jimpablo](https://github.com/jimpablo)（Antigravity のクォータ、地域制限の表示と agy 1.5 のログイン）、[@wandugu](https://github.com/wandugu)（Antigravity の使用量同期）、[@SailingLoong](https://github.com/SailingLoong)（Gemini の使用量）、[@wyr-zal](https://github.com/wyr-zal)（Skills のメタデータ更新）、[@inscripoem](https://github.com/inscripoem)（OMO Slim フォーム）、[@DawnChase](https://github.com/DawnChase)（Claude Fable 5.2 の価格）、[@Quiyyy](https://github.com/Quiyyy)（Gemini 4 Carbon の価格）、[@Chunai-Bboy](https://github.com/Chunai-Bboy)（旧バージョンのリリースノートのリンク）、[@merlinyan05](https://github.com/merlinyan05)（コントリビューションガイド）の貢献に感謝します。

要望の提案、問題の報告、再現情報の提供に協力してくださった [@iSanae233](https://github.com/iSanae233)、[@Shanorino](https://github.com/Shanorino)、[@jiuyuan917](https://github.com/jiuyuan917)、[@wshiqyuan](https://github.com/wshiqyuan)、[@yuanyuan2233](https://github.com/yuanyuan2233)、[@bsbofmusic](https://github.com/bsbofmusic)、[@roli-lpci](https://github.com/roli-lpci) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.29] - 2026-11-10

今回のリリースでは、管理対象アプリに **GitHub Copilot CLI** を追加しました。自前の Key を使うプロバイダーは Copilot 自身の `providers.json` に書き込まれ、`copilot` の `/model` で公式モデルと一緒に選べます。CC Switch を経由する必要はありません。インターフェースに韓国語とロシア語を追加し、7 つの言語をそろえて保守するようになったため、未翻訳の箇所が英語で表示されることはなくなりました。

このほか、Windows で Codex デスクトップ版が WSL 内で Codex を実行しているとき、サードパーティプロバイダーで起動するとエラーになる問題、Codex の新しい会話がルーティング経由でサードパーティのネイティブ Responses 上流に接続すると 400 になる問題、Codex がルーティング経由で Anthropic 形式の上流に接続すると長い回答が 8192 の出力上限で途切れる問題、Codex の公式カードがルーティングモードでアカウント固有のモデル一覧を取得できない問題などを修正しました。

---

### 新機能

#### GitHub Copilot CLI

GitHub Copilot CLI（`copilot`）が新しい管理対象アプリになりました（[#8753](https://github.com/farion1231/cc-switch/pull/8753)、要望は [#5768](https://github.com/farion1231/cc-switch/issues/5768)）。プロバイダーカードは 2 種類あります：

- **公式ログイン**：Copilot CLI 自身の GitHub ログインを使い、ファイルには何も書き込みません。「ターミナルを開く」はカードのモデルと推論の強さで `copilot` を起動します。カードに「アカウント」ページの GitHub アカウントを紐付けている場合は、そのアカウントで起動します。カードにはそのアカウントの Copilot クォータを表示します。
- **自前の Key を使うプロバイダー**：「追加」をクリックすると Copilot 自身の `providers.json`（`$COPILOT_HOME/providers.json`）に書き込まれます。以後このパソコンのどこで `copilot` を起動しても、`/model` で公式モデルと並んで「カード ID/モデル」を選べ、リクエストは CC Switch のルーティングを経由せず直接プロバイダーに送られます。GitHub にログインしていなくても使えます。
  - CC Switch が変更するのはこのプロバイダー自身のエントリだけで、ファイル内のほかのエントリ（Copilot 自身もこのファイルに書き込みます）と順序はそのまま残します。`providers.json` が壊れると Copilot が起動できなくなるため、書き込む前に Copilot のルールに従ってファイル全体を検証します。たとえば、モデルの最大出力がコンテキストウィンドウ全体を占めてはいけません。
  - Copilot の現在の既定モデルを持つプロバイダーは既定として表示され、Copilot から外すことも、カードを削除することもできません。変更するには、先に `copilot` の `/model` でほかのプロバイダーのモデルに切り替えてください。
  - カードのターミナルボタンは追加した後に使えます。起動時にはこのカードの先頭のモデルを直接選びます。
  - プリセットは Pi のプロバイダープリセットを流用しています。

このほか、次の機能にも対応しています：

- **MCP、Skills、プロンプト**：Copilot の `mcp-config.json`、Skills フォルダー、指示ファイルに同期します。
- **セッション管理**：Copilot のセッションを一覧表示し、ターミナルで再開できます。
- **使用量統計**：Copilot のセッションログから使用量をインポートします。自前の Key を使うプロバイダーは、セッションで選ばれたカードごとに集計します。
- **ワンクリックインポートのリンク**：Copilot のプロバイダーをインポートできます。`providers.json` の書き方を認識し、`bearerToken` に対応し、リンク内のモデル ID をすべて保持します。

#### 韓国語・ロシア語のインターフェース、7 言語をそろえて保守

- **韓国語**（[#8794](https://github.com/farion1231/cc-switch/pull/8794)、要望は [#2704](https://github.com/farion1231/cc-switch/issues/2704)）と**ロシア語**（[#7788](https://github.com/farion1231/cc-switch/pull/7788)、要望は [#6010](https://github.com/farion1231/cc-switch/issues/6010)）：初回起動時にシステムの言語に合わせて自動で選ばれ、トレイメニューとクイックパネルも翻訳済みです。使用量統計の「通貨」に韓国ウォン（KRW）を追加し、為替レートの自動取得に対応しました。
- トルコ語、韓国語、ロシア語は「コミュニティ翻訳で、未翻訳の箇所は英語で表示」ではなくなりました：インターフェースのすべての文言が简体中文、繁體中文、English、日本語、한국어、Türkçe、Русский の 7 言語でそろっており、今後追加・変更する文言も 7 言語を同時に更新します。
- アップグレード後に表示される更新の概要は、今のところ簡体字中国語、繁体字中国語、英語、日本語のみで、その他の言語では英語で表示されます。

---

### 変更

- **Copilot のモデル一覧が空のときに理由を説明**（[#5500](https://github.com/farion1231/cc-switch/issues/5500)）：Copilot Free アカウントはモデルを取得できますが、モデル選択で使えるものが 1 つもなく、これまではモデルが見つからないと表示されるだけでした。現在は、このアカウントで Copilot Pro が有効になっていない可能性があると表示します。Claude Code と Claude Desktop のフォームでは、`gpt-4.1` または `gpt-4o` を手動で入力できることも案内します。アカウントにモデルはあるものの、選択中の上流形式に対応したものがない場合は、Codex のフォームで別途説明します。

---

### 修正

- **Windows で Codex デスクトップ版が WSL 内で Codex を実行しているとき、サードパーティプロバイダーで起動するとすぐに「No such file or directory (os error 2)」が出る問題**（[#9375](https://github.com/farion1231/cc-switch/issues/9375)）。v4.0.27 から、CC Switch は `config.toml` にモデルカタログファイルを Windows の絶対パスで書き込んでいましたが、WSL 内の Codex はこのパスを解釈できず、直接接続・ルーティング・集約の 3 つのモードすべてに影響がありました。現在は Windows 上で、Codex デスクトップ版の WSL で Codex を実行する設定がオンのとき、ファイル名だけを書き込むように戻し、次回の書き込み時に自動で修正します。
- **Codex の新しい会話がルーティング経由でサードパーティのネイティブ Responses 上流に接続すると 400 になる問題**（[#9328](https://github.com/farion1231/cc-switch/pull/9328)、関連 [#7074](https://github.com/farion1231/cc-switch/issues/7074)、[#9379](https://github.com/farion1231/cc-switch/issues/9379)）。新しい Codex デスクトップ版は、新しい会話に `call_id` のないページコンテキストのツール結果を含めます。オートメーションやタスク間のディスパッチの受領通知も同様で、検証の厳しい上流はリクエスト全体を拒否します。これまでは xAI に対してのみ書き換えていましたが、現在は公式以外のすべてのネイティブ Responses 上流に対して、内容を保ったまま 1 件のユーザーメッセージに書き換えます。公式サブスクリプションと、`call_id` のあるツール結果には影響しません。
- **Codex がルーティング経由で Anthropic 形式の上流に接続すると、長い回答が途中で切れて「Incomplete response returned, reason: max_output_tokens」と表示され、再試行しても同じになる問題**。Codex のリクエストには出力上限が含まれず、これまでは 8192 として送っていました。思考もこれに含まれるため、1 回でファイル全体を書き出すツール呼び出しで使い切っていました。現在は既定値を 32000 に変更しました。上流の出力上限がこれより低い場合は 400 が返るので、プロバイダーの「最大出力トークン」に上流が対応する値を入力してください。
- **Codex の公式カードがルーティングモードでアカウント固有のモデル一覧を取得できない問題**：Codex は組み込みの一覧しか使えず、アカウント専用のモデルが欠けていました。Codex デスクトップ版で Daybreak をオンにすると、公式モデルがすべてグレーアウトしていました。現在は、ルーティングで公式カードを使っていて、「公式ログインを一時停止」をオンにしていない場合、ルーティングが公式のモデル一覧をそのまま Codex に渡します。サードパーティプロバイダーでは転送しません。
- **Claude Code がルーティング経由で Mistral 上の DeepSeek モデルに接続すると、ツール呼び出し後のターンがすべて 422 になる問題**（[#9385](https://github.com/farion1231/cc-switch/issues/9385)、[#9388](https://github.com/farion1231/cc-switch/pull/9388)）。
- **ルーティング経由でしか使えない Claude Code のカードで「ターミナルを開く」をクリックすると、Claude Code が毎回未ログイン（「Not logged in」）と表示し、リクエストがまったく送信されない問題**。GitHub Copilot、Codex OAuth、xAI OAuth のようなカードは認証情報をルーティングが提供し、Anthropic 形式以外のカードはルーティングによる形式変換が必要なため、ターミナルからカードのアドレスに直接接続しても使えません。現在はこうしたカードの「ターミナルを開く」ボタンをグレーアウトし、ルーティングを有効にしてからターミナルでクライアントを直接起動するよう説明します。Codex ページでも、こうしたカードはボタンを非表示にする代わりに同じくグレーアウトするようにしました。
- **Claude の公式カードに別のアカウントのクォータが表示されることがある問題**：このパソコンの既定のログインを別のアカウントに切り替えると、使用中のカードが既定のログイン側のアカウントのクォータを読み込んでいました。現在は、既定のログインがこのアカウントのものかを先に確認します。
- **Antigravity のクォータが `agy /usage` と一致しない問題、Google AI Ultra 5x と 20x がどちらも「Google AI Ultra」とだけ表示される問題**（[#9317](https://github.com/farion1231/cc-switch/issues/9317)、[#9319](https://github.com/farion1231/cc-switch/pull/9319)）。

---

### 謝辞

[@Owlbay](https://github.com/Owlbay)（GitHub Copilot CLI）、[@cuiyf5516](https://github.com/cuiyf5516)（韓国語インターフェース、韓国ウォン通貨）、[@sunrisegm](https://github.com/sunrisegm)（ロシア語インターフェース）、[@szcascsa](https://github.com/szcascsa)（Codex の `call_id` のないツール結果）、[@quwang123](https://github.com/quwang123)（Mistral 上の DeepSeek）、[@jimpablo](https://github.com/jimpablo)（Antigravity のクォータと Ultra プラン）の貢献に感謝します。

以下の貢献者にも特に感謝します。皆さんの PR は実際の問題を見つけて修正したものでしたが、同じ問題が後にメインラインで別途修正されたため、PR はクローズとなりました。[@SailingLoong](https://github.com/SailingLoong)（Codex の設定に `disable_response_storage` を書き込まないようにする）、[@zichen0116](https://github.com/zichen0116)（Codex がルーティング経由でサードパーティに送るときに ChatGPT の識別ヘッダーを取り除く）、[@lihenga](https://github.com/lihenga)（Codex デスクトップ版のページ通知に `call_id` がない）。

要望の提案、問題の報告、再現情報の提供に協力してくださった [@SMYQH](https://github.com/SMYQH)、[@Irving798](https://github.com/Irving798)、[@imysen](https://github.com/imysen)、[@THao712](https://github.com/THao712)、[@Z-Eternal](https://github.com/Z-Eternal)、[@sumi-0011](https://github.com/sumi-0011)、[@DrMaks22](https://github.com/DrMaks22) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.28] - 2026-11-08

今回のリリースは、主に 11 月 8 日の Codex の互換性のない更新への対応です。

> ⚠️ **Codex デスクトップ版 26.1103、CLI 0.167 から、公式サブスクリプションとサードパーティプロバイダーのセッションが完全に分かれました。** 直接接続モードで両者を切り替えると、これまでは両方のセッションが分かれて表示されるだけでしたが、現在はもう一方のセッションが読み取り専用になります。閲覧はできますが続けられず、続けようとすると「モデルプロバイダーが一致しない」と表示されます。切り替えながら古いセッションを続けるには、次の 2 つの方法があります：
>
> 1. **ルーティングまたは集約モードを使う**：今回のバージョンから、ルーティングまたは集約モードでサードパーティに切り替えても、セッションは公式サブスクリプションと同じグループに残り、どちらに切り替えても続けられます。
> 2. **「Codex セッション履歴を統一」をオンにする**（「設定 → アプリ設定 → Codex」）：公式とサードパーティのセッションが同じグループにまとまり、直接接続モードでも切り替えながら続けられます。

このほか、直接接続の切り替えでセッションが読み取り専用になるときは、その件数を表示するようになりました。「Codex セッション履歴を統一」をオンにして既存セッションの移行を選んだ場合、公式のセッションを継続的に移行するようになりました。公式クォータを使い切り、Codex が送信ボタンをロックしたときは、ルーティングまたは集約の設定で「公式ログインを一時停止」をオンにすると、サードパーティのモデルを引き続き使えます。公式クォータ保護は既定でオンになりました。アプリページのインストールとアップグレードでは、順番待ちの状態とリアルタイムの進捗が表示されます。また、Codex が別のプロバイダーにフェイルオーバーしても前のプロバイダーのモデル名のまま送られる、Kimi For Coding で圧縮に失敗する、Kimi や DeepSeek でツール呼び出しを続けた後にセッションがずっと 400 を返す、といった問題を修正しました。

---

### 新機能

#### 新しい Codex のセッショングループに対応

Codex はプロバイダー識別子ごとにセッションを記録します。公式サブスクリプションは組み込みの `openai` に、CC Switch が書き込むサードパーティプロバイダーは `custom` に記録されます。新しい Codex では、現在のプロバイダーと同じグループのセッションしか続けられず、もう一方のグループは読み取り専用になります（[#7974](https://github.com/farion1231/cc-switch/issues/7974)）。今回のバージョンでは、これに合わせて次の変更を行いました：

- **ルーティングまたは集約モードでサードパーティに切り替えても、セッションが 2 つのグループに分かれなくなりました**：このパソコンで ChatGPT にログインしていて、「Codex セッション履歴を統一」をオンにしていない場合、サードパーティへのルーティングも公式と同じく組み込みの `openai` として書き込みます。リクエストはこれまでどおりローカルルーティングを経由してサードパーティに送られ、すべてのセッションが `openai` のグループに入ります。サードパーティの Key はローカルルーティングが差し替え、ChatGPT のアカウント ID や組織などのリクエストヘッダーは取り除くため、サードパーティにあなたのアカウント情報は渡りません。
  - 次の場合は引き続き `custom` として書き込みます：このパソコンに ChatGPT のログインがない場合、セッション履歴の統一がオンの場合、「公式ログインを一時停止」がオンの場合、またはプロバイダーの設定にリクエストの再試行、ストリームの再試行、ストリームのアイドルタイムアウト、リモート圧縮といった、組み込みの `openai` では表現できない設定がある場合。
  - すでにルーティングモードを使っている場合は操作不要で、CC Switch が次にルーティングに接続するときに自動で 1 回書き直します。直接接続モードは変わりません。
- **直接接続で切り替えた後、閲覧のみになったセッションの件数を表示**：セッション履歴の統一がオフのとき、直接接続モードで公式サブスクリプションとサードパーティを切り替えると、切り替え成功の通知に 1 行加わります。例：「公式サブスクリプションで作成した 12 件のセッションは閲覧のみになりました」。トレイから切り替えたときは表示しません。
- **Codex セッション履歴を統一**（「設定 → アプリ設定 → Codex」）：オンにすると公式サブスクリプションも `custom` 識別子を使い、両方のセッションが同じグループに入るため、新しい Codex でもどちらも続けられます。公式とサードパーティをよく切り替える場合はオンにすることをおすすめします。
  - 「既存の公式セッション履歴も移行する」を既定でチェックするようにしました。チェックすると、以後 CC Switch を起動するたびに、再び公式グループに現れたセッションを移行します。たとえばこのスイッチをオフにしてから再びオンにした場合や、CC Switch を経由せずに Codex を使った場合です。
  - 移行と復元の前には Codex のセッションデータベースをバックアップする必要があります。これまで 42 MB のデータベースのバックアップに約 90 秒かかっていましたが、現在は 1 秒もかかりません。
  - バックグラウンドの移行が終わると、移行したセッションの件数を通知します。Codex を再起動すれば続けられます。

#### 公式ログインを一時停止（Codex）

公式の ChatGPT クォータを使い切ると、Codex は自分でクォータを照会し、モデルの選択と送信ボタンをロックします。サードパーティのモデルを選んでも送信できません（[#7974](https://github.com/farion1231/cc-switch/issues/7974)、[#7962](https://github.com/farion1231/cc-switch/issues/7962)）。これは Codex クライアント内の処理で、ローカルルーティングでは対処できません。以前の、`requires_openai_auth` を手動で `false` に書き換える方法は、現在は 1 回切り替えると上書きされます。

現在は Codex の「ルーティング設定」と「集約設定」（ルーティングまたは集約モードが有効なときに、モードタブの右端に表示される歯車ボタン）の一番上に「公式ログインを一時停止」スイッチが加わりました：

- オンにすると Codex は公式ログインを使わなくなるため、公式クォータを理由に送信ボタンをロックしなくなり、集約とルーティングのサードパーティのモデルを引き続き使えます。公式ログインはこのパソコンに保存されたままで、ログアウトはしません。
- オンの間は、公式モデルでは送信できず、サードパーティのモデルに切り替えるよう案内します。Codex にはアカウントと使用量の情報が表示されず、初回起動時に初期設定の質問が表示されることがあります。サイドバーの「プロジェクト」にある既存のセッションは一時的に表示されませんが、スイッチをオフにすると戻ります。新しいセッションは `custom` グループに記録され、公式に戻すと閲覧のみになります。
- オンの間は Codex ページの上部に通知が表示され続けます。公式クォータが回復したら「公式ログインを再開」をクリックしてください。
- オン・オフのあとは、Codex を完全に終了して開き直す必要があります。ルーティングと集約モードでのみ有効で、直接接続には影響しません。

#### アプリページにインストールの進捗を表示

アプリページのインストール、アップグレード、アンインストールは一度に 1 つずつ実行されます。これまでは時間がかかると全部の行が回転し続け、ダウンロード中なのか、順番待ちなのか、止まっているのか見分けられませんでした（MiniMax Code のインストールパッケージは約 100 MB で、回線が遅いと十数分かかります）。現在は順番待ちの行に「順番待ち中（前のアプリの完了待ち）」と表示し、実行中の行には経過時間とコマンド出力の最新の 1 行を表示します。アプリページを離れて戻ってきても、進捗は残っています。

---

### 変更

- **公式クォータ保護を既定でオンにしました**：ローカルルーティングを経由する Codex の公式リクエストは、5 時間の使用率が 95% または週間の使用率が 98% に達した時点で停止します。サードパーティのモデルは引き続き使えるため、Codex が送信ボタンをロックする段階まで進まずに済みます。アップグレード後に自動で 1 回オンにします。その後手動でオフにした場合は、再びオンにはなりません。しきい値は「設定 → アプリ設定 → Codex → 公式クォータ保護」で変更できます。
- **`disable_response_storage` を書き込まないようにしました**（[#7524](https://github.com/farion1231/cc-switch/issues/7524)）：新しい Codex ではこの設定が削除され、起動するたびに認識できない設定項目が 1 つあると表示されていました。プリセット、テンプレート、統一プロバイダー、ワンクリックインポートのリンクのいずれもこれを書き込まなくなり、既存の `config.toml` にあるこの行は次の切り替え時に削除します。
- **Antigravity で Argon の週間クォータを表示**（[#8913](https://github.com/farion1231/cc-switch/pull/8913)）：Pro プランの Argon の週間クォータはこれまで表示されていませんでした。現在はカードでは Gemini の行にまとめ、ドロップダウンメニューと「アカウント」ページでは個別に表示します。
- **Windows での初回起動を高速化**：新しいデータベースを作るときのテーブル作成と組み込みのモデル料金の書き込みをそれぞれ 1 回のコミットにまとめ、初回起動が約 6 秒速くなりました。

---

### 修正

- **Codex が別のプロバイダーにフェイルオーバーしても前のプロバイダーのモデル名のまま送られ、予備のプロバイダーがモデルが存在しないと返す問題**（[#7547](https://github.com/farion1231/cc-switch/issues/7547)）。現在はフェイルオーバーがオンのとき、予備のプロバイダーに切り替える前に、リクエストのモデルをそのプロバイダーが扱えるか（そのプロバイダー自身のモデルか、モデル一覧にあるか）を確認し、扱えなければそのプロバイダー自身のモデルに置き換えます。同じモデルの中継キューはそのまま送ります。画像生成、画像編集、検索のリクエストではモデルを置き換えません。
- **Codex がルーティング経由で Kimi For Coding に接続すると、コンテキストの圧縮が常に失敗する（HTTP 400）問題**。Kimi は圧縮リクエストの `tool_choice: "none"` を受け付けません。現在はサードパーティのネイティブ Responses 上流が圧縮リクエストを拒否した場合、`tool_choice` を取り除いてもう一度試します。
- **Codex が Kimi または DeepSeek のネイティブ Responses でツール呼び出しを続けた後、そのセッションの以降のターンがすべて 400 になる問題**。ツール呼び出しとその結果の間にアシスタントメッセージが挟まっていると、Kimi も DeepSeek も履歴全体を拒否します。Kimi は空のアシスタントメッセージも拒否します。現在は Kimi（Moonshot）と DeepSeek のアドレスに限ってこうした履歴を整理し、その他のリクエストはそのまま送ります。
- **Windows で Codex のディレクトリが WSL 内（`\\wsl.localhost`）にあると、分岐したセッションの使用量がいつまでもインポートされない問題**。

---

### 謝辞

[@allen546](https://github.com/allen546)（Antigravity の Argon 週間クォータ）、[@fisHarly0](https://github.com/fisHarly0)（SSE 区切り文字の説明）の貢献に感謝します。

以下の貢献者にも特に感謝します。皆さんの PR は実際の問題を見つけて修正したものでしたが、同じ問題が後にメインラインで別途修正されたため、PR はクローズとなりました。[@SailingLoong](https://github.com/SailingLoong)（Codex のフェイルオーバー時のモデルの置き換え。今回の修正はこの PR の考え方を参考にしました）、[@xiajiahang](https://github.com/xiajiahang)（集約モードでドラッグして並べ替えた後の集約モデルの並べ直し）。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@erickksun](https://github.com/erickksun)、[@Juddd](https://github.com/Juddd)、[@EMnian](https://github.com/EMnian)、[@shidao-ap5](https://github.com/shidao-ap5)、[@LeenixP](https://github.com/LeenixP) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.27] - 2026-11-07

今回のリリースでは、セッション管理でメッセージ本文を検索できるようになり、表示密度と表示倍率の設定が加わりました。モデル料金の表を検索できるようになり、Grok Build で使用中のプロバイダーからもターミナルを開けるようになりました。Skills の「インストール済み」ページのレイアウトを見直し、プロバイダーのアイコンはライト / ダークのテーマに合わせて変わるようになりました。また、設定ファイルがシンボリックリンクのときに通常のファイルに置き換えられたり書き込みに失敗したりする、リクエストを取り消した後にプロバイダーが再起動までサーキットブレーカーの回復中のままになる、Codex でカスタム権限を設定すると plan モードでエラーになる、一度実行した Skill に更新があると誤って表示される、Skills のリポジトリで Skill が 0 件と表示される、Windows で Python の `pi.exe` を Pi と認識する、モデル価格の同期がタイムアウトする、ダイアログを開いているとウィンドウをドラッグできない、右クリックでブラウザーのメニューが出る、Linux のクイックパネルの表示がおかしい、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### セッションのメッセージ本文を検索

これまでセッション管理ページの検索ではタイトル、ディレクトリ、セッション ID しか探せず、話した内容は覚えていても、どのセッションだったか思い出せないときには見つけられませんでした（[#7896](https://github.com/farion1231/cc-switch/pull/7896)、[#7420](https://github.com/farion1231/cc-switch/issues/7420)）。

現在は「メッセージ本文を検索」をオンにできます。ページ右上の「⋯」メニューからオンにするか、検索結果がないときに案内に表示されるボタンを押してください。オンにすると、検索結果に一致した本文の抜粋と、一致したメッセージの件数が表示されます。

- 既定ではオフです。オンにすると CC Switch がローカルでメッセージ本文のインデックスを作成し、作成中は進捗が表示されます。その間は本文の検索結果がまだ揃っていないことがあります。
- インデックスは独立したローカルファイル `session-index.db` で、クラウド同期の対象にもバックアップの対象にもなりません。このスイッチをオフにすると削除されます。

#### 表示密度と表示倍率

「設定 → 一般 → 外観」に 2 つの項目が加わりました（[#9209](https://github.com/farion1231/cc-switch/pull/9209)）：

- **表示密度**：「コンパクト」は従来のサイズで、既定値です。「標準」は文字が 1 段階大きく、ボタンや入力欄が少し高くなります。
- **表示倍率**：90%、100%、110%、125% の 4 段階で、Ctrl（macOS では ⌘）と `+`、`-` でも調整でき、Ctrl/⌘ と `0` で元に戻ります。

どちらの設定もテーマと同じく、このパソコンにだけ保存されます。トレイのクイックパネルは常にコンパクトのサイズのままです。

#### モデル料金の表を検索

モデル料金の表の上に検索ボックスを追加し、モデル ID または名前で絞り込めるようにしました（[#9205](https://github.com/farion1231/cc-switch/pull/9205)）。Enter を押すと最初の結果を編集します。一致するモデルがない場合は、Enter で入力したモデルの料金を追加します。

#### Grok Build でターミナルを開く

Grok Build のプロバイダーカードにも「ターミナルを開く」ボタンが付きました（[#9234](https://github.com/farion1231/cc-switch/pull/9234)）。Grok CLI は特定のターミナルだけプロバイダーを切り替えることができないため、このボタンは使用中のプロバイダーにだけ表示され、開いたターミナルは CC Switch が管理している Grok の設定をそのまま使います。「権限の確認をスキップ」を選ぶと `--always-approve` が付きます。

---

### 変更

- **Skills の「インストール済み」ページのレイアウトを見直しました**（[#9210](https://github.com/farion1231/cc-switch/pull/9210)）：
  - 名前の列を左側に固定し、ウィンドウが狭いときは各アプリの列がその下で横にスクロールします。
  - 状態とソースの絞り込みを「見つける」ページと同じツールバーに移し、Skill を選択しても隠れなくなりました。一括操作には更新、アンインストール、アプリごとの「有効にする先」/「オフにする」を残しました。
  - ページ上部の「N 件の更新」リンクを削除しました。ツールバーの「すべて更新」に件数が表示されています。各行の「更新あり」の印を押すと、その Skill を更新できます。
  - 各行の「…」メニューには「ドキュメントを開く」「フォルダーを開く」「アンインストール」を残しました。書き込みに失敗したときは、説明の位置にエラーメッセージを表示します。
- **プロバイダーのアイコンがテーマに合わせて変わるようになりました**（[#8438](https://github.com/farion1231/cc-switch/pull/8438)）：カードのアイコンの後ろにあった固定の白い背景を取り除きました。単色の暗いアイコンは文字色に合わせて色が変わり、ダークモードでも見やすくなります。暗い線を含む多色のアイコン、画像のアイコン、自分でアップロードしたアイコンは、ダークモードでは引き続き明るい背景が付きます。
- **右クリックでブラウザーのメニューが出なくなりました**（[#8919](https://github.com/farion1231/cc-switch/pull/8919)、[#8921](https://github.com/farion1231/cc-switch/issues/8921)）：これまではメインウィンドウやトレイパネルで右クリックすると、ブラウザー標準のメニュー（Windows では「戻る」「再読み込み」「名前を付けて保存」「印刷」など）が表示されていました。現在は表示されません。入力欄、コードエディター、選択した文字では引き続き右クリックでコピーや貼り付けができます。
- **サーキットブレーカーのログにどのプロバイダーかを記録するようにしました**（[#9292](https://github.com/farion1231/cc-switch/issues/9292)）：サーキットブレーカーのログ（`CB-001` から `CB-006`）にはすべて「アプリ:プロバイダー id」を付けました。サーキットブレーカーがプロバイダーを拒否したときも `FWD-004` のログを 1 行記録してプロバイダー名を書き、黙ってスキップしなくなりました。変更したのはログだけで、ルーティングとサーキットブレーカーの動作は変わりません。
- **プリセット：** Mistral AI プリセットの既定のモデルを `mistral-large-4` に変更し（Mistral Medium 3.5 は Mistral が非推奨を発表済み）、Claude Code、Codex、Claude Desktop の Mistral AI プリセットを非表示にしないようにしました。Mistral Vibe のプランと API はクォータを共有するため、「API Key を取得」は Vibe CLI のキーのページを開くように変更し、無料、サブスクリプション、従量課金のいずれでも使えます。プロバイダーを追加するときに「Vibe」で検索しても見つかります。Genesis（[#9269](https://github.com/farion1231/cc-switch/pull/9269)）、TokenPlus（[#9296](https://github.com/farion1231/cc-switch/pull/9296)）を追加しました。追加済みのプロバイダーには影響しません。

---

### 修正

- **設定ファイルがシンボリックリンクのとき、プロバイダーを切り替えると通常のファイルに置き換えられ、Windows ではそのままエラーになる問題**（[#6764](https://github.com/farion1231/cc-switch/issues/6764)、[#9283](https://github.com/farion1231/cc-switch/issues/9283)）。dotfiles 管理ツールや同期フォルダーで `~/.claude/settings.json`、`~/.codex/config.toml`、`opencode.json` などのファイルを管理していると、これらは通常シンボリックリンクになっています。これまでは書き込み時にリンク自体を置き換えていたため、macOS と Linux ではリンクが通常のファイルになって元のファイルとのつながりが切れ、Windows では「原子替换失败」（os error 1464）というエラーになっていました。現在はリンク先の実際のファイルに書き込み、リンクはそのまま残ります。
- **リクエストが途中で取り消されると、CC Switch を再起動するまでプロバイダーがサーキットブレーカーの回復中のままになることがある問題**（[#7206](https://github.com/farion1231/cc-switch/issues/7206)、[#9292](https://github.com/farion1231/cc-switch/issues/9292)）。回復中、サーキットブレーカーはプローブのリクエストを 1 つだけ通します。このリクエストが終わる前にクライアントが切断すると枠が返されず、その後このプロバイダーへのリクエストはすべて拒否されていました。現在はリクエストがどのように終わっても枠を返します。
- **Codex でカスタム権限を設定していると、plan モードでエラーになる問題**（[#7349](https://github.com/farion1231/cc-switch/pull/7349)、[#7294](https://github.com/farion1231/cc-switch/issues/7294)）。新しい Codex はカスタム権限を読み込むときに `model_catalog_json` が絶対パスであることを求めますが、これまで CC Switch はファイル名だけを書いていたため、Codex が `AbsolutePathBuf deserialized without a base path` を報告していました。現在は絶対パスで書き込みます。設定ディレクトリが WSL 内にある場合は引き続きファイル名を書きます。
- **一度実行した Skill が「更新あり」と表示され、更新するとディレクトリ全体が上書きされる問題**（[#7780](https://github.com/farion1231/cc-switch/pull/7780)、[#7772](https://github.com/farion1231/cc-switch/issues/7772)）。Python の実行時に生成される `__pycache__` と `.pyc` ファイルが Skill の内容に含まれていました。現在は更新の確認でこれらのファイルを無視します。以前のバージョンで保存した古い記録は自動で換算するため、これによる誤検知はありません。
- **Skills のリポジトリに「0 件のスキルを検出」と表示される問題**（[#9273](https://github.com/farion1231/cc-switch/issues/9273)）。インポート時に追加されたリポジトリのブランチが `HEAD` として記録されている場合や、既定のブランチが master のリポジトリを main で設定している場合に、件数が常に 0 になっていました。現在は実際に読み込んだブランチで数えます。読み込みに失敗したリポジトリには「読み込み失敗」と理由を表示し、Skill のインポートでリポジトリが追加された場合は、次に開いたときに読み込み直します。
- **Windows で Python パッケージの `pi.exe` を Pi と認識する問題**（[#9267](https://github.com/farion1231/cc-switch/issues/9267)）。PyPI にある無関係の `pi` パッケージは `Scripts\pi.exe` をインストールし、アプリページではこれが「実行できません」と表示されていました。Pi は npm でのみ配布されているため、現在は Python の `Scripts` ディレクトリにある `pi.exe` を Pi として認識しません。
- **モデル価格の同期に失敗し、`error decoding response body` としか表示されない問題**（[#9262](https://github.com/farion1231/cc-switch/issues/9262)）。ネットワークが遅い場合やプロキシを経由する場合、models.dev から価格表をダウンロードする途中でタイムアウトしていました。現在はタイムアウトを 15 秒から 60 秒に延ばし、失敗したときは同期の状態に本当の原因を表示します。
- **DeepSeek Harness のプロバイダーを追加するときに `Invalid DeepSeek Harness profile YAML` としか表示されず、どのファイルか分からない問題**（[#9297](https://github.com/farion1231/cc-switch/issues/9297)）。現在はエラーに問題のある設定ファイルのパスと YAML の具体的なエラーを表示するため、ファイルを見つけて修正しやすくなりました。
- **接続テストで、リダイレクトする中継サービスを接続不可と判定する問題**（[#9253](https://github.com/farion1231/cc-switch/pull/9253)、[#5747](https://github.com/farion1231/cc-switch/issues/5747)）。`/v1` と `/v1/` の間で互いにリダイレクトするゲートウェイがあるため、現在はテストでリダイレクトを受け取れば接続できたとみなします。
- **ダイアログを開いているとウィンドウをドラッグできない問題**（[#9140](https://github.com/farion1231/cc-switch/pull/9140)）。現在はダイアログを開いていてもウィンドウをドラッグできます。Windows と Linux でアプリ内のウィンドウボタンを使っている場合も、最小化、最大化、閉じるボタンが通常どおり使えます。
- **Linux のクイックパネルの表示がおかしい問題**：軽量モードで開き直したパネルとウィンドウの描画が崩れる（[#9233](https://github.com/farion1231/cc-switch/pull/9233)、[#9216](https://github.com/farion1231/cc-switch/issues/9216)）、ディスプレイの拡大率を設定しているとパネルの一部が切れる（[#9287](https://github.com/farion1231/cc-switch/pull/9287)、[#8556](https://github.com/farion1231/cc-switch/issues/8556)）。Linux のパネルは不透明な背景に変更しました。
- **プロバイダー名が絵文字などの文字で始まる場合や先頭に空白がある場合に、アイコンのないカードに表示される頭文字が文字化けしたり空白になったりする問題**（[#8139](https://github.com/farion1231/cc-switch/pull/8139)）。
- **ワンクリックインポートのリンクのリスク表示で、IPv4 アドレスを埋め込んだ IPv6 アドレスを見落としていた問題**（[#8127](https://github.com/farion1231/cc-switch/pull/8127)）。現在はこのようなアドレスを、実際に指している IPv4 アドレスでローカルか内部ネットワークかを判定します。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（表示密度と表示倍率、モデル料金の表の検索、Grok Build でターミナルを開く、Skills の「インストール済み」ページ、ダイアログ表示中のドラッグ、リダイレクトする中継サービス）、[@Owlbay](https://github.com/Owlbay)（メッセージ本文の検索、プロバイダーのアイコンのテーマ対応、Linux のクイックパネル）、[@xue-ding-e](https://github.com/xue-ding-e)（メッセージ本文の検索）、[@allenxu09](https://github.com/allenxu09)（プロバイダーのアイコンのテーマ対応）、[@SailingLoong](https://github.com/SailingLoong)（Codex の plan モードのエラー）、[@rollroyces](https://github.com/rollroyces)（Skill の更新の誤検知）、[@jzcangshu](https://github.com/jzcangshu)（右クリックのブラウザーメニュー）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Linux のクイックパネルの拡大率）、[@subbareddypalagiri](https://github.com/subbareddypalagiri)（アイコンの頭文字、ワンクリックインポートのリスク表示）、[@lxw665](https://github.com/lxw665)（Genesis プリセット）、[@XiaoqiangPei](https://github.com/XiaoqiangPei)（TokenPlus プリセット）の貢献に感謝します。

以下の貢献者にも特に感謝します。皆さんの PR は実際の問題を見つけて修正したものでしたが、同じ問題が後にメインラインで別途修正されたため、PR はクローズとなりました。[@guokun666](https://github.com/guokun666)、[@742369675-coder](https://github.com/742369675-coder)（Claude Desktop のワンクリックインポートのリンク）、[@funkpopo](https://github.com/funkpopo)（DeepSeek Harness の設定ディレクトリ）、[@SailingLoong](https://github.com/SailingLoong)（ゲートウェイが画像を拒否したときのフォールバック）。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@Joyyi-11](https://github.com/Joyyi-11)、[@BennettChina](https://github.com/BennettChina)、[@Ming-Sir-69](https://github.com/Ming-Sir-69)、[@xjtusjtu](https://github.com/xjtusjtu)、[@zhengguilin](https://github.com/zhengguilin)、[@YongmaoLuo](https://github.com/YongmaoLuo)、[@dujunily](https://github.com/dujunily)、[@sancodeee](https://github.com/sancodeee)、[@yinshuang007](https://github.com/yinshuang007)、[@1974471409](https://github.com/1974471409)、[@zjking](https://github.com/zjking)、[@WesternGua](https://github.com/WesternGua)、[@libcyz](https://github.com/libcyz)、[@SuFangzheng](https://github.com/SuFangzheng) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.26] - 2026-11-05

今回のリリースでは、「アカウント」ページと公式プロバイダーカードに各アカウントのサブスクリプションプランが表示されるようになり、GitHub Copilot アカウントでは上限のあるクォータがすべて表示されます。ワンクリックインポートのリンクで Claude Desktop、MiniMax Code、Kimi Code、DeepSeek Harness、Oh My Pi のプロバイダーもインポートできるようになりました。Codex のカードでは GPT モデルの公式の Fast ティアを残すかどうかを選べるようになり、Codex や Grok Build からローカルルーティングへのリクエストがシステムプロキシに横取りされたときは CC Switch が知らせます。DeepSeek Harness は設定ディレクトリを指定できるようになり、WSL にインストールしている場合も管理できます。今回はパフォーマンスの改善も行い、プロバイダー一覧、メインウィンドウの読み込み、起動、セッションの読み込み、ルーティングの転送がいずれも速くなりました。セッション同期がデータベースを占有している間も画面が固まらなくなりました。また、IPv6 が使えない環境でルーティング経由のリクエストが 2 分以上待たされる、ログインが必要な MCP サーバーが接続失敗と表示される、Claude Desktop のルーティングカードでモデルを変更しても反映されない、Codex がルーティング経由で Chat に変換するときにキャッシュヒット率が下がる、GitHub Copilot の Grok リクエストが 422 になったり返信が重複して表示されたりする、非 Retina ディスプレイでダイアログがぼやける、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### アカウントのサブスクリプションプラン

これまで「アカウント」ページでサブスクリプションプランが表示されるのは Claude アカウントだけで、ほかのアカウントはログイン日しか表示されず、同じサービスの Max アカウントと Free アカウントの見分けがつきませんでした。

現在は GitHub Copilot、ChatGPT、Kimi、Antigravity、xAI のアカウントでも 2 行目の先頭にプランが表示されます。Codex、Kimi、Antigravity、Gemini CLI の公式カードと、Copilot、xAI のアカウントカードでも、サブタイトルの後ろに「· プラン名」が付きます。

- カードのプラン名はクォータの照会結果をそのまま使うため、リクエストは増えません（Kimi、Antigravity、xAI はクォータの照会時にプラン名を取得するリクエストが 1 つ並行して増えます）。プラン名はクォータが読み込まれてから表示され、クォータを照会しないカードには表示されません。
- プラン名を取得できない場合は表示されないだけで、クォータは通常どおり表示されます。更新に失敗したときは前回取得したプランを表示したままにします。
- Grok CLI のログインに従う Grok Build カードと、アカウントを紐付けていない Antigravity カードには、まだプラン名が表示されません。これらのカードのクォータの照会方法ではこの情報を取得できないためです。

#### GitHub Copilot のクォータをすべて表示

Copilot アカウントにはこれまでプレミアムリクエストの割合しか表示されませんでした。現在は上限のあるクォータごとに 1 行ずつ表示され、ホバーすると「残り / 合計」を確認できます。Free アカウントのコード補完とチャットの回数も表示されるようになりました。

- プレミアムリクエストの表示名を Credits に変更し、Codex の呼び方に揃えました。トレイでも同じです。
- Free アカウントには Credits がなく、これまでは「残り 100%」と表示されていましたが、現在は「現在のプランに含まれません」と表示し、プロバイダーカードにはこの項目を表示しなくなりました。

#### ワンクリックインポートの対応アプリを拡大

これまで Claude Desktop、MiniMax Code、Kimi Code、DeepSeek Harness、Oh My Pi のプロバイダーのリンクはそのまま拒否されていました。現在はこれらのアプリのリンクもインポートできます。

- **Claude Desktop**：リンクが Anthropic 形式で、モデル名がすべて `claude-` で始まる（またはモデルの指定がない）場合は直接接続のカードとしてインポートします。それ以外の場合はモデルマッピングのカードとしてインポートし、4 つの段階にリンク内のモデルを設定します。
- **MiniMax Code、Kimi Code、DeepSeek Harness、Oh My Pi**：Pi と同じく 1 つのモデルとしてインポートします。リンクにはモデルの指定が必要です。
- Oh My Pi は特定の書き方の Key を環境変数名やコマンドとして読み取るため、インポートするとこのパソコンのシークレットがリンク内のアドレスに送られるおそれがあります。そのため、このような Key（`!` で始まるもの、小文字を含まないものなど）はインポートを拒否します。

#### Codex カードで公式の Fast ティアを残す

これまで Codex のサードパーティカードのモデル一覧では、GPT モデルから公式の Fast 速度ティアが一律に取り除かれ、Fast を選べませんでした（[#5234](https://github.com/farion1231/cc-switch/issues/5234)）。しかし、公式の ChatGPT アカウントへ転送する中継（CPA など）は実際には Fast に対応しています。

現在は Codex のプロバイダーフォームの「詳細オプション」で、「上流フォーマット」の下に「公式の Fast ティアを残す」が加わりました。既定ではオフで、上流フォーマットが Responses のときだけ表示されます。オンにすると、Codex で Fast を選んだときのリクエストに `service_tier=priority` が付きます。

- 受け付けるのは公式の ChatGPT アカウントへ転送する中継だけで、クォータの消費も速くなります。それ以外の上流ではエラーになったり、より高い料金で課金されたりすることがあります。
- 以前に公式カードで Fast を選んでいた場合は、オンにするとすぐにこのプロバイダーで有効になります。集約モードでは使われません。変更後は Codex を再起動してください。

#### システムプロキシがローカルルーティングへのリクエストを横取りしたときに通知

Clash などのプロキシツールを使っていると、Codex と Grok Build からローカルルーティング（`http://127.0.0.1:<port>`）へのリクエストがシステムプロキシに横取りされ、リモートのノードに回された結果、空の 502 が返ることがあります（[#9221](https://github.com/farion1231/cc-switch/issues/9221)）。Codex には「502 Bad Gateway」としか表示されず、CC Switch 側にもリクエストが届かないためログが一切残らず、原因を突き止めにくい問題でした。

現在は Codex または Grok Build がルーティングモードに入ると、CC Switch がバックグラウンドで、クライアントと同じプロキシ規則に従ってローカルルーティングにリクエストを 1 回送ります。リクエストが戻ってこない場合はログに警告を記録します。手動でルーティングモードに入った場合は画面にも通知を表示し、プロキシツールでループバックアドレスを直結にする方法（例：Clash のルールの先頭に `IP-CIDR,127.0.0.0/8,DIRECT,no-resolve` を追加）を案内します。

#### DeepSeek Harness の設定ディレクトリ

これまで DeepSeek Harness は `DSH_HOME` か `~/.dsh` しか認識せず、WSL にインストールした DSH を Windows 版の CC Switch で管理できませんでした（[#9239](https://github.com/farion1231/cc-switch/issues/9239)）。

現在は「設定 → アプリ設定」に DeepSeek Harness の項目が加わり、設定ディレクトリを指定できます。プロバイダー、Skills、指示ファイル、セッション、使用量の取り込みはすべてこのディレクトリに従います。WSL 内のパスを指定すると、バージョンの検出、インストール、アップグレードもその WSL ディストリビューションで行います。

---

### 変更

- **パフォーマンスの改善**：
  - プロバイダー一覧の読み込みが速くなり、プロバイダーが多いほど効果が大きくなります。変更のないプロバイダーをデータベースに書き直さなくなったため、それによってクラウド同期が発生することもなくなりました（[#9180](https://github.com/farion1231/cc-switch/pull/9180)）。
  - 補助的なページとプロバイダーエディターを使うときに初めて読み込むようにし、メインウィンドウの起動時に読み込むスクリプトが半分になりました（[#9181](https://github.com/farion1231/cc-switch/pull/9181)）。
  - 起動時のログの整理をバックグラウンドで行うようにしました。ウィンドウが非表示または最小化されている間は定期更新を一時停止し、ウィンドウが表示されていれば前面になくても通常どおり更新します（[#9182](https://github.com/farion1231/cc-switch/pull/9182)）。
  - セッション記録を読み込むときのデータのコピーを 1 回減らし、軽量モードに入るとセッションのキャッシュを解放するようにしました（[#9183](https://github.com/farion1231/cc-switch/pull/9183)）。
  - ルーティングでストリーミングレスポンスを転送するときのメモリコピーを大幅に減らし、レスポンスが長いほど効果が大きくなります。フェイルオーバーでデータベースを読む回数も減りました（[#9161](https://github.com/farion1231/cc-switch/pull/9161)）。
- **セッション同期中も画面が固まらなくなりました**（[#9178](https://github.com/farion1231/cc-switch/pull/9178)）：大きなセッションファイルを同期すると数十秒間データベースが占有され、その間に Skills ページを開く、Pi や Oh My Pi に切り替える、「ネットワーク」や「データ」の設定を開く、アイコンを選ぶ、統合プロバイダーのパネルを開く、速度テストを行うといった操作をすると、同期が終わるまでウィンドウ全体とトレイが固まっていました。現在はこれらの操作はバックグラウンドで待機し、画面は通常どおり反応します。
- **セッション閲覧ページのツールバーのレイアウトを見直しました**（[#9109](https://github.com/farion1231/cc-switch/pull/9109)）：1 行目にパスと閲覧ツール、2 行目に時刻、セッションの統計、モデル、使用量を配置しました。行の先頭や末尾に来やすかった区切りの点を取り除き、長いモデル名は折り返して表示し、ホバーで完全な名前を確認できます。
- **プリセット：** Grok Build の既定のモデルを `grok-4.7` に、Kimi のプリセット（Codex 用を除く）の既定のモデルを `kimi-k3.1-pro` に、Hermes の千問 Coding Plan の既定のモデルを `qwen3.7-plus` に変更しました（[#9193](https://github.com/farion1231/cc-switch/pull/9193)）。TeamoRouter は teamorouter.com ドメインに変更しました。Claude Desktop 公式カードのダウンロードリンクは claude.com/download に変更しました。追加済みのプロバイダーには影響しません。

---

### 修正

- **IPv6 が使えない環境で、ルーティング経由のリクエストが送信されるまで 2 分以上待たされる問題**（[#9212](https://github.com/farion1231/cc-switch/issues/9212)）。智譜 GLM、Alibaba Cloud 百炼などのサービスのドメインは先に IPv6 アドレスが解決されるため、IPv6 が使えないネットワークでは、システムがすべての IPv6 アドレスでタイムアウトするまでローカルルーティングが IPv4 に切り替えず、macOS では約 150 秒、Windows では約 43 秒かかっていました。現在は IPv6 アドレスに 300 ミリ秒以内に接続できなければ IPv4 も同時に試します。送信するリクエストの内容は変わりません。
- **ログインが必要な MCP サーバーで、接続確認の結果が「接続失敗」になる問題**（[#9190](https://github.com/farion1231/cc-switch/issues/9190)）。Notion や Sentry などのサーバーは OAuth ログインが必要で、クライアントでログインすれば正常に使えますが、CC Switch の確認ではクライアントのログイン情報を使わないため、失敗と判定されていました。現在はこの場合は黄色の丸で表示し、ホバーするとサーバーには接続できるがログインを求められていることを説明します。CC Switch がクライアントの保存したログイン情報を読み取らない点は変わりません。
- **Claude Desktop のルーティングカードでモデルを変更しても Claude Desktop では古いモデルのままで、削除して作り直すしかなかった問題**（[#9203](https://github.com/farion1231/cc-switch/issues/9203)）。保存時に「メニュー表示名」が空欄だとモデル名が自動で入るため、その後モデルだけを変更しても表示名は古いままでした。現在は表示名が古いモデル名と同じ場合は新しいモデルに合わせて変わり、自分で付けた名前はそのまま残ります。
- **Codex がルーティング経由で Chat に変換するとき、会話の途中で設定を変えるとキャッシュヒット率が下がる問題**。たとえば途中で `sandbox_mode` を切り替えると、Codex はそのターンの先頭に説明のメッセージを挿入します。これまではこのメッセージが会話の先頭にまとめられて履歴全体が書き換わり、上流のキャッシュがすべて無効になっていました。現在はこのメッセージを元の位置に残し、それまでの履歴は変わりません。
- **Codex がルーティング経由で Chat に変換するとき、別のセッションの思考内容が現在のセッションに混ざることがある問題**。上流が返すツール呼び出しの ID は重複しやすく（`exec_command:0` など）、ローカルルーティングの再起動後やキャッシュから追い出された後に、別のセッションにある同じ ID の呼び出しが見つかることがありました。現在は Codex のセッションごとに区別し、同じセッションの中だけで探します。
- **ルーティングのリクエストが失敗したとき、リクエストログにクライアントのモデル名が記録される問題**。たとえば Claude Desktop のバックグラウンドタスクは `claude-haiku-4-5-20251001` を使います。このカードのモデルにマッピングされた後で上流が 429 を返しても、ログには Haiku と表示され、設定していないモデルを呼び出したように見えていました。現在は失敗したリクエストも成功したリクエストと同じく「`claude-haiku-4-5-20251001` → 実際のモデル」と記録します。
- **ローカルのログインに従う Claude 公式カードで、ログインの期限が切れると「トークンの更新待ち」のまま変わらず、もう一度 Claude Code を実行するまで戻らなかった問題**。現在はログインの期限が切れると、CC Switch が Claude Code 自身にログインを更新させてからクォータを読み取ります。Claude の設定ディレクトリを指定している場合はこの処理を行いません。
- **Claude Code と Claude Desktop の自動モードの安全分類器が使えないとき、クライアントが再試行を続けてクォータを消費し続ける問題**（[#9201](https://github.com/farion1231/cc-switch/pull/9201)、[#9199](https://github.com/farion1231/cc-switch/issues/9199)）。現在はツール結果が 3 ターン続けて分類器が使えないことを報告すると、ローカルルーティングが上流に送らずに直接エラーを返します。新しいメッセージを送れば続けられます。
- **Codex が GitHub Copilot 経由で Grok モデルを使うと 422 になる問題**（[#7989](https://github.com/farion1231/cc-switch/pull/7989)、[#7988](https://github.com/farion1231/cc-switch/issues/7988)）。現在は Copilot の Grok リクエストにも、xAI に直接接続する場合と同じ互換処理を行います。
- **Codex が GitHub Copilot を経由するとき、同じ返信が 2 回表示される問題**（[#8025](https://github.com/farion1231/cc-switch/pull/8025)、[#7977](https://github.com/farion1231/cc-switch/issues/7977)）。
- **アプリのインストールやアップグレードで既存の同名ファイルとぶつかったとき、通知に npm が提案する `--force` しか表示されない問題**（[#9196](https://github.com/farion1231/cc-switch/pull/9196)、[#9173](https://github.com/farion1231/cc-switch/issues/9173)）。このファイルはたいてい別の方法でインストールしたもので、`--force` を使うとそのまま上書きされます。現在は競合したファイルのパスを表示し、名前を変えてバックアップしてから再試行するよう案内します。
- **Skills にファイルのシンボリックリンクがあると、WebDAV の自動同期が失敗する問題**（[#9197](https://github.com/farion1231/cc-switch/pull/9197)）。たとえば `CLAUDE.md` と `GEMINI.md` がどちらも `AGENTS.md` へのリンクの場合、アーカイブに同じ名前のファイルができていました。現在は各ファイルが自分の名前を保ちます。
- **Codex のサブエージェントの同時実行上限に関する 2 つの問題**（[#9148](https://github.com/farion1231/cc-switch/pull/9148)）：`config.toml` でテーブルヘッダーの後ろにコメントがあると、上限を変更したときに `[features.multi_agent_v2]` が上書きされることがありました。また、`[agents]` が引用符付きのキー名で書かれていると、Codex が受け付けない重複フィールドが余計に書き込まれていました。説明文にも、変更は新しいセッションにだけ反映されることを追記しました。
- **DeepSeek Harness で headless プロファイルを使うと、CC Switch が保存した Key が見つからない問題**。`MISSING_CREDENTIAL` が報告されていました。現在は headless プロファイルに書き込むときに、DSH のドキュメントに従って認証情報の読み取りを有効にします。この項目を自分で変更したプロファイルはそのまま残します。
- **1x ディスプレイで「モデルを選択」などのダイアログがぼやけて表示される問題**（[#9238](https://github.com/farion1231/cc-switch/issues/9238)）。ダイアログを中央に配置するときに半ピクセルの位置に来ることがあり、非 Retina ディスプレイでは文字や枠線がにじんでいました。
- **macOS で、MCP フォーム、プロンプトの編集、Skills のリポジトリ、セッション検索などの入力欄に入力すると、先頭の文字が自動で大文字になる問題**。そのため環境変数名、リクエストヘッダー、コマンド、アドレスが誤った内容で保存されることがありました。
- **Linux の AppImage に古いバージョンの libwayland-client が同梱されていた問題**（[#9229](https://github.com/farion1231/cc-switch/pull/9229)、[#8723](https://github.com/farion1231/cc-switch/issues/8723)）。Intel の内蔵 GPU と Wayland の環境では起動できないことがありました。

---

### 謝辞

[@YUZHEthefool](https://github.com/YUZHEthefool)（プロバイダー一覧、ページの読み込み、起動、セッションの読み込みの 4 つのパフォーマンス改善）、[@allenxu09](https://github.com/allenxu09)（ルーティングの転送のパフォーマンス、セッション閲覧ページのツールバー）、[@thisTom](https://github.com/thisTom)（セッション同期中に画面が固まる問題）、[@EdwinDigital](https://github.com/EdwinDigital)（GitHub Copilot の Grok リクエストと返信の重複）、[@jasontospas](https://github.com/jasontospas)（安全分類器の再試行ループ）、[@funkpopo](https://github.com/funkpopo)（サブエージェントの同時実行上限の修正）、[@zydo](https://github.com/zydo)（プリセットの既定のモデル）、[@Logic-Bin](https://github.com/Logic-Bin)（npm の同名ファイル競合の通知）、[@paigeman](https://github.com/paigeman)（Skills のシンボリックリンクの同期）、[@nekoteai](https://github.com/nekoteai)（Linux の AppImage）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@939zzz](https://github.com/939zzz)、[@xybigdata](https://github.com/xybigdata)、[@codexvn](https://github.com/codexvn)、[@Guns160](https://github.com/Guns160)、[@Drteammangel](https://github.com/Drteammangel)、[@icucuio](https://github.com/icucuio)、[@48ytw4q7zg-sudo](https://github.com/48ytw4q7zg-sudo)、[@Cu-debug178](https://github.com/Cu-debug178)、[@Wulianmiao](https://github.com/Wulianmiao) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.25] - 2026-11-02

今回のリリースでは、MCP ページに接続確認を追加し、有効になっているすべての MCP サーバーに接続できるかをワンクリックで確認できるようになりました。Codex がローカルルーティング経由で公式アカウントを使うときは、クォータを使い切る前に公式へのリクエストを自動で一時停止でき、サードパーティのモデルは引き続き使えます。このほか、使用量ページの為替レートを自動で取得できるようになり、Codex のプロバイダーフォームでサブエージェントの同時実行上限を設定できるようになりました。Claude Code と Claude Desktop がルーティングや集約を経由するときは、モデルメニューに各モデルがどのプロバイダーのものか、実際にはどのモデルかが表示されます。セッション管理では Kimi Code のセッションも削除できるようになりました。また、「ターミナルを開く」にルーティングや集約の設定が混ざる、ルーティングモードで OpenCode Go などのプロバイダーを使うと Claude Code が再ログインを求める、テキスト専用モデルに一度ファイルを送るとそれ以降毎回エラーになる、Windows でプロバイダーフォームの内容がちらつく、起動時にトレイパネルが開かない、Codex でモデルマッピングを使うと使用量が二重に計上される、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### MCP の接続確認

これまでは MCP サーバーを設定しても、コーディングツールで実際に使うまで接続できるかどうかわかりませんでした（[#4498](https://github.com/farion1231/cc-switch/issues/4498)）。

現在は MCP ページの上部に「接続を確認」ボタンがあり、有効になっているすべてのサーバーを確認します。各行のメニューにも「接続をテスト」があり、そのサーバーだけを確認できます。

- ページを開いても自動では確認せず、まだ確認していないサーバーは「未確認」と表示されます。サーバーの接続設定を変更すると、そのサーバーの結果はリセットされます。
- 確認はサーバーと MCP のハンドシェイクを 1 回行う方法で、ローカルコマンド（stdio）、HTTP、旧形式の SSE の 3 つの接続方式すべてに対応しています。サーバーごとの待ち時間は最大 30 秒で、アプリ全体で同時に確認するのは最大 3 つです。
- ローカルコマンドで起動したサーバーは、確認が終わると起動された子プロセスごと終了し、バックグラウンドにプロセスが残りません。macOS と Linux では、CC Switch をターミナルから起動していなくても `npx`、`uvx` などのコマンドを見つけられます。

#### Codex の公式クォータ保護

Codex で公式の ChatGPT アカウントを使っている場合、5 時間または週間のクォータを使い切ると Reserve モードに入ります。現在は、クォータが尽きそうになった時点で公式へのリクエストを先に一時停止してクォータを残しておけます。サードパーティのモデルは引き続き使えます。

「設定 → アプリ設定 → Codex アプリ拡張」で「公式クォータ保護」をオンにすると、5 時間と週間の使用率のしきい値（既定は 95% と 98%）を設定でき、どちらかに達すると新しい公式リクエストを停止します。

- 対象は CC Switch のローカルルーティングを経由する Codex の公式リクエストだけで、既定ではオフです。
- 使用率は公式レスポンスに含まれるクォータ情報から直接読み取るため、通常の利用で追加のリクエストは発生しません。使い始めや、約 5 分以上アイドルだった後にだけ、先に別途 1 回照会します。
- クォータを確認できない場合（ネットワークの問題、ログイン期限切れなど）は通常どおり通し、誤って止めることはありません。停止されたリクエストはそのままエラーを返し、故障時切り替えキューのほかのプロバイダーには回されません。

#### 使用量ページの為替レートを自動取得

使用量ページの「使用量の設定」の「表示」セクションに「レートの取得方法」が加わり、「手動入力」（既定）か「自動取得」を選べます。インターネットに接続するのは自動取得を選んだときだけで、為替レートは 12 時間を過ぎると自動で更新され、取得に失敗した場合は前回のレートを使い続けます。自動取得したレートと手動で入力したレートは別々に保存されるため、手動入力に戻しても自分で入力した値は残っています。費用は引き続き米ドルで記録され、表示するときだけ換算します。

#### Codex のサブエージェントの同時実行上限

Codex のプロバイダーフォームの「サブエージェントモデル」の下に「サブエージェントの同時実行上限」が加わり、1 つの Codex セッションで同時に動かせるサブエージェントの最大数を設定できます（[#9055](https://github.com/farion1231/cc-switch/issues/9055)）。これは Codex 全体の設定で、`config.toml` の `[agents] max_threads` に書き込まれ、プロバイダーを切り替えても変わりません。公式カードでも変更できます。空欄なら Codex の既定値を使います。

#### モデルメニューにプロバイダーと実際のモデルを表示

Claude Code のルーティングモードでは、これまで `/model` メニューの各段階に「Custom Sonnet model」としか表示されず、どのプロバイダーのどのモデルに対応しているのかわかりませんでした。現在は「プロバイダー · 実際のモデル · ウィンドウ」と表示されます（ウィンドウは上流に 1M と指定されている場合だけ表示）。集約モードのモデルも同様です。プロバイダーに自分でモデルの説明を書いてある場合は、その説明が優先されます。

Claude Desktop のルーティングモードと集約モードでは、これまでモデルの下の説明は名前に含まれる Opus、Sonnet に応じて公式の文言を当てはめており、集約モデルはすべて同じ一文が表示されていました。こちらも「プロバイダー · 実際のモデル · ウィンドウ」に変わりました。

#### Kimi Code のセッションを削除

セッション管理で Kimi Code のセッションを直接削除できるようになりました。これまでは Kimi Code の中でしか削除できませんでした。削除の方法は Kimi Code 自身と同じで、サブエージェントの履歴も一緒に削除されます。

**料金：** 組み込みの料金表に GPT-6.1 Terra を追加しました。

---

### 変更

- **ローカルルーティングが Web ページから送られたリクエストを受け付けなくなりました**。ローカルルーティングはリクエストを保存済みのプロバイダーの認証情報に差し替えて転送するため、Web ページがローカルルーティングにリクエストを送れると、あなたのクォータを使われてしまいます。現在はブラウザ由来を示すヘッダーが付いたリクエストを拒否し、通常のドメイン名でこのパソコンを指すアクセスも受け付けなくなりました。コーディングツールが送るリクエストには影響しません。
- **Skills の「見つける」ページのツールバーを「インストール済み」ページに揃えました**（[#9125](https://github.com/farion1231/cc-switch/pull/9125)）：検索ボックスの位置と幅が同じになり、更新ボタンは「リポジトリを更新」というテキストボタンに変わりました。ソース、リポジトリの絞り込みと「未インストールのみ」は表のヘッダーに移り、「インストール先」はヘッダーの右側に置きました。1 行減りましたが、機能は変わりません。
- **Windows で優先ターミナルが PowerShell の場合、PowerShell 7 がインストールされていればそれで開くようになりました**（[#8992](https://github.com/farion1231/cc-switch/pull/8992)、[#3271](https://github.com/farion1231/cc-switch/issues/3271)）。インストールされていない場合だけ、システム標準の Windows PowerShell を使います。プロバイダーカードの「ターミナルを開く」と、アプリのインストール・アップグレードのどちらも同じです。
- **プリセット：** 千問 AI プラットフォームと QwenCloud の従量課金と Token Plan は新しい MaaS ドメインに変更しました。Coding Plan は変わりません。

---

### 修正

- **ルーティングモードや集約モードで、Claude Code カードの「ターミナルを開く」にルーティングや集約の設定が混ざる問題**。ターミナルの Claude Code がルーティングのプレースホルダー認証情報とこのカードの Key を同時に持ってしまい、このカードで設定していないモデル段階には集約のモデル名が使われ、このカードのアドレスに送っても使えませんでした。`/model` メニューにもほかのプロバイダーのモデルが表示されていました。現在はターミナルではこのカード自身の設定だけを使い、そのほかのグローバル設定はこれまでどおり引き継がれます。
- **ルーティングモードで、OpenCode Go など `ANTHROPIC_API_KEY` に Key を保存するプロバイダーを使うと、Claude Code がカスタム Key の確認を求め、既定の「No」を選ぶと未ログインになる問題**（[#8111](https://github.com/farion1231/cc-switch/pull/8111)、[#8104](https://github.com/farion1231/cc-switch/issues/8104)）。現在はルーティングモードではプレースホルダー認証情報を常に `ANTHROPIC_AUTH_TOKEN` に書き込みます。上流に送るリクエストは変わりません。
- **テキスト専用モデルに一度ファイルや音声を送ると、それ以降のターンがすべて 400 エラーになる問題**（[#6274](https://github.com/farion1231/cc-switch/pull/6274)、[#6151](https://github.com/farion1231/cc-switch/issues/6151)）。現在はルーティング経由でテキスト専用モデルに送るとき、会話内のファイルと音声を説明テキストに置き換えます。智譜 GLM の中国語のエラーメッセージも認識できるようになりました。画像の扱いは変わりません。
- **Windows でプロバイダーフォームの名前などの内容がちらつく問題**（[#6420](https://github.com/farion1231/cc-switch/pull/6420)、[#6349](https://github.com/farion1231/cc-switch/issues/6349)）。WebView2 の自動入力がフォームの内容を上書きしていたためで、メインウィンドウではこれをオフにしました。
- **起動後しばらくトレイパネルが開かず、トレイから終了することもできない問題**（[#9154](https://github.com/farion1231/cc-switch/pull/9154)）。起動時のセッション使用量の取り込みがデータベースを占有し、トレイパネルはデータを待っていました。現在はパネルを先に表示し、「メインウィンドウを開く」と「終了」はすぐに使え、一覧は後から読み込まれます。
- **Codex がルーティング経由でモデルマッピングを使うと、同じリクエストの使用量が二重に計上される問題**（[#7643](https://github.com/farion1231/cc-switch/pull/7643)、[#5526](https://github.com/farion1231/cc-switch/issues/5526)）。セッションログには Codex が使ったモデル名が、ルーティングにはマッピング後のモデル名が記録され、重複排除のときに一致しませんでした。現在は両者を照合できるようになりました。
- **Pi の公式サンプルのサブエージェントが使った分が集計されない問題**（[#8386](https://github.com/farion1231/cc-switch/pull/8386)、[#8340](https://github.com/farion1231/cc-switch/issues/8340)）。現在はサブエージェントごとにプロバイダーとモデル別に記録し、アップグレード後に以前の Pi セッションを 1 回読み直して補完します。
- **Pi から MCP をインポートすると、Pi が対応していないサーバーもインポートされて有効になり、その後の同期が毎回失敗する問題**（[#7888](https://github.com/farion1231/cc-switch/pull/7888)）。SSE 接続方式のサーバー、名前が規則に合わないサーバー、名前が `-` と `_` の違いしかないサーバーは、現在はスキップして通知します。Pi がインストールされていない場合も、Pi の MCP 設定ファイルを作成しなくなりました。
- **ターミナルや CC Switch でだけプロキシを設定し、システムプロキシを設定していないと、models.dev の料金同期が失敗し続ける問題**（[#8739](https://github.com/farion1231/cc-switch/pull/8739)、[#6696](https://github.com/farion1231/cc-switch/issues/6696)）。現在は CC Switch のバックエンドでダウンロードするようにしたため、設定したプロキシを経由します。モデル料金のインポートと、フォームでのモデルパラメーターの自動入力も同様です。
- **Claude Code がルーティング経由で xAI に接続するとき、Web 検索を強制するリクエストが xAI に拒否され、422 になる問題**（[#8664](https://github.com/farion1231/cc-switch/pull/8664)）。
- **Pi での MiniMax M3.1 Flash の思考レベル**（[#8540](https://github.com/farion1231/cc-switch/pull/8540)）：2 つの MiniMax 公式プリセットから、このモデルが受け付けない「オフ」と「最小」を外しました。それ以外のレベルは通常どおり送信します。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（MCP の接続確認、サブエージェントの同時実行上限、PowerShell 7、Kimi のセッション削除、GPT-6.1 Terra の料金）、[@ellerty](https://github.com/ellerty)（Codex の公式クォータ保護）、[@jlxzl](https://github.com/jlxzl)（為替レートの自動取得、xAI の Web 検索）、[@SaladDay](https://github.com/SaladDay)（テキスト専用モデル向けのファイル除去、Windows のフォームのちらつき、MiniMax の思考レベル）、[@Owlbay](https://github.com/Owlbay)（Pi のサブエージェントの使用量、Pi の MCP インポート）、[@forwaryan](https://github.com/forwaryan)（Codex の使用量の二重計上）、[@ggbdpq](https://github.com/ggbdpq)（ルーティングのプレースホルダー認証情報）、[@crmmc](https://github.com/crmmc)（models.dev のプロキシ経由）、[@thisTom](https://github.com/thisTom)（トレイパネル）、[@allenxu09](https://github.com/allenxu09)（Skills のツールバー）、[@guishiw](https://github.com/guishiw)（依存関係の更新）の貢献に感謝します。

ローカルルーティングが Web ページからのリクエストを受け付けてしまうセキュリティ上の問題を責任ある形で報告してくださった [@yukitakasama](https://github.com/yukitakasama) に特に感謝します。

Codex で既定のモデルを変更してもマッピングが古いモデルを指したままになる問題を最初に提起してくださった [@SaladDay](https://github.com/SaladDay)（[#6612](https://github.com/farion1231/cc-switch/pull/6612)）と、Codex の使用量の二重計上に対する完全な関連付けの方法を作ってくださった [@forwaryan](https://github.com/forwaryan)（[#8878](https://github.com/farion1231/cc-switch/pull/8878)）に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@pdone](https://github.com/pdone)、[@MortonDuncan](https://github.com/MortonDuncan)、[@HeroHong](https://github.com/HeroHong)、[@qqxwz114514](https://github.com/qqxwz114514)、[@mora-na](https://github.com/mora-na)、[@yansuui](https://github.com/yansuui)、[@xzxzhixin](https://github.com/xzxzhixin)、[@Shiraishitm](https://github.com/Shiraishitm) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.24] - 2026-11-01

今回のリリースでは、「アカウント」ページに「ログイン時にブラウザを自動で開く」スイッチを追加しました。オフにすると、アカウントのログインはログインリンクをコピーするだけになり、どのブラウザで開くかを自分で選べます。アカウントごとに独立したブラウザ環境を使っている方に便利です。このほか、Claude Code や Claude Desktop がルーティング経由で GPT 6.1 Sol / Terra を使うと max の思考レベルが xhigh に下げられる、DeepSeek Harness で PDF 入力に対応したモデルを選ぶとサードパーティのプロバイダーがすべて表示されなくなる、WSL で CC Switch が起動直後に終了する、Codex の Chat プロバイダーで「思考レベルに対応」をオンに戻した後に思考レベルが送られない、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### アカウントのログイン時にリンクをコピーするだけにできるように

これまで「アカウント」ページでアカウントにログインすると、常にシステムの既定のブラウザでログインページが開いていました。AdsPower のようなツールでアカウントごとに別々のブラウザ環境を使っている場合、ログインが違うブラウザで行われてしまいました。

現在は「アカウント」ページの上部に「ログイン時にブラウザを自動で開く」スイッチがあり、Claude、ChatGPT、Copilot、xAI、Antigravity、Kimi、DeepSeek のアカウントのログインはすべてこのスイッチに従います。プロバイダー追加フォームから始めたログインも含みます。オフにすると次のようになります：

- ログインをクリックすると、ログインリンクがクリップボードにコピーされるだけになります。使いたいブラウザで開き、ログインしてアクセスを許可すると、CC Switch が自動で更新されます。
- コードの入力が必要なログインでは、コードを自動でコピーしなくなりました。クリップボードのリンクが上書きされないようにするためです。
- ログインを待っている間は「ログインリンクをコピー」をクリックしてもう一度コピーでき、ログインページを開くボタンは表示されません。

Windows では Claude Code が自分でブラウザを開くため、スイッチがオフのときは CC Switch が Claude Code にログインリンクの出力だけをさせます。

スイッチは既定でオンです。設定はこのパソコンにだけ保存され、クラウド同期の対象にはなりません。

**プリセット：** A6API は新しいドメイン a6api.vip に変更しました。

---

### 修正

- **Claude Code や Claude Desktop がルーティング経由で OpenAI 形式の上流に接続し、モデルが gpt-6.1-sol または gpt-6.1-terra のとき、max の思考レベルが xhigh に下げられて送信される問題**（[#9122](https://github.com/farion1231/cc-switch/issues/9122)）。現在は GPT 5.6 以降で、サフィックスなし、または sol、terra、luna、astra のサフィックスが付いたモデルはすべて max のまま送ります。pro、codex、mini などそれ以外のサフィックスは引き続き xhigh で送ります。
- **DeepSeek Harness で、取得したモデル一覧から PDF 入力に対応したモデルを選ぶと、サードパーティのプロバイダーがすべて表示されなくなる問題**（[#9116](https://github.com/farion1231/cc-switch/issues/9116)）。DeepSeek Harness のモデルの入力タイプはテキストと画像しか受け付けず、PDF が書き込まれると設定のそのエントリ全体が無効になっていました。現在はテキストと画像だけを書き込みます。
- **WSL で CC Switch が起動直後に終了し、トレイアイコンの「Permission denied」が報告される問題**（[#9021](https://github.com/farion1231/cc-switch/pull/9021)、[#9020](https://github.com/farion1231/cc-switch/issues/9020)）。Linux のトレイアイコンはアプリのキャッシュフォルダーに置くようにしました。
- **Codex の Chat プロバイダーで「思考レベルに対応」をオフにしてからオンに戻すと、選んだ思考レベルが上流に送られなくなる問題**（[#8998](https://github.com/farion1231/cc-switch/pull/8998)、[#8954](https://github.com/farion1231/cc-switch/issues/8954)）。このため GitHub Copilot などの上流に 思考レベルがまったく届いていませんでした。以前に保存したプロバイダーも、編集し直さなくても正常に戻ります。
- **DeepSeek Harness の「DeepSeek 公式ログイン」カードに「Claude アカウントでログイン」と表示される問題**（[#9058](https://github.com/farion1231/cc-switch/pull/9058)）。現在は「DeepSeek アカウントでログイン」と表示されます。

---

### 謝辞

[@gddg](https://github.com/gddg)（WSL のトレイ）、[@guishiw](https://github.com/guishiw)（Codex の思考レベル）、[@iSanae233](https://github.com/iSanae233)（DeepSeek のログイン表示）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@Xinyu-Li-1997](https://github.com/Xinyu-Li-1997)、[@clickwzy](https://github.com/clickwzy)、[@mhsbz](https://github.com/mhsbz)、[@ggbdpq](https://github.com/ggbdpq) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.23] - 2026-10-31

今回のリリースでは、Kimi Code、MiniMax Code、Oh My Pi のプロバイダーエディターが、設定ファイルのうちそのプロバイダーの部分をアプリ自身の形式で表示するようになりました。Claude Code、Claude Desktop がルーティング経由で OpenAI 形式や Gemini の上流に接続するとき、クライアントで選んだ思考レベルをより多くのモデルに送れるようになり、送り方もカードで選べます。「アカウント」ページではすべてのアカウントの利用枠をまとめて更新できるようになり、Antigravity、MiniMax Code の使用量の記録には所要時間と最初のトークンまでの時間が加わりました。このほか、Windows で軽量モードに入るとメインウィンドウが戻らない、ルーティング経由で一部の OpenAI 形式の上流につなぐとモデル切り替えに失敗する、DeepSeek Harness の設定フォルダーがリンクのときプロバイダーを編集できない、Grok Build の 50 MiB を超えるセッションの使用量が集計されない、Codex の分岐セッションの使用量がいつまでも取り込まれない、DeepSeek Harness などで公式残高をテストすると Key が空と表示される、プロバイダーフォームのエディター同士が互いに上書きする、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### Kimi Code、MiniMax Code、Oh My Pi のプロバイダーエディターをネイティブ形式で表示

これまでこの 3 つのアプリのプロバイダーエディターはカードの JSON を表示していたため、実際の設定ファイルと対応せず、上流のドキュメントにある設定例も貼り付けられませんでした。現在のエディターは設定ファイルのうちこのプロバイダーの部分だけを表示し、位置も形式もファイルと同じです：

- **Kimi Code**：`config.toml` の `[providers.<key>]` と、それに属する `[models."..."]` テーブル。
- **MiniMax Code**：YAML の `custom_provider.<key>`。
- **Oh My Pi**：`models.yml` の `providers.<key>`。

タイトルには実際のファイルパスが表示され、フォルダーの上書き設定や `KIMI_CODE_HOME` などの変数に応じて変わります。下書きに形式の誤りがある、ほかのプロバイダーのノードを書いた、`default_model` のようなグローバル設定を書いた、といった場合は通知を表示して保存を拒否し、直すまでは上のフォームの項目を一時的に編集できなくして、下書きが上書きされるのを防ぎます。エディターで書いたコメントは保存されません。DeepSeek Harness のプロバイダーは profile のパッチにあるため、引き続き JSON エディターを使います。

#### ルーティング経由で Gemini に接続するときも思考レベルを送信

これまで Claude Code、Claude Desktop がルーティング経由で Gemini ネイティブ形式に変換するとき、クライアントで選んだ思考レベルと「思考オフ」はどちらも捨てられ、Gemini は常にモデルの既定の設定を使っていました。現在は Gemini 自身の OpenAI 互換インターフェースと同じ換算方法で送ります：

- **Gemini 2.5**：低、中、高をそれぞれ 1024、8192、24576 の思考予算にします。思考オフのとき Flash と Flash-Lite には 0 を送り、Pro はオフにできないため最小の 128 を送ります。
- **Gemini 3 以降**：low、medium、high のレベルを送ります（Gemini 3 Pro には medium がないため high を送ります）。これらのモデルはどれも思考をオフにできないため、オフのときは対応している最も低いレベルを送ります。
- 認識できないモデル、画像や音声のようなモデル、名前にすでにレベルが含まれている中継サービスのエイリアス（`gemini-3-pro-high` など）には送りません。リクエストにもともと思考の設定がない場合も送りません。

#### 「アカウント」ページの「すべて更新」

「アカウント」ページのヘッダーに「すべて更新」ボタンが追加され、ページ上のすべてのアカウントの利用枠（DeepSeek は残高）を一度に照会し直します。各行にはいつもどおり「更新中…」と表示されます（[#9073](https://github.com/farion1231/cc-switch/pull/9073)）。

### 改善

**Claude Code、Claude Desktop がルーティング経由で OpenAI 形式の上流に接続するとき、より多くのモデルに思考レベルを送れるようになりました**（[#9062](https://github.com/farion1231/cc-switch/issues/9062)）。これまでは o シリーズ、GPT-5 以降、Grok 4.5 以降にしか思考レベルが送られず、DeepSeek などほかのモデルでは黙って捨てられ、ログにも記録されませんでした。現在は次のとおりです：

- 認識できるプロバイダーには、そのプロバイダーが対応するレベルで送ります。たとえば DeepSeek には low、high、max を送り、OpenRouter は xhigh までです。Kimi、GLM、Qwen、MiniMax のように OpenAI インターフェースがこのパラメーターを受け付けないものには送りません。
- 認識できない上流には low、medium、high だけを送り、xhigh、max を選んだときは high を送ります。
- GPT-3.5、GPT-4、Llama、Mistral には送りません。思考をオフにしているときも送りません。
- 両アプリのプロバイダーフォームで、この 2 つの形式のときに「思考レベル」が追加されました。「自動（推奨）」は上記のルールで送ります。「そのまま送信」はクライアントで選んだレベルをそのまま送り、上流が xhigh や max に対応していない場合はエラーになります。「送信しない」は上流がこのパラメーターでエラーを返す場合に使います。マネージドアカウントのカードにはこの項目は表示されません。

Codex がルーティング経由で DeepSeek に接続するときのレベルの換算も、DeepSeek 公式と同じにしました：minimal、low は low、medium、high、xhigh は high、max は max を送ります。これまでは low が high に、xhigh が max に引き上げられていました。

**Antigravity、MiniMax Code の使用量の記録に所要時間と最初のトークンまでの時間が加わりました。** これまでこの 2 つのアプリの使用量には速度と最初のトークンまでの時間がありませんでした。以前に取り込んだ記録にも補われます。

**Skills の「見つける」ページと「インストール済み」ページを同じ行のスタイルにしました**（[#9081](https://github.com/farion1231/cc-switch/pull/9081)）。リポジトリ名は小さな等幅文字で名前の横に表示し、フォルダーのパスは表示しなくなりました。「ドキュメントを開く」ボタンは右端に移り、「インストール済み · N アプリ」は「インストール済み ›」になりました。「見つける」ページで「インストール済み」をクリックして移動すると、その行が黄色く 2 回点滅してから元に戻ります。

**トレイで、アカウントを選んだ Claude 公式カードにアカウントを表示するようにしました**（[#9071](https://github.com/farion1231/cc-switch/pull/9071)）。これまではサブタイトルがすべて `www.anthropic.com` で、公式カードが何枚もあると区別できませんでした。現在はメモがあればメモを、なければアカウント（メールアドレス、ない場合は組織名）を表示します。アカウントがこのパソコンにない場合は、これまでどおり公式サイトを表示します。

**Claude Desktop のルーティングモードで、Haiku クラスのモデル名を `claude-haiku-5-5` に変更しました**（[#9096](https://github.com/farion1231/cc-switch/issues/9096)）。Claude Desktop は `claude-haiku-4-5` を古いモデルとして扱うため、Haiku クラスで思考レベルを選べませんでした。上流そのものが旧版の Claude Haiku の場合は変更しません。直接接続モードには影響しません。

**Grok Build に grok-4.6-build、grok-4.7-build、grok-4.7-build-fast の価格を追加しました**（[#9026](https://github.com/farion1231/cc-switch/pull/9026)）。

**プリセット：** OpenAI API Key のプリセット、13 社のプロバイダーの Gemini CLI / Antigravity プリセット（[#9089](https://github.com/farion1231/cc-switch/issues/9089)）、iFlytek Astron MaaS 従量課金の Claude Code プリセット（[#9036](https://github.com/farion1231/cc-switch/issues/9036)）を追加しました。

### 修正

- **Windows で軽量モードに入った後、CC Switch をもう一度起動するとメインウィンドウが表示されず、トレイも反応せず、再起動しても直らない問題**（[#9090](https://github.com/farion1231/cc-switch/issues/9090)）。
- **ルーティング経由で OpenAI 形式の上流につなぎ、上流が非ストリーミングのリクエストにも SSE を返す場合、モデルを切り替えると「Unable to validate model」になる問題**（[#9097](https://github.com/farion1231/cc-switch/pull/9097)、[#9095](https://github.com/farion1231/cc-switch/issues/9095)）。現在は非ストリーミングのリクエストに完全な JSON レスポンスを返します。
- **DeepSeek Harness の profile がシンボリックリンクで同じファイルを指していると、プロバイダーや MCP の編集がすべて競合として報告される問題**（[#9101](https://github.com/farion1231/cc-switch/pull/9101)、[#9100](https://github.com/farion1231/cc-switch/issues/9100)）。
- **Grok Build のセッションログが 50 MiB を超えると丸ごとスキップされ、長いセッションの使用量がいつまでも集計されない問題**（[#9026](https://github.com/farion1231/cc-switch/pull/9026)、[#6660](https://github.com/farion1231/cc-switch/issues/6660)）。現在は 1 行ずつ読み込み、以降は追加された部分だけを読みます。
- **Codex の分岐セッションが、親セッションがしばらくアイドルになった後いつまでも取り込まれず、使用量が集計されない問題**（[#9093](https://github.com/farion1231/cc-switch/pull/9093)、[#9094](https://github.com/farion1231/cc-switch/issues/9094)）。
- **DeepSeek Harness、MiniMax Code、Kimi Code で、使用量クエリの公式残高や Coding Plan をテストすると「API key is empty」と表示される問題**（[#9108](https://github.com/farion1231/cc-switch/pull/9108)、[#9107](https://github.com/farion1231/cc-switch/issues/9107)）。保存済みのクエリはもともと正常で、テストとカスタムテンプレートだけがプロバイダーの Key とアドレスを読み取れていませんでした。
- **プロバイダーフォームで、アドレス、Key、モデルなどの項目を変更してから下の設定エディターを変更すると（またはその逆）、先に変更した内容が元に戻されることがある問題**（[#6777](https://github.com/farion1231/cc-switch/pull/6777)）。
- **起動時に、バックグラウンドのセッション使用量の同期が終わるまで画面が反応しない問題**（[#9098](https://github.com/farion1231/cc-switch/pull/9098)、[#9084](https://github.com/farion1231/cc-switch/issues/9084)）。
- **Codex が OpenRouter 経由で DeepSeek V4 Flash 0731 を使うとき、会話に画像があると 404 になる問題**（[#6194](https://github.com/farion1231/cc-switch/pull/6194)、[#6176](https://github.com/farion1231/cc-switch/issues/6176)）。
- **Windows で「ローカル環境チェック」が OpenCode のデスクトップ版を起動してしまう問題**（[#7027](https://github.com/farion1231/cc-switch/pull/7027)、[#6973](https://github.com/farion1231/cc-switch/issues/6973)）。
- **macOS でプロバイダーを追加するとき、アイコン選択ページの戻るボタンがウィンドウの信号機ボタンに隠れる問題**（[#9076](https://github.com/farion1231/cc-switch/pull/9076)、[#9075](https://github.com/farion1231/cc-switch/issues/9075)）。
- **ローカルルーティングがオンのとき、MiniMax Code、DeepSeek Harness のフォームで取得したモデル一覧が 2 秒後に消える問題**（[#9068](https://github.com/farion1231/cc-switch/pull/9068)）。
- **MiniMax Code、DeepSeek Harness、Kimi Code の Key 入力欄で、IME を使って入力すると文字が重複する問題**（[#9069](https://github.com/farion1231/cc-switch/pull/9069)）。
- **mise でインストールした Claude Code で、「アカウント」ページから Claude アカウントを追加すると「default installation is ambiguous」になる問題。**
- **ChatGPT のログインが本当に期限切れになったとき、CC Switch が一時的なエラーとして再試行し続け、再ログインを促さない問題**（[#9049](https://github.com/farion1231/cc-switch/pull/9049)）。同じ PR で、Gemini の `.env` にある `export` で始まる漏洩した認証情報を削除できない問題も修正しました。

---

### 謝辞

[@YUZHEthefool](https://github.com/YUZHEthefool)（エディター同士の上書き、起動時に画面がデータベースを待たないように、DeepSeek V4 Flash の画像）、[@BingZi-233](https://github.com/BingZi-233)（エディター同士の上書きの最初の修正）、[@allenxu09](https://github.com/allenxu09)（Skills の行のスタイル、トレイでの Claude アカウントの表示）、[@thisTom](https://github.com/thisTom)（モデル一覧が消える問題、IME での文字の重複）、[@1clipse](https://github.com/1clipse)（Codex の分岐セッションの使用量）、[@kamanager2012](https://github.com/kamanager2012)（Grok Build の大きなセッション）、[@MonsterXia](https://github.com/MonsterXia)（非ストリーミングでのモデル切り替え）、[@yukitakasama](https://github.com/yukitakasama)（DeepSeek Harness のリンクされた profile）、[@KFCSZYWJ](https://github.com/KFCSZYWJ)（DeepSeek Harness の残高テスト）、[@ZeroZ-lab](https://github.com/ZeroZ-lab)（すべて更新）、[@QIN2DIM](https://github.com/QIN2DIM)（アイコン選択ページ）、[@teddyli18000](https://github.com/teddyli18000)（OpenCode デスクトップ版と環境チェック）、[@syxscott](https://github.com/syxscott)（ChatGPT ログインの期限切れ、Gemini の `.env`、トルコ語）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@noqualia](https://github.com/noqualia)、[@acelych](https://github.com/acelych)、[@AlexanderLIBH](https://github.com/AlexanderLIBH)、[@TeaDrink666](https://github.com/TeaDrink666)、[@CoolW2077](https://github.com/CoolW2077)、[@Aibeto](https://github.com/Aibeto)、[@lbigdate](https://github.com/lbigdate)、[@ayingafu](https://github.com/ayingafu)、[@tarnish233](https://github.com/tarnish233)、[@yadenox](https://github.com/yadenox) に感謝します。

以下のコントリビューターの皆さんに、心より感謝申し上げます。皆さんの PR は実際に起きていた問題を見つけ、修正してくださいました。同じ問題がその後メインラインで別途修正されたため、PR はクローズとなりました。[@thynomex](https://github.com/thynomex)（「ターミナルを開く」での権限の確認のスキップ）、[@CupOfBread](https://github.com/CupOfBread)（アイコン選択ページが信号機ボタンに隠れる問題）、[@YUZHEthefool](https://github.com/YUZHEthefool)（Grok Build の大きなセッションの 1 行ずつの読み込み、「情報」ページのフリーズ、利用枠のリセット時刻、Codex のモデルカタログ）。また、アイコン選択ページをコンテンツ領域のパネルにすることを最初に提案してくださった [@Owlbay](https://github.com/Owlbay) にも感謝します（[#8438](https://github.com/farion1231/cc-switch/pull/8438)）。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.22] - 2026-10-30

今回のリリースでは DeepSeek Harness に対応しました。CC Switch が管理する 14 番目のアプリです。プロバイダーは DeepSeek Harness の Web 版と Desktop 版の設定にまとめて書き込まれ、MCP、Skills、プロンプトも同期されます。セッションを閲覧でき、「アプリ」ページでインストール、アップグレード、アンインストールもできます。さらに「アカウント」ページで DeepSeek アカウントにログインして残高を確認でき、使用量も集計されます。Oh My Pi の使用量も集計されるようになりました。「ターミナルを開く」では権限の確認をスキップしたり、起動引数を追加したりできるようになり、Codex のカードからもターミナルを開けるようになりました。WebDAV の設定をクリアできるようになり、Skills ではフォルダーを開いたり、「見つける」でドキュメントを確認したりできるようになりました。GitHub Copilot の Claude モデルはネイティブのインターフェースを使うようになり、プロンプトキャッシュのヒット率が大きく向上しました。このほか、macOS で OAuth のリモート MCP に接続していると Claude アカウントの切り替えに失敗する、グローバルプロキシを有効にしていると Claude アカウントの追加で 403 になる、Claude Desktop の新しい会話が既定で Fable を使う、MiniMax の週の利用枠を使い切ると表示されなくなる、使っていないプロバイダーの残高が自動で更新されない、リクエストがルーティング自身に転送されてメモリが急増する、Gemini のツール呼び出しで 400 になる、xAI が Codex 0.163 のリクエストを拒否する、リクエストログにエラーページ全体が保存されてデータベースが肥大化する、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### DeepSeek Harness

DeepSeek Harness（コマンドは `dsh`）は独立したアプリになり、専用のプロバイダー、MCP、Skills、プロンプト、セッションを持つようになりました（[#8795](https://github.com/farion1231/cc-switch/pull/8795)、[#8986](https://github.com/farion1231/cc-switch/pull/8986)）。設定は `~/.dsh` にあり、`DSH_HOME` が設定されている場合はそちらが優先されます。

- **Web と Desktop をまとめて管理。** DeepSeek Harness の Web 版とデスクトップ版にはそれぞれ設定（profile）があり、CC Switch はプロバイダーと MCP を両方に同時に書き込み、足りないほうは自動で作成します。初期化済みの headless、acp にも一緒に書き込みます。サイドバーの DeepSeek Harness はひとつだけで、「追加済み」の見出しの横に、Web と Desktop でこの一覧を共有していることが示されます。一方の設定が手動で編集されてもう一方と食い違っている場合、編集は拒否されて通知が表示され、あなたの変更を上書きすることはありません。
- **プロバイダーを同時に追加できます。** OpenCode と同じく「追加」「削除」で、複数のプロバイダーを同時に書き込み、DeepSeek Harness の中でモデルを選びます。OpenAI Chat Completions、OpenAI Responses、Anthropic Messages のインターフェースに対応し、プリセットは Pi のカタログから取っています。API Key は DeepSeek Harness 自身の認証情報ファイル `.credentials.yaml` に書き込まれ、設定には参照だけを置きます。設定にあるほかのプラグイン設定はそのまま残し、書き込みに失敗した場合はロールバックします。
- **モデルの編集。** 思考と画像入力はスイッチで切り替え、コンテキスト長と最大出力は個別に入力します。Pi、Kimi Code のモデル行と同じです。DeepSeek Harness では、選択できる思考レベルと、モデルごとのインターフェース互換オプションも設定できます。OpenCode、MiniMax Code のモデル編集もこの形に変わりました。
- **DeepSeek アカウントでのログイン。** 「アカウント」ページの DeepSeek Harness グループで、ブラウザから DeepSeek アカウントにログインすると、残高とボーナスが表示されます。Web と Desktop はこのログインを共有し、どちらでログインまたはログアウトしても両方に反映されます。プロバイダーの追加時に「DeepSeek 公式ログイン」を選ぶと「アカウント」ページに移動します。ログイン後、アカウントは公式カードとして「追加済み」の先頭に表示され、アカウントのモデルは DeepSeek Harness 自身が提供します。このカードは編集できず、ログアウトすると自動で消えます。
- **MCP、Skills、プロンプト。** MCP は stdio と Streamable HTTP の両方に対応します。
- **セッションと使用量。** DeepSeek Harness のセッション（思考過程とツール呼び出しを含む）を閲覧できます。セッションの再開と削除は DeepSeek Harness で行ってください。使用量はセッション記録から取り込み、DeepSeek アカウントを使ったリクエストは「使用量」ページで「DeepSeek アカウント（OAuth）」として別に表示されます。
- **「アプリ」ページで DeepSeek Harness を管理。** npm で `@deepseek-ai/dsh` をインストール、アップグレード、アンインストールします。アンインストールしてもデータは削除されません。
- DeepSeek Harness はローカルルーティングを経由しません。

#### Oh My Pi の使用量の集計

「使用量」ページで Oh My Pi の使用量を集計するようになり、専用のアプリ分類があります（[#9046](https://github.com/farion1231/cc-switch/pull/9046)、[#8939](https://github.com/farion1231/cc-switch/issues/8939)）。サブエージェントの使用量や、会話以外のモデル呼び出しも含まれ、初回の取り込みでは過去のサブエージェントのセッションも含みます。Oh My Pi と Pi が同じセッションディレクトリを使っている場合は、それぞれ自分のセッションだけを取り込みます。Pi の取り込み済みのデータを取り込み直す必要はありません。

#### 「ターミナルを開く」で権限の確認のスキップと起動引数の追加が可能に

「ターミナルを開く」ダイアログに次の項目が増えました（[#9008](https://github.com/farion1231/cc-switch/issues/9008)）：

- **権限の確認をスキップ。** チェックを入れると、Claude Code と Antigravity は `--dangerously-skip-permissions` で、Codex は `--dangerously-bypass-approvals-and-sandbox` で起動します。既定ではオフです。
- **追加の引数（任意）。** `--debug`、`--append-system-prompt "Be concise"` のような引数を入力すると、起動コマンドの後ろに付けます。スペースで区切り、スペースを含む値は引用符で囲みます。最大 16 個です。引数はプログラムに引数として渡されるだけで、コマンドとして実行されることはありません。

どちらの項目も今回開くターミナルにだけ使われ、設定には書き込まれません。ターミナルが開けたら、CC Switch はアプリごとに選択内容を記憶します。

#### Codex のカードからも「ターミナルを開く」

これまで Codex のカードにはこのボタンがありませんでした。現在、サードパーティのカードから開いたターミナルはそのカードだけを使います。`codex -c ...` で起動し、`config.toml` は変更せず、Key は環境変数で渡すのでコマンドラインには現れません。現在のプロバイダーが `config.toml` に残している設定は、できるだけこのカードに影響しない値に変えます。変えられないもの（リクエストヘッダーや指定された profile など）がある場合は、先にこのカードに切り替えてから開くよう通知し、現在のプロバイダーの Key が別の場所に送られるのを防ぎます。現在使用中のカードでは `codex` をそのまま起動します。

#### WebDAV 設定のクリア

これまでは WebDAV 同期を設定すると、自動同期をオフにすることしかできず、アドレス、アカウント、パスワードはこのパソコンに残り続けていました（[#8977](https://github.com/farion1231/cc-switch/issues/8977)）。現在は WebDAV 同期の設定に「設定をクリア」ボタンがあり、確認するとこれらの情報をこのパソコンから削除して自動同期を停止します。クラウドにアップロード済みのデータは削除されません。

#### Skills：フォルダーを開く、名前をコピー、ドキュメントを見る

- **インストール済みの Skill**（[#8993](https://github.com/farion1231/cc-switch/pull/8993)）：⋯ メニューから「フォルダーを開く」を選ぶと、この Skill のフォルダーをファイルマネージャーで開きます。Skill の名前をクリックすると名前をコピーできます。これまでの「フォルダー名をコピー」はなくなりました。
- **「見つける」ページ**（[#9039](https://github.com/farion1231/cc-switch/issues/9039)）：各行に「ドキュメントを開く」ボタンが追加され、インストール前に説明を確認できます。ドキュメントがない場合はリポジトリのトップページを開きます。

### 改善

**GitHub Copilot の Claude モデルでプロンプトキャッシュのヒット率が大きく向上しました**（[#8908](https://github.com/farion1231/cc-switch/pull/8908)）。これまでは Copilot の Claude モデルをすべて Chat Completions 形式に変換して送っていたため、キャッシュのマーカーが失われ、Claude Code が会話の途中に挿入するシステムメッセージもキャッシュを途切れさせていました。現在は、Copilot がネイティブの Anthropic インターフェースに対応しているモデルは、そのままネイティブのインターフェースを使います。Copilot Enterprise の長いセッションでのキャッシュヒット率は、実測で約 35% から約 95% に上がりました。

**Skill のリポジトリを追加、有効化、無効化、削除するときは、そのリポジトリだけを読み込み直すようにしました**（[#8907](https://github.com/farion1231/cc-switch/pull/8907)、[#1426](https://github.com/farion1231/cc-switch/issues/1426)）。すべてのリポジトリをダウンロードし直すことはなくなりました。更新ボタンを押した場合は、これまでどおりすべてを読み込み直します。

**アカウントを選んだ Claude 公式カードの利用枠を、トレイと使用量の設定でも確認できるように。** これまではカードにだけ表示され、トレイには表示されず、「使用量の設定」ダイアログでは未有効と表示されていました。

**Claude Desktop のルーティングサービスで、`x-api-key` によるトークンの受け渡しにも対応しました**（[#5123](https://github.com/farion1231/cc-switch/pull/5123)）。トークンの検証は、所要時間が一定の比較に変更しました（[#7488](https://github.com/farion1231/cc-switch/pull/7488)、[#7482](https://github.com/farion1231/cc-switch/issues/7482)）。

**Claude の設定フォルダーが WSL にある場合、「アカウント」ページで Claude アカウントにはまだ対応していないと直接説明するようにしました。**「アカウントを追加」「再ログイン」は使えません。これまでは「ターミナルを開く」を使うよう案内していましたが、この場合に開くのは Windows 側の Claude Code なので、やはり使えませんでした。

**MCP、Skills の一覧でチェックボックスにマウスを重ねたとき、ツールチップが二重に表示されなくなりました。** ハテナのヘルプカードは右側に表示されるようになってマウスカーソルを隠さなくなり、長い内容は折り返してカードの中でスクロールします（[#8593](https://github.com/farion1231/cc-switch/pull/8593)）。

**ほかの場所から「アカウント」ページの特定のグループに移動したとき、ページのほかの部分が一緒に動かなくなりました**（[#8964](https://github.com/farion1231/cc-switch/pull/8964)）。

**OpenCode、OpenClaw、Hermes の設定ファイルを読み込めないとき、プロバイダーのページにエラーを表示するように**（[#9044](https://github.com/farion1231/cc-switch/issues/9044)）。これまでは一度も設定していないかのようにページが空のままで、プロバイダーの追加に失敗して初めてエラーが表示され、余分なレコードも残っていました。

**マネージドの ChatGPT、xAI アカウントのログインが期限切れになったとき、通知を「「アカウント」でこのアカウントに再ログインしてください」に変更しました。** これまでは存在しないコマンドを実行するよう表示していました。

**プリセット：** OspreyAI、iFlytek Astron Coding Plan の Claude Code プリセットを追加しました（[#9036](https://github.com/farion1231/cc-switch/issues/9036)）。TokenFlux は新しいドメイン tokenflux.com に変更し、tokenflux.dev を予備のアドレスにしました。

### 修正

- **macOS で OAuth ログインが必要なリモート MCP に接続していると、Claude アカウントの切り替えで「Claude Code のログイン情報が大きすぎてキーチェーンに書き込めないため、切り替えませんでした」と表示される問題**（[#9002](https://github.com/farion1231/cc-switch/issues/9002)）。MCP のログイン情報とアカウントが同じキーチェーン項目に保存されており、一度に書き込める長さの上限を超えていました。現在は長すぎる場合に Claude Code と同じ書き込み方法を使います。
- **グローバルプロキシを有効にしているとき、「アカウント」ページで Claude アカウントを追加すると、ブラウザでのログインに成功した後に 403 になる問題**（[#9038](https://github.com/farion1231/cc-switch/issues/9038)）。トークンの交換は Claude Code 自身が行いますが、これまでは Claude Code がグローバルプロキシを使っていませんでした。現在は、CC Switch が Claude Code のログインや利用枠の照会を実行するとき、グローバルプロキシを渡します（SOCKS プロキシは Claude Code が対応していないため渡しません）。
- **Claude Desktop の新しい会話が既定で Fable を使い、しかも設定を有効にするたびにモデルの順序が変わる問題**（[#7491](https://github.com/farion1231/cc-switch/pull/7491)、[#7457](https://github.com/farion1231/cc-switch/issues/7457)、[#8973](https://github.com/farion1231/cc-switch/issues/8973)）。Claude Desktop はモデル一覧の最初のモデルを既定のモデルにしますが、これまではアルファベット順に書き込んでいました。現在は画面上の Sonnet、Opus、Fable、Haiku の順に書き込み、新しい会話では Sonnet クラスのモデルを既定で使います。
- **MiniMax の週の利用枠を使い切ると、カードとトレイに週の利用枠が表示されなくなり、5 時間の利用枠がリセットされた直後は利用枠が満タンのように見える問題**（[#8124](https://github.com/farion1231/cc-switch/pull/8124)、[#8123](https://github.com/farion1231/cc-switch/issues/8123)）。現在は赤い「使い切り」と、週の利用枠がリセットされるまでのカウントダウンを表示します。
- **使っていないプロバイダーでは、自動照会の間隔を設定しても残高が更新されない問題**（[#8342](https://github.com/farion1231/cc-switch/pull/8342)、[#8335](https://github.com/farion1231/cc-switch/issues/8335)）。
- **上流のアドレスにルーティング自身のアドレスを入力すると、リクエストが際限なくルーティングに戻され、メモリが増え続ける問題**（[#8598](https://github.com/farion1231/cc-switch/pull/8598)）。現在はすぐに設定エラーとして報告します。
- **Claude Code がルーティング経由で Gemini に接続するとき、ツール呼び出しの後に 400 になる問題**：署名の位置が誤っていて「Unknown name thoughtSignature」になる（[#6690](https://github.com/farion1231/cc-switch/pull/6690)）、CC Switch の再起動後や古いターンで署名が失われ、Gemini 3 以降がリクエストを拒否する（[#6833](https://github.com/farion1231/cc-switch/issues/6833)）、Vertex でツール結果の後にテキストが続くと「Requests ending with a model turn are not supported」になる（[#8988](https://github.com/farion1231/cc-switch/issues/8988)）。
- **Claude Code がルーティング経由で OpenAI Responses に変換するとき、WebSearch にブロックするドメインを指定するとすぐに 400 になる問題**（[#8979](https://github.com/farion1231/cc-switch/issues/8979)）。現在は API Key で接続した Responses の上流にはそのまま渡します。ChatGPT 公式ログインのルーティングはブロックするドメインに対応していないため、引き続き明確なエラーを返します。
- **Codex 0.163 以降がルーティング経由で xAI に接続すると 400 になる問題**（[#8997](https://github.com/farion1231/cc-switch/pull/8997)、[#8996](https://github.com/farion1231/cc-switch/issues/8996)）。
- **Codex の `config.toml` に `[[skills.config]]` のような配列テーブルがあると、サードパーティのプロバイダーのアドレスがそのテーブルの中に書き込まれていた問題**（[#9029](https://github.com/farion1231/cc-switch/pull/9029)、[#9023](https://github.com/farion1231/cc-switch/issues/9023)）。
- **OpenCode の新しい形式（V2）のプロバイダーで「接続チェック」を行うと、`options.baseURL` がないと報告される問題**（[#8969](https://github.com/farion1231/cc-switch/issues/8969)）。
- **上流がエラーを返したとき、リクエストログに HTML のエラーページ全体が保存され、データベースとバックアップがどんどん大きくなる問題**（[#9010](https://github.com/farion1231/cc-switch/pull/9010)、[#6706](https://github.com/farion1231/cc-switch/issues/6706)）。現在は各レコードに先頭の 4096 文字だけを保存します。すでに保存された古いレコードは今回は整理しません。
- **Windows で MyDockFinder のようなサードパーティのタスクバーを使っていると、トレイアイコンをクリックしても反応しない問題**（[#8729](https://github.com/farion1231/cc-switch/pull/8729)、[#8565](https://github.com/farion1231/cc-switch/issues/8565)）。
- **Kimi Code 0.43.0 より前のバージョンで、「アプリ」ページからアップグレードしてもバージョンが変わらない問題**（[#9032](https://github.com/farion1231/cc-switch/issues/9032)）。古いバージョンにはアップグレードを自動で確認するオプションがないため、現在はインストールに使ったパッケージマネージャーを使うか、公式のインストールスクリプトを実行し直します。
- **「アプリ」ページで、プログラムファイルはあるのに起動できないアプリが、「インストール済み」グループに入っているのに「未インストール」と表示される問題。** 現在は「実行できません」と表示し、理由も示します。
- **Antigravity の CLI と IDE の両方をインストールしているとき、IDE で続けた古いセッションの使用量が更新されず、セッションを開けない問題**（[#8941](https://github.com/farion1231/cc-switch/issues/8941)）。

### アップグレードに関する注意

**データベースのバージョンが 23 から 24 に上がります。** MCP と Skills に DeepSeek Harness のスイッチを追加するためです。アップグレード前にデータベースは自動でバックアップされます。アップグレード後に旧バージョンに戻すと、旧バージョンはデータベースのバージョンが新しすぎると表示し、開けません。

- DeepSeek Harness はデフォルトでサイドバーに表示されます。使わない場合は「アプリ」ページで「DeepSeek Harness をサイドバーに表示」をオフにできます。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)、[@yang227](https://github.com/yang227)、[@Byzhazha](https://github.com/Byzhazha)、[@YUZHEthefool](https://github.com/YUZHEthefool)（DeepSeek Harness への対応、アカウントのログインと使用量の集計）、[@shimenga](https://github.com/shimenga)、[@allenxu09](https://github.com/allenxu09)（Oh My Pi の使用量の集計。allenxu09 はサードパーティのタスクバーでのトレイのクリック、Skill リポジトリの必要な分だけの読み込みも担当）、[@linghaoSu](https://github.com/linghaoSu)（Copilot のネイティブインターフェース）、[@hekuanga](https://github.com/hekuanga)（Gemini の署名の位置）、[@SailingLoong](https://github.com/SailingLoong)（Claude Desktop のモデルの順序）、[@John1Tang](https://github.com/John1Tang)、[@yukitakasama](https://github.com/yukitakasama)（Claude Desktop のトークン検証）、[@cenglin123](https://github.com/cenglin123)（MiniMax の週の利用枠）、[@deefery](https://github.com/deefery)（xAI のリクエスト）、[@szupzj18](https://github.com/szupzj18)（Codex の配列テーブル）、[@zayokami](https://github.com/zayokami)（リクエストログのエラーの切り詰め）の貢献に感謝します。funkpopo は Skills のフォルダーを開く機能、残高の自動更新、ヘルプのツールチップ、ルーティングの自己ループ検出、「アカウント」ページへの移動も担当しました。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@MTpupil](https://github.com/MTpupil)、[@router0mail](https://github.com/router0mail)、[@AceGain](https://github.com/AceGain)、[@foxbye](https://github.com/foxbye)、[@xzxiaoshan](https://github.com/xzxiaoshan)、[@CYRickyArAr](https://github.com/CYRickyArAr)、[@Justinckkk](https://github.com/Justinckkk)、[@bzqCoding](https://github.com/bzqCoding)、[@failedman-1](https://github.com/failedman-1)、[@leoXu-612](https://github.com/leoXu-612)、[@xyzper](https://github.com/xyzper)、[@TeaDrink666](https://github.com/TeaDrink666)、[@hedandan1989](https://github.com/hedandan1989)、[@xthomaswang](https://github.com/xthomaswang)、[@yeuxuan](https://github.com/yeuxuan)、[@JasonDing1024](https://github.com/JasonDing1024)、[@didahapy-ux](https://github.com/didahapy-ux)、[@lbigdate](https://github.com/lbigdate)、[@reboom](https://github.com/reboom)、[@sojo-negai](https://github.com/sojo-negai)、[@muchenkezhan](https://github.com/muchenkezhan) に感謝します。

以下のコントリビューターの皆さんに、心より感謝申し上げます。皆さんの PR は実際に起きていた問題を見つけ、修正してくださいました。同じ問題がその後メインラインで別途修正されたため、PR はクローズとなりました。[@HP-network](https://github.com/HP-network)、[@jzcangshu](https://github.com/jzcangshu)、[@HadesScience](https://github.com/HadesScience)、[@cc-claws](https://github.com/cc-claws)。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.21] - 2026-10-26

今回のリリースでは、Claude Code で複数の公式サブスクリプションアカウントを切り替えられるようになりました。「アカウント」ページで Claude アカウントをいくつか追加し、公式カードごとに 1 つずつ選んでおくと、切り替えたカードのアカウントを Claude Code が使います。複数のアカウントを同時に使いたい場合は、カードから「ターミナルを開く」と、そのターミナルはカードのアカウントに固定されます。ログインは Claude Code 公式の手順で行い、トークンはこのパソコンの Claude Code の中にだけ残ります。CC Switch はアップロードも、更新も、ログアウトもしません。アカウントを選んだカードと「アカウント」ページには、各アカウントのプランと残りの利用枠が表示されます。このほか、「ターミナルを開く」をカード上に移し、Codex のモデル一覧をドラッグで並べ替えられるようにし、軽量モードが再起動後も保持されるようにしました。マネージド ChatGPT アカウントが再起動後に誤ってログインの期限切れと表示される、Codex がルーティングを経由するときにリクエストが別のアドレスに送られる、Codex の MCP 設定に `timeout` / `autoApprove` が余計に入る、npm 12 で OpenCode と Grok Build が正しくインストールされない、Kimi Code の使用量の時刻が正しくない、Oh My Pi の `models.yml` に `&`、`*`、`!` があると編集できない、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### 複数の Claude 公式サブスクリプションアカウントの切り替え

Claude のサブスクリプションを複数持っている場合（個人の Max と会社の Team、あるいは複数の Pro アカウントなど）、これまでは Claude Code で `/logout` してから `/login` するか、アカウントごとに設定ディレクトリを自分で作るしかありませんでした。現在は CC Switch で複数のアカウントを管理できます（[#1928](https://github.com/farion1231/cc-switch/issues/1928)）。

図解の使い方と、Anthropic の規約との項目ごとの対照は **[Claude 公式サブスクリプション切り替えガイド](https://github.com/farion1231/cc-switch/blob/main/docs/guides/claude-official-accounts-guide-zh.md)**（中国語）をご覧ください。

**セキュリティとコンプライアンス。** サブスクリプションアカウントをツールに管理させるうえで最も重要なのは、トークンの安全性と、Anthropic の規約に違反しないことです。この機能は Claude Code 公式ドキュメントの方法に従って実装しており、トークンは常にお使いのパソコンの Claude Code の中にだけあります：

- **ログインは公式の手順で行います。** アカウントを追加するときに実行するのは Claude Code に組み込まれた `claude auth login --claudeai` で、パスワードの入力と認可はすべて claude.ai の公式ページで行います。CC Switch には独自の Claude ログインも、独自の OAuth クライアントもありません。Anthropic の[法的事項とコンプライアンスのページ](https://code.claude.com/docs/en/legal-and-compliance#authentication-and-credential-use)は、Claude アカウントのログインを Anthropic 自身のフローを通じて行わなければならないと定めており、ユーザーが自分のサブスクリプションで未改変の Claude Code にログインすることは制限しないと明記しています。
- **複数アカウントには公式が推奨する方法を使います。** アカウントごとに独立した設定ディレクトリを用意し、`CLAUDE_CONFIG_DIR` で区別します。Claude Code の[認証ドキュメント](https://code.claude.com/docs/en/authentication#log-in-with-multiple-accounts)の「Log in with multiple accounts」の節と同じ方法で、CC Switch はディレクトリの作成とターミナルの起動を代わりに行うだけです。
- **トークンはこのパソコンから出ません。** トークンは Claude Code 自身の保存場所（macOS ではキーチェーン、Linux と Windows では `.credentials.json`）にだけ保存され、アップロードされず、クラウド同期の対象にもならず、CC Switch のデータベースにも書き込まれません。CC Switch 自身が記録するのは、メールアドレス、組織、プランといったアカウント情報とログインの有効期限だけで、トークンは記録しません。
- **代わりにリクエストを送りません。** CC Switch にはサーバーがなく、サブスクリプションのトークンでモデルを呼び出すこともありません。会話のリクエストはすべて、このパソコンの未改変の Claude Code が Anthropic に直接送り、使用量はあなた自身のアカウントに計上されます。利用枠を照会するときは、このパソコンから Anthropic 公式の利用枠 API を直接照会しており、Claude Code 自身の `/usage` と同じデータを参照します。
- **更新せず、ログアウトせず、Claude Code を変更しません。** トークンの更新はすべて Claude Code 自身が行います。アカウントを削除しても、CC Switch がそのアカウント用に作ったディレクトリ（macOS ではそのディレクトリのキーチェーン項目も）を削除するだけで、そのアカウントがどこかでログアウトされることはありません。CC Switch は Claude Code のプログラムファイルを変更しません。
- **管理するのはあなた自身のアカウントだけです。** 利用枠に応じてアカウントを自動でローテーションすることはなく、サブスクリプションをほかの人と共有する機能もありません。

カードの切り替えでアカウントを切り替える仕組みは、このパソコンの Claude Code の保存場所のあいだでログインを移動させます（Claude Code 自身の形式だけに従います）。この使い方は公式ドキュメントでは特に取り上げられていません。ドキュメントに明記された方法だけを使いたい場合は、カードを「Claude Code のログインに追従」のままにし、ほかのアカウントはカードの「ターミナルを開く」からだけ使ってください。

**使い方：**

- **アカウントの追加。** 「アカウント」ページの Claude グループで「アカウントを追加」をクリックします。ブラウザで claude.ai の公式の認可ページが開き、ログインするとアカウントが自動で一覧に表示されます。ブラウザでの認可後にこのパソコンへ戻れない場合は、アドレスバーのアドレスかページに表示されたコードを貼り付けて戻すこともできます。各アカウントのディレクトリは互いに干渉せず、`~/.claude` にある設定、MCP、`CLAUDE.md` が同期されます（ログイン情報とルーティング関連の設定は除きます）。
- **公式カードでアカウントを選ぶ。** Claude 公式カードの「ログイン方法」ドロップダウンは Codex 公式カードと同じで、上にログイン済みのアカウント、下に「Claude アカウントを追加または管理」（「アカウント」ページに移動）と「Claude Code のログインに追従」があります。カードは 1 アカウントにつき 1 枚作れば十分です。
- **カードを切り替えるとアカウントも切り替わります。** アカウントを選んだ公式カードに切り替えると、CC Switch はそのアカウントのログインを Claude Code が既定で読み込む場所に置き、それまでのアカウントはそのアカウント自身のディレクトリに戻します。ターミナル、IDE プラグイン、スクリプトの `claude` はすべてこのアカウントを使うようになり、実行中の Claude Code もすぐに切り替わるので、再起動は不要です。アカウントを選んだ公式カードに切り替えるとき、現在のログインがまだ「アカウント」ページにない場合は、先に取り込みます。切り替え中は Claude Code 自身のロックを保持します。切り替えの途中で CC Switch が予期せず終了した場合は、次の切り替えまたは起動時に自動で完了するか取り消します。「Claude Code のログインに追従」を選んだカードはログインに触れないので、アカウントを追加しない人には影響しません。
- **複数のアカウントを同時に使う。** アカウントを選んだカードで「ターミナルを開く」と、そのターミナルはカードのアカウントに固定され、その後カードを切り替えても影響を受けません。
- **プランと利用枠。** カードのサブタイトルにアカウントとプラン（`Max 20x` など）を表示し、ログインの更新が必要なときは通知を添えます。カードの下部には既定でこのアカウントの残りの利用枠を表示し、「アカウント」ページの各アカウントにも同じ利用枠の列があります。使っていないアカウントのトークンが期限切れになった場合、CC Switch はそのアカウントのディレクトリで Claude Code に組み込まれた `claude -p /usage` を一度実行し（各アカウント最大 10 分に 1 回）、Claude Code 自身がログインを更新して利用枠を照会します。CC Switch は結果を読むだけです。`/usage` はモデルを呼び出さず、会話の利用枠を消費しません。アカウントを選んでいない公式カードにも、現在ログインしているアカウントのプランが表示されます。

いくつかの注意点：

- アカウントを切り替えると、使用中の Remote Control は切断されます。切り替え後の最初のメッセージではプロンプトキャッシュを作り直すため、少し遅くなり、利用枠も少し多く消費します。
- 設定で Claude の設定ディレクトリを上書きしている場合（WSL を指している場合を含む）、カードを切り替えてもログインは切り替わらず、画面で「ターミナルを開く」を使うよう案内します。

#### Codex のモデル一覧をドラッグで並べ替えられるように

Codex のプロバイダーフォームのモデル一覧では、各行の先頭にドラッグ用のハンドルがあり、マウスまたはキーボードで順序を変えられます（[#8870](https://github.com/farion1231/cc-switch/issues/8870)）。この順序がそのまま Codex の `/model` メニューの順序になります。1 行目が既定のモデルを表す場合は、1 行目にドラッグしたモデルが新しい既定のモデルになります。これまでは位置を変えるには削除して追加し直す必要がありました。

### 改善

**「ターミナルを開く」をカード上に移しました。** これまでは ⋯ メニューにありましたが、現在は「編集」の左にあるアイコンボタンです。ツールチップは「このプロバイダーでターミナルを開く」で、ターミナルがこのカードに固定される場合（自分のアドレスと Key を入力したカード、Claude アカウントを選んだ公式カード）は「（環境を分離）」が付きます。

**「アカウント」ページの各グループの「アカウントを追加」ボタンを見出しの右に固定しました。** これまではアカウントがないとボタンが空の案内の中に移動し、グループごとにボタンの高さがそろっていませんでした。ChatGPT のログイン方法は、ボタンの横の小さなドロップダウンに変わりました。見出しにあった「すべてのアカウントを削除」メニューはなくなり、アカウントはそれぞれの行のメニューから削除します。各アカウントの利用枠のバーもそろい、長さが同じになりました。

**軽量モードが再起動後も保持されるように。** 軽量モードのまま CC Switch を終了すると、次回の起動も軽量モードになり、メイン画面は表示されなくなりました。`ccswitch://` リンクからコールドスタートした場合は、インポートのダイアログを表示するため、通常どおりメイン画面を開きます。

**Hermes のカードに「既定」と表示し、「既定にする」を ⋯ メニューに移しました。** Hermes は追加したプロバイダーをすべて `config.yaml` に書き込み、現在のプロバイダーは既定値にすぎません。OpenClaw、OpenCode、Kimi Code と同じです。これまでの電源アイコンの「有効にする」ボタンはスイッチのように見えていました。

**カードが「使用中」になったときに、使用量の欄が左右にずれなくなりました。**

**MCP で SSE を選んだとき、対応していないアプリを通知するように**（[#8882](https://github.com/farion1231/cc-switch/issues/8882)）。Codex は stdio と HTTP にしか対応しておらず、SSE の URL を HTTP として接続するため、サーバーが SSE にしか対応していない場合は接続できません。Pi と Antigravity は保存時にエラーになります。現在は「書き込み先」の下で事前に通知します。

**Claude Desktop の上流アドレスに `githubcopilot.com` を入力したとき、上流フォーマットに「モデルに応じてルーティングが自動選択」と表示するように**（[#8838](https://github.com/farion1231/cc-switch/pull/8838)）。GitHub Copilot のプロバイダーを選んだときと同じです。

**OpenCode の OMO、OMO Slim のカードに「接続チェック」を表示しないように**（[#8842](https://github.com/farion1231/cc-switch/pull/8842)）。これらはエージェントとモデルの対応関係にすぎず、テストできるアドレスがないため、これまではクリックするとエラーになっていました。

**トルコ語の翻訳を補完しました**（[#8836](https://github.com/farion1231/cc-switch/pull/8836)）。

**プリセット：** DeepSeek はすべて Flash モデルに変更しました。Kimi 公式プリセットに K3.1 Pro と K3.1 Pro HighSpeed を追加し、low / high / max の思考レベルを選べます（[#8867](https://github.com/farion1231/cc-switch/issues/8867)）。OpenClaw の MiniMax M3.1 Flash で max を選べるようにしました。ClinePass（[#8885](https://github.com/farion1231/cc-switch/issues/8885)）、TeamoRouter Claude（[#8266](https://github.com/farion1231/cc-switch/pull/8266)）を追加しました。Claude Desktop の OpenCode Go は公式ドキュメントのアドレスに変更し、利用枠も照会できるようになりました（[#8720](https://github.com/farion1231/cc-switch/pull/8720)、[#8779](https://github.com/farion1231/cc-switch/issues/8779)）。

### 修正

- **マネージド ChatGPT アカウントが再起動後に「ログインの期限切れ」と表示されて切り替えられず、しばらくすると自然に直る問題**（[#8901](https://github.com/farion1231/cc-switch/issues/8901)）。これまではログインを更新するときにどんな HTTP 403 もログインの失効とみなし、ネットワークエラーも期限切れとして表示していました。現在は Codex CLI と同じく、401 または明確なトークン失効のエラーだけを期限切れとみなします。一時的なネットワークの問題は通常どおり再試行し、利用枠は前回の結果を保持します。トレイで切り替えた後、メイン画面で照会に失敗していた利用枠も再照会します。
- **Codex がローカルルーティングを経由するとき、リクエストが別のアドレスに送られる問題**（[#8849](https://github.com/farion1231/cc-switch/pull/8849)、[#8848](https://github.com/farion1231/cc-switch/issues/8848)）。`config.toml` に複数のプロバイダーのテーブルがある場合や、その上にコメントアウトされた古いアドレスの行がある場合、これまではテキスト中の最初の `base_url` を使っていたため、選択中のプロバイダーの Key を付けて別の場所に送っていました。現在は `model_provider` で選ばれたテーブルからアドレスを取ります。
- **Codex のリモート圧縮の使用量がときどき記録されない問題**（[#8879](https://github.com/farion1231/cc-switch/pull/8879)）。
- **Codex の MCP 設定に `timeout`、`autoApprove` が余計に入り、Codex デスクトップ版が不明な設定として報告し、`--strict-config` では読み込みを拒否される問題**（[#8843](https://github.com/farion1231/cc-switch/issues/8843)）。この 2 つのフィールドはほかのクライアントのもので、これまではそのまま `config.toml` に書き込んでおり、手動で削除しても次の同期でまた書き戻されていました。現在は Codex に書き込むときに取り除きます。ほかのアプリには影響しません。
- **Codex が中継経由で複数の Azure リソースに接続するとき、セッションの途中で 400「created under a different Azure OpenAI resource」になり、続けられない問題**（[#8877](https://github.com/farion1231/cc-switch/issues/8877)）。現在はこのエラーを受け取ると、履歴の項目 ID を取り除いて 1 回再試行します。通常のリクエストには影響しません。
- **ClinePass のように Chat Completions の結果を `data` に包んで返す上流で、非ストリーミングのリクエストが 422「No choices in response」になる問題**（[#5658](https://github.com/farion1231/cc-switch/issues/5658)）。
- **npm 12 で、「アプリ」ページからインストールした OpenCode が Windows で「実行中の Windows のバージョンと互換性がありません」と表示され、Grok Build はアップグレード後も古いバージョンが動き続ける問題**（[#8863](https://github.com/farion1231/cc-switch/issues/8863)）。npm 12 は既定でインストールスクリプトを実行しませんが、この 2 つのパッケージは本体のプログラムを配置するのにインストールスクリプトが必要です。現在はインストールとアップグレードのときに、これらのインストールスクリプトを許可します。
- **Windows で Hermes が「アプリ」ページに 2 か所のインストールとして表示される問題**（[#8839](https://github.com/farion1231/cc-switch/issues/8839)）。同じディレクトリに残っている `hermes.cmd` は、別のインストールとして数えなくなりました。
- **Kimi Code の使用量で、1 ターン分の会話のリクエスト時刻がすべて同じになり、時間ごとの集計で最後の 1 時間に集中する問題**（[#8899](https://github.com/farion1231/cc-switch/issues/8899)）。現在はリクエストごとの完了時刻で記録します。取り込み済みの記録は、セッションファイルが次に変化したときに修正されます。
- **Oh My Pi の `models.yml` に `name: Search & Fetch` のような `&`、`*`、`!` を含む値があると、プロバイダーの保存時に「この YAML の構造は CC Switch で安全に編集できません」と表示される問題**（[#8897](https://github.com/farion1231/cc-switch/issues/8897)）。
- **`~/.gemini/.env` に `export GEMINI_API_KEY=...` と書いてあると、インポート後に Key がなく、既定のプロバイダーに戻すとファイルから削除されてしまう問題**（[#8862](https://github.com/farion1231/cc-switch/pull/8862)、[#8861](https://github.com/farion1231/cc-switch/issues/8861)）。
- **プロンプトを有効にしていたプロジェクトから、プロンプトのないプロジェクトに切り替えても、元のプロンプトが無効にならない問題。**
- **「使用量」ページでサイドバーを開閉すると、トレンドグラフの右端がずれる問題**（[#8548](https://github.com/farion1231/cc-switch/pull/8548)）。

---

### 謝辞

[@L4XB](https://github.com/L4XB)（Codex のルーティングのアドレス、Gemini の `export` 形式）、[@syxscott](https://github.com/syxscott)（Codex のリモート圧縮の使用量）、[@jlxzl](https://github.com/jlxzl)（Claude Desktop の OpenCode Go のアドレス）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Claude Desktop の Copilot アドレスの判定）、[@VipCrazyMaster](https://github.com/VipCrazyMaster)（OMO カードの接続チェック）、[@allenxu09](https://github.com/allenxu09)（使用量のトレンドグラフ）、[@alkank](https://github.com/alkank)（トルコ語の翻訳）、[@2867297362mjb-sketch](https://github.com/2867297362mjb-sketch)（TeamoRouter のプリセット）、[@zayokami](https://github.com/zayokami)（ルーティングのエンドツーエンドテスト）、[@Ming-Sir-69](https://github.com/Ming-Sir-69)（Windows のビルド修正）、[@SaladDay](https://github.com/SaladDay)（issue と PR のテンプレート、CI）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@chunliang7258](https://github.com/chunliang7258)、[@Lightly20110815](https://github.com/Lightly20110815)、[@Catcaca11j](https://github.com/Catcaca11j)、[@xovow](https://github.com/xovow)、[@Haoxuan1016](https://github.com/Haoxuan1016)、[@karenepitaya](https://github.com/karenepitaya)、[@lwdreamroom](https://github.com/lwdreamroom)、[@QingYunA](https://github.com/QingYunA)、[@bamboodew](https://github.com/bamboodew)、[@Little-TBS](https://github.com/Little-TBS)、[@sojo-negai](https://github.com/sojo-negai)、[@ppdragon2026](https://github.com/ppdragon2026)、[@smart-wcm](https://github.com/smart-wcm)、[@oscarachiang](https://github.com/oscarachiang) に感謝します。

[@octo-patch](https://github.com/octo-patch) に特に感謝します。あなたの PR は実際に起きていた問題を見つけ、修正してくださいました。同じ問題がその後メインラインで別途修正されたため、PR はクローズとなりました。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.20] - 2026-10-24

今回のリリースでは、Oh My Pi に対応しました。CC Switch が管理する 13 番目のアプリです。複数のプロバイダーを同時に `models.yml` に書き込むことができ、MCP、Skills、プロンプトは Oh My Pi に同期され、セッションは閲覧と再開ができます。「アプリ」ページで Oh My Pi のインストール、アップグレード、アンインストールもできます。「アプリ」ページは「インストール済み」「未インストール」の 2 つのグループに分かれ、インストール済みのアプリはドラッグで並べ替えられ、サイドバーもその順序に従います。Kimi 公式アカウントのカードでモデルを編集したり、Kimi Code から削除したりできるようになり、マネージド ChatGPT アカウントはブラウザでログインできるようになりました。このほか、DeepSeek の残高を使い切ると「プラン期限切れ」と表示される、Kimi Code のサブエージェントの使用量が集計されない、Skills の更新で HTTP 429 が出続ける、Pi の API Key を環境変数の参照で書くと利用枠の照会が 401 になる、Claude Code のセッションのタイトルが `<local-command-stdout>` と表示される、Linux でアプリ内ウィンドウボタンを有効にするとヘッダーでウィンドウをドラッグできない、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### Oh My Pi

Oh My Pi（コマンドは `omp`）が独立したアプリになりました。プロバイダー、MCP、Skills、プロンプト、セッションをそれぞれ持ちます（[#6747](https://github.com/farion1231/cc-switch/pull/6747)、[#8308](https://github.com/farion1231/cc-switch/pull/8308)）。設定は `~/.omp/agent` にあり、名前付きのプロファイルを使っている場合は `~/.omp/profiles/<name>/agent` を使います。設定でほかのディレクトリに変更することもできます。

- **プロバイダーを同時に有効にできます。** Pi と同じく、カードには「有効にする」「削除」があり、複数のプロバイダーを同時に `models.yml` に書き込み、Oh My Pi の中で選んで使います。変更するのは CC Switch が書き込んだエントリだけで、ファイルのほかの内容はそのまま残ります。YAML のアンカーやタグといった書き方を使っているエントリは書き換えず、手動で変更するよう案内します。
- **書き込む前に Oh My Pi のルールで確認します。** Oh My Pi はプロバイダーが 1 つでもルールに合わないと、カスタムプロバイダーをすべて無効にするため、Oh My Pi が受け付けない値を入力した場合は保存するときに通知し、書き込みません。旧形式の `models.json` だけがあり、`models.yml` がまだない場合は、先に `omp` を一度実行して Oh My Pi 自身に移行させるよう案内します。新しいファイルを作って元のプロバイダーを使えなくしてしまうことはありません。
- **プロバイダーの追加。** フォームは Pi と共通で、プリセットも Pi のカタログから取ります。「モデル一覧を取得」した後は、ダイアログでモデルを選びます。「モデルの自動検出」（Oh My Pi 自身がエンドポイントに利用できるモデルを問い合わせる機能）は、ヘッダー、互換性オプションと一緒に「詳細オプション」にあります。API Key には環境変数名を書くこともでき、利用枠を照会するときは CC Switch が Oh My Pi のルールに従って実際の値を取り出します。
- **MCP、Skills、プロンプト。** MCP は `mcp.json` に書き込み、Skills は Oh My Pi 自身のスキルディレクトリにインストールし、プロンプトは `AGENTS.md` に書き込みます。Oh My Pi はほかのツールのディレクトリからも MCP とスキルを探すため、実際に読み込まれるものが CC Switch に表示されているものより多い場合があります。この点は MCP と Skills のページにある Oh My Pi の列の説明で解説しています。
- **セッション。** Oh My Pi のセッションを閲覧、再開でき、プレビューではプロジェクト内の画像も表示できます。
- **「アプリ」ページで Oh My Pi を管理。** 公式のインストールスクリプトでインストールし（Bun が入っていれば Bun を使い、なければ公式のバイナリをダウンロードします）、アップグレードでは `omp update` を実行します（Homebrew でインストールした場合は引き続き Homebrew を使います）。アンインストールもできます。
- Oh My Pi はローカルルーティングを経由せず、使用量もまだ集計しません。

#### マネージド ChatGPT アカウントがブラウザでログインできるように

「アカウント」ページまたは Codex のプロバイダーフォームでマネージド ChatGPT アカウントを追加するとき、「ログイン方法」で「ブラウザでログイン」を選べるようになりました（[#8288](https://github.com/farion1231/cc-switch/pull/8288)、[#8284](https://github.com/farion1231/cc-switch/issues/8284)）。一部の企業ワークスペースではデバイスコードによるログインが無効になっており、これまでそうしたアカウントは追加できませんでした。再ログインにもブラウザを使えます。「デバイスコードでログイン」も引き続き選べます。

### 改善

**「アプリ」ページを「インストール済み」「未インストール」の 2 つのグループに分けました。** 各グループの見出しには件数が付き、アプリのないグループは表示しません。開いた直後のまだ検出しているあいだは 1 つの表で表示し、検出が終わってからグループに分けるので、行が 1 つずつ移動することはありません。Claude Desktop には調べられるコマンドがないため、Desktop がインストールされているかどうかでグループを分け、行には従来どおり CC Switch に接続済みかどうかを表示します。

**インストール済みのアプリをドラッグで並べ替えられるように。** 行にマウスを移すと行の先頭にドラッグ用のハンドルが表示され、プロバイダーカードの並べ替えと同じように操作できます。サイドバーと既定で開くアプリもこの順序に従います。順序はこのパソコンにだけ保存され、クラウドには同期されません。

**Kimi 公式アカウントのカードを編集、削除できるように。** これまで公式カードは「アカウント」ページでしか管理できず、モデルはログインしたときのままでした。現在はカードを編集できます。接続とログインは引き続き「アカウント」ページで管理し、ここで変更するのはモデルだけです。「モデル一覧を取得」はこのアカウントで現在使える公式モデルを読み込み、公式のコンテキストウィンドウ、機能、思考レベルも反映します。公式カードもほかの Kimi のプロバイダーと同じく、Kimi Code から「削除」できます。カードとログインは残るので、もう一度「追加」を押せば元に戻ります。完全に削除するには、先に「削除」で外すか、「アカウント」ページで削除します。

**Kimi Code のプランがない Kimi アカウントには「未契約」と表示するように。** これまでは「アカウント」ページと公式カードの利用枠の欄が空のままで、照会に失敗したように見えていました。

**残高を使い切っても金額を表示するように。** 残高がゼロまたはマイナスのとき、これまでプロバイダーカードとトレイには「残高なし」としか表示されず、どれだけ不足しているかがわからないうえ、赤い文字も「残量を取得できません」と見分けがつきませんでした。現在は常に「残高 <金額>」と表示し、ゼロまたはマイナスのときは、これまでどおりカードでは行全体が赤く、トレイではオレンジ色になります。

**利用枠の照会に失敗したときの中国語の表示を「额度查询失败」に変更しました**（以前は「额度没查到」）。プロバイダーカード、「アカウント」ページ、トレイがまとめて変わります。変更したのは簡体字中国語と繁体字中国語（「額度查詢失敗」）の表示だけで、日本語の「残量を取得できません」は変わりません。

**Pi で「モデル一覧を取得」した後、ダイアログで選べるように。** これまでは 1 行ずつドロップダウンから選ぶしかありませんでしたが、現在は OpenCode、Codex、Kimi Code と同じく一覧が表示され、選んだモデルは自動で 1 行ずつ追加され、プリセットや models.dev からパラメーターが補われます。選択を外すと対応する行が削除されます。行ごとのドロップダウンも引き続き使えます。

**Pi のヘッダーと互換性オプションを「詳細オプション」にまとめました。** 既定では折りたたまれており、Claude Code、Codex のフォームと同じです。互換性オプションの説明もわかりやすい言葉に書き直しました。

**Claude Code、Claude Desktop で GitHub Copilot のプロバイダーを選ぶと、上流フォーマットに「モデルに応じてルーティングが自動選択」と表示するように**（[#8196](https://github.com/farion1231/cc-switch/pull/8196)、[#8195](https://github.com/farion1231/cc-switch/issues/8195)）。Copilot の上流フォーマットはもともとモデルに応じて自動で選ばれますが、これまではフォームで手動で選べてしまい、選んでも反映されませんでした。

**使用量ページの明細タブの件数を一度にすべて表示するように。** これまでは「モデル」タブは開くまで件数が出ず、アプリを切り替えると 3 つの件数がいったん消えてからまた表示され、タブバーもそれに合わせてずれていました。

**料金表に Kimi K3.1 Pro と K3.1 Pro HighSpeed を追加しました。**

**トルコ語の翻訳を補完しました**（[#8616](https://github.com/farion1231/cc-switch/pull/8616)）。

**プリセット：** 各社のプリセットのモデルを現在の最新モデルに更新しました。Key を入力すればそのまま使えます。

### 修正

- **DeepSeek の残高がゼロまたはマイナスのとき、カードとトレイに「プラン期限切れ」と表示され、残高の数字が消える問題**（[#8812](https://github.com/farion1231/cc-switch/issues/8812)）。DeepSeek が返す「利用可能かどうか」は残高が呼び出しに足りるかどうかを示すだけで、残高がゼロになると「いいえ」になりますが、Key 自体は有効なままです。現在は通常どおり残高を表示します。Key が本当に無効になっている場合は、引き続き認証エラーとして通知します。
- **Kimi Code のサブエージェントの使用量が集計されない問題**（[#8792](https://github.com/farion1231/cc-switch/issues/8792)）。Kimi Code はサブエージェントごとの記録を別のファイルに書き込みますが、これまではメインエージェントのファイルしか読んでいませんでした。現在はすべてのサブエージェントを取り込み、呼び出しごとに記録するので、メインエージェントの集計と重複して計上されることはありません。
- **Antigravity のサブエージェントと ACP セッションの使用量が不明なモデルとして記録される問題**（[#8693](https://github.com/farion1231/cc-switch/pull/8693)）。現在は agy のローカルの会話データベースからモデルを取得します（読み取りのみで、agy の書き込みが終わるのを待つこともありません）。
- **Skills のインストールや更新で HTTP 429 が出続ける問題**（[#8813](https://github.com/farion1231/cc-switch/issues/8813)）。GitHub リポジトリのアーカイブをダウンロードするときに User-Agent を付けていませんでした。GitHub はこうしたリクエストをより厳しく制限しており、複数の人が 1 つの送信元 IP を共有しているとさらに起きやすくなります。現在は `CC-Switch/<version>` を付けます。
- **Pi の API Key を `$NAME`、`${NAME}` のような環境変数の参照で書くと、利用枠と残高の照会が 401 になる問題**（[#8822](https://github.com/farion1231/cc-switch/issues/8822)）。これまでは参照をそのまま Key として送っていましたが、現在は Pi のルールに従って変数の値を取り出します。変数が設定されていない場合も、参照を Key として送ることはなくなりました。`!command` 形式の Key は、これまでどおり CC Switch が実行することはありません。取り出した値はその照会にだけ使い、設定には書き戻しません。
- **セッション管理で Claude Code のセッションのタイトルが `<local-command-stdout>Set model to opus</local-command-stdout>` と表示される問題**（[#8799](https://github.com/farion1231/cc-switch/pull/8799)、[#8798](https://github.com/farion1231/cc-switch/issues/8798)）。セッションの冒頭で `/model`、`/effort` などのローカルコマンドを実行するとタイトルがこうなり、最後にローカルコマンドを実行した場合は一覧の最後のメッセージにもコマンドの出力が表示されていました。現在はこうした記録をスキップします。
- **Linux で「アプリ内ウィンドウボタンを有効化」をオンにすると、ヘッダーでウィンドウをドラッグできず、ウィンドウの端にサイズ変更のカーソルも表示されない問題**（[#8092](https://github.com/farion1231/cc-switch/pull/8092)、[#8091](https://github.com/farion1231/cc-switch/issues/8091)）。
- **Codex が Chat のアップストリームを経由するとき、画像付きの孤立したツール結果で、プレースホルダーの文が画像は「次のメッセージ」にあると書いているのに、実際にはそのメッセージがない問題**（[#8157](https://github.com/farion1231/cc-switch/pull/8157)）。現在は画像が画像として添付済みであると書くようにしました。

### アップグレードに関する注意

**データベースのバージョンが 22 から 23 に上がります。** MCP に Oh My Pi のスイッチを追加するためです。アップグレード前にデータベースは自動でバックアップされます。アップグレード後に旧バージョンに戻すと、旧バージョンはデータベースのバージョンが新しすぎると表示し、開けません。

- Oh My Pi はデフォルトでサイドバーに表示されます。使わない場合は「アプリ」ページで「Oh My Pi をサイドバーに表示」をオフにできます。

---

### 謝辞

[@JackieJK](https://github.com/JackieJK)、[@allenxu09](https://github.com/allenxu09)（Oh My Pi への対応）、[@Llugaes](https://github.com/Llugaes)（ChatGPT アカウントのブラウザログイン）、[@dsdbb520](https://github.com/dsdbb520)（Antigravity のサブエージェントの使用量）、[@L4XB](https://github.com/L4XB)（Claude Code のセッションのタイトル）、[@vianrina](https://github.com/vianrina)（Linux のウィンドウのドラッグ）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Copilot の上流フォーマット）、[@NeeYoonc](https://github.com/NeeYoonc)（孤立したツール結果の画像のプレースホルダー）、[@alkank](https://github.com/alkank)（トルコ語の翻訳）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@CypressStar](https://github.com/CypressStar)、[@taylortaurus](https://github.com/taylortaurus)、[@SoraStr](https://github.com/SoraStr)、[@Lain-in-coding](https://github.com/Lain-in-coding)、[@TomMao23](https://github.com/TomMao23)、[@L-Molish](https://github.com/L-Molish)、[@taki-ohh](https://github.com/taki-ohh) に感謝します。

以下のコントリビューターの皆さんに、心より感謝申し上げます。皆さんの PR は実際に起きていた問題を見つけ、修正してくださいました。同じ問題がその後メインラインで別途修正されたため、PR はクローズとなりました。[@yvzhou1111](https://github.com/yvzhou1111)、[@AkimioJR](https://github.com/AkimioJR)、[@KirisameLonnet](https://github.com/KirisameLonnet)。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.19] - 2026-10-23

今回のリリースでは、Kimi Code に対応しました。CC Switch が管理する 12 番目のアプリです。**Kimi Code の CLI 版とデスクトップ版は同じ設定を共有しているため、CC Switch の対応はどちらにも有効です。**Kimi Code には複数のプロバイダーを同時に設定に書き込むことができ、CC Switch で追加、削除、既定への設定ができます。MCP、Skills、プロンプトは Kimi Code に同期され、セッションは閲覧と再開ができ、使用量はセッションログから取り込みます。「アプリ」ページで Kimi Code のインストール、アップグレード、アンインストールもできます。Kimi のコーディングプランも「アカウント」ページでログインでき、複数のアカウントを追加して、アカウントごとにニックネームと利用枠を表示します。使用量ページのレイアウトも見直しました。期間、アプリ、プロバイダー、モデルを 1 行に並べ、選んだ指標がトレンドグラフとヒートマップの両方に反映され、明細表は件数付きのタブになり、リクエストログは 1 ページの件数を選べるようになりました。このほか、集約モードでサードパーティの GPT からほかのモデルに切り替えた後に Codex が `unsupported call: exec` を出し続ける、Linux/WSL でターミナルから起動したときに「情報」ページを開くとアプリ全体が固まる、Codex でモデルを選ぶと画像入力がオフになる、Claude Code の VS Code 拡張機能が Responses のアップストリーム経由で `redacted_thinking` のエラーを表示する、macOS で Claude サブスクリプションの利用枠がキーチェーンの違う項目を読んでしまう、Antigravity の利用枠に Gemini のグループがない、Hermes を WSL にインストールしているときに Windows 側でダッシュボードが起動する、Esc を 1 回押すと重なったパネルがすべて閉じる、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### Kimi Code

Kimi Code（コマンドは `kimi`）が独立したアプリになりました。プロバイダー、MCP、Skills、プロンプト、セッション、使用量をそれぞれ持ちます（[#8687](https://github.com/farion1231/cc-switch/pull/8687)）。設定は `~/.kimi-code/config.toml` にあり、`KIMI_CODE_HOME` を設定している場合はそのディレクトリを使います。

> **💡 CLI 版とデスクトップ版のどちらにも有効です。** Kimi Code の CLI 版とデスクトップ版は `~/.kimi-code` にある同じ設定とログインを共有しているため、CC Switch で追加したプロバイダー、MCP、Skills、プロンプト、公式アカウントは、どちらのバージョンでもそのまま使えます。

- **プロバイダーを同時に有効にできます。** OpenCode と同じく、複数のプロバイダーを同時に Kimi Code の設定に書き込み、Kimi Code の中で `/model` を使って選びます。「追加できるもの」のカードは「追加」を押すと設定に書き込まれ、既定のモデルは変わりません。追加済みのカードは「削除」でき、「既定にする」はカードのその他のメニューにあります。Kimi Code で既定のモデルやサブエージェントのモデルとして使っているプロバイダーは削除できず、先に Kimi Code で変更するよう案内します。変更するのは CC Switch が管理するプロバイダーとモデルだけで、ほかの設定はそのまま残ります。
- **プロバイダーの追加。** プリセットはほかのアプリと同じく「モデルベンダー」「サードパーティ」「クラウド事業者」「ローカル」に分かれ、さらに Kimi の公式アカウントにログインするための「アカウントでログイン」グループがあります。「モデル一覧を取得」した後に選んだモデルには、コンテキストウィンドウ、思考、画像入力が自動で入力されます。モデルは 1 行に 1 つで、表示名を入力できます（Kimi Code の `/model` にはこの名前が表示されます）。「常に思考」「必要に応じてツールを読み込む」の横には「?」の説明があり、ヘッダーは「詳細オプション」に移しました。
- **MCP、Skills、プロンプト。** MCP は stdio、HTTP、SSE に対応します。Skills は、Kimi Code 自身のディレクトリにある同じ名前のスキルを上書きしません。
- **セッションと使用量。** Kimi Code のセッションを閲覧、再開できます。使用量はセッションログから取り込み、入力、出力、キャッシュ、最初のトークンまでの時間、所要時間を含みます。
- **「アプリ」ページで Kimi Code を管理。** 公式のインストーラーでインストールし、アップグレードとアンインストールもできます。
- Kimi Code はローカルルーティングを経由せず、集約モードもありません。

#### Kimi 公式アカウント

「アカウント」ページで「Kimi にログイン」を押し（プロバイダーの追加で「Kimi Code 公式ログイン」を選んでもここに移動します）、中国本土版かグローバル版を選んでブラウザーで認証を済ませると、公式モデルが自動で追加されます（[#8710](https://github.com/farion1231/cc-switch/pull/8710)、[#8726](https://github.com/farion1231/cc-switch/pull/8726)）。

- **複数のアカウント。** 1 つ目のアカウントは Kimi Code 自身のログインの保存場所を使います。その後に追加したアカウントは、それぞれ専用の認証情報、プロバイダー、モデルを持ち、Kimi Code のモデル一覧には「Kimi Subscription <nickname>」と表示されます。「アカウント」ページで「このアカウントを使用」を押すか、カードのその他のメニューで「既定にする」を選ぶと、Kimi Code の既定のモデルがそのアカウントのものに切り替わります。公式カードはプロバイダーページでは編集も削除もできず、「アカウント」ページで管理します。
- **ニックネームと利用枠。** 各アカウントと公式カードにニックネームと利用枠を表示します。期限が近いログインはバックグラウンドで更新し、Kimi Code 自身と同じロックを使うため、Kimi Code と取り合うことはありません。Windows では利用枠を読み取るだけで、ログインの更新はしません。
- **再ログインと削除。** 同じアカウントで再ログインすると既存のものが更新され、重複して増えることはありません。個別に追加したアカウントを削除すると、そのプロバイダー、モデル、認証情報、カードもまとめて削除されます。使用中のアカウントは削除できません。Kimi Code 自身がログインしているアカウントは一覧から外れるだけで、CC Switch が代わりにログアウトすることはありません。
- Kimi Code ですでにログインしているアカウントは、「アカウント」ページに自動で表示されます。

### 改善

**使用量ページのレイアウトを見直しました**（[#8711](https://github.com/farion1231/cc-switch/pull/8711)）。

- ページ右上には同期ボタン（前回の同期時刻を表示）と設定ボタンだけを残し、データソース、表示、料金の設定はすべて設定の中にまとめました。リクエストログに表示する列は、リクエストログのタブの右側にある「リクエストログの列」メニューで選ぶようになりました。
- 期間、アプリ、プロバイダー、モデルを 1 行に並べ、プロバイダーとモデルは 2 階層の 1 つのメニューにまとめました。
- 概要で指標を 1 つ選ぶと、トレンドグラフとヒートマップにその指標が表示されます。入力、出力、キャッシュ読み取り、キャッシュ書き込みの 4 つの Token は 2 行目に展開できます。
- 明細のタブから「設定」をなくし、「リクエストログ」「プロバイダー」「モデル」の 3 つにして、タブに件数を表示するようにしました。表は内容の幅に合わせて並び、幅が広すぎるときは左右にスクロールでき、時刻とアプリの 2 列は左端に固定されます。
- リクエストログは 1 ページに表示する件数を 10、20、50 件から選べます。既定は 20 件で、選んだ件数は記憶されます。データのないセルには「—」を表示します。

**OpenCode、OpenClaw の「既定にする」をその他のメニューに移しました。** これまで追加済みのカードにあった星のアイコンはわかりにくく、選ばれているかどうかも見分けられませんでした。現在はカードのその他のメニューにあり、複数のモデルを持つプロバイダーはサブメニューから既定のモデルを選べます。OpenCode、OpenClaw、Hermes、Kimi Code の既定のプロバイダーは、「使用中」と同じ青色で示すようにしました。

**Pi のプロバイダーキーを常に表示するように。** プリセットから追加するときも表示されて自動で入力され、変更もできます。ほかの Pi のカードと重複すると入力欄の下に通知が出て、保存できません。これまでは保存するまでエラーになりませんでした。

**MCP サーバーにカスタムの表示名を表示**（[#8692](https://github.com/farion1231/cc-switch/pull/8692)）。表示名を設定したサーバーは、一覧と削除の確認ダイアログにその名前を表示し、ID はその横に表示します。

**セッションページのプロジェクトのグループ見出しは、行全体をクリックして展開・折りたたみできるように**（[#8709](https://github.com/farion1231/cc-switch/pull/8709)）。

**プリセット：** BuyToken、V-API を追加しました。

### 修正

- **集約モードでサードパーティの GPT から DeepSeek、Kimi などのモデルに切り替えた後、Codex が毎ターン `unsupported call: exec` を報告する問題**（[#8676](https://github.com/farion1231/cc-switch/issues/8676)）。サードパーティの GPT とほかのモデルではコマンドラインツールの呼び出し方が異なりますが、これまでは切り替えるときに Codex が先に履歴を圧縮しなかったため、新しいモデルが履歴にある自分の対応していない呼び出しをそのまま真似していました。現在はこの 2 種類のモデルの間で切り替えるとき、Codex がまず元のモデルで一度圧縮します。同じ種類のモデル同士の切り替えでは、これまでどおり圧縮しません。
- **Linux または WSL でターミナルから CC Switch を起動すると、「設定 → 情報」を開いたときにアプリ全体が固まる問題**（[#3241](https://github.com/farion1231/cc-switch/issues/3241)）。ツールのバージョンを調べるコマンドがターミナルを占有し、システムによって一時停止されていました。現在はこの照会でターミナルを占有せず、待つのも最大 10 秒です。
- **Codex で取得したモデルを選ぶと、画像入力がオフになる問題**（[#8682](https://github.com/farion1231/cc-switch/issues/8682)）。調べた情報でモデルがテキストのみ対応とされていると、これまでは「テキストのみ対応」と書き込んでいたため、Codex が画像を拒否し、フォームでも元に戻す方法がありませんでした。現在は情報で画像に対応しているとされている場合にだけこの項目を入力し、それ以外は Codex の既定の判断に任せます。
- **一部の中継サービスのモデルを選ぶと、別のベンダーのパラメーターが入力される問題**（[#8765](https://github.com/farion1231/cc-switch/issues/8765)）。たとえば DeepSeek-V4.1-Flash-1017 は models.dev に DeepSeek 自身のエントリがないため、これまでは別の事業者がホストしているファインチューニング版を借りてしまい、「テキストのみ対応」と、実際の 4 分の 1 しかない 262K のコンテキストウィンドウが入力されていました。現在は元のベンダーのエントリが見つからない場合、別の事業者のエントリは借りずに、これらの項目を空欄のままにします。
- **Claude Code の VS Code 拡張機能で OpenAI Responses のアップストリームを経由すると、ツール呼び出しの前に `Unsupported content type: redacted_thinking` が表示される問題**（[#8691](https://github.com/farion1231/cc-switch/issues/8691)）。暗号化された内容しかない思考は、これまで拡張機能が認識できない形式に変換されていました。現在は Anthropic と同じ空の思考ブロックにします。アップストリームに送り返すリクエストは変わりません。最後になってから返される思考の要約も補うようにしました。
- **macOS で Claude サブスクリプションの利用枠の照会が失敗する問題**（[#8764](https://github.com/farion1231/cc-switch/pull/8764)、[#8762](https://github.com/farion1231/cc-switch/issues/8762)）。キーチェーンに同じ名前の項目がいくつもあると、MCP のログイン情報しか保存していない古い項目を読むことがありました。現在はまず現在のユーザーのアカウントで探し、使えるログインが見つからない場合に元の方法に戻ります。
- **macOS で Antigravity 公式カードの利用枠が Claude/GPT だけで、Gemini がない問題。** Google は比較的新しいバージョンの agy にしか Gemini の利用枠を返さないため、現在は照会時にこのパソコンの agy のバージョンを付けて送ります。
- **Windows で Antigravity の利用枠を更新したり、モデル一覧を取得したりするときに、黒いコマンドプロンプトのウィンドウが表示される問題**（[#8700](https://github.com/farion1231/cc-switch/issues/8700)）。
- **Windows で Hermes を WSL にインストールしているとき、Web UI が起動していない状態で「ターミナルを開いて起動」を押すと、Windows 側の Hermes が起動する問題**（[#8689](https://github.com/farion1231/cc-switch/issues/8689)）。Hermes の設定ディレクトリが WSL のパスを指している場合は、現在はその WSL ディストリビューションで `hermes dashboard` を実行します。
- **Codex のリクエストに `session-id` または `thread-id` ヘッダーが付いているとき、ルーティングがセッションを認識できない問題**（[#8718](https://github.com/farion1231/cc-switch/pull/8718)）。
- **Alibaba Cloud Bailian（百炼）、千問の Token Plan の Anthropic アドレスでモデル一覧を取得できない問題**（[#8755](https://github.com/farion1231/cc-switch/pull/8755)）。
- **OpenCode Zen、Go のプロバイダーで、models.dev からモデルのパラメーターを補完しきれない問題。** models.dev がこの 2 つのアドレスを変更したため、現在は古いアドレスでも一致するようにし、`deepseek-v4.1-flash` などのモデルのパラメーターが再び自動で入力されるようになりました。
- **全画面のパネルを重ねて開いているとき、Esc を 1 回押すとすべて閉じてしまう問題。** 現在は一番上のパネルだけを閉じます。
- **ディープリンクのインポート中に 2 つ目のディープリンクが来ると、1 つ目のインポートが終わったときに 2 つ目の確認ダイアログが閉じてしまう問題**（[#8696](https://github.com/farion1231/cc-switch/issues/8696)）。
- **使用量ページの「過去 7 日間」「過去 14 日間」「過去 30 日間」で、夏時間の切り替え前後に 1 日多く、または少なく計算される問題**（[#8719](https://github.com/farion1231/cc-switch/issues/8719)）。
- **リクエストログで後ろのほうのページを表示しているときに総数が減ると、表が空になって戻れなくなる問題。** 現在は最後のページに戻ります。
- **「アプリ」ページで、インストールしていないツールの下に英語の「not installed」が余分に表示される問題。**
- **「詳細オプション」を押したときに文字がずれる問題。**

### アップグレードに関する注意

**データベースのバージョンが 21 から 22 に上がります。** MCP と Skills に Kimi Code のスイッチを追加するためです。アップグレード前にデータベースは自動でバックアップされます。アップグレード後に旧バージョンに戻すと、旧バージョンはデータベースのバージョンが新しすぎると表示し、開けません。

- Kimi Code はデフォルトでサイドバーに表示されます。使わない場合は「アプリ」ページで「Kimi Code をサイドバーに表示」をオフにできます。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（Kimi Code への対応、Kimi 公式アカウント）、[@94mashiro](https://github.com/94mashiro)（使用量ページのレイアウトの見直し）、[@AkimioJR](https://github.com/AkimioJR)（MCP の表示名）、[@minimote](https://github.com/minimote)（セッションのグループ見出し）、[@StrengW](https://github.com/StrengW)（Codex のセッションのリクエストヘッダー）、[@clarkchen](https://github.com/clarkchen)（Bailian の Token Plan のモデル一覧）、[@allenxu09](https://github.com/allenxu09)（Claude サブスクリプションのキーチェーン項目）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@jelasin](https://github.com/jelasin)、[@Yu-ZhL](https://github.com/Yu-ZhL)、[@abing7k](https://github.com/abing7k)、[@ligoweb](https://github.com/ligoweb)、[@scially](https://github.com/scially)、[@Hades-Z](https://github.com/Hades-Z)、[@haibara-brownie](https://github.com/haibara-brownie)、[@Tommie-P-xl](https://github.com/Tommie-P-xl)、[@ramonmi](https://github.com/ramonmi)、[@specetator](https://github.com/specetator)、[@ilov-vveu](https://github.com/ilov-vveu)、[@zjcadmin](https://github.com/zjcadmin) に感謝します。

以下のコントリビューターの皆さんに、心より感謝申し上げます。皆さんの PR は実際に起きていた問題を見つけ、修正してくださいました。同じ問題がその後メインラインで別途修正されたため、PR はクローズとなりました。[@kuqitt](https://github.com/kuqitt)、[@GuanyuZ](https://github.com/GuanyuZ)、[@Amiyadesi](https://github.com/Amiyadesi)、[@cgheaven](https://github.com/cgheaven)、[@xu-song](https://github.com/xu-song)、[@zhangyang-crazy-one](https://github.com/zhangyang-crazy-one)、[@m11y](https://github.com/m11y)、[@chen-985211](https://github.com/chen-985211)、[@1074854980](https://github.com/1074854980)、[@xiaoshidefeng](https://github.com/xiaoshidefeng)、[@seth-shi](https://github.com/seth-shi)、[@Konsn666](https://github.com/Konsn666)、[@HyacinthHaru](https://github.com/HyacinthHaru)、[@Komikawayi](https://github.com/Komikawayi)、[@aofee](https://github.com/aofee)、[@yan9651688](https://github.com/yan9651688)、[@yulv706](https://github.com/yulv706)、[@harrison-pan](https://github.com/harrison-pan)、[@szupzj18](https://github.com/szupzj18)、[@yk4642d97f-boop](https://github.com/yk4642d97f-boop)、[@czhmartinez](https://github.com/czhmartinez)、[@ntdatt812](https://github.com/ntdatt812)、[@YongmaoLuo](https://github.com/YongmaoLuo)、[@moeacgx](https://github.com/moeacgx)、[@zichen0116](https://github.com/zichen0116)、[@John1Tang](https://github.com/John1Tang)、[@OriyukiAkari](https://github.com/OriyukiAkari)、[@Piao-2024](https://github.com/Piao-2024)、[@jintonglu6688](https://github.com/jintonglu6688)、[@hhhkkk666-dot](https://github.com/hhhkkk666-dot)、[@mikkley](https://github.com/mikkley)、[@SailingLoong](https://github.com/SailingLoong)、[@fanxing-6](https://github.com/fanxing-6)、[@songzhibin97](https://github.com/songzhibin97)、[@kZime](https://github.com/kZime)、[@RoiexLee](https://github.com/RoiexLee)、[@wangwenjier](https://github.com/wangwenjier)、[@magicapple123](https://github.com/magicapple123)、[@jzcangshu](https://github.com/jzcangshu)、[@lyfuci](https://github.com/lyfuci)、[@ggbdpq](https://github.com/ggbdpq)、[@alfchao](https://github.com/alfchao)、[@wrenfix](https://github.com/wrenfix)、[@NestorRay](https://github.com/NestorRay)。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.18] - 2026-10-21

今回のリリースでは、Antigravity CLI（agy）に対応しました。CC Switch が管理する 11 番目のアプリです。agy には公式ログインのカードとサードパーティの API キーのカードを追加できます。**注意：Antigravity のプロバイダーは、CC Switch のカードの「このプロバイダーでターミナルを開く」から起動した agy でのみ有効です**。ほかのターミナルで直接 `agy` を実行した場合は使われません。MCP、Skills、プロンプトは agy に同期され、セッションは閲覧と再開ができ、使用量はセッションログから取り込みます。「アプリ」ページで agy のインストール、アップグレード、アンインストールもできます。macOS では、「アカウント」ページで複数の Antigravity アカウントも管理でき、agy のログインをワンクリックで切り替え、アカウントごとの利用枠を確認し、公式カードを特定のアカウントに紐付けられます。また、Windows のアプリ内更新で、ファイルが使用中のためにパソコンが再起動されることはなくなり、MSI のインストール時にデスクトップショートカットを作らないことも選べるようになりました。ページ上部では、実際の接続をアプリ名の横に小さなバッジで表示するようになりました。このほか、macOS で同時リクエストが多いとファイルハンドルを使い切ってルーティングが失敗する、Finder から起動したときに「Codex デーモンを再起動」が `env: node` を報告する、Claude Code のセッションで `/cd` でディレクトリを変えても元のプロジェクトに分類されたままになる、Windows でターミナルを開いた後、そのターミナルウィンドウを閉じるまで読み込み中のままになる、Codex の未使用の利用枠にカウントダウンが表示される、DeepSeek V4.1 Flash に料金が設定されていない、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

#### Antigravity CLI（agy）

Google の Antigravity CLI（コマンドは `agy`）が独立したアプリになりました。プロバイダー、MCP、Skills、プロンプト、セッション、使用量をそれぞれ持ち、Gemini CLI とは別に管理します（[#8268](https://github.com/farion1231/cc-switch/pull/8268)、[#2959](https://github.com/farion1231/cc-switch/issues/2959)）。

> **⚠️ Antigravity のプロバイダーは、CC Switch からターミナルで起動したときにだけ有効です。** ほかのアプリと違い、CC Switch は agy 自身の設定ファイルを変更しないため、Antigravity のカードには「切り替え」も「使用中」もありません。使いたいカードの「このプロバイダーでターミナルを開く」を押すと、開いたターミナルで実行した agy だけがそのプロバイダーを使います。ほかのターミナルで直接 `agy` を実行した場合は、agy 自身の Google ログインと設定のままです。（macOS の「アカウント」ページでのアカウント切り替えは例外で、agy 全体のログインを変更します。次の節を参照してください。）

- **2 種類のプロバイダーカード。** 公式ログインのカードは agy 自身の Google ログインを使い、ターミナルを開くときにカードで選んだモデルで agy を起動します。このモデルはそのセッションにだけ適用されます。サードパーティのカードには Gemini API 互換のエンドポイントとキーを入力します。エンドポイントを空欄にすると Google の標準 API を使います。キーとエンドポイントはこのターミナルの agy にだけ渡され、agy の設定やシェルの起動ファイルには書き込まれません（起動に使う一時ファイルは自動で削除されます）。モデル一覧は agy 内蔵のモデルカタログから取得し、agy が認識できる表示名が入ります。
- **MCP、Skills、プロンプト。** `~/.gemini/config` に同期します。これは agy のグローバルなカスタマイズ用ディレクトリで、同じパソコンの Antigravity IDE と共有されることがあります。サードパーティのカードで起動した agy でも、これらの MCP、Skills、プロンプトを使えます。
- **セッション。** agy と Antigravity IDE のセッションを閲覧できます。表示するのは入力した内容だけで、agy が自動で付け加えたコンテキストは表示しません。サードパーティのカードで起動したセッションも見つけられ、同じカードで再開できます。
- **使用量。** セッションログから取り込みます（Antigravity IDE のセッションを含む）。ターンごとに選ばれたモデルで記録し、費用は料金表の該当モデルの API 価格で見積もります。
- **公式の利用枠。** 公式カードで利用枠の照会を有効にすると、Gemini と Claude/GPT の 2 グループの利用枠を表示します。各グループには 5 時間と週の 2 つの枠があります。カードには各グループで残りの少ないほうの枠だけを表示し、ドロップダウンを開くと 4 つの枠すべてとそれぞれのリセット時刻を確認できます。
- **「アプリ」ページで agy を管理。** 公式のインストールスクリプトでインストールし、`agy update` でアップグレードします（Homebrew でインストールした場合も同じです）。アンインストールもできます。
- ディープリンクで agy のプロバイダー、MCP、プロンプトもインポートできます。

#### 「アカウント」ページで複数の Antigravity アカウントを管理（macOS）

agy は同時に 1 つのアカウントにしかログインできません。「アカウント」ページに Antigravity のグループを追加しました。「Google でログイン」または「アカウントを追加」を押すとブラウザーでアカウントを追加でき、agy ですでにログインしているアカウントも自動で取り込まれます。

- **切り替え。** アカウントのメニューで「agy をこのアカウントに切り替え」を選ぶと、以降に起動する agy はすべてこのアカウントを使います。元のログインのアカウントは先に「アカウント」ページに取り込まれるため、切り替えても失われません。agy が実行中のときは通知が出ます。すでに開いている agy は元のアカウントのままで、元のアカウントを書き戻すこともあるため、先に終了することをおすすめします。
- **アカウントごとの利用枠。** 各行にそれぞれの利用枠を表示するので、切り替えなくても確認できます。利用枠の照会は利用枠を読み取るだけで、モデルは呼び出しません。Antigravity を使えないアカウント（年齢制限があるものなど）には、わかりにくい 403 ではなく、Google が示した理由を表示します。
- **公式カードをアカウントに紐付け。** 公式カードのフォームでアカウントを 1 つ選べます。ターミナルを開く前に agy のログインをそのアカウントに切り替え、すでにそのアカウントなら書き込みません。カードに表示する利用枠もこのアカウントのものです。選ばない場合は agy の現在のログインに従います。カードを別のパソコンに同期した場合は、そのパソコンでもこのアカウントを追加しないと使えません。追加していなければターミナルを開くときに通知が出て、別のアカウントで起動することはありません。
- **アカウントを削除しても agy はログアウトしません。** CC Switch は自分が保存したコピーだけを削除します。

### 改善

**Windows のアプリ内更新でパソコンが再起動されなくなりました**（[#8628](https://github.com/farion1231/cc-switch/pull/8628)、[#8534](https://github.com/farion1231/cc-switch/issues/8534)）。アプリ内更新はダイアログを出さない方式で MSI インストーラーを実行するため、これまではインストール先のファイルが 1 つでも使用中だと、Windows Installer が確認なしにパソコンを再起動していました。現在はインストーラー自体が再起動を禁止しており、旧バージョンからこのバージョンに更新するときにも有効です。

**MSI のインストール時にデスクトップショートカットを作らないことを選べるように**（[#8601](https://github.com/farion1231/cc-switch/pull/8601)、[#5667](https://github.com/farion1231/cc-switch/issues/5667)）。インストール先のページに「Create a desktop shortcut」オプションを追加しました。既定でオンです。サイレントインストールでは `CREATEDESKTOPSHORTCUT=0` を付けるとスキップできます。アップグレード時は現在の状態を保ち、削除したショートカットが再び作られることはありません。デスクトップのフォルダーに書き込めないときも、インストールが失敗しなくなりました。

**ページ上部に実際の接続を表示**（[#8634](https://github.com/farion1231/cc-switch/pull/8634)）。実際の接続先の表示をモードのタブの横からアプリ名の横に移し、現在のモード（直接接続、ルーティング、集約）の色の小さなバッジで示します。別のモードのタブを見ているときも常に表示され、名前が長いときは省略され、ポインターを重ねると全体を確認できます。

**画面の説明文を簡潔に**（[#8633](https://github.com/farion1231/cc-switch/pull/8633)）。プロバイダーのフォーム、OpenClaw、デイリーメモリー、同期、整流器の設定で、隣のラベルや見出しと重複する説明を削除し、補足の説明は既存のヘルプカードに移しました。結果に影響する注意（費用、再起動、同期、削除など）はこれまでどおり表示します。

**使用量ページのアプリの絞り込みには、「アプリ」ページで表示しているアプリだけを並べるように。** セッション管理と同じく、Claude Desktop を表示しているときは Claude Code も残し、現在選んでいるアプリは非表示にしても消えません。

**プリセット：** DIT.ai、hao.ai を追加しました。

### 修正

- **macOS で同時リクエストが多いとルーティングが失敗する問題**（[#8668](https://github.com/farion1231/cc-switch/issues/8668)）。Finder やログイン項目から起動したアプリは、同時に開けるファイル数が 256 個しかありません。ルーティングでは処理中のリクエストごとにクライアント側の接続とアップストリーム側の接続を 1 つずつ使うため、同時リクエストが多いと上限に達し、新しいリクエストを受け付けられず、アップストリームにも接続できず、設定ファイルやデータベースさえ開けなくなっていました。現在は起動時にこの上限をシステムが許す値（最大 10240）まで引き上げます。Linux でも同じように処理します。
- **Finder から起動したとき、「Codex デーモンを再起動」が `env: node: No such file or directory` を報告する問題**（[#8653](https://github.com/farion1231/cc-switch/issues/8653)）。Finder から起動すると CC Switch の PATH にはシステムのディレクトリしかなく、npm でインストールした codex は node で動くため、node が別のディレクトリにあると見つかりませんでした。現在はこの種のコマンドを実行するとき、ツールのインストールやアップグレードと同じく、先にログインシェルの PATH を加えます。OpenCode のモデル一覧の取得も同じ問題の影響を受けていたため、あわせて修正しました。
- **Claude Code のセッションで `/cd` を使ってディレクトリを変えても、セッション管理で元のプロジェクトに分類されたままになる問題**（[#8643](https://github.com/farion1231/cc-switch/pull/8643)、[#6862](https://github.com/farion1231/cc-switch/issues/6862)）。コピーした再開コマンドも先に元のディレクトリへ `cd` するため、そこで `claude --resume` を実行してもこのセッションが見つかりませんでした。現在は Claude Code 自身のルールと同じく、最後に移動したディレクトリで分類します。worktree に出入りした場合も同じです。
- **Windows でターミナルを開いた後、そのターミナルウィンドウを閉じるまでボタンが読み込み中のままになる問題**（[#6712](https://github.com/farion1231/cc-switch/issues/6712)）。現在はターミナルが開いた時点で待機を終えます。
- **Codex で使っていない利用枠にもリセットまでのカウントダウンが表示される問題**（[#8631](https://github.com/farion1231/cc-switch/pull/8631)）。使用量が 0 の枠について Codex が返すリセット時刻は「現在時刻に枠の長さを足したもの」のため、更新するたびにカウントダウンが枠の長さ全体に戻っていました（5 時間枠なら 5 時間）。現在は使用量が 0 の枠にはリセット時刻を表示しません。
- **DeepSeek V4.1 Flash のリクエストが「価格未設定」と表示され、0 として計算される問題。** OpenCode Go、OpenRouter、Hermes のプリセットはモデル名 `deepseek-v4.1-flash` を使っていますが、これまで料金表にありませんでした。現在は DeepSeek Flash の公式価格で計算します。記録済みのリクエストは再計算しません。
- **マニュアルの「公式の利用枠を使い切ると Codex が送信ボタンをロックする」問題の回避方法が使えなくなっていたため、訂正しました**（[#7962](https://github.com/farion1231/cc-switch/issues/7962)）。4.0.16 から集約モードでは ChatGPT のログインを保持するため、サードパーティを集約のデフォルトプロバイダーにしても回避できなくなりました。現在の方法は次のとおりです：直接接続に切り替え、「設定 → アプリ設定 → Codex」の「直接切替時に公式ログインを保持」がオフになっていることを確認し、サードパーティのプロバイダーに切り替えてから Codex を完全に再起動します。利用枠がリセットされたら集約に戻します。

### アップグレードに関する注意

**データベースのバージョンが 20 から 21 に上がります。** MCP と Skills に Antigravity のスイッチを追加するためです。アップグレード前にデータベースは自動でバックアップされます。アップグレード後に旧バージョンに戻すと、旧バージョンはデータベースのバージョンが新しすぎると表示し、開けません。

- Antigravity のプロバイダーは、カードの「このプロバイダーでターミナルを開く」から起動した agy でのみ有効で、ほかのターミナルで直接 `agy` を実行した場合は使われません。
- Antigravity はデフォルトで「アプリ」ページに表示されます。使わない場合はそこで非表示にできます。
- 「アカウント」ページでの Antigravity アカウントの管理は、現在 macOS のみ対応しています。ほかのプラットフォームではアカウントの選択は表示されず、公式カードは agy 自身のログインに従います。Mac から同期された紐付けは無視されます。

---

### 謝辞

[@Owlbay](https://github.com/Owlbay)、[@peterLwk888](https://github.com/peterLwk888)、[@ajia1206](https://github.com/ajia1206)（Antigravity CLI への対応）、[@YUZHEthefool](https://github.com/YUZHEthefool)（Windows の更新で再起動しない、デスクトップショートカットの選択）、[@funkpopo](https://github.com/funkpopo)（デスクトップショートカットの選択）、[@SaladDay](https://github.com/SaladDay)（ページ上部の接続バッジ、説明文の簡潔化）、[@Dopetaiga](https://github.com/Dopetaiga)（`/cd` 後のセッションの分類）、[@cuiyf5516](https://github.com/cuiyf5516)（Codex の未使用の利用枠）、[@umutcankurt](https://github.com/umutcankurt)（Windows でターミナルを開いたときに待ち続ける問題）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@lm902](https://github.com/lm902)、[@zhufeizzz](https://github.com/zhufeizzz)、[@AisinGioroKiIoi](https://github.com/AisinGioroKiIoi)、[@WzLYVg387U](https://github.com/WzLYVg387U)、[@mvdorofeev](https://github.com/mvdorofeev)、[@dw2286](https://github.com/dw2286)、[@LeenixP](https://github.com/LeenixP) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.17] - 2026-10-20

今回のリリースでは、4.0.16 で生じた 2 つの問題を修正し、トレイのクイックパネルを改善しました。軽量モードで再びトレイパネルのメモリが解放されるようになり、Windows の WebView2 プロセスも正常に終了します。Codex がルーティングに入るときに期限切れの古い ChatGPT ログインが戻され、ログイン画面で止まることもなくなりました。トレイパネルはアプリ間でホバーしても揺れなくなり、拡大率の高い Windows や小さな画面でも最後まで表示されます。利用枠のバーがそろい、リセットまでの残り時間を表示し、残高は緑色で示します。Windows でトレイアイコンを左クリックしたときは、再びメイン画面が開きます。Hermes のプロバイダーキーが組み込みプロバイダーと同じ名前のときは、フォームに警告が出るようになりました。このほか、Windows で終了後もルーティングのポートが使用中のままになる、Codex のリモート圧縮の使用量が 0 として記録される、複数の MCP サーバーを同時に切り替えると一部が消える、URL だけの MCP サーバーが Hermes と OpenCode に空の状態で同期される、TOML 文字列内の曲がった引用符が書き換えられる、データカプセルの WebDAV 同期が失敗する、macOS で入力した API キーの先頭が大文字に変わる、ポータブル版のフォルダーに MSI をインストールしてもポータブル版として扱われる、といった問題を修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 改善

**Hermes のプロバイダーキーが組み込みプロバイダーと同じ名前のときに警告を表示**。Hermes は組み込みプロバイダーと同じ名前のキー（`deepseek`、`openrouter` など）を見ると組み込みのほうを使い、そのプロバイダー専用の環境変数の API キーを求めるため、このカードのエンドポイントとキーは使われません。4.0.16 で修正したのは MiniMax の 2 つのプリセットだけでした（[#8538](https://github.com/farion1231/cc-switch/pull/8538)）。入力したキーが Hermes の組み込みプロバイダーの ID のときは、入力欄の下に警告が出て `cc-switch-<キー>` を提案します。すでに追加済みでキーを変更できないカードでは、別のキーで追加し直すよう案内します。`kimi` などの別名は影響を受けず、警告も出ません。警告が出ても保存はできます。

**トレイパネルの利用枠表示**。各段階のラベル、バー、リセット時刻が 3 列にそろい、バーの始点と終点が一致し、長さも伸びました。リセット時刻は日付ではなく残り時間で表示します（例：「1日23時間後にリセット」）。従量課金の残高は金額だけを緑色で示し、プロバイダーカードと同じ表示になりました。残高を使い切ったときは引き続き警告色で表示します。

**Windows でトレイアイコンを左クリックすると再びメイン画面が開くように**（[#8572](https://github.com/farion1231/cc-switch/pull/8572)）。右クリックでは設定で選んだトレイの表示（パネルまたはメニュー）が開きます。macOS は変わらず、左右どちらのクリックでも選んだ表示が開きます。

### 修正

- **軽量モードでもトレイパネルがメモリを使い続けていた問題**（[#8612](https://github.com/farion1231/cc-switch/issues/8612)）。4.0.16 からトレイパネルが既定で有効になりました。パネルは独立したウィンドウで、一度開いた後は隠されるだけで閉じられないため、軽量モードに入っても Windows の WebView2 プロセスが終了しませんでした。軽量モードではパネルを閉じるとすぐに解放し、次にトレイアイコンをクリックしたときに開き直します。
- **ルーティングに入った後、Codex が ChatGPT のログイン画面で止まる問題**（[#8573](https://github.com/farion1231/cc-switch/issues/8573)）。4.0.16 から、サードパーティのルーティングに入るときに `auth.json` にログインがなければ、最後に退避したログインを戻していました。このログインは何か月も前に退避され、とうに期限切れになっていることがあり、Codex デスクトップ版は更新に失敗し続け、ルーティングに出入りするたびにまた戻されていました。期限切れのログインは戻さず退避したまま残し、公式カードに切り替えたときは従来どおり戻します。
- **トレイパネルがホバー中に揺れる、拡大率の高い Windows で一部が表示されない問題**（[#8572](https://github.com/farion1231/cc-switch/pull/8572)、[#8595](https://github.com/farion1231/cc-switch/pull/8595)、[#8549](https://github.com/farion1231/cc-switch/issues/8549)、[#8553](https://github.com/farion1231/cc-switch/issues/8553)、[#8564](https://github.com/farion1231/cc-switch/issues/8564)）。2 列の高さをメインパネルに合わせ、プロバイダーの多いリストは右の列の中でスクロールするようにしました。アプリ間でホバーしても行がポインターの下に移動せず、アプリが 1 つだけのときに大きな余白が出ることもなくなりました。Windows ではモニターの拡大率に合わせてサイズを換算し、パネルを狭めて画面の作業領域内に収めるため、下部の「メインウィンドウを開く」と「終了」がはみ出すことはありません。拡大率の異なる別のモニターに移った後も、最初に開いたときから正しく表示されます。
- **Windows で CC Switch を終了してもルーティングのポートが使用中のままで、次回の起動時に os error 10048 になる問題**（[#8552](https://github.com/farion1231/cc-switch/issues/8552)）。CC Switch が起動したターミナルやコマンドラインツールが待ち受けポートを引き継ぎ、CC Switch の終了後もポートを保持していたため、次回の起動では再起動かポートの変更までは直結に戻るしかありませんでした。これらの子プロセスは待ち受けポートを引き継がなくなりました。
- **Codex のリモート圧縮の使用量が 0 として記録される問題**（[#8479](https://github.com/farion1231/cc-switch/pull/8479)）。Codex 0.153 以降、リモート圧縮の使用量は別の種類のレコードに書かれており、これを読んでいなかったため、該当するリクエストは 0 として扱われていました。現在は正しく集計します。アップグレード前に読み取り済みのレコードはそのままです。
- **複数の MCP サーバーを同時に切り替えると、一部が設定ファイルに書き込まれない問題**（[#8580](https://github.com/farion1231/cc-switch/issues/8580)）。同じ設定ファイルへの同時の書き込みが互いに上書きし合い、画面では有効なのに設定ファイルには入っていない状態になっていました。現在は順番に書き込みます。
- **URL だけの MCP サーバーが Hermes と OpenCode に空の状態で同期される問題**（[#8579](https://github.com/farion1231/cc-switch/issues/8579)）。JSON モードで貼り付けたり、ディープリンクでインポートしたりした、`url` だけで `type` のないサーバーはローカルコマンドとして扱われていました。そのため同期後、Hermes には `enabled: true` だけ、OpenCode にはコマンドが空のエントリが入り、画面には同期成功と表示されていました。現在は Codex と同じく、URL があってコマンドのないサーバーをリモートサーバーとして扱います。
- **TOML 文字列内の曲がった引用符（中国語の引用符を含む）がまっすぐな引用符に書き換えられる問題**（[#8559](https://github.com/farion1231/cc-switch/issues/8559)）。中国語の入力方式に対応するため、MCP のインポートと Codex の設定エディターでは曲がった引用符をまっすぐな引用符に変換しますが、文字列の中の引用符まで変換していたため、`"don’t"` が `"don't"` に変わり、有効な設定が拒否されることもありました。現在は文字列の区切りとして使われた引用符だけを変換し、文字列の中の引用符はそのまま残します。中国語の入力方式で直接引用符を入力しても引き続き使えます。
- **データカプセルの WebDAV 同期のアップロードが 500 で失敗する問題**（[#8554](https://github.com/farion1231/cc-switch/issues/8554)）。同期のマニフェストを汎用のファイル形式でアップロードするようにしました。内容は変わらないため、新旧のバージョンで互いに読み取れます。S3 同期には影響しません。
- **macOS で入力した API キーの先頭が自動で大文字に変わる問題。** キーを平文で表示しているとき、入力した `sk-…` がシステムによって `Sk-…` に変わったまま保存され、認証に失敗することがありました。この入力欄では自動大文字化、自動修正、スペルチェックをオフにしました。貼り付けたキーは影響を受けません。
- **ポータブル版のフォルダーに MSI をインストールしてもポータブル版として扱われ、更新は手動ダウンロードしかできなかった問題**（[#8529](https://github.com/farion1231/cc-switch/pull/8529)、[#3132](https://github.com/farion1231/cc-switch/issues/3132)）。インストール時にフォルダーに残ったポータブル版の目印 `portable.ini` を削除するようにしたため、インストール後はアプリ内で更新できます。アンインストール時にはこのファイルを削除しません。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

- Windows でトレイアイコンを左クリックすると、再びメイン画面が開きます（4.0.16 ではパネル表示のときはパネルが開いていました。メニュー表示では以前からこの動作です）。右クリックでは「設定 → 一般 → トレイの表示」で選んだ表示が開きます。
- Codex のリモート圧縮の使用量は、アップグレード後に読み取ったレコードから集計します。アップグレード前に読み取り済みのレコードはさかのぼって集計しません。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（トレイパネルのスクロールと拡大率への対応）、[@Chaoqi31](https://github.com/Chaoqi31)（Codex のリモート圧縮の使用量）、[@chonngyi](https://github.com/chonngyi)（ポータブル版のフォルダーへの MSI のインストール）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@SamPheng](https://github.com/SamPheng)、[@xinxinxiaoxin](https://github.com/xinxinxiaoxin)、[@XinwangTao](https://github.com/XinwangTao)、[@ramonmi](https://github.com/ramonmi)、[@Jdker22](https://github.com/Jdker22)、[@Geneslves](https://github.com/Geneslves)、[@Jinmoli](https://github.com/Jinmoli)、[@nanfenggushi](https://github.com/nanfenggushi)、[@fereverlove](https://github.com/fereverlove)、[@hulkbig](https://github.com/hulkbig)、[@AngryBigCat](https://github.com/AngryBigCat)、[@QC2168](https://github.com/QC2168) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.16] - 2026-10-19

今回のリリースでは、トレイをクイックパネルに変え、Codex とルーティングに関する問題をまとめて修正しました。トレイアイコンをクリックするとパネルが開き、各アプリで使用中のプロバイダー、モード、利用枠、使用量を確認でき、そのままプロバイダーを検索して切り替えられます。従来のメニューに戻したい場合は「設定 → 一般 → トレイの表示」で戻せます。Codex の集約モードでは、セッションを既定のプロバイダーと他のメンバーとの間で切り替えた後、元のプロバイダーで圧縮に失敗し続けて止まってしまうことはなくなりました。Codex をルーティング経由で使っているとき、CC Switch を再起動するたびに ChatGPT へのログインをやり直す必要があった問題も修正しました。Codex がルーティング経由で Chat のアップストリームに接続するとき、並列のツール結果が途中に挿入された通知で分断されて 400 になることはなくなりました。自分で入力した GPT のコンテキストウィンドウが公式と同名のモデルにも反映されるようになり、4.0.13 で追加した 272K の上限は、メーカー本家のデータを借用したウィンドウにだけ適用されるようになりました。アップストリームが 5.5 のモデルの場合、Claude Code のルーティングと Claude Desktop のルーティングモードはどちらも 5.5 のモデル ID を使うようになりました。ほかにも、Zhipu の従量課金アカウントで「残量を取得できません」と表示される問題、新しく作成した火山のプランのカードで利用枠がいきなりエラーになる問題、Windows で fnm が管理する Node のツールを認識できない問題、使われていないカードを削除できない問題、プロバイダーの編集時に「API Key を取得」リンクが表示されない問題などを修正し、macOS のアイコンの背景も柔らかいライトグレーに変えました。OpenCode のカードを OpenCode のデフォルトモデルに設定できるようにもなりました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

**トレイがクイックパネルに**（[#8432](https://github.com/farion1231/cc-switch/pull/8432)）。macOS と Windows では、トレイアイコンをクリックするとクイックパネルが開くようになりました。「構成」タブには各アプリで使用中のプロバイダー、現在のモード（直接接続、ルーティング、集約をメイン画面と同じ色で表示）、利用枠が並び、プロバイダーを検索して切り替えられます。「使用量」タブの推移グラフは、メイン画面で選んだ通貨とグラフの種類に従います。macOS ではシステムのすりガラス効果を使い、暗いウィンドウの上に重なっても読みやすくなっています。Windows では不透明なカードです。従来のメニューに戻すには「設定 → 一般 → ウィンドウとターミナル」の「トレイの表示」で「メニュー」を選んでください。すぐに反映され、再起動は不要です。Linux は引き続きネイティブメニューで、一番上に「クイックパネルを開く」が追加されました。

**OpenCode のカードをデフォルトモデルに設定できるようになりました**（[#8509](https://github.com/farion1231/cc-switch/issues/8509)）。OpenCode は起動時に `opencode.json` の最上位の `model` でモデルを選びますが、これまで CC Switch からは設定できず、ファイルを手で編集するしかありませんでした。現在は追加済みの OpenCode のカードに「既定にする」があり、モデルを 1 つ選ぶだけで設定できます。変更するのは最上位の `model` だけで、コメントと `small_model` はそのまま残ります。

### 改善

**MiniMax の公式プリセットのデフォルトモデルが MiniMax-M3.1-Flash になりました**（[#8518](https://github.com/farion1231/cc-switch/pull/8518)）。Claude Code、Claude Desktop、Codex、Hermes、OpenCode、OpenClaw、Pi のすべてを更新しており、MiniMax-M3 も引き続き選べます。

**「API Key を取得」リンクが明るい青色に戻りました。** 下線も付かなくなりました。

**サイドバーの「今日」に「今日」の接頭辞が戻りました。** 4.0.15 の変更を取り消しました。

**料金の更新**：Kimi K3 にキャッシュ書き込みの料金（100 万トークンあたり 3 ドル。これまでは 0 と記録されていました）を追加しました。Step 5 Preview のキャッシュ読み取りの料金は、StepFun の 10 月 14 日の値上げに合わせて 100 万トークンあたり 0.70 元に変更しました。qwen3.7-flash、qwen3.6-27b、qwen3.8-omni-flash の料金を追加しました。この 2 つの料金変更は既存の料金表にも自動で反映されます。ただし、手動で変更したものは除きます。

**Zhipu の「API Key を取得」リンクから招待コードを外しました。**

**トルコ語**：17 か所の UI の文言を改善しました（[#8481](https://github.com/farion1231/cc-switch/pull/8481)）。

**プリセット：** AllTokens SI を追加しました。

### 修正

- **Codex の集約モードで、セッションを別のプロバイダーに切り替えた後、エラーが続いていた問題**（[#8485](https://github.com/farion1231/cc-switch/issues/8485)）。セッションのモデルを集約の既定のプロバイダーと他の集約メンバーとの間で切り替えると、Codex はまず元のプロバイダーでコンテキストを圧縮します。そのプロバイダーの利用枠が尽きていると圧縮に失敗し、それ以降は毎ターン同じところで止まっていました。現在は集約モードで、サードパーティのルーティング先のモデルと集約のメンバーが同じ圧縮の識別子を使うので、この圧縮は発生しなくなり、すでに止まってしまったセッションも回復します。公式のルーティングには影響しません。
- **Codex をルーティング経由で使っているとき、CC Switch を再起動するたびに ChatGPT へのログインをやり直す必要があった問題**（[#8431](https://github.com/farion1231/cc-switch/issues/8431)）。Codex デスクトップ版 26.1013 以降、セッションを続けるには ChatGPT へのログインが必要です。「直接切替時に公式ログインを保持」をオフにしていて、直接接続のプロバイダーがサードパーティの場合、CC Switch を終了するとログインを退避して `auth.json` を削除し、次回の起動時にも戻していませんでした。現在は CC Switch の終了時には常にログインを残し、実際にルーティングをやめるときは引き続きこの設定に従います。サードパーティのルーティングに入るとき、または接続し直すときに `auth.json` にログインがなければ、最後に退避したログインを戻すので、以前にこうして失われたログインも取り戻せます。
- **Codex がルーティング経由で Chat のアップストリームに接続するとき、並列のツール結果が途中の通知で分断され、400「No tool output found」になっていた問題**（[#7190](https://github.com/farion1231/cc-switch/issues/7190)、[#7569](https://github.com/farion1231/cc-switch/issues/7569)）。たとえば Codex が画像を見るときに挿入する `image_resize_notice` です。現在はこうした通知でツール結果が分断されなくなり、検証の厳しい Chat のアップストリーム（DeepSeek など）にも拒否されなくなりました。
- **自分で入力した GPT のコンテキストウィンドウが、公式と同名のモデルに反映されていなかった問題**（[#8366](https://github.com/farion1231/cc-switch/issues/8366)、[#8350](https://github.com/farion1231/cc-switch/issues/8350)）。現在はプロバイダー単位でもモデル単位でも、入力したウィンドウは Codex のモデルカタログに書き込まれ、自動圧縮のしきい値もそれに合わせて調整されます。入力していない場合は引き続き公式のデフォルト値を使います。Codex がルーティング経由で Gemini に接続していて入力が長すぎる場合は、Codex が理解できる「コンテキスト超過」のエラーを返し、Codex 自身に圧縮させるようになりました。
- **4.0.13 の GPT 272K の上限が、実際に 1.05M のウィンドウを持つプラットフォームにまで適用されていた問題。** 現在 272K の上限がかかるのは、メーカー本家のデータを借用したウィンドウだけです。同じアドレスのプリセットや、models.dev がアドレスから識別したプロバイダーはそれぞれ自身のウィンドウを使い、手で入力したウィンドウもそのまま使います。GPT のウィンドウが 272K を超える場合、Codex、Hermes、OpenClaw、OpenCode、Pi のフォームでは入力欄の下に注意が表示されます。OpenRouter、Vercel AI Gateway、Cloudflare AI Gateway、DigitalOcean のプリセットは 1.05M に戻しました。
- **ルーティングでアップストリームが 5.5 のモデルなのに、Claude Code が 5 のモデルとして扱っていた問題**（[#8450](https://github.com/farion1231/cc-switch/pull/8450)）。現在は Opus、Sonnet の枠のアップストリームが 5.5 のとき、Claude Code には `claude-opus-5-5` / `claude-sonnet-5-5` を書き込むので、Claude Code に正しいモデルが表示され、出力上限も 64K から 128K になります。サブエージェントのモデルも同様に扱います。
- **Claude Desktop のルーティングモードで、ターゲットが 5.5 のモデルのときにリクエストがアップストリームに拒否されていた問題**（[#8082](https://github.com/farion1231/cc-switch/issues/8082)）。これまで Desktop に公開するモデル名は `claude-opus-5` / `claude-sonnet-5` に固定されており、Desktop は 5 のパラメーターでリクエストを組み立てるため、5.5 のアップストリームが受け付けませんでした。生成された設定を手で直しても、次の書き込みで上書きされていました。現在はターゲットが 5.5 のとき 5.5 のモデル ID を公開します。マッピング表自体は変わらないので、古い設定から送られたリクエストも引き続き元のターゲットに向かいます。
- **Claude Code が Codex OAuth 経由で回数上限付きの WebSearch を使うと、すぐにエラーになっていた問題**（[#7936](https://github.com/farion1231/cc-switch/pull/7936)）。これまでは WebSearch の使用を強制した場合にしか通していませんでしたが、現在は強制しなくても使えます。回数の上限はプロンプトで指示し、上限を超えるとそのターンの応答を返す段階で打ち切ります。
- **Zhipu の従量課金アカウントのカードに「残量を取得できません」と表示されていた問題**（[#8465](https://github.com/farion1231/cc-switch/issues/8465)）。Zhipu のカードはデフォルトでプランの利用枠を照会するため、Coding Plan のないアカウントはエラー扱いになっていました。現在はプランがない場合にアカウントの残高を表示します（チームプランでは残高に切り替えません）。
- **新しく作成した火山 Agent / Coding Plan のカードで、最初から「残量を取得できません」と表示されていた問題**（[#8494](https://github.com/farion1231/cc-switch/issues/8494)）。火山のプランの利用枠は、推論に使う API Key ではなく、アカウントの AccessKey ID と SecretAccessKey で照会します。現在は使用量の照会設定で火山があらかじめ選ばれますが、AccessKey を入力するまで照会は有効になりません。ワンクリックインポートのリンクで有効化が明示されている場合は、これまでどおり有効にします。
- **Codex の公式カードのエディターで、`auth.json` に古いログインが表示されていた問題。** これまでは旧バージョンが保存したログインのスナップショットを表示していたため、Codex がトークンを更新すると `~/.codex/auth.json` と食い違っていました。現在のログインに従うカードでは空と表示されていました。現在は、管理アカウントに紐づいていない公式カードでは、このカードに切り替えた後の `auth.json` の内容を表示します。この欄に触れずに保存した場合、カードにもともと保存されていたログイン情報はそのまま変わりません。切り替え時に実際に書き込まれるファイルは、これまでも正しいものでした。
- **Windows で fnm で Node を管理していると、インストール済みの Codex などのツールを認識できなかった問題**（[#8484](https://github.com/farion1231/cc-switch/issues/8484)）。fnm は各ターミナルで一時的に PATH を追加するだけなので、CC Switch は node と npm を見つけられず、アプリ内でのインストールも「'npm' は、内部コマンドまたは外部コマンド、操作可能なプログラムまたはバッチ ファイルとして認識されていません」になっていました。現在は fnm のデフォルトの Node バージョンのディレクトリを PATH の末尾に追加し、既存の PATH が引き続き優先されます。
- **使われていないプロバイダーのカードを削除できず、「无法删除当前正在使用的供应商」（使用中のプロバイダーは削除できません）と表示されていた問題**（[#8506](https://github.com/farion1231/cc-switch/issues/8506)）。古い Claude Desktop のマッピングカードを持ったままアップグレードした後、データベースに残った古い「現在」のフラグがまだそのカードを指している場合によく起きていました。現在は実際に使っている直接接続のプロバイダーとルーティング先だけを見るようになり、画面上で削除を無効にする規則と一致します。
- **プロバイダーの編集時に「API Key を取得」リンクが表示されなかった問題。** 現在は編集時も現在のアドレスから対応するプリセットを探してそのリンクを表示し、追加時と同じになりました。
- **macOS / Linux で環境変数の競合が誤って報告されていた問題。** これまでは CC Switch が起動元のプログラムから引き継いだ環境変数も数えていました（たとえば Claude Desktop から開いたターミナルに最初から入っている `ANTHROPIC_BASE_URL`）。これらはアプリ内から削除することもできません。現在はシェルの設定ファイルにある定義だけをチェックします。Windows は変わりません。
- **MiniMax Code の一部の使用量レコードで、モデルが unknown と表示されていた問題。** 現在は同じセッション・同じ時刻の応答からモデル名を取り戻し、正しく料金を計算できます。すでにインポート済みのレコードはそのままです。
- **Hermes で MiniMax 公式プロバイダーを追加してもリクエストが送られなかった問題**（[#8538](https://github.com/farion1231/cc-switch/pull/8538)）。プロバイダーキーを `minimax` にすると Hermes 組み込みの MiniMax と名前が重なり、Hermes は組み込みの方を使って `MINIMAX_API_KEY` を求めていました。現在は MiniMax のプリセットに `cc-switch-minimax` / `cc-switch-minimax-en` があらかじめ入ります。すでに `minimax` で追加している場合は、別のキーで追加し直してください。MiniMax-M3.1-Flash も画像入力に対応と設定しました。
- **中国語と日本語で、使用量グラフの縦軸の幅が広すぎた問題。** 「5000万」「2000億」のような目盛りを「5千万」「2千億」のように書き換え、使用量ページとトレイパネルの縦軸は一番幅の広い目盛りに合わせて幅を自動で調整します。短い目盛りで余白が空くことも、長い金額が切れることもなくなりました。
- **macOS のアイコンの白い背景が明るすぎた問題**（[#8495](https://github.com/farion1231/cc-switch/issues/8495)）。4.0.15 の白い角丸の四角をライトグレーに変え、形は変わりません。Windows と Linux のアイコンは変わりません。
- **「情報」カードのロゴがぼやけていた問題**（[#8470](https://github.com/farion1231/cc-switch/issues/8470)）。ベクター画像を使うようにしました。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

- アップグレード後、トレイアイコンをクリックするとクイックパネルが開きます。従来のメニューを使うには「設定 → 一般 → トレイの表示」で「メニュー」を選んでください（macOS、Windows）。Windows ではこれまでトレイアイコンの左クリックでメイン画面が開いていましたが、現在はパネルが開きます。メイン画面はパネル下部の「メインウィンドウを開く」から開けます。
- 保存済みの GPT モデルのウィンドウは移行しません。4.0.13 より前に保存され、自動で 1.05M が入力された Codex の GPT モデルは、この値が有効になります。フォームを開くと注意が表示されるので、実際には 272K しかない場合は手動で小さくしてください。

---

### 謝辞

[@Owlbay](https://github.com/Owlbay)（トレイのクイックパネル）、[@funkpopo](https://github.com/funkpopo)（トレイのクイックパネル、GPT のコンテキストウィンドウ）、[@parkavenue9639](https://github.com/parkavenue9639)（Codex OAuth の WebSearch）、[@waynesguan](https://github.com/waynesguan)（Claude Code の 5.5 のモデル ID）、[@A0150315](https://github.com/A0150315)（分断されたツール結果）、[@SaladDay](https://github.com/SaladDay)（MiniMax-M3.1-Flash、Hermes の MiniMax プリセット）、[@alkank](https://github.com/alkank)（トルコ語）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@ht6231997Byte](https://github.com/ht6231997Byte)、[@mybolide](https://github.com/mybolide)、[@xiaohe622516](https://github.com/xiaohe622516)、[@Jokyuzx](https://github.com/Jokyuzx)、[@XiaoXiangGuRen](https://github.com/XiaoXiangGuRen)、[@BlueMain](https://github.com/BlueMain)、[@guaifinition](https://github.com/guaifinition)、[@fengzhcai](https://github.com/fengzhcai)、[@Alicexs](https://github.com/Alicexs)、[@samuelhe52](https://github.com/samuelhe52)、[@futurelyf](https://github.com/futurelyf)、[@actforjason](https://github.com/actforjason)、[@yyhhkya](https://github.com/yyhhkya)、[@107295472](https://github.com/107295472) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.15] - 2026-10-17

今回のリリースは修正が中心です。Windows でアップデートのたびに、非表示にしたアプリや設定ディレクトリの上書きなどの設定がデフォルトに戻ってしまう問題を修正しました。Codex を更新するとき、`--version` の応答が遅いだけで正常な Codex がアンインストールされることはなくなりました。macOS のアプリアイコンは白い角丸の四角になり、macOS 26 で灰色の背景タイルに入れられることはなくなりました。ルーティング経由のリクエストで Claude Code のセッションを再び認識できるようになり、Codex OAuth 経由のキャッシュキーと、Claude Desktop が Gemini に接続するときの署名の送り返しが正常に戻りました。Codex の履歴に壊れたツール呼び出しが 1 件あっても毎ターンエラーになることはなくなり、DeepSeek が送り返したツール履歴を拒否することもなくなりました。ほかにも、WebDAV/S3 の低速な転送が 300 秒で打ち切られる問題、Windows で「ターミナルを開く」が `claude` を見つけられない問題、WSL 内の Hermes のセッションを読み込めない問題、ルーティング中の切り替えで毎回再起動を求められる問題などを修正しました。新機能として、使用量の推移グラフを棒グラフと面グラフで切り替えられるようになり、Hermes ではモデルごとに画像入力への対応を宣言できるようになりました。Claude Desktop のフォームでも、Copilot などのマネージドログインのプロバイダーのモデル一覧を取得できます。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

**使用量の推移グラフを棒グラフと面グラフから選べるようになりました**（[#8406](https://github.com/farion1231/cc-switch/issues/8406)）。使用量ページの「設定」タブの「表示」セクションにある「トレンドグラフの種類」で、棒グラフ（デフォルト）か面グラフを選べます。どちらの種類でも、指標、軸、ホバー時のツールチップ、通貨の換算は同じです。「表示」セクションの各設定も揃った 2 列に並べ直し、為替レートは通貨の下に独立した行として置きました。

**Hermes でモデルごとに画像入力への対応を宣言できるようになりました**（[#8464](https://github.com/farion1231/cc-switch/issues/8464)）。Hermes はモデルごとの `supports_vision` で画像を扱えるかどうかを判断し、これが書かれていない未知のモデルはテキスト専用として扱われ、画像はテキストに変換されてしまいます。これまではフォームに設定する場所がなく、手で書いた値も保存すると消えていました。現在はモデルの詳細を展開すると「画像入力に対応」スイッチがあります。オンにすると `supports_vision: true` を書き込み、オフにするとこのキーを削除して Hermes 自身の判断に任せます。モデル一覧から画像に対応していることがわかっているモデルを選ぶと、自動でオンになります。

**Claude Desktop でマネージドログインのプロバイダーのモデル一覧を取得できるようになりました**（[#8426](https://github.com/farion1231/cc-switch/issues/8426)）。GitHub Copilot、Codex OAuth、xAI OAuth のようなプロバイダーには、これまで Desktop のフォームに「モデル一覧を取得」ボタンがありませんでしたが、現在は表示され、ログインしているアカウントに応じて取得します。まだログインしていない場合は、先にログインを促します。プロバイダーの種類やアカウントを変えると一覧をクリアして取得し直すので、別のアカウントのモデルが混ざることはありません。

### 改善

**ルーティング中にプロバイダーを切り替えたとき、実際に何をしたかをメッセージで伝えるようになりました**（[#8347](https://github.com/farion1231/cc-switch/issues/8347)）。これまでルーティングモードで切り替えると、Codex、Gemini CLI、Grok Build では必ずクライアントの再起動を求められていました。現在はプロバイダーを記憶しただけなのか、ルーティング先を変えたのか、ルーティングを切り替えたのか、集約のデフォルトプロバイダーを変えたのかを説明し、クライアントの設定ファイルを実際に書き換えた場合にだけ再起動を求めます。

**サイドバーの「今日」に「今日」の接頭辞が付かなくなりました。** 1 つだけ選んでいる場合も 2 つ選んだときと同じく値だけを表示し、詳しい説明はホバー時のツールチップに表示されます。

**Claude Code の使用量のインポートが速くなりました**（[#8224](https://github.com/farion1231/cc-switch/issues/8224)）。1 回のインポートの中では、一度調べたモデルの料金を使い回し、レコードごとに毎回調べ直すことはなくなりました。料金を変更した場合は、次回のインポートから反映されます。

**トルコ語**：アンインストールとプランの利用枠に関する新しい文言を翻訳しました（[#8291](https://github.com/farion1231/cc-switch/pull/8291)）。

**プリセット：** EveryAPI、AllTokens を追加しました。

### 修正

- **Windows でアップデートのたびに、非表示にしたアプリや設定ディレクトリの上書きなどの設定がデフォルトに戻っていた問題**（[#8429](https://github.com/farion1231/cc-switch/issues/8429)）。これまでは `settings.json` を直接上書きしていたため、一部の環境では新しい内容が短くなったときに古い内容の末尾が切り捨てられずに残り、次回起動時にファイル全体の解析に失敗していました。さらに読み込みに失敗すると黙ってデフォルト値を使い、アップデート後に表示される更新内容のダイアログが保存した時点で、そのデフォルト値が書き戻されていました。現在は一時ファイルに書き込んでから置き換えます。読み込み時には BOM を取り除き、末尾に余分なデータがある場合は最初の JSON だけを読み、解析できないフィールドだけを捨てて残りはそのまま保持します。完全に読み込めなかったファイルは先に `settings.json.broken-<time>.bak` としてバックアップし、バックアップが成功するまでは保存しません。
- **Codex を更新するとき、`--version` の応答が遅いだけで正常な Codex がアンインストールされていた問題。** これまでは更新前のチェックで `--version` がタイムアウトしたり起動に失敗したりすると、いったんアンインストールしてから再インストールしており、再インストールに失敗すると Codex が未インストールと表示されていました。現在はこの修復を行うのは `--version` が実際に実行されてエラーを返した場合だけで、それ以外は通常どおりアップグレードします。
- **macOS 26 でアプリアイコンが灰色の背景タイルに入れられ、小さく表示されていた問題**（[#8401](https://github.com/farion1231/cc-switch/issues/8401)）。macOS のアプリアイコンは白い角丸の四角を含むようになり、macOS 26 と 15 で同じ見た目になりました。Windows と Linux のアイコンは変わりません。
- **ルーティング経由のリクエストで Claude Code のセッションを認識できなかった問題**（[#8235](https://github.com/farion1231/cc-switch/issues/8235)、[#8234](https://github.com/farion1231/cc-switch/issues/8234)、[#8418](https://github.com/farion1231/cc-switch/issues/8418)）。新しい Claude Code はセッション ID を JSON にして `metadata.user_id` に入れていますが、ルーティングはこれを解析できず、同じ会話のリクエストが毎回新しいセッションとして扱われていました。Claude Desktop のリクエストではセッションのヘッダーも読んでいませんでした。その結果、Codex OAuth 経由では安定したキャッシュキーが得られず、Claude Desktop がルーティング経由で Gemini に接続するとツール呼び出しでエラーになっていました。現在は両方の形式を認識し、Claude Desktop でもセッションのヘッダーを読みます。
- **Codex の履歴に引数が壊れたツール呼び出しが 1 件あると、それ以降のターンが毎回 Chat のアップストリームに拒否されていた問題**（[#5197](https://github.com/farion1231/cc-switch/issues/5197)）。たとえば出力が途中で切れて、引数が完全な JSON になっていない場合です。現在は変換時にこの呼び出しを通常のテキストに書き換え、正常な履歴は 1 バイトも変えません。
- **Codex がルーティング経由で DeepSeek に接続すると、たびたび 400 になっていた問題**（[#8331](https://github.com/farion1231/cc-switch/issues/8331)）。ツール履歴を送り返すとき、ツール呼び出しとその結果の間にある空のメッセージ、進捗のテキスト、思考の内容が独立したメッセージに分かれてしまい、DeepSeek はこれを受け付けませんでした。現在は DeepSeek のモデルに限って、これらをツール呼び出しのメッセージにまとめ直します。ほかのアップストリームには影響しません。
- **Codex の集約モードで `x-codex-beta-features` リクエストヘッダーが取り除かれていた問題**（[#8435](https://github.com/farion1231/cc-switch/issues/8435)）。一部のネイティブ Responses のゲートウェイはこのヘッダーを必要とします。現在はネイティブ Responses のアップストリームに送るときはこのヘッダーを残し、ID に関わるリクエストヘッダーは引き続き取り除きます。
- **Claude Desktop のネイティブプロバイダーでモデルマッピングを設定しようとすると、堂々巡りになっていた問題**（[#8441](https://github.com/farion1231/cc-switch/issues/8441)）。マッピングを保存するには先にルーティングを有効にする必要があり、ルーティングを有効にするにはマッピングが必要でした。現在はモデル一覧を入力していないネイティブプロバイダーでも先にルーティングに入れるので、同じカードでマッピングを保存できます。
- **WebDAV / S3 の同期で、低速な転送が 300 秒で打ち切られていた問題**（[#8428](https://github.com/farion1231/cc-switch/issues/8428)）。低速なネットワークでは、転送に 300 秒以上かかる大きな Skills のアーカイブが失敗していました。現在は全体のタイムアウトをファイルサイズに応じて延ばし、ダウンロードには別に 120 秒のデータ無受信タイムアウトを設けたので、接続が本当に止まった場合は引き続き速やかにエラーになります。
- **Windows でカードの「ターミナルを開く」を押すと「'claude' は、内部コマンドまたは外部コマンド、操作可能なプログラムまたはバッチ ファイルとして認識されていません」になっていた問題**（[#8446](https://github.com/farion1231/cc-switch/issues/8446)）。アプリ内アップデートで自動的に再起動した後や、CC Switch を起動した後に CLI をインストールした場合は、プロセスにユーザーレベルの PATH が欠けており、ターミナルがそれを引き継いでいました。現在は開くターミナルにユーザーとシステムの完全な PATH を渡します。
- **Windows で WSL 内の Hermes のセッションを読み込めなかった問題**（[#8205](https://github.com/farion1231/cc-switch/issues/8205)）。Hermes のデータが WSL 内にある場合は、該当するディストリビューションの中でデータベースを読み取り専用で読むようにしました。ディストリビューションに `python3`（3.7 以降）が必要です。ほかのパスには影響しません。
- **フェイルオーバーの後も、「転送中」の表示が元のプロバイダーに残っていた問題**（[#7998](https://github.com/farion1231/cc-switch/issues/7998)）。
- **Pi のサブエージェントの使用量が計上されない、または unknown として記録されていた問題**（[#8298](https://github.com/farion1231/cc-switch/issues/8298)）。現在はサブエージェントごとのセッションファイルからインポートし、実際のモデルとプロバイダーを記録します。このバージョンへのアップグレード後、最初のインポートから集計し、それ以前の分はさかのぼって計算しません。
- **プロバイダーをドラッグして並べ替えるとき、カードが引き伸ばされたり互いに重なったりしていた問題**（[#8283](https://github.com/farion1231/cc-switch/issues/8283)）。
- **Skills のダウンロードに失敗したとき、本当の原因が「リポジトリまたはブランチが見つかりません。URL を確認してください」に隠れていた問題。** これまでは設定したブランチで失敗すると main、master の順に試し、最後に master の 404 が報告されていました。現在は 404 の場合にだけブランチを切り替え、タイムアウト、アーカイブのサイズ超過、展開の失敗はそれぞれの原因でエラーを報告します。
- **DeepSeek で、ある通貨のウォレットに残高があるのに、別の通貨のウォレットが 0 だと「残高なし」と表示されていた問題**（[#8170](https://github.com/farion1231/cc-switch/issues/8170)）。現在は残高のあるウォレットが 1 つでもあれば空のウォレットは表示せず、起動のたびにカードの利用枠パネルが自動で開くこともなくなりました。
- **ウィンドウの高さが低いとき、Codex のモデル一覧の思考レベルのポップアップの下半分が切れていた問題**（[#8094](https://github.com/farion1231/cc-switch/issues/8094)）。現在はポップアップがウィンドウからはみ出さず、収まらない場合は一覧がポップアップ内でスクロールし、「デフォルトレベル」は常に表示されます。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

- Windows で、すでに末尾に余分なデータが付いている `settings.json` は初回起動時に復元され、元のファイルは `settings.json.broken-<time>.bak` として残ります。以前のアップデートですでにリセットされてしまった設定は元に戻せません。
- Pi のサブエージェントの使用量は、アップグレード後の最初のインポートから集計し、それ以前の記録はそのまま残ります。
- Windows で WSL 内の Hermes のセッションを読み込むには、ディストリビューションに `python3`（3.7 以降）がインストールされている必要があります。

---

### 謝辞

[@Foodie05](https://github.com/Foodie05)（Claude Code のセッション認識）、[@MonsterXia](https://github.com/MonsterXia)（Codex の壊れたツール呼び出しの履歴）、[@funkpopo](https://github.com/funkpopo)（DeepSeek のツール履歴、推移グラフの種類、ドラッグでの並べ替え）、[@JfanLiu](https://github.com/JfanLiu)（集約モードの beta リクエストヘッダー）、[@ix-prism](https://github.com/ix-prism)（Claude Desktop のマッピングの堂々巡り）、[@Dante-dan](https://github.com/Dante-dan)（WSL 内の Hermes のセッション）、[@SmileMachine](https://github.com/SmileMachine)（ルーティング中の切り替えメッセージ）、[@Chaoqi31](https://github.com/Chaoqi31)（Pi のサブエージェントの使用量）、[@Carl723000](https://github.com/Carl723000)（使用量インポートの高速化）、[@alkank](https://github.com/alkank)（トルコ語）、[@NestorRay](https://github.com/NestorRay)（パネルの遷移の後片付け）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@wangding0610](https://github.com/wangding0610)、[@DiYi1999](https://github.com/DiYi1999)、[@CaiSre](https://github.com/CaiSre)、[@vincerise](https://github.com/vincerise)、[@qiangyidian](https://github.com/qiangyidian)、[@zhouys0725](https://github.com/zhouys0725)、[@qianlongwuyong-zxl](https://github.com/qianlongwuyong-zxl)、[@ElijahHong](https://github.com/ElijahHong)、[@wx2cyj](https://github.com/wx2cyj)、[@rvwmng9rvk-crypto](https://github.com/rvwmng9rvk-crypto)、[@luckday888](https://github.com/luckday888)、[@ramonmi](https://github.com/ramonmi)、[@quntaoli](https://github.com/quntaoli)、[@LwTen2019](https://github.com/LwTen2019)、[@CYRickyArAr](https://github.com/CYRickyArAr)、[@edwardchenchen](https://github.com/edwardchenchen)、[@ximigoo](https://github.com/ximigoo) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.14] - 2026-10-16

今回のリリースでは、使用量の統計パネルにカスタマイズ項目を数多く追加しました。使用量ページに「設定」タブを追加し、金額を人民元、ユーロ、日本円などの通貨で表示できるようになりました（為替レートは自分で変更できます）。サイドバーの「今日」に金額、トークン、リクエスト数、キャッシュヒット率のどれを表示するかを選べ、リクエストログでは表示する列を選べるようになり、キャッシュ書き込み、ヒット率、合計時間、ステータスコードの 4 列を追加しました。使用量ページを再び開くと、前回見ていたタブ、期間、グラフの指標に戻ります。Claude Code のカードの「ターミナルを開く」は、まずこのフォルダが何に使われるのかを説明し、最近使ったフォルダを記憶するようになりました。ほかにも、Codex がルーティング経由で Gemini に接続したときに 2 回目のツール呼び出しで 400 になる問題、ルーティングモードで Codex のリトライ回数の設定が効かない問題、128 MiB を超える Skills リポジトリをインストールできない問題、大文字を含むカスタム料金が反映されない問題、Hermes の開発版で新しいバージョンがあると表示され続ける問題、フェイルオーバーキューの並べ替えが反映されない問題などを修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

**使用量の金額をほかの通貨で表示できるようになりました。** 使用量ページの「料金」タブは「設定」に変わり、上に新しい「表示」セクション、下に従来どおりの料金設定があります。「通貨」では米ドル（デフォルト）、中国人民元、ユーロ、日本円、新台湾ドル、トルコリラを選べ、「為替レート」には参考値が入っていて、自分で変更できます。費用は引き続き米ドルで記録し、表示するときだけ換算するので、ホバーすると米ドルの元の値を確認できます。グラフは換算してから描画し、軸の目盛りは整数のままです。換算後の金額は小数点以下最大 2 桁まで（日本円は 2 桁少なく）で、金額が大きいときは 3 桁ごとに区切ります。

**サイドバーの「今日」に表示する内容を選べるようになりました。** サイドバーの使用量の行にはこれまで今日の金額が固定で表示されていましたが、現在は「サイドバーの「今日」」で金額、トークン、リクエスト数、キャッシュヒット率から最大 2 つまで選べ、何も選ばずに非表示にすることもできます。名前が後ろの数字に押されて狭くなることはなくなりました。2 つ選んだ場合、この行には数字が 2 つだけ表示され、詳しい説明はホバー時のツールチップに表示されます。

**リクエストログに表示する列を選べるようになりました。** 「リクエストログの列」で表示する列にチェックを入れます。新しい列を 4 つ追加し、いずれもデフォルトでは非表示です：

- **キャッシュ書き込み**：キャッシュに書き込んだトークン数です。Codex、Gemini、Grok はこの数を報告しないため、「—」と表示し、ホバー時に説明します。
- **ヒット率**：リクエストごとのキャッシュヒット率です（[#7298](https://github.com/farion1231/cc-switch/issues/7298)）。計算方法は全体のヒット率と同じです。小数点以下 1 桁に切り捨てるので、ほぼすべてヒットしていても 100% とは表示されません。
- **合計時間**：ストリーミング応答全体の時間です。セッションログから推定した値には前に「≈」が付きます。
- **ステータスコード**：この列を表示している間は、時刻の横のエラーマークは表示されません。

列が多いときは表を左右にスクロールでき、各列が狭く押しつぶされることはなくなりました。

**使用量ページが前回の表示を記憶するようになりました。** 使用量ページを再び開くと、前回見ていたタブ、プリセットの期間、推移グラフとヒートマップの指標に戻ります。カスタムの日付範囲は記憶したプリセットの期間を上書きせず、アプリ、プロバイダー、モデルの絞り込みは保持しません。

**「ターミナルを開く」は、フォルダを選ぶ前に説明するようになりました。** これまで Claude Code のカードの「ターミナルを開く」を押すと、すぐにシステムのフォルダ選択ウィンドウが開き、このフォルダが何に使われるのかわかりませんでした。現在はまず「どのフォルダでターミナルを開きますか？」を表示し、選んだフォルダでターミナルを開き、このカードの設定で Claude Code を起動することを説明します。通常はプロジェクトのフォルダを選びます。前回開けたフォルダが自動で入力され、「最近使ったフォルダ」には最大 5 つのフォルダが並び、クリックすると選べるほか、一覧から削除することもできます。カードに独自のアドレスと Key がある場合は、このターミナルが分離されていること、つまり後で CC Switch でプロバイダーを切り替えても影響しないことも説明します。

**料金：** Gemini 4 Argon の組み込み価格を追加しました（[#8356](https://github.com/farion1231/cc-switch/pull/8356)）。2026-11-30 までの導入価格です。すでに 0 と記録されていた過去のリクエストは、起動時に再計算されます。

### 改善

**Claude Desktop の 1M モデルが 1 行だけ表示されるようになりました。** Desktop はこれまで、1M を宣言したモデルをそれぞれ 2 回並べていました。通常の行と、「1M コンテキスト」の行です。現在は通常の行だけを残し、選んだ後も引き続き 1M ウィンドウで使われます。ルーティングと集約モードでは、次に CC Switch を起動したときかモードを切り替えた後に反映されます。直接接続モードでは、次にプロバイダーを切り替えるか、このカードを保存した後に反映されます。

**ルーティング中に直接接続側のプロバイダーを削除できない理由を説明するようになりました。** ルーティングまたは集約モードでは、直接接続が指しているカードは削除できません。ルーティングを終了するとそこに戻るためです（[#8277](https://github.com/farion1231/cc-switch/issues/8277)）。これまでのメッセージは「使用中のプロバイダーは削除できません」でしたが、ルーティングのページではこのカードは使用中と表示されていないため、わかりにくいものでした。現在はメッセージに理由と、先に直接接続ページでほかのプロバイダーの「直接接続に戻して使う」を押してから削除する手順を明記します。

**アップストリームへの接続に失敗したとき、ログに具体的な原因を記録するようになりました。** これまでルーティングの転送に失敗すると「error sending request」のような大まかな内容しか記録されず、DNS 解決、接続拒否、TLS、接続リセットのどれなのか区別できませんでした（[#8416](https://github.com/farion1231/cc-switch/issues/8416)）。現在はログに下層の原因も含めるので、複数のプロバイダーが同時に失敗したときに同じネットワーク経路の問題かどうかを判断しやすくなりました。記録する前に URL を取り除くため、クエリパラメーターに含まれる Key がログに残ることはありません。

**プリセット：** SiliconFlow（硅基流动）の中国国内サイトの Claude Code、Claude Desktop、Hermes、OpenClaw プリセットを DeepSeek-V4-Flash に変更しました（以前の MiniMax-M2.5 は提供終了）。TokenFactory は中国語の画面では「词元工厂」と表示されるようになりました。Pi は pi.dev の新しい 3 色のアイコンに変わりました。

### 修正

- **Codex がルーティング経由で Gemini に接続したとき、2 回目のツール呼び出しで 400「missing a thought_signature」になっていた問題**（[#8336](https://github.com/farion1231/cc-switch/issues/8336)）。Gemini はツール呼び出しに署名を付けて返し、次のターンでそのまま送り返すよう求めますが、CC Switch の形式変換がこれを落としていました。現在は保存して送り返します。ツール呼び出しの途中で CC Switch が再起動して署名が失われた場合は、Gemini のドキュメントのやり方に従ってプレースホルダーの署名を補うので、エラーになりません。ほかのアップストリームには影響しません。
- **ルーティングモードで、Codex の設定のリトライ回数が効かなかった問題**（[#8265](https://github.com/farion1231/cc-switch/issues/8265)）。ルーティングに入ると、プロバイダーで設定した `stream_max_retries`、`request_max_retries`、`stream_idle_timeout_ms` が失われ、たとえば 50 回に設定したリトライが Codex デフォルトの 5 回に戻っていました。現在は保持します。
- **128 MiB を超える Skills リポジトリをインストールできず、展開サイズの上限超過と誤って表示されていた問題**（[#8421](https://github.com/farion1231/cc-switch/issues/8421)）。リポジトリのアーカイブはこれまで丸ごとメモリに読み込んでおり、上限は 128 MiB でした。現在はダウンロードしながら一時ファイルに書き込み、上限を展開と同じ 512 MiB に引き上げました。ダウンロードが上限を超えた場合は別のメッセージで知らせます。
- **大文字を含むカスタムモデル料金が反映されず、コストがずっと 0 だった問題**（[#8413](https://github.com/farion1231/cc-switch/issues/8413)）。たとえば画面の表示名どおりに入力した `GLM-5.3-Flash-EXL3` です。現在は料金の照合で大文字と小文字を区別しないため、新しいリクエストにも、保存後の過去分の再計算にも反映されます。
- **OpenCode のセッションで、ツール呼び出しの多いターンの推定速度が低く出ていた問題**（[#8402](https://github.com/farion1231/cc-switch/issues/8402)）。所要時間はこれまでツールの実行が終わるまでを数えていましたが、現在はモデルの出力が終わるまでを数えます。
- **OpenCode のワンクリックインポートの 2 つの問題**：インポートに成功した後、カードの「追加済み」状態がすぐに更新されなかった問題（[#8380](https://github.com/farion1231/cc-switch/issues/8380)）と、名前が中国語のプロバイダーをインポートした後に編集ページで保存できなかった問題（[#8379](https://github.com/farion1231/cc-switch/issues/8379)）。
- **Hermes の開発版で、新しいバージョンがあると表示され続けていた問題**（[#8394](https://github.com/farion1231/cc-switch/issues/8394)）。`0.22.1+238.g<sha>` のような開発版のバージョン番号はこれまで正式版の `0.22.1` として比較されており、`hermes update` の後も表示が消えませんでした。現在は開発版では表示しません。
- **WSL にインストールされているのに実行時にエラーになるツールが「未インストール」と表示されていた問題**（[#8167](https://github.com/farion1231/cc-switch/pull/8167)）。これまでは出力に「not found」が含まれているだけで未インストールと判定しており、「module not found」なども該当していました。現在はシェルの「コマンドが見つからない」だけを認識します。
- **Codex の親セッションに文字化けしたレコードが 1 件あると、サブエージェントの使用量がいつまでも計上されなかった問題**（[#8360](https://github.com/farion1231/cc-switch/pull/8360)）。現在はそのレコードを飛ばし、残りは通常どおり集計します。
- **フェイルオーバーキューの並べ替えをしても変わらないのに、成功と表示されていた問題**（[#8297](https://github.com/farion1231/cc-switch/issues/8297)）。キューに並び順の値が同じプロバイダーが 2 つある場合や、新しく追加したプロバイダーに並び順の値がない場合、上へ・下へ移動すると同じ値が書き込まれていました。現在は並べ替えた順序が必ず反映されます。
- **Windows で同じプロジェクトが、ドライブ文字の大文字・小文字の違いによってセッション管理で 2 つのグループに分かれていた問題**（[#8233](https://github.com/farion1231/cc-switch/issues/8233)）。たとえば `D:\projects\demo` と `d:\projects\demo` です。現在は 1 つのグループにまとめます。
- **OpenClaw で設定 JSON のリクエストヘッダーを変更しても、「User-Agent を送信」スイッチが連動しなかった問題**（[#8256](https://github.com/farion1231/cc-switch/issues/8256)）。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

- 使用量ページの「料金」タブは「設定」の中に移りました。通貨、サイドバーの「今日」、リクエストログの列の設定はこのマシンにだけ保存され、クラウド同期されません。
- Claude Desktop の直接接続モードでは、1M モデルの 2 行は、次にプロバイダーを切り替えるか、このカードを保存するまで 1 行にまとまりません。
- Gemini 4 Argon の組み込み価格は 2026-11-30 までの導入価格で、その後の正式価格は次回の価格更新で調整します。

---

### 謝辞

[@Vincebye](https://github.com/Vincebye)（大文字を含むカスタム料金）、[@xianshang33](https://github.com/xianshang33)（OpenCode の速度推定）、[@HaiYangBG1](https://github.com/HaiYangBG1)（OpenCode のワンクリックインポートの 2 つの問題）、[@Tsuki-hash](https://github.com/Tsuki-hash)（Hermes の開発版での新バージョンの誤表示）、[@Adonis0123](https://github.com/Adonis0123)（WSL のツール検出）、[@Carl723000](https://github.com/Carl723000)（Codex の親セッションの文字化けしたレコード）、[@Besty0728](https://github.com/Besty0728)（Gemini 4 Argon の料金）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@maq233](https://github.com/maq233)、[@CR547](https://github.com/CR547)、[@zqbake](https://github.com/zqbake)、[@Hybangbang](https://github.com/Hybangbang)、[@zhang3776813](https://github.com/zhang3776813)、[@zhangyudi-01](https://github.com/zhangyudi-01)、[@zsp1029](https://github.com/zsp1029)、[@hulkbig](https://github.com/hulkbig)、[@tarnish233](https://github.com/tarnish233) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.13] - 2026-10-16

今回のリリースでは、Claude Desktop でも Claude Code や Codex と同じように、ページ上部で直接接続、ルーティング、集約の 3 つのモードを選べるようになりました。ルーティングモードではモデル一覧がルーティング先に合わせて変わり、集約モードでは複数のプロバイダーのモデルを同時に Desktop のモデル一覧に入れられます。Codex には「自動承認モデル」を追加しました。自動承認（Approve for me）をオンにしたサードパーティのプロバイダーで、ほとんどの中継にはないモデルをリクエストして 404 になることはなくなりました。集約モードでは、サブエージェントが使うモデルと推論強度を個別に指定することもできます。直接接続に戻す前には確認ダイアログを表示し、どのプロバイダーに接続するか、どのファイルを変更するかを明記するようになりました。GPT 系モデルのコンテキストウィンドウは一律 272K を上限とし、ウィンドウを大きく書きすぎたせいでなかなか圧縮されず、最後にアップストリームに拒否されることはなくなりました。Windows ポータブル版の更新ボタンは、対応するアーカイブを直接ダウンロードするようになりました。Claude Code の Haiku 枠でも 1M コンテキストを宣言できるようになり、モデル自体が 1M ウィンドウのプリセットは 1M が最初からオンになります。ほかにも、Codex の設定を保存するときに「duplicate key」と表示される問題、ルーティングモードで Codex のリモート圧縮が効かなくなる問題、fnm で多くのバージョンをインストールしているとモードの切り替えが数分間止まる問題、Windows 11 でウィンドウがフリーズする問題などを修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

**Claude Desktop：直接接続、ルーティング、集約から選べるようになりました。** これまで Claude Desktop では、直接接続にするかモデルマッピングを使うかをカードごとに決めており、マッピングのサービスを起動するかどうかも別のスイッチでした。現在は Claude Code、Codex、Gemini CLI、Grok Build と同じモードパネルを使い、ページ上部で選びます：

- **直接接続**：プロバイダーのアドレスと Key を Desktop の設定に直接書き込み、リクエストは CC Switch を経由しません。モデルマッピングが必要なカードは直接接続できず、先に「ルーティングを開始」するよう案内します。
- **ルーティング**：Desktop のリクエストはこのマシンの CC Switch を経由してルーティング先に転送され、モデル一覧はルーティング先のマッピング表にあるモデルに置き換わります。その後ルーティング先を切り替えたときは、モデル一覧が変わる場合にだけ Desktop の設定ファイルを書き換えます。
- **集約**：デフォルトのプロバイダーのモデルが先頭に並び、集約に加えたほかのプロバイダーのモデルが「プロバイダー / モデル」という名前で一緒に Desktop のモデル一覧に表示されます。選んだモデルはそのプロバイダーに送られ、最大 200 個までです。

Desktop は起動時にしか設定を読み込まないため、モードやルーティング先を変えたり、集約のメンバーを増減したりした後は、そのたびに Desktop を再起動しないと反映されません。画面でそれぞれ案内します。Desktop のルーティングにはフェイルオーバーはありません。CC Switch を終了しても Desktop の設定はそのまま残るので、ルーティングや集約を使い続けるには CC Switch を起動したままにしておく必要があります。これまでモデルマッピングのカードを使っていた場合は、アップグレード後に自動でルーティングモードになります。詳しくは末尾のアップグレードに関する注意をご覧ください。

**Codex：自動承認に別のモデルを使えるようになりました。** Codex で自動承認（Approve for me）をオンにすると、サンドボックスの権限昇格のたびに承認モデルが許可するかどうかを判断し、そのリクエストはメインの会話と同じプロバイダーに送られます。サードパーティのカードではこれまでこのモデルを選べませんでした。モデル一覧がないと、Codex はプロバイダーに公式の `codex-auto-review` をリクエストしますが、ほとんどの中継はこれを受け付けず、そのまま 404 になります。モデル一覧がある場合はメインモデル自身が承認していました（[#8015](https://github.com/farion1231/cc-switch/issues/8015)、[#5903](https://github.com/farion1231/cc-switch/issues/5903)、[#3855](https://github.com/farion1231/cc-switch/issues/3855)）。

- 直接接続とルーティング：Codex のカードに「自動承認モデル」を追加し、そのカードのモデル一覧から 1 つ選べるようにしました。公式のカードにはこの項目は表示されません。カードにモデル一覧がない場合は選択できず、その理由を表示します。
- 集約：集約タブの「集約設定」で選びます。集約内のほかのプロバイダーのモデルも選べるので、承認を別のプロバイダーに送れます。
- 変更後は Codex を再起動する必要があります。

**Codex の集約モード：サブエージェントに別のモデルを使えるようになりました。** これまで集約モードでは `[agents]` のサブエージェントのモデルを取り除いていたため、サブエージェントはメインモデルに従うしかありませんでした（[#8286](https://github.com/farion1231/cc-switch/issues/8286)）。現在は「Codex で集約を使いますか？」の確認ダイアログと、新しい「集約設定」のどちらでも「サブエージェントのモデル」と「サブエージェントの推論強度」を選べます。Codex を再起動しなくても、新しく開いた会話から反映されます。選んだモデルが集約に含まれなくなった場合（メンバーが削除された、またはそのプロバイダーがデフォルトになった場合）、サブエージェントは一時的にメインモデルに従い、再び追加すると自動で戻ります。

**Claude Code：Haiku 枠でも 1M を宣言できるようになりました。** これまで「モデルマッピング」で「1M 対応を宣言」にチェックできたのは Sonnet、Opus、Fable、サブエージェントの行だけでした。以前の Haiku モデルには 1M ウィンドウがなかったためです。いまでは Haiku 枠にサードパーティのモデルを指定することも多く、Claude Code は `claude-` で始まらないモデル名をすべて 200K ウィンドウとして扱うため、チェックしないと早めに圧縮されていました。現在はすべての行で 1M を宣言できます。ルーティングモードは影響を受けません。ルーティングで使う Haiku のエイリアスはもともと 1M として扱われます。

**プリセット：** TokenFactory、Modelflare を追加しました。

**Windows ポータブル版：更新ボタンでアーカイブを直接ダウンロードします。** ポータブル版はもともと起動時に更新を確認していましたが、「vX に更新」を押してもリリースページが開くだけで、数十個のファイルの中から対応するアーカイブを自分で探す必要がありました（[#8300](https://github.com/farion1231/cc-switch/issues/8300)）。現在は、使っているアーキテクチャ（x64 / ARM64）に対応するポータブル版のアーカイブを直接ダウンロードします。展開して元の `cc-switch.exe` を上書きするだけで済みます。設定とデータはユーザーディレクトリの `.cc-switch` に保存されているので、上書きしても失われません。ウイルス対策ソフトにブロックされるのを避けるため、CC Switch が自分で自分のプログラムファイルを置き換えることはしません。

### 改善

**直接接続に戻す前に確認するようになりました。** ルーティングや集約に入るときはもともと確認ダイアログがありましたが、直接接続に戻すときはクリックするとすぐに反映され、見落としやすい「元に戻す」が通知に出るだけでした。現在は「直接接続に戻す」ボタン、カードの「直接接続に戻して使う」、ルーティングのサービスが停止したときの通知のいずれからも、まず確認ダイアログを表示し、クライアントがどのプロバイダーに直接接続するか、どのファイルのアドレスとキーが元に戻されるかを明記します。ルーティングから戻すときはルーティング先、フェイルオーバーのキューと設定がすべて保持されることを、集約から戻すときはどのモデルが `/model` から消えるかを説明します。エラーは確認ダイアログの中に直接表示し、「元に戻す」はなくしました。

**Codex：「集約モードでサブエージェントにクラシックツールを使う」がデフォルトでオンになりました。** メインエージェントとサブエージェントが別のプロバイダーにあると、Codex の新しいサブエージェントツールはタスクを暗号化し、メインエージェント側のプロバイダーしか復号できないため、サブエージェントにタスクが届きません（[#8253](https://github.com/farion1231/cc-switch/issues/8253)）。このスイッチを設定ページから「集約設定」に移し、デフォルトでオンにしました。

**GPT モデルのコンテキストウィンドウの上限を 272K にしました。** models.dev では GPT-5.6、GPT-6 系列のウィンドウは OpenAI API の 105 万と書かれていますが、多くの中継は ChatGPT のサブスクリプションを使って転送しており、サブスクリプションの上限は 272K です。CC Switch はアドレスからどちらなのかを見分けられません。ウィンドウを大きく書きすぎると、クライアントはアップストリームがリクエストを拒否するまでずっと圧縮せず、そのターンはそのまま失敗します。小さく書いた場合は少し早めに圧縮されるだけです。現在は、プロバイダーを追加するときに自動補完する GPT のウィンドウは一律 272K を超えず、Hermes、OpenClaw、OpenCode、Pi、Codex のプリセットにある GPT のウィンドウもあわせて引き下げました。Claude Code で ChatGPT のサブスクリプションを使う「Codex」プリセットは 372K から 272K に変更しました。272K より小さいウィンドウは変わりません。

**モデル自体が 1M ウィンドウのプリセットは、1M が最初からオンになりました。** Claude Code は認識できないモデル名を 200K ウィンドウとして扱います。GLM-5.3、Kimi K3、DeepSeek V4、Qwen3.8、MiniMax-M3、MiMo、LongCat などの 1M モデルを使う 23 個のプリセットはこれを宣言しておらず、直接接続では 200K 前後で自動圧縮が始まっていました。現在はこれらのプリセットで 1M モデルを使う枠に「1M 対応を宣言」が最初からチェックされています。Kimi For Coding は意図的に 256K の圧縮ウィンドウのままです。Claude Desktop でも、同じモデルを使う 12 個のプリセットと、Claude Sonnet 5・Opus 5 を中継する 50 個のプリセットがモデル一覧で 1M を宣言するようになりました。Claude Haiku 4.x のウィンドウは 200K しかなく、一部のプリセットで誤って 1M と表示されていたのを修正しました。

### 修正

- **Codex の設定を保存するときに「duplicate key custom in table model_providers」と表示されていた問題**（[#8271](https://github.com/farion1231/cc-switch/issues/8271)）。`config.toml` のプロバイダーのテーブルヘッダーに引用符が付いている（`[model_providers."custom"]`）と認識できず、保存時に同じ名前のテーブルをもう 1 つ追加していました。現在は二重引用符、単一引用符、空白を含む書き方のいずれも認識できます。
- **ルーティングまたは集約モードで、Codex のリモート圧縮が効かなくなっていた問題**（[#8338](https://github.com/farion1231/cc-switch/issues/8338)）。ルーティングや集約に入ったとき、現在のプロバイダーを保存したとき、または CC Switch を再起動した後に、プロバイダーで有効にしていたリモート圧縮の設定が失われ、Codex がローカルの要約による圧縮を使うようになり、検索履歴を含むセッションで `response protection is unavailable` が出ることがありました。現在はルーティング先の圧縮設定を保持します。
- **ルーティングで OpenAI Chat のアップストリームに変換しているとき、応答の終了後にさらにエラーを受け取ることがあった問題**（[#8281](https://github.com/farion1231/cc-switch/pull/8281)）。アップストリームが `[DONE]` を送り終えてから接続を切ると、CC Switch は正常に終了した後にさらにエラーを送るか、その後の内容を転送し続けていました。現在は `[DONE]` を受け取った時点で終了します。
- **OpenCode のセッションの所要時間が常に 0 で、速度の列が空だった問題**（[#6326](https://github.com/farion1231/cc-switch/issues/6326)）。現在は各メッセージの開始時刻と完了時刻から所要時間を計算し、推定速度を表示できます。
- **Codex の分岐した会話で、ページ送り後の使用量がいつまでも計上されなかった問題**（[#8161](https://github.com/farion1231/cc-switch/issues/8161)）。分岐した会話のページ送りで生成される続きのファイルが、新しく派生したサブセッションとして扱われ、親セッションがその時点まで書き込むのをずっと待っていました。現在はそれが分岐した会話自身の続きであることを認識します。
- **fnm で多くの Node バージョンをインストールしていると、モードの切り替えが数分間止まっていた問題**（[#8313](https://github.com/farion1231/cc-switch/issues/8313)）。コマンドラインツールを探すときの重複除去の処理がパス数の 2 乗に比例して重くなり、fnm の multishell ディレクトリが増えるととても遅くなっていました。現在はパスが多くても数十ミリ秒で済みます。
- **Windows 11 でウィンドウがフリーズし、メインスレッドが高負荷のままになっていた問題**（[#8321](https://github.com/farion1231/cc-switch/issues/8321)、[#8324](https://github.com/farion1231/cc-switch/issues/8324)）。原因は WebView2 がネイティブのドラッグ領域を処理するところにありました。Windows ではネイティブのドラッグ領域を使わないようにし、ドラッグとダブルクリックでの最大化はアプリ自身の処理に切り替えました。タイトルバーの使い方は変わりません。
- **Claude Code の集約モードで、Haiku 枠のウィンドウが 200K しかなかった問題**。集約モードは Haiku 枠の 1M 宣言を外しており、集約モデルの名前は `claude-` で始まらないため、Claude Code は 200K として扱っていました。現在は Haiku 枠もほかの枠と同じく 1M 宣言を保持します。
- **Codex の集約モードでデフォルトのプロバイダーを変更するとき、プレビューで元のデフォルトのプロバイダーのモデルが 0 個と数えられていた問題**。デフォルトのプロバイダー自体は集約モデルを公開しませんが、デフォルトから外れるとそのモデルはすべて集約に加わります。現在のプレビューでは、外れた後の数を表示します。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

- 現在モデルマッピングのカードを使っている Claude Desktop は、初回起動時に自動でルーティングモードに切り替わってそのカードにルーティングし、直接接続側のプロバイダーは公式に変わります。Claude Desktop を再起動すると反映されます。
- Codex の「集約モードでサブエージェントにクラシックツールを使う」はデフォルトでオンになり、以前オフにしていた設定は引き継がれません。オフにしたい場合は「集約設定」でもう一度オフにしてください。
- GPT のウィンドウの上限は、新しく追加するプロバイダーと新しく補完するモデルのパラメーターにだけ影響します。追加済みのカードは元のウィンドウのままです。
- 自動承認モデルを変更した後は Codex を再起動してください。
- 1M に関するプリセットの変更は、新しく追加するプロバイダーにだけ反映されます。追加済みのカードは「モデルマッピング」で「1M 対応を宣言」に自分でチェックできます。

---

### 謝辞

[@HEOJUNFO](https://github.com/HEOJUNFO)（Codex の引用符付きのプロバイダーのテーブルヘッダー）、[@zqtqzy](https://github.com/zqtqzy)（ルーティングモードでの Codex のリモート圧縮）、[@xue-ding-e](https://github.com/xue-ding-e)（Chat ストリームを `[DONE]` で終了）、[@zhengkaics](https://github.com/zhengkaics) と [@SailingLoong](https://github.com/SailingLoong)（OpenCode のセッションの所要時間）、[@Lingbou](https://github.com/Lingbou)（Codex の分岐した会話のページ送りの使用量）、[@hulkbig](https://github.com/hulkbig)（fnm のパスの重複除去）、[@funkpopo](https://github.com/funkpopo)（Windows のウィンドウのフリーズ）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@zhangchuanqiang-cloud](https://github.com/zhangchuanqiang-cloud)、[@SRQuan](https://github.com/SRQuan)、[@vvvss7992](https://github.com/vvvss7992)、[@obsidian0215](https://github.com/obsidian0215)、[@wangding0610](https://github.com/wangding0610)、[@XinwangTao](https://github.com/XinwangTao)、[@RRRRSH](https://github.com/RRRRSH)、[@YwaQ96](https://github.com/YwaQ96)、[@Tison6](https://github.com/Tison6)、[@haveqqq](https://github.com/haveqqq)、[@cc10143](https://github.com/cc10143)、[@KDB-Wind](https://github.com/KDB-Wind) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.12] - 2026-10-14

今回のリリースでは、「アプリ」ページでコーディングツールのインストール、アップグレード、アンインストール、インストールの競合の検出まで、ひととおり管理できるようになりました。同じツールが複数の場所にインストールされている場合、不要なほうを選んでアンインストールでき、競合を CC Switch の中で解消できます。アップグレードの前に Node のバージョンを確認し、新しいバージョンがより新しい Node を必要とする場合は、失敗するとわかっているアップグレードボタンを表示しなくなりました。Grok Build の新しいインストール方法でもアンインストールできるようになりました。また「ローカル」グループを追加し、このマシンで動いている Ollama、LM Studio、llama.cpp、vLLM を直接追加できるようになったほか、Ollama Cloud、Groq、Hugging Face、Vercel AI Gateway など 14 のクラウドプラットフォームのプリセットも追加しました。セッションログのバックグラウンドスキャンは 60 秒ごとから 10 分ごとに変わり、普段のリソース消費が減りました。使用量ページを開いているときは選んだ間隔でスキャンするため、新しい使用量はむしろ早く表示されます。インターフェースにトルコ語（コミュニティ翻訳）を追加し、システムの言語がサポート対象外の場合は初回起動時に英語を使うようになりました。ほかにも、クラウド同期での Skills の復元に一度失敗するとそれ以降ずっと復元できなくなる問題や、Claude Code がルーティング経由で Responses のアップストリームに接続したときに応答の終了後にエラーが出る問題などを修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

**「アプリ」ページで、インストール、アップグレード、アンインストール、インストールの競合の検出がそろいました。** v4.0.11 でアンインストールを追加したのに続き、このバージョンで残りの部分を補いました。ひとつのツールが複数の場所にインストールされている場合、「インストールを診断」がそれぞれを一覧表示し、コマンドラインで実際に使われる「既定」のものに印を付けます。アンインストール時にそのうちどれでも選べるようになったので、使いたいものを残し、競合を CC Switch の中で直接解消できます。アップグレードの前に Node のバージョンを照合し、インストールできない、またはインストールしても動かないアップグレードを提示しなくなりました。

**アンインストール時に、どのインストールをアンインストールするか選べるようになりました。** これまで確認ダイアログでは現在使われている 1 つしか選べませんでしたが、複数インストールしているユーザーがアンインストールしたいのは、別のほうであることがよくありました。また、インストールが複数あってどれが既定か判別できないと、アンインストールはそのまま失敗していました。現在は確認ダイアログに、検出したすべてのインストールをインストール元、パス、バージョン、「既定」の印とともに一覧表示します。アンインストールできるのが 1 つだけならそれを自動で選択し、2 つ以上あるときはあらかじめ選択しません。自動でアンインストールできないものは理由を表示し、選べないようにします。実行前に選んだパスでもう一度確認し、プレビューと一致しなければ実行しません。

- Grok Build 0.2.112 以降のインストール方法（`~/.grok/bin/grok-<version>`）に対応しました。これまでは「自動でアンインストールできません」と表示されていました。アンインストールではこのインストールのプログラムファイルをすべて削除しますが、削除するのはファイルだけでディレクトリは削除せず、`config.toml` とセッションは残ります。
- 公式スクリプトでインストールしたツールをアンインストールするとき、同じプログラムを指す起動リンク（例：`~/.local/bin/grok`）も一緒に削除し、使えないコマンドが残らないようにしました。
- 公式のインストールがあり、さらに `~/.grok/config.toml` で npm による更新を設定している場合、npm のほうは `grok update` によって再びインストールされます。確認ダイアログでこの点をお知らせします。
- Windows で Hermes をアンインストールするとき、実行中の Python がロックされてファイルが残る可能性があることを確認ダイアログで案内します。アンインストールコマンドは成功したのに、その後の状態確認に失敗した場合は「アンインストールコマンドが完了しました。結果を確認してください」と表示するようになり、アンインストールの失敗と誤って表示することはなくなりました。

**アップグレード前に Node のバージョンを確認します。** OpenClaw 2026.9.3 以降は Node 24.16 以上が必要で、古い Node ではアップグレードが必ず失敗するのに、「アプリ」ページにはアップグレードボタンが表示されたままでした。独自のチェックを持たない npm パッケージはさらに厄介で、npm は警告を出すだけでインストールしてしまい、インストール後に動きません。現在は新しいバージョンを見つけると、まずそのバージョンが必要とする Node のバージョンを読み取り、そのインストールが実際に使っている Node と比較します。条件を満たさない場合、その行には先に Node をアップグレードする必要があると表示し、アップグレードボタンは表示せず、「すべて更新」でもスキップします。アップグレードの実行前にももう一度確認します。判別できないバージョン指定や確認の失敗でアップグレードを止めることはなく、ネイティブのプログラム・Homebrew・Bun のインストールと WSL 内のインストールはそもそも確認しません。

**「アプリ」ページの表示が整いました。** アンインストールは各行の赤いボタンから、行末の「…」メニューに移しました。ヘッダーと各行で同じ列幅を使うようにし、バージョン列がそろいました。バージョンの読み込み、更新の検出、更新の確認の間に、ヘッダーや各列が左右に動くこともなくなりました（[#8293](https://github.com/farion1231/cc-switch/pull/8293)）。非表示にしたアプリの説明をよりはっきり書き直しました。表示しないだけで、プロバイダーや MCP などの設定は残っており、そのアプリ自身の設定ファイルも変更されません。

**ローカル推論サービス：Ollama、LM Studio、llama.cpp、vLLM。** プロバイダーを追加するときの「クラウド事業者」の後ろに「ローカル」グループが加わりました。中身はこのマシンの推論サービスに接続するプリセットで、デフォルトのアドレスは各サービスの既定のポート（Ollama 11434、LM Studio 1234、llama.cpp 9931、vLLM 8000）です。llama.cpp の旧バージョン、Homebrew、Docker でよく使われる 8080 ポートは予備のアドレスとして入っています。これらのサービスはデフォルトでは Key を検証しないため、プリセットには各サービスのドキュメントで使われているプレースホルダーの値を入れています。使う前にサービスを起動し、モデルをダウンロードしておく必要があります。プリセットのデフォルトのモデルは手元にあるモデルに変更でき、「モデル一覧を取得」を押してサービスから読み込むこともできます。コンテキストウィンドウは、サービスを起動したときに設定した長さが基準になります。

- Claude Code と Codex はローカルサービスの Anthropic Messages と Responses のインターフェースに直接接続し、Claude Desktop はルーティング経由で接続します。OpenCode、OpenClaw、Hermes、Pi では、それぞれの組み込みプロバイダーの状況に応じて提供します（アプリに組み込まれているものは重複して追加しません）。
- このマシンのアドレス（localhost、127.0.0.1 など）宛てのリクエストは、CC Switch で設定したプロキシやシステムプロキシを経由しなくなりました。これまではプロキシを設定していると、ルーティングの転送、速度テスト、モデル一覧の取得といったリクエストがプロキシに送られ、ローカルサービスに接続できませんでした。

**プリセット：** Ollama Cloud、Baseten、Meta Model API、DeepInfra、Vercel AI Gateway、Nebius Token Factory、Groq、SambaNova、DigitalOcean、Hugging Face、Microsoft Foundry、Fireworks AI、Mistral AI、Cloudflare AI Gateway を追加しました。OpenCode に SiliconFlow の中国版とグローバル版を追加しました（[#4500](https://github.com/farion1231/cc-switch/issues/4500)）。StreamLake に Codex のプリセットを追加し、すべての StreamLake プリセットを公開の KAT-Coder エンドポイントに切り替えたため、エンドポイント ID を自分で作成する必要はなくなりました。

### 改善

**セッションログのスキャン：バックグラウンドの負荷が減り、使用量ページへの反映が早くなりました。** これまでは必要かどうかにかかわらず、バックグラウンドで 60 秒ごとにセッションログをスキャンしていたため、CC Switch を長時間開いていると、その分のディスク読み込みと CPU を消費し続けていました。一方、使用量ページの「自動更新間隔」はデータベースを読み直すだけで、セッションの使用量は結局この 60 秒を待つ必要があり、5 秒を選んでも意味がありませんでした（[#8301](https://github.com/farion1231/cc-switch/pull/8301)）。現在、この設定は「セッションログのスキャン間隔」に名前が変わりました。使用量ページを開くとすぐに 1 回スキャンし、ウィンドウが再び表示されたときにももう 1 回スキャンし、その後は選んだ間隔（5、10、30、60 秒、デフォルト 60 秒）でスキャンします。バックグラウンドのスキャンは 10 分ごとになり、取りこぼしを防ぐためだけのものになったので、普段のバックグラウンドの消費は大きく減りました。「オフ」の選択肢はなくなり、「セッションログを自動スキャン」をオフにしているときはこの設定を表示しません。ルーティング経由の使用量はもともとリアルタイムで記録されているため、影響はありません。

**プロバイダーの検索ボックスが、カードを隠したり押し下げたりしなくなりました。** 検索ボックスはこれまでリストの上に浮かんで表示され、最初のカードの編集ボタンやその他の操作ボタンを隠していました（[#8100](https://github.com/farion1231/cc-switch/issues/8100)）。現在はカードのすぐ上の行の右端に置かれます。Claude Code、Codex、Gemini CLI、Grok Build ではモードの行、ほかのアプリでは「追加済み」の見出しの行です。検索を開いても、カードが隠れることも、下に押し下げられることもありません。

**インターフェースの言語。** コミュニティ翻訳によるトルコ語を追加しました。まだ翻訳されていない文言は英語で表示されます（[#8208](https://github.com/farion1231/cc-switch/pull/8208)）。初回起動時、システムの言語がインターフェースでサポートしていない言語（ドイツ語、フランス語、韓国語など）の場合、インターフェースとトレイは英語を使うようになり、デフォルトで簡体字中国語になることはなくなりました。すでに選んだ言語には影響しません。

### 修正

- **クラウド同期で Skills の復元に一度失敗すると、それ以降ずっと復元できなくなっていた問題**（[#8153](https://github.com/farion1231/cc-switch/issues/8153)）。Windows でクラウド同期のダウンロード中にファイルが使用中（os error 5）だと `skills.bak` が残り、その後は復元のたびにその処理で失敗していました。現在は復元時にクラウドの Skills を別のディレクトリにまるごとコピーしてから全体を置き換え、`skills.bak` を再利用しなくなりました。置き換えとロールバックの両方に失敗した場合は、元の完全なコピーを残し、その場所をエラーメッセージに示します。
- **Claude Code がルーティング経由で OpenAI Responses のアップストリームに接続しているとき、応答が終わった後にエラーを受け取っていた問題**（[#8138](https://github.com/farion1231/cc-switch/pull/8138)）。アップストリームが終了イベントを送り終えてから接続を切ると、CC Switch は正常に終了した後にさらにストリームエラーを送っていたため、クライアントが完全な応答を失敗として扱うことがありました。現在は終了後の接続エラーは転送しません。
- **MCP、プロンプト、料金の編集ページでサイドバーの現在のページをもう一度クリックすると、「未保存の変更があります」による保護が失われていた問題**（[#7900](https://github.com/farion1231/cc-switch/pull/7900)）。これまでは変更を破棄するかの確認が表示され、確認した後も編集ページは開いたままでしたが、その後ページを離れても警告が出なくなり、変更がそのまま失われていました。現在は現在のページをクリックしても何も起きません。
- **アップストリームが空のエラー内容を返したとき、エラーメッセージの末尾にコロンだけが残っていた問題**（[#6910](https://github.com/farion1231/cc-switch/pull/6910)）。CC Switch がアップストリームの説明を握りつぶしたように見えていました。現在は「アップストリームからエラー内容が返されませんでした」と明記します。
- **Pi のセッション履歴の速度が常に「—」と表示されていた問題**（[#8278](https://github.com/farion1231/cc-switch/pull/8278)）。Pi のセッションを取り込むとき、所要時間を常に 0 として記録していました。現在は各応答のリクエスト開始時刻と書き込み時刻から所要時間を推定し、条件を満たすレコードでは推定速度を表示できます。
- **Pi の設定ディレクトリが WSL を指しているとき、書き込みのたびに WSL が対応していないシステムコールをまず試していた問題**（[#8245](https://github.com/farion1231/cc-switch/issues/8245)）。Skills の有効化や AGENTS.md の保存では、WSL のパスで使える書き込み方法を直接使うようになりました。自動モードでの Skills の同期はコピーになり、手動でシンボリックリンクを選んでいる場合は引き続きはっきりとエラーを表示します。
- **Windows で自動更新による再起動後、OpenCode や Codex に組み込まれたモデル一覧を読み込むときに、まだツールが見つからないことがあった問題**（[#8262](https://github.com/farion1231/cc-switch/pull/8262)）。v4.0.11 でインストールとアップグレードを修正しましたが、今回は補った PATH をこの 2 か所でも使うようにしました。PATH 内の `%PNPM_HOME%` のような変数参照も、ユーザーとシステムの環境変数に従って展開します。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

- 使用量ページを開いていないとき、バックグラウンドでのセッションログのスキャンは 10 分ごと（以前は 60 秒）になるため、ルーティングを経由しない使用量は統計に反映されるまで最大 10 分遅れます。使用量ページを開くとすぐにスキャンします。以前「オフ」を選んでいた場合は 60 秒になります。
- Pi の速度の推定は、アップグレード後に新しく取り込んだレコードにだけ適用されます。取り込み済みのレコードは引き続き「—」と表示されます。
- 新しいプリセットと StreamLake の変更は、新しく追加するプロバイダーにだけ影響します。追加済みの StreamLake プロバイダーは引き続き元のエンドポイント ID を使います。
- Claude Desktop でローカルのプリセットを選ぶと、フォームの Key が空になるため、プレースホルダーの値を手動で入力してください。Ollama は `ollama`、LM Studio は `lmstudio`、llama.cpp は `no-key`、vLLM は `dummy` です。サービスの起動時に Key を設定した場合は、設定した値を入力してください。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（使用量ページのセッションスキャン間隔、「アプリ」ページの列の整列、アンインストール時の通知と Windows の PATH のフォローアップ、Pi のセッション速度の推定）、[@xue-ding-e](https://github.com/xue-ding-e)（Skills の復元失敗、Responses の応答終了後のストリームエラー、検索ボックスがカードを隠す問題）、[@alkank](https://github.com/alkank)（トルコ語のインターフェースとトレイ）、[@AristurtleHu](https://github.com/AristurtleHu)（Pi の設定ディレクトリが WSL にあるときの書き込み）、[@Owlbay](https://github.com/Owlbay)（未保存の変更の保護）、[@loulanyue](https://github.com/loulanyue)（アップストリームの空のエラー内容）、[@xwil1](https://github.com/xwil1)（OpenCode の SiliconFlow プリセット）、[@Lingbou](https://github.com/Lingbou)（Windows CI のテストのタイムアウト）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@HessianZ](https://github.com/HessianZ)、[@bubblevv](https://github.com/bubblevv)、[@JimMoen](https://github.com/JimMoen)、[@chufeng](https://github.com/chufeng)、[@Wikian233](https://github.com/Wikian233) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.11] - 2026-10-13

今回のリリースでは、アプリにアンインストール機能を追加し、「アプリ」ページでコーディングツールのインストール、更新、アンインストールができるようになりました。アンインストール前の確認ダイアログには、アンインストールするインストール先のパスと実行するコマンドが表示されます。アンインストールするのはインストール元を確認できるものだけで、設定とセッションのデータはすべて残ります。メニューには、インストール方法ごとの手動アンインストールコマンドもあります。プラン型のプロバイダー（Kimi、智譜、MiniMax など）を追加すると、Claude Code だけでなくすべてのアプリでプラン枠のクエリがデフォルトで有効になります。ワンクリックインポートのリンクも同様です。Codex の使用量統計では 2 つの問題を修正しました。フォークしたセッションを毎分まるごと読み直すことはなくなり、Codex デスクトップ版の長いセッションでページが切り替わった後に分岐したサブエージェントの使用量も集計できるようになりました。また、Windows で CC Switch の自動更新による再起動後にツールのインストールやアップグレードで npm が見つからない問題、フルスクリーンのページを開くときのちらつき、Skills と MCP の一括切り替えがすべて失敗しても成功と表示される問題なども修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

**「アプリ」ページで、インストール済みのツールをアンインストールできるようになりました。** インストール済みの各ツールの横に「アンインストール」ボタンを追加しました。押すとまず現在使われているのがどのインストールかを調べ、アンインストールするインストール先のパスと実行するコマンドを確認ダイアログに表示し、確認してから実行します。実行の直前にもう一度確認し、インストールの状況が変わっていれば実行しません。アンインストールするのは、インストール元を確認できるものだけです。

- npm でグローバルにインストールしたもの（パッケージ名とインストールプレフィックスを照合します）。
- Homebrew でインストールした Claude Code、Codex（cask）と Gemini CLI、OpenCode（formula）。ほかの Homebrew パッケージには一切触れません。
- 公式インストールスクリプトでインストールした Claude Code、Codex、Grok Build、OpenCode。現在使われている実行ファイルとその起動エントリーだけを削除し、ディレクトリは削除しません。Claude Code のほかの旧バージョンは残ります。
- Hermes は自身の `hermes uninstall --yes` を呼び出します。OpenClaw はまず公式コマンドで Gateway サービスをアンインストールし、成功してから CLI をアンインストールします。
- Windows で WSL 内にインストールしたツールは、対応するディストリビューション内でアンインストールします。バージョン検出と同じシェルを使うため、nvm などでインストールしたツールも見つけられます。

設定とセッションのデータはすべて残ります。インストールが複数ある場合は、現在使われている 1 つだけをアンインストールし、ほかは残します。インストール元を判別できないものは自動ではアンインストールせず、手動のコマンドを使うよう案内します。「アプリ」ページのメニューに「手動アンインストールコマンド」を追加しました。インストール方法（npm、pnpm、Bun、Homebrew など）と実行環境ごとに各ツールのアンインストールコマンドを一覧表示し、コピーしてターミナルで実行できます。

**プリセット：** StreamLake 中国版、AIComing、SoruxGPT Coding Plan、GrooRoute Pro を追加しました。StreamLake グローバル版の OpenCode、OpenClaw、Pi のプリセットのアドレスを修正しました。AIGoCode は新しいドメインに移行しました。

### 改善

**プラン枠のクエリが、すべてのアプリでデフォルトで有効になりました。** アドレスがプランに該当するプロバイダー（Kimi、智譜、MiniMax、Volcengine、OpenCode Go、Command Code）を追加したとき、これまでプラン枠のクエリがデフォルトで有効になるのは Claude Code だけで、Codex、OpenCode、Pi、Hermes などのアプリではもう一度手動で有効にする必要がありました。現在はすべてのアプリでデフォルトで有効になります。ワンクリックインポートのリンクも同様で、リンクに使用量クエリスクリプトがなく、アドレスがプランに該当する場合は、インポート後にデフォルトで有効になり、確認ダイアログに「プラン枠：Kimi For Coding」のようにプラン名が表示されます。リンクに `usageEnabled=false` と書かれていれば引き続きオフです。ZenMux は引き続き Claude Code でのみデフォルトで有効です。追加済みのプロバイダーには影響しません。

**フルスクリーンのページがフェードイン・フェードアウトしなくなりました。** v4.0.10 ではプロバイダーの追加・編集ページのフェードイン・フェードアウトをなくしましたが、「価格設定を追加」「利用状況を設定」「API エンドポイント管理」、統合プロバイダー、ワークスペースのファイルなどのページは、Windows で開くときにまだ一瞬ちらついていました。現在はすべてのフルスクリーンページでフェードイン・フェードアウトをしなくなり、macOS と Linux でも同じです。アカウントのページが右からスライドインするアニメーションは残しています。ワークスペースのファイルとデイリーメモリーは、内容を読み込み終えてから編集ページを開くようになり、先に読み込み中の画面が一瞬表示されることはなくなりました。

### 修正

- **Windows で CC Switch の自動更新による再起動後、ツールのインストールやアップグレードで npm が見つからなかった問題**（[#8171](https://github.com/farion1231/cc-switch/issues/8171)）。インストーラーによる更新後に自動で再起動した CC Switch は、ユーザーの完全な PATH を取得できていませんでした。バージョン検出ではこれまでもレジストリから PATH を補っていたため、ツールはインストール済みと表示されていましたが、インストールやアップグレードのコマンドの実行には欠けたままの PATH を使っていたため、npm が見つかりませんでした。現在はコマンドの実行時にも補った PATH を使います。アンインストールも同様です。
- **Codex でフォークしたセッションが、毎分まるごと読み直されていた問題**（[#8217](https://github.com/farion1231/cc-switch/issues/8217)、[#8209](https://github.com/farion1231/cc-switch/issues/8209)）。サブエージェントのセッションや、「新しいチャットに分岐」や巻き戻しで生じたフォークセッションは、親セッションがまだフォークの時点まで書き込まれていない場合、使用量の取り込みでいったんスキップし、後で再試行します。v3.18 以降、60 秒ごとの同期のたびにこれらのセッションをまるごと読み直し、ログに警告を 1 件書き込んでいました。フォークセッションが多いユーザーでは累計の読み込み量が数 TB に達し、ログもすぐにローテーションの上限まで膨らんでいました。現在は子セッションと親セッションのファイルの状態を記録し、ファイルが変わっていなければそのままスキップし、変わったときにだけ再試行します。課金のルールは変わりません。親セッションがフォークの時点まで書き込まれないままのセッション（長く放置した後にフォークした場合など）の使用量は引き続き計上されません。この扱いはまだ議論中です（[#5687](https://github.com/farion1231/cc-switch/issues/5687)）。
- **Codex デスクトップ版の長いセッションでページが切り替わった後、分岐したサブエージェントの使用量がすべて失われていた問題**（[#7084](https://github.com/farion1231/cc-switch/issues/7084)、[#8210](https://github.com/farion1231/cc-switch/issues/8210)）。Codex デスクトップ版は長いセッションをページに分けて保存し、最初のページがいっぱいになると新しいファイルに続きを書きます。CC Switch はこれまで最初のページしか見つけられず、ページが切り替わった後に分岐したサブエージェントはずっと「親セッションがまだフォークの時点まで書き込まれていない」と判定され、使用量は v3.20.1 から集計されていませんでした。現在は同じセッションの各ページを順番につなげてから判定します。これらのサブエージェントのセッションはこれまで取り込まれていなかったため、セッションファイルが残っていれば、アップグレード後の次の同期で自動的に補完されます。フォークしたスレッド自体のページが切り替わった後の続きのページはまだ集計できず、今後のバージョンで対応します（[#8161](https://github.com/farion1231/cc-switch/issues/8161)）。
- **Skills と MCP の一括有効化・無効化がすべて失敗しても、成功と表示されていた問題。** 現在はすべて失敗したときに赤いエラー通知を、一部が失敗したときに警告を表示します。元に戻す操作も実際の結果に応じて通知し、常に「元に戻しました」と表示することはなくなりました。
- **ワークスペースエディターが、前のファイルの内容を現在のファイルに保存してしまうことがあった問題。** あるファイルを開いて閉じ、続けて別のファイルを開いたとき、後者の読み込みに失敗すると、編集ページは新しいファイル名のまま前のファイルの内容を表示し続け、ここで保存を押すと新しいファイルが上書きされていました。現在は読み込みに失敗するとファイル一覧に戻ります。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

- Codex のサブエージェントの使用量の補完は、アップグレード後の次の同期で自動的に行われます。対象は、これまで親セッションのページ分割のためにスキップされ続けていた子セッションだけで、取り込み済みの使用量が重複して計上されることはありません。
- プラン枠のデフォルト有効化は、新しく追加またはインポートするプロバイダーにだけ影響します。既存のプロバイダーで有効にするには、カードの「利用状況を設定」を押して Token Plan テンプレートを選んでください。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（「アプリ」ページのアンインストール、Windows の自動更新後に npm が見つからない問題）、[@NestorRay](https://github.com/NestorRay)（フルスクリーンページのちらつき、ワークスペースエディターの読み込み）、[@Carl723000](https://github.com/Carl723000)（Codex のフォークセッションが毎分読み直される問題）、[@Lingbou](https://github.com/Lingbou)（Codex のページ分割されたセッションの結合。読み直しの警告によるログの氾濫とページのインデックスの欠落も報告）、[@jgwy](https://github.com/jgwy)（ページ分割されたセッションの結合を最初に報告し、実装）、[@xue-ding-e](https://github.com/xue-ding-e)（Skills の一括切り替えが失敗したときの通知）、[@mozzie49](https://github.com/mozzie49)（一括操作を元に戻したときの結果の通知）の貢献に感謝します。

問題の報告、再現情報や修正のアイデアの提供に協力してくださった [@andyyxw](https://github.com/andyyxw)、[@syanle](https://github.com/syanle)、[@a790798959-hub](https://github.com/a790798959-hub)、[@imsquner](https://github.com/imsquner)、[@loulanyue](https://github.com/loulanyue)、[@YiMore7](https://github.com/YiMore7) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.10] - 2026-10-13

#### 4.0 正式版の 6 回目の修正リリース

今回の中心はワンクリックインポートのリンク（`ccswitch://` ディープリンク）です。CC Switch が起動していないときにリンクを押しても失われなくなりました。リンクで API の形式を宣言したり、Pi のプロバイダーをインポートしたり、サイト自身のアイコンを付けたりできます。Codex と Grok Build のリンクはプロバイダー独自の設定を保ち、固定のテンプレートに置き換えられなくなりました。確認ダイアログでは、インポート後すぐに切り替えるかどうかを選べます。あわせて、中国語・英語・日本語のサイト運営者向け連携ガイドと、オンラインのリンク生成ツールを公開しました。プロバイダーのアイコンにはローカルの画像をアップロードできるようになり、「マイアイコン」に保存すればすべてのプロバイダーで選べます。使用量ページには最初のトークンまでの時間を追加し、ルーティングを使っていなくてもセッションログから推定します。また、ルーティングモードで Claude Code の haiku 階層のリクエストが、思考を必須とする上流に拒否される問題、v3.20 以前に公式アカウントでルーティングを使ったときに残った Codex のセッションが開けない問題、Grok Build でサードパーティのプロバイダーを使うとセッションのタイトルを生成できない問題などを修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### ワンクリックインポートのリンク

#### ユーザーから見た変化

- **CC Switch が起動していないときにリンクを押しても、失われなくなりました。** これまで Windows と Linux では、CC Switch を起動していない状態でワンクリックインポートのリンクを押すと、アプリは起動するもののインポートの確認ダイアログが表示されませんでした。軽量モードでウィンドウを作り直したときにも失われていました。macOS では同じリンクで確認ダイアログが 2 回表示されていました。現在はリンクをいったん保存し、確認ダイアログが表示されて初めて処理済みとします。途中で中断されても失われず、後から届いた古いリンクが新しいリンクを上書きすることもありません。
- **確認ダイアログで、インポート後すぐに切り替えるかどうかを選べるようになりました。** プロバイダーのリンクの確認ダイアログに「インポート後にこのプロバイダーへ切り替える」スイッチを追加しました。デフォルトはオフで、オンにすると、クライアントのリクエストの送り先がリンクに書かれたアドレスに変わることが表示されます。OpenCode、OpenClaw、Hermes、MiniMax Code のような共存型アプリでは「インポート後に OpenCode の設定へ追加する」のようなスイッチ、Pi では「インポート後に Pi で有効にする」で、この 2 種類はデフォルトでオンです。プロンプトは「インポート後に有効にする」です。リンクの `enabled` が決めるのはスイッチの初期状態だけです。スイッチをオフにするとプロバイダーを保存するだけで、クライアントの設定は変更しません。そのアプリで最初のプロバイダーであっても同じです。
- **使用量クエリスクリプト付きのリンクは、インポート後に使用量クエリがデフォルトで有効になります。** サイト運営者がリンクにスクリプトを付けるのは、インポートしてすぐに残高を見てほしいからですが、これまではさらに手動で有効にする必要がありました。リンクに `usageEnabled=false` と書かれていれば引き続きオフです。スクリプトのないリンクはこれまでと同じです。スクリプトはサンドボックスで実行され、プロバイダーのアドレスと同一オリジンの HTTPS に 1 回だけリクエストを送れます。確認ダイアログには、これまでどおりスクリプトの内容がすべて表示されます。
- **Codex のリンクで、プロバイダー独自の設定を保つようになりました。** リンクに完全な `config.toml` が含まれている場合、これまでは Key、アドレス、モデルだけを取り出して固定のテンプレートに当てはめていたため、プロバイダーの認証方式、リクエストヘッダー、WebSocket 対応、モデルカタログのアドレスが失われていました。現在はそのうち、このプロバイダーに属する部分を保ちます。接続と認証のフィールド、モデル、推論強度、コンテキストウィンドウ、サブエージェントモデルなどです。モデルカタログのアドレスは、API のアドレスと同一オリジンの場合にだけ保ちます。Codex はこれを取得するときにプロバイダーの認証情報を付けるためです。`[features]`、MCP、権限のようなグローバル設定はインポートしません。Codex にコマンドを実行させたり、ローカルの認証情報を読ませたりするプロバイダー設定（`auth`、`aws`、`gateway_oauth`、`env_http_headers`）を含むリンクは、全体を拒否します。設定を含まないリンクのインポート結果は、これまでと一字一句同じです。
- **Grok Build のリンクで、モデルの設定を保つようになりました。** `config.toml` を含むリンクも、これまでは固定のテンプレートに置き換えられ、表示名、説明、API の種類、コンテキストウィンドウが失われていました。現在は `[models] default` が指すモデルテーブルを保ち、アドレス、Key、モデルは引き続きリンクのパラメーターを優先します。`auth_provider`、`env_http_headers`、`mtls_cert_dir` を使うリンクは拒否されます。Grok Build では 1 つのプロバイダーが使うテーブルは 1 つだけなので、ほかのモデルテーブルはインポートしません。
- **展開して実行される値は、すべて拒否するようになりました。** 共存型アプリは、設定にある特殊な書き方を展開します。Pi では `!` で始まる値がコマンドとして実行され、`$NAME` / `${NAME}` は環境変数を読みます。OpenCode には `{env:}` / `{file:}`、OpenClaw と Hermes には `${...}` があります。リンクにこうした書き方があると、コマンドが実行されたり、ローカルの秘密情報やファイルの内容がリンクに書かれたアドレスに送られたりするおそれがあります。現在はリンクの解析、設定のマージ、プロバイダーの生成のそれぞれで確認し、見つかればインポートを拒否します。
- **その他：** `configUrl` を含むリンクは、開いた時点で非対応であることを表示するようになり、確認した後で失敗することはなくなりました。プロンプトのリンクが MiniMax Code に、MCP のリンクが Pi と MiniMax Code に対応しました。プロバイダーをインポートすると、トレイメニューがすぐに更新されます。

#### サイト運営者向けの新しいパラメーター

- **`apiFormat`：** 1 つのパラメーターで上流の API 形式（`anthropic` / `openai_chat` / `openai_responses` / `gemini_native`）を宣言でき、CC Switch が各アプリ自身のフィールドに置き換えます。Claude Code、Codex、Grok Build でネイティブでない形式を使うには、ローカルルーティングを有効にする必要があります。アプリが対応していない組み合わせは、解析の時点で拒否されます。このパラメーターのないリンクの動作は変わりません。
- **Pi のプロバイダーのリンク：** 新たに対応しました。インポートすると Pi の `models.json` に書き込まれます。リンクにはモデルが必須です。
- **`iconUrl`：** サイト自身のロゴの https アドレスを指定します。確認ダイアログを開いた時点でダウンロードして上部に表示し、インポート後はカードのカスタムアイコンになります。ダウンロードに失敗してもインポートには影響せず、カードは内蔵アイコンか名前の頭文字に戻ります。画像は小さな PNG に描き直して保存し、アドレス自体は保存も表示もしません。ダウンロード時にはパブリックなアドレスにだけ接続し、名前解決の結果を固定して、2 回目の DNS 解決で別の場所を指されるのを防ぎます。リダイレクトは 1 回ごとに確認し、最大 3 回までです。システムプロキシは使わず、Cookie も送りません。タイムアウトは 5 秒、サイズは最大 256 KB で、ファイルの種類が内容と一致している必要があります。

#### サイト運営者向け連携ガイドとオンライン生成ツール

- **[サイト運営者向け連携ガイド](https://github.com/farion1231/cc-switch/blob/main/docs/guides/deeplink-site-integration-guide-ja.md)**（ほかに [中文](https://github.com/farion1231/cc-switch/blob/main/docs/guides/deeplink-site-integration-guide-zh.md)、[English](https://github.com/farion1231/cc-switch/blob/main/docs/guides/deeplink-site-integration-guide-en.md)）：リンクの生成方法、ページに「ワンクリックインポート」ボタンを置く方法（ボタンを押したときにバックエンドへリンクを要求するので、Key がページのソースに現れません）、ユーザーが CC Switch をインストールしていないときに何を表示するか、使用量クエリスクリプトの付け方を説明しています。New API や Sub2API で構築したサイトでは、Key 一覧に「CC Switch へのインポート」ボタンが最初から付いています。違いは、New API のリンクには使用量クエリスクリプトが含まれないため、ユーザーがインポートしても残高が表示されないことです。
- **[オンラインのリンク生成ツール](https://ccswitch.io/deplink.html)**：テストページから、サイト運営者向けの生成ツールに作り替えました。プロバイダー、MCP、プロンプト、Skill の 4 種類に分かれ、アプリごとに選べる `apiFormat` を一覧にし、使用量スクリプトのテンプレートを内蔵しています。`icon` / `iconUrl` を入力すると、アプリ内と同じルールで確認します。ユーザーマニュアルにあった生成ツールへのリンクは、一度も公開されたことのない GitHub Pages のアドレスを指しており、開くと 404 でした。現在はマニュアルと README のどちらもここを指すようにしました。

### 新機能

**プロバイダーのアイコンにローカルの画像をアップロードし、「マイアイコン」に保存して繰り返し使えるようになりました。** アイコンの選択画面は「マイアイコン」と「内蔵アイコン」の 2 グループに分かれ、検索欄で両方を同時に絞り込めます。「マイアイコン」の最初のマスにある「アップロード」を押し、PNG、JPG、WebP、SVG のいずれか（2 MB まで）を選んで名前を付ける（デフォルトはファイル名）と、「マイアイコン」に保存され、現在のプロバイダーに使われます。以降はほかのプロバイダーやほかのアプリでもそのまま選べ、もう一度アップロードする必要はありません。同じ画像をもう一度アップロードすると、既存のものを再利用します。アイコンにマウスを重ねると、名前の変更や削除ができます。カードには画像そのものを保存しているため、名前を変えても削除しても、すでにそのアイコンを使っているプロバイダーには影響しません。画像は 96×96 の PNG に縮小され、「マイアイコン」もプロバイダーの設定もクラウド同期で引き継がれます。ディスクに別のファイルとして保存することはありません。SVG はまずビットマップに変換し、中のスクリプトや外部へのリクエストは実行されず、元のファイルはデータベースに入りません。ワンクリックインポートのリンクで付いてきたサイトのアイコンは「現在のアイコン」として表示され、「マイアイコン」に保存できます。選択画面ではアイコンを 1 回クリックすると選択して閉じるようになりました。アイコンを外すには、検索欄の横の「アイコンをクリア」を押します。

**使用量ページに最初のトークンまでの時間を表示するようになりました。** ルーティングサービスはこれまでも最初のトークンまでの時間を記録していましたが、見られるのはツールチップとリクエストの詳細だけでした。現在はプロバイダー統計とモデル統計に「最初のトークン」列を追加しました。値はルーティングサービス経由で成功したストリーミングリクエストの中央値なので、キュー待ちやコールドスタートでたまに遅くなったリクエストに引き上げられることはありません。リクエストログでも「速度」の後ろに「最初のトークン」列を追加しました。ルーティングを使っていないときは、セッションログのタイムスタンプから推定し、≈ を付けて表示します。Claude Code は思考から始まる返信を、Codex は比較的新しいバージョンが書き込んだタイムスタンプを使います。本文やツール呼び出しから始まる返信には推定値がありません。アップグレード前にインポートした記録は計算し直しません。

**使用量クエリに Sub2API のテンプレートを追加しました。** 「利用状況を設定」のテンプレートに Sub2API を追加しました。必要なのはプロバイダーの Key とアドレスだけで、アドレスに `/v1` が付いていてもいなくても構いません。プラン名を表示し、無制限のサブスクリプションがマイナスの残高として表示されることもなくなりました。

**新しいプリセット：** NekoCode（Claude Code、Claude Desktop、Codex、OpenCode、OpenClaw、Hermes、Pi。MiniMax Code は Pi のプリセットを使います）。YYLX は中国語（簡体字）の画面では「鱼鱼连线」（繁体字中国語では「魚魚連線」）と表示されます。日本語の画面では引き続き YYLX と表示されます。

### 修正

- **ルーティングモードで、Claude Code の haiku 階層のリクエストが上流に拒否されていた問題**（[#8118](https://github.com/farion1231/cc-switch/issues/8118)）。ルーティングモードでは `settings.json` に固定のモデルエイリアスを書き込み、Claude Code はエイリアスによって思考パラメーターの送り方を決めます。haiku 階層にはこれまで `claude-haiku-4-5` を書いていたため、Claude Code はこのモデルでは思考をオフにできると判断して思考をオフにしたリクエストを送り、思考を必須とする上流にそのまま拒否されていました。現在は `claude-haiku-5-5` に変え、sonnet、opus 階層と同じ送り方になりました。ルーティング自体は引き続き「haiku」というキーワードでマッピングするため、選ばれるモデルは変わりません。
- **v3.20 以前に公式アカウントでルーティングを使ったときに残った Codex のセッションが開けなかった問題**（[#7948](https://github.com/farion1231/cc-switch/issues/7948)）。v3.17 から v3.20 で公式アカウントからローカルルーティングを使っていたとき、Codex はセッションを `cc-switch-official` の名前で記録していました。v4.0 はこのテーブルを書き込まなくなったため、Codex がこれらのセッションを再開しようとすると「Model provider `cc-switch-official` not found」というエラーになっていました。現在は CC Switch の起動時に、これらのセッションを Codex 内蔵の `openai` グループに戻します。変更するのはセッションの記録だけで、`config.toml` には触れません。これらのセッションはもともと公式ログインを使っており、Codex も一貫して OpenAI として扱っていたため、移動後も動作は変わりません。
- **Grok Build でサードパーティのプロバイダーを使うと、セッションのタイトルを生成できなかった問題**（[#7003](https://github.com/farion1231/cc-switch/issues/7003)）。`models.session_summary` が設定されていない場合、Grok Build は内蔵の `grok-4.6` でタイトルを生成しますが、リクエストはデフォルトのモデルテーブルのアドレスに送られるため、サードパーティの上流に拒否されていました。現在はプロバイダーを切り替えるとき、`session_summary` が未設定か CC Switch が書いたテーブルを指している場合は、現在のプロバイダーを指すように合わせ、公式アカウントに戻すときは削除します。自分で設定した内蔵モデルや自分のテーブルはそのまま残します。
- **OpenRouter、Novita の残高がゼロのとき、カードに「プラン期限切れ」と表示されていた問題**（[#8148](https://github.com/farion1231/cc-switch/issues/8148)）。残高がゼロまたはマイナスでも Key は実際には使えるのに、カードとトレイにはプランの期限が切れたと表示されていました。現在は「残高なし」と表示します。API が返す残高が欠けていたり形式が正しくなかったりする場合はエラーとし、残高ゼロとしては扱わなくなりました。
- **Codex で途中でモデルを変えた後も、使用量が元のモデルで記録されていた問題。** Codex がスレッドの設定でモデルを変えたとき、ログに新しいターンのコンテキストが書かれるとは限らず、使用量の取り込みではこれまで、その後のリクエストを直前のモデル名で記録し（それより前の記録がなければ `unknown`）、料金も元のモデルで計算していました。現在はこの設定を読み取ります。すでに取り込んだ記録は自動では書き換えません。元のセッションログが残っていれば、使用量ページの「データソース」で「Codex 使用量を再構築」を押して作り直せます（再構築の前にデータベースが自動でバックアップされます）。
- **設定画面で設定ディレクトリを変更し、まだ保存を押していないときに別の設定を変更すると、ディレクトリまで保存されていた問題**（[#7849](https://github.com/farion1231/cc-switch/issues/7849)）。ほかの設定が自動保存されるとき、確定済みのディレクトリだけを含めるようになりました。破棄した下書きが入力欄に残ることもなくなりました。
- **Windows でプロバイダーの追加・編集ページを開くと、ウィンドウが一瞬ちらついていた問題。** v4.0.9 では編集ページで先に読み込み中の画面が表示される問題を修正しましたが、ページ全体のフェードイン・フェードアウトが Windows ではまだちらついていました。現在はこの 2 つのページでフェードイン・フェードアウトをしなくなりました。ほかのページには影響しません。
- **Windows で削除したデスクトップのショートカットが、更新のたびに作り直されていた問題。** MSI のアップグレードは旧バージョンをアンインストールしてから新バージョンを完全にインストールするため、これまでは毎回デスクトップのショートカットを作り直していました。現在は新規インストールのときにだけ作成し、アップグレードでは元のショートカットが残っている場合にだけ保持します。

**その他：** 「接続モード」の説明を、まずそれぞれのモードの長所を述べる形に改めました。直接接続は最もネイティブ、ルーティングはプロバイダーのホットスイッチができ、フェイルオーバーとフォーマット変換に対応、集約はクライアント内で複数のプロバイダーのモデルをシームレスに切り替えられます。使用量ページの表の列はすべて左揃えにし、リクエストログではプロバイダーとモデルの 2 列の幅を少し減らして数値の列に回しました。日本語の画面では「高級オプション」を「詳細オプション」に改めました。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

- すでにルーティングモードで Claude Code を使っている場合、アップグレード後に CC Switch を起動すると新しい haiku のエイリアスが `settings.json` に書き込まれ、新しく開いた Claude Code のセッションから使われます。
- Codex のセッションの移行は CC Switch の起動時に自動で行われ、Codex の設定ディレクトリごとに 1 回だけです。変更前のセッション記録は、既存のセッショングループ移行用のバックアップディレクトリに保存されます。`cc-switch-official` テーブルを手動で復元していて、まだ使っている場合、この移行はスキップされます。
- 新しいプリセットは新しく追加するプロバイダーにだけ影響します。

---

### 謝辞

[@funkpopo](https://github.com/funkpopo)（OpenRouter の残高がゼロのときにプラン期限切れと表示される問題、Codex で途中でモデルを変えた後に使用量が誤ったモデルで記録される問題）、[@hulkbig](https://github.com/hulkbig)（設定の自動保存で未確定のディレクトリまで保存される問題）、[@NestorRay](https://github.com/NestorRay)（Windows でプロバイダーのページを開くときのちらつき）の貢献に感謝します。

問題の報告、再現情報の提供、検証に協力してくださった [@hao-lin-lwh](https://github.com/hao-lin-lwh)、[@desmonna](https://github.com/desmonna)、[@mossonli](https://github.com/mossonli)、[@enderzcx](https://github.com/enderzcx)、[@nbcoming](https://github.com/nbcoming)、[@liyangdeamo-svg](https://github.com/liyangdeamo-svg)、[@linhay](https://github.com/linhay)、[@aofee](https://github.com/aofee) に感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.9] - 2026-10-11

#### 4.0 正式版の 5 回目の修正リリース

プロバイダーを追加する流れ全体を見直しました。フォームは入力する順に並び、アドレスと Key のすぐ後にモデル一覧が来ます。「モデル一覧を取得」を押すとダイアログが自動で開き、各モデルのコンテキストウィンドウや、推論と画像入力に対応しているかどうかがすでに調べてあります。チェックを入れて「適用」を押すとパラメータごと一覧に追加され、同じダイアログでチェックを外せば削除できます。項目の説明は「?」にまとめ、案内はアプリが現在、直接接続・ルーティング・集約のどのモードかに合わせて表示されます。また、Codex の新しいスレッドや自動化が一部の上流でエラーになり、スレッド全体を続けられなくなっていた問題を修正しました。ルーティング経由で Chat プロトコルに変換される DeepSeek、OpenCode Zen などでは 400、xAI のネイティブ Responses では 422 になっていました。WSL2 内の Claude Desktop など、ホストのループバックに接続できないクライアントのために、「設定 → ローカルルーティング」で「接続先アドレス」を入力できるようになりました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 見直したプロバイダー追加の流れ

今回は、プロバイダーを追加・編集するフォームを最初から最後まで整理し直しました。主に Claude Code、Codex、集約の 3 つのレイアウトです。これまではモデル一覧が詳細オプションの中にあり、その一覧で決まるデフォルトモデルより後ろに置かれていました。取得したモデルは一覧の下で 1 つずつ追加するしかなく、追加した後も自動入力されたパラメータを 1 つずつ確認する必要がありました。ほぼすべての項目の下に灰色の説明文があり、実際に使っているモードと合わない案内もありました。現在は入力する順に、次のように進みます。

**1. アドレス、Key、上流フォーマット。** まずプリセットを選ぶか、アドレスと Key を入力します。上流フォーマットを選ぶときの案内は、アプリの現在のモードに合わせて表示されます。アプリが直接接続モードのときに変換が必要なフォーマットを選ぶと、フォーマットの下に、このカードは直接接続で使用中のためこのフォーマットで保存するとリクエストが失敗すること、またはこのフォーマットはルーティングか集約に切り替えてから使う必要があることが表示されます。Claude Code の上流フォーマットで OpenAI Chat または Responses を選んだときは、使われない認証の項目を表示しなくなりました。

**2. モデル一覧：取得、選択、パラメータの自動入力。** Codex のモデル一覧を詳細オプションから出してアドレスと Key のすぐ後に置き、集約レイアウトと同じく「モデル一覧」という名前にしました。Claude Code の集約、Codex、OpenCode、MiniMax Code のモデル一覧では、次のようにモデルを追加します。

1. モデル一覧の「モデル一覧を取得」を押します。
2. 取得に成功すると「モデルを選択」ダイアログが自動で開きます。各モデルの横にはコンテキストウィンドウと、推論と画像入力に対応しているかどうかがすでに表示されています。値はまず同じアドレスのプリセットから取り、次にプロバイダーのアドレスで models.dev を調べ、それでもなければモデルのベンダー自身のエントリを調べます。
3. 使いたいモデルにチェックを入れ、「適用」を押します。新しいモデルは一覧の末尾に追加され、パラメータはダイアログに表示された値でそのまま入力されます。「……のコンテキスト長などのパラメータを補完しました。内容をご確認ください」という通知は表示されなくなりました。

同じダイアログで削除もできます。チェックは「一覧にある」ことを表し、設定済みのモデルは最初からチェックが入っています。チェックを外して「適用」を押すと一覧から削除され、「キャンセル」を押すと何も変わりません。残ったモデルは元の順序と設定を保ちます。設定済みなのに今回プロバイダーから返されなかったモデルは「プロバイダーの一覧にないモデル」グループに分けて表示され、まとめて整理できます。ダイアログでは検索、すべて選択 / すべて解除、選択済みのみの表示ができ、選択数も表示されます。一度取得するとボタンは「モデルを選択」に変わり、もう一度押しても再取得はしません。必要なときはダイアログで「再取得」を押します。

**3. デフォルトモデル：一覧の 1 行目。** Codex にモデル一覧があるときは 1 行目がデフォルトモデルになり、デフォルトモデルの入力欄は別に設けなくなりました。1 行目の名前を変えたり削除したりすると、デフォルトモデルもそれに合わせて変わります。一覧が空のときにモデルを追加すると、現在のデフォルトモデルが自動で 1 行目に置かれるため、一覧を追加したことでデフォルトモデルが変わってしまうことはありません。モデル一覧を設定していないカードでは、デフォルトモデルの入力欄が引き続き残ります。こうしたカードは Codex 自身の `/model` メニューを使っており、一覧を追加するとメニューには一覧にあるモデルしか残らないためです。集約のモデル一覧でも各行の ★ と「デフォルトモデルにする」をなくし、同じく 1 行目がデフォルトというルールにしました。

**4. サブエージェント（Codex、新機能）。** Codex のフォームに「サブエージェントモデル」と「サブエージェントの推論強度」を追加しました。`config.toml` の `[agents]` の下にある `default_subagent_model` と `default_subagent_reasoning_effort` に対応します。空欄にすると対応するキーを削除し、サブエージェントはメインエージェントの設定を引き継ぎます。プロバイダーを切り替えるとこの 2 項目も切り替わり、`[agents]` の下のほかの設定は変更しません。入力したモデルがモデル一覧にないときはフォームが案内を表示し、ワンクリックで一覧に追加できます。一覧にないモデルは Codex がコンテキストウィンドウを取得できず、ルーティング経由で Chat / Anthropic プロトコルに変換するときにはデフォルトモデルに置き換えられてしまうためです。集約モードではこの 2 項目を書き込まず、サブエージェントはメインのモデルに従います。メインエージェントが別のプロバイダーのモデルに切り替えた後に、サブエージェントがデフォルトのプロバイダーに戻されてしまうのを防ぐためです。

**5. 詳細オプション。** 「フル URL」スイッチはエンドポイントのパスが標準的でないゲートウェイでしか役に立たないため、詳細オプションに移しました。すでにオンにしているカードでは、編集時に詳細オプションが自動で開きます。User-Agent とリクエスト上書きは 1 つのブロックにまとめ、ルーティングモードと集約モードでのみ有効になることを明記しました。

**フォーム全体：説明は「?」の中に。** 項目が何か、いつ使うかは、項目名の後ろの「?」に入れました。画面には、モデル一覧を変更したら Codex の再起動が必要、最大出力が実際の上限を超えると 400 になる、といった注意が必要な結果だけを残しています。マネージドアカウントのカード（Codex、xAI ログイン、Copilot）では、バックエンドがもともと読まない項目を表示しなくなりました。旧バージョンから残っている項目についての案内は 1 文に短くしました。Claude Desktop のモデルモードの説明も 1 文にしました。プロバイダーがネイティブの Claude モデルを提供している場合は直接接続、DeepSeek、Kimi などのサードパーティのモデルにはモデルマッピングを使います。

### 新機能

**「設定 → ローカルルーティング」に「接続先アドレス」を追加しました。** CC Switch がクライアントの設定に書き込むプロキシアドレス（Claude Desktop のゲートウェイアドレスを含む）は、これまで常に待ち受けアドレスから決めており、`0.0.0.0` で待ち受けているときは `127.0.0.1` を書き込んでいました。WSL2（NAT モード）内の Claude Desktop のセッションは Windows のループバックにアクセスできないため、ずっと接続できず、待ち受けアドレスを `0.0.0.0` に変えても解決しませんでした。現在は待ち受けアドレスを `0.0.0.0` にしたうえで、「接続先アドレス」に WSL からアクセスできる Windows のアドレスを入力すると、クライアントに書き込むプロキシアドレスにそれが使われます。保存するとルーティング中のクライアントの設定をすぐに書き換え、ルーティングサービスを再起動する必要はありません。この設定はこのデバイスにだけ保存され、クラウド同期でほかのデバイスに持ち込まれることはありません。

**新しいプリセット：** SoruxGPT、IKunCode、RunToken、BotCF、YYLX、TokenFlux、OpenModel。

### 修正

- **Codex で新しいスレッドを作成したり自動化を実行したりすると、DeepSeek などの上流が 400 を返し、スレッド全体が使えなくなっていた問題。** Codex のデスクトップ版は新しいスレッドを作成するとき、対応するツール呼び出しのないツール結果（create_thread の受領通知）を履歴に挿入します。ルーティング経由で Responses を Chat プロトコルに変換するとき、こうした結果はこれまで `role=tool` メッセージとして送られており、DeepSeek や OpenCode Zen のような厳格な Chat の上流は、このスレッドのすべてのリクエストを拒否していました。現在は、対応する呼び出しが見つからないツール結果を、印の付いたユーザーメッセージに変えて送ります。中の画像はこれまでどおり画像として送ります。対応する呼び出しがあるツール結果は以前とまったく同じです。
- **Codex で xAI のネイティブ Responses を使うと 422 になり、スレッドを復旧できなかった問題。** Codex のデスクトップ版が挿入する受領通知（新しいスレッドの作成、自動化の更新、ハートビート、スレッド間のメッセージ）には `call_id` がなく、xAI は「`call_id` がない」としてリクエスト全体を拒否します。受領通知は履歴に残り続けるため、そのスレッドではその後何も送れなくなっていました。現在は xAI に送るときだけ、こうした受領通知を同じ印の付いたユーザーメッセージに書き換え、テキストと画像は残します。`call_id` のある項目やほかの上流には影響しません。
- **Claude Code の上流フォーマットで OpenAI Chat または Responses を選ぶと、ルーティングが `x-api-key` を送っていた問題。** これまではリクエストヘッダーを Key の変数名だけで決めていたため、`ANTHROPIC_API_KEY` を使うカードは `x-api-key` を送り、OpenAI 形式の上流には認識されませんでした。現在は OpenAI 形式では常に `Authorization: Bearer` を使い、Anthropic 形式では引き続き変数名で決めます。
- **Claude Code の集約モードで、デフォルトのプロバイダーの互換スイッチしか使われていなかった問題。** ほかのプロバイダーのモデルが選ばれたとき、そのプロバイダーが対応していない機能を送ってエラーになることがありました。現在はスイッチの性質に応じて全メンバーの設定をまとめます。実験的 beta、Artifact、自動モードサーバーのように機能をオフにするものは、1 つのメンバーでもオフにしていればオフになります。ツール検索、effort を常に有効化、細粒度のツールストリーミングのようなものは、すべてのメンバーがオンのときだけオンになります。追加のリクエストボディ、思考、ウィンドウ関連のスイッチは、引き続きデフォルトのプロバイダーに従います。
- **起動時に画面の言語が正しくなく、設定ページを開いてから元に戻っていた問題。** 最初の画面の言語はブラウザーのキャッシュから読んでおり、キャッシュが空か古いとき（WebView のデータを消去した、`~/.cc-switch` を新しいパソコンにコピーした、など）は、まずシステムの言語で表示されていました。現在は起動時に保存済みの言語設定を読み込み、すぐに適用します。
- **macOS で LAN 内の API アドレスに接続できなかった問題。** CC Switch は macOS に「ローカルネットワーク」の権限を求めるようになりました。初めて LAN 内のアドレスに接続するときにシステムが許可を求めるダイアログを表示します。このときのリクエストは失敗することがありますが、「許可」を押してからやり直せば接続できます。以前に拒否したことがある場合は、「システム設定 → プライバシーとセキュリティ → ローカルネットワーク」で CC Switch をオンにしてください。
- **プロバイダーの編集パネルを開くと、画面が一瞬ちらついていた問題。** 編集パネルはこれまで読み込み中の画面を先に開いてから内容に切り替えていました。現在は内容の準備ができてから開き、追加パネルと同じフェードインの効果は残しています。

**その他：** Flatpak のビルドドキュメントで `--bundles` 引数の書き方を修正し、署名用の秘密鍵がない場合に更新パッケージの作成を省く方法を説明しました。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。新しいプリセットは新しく追加するプロバイダーにだけ影響します。

---

### 謝辞

[@NeeYoonc](https://github.com/NeeYoonc)（Codex のスレッドで対応する呼び出しが見つからないツール結果によって Chat の上流が 400 を返さないように）、[@allenxu09](https://github.com/allenxu09)（ローカルルーティングの「接続先アドレス」）、[@chivopic](https://github.com/chivopic)（macOS のローカルネットワーク権限）、[@NestorRay](https://github.com/NestorRay)（編集パネルを開くときのちらつき）、[@zydo](https://github.com/zydo)（Flatpak のビルドドキュメント）の貢献に感謝します。

同じ問題の修正を先に提出してくださった [@loulanyue](https://github.com/loulanyue)、xAI のネイティブ Responses でも同じ問題が起きることを実際に確かめてくださった [@OriyukiAkari](https://github.com/OriyukiAkari) に感謝します。問題の報告、再現情報の提供、検証に協力してくださった [@Z-Eternal](https://github.com/Z-Eternal)、[@xulimeng2022](https://github.com/xulimeng2022)、[@flame916](https://github.com/flame916)、[@hej56230-commits](https://github.com/hej56230-commits)、[@Soliton1912](https://github.com/Soliton1912)、[@gggjjto](https://github.com/gggjjto)、[@KinJ](https://github.com/KinJ)、[@xue-ding-e](https://github.com/xue-ding-e) にも感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.8] - 2026-10-10

#### 4.0 正式版の 4 回目の修正リリース

Codex のデスクトップ版だけをインストールし、Codex CLI を別にインストールしていない場合でも、Codex の集約モードを使えるようになりました。公式モデル一覧を読み込めないときは案内に原因が表示され、問題が解決すると案内も自動で消えます。プロバイダーの追加・編集時に「モデル一覧を取得」が設定済みのリクエストヘッダーを送るようになり、追加のリクエストヘッダーが必要なゲートウェイに拒否されなくなりました。「設定 → データ」に「ログを開く」ボタンを追加しました。ダークモードの文字を少し暗くし、まぶしさを抑えました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

**「設定 → データ → アプリ診断ログ」に「ログを開く」ボタンを追加しました。** クリックすると、システムのファイルマネージャーで `cc-switch.log` が選択された状態になります。ログファイルがまだ作成されていない場合は、ログのあるフォルダーを開きます。問題を報告するときにそのまま添付でき、隠れた設定ディレクトリを探す必要がなくなります。

### 修正

- **Codex のデスクトップ版だけをインストールしていると、集約ページに「Codex のモデル一覧を読み込めないため、集約したモデルは現在使用できません」と表示され、集約モードを使えなかった問題。** 公式一覧をネットワーク経由で取得できなかったとき、CC Switch は Codex CLI に内蔵されたモデル一覧を代わりに使いますが、これまではシステムのパスからしか `codex` コマンドを探していませんでした。デスクトップ版だけをインストールしている場合はこのコマンドがないため、常に失敗していました。現在は見つからないとき、Codex のデスクトップ版に同梱された CLI も使います。macOS では「アプリケーション」フォルダーの ChatGPT.app と、名前が変わる前の Codex.app を探し、両方ある場合は ChatGPT.app を使います。古い Codex.app から古いモデル一覧が返されるのを避けるためです。Windows ではデスクトップ版のインストールディレクトリにある最新のバージョンを使います。別にインストールした Codex CLI が引き続き優先されます。
- **公式モデル一覧を読み込めないとき、案内から原因がわからず、問題が解決しても案内が消えなかった問題。** これまではどの原因でも同じ「Codex のモデル一覧を読み込めない」という表示でした。現在は案内の下に具体的な原因と対処方法を表示します。公式一覧では、Codex に使える ChatGPT ログインがない、ログインが 8 日以上更新されていない、ログイン情報が不完全、Codex のバージョンを読み取れない、ネットワーク経由での取得に失敗した、返されたデータが不完全、のいずれかです。Codex 内蔵の一覧では、Codex CLI が見つからない、CLI がモデル一覧を出力しなかった、一覧に使えるモデルがない、に分けて表示します。ネットワーク経由での取得と CLI の失敗の詳細はログに記録します。また、これまでは予備の一覧に切り替えた後、公式一覧が回復しても（期限切れのログインが Codex によって自動で更新された場合など）、次に手動で切り替えるまで案内が消えませんでした。現在は CC Switch が自動で公式一覧に戻し、案内も消えます。
- **「モデル一覧を取得」が設定済みのリクエストヘッダーを送らず、追加のリクエストヘッダーが必要なゲートウェイに拒否されていた問題。** たとえば Cloudflare AI Gateway は `cf-aig-authorization` リクエストヘッダーを必要とします。現在は OpenCode のプロバイダーでは設定済みのリクエストヘッダーを送り、Claude Code、Codex、Grok Build のプロバイダーでは「Header 上書き」に入力したリクエストヘッダーを送ります。形式が正しくない場合や空欄の場合は、通常どおり取得します。Codex と Grok Build のフォームで「Header 上書き」を変更すると、取得済みのモデル一覧はクリアされます。現在の認証情報では使えないモデルを選んでしまうのを防ぐためです。
- **ダークモードの文字が明るすぎて、長く見ているとまぶしかった問題。** 3 段階の文字色がどれも純白に近く、表やラベルが画面いっぱいにあると強すぎて、主従の区別もつきにくくなっていました。現在は 3 段階とも少し暗くし、補助的な文字もカードや選択中の背景の上で十分なコントラストを保ちます。ライトモードは変わっていません。

**その他：**
- v4.0.7 リリースノートの「Codex の古いセッションを圧縮」の節に、有効にする方法、圧縮されるタイミング、古いセッションを続ける方法、CC Switch での表示、注意点を追記しました。
- 英語版と日本語版の残量表示の説明、および英語版・日本語版・繁体字中国語版のバックアップの案内で、画面に実際に表示される名称を使うようにしました。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

---

### 謝辞

[@SailingLoong](https://github.com/SailingLoong)（OpenCode でモデル一覧を取得するときにリクエストヘッダーを送る）、[@ggbdpq](https://github.com/ggbdpq)（Claude Code、Codex でモデル一覧を取得するときに「Header 上書き」を送る）の貢献に感謝します。

問題の報告や提案をしてくださった [@xovow](https://github.com/xovow)、[@YX-bobi](https://github.com/YX-bobi)、[@cydebbb](https://github.com/cydebbb) にも感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.7] - 2026-10-10

#### 4.0 正式版の 3 回目の修正リリース

同じ OpenAI アカウントの Plus と Team のワークスペースを 4.0 で切り替えられなかった問題を修正しました。利用枠は 3.x と同じく「使用済み」で表示することもでき、「設定 → 一般 → 外観」で切り替えられます。Codex の古いセッションを CC Switch から圧縮できるようになり、セッション管理と使用量統計も圧縮後のセッションを読み込めます。直接接続とルーティングを切り替えた後にも CC Switch が Codex の再起動を案内するようになり、Windows ではこの案内が初めて表示されるようになりました。使用量統計では、Claude の 1 時間キャッシュ書き込みの料金や一部の中継サービスのキャッシュヒットなど、計算を誤っていた箇所をいくつか修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

**Codex の古いセッションを圧縮できるように。** Codex は各セッションを `~/.codex/sessions` の下にすべて記録しており、よく使うとこのディレクトリが数十 GB まで膨らみます。Codex 自身には開発中の圧縮機能があり、デフォルトではオフです。今回 CC Switch にそのスイッチを追加し、圧縮後のセッションも読み込めるようにしました。

- **有効にする方法：** 「設定 → アプリ設定 → Codex」で「Codex の古いセッションを圧縮」をオンにします。その横に `sessions` と `archived_sessions` の 2 つのディレクトリが現在合計でどれだけの容量を使っているかが表示されます。このスイッチは Codex の `config.toml` を直接変更します。オンにすると `[features]` の下に `local_thread_store_compression = true` を書き込み、オフにするとこの行を削除します。CC Switch がこの設定を別に保存することはありません。
- **圧縮されるタイミング：** オンにしてもすぐには圧縮されません。Codex は起動するたびに、7 日以上更新のないセッションファイルをバックグラウンドで同じ名前の `.jsonl.zst` に圧縮し、元のファイルを削除します。実測では、圧縮後のサイズは元のおよそ 6 分の 1 です。
- **古いセッションを続けるには：** これまでどおり Codex で続けるだけです。Codex がまずそのセッションを元の形式に展開します。
- **CC Switch での扱い：** 圧縮されたセッションもこれまでどおりセッション一覧に表示され、閲覧や削除ができます。使用量も通常どおり集計され、圧縮の前後で二重に計算されることもありません。セッションが多くても一覧をすばやく開けるよう、CC Switch は圧縮ファイルの先頭だけを読み込むため、これらのセッションには最後の返信のプレビューが表示されず、最終アクティブ時刻にはファイルの更新日時を使います。
- **注意点：** 新しめのバージョンの Codex が必要で、変更後は Codex を再起動すると有効になります。Codex でまだ開発中の機能のため、オンにすると Codex は起動するたびに通知を表示します。スイッチをオフにすると新しいセッションは圧縮されなくなりますが、圧縮済みのセッションはそのまま残り、Codex で続けたときにだけ展開されます。`.jsonl` のセッションファイルを直接読み込むほかのツールでは、圧縮後のセッションを読み込めないことがあります。

このスイッチをオンにしなくても、Codex のバックグラウンドサービスが自分でセッションを圧縮することがあります。これまで CC Switch は圧縮されていないセッションファイルしか認識しなかったため、こうしたセッションはセッション一覧から消え、使用量も取り込まれませんでしたが、現在はどちらも正常に読み込めます。

**利用枠を「使用済み」で表示できるように。** 4.0 では各枠の利用枠を「残り x%」の表示に変えましたが、3.x の「使用済み x%」に慣れている方や、Codex 自身の表記に合わせたい方もいるため、設定で選べるようにしました。「設定 → 一般 → 外観 → 残量の表示」で「残り」（デフォルト）または「使用済み」を選ぶと、プロバイダーカード、「アカウント」ページ、トレイの表示がそれに合わせて変わります。切り替わるのは各枠のパーセンテージだけで、残高、Codex Credits、リセット回数は常に残りを表示し、使い切った枠はこれまでどおり「使い切り」と表示します。色と「残りわずか」の通知は引き続き残りで判断するため、使用済み 94% は残り 6% と同じくオレンジ色です。展開後のプログレスバーの長さは表示している数字に合わせ、使用済み 30% なら 30% 分を描きます。

**直接接続とルーティングを切り替えた後にも、Codex の再起動を案内するように。** すでに開いている Codex は、起動時に読み込んだモデル一覧を使い続けています。これまでは集約モードでしか確認しておらず、直接接続とルーティングを切り替えた後は、モデル一覧が変わっても案内しませんでした。現在は 3 つのモードすべてで確認します。案内を閉じた後にモデル一覧がまた変わると、案内が再び表示されます。

**Windows でも Codex の再起動の案内が表示されるように。** これまでは Codex が動いているかどうかをシステムのプロセス一覧を読んで判断していましたが、この方法は Windows では使えず、モデル一覧とアカウントの案内はどちらも表示されず、再起動ボタンも常にバックグラウンドサービスが動いていないと表示していました。現在 Windows では、Codex のバックグラウンドサービス自身が記録しているプロセス ID で動作中かどうかを判断し、動作中と確認できたときだけ再起動ボタンを表示します。CC Switch は Windows では Codex のデスクトップ版やエディター拡張機能を検出できないため、モデル一覧やログイン中のアカウントが前回案内を閉じたときと異なっていれば、「切り替え前から開いている Codex は、以前のアカウントやモデル一覧を使い続けている可能性があります」と案内します。これらのクライアントを開いていなければ、そのまま案内を閉じてかまいません。アップグレード直後にこの案内が表示されることはありません。

**各アプリのページのメニューから「設定ディレクトリ」を開くと、設定ページがそのアプリの項目までスクロールするようになりました**。項目の枠線が 2 回点滅します。スクロール中にご自身でスクロールしたりクリックしたりするとすぐに止まり、システムで動きを減らす設定がオンのときはアニメーションなしで直接移動します。

### 修正

- **同じ OpenAI アカウントの Plus と Team のワークスペースを、Codex で切り替えられなかった問題。** 4.0 では Codex の公式ログインをユーザー単位でしか識別していなかったため、同じ人の別のワークスペースが「このアカウントにはすでにログインしている」とみなされ、`auth.json` が書き換えられず、再起動の案内も表示されませんでした。ログイン情報を一時保存するときもユーザー単位で記録していたため、同じ人の複数のワークスペースは 1 つ分しか残りませんでした。現在は「ユーザー + ワークスペース」で識別し、Codex 自身がアカウントの変更を判断する方法と同じになりました。アップグレード後、一時保存したログイン情報は自動で整理され、まとめられてしまったワークスペースは公式カードから取り戻せます。ログアウト済みのアカウントは復元されません。
- **Codex プロバイダーのアドレスが `config.toml` の最上位に書かれていると、編集して保存したときにアドレスが削除されていた問題。** こうした設定ではエディターの「API エンドポイント」が空で表示され、保存するとアドレスが削除されて、ルーティングで「Codex Provider 缺少 base_url 配置」（base_url の設定がない）というエラーになっていました。直接接続モードでは、このプロバイダーに切り替えると OpenAI 公式のアドレスにつながっていました。現在は最上位のアドレスを `[model_providers.custom]` に移すため、エディターに表示され、保存しても残ります。フォームもこの書き方を生成しなくなりました。
- **Windows のユーザー名に日本語や中国語などの非 ASCII 文字が含まれていると、「アプリ」ページでツールのアップグレードに失敗していた問題**。「指定されたパスが見つかりません」と表示されていました。Claude Code のプロバイダーカードの「ターミナルを開く」も一時的な設定を読み込めず、Claude Code はエラーを出さずにデフォルトの設定で起動していました。プロジェクトのディレクトリに日本語や中国語が含まれる場合も同様です。原因は、CC Switch が生成するバッチファイルを UTF-8 で書き込んでいたのに、`cmd.exe` はコンソールのコードページで読み込んでいたことです。現在はアップグレードスクリプトが最初に UTF-8 に切り替えます。この切り替えはスクリプト自身の非表示ウィンドウの中でだけ有効です。「ターミナルを開く」ではコードページを切り替えず（切り替えるとご自身のターミナルの設定が変わってしまうため）、これらのパスをバッチファイルに直接書き込まないようにしました。
- **Codex で公式プロバイダーのまま古いサードパーティのセッションを続けると、再起動を求めるエラーが表示されていた問題。** Codex はセッションを続けるとき、セッション作成時のプロバイダーを引き継ぐため、サードパーティのセッションは常にローカルルーティングを指したままで、Codex を再起動しても解決しません。現在はエラーで、これが古いサードパーティのセッションであり、新しいセッションを始める必要があることを説明します。Codex が実際に設定を読み直していない場合にだけ、再起動を案内します。
- **Claude の 1 時間キャッシュ書き込みが 5 分の料金で計算されていた問題。** 1 時間キャッシュ書き込みの単価は入力料金の 2 倍、5 分は 1.25 倍ですが、これまではすべて 5 分として計算していたため、かなり少なく計上されていました。現在はルーティングのリクエストログと Claude Code のセッションの取り込みのどちらでも、分けて計算します。
- **一部の OpenAI 互換の中継サービスで、キャッシュヒットが 0 と表示されていた問題。** 中継サービスによっては `cache_read_input_tokens` を常に 0 にして、実際のヒット数を `prompt_cache_hit_tokens` に入れています。これまでは 0 を読んだ時点で探すのをやめていたため、キャッシュヒットが 0 と表示され、ヒットしなかった入力も多めに計上されていました。現在は 0 のときは次のフィールドも確認します。Claude Code をルーティング経由で OpenAI Chat 形式に変換する場合と、Codex、Grok Build で Chat 形式の上流を使う場合は、いずれもこのルールで読み取ります。
- **Codex のセッションから取り込んだ使用量に、キャッシュ書き込みが含まれていなかった問題。** GPT-5.6 と GPT-6 のキャッシュ書き込みが通常の入力として計算されていましたが、現在は別に記録します。
- **Claude Sonnet 5.5 と Haiku 5.5 の費用が 0 と記録されていた問題。** 内蔵の料金表にこの 2 つのモデルを追加しました。
- **「使用量」の「Claude」ページで、同じプロバイダーを Claude Code と Claude Desktop の両方で設定していると、同じ記録が 2 行表示されていた問題**。アプリを切り替えた後も古い行が残っていました。
- **OpenCode と MiniMax Code の追加オプションで、1 つを編集すると、変更していないほかの値の型が変わっていた問題。** たとえば文字列の `"123"`、`"false"` が数値や真偽値として保存されていました。現在は変更していない値はそのまま残り、名前を既存の名前に変更することもできなくなりました。
- **OpenClaw で「User-Agent を送信」をオン・オフすると、ほかのカスタムリクエストヘッダーがすべて削除されていた問題。** 現在は User-Agent の 1 項目だけを変更します。
- **Pi と MiniMax Code の「火山 Agent Plan」プリセットが Coding Plan のアドレスを使っていた問題**。そのため Agent Plan の Key が使えませんでした。現在は Agent Plan 専用のアドレスを使い、新たに「火山 Coding Plan」プリセットも追加しました。

**その他：**
- 中国語版の集約モードガイドと 3 言語のユーザーマニュアルに、Codex のよくある質問を 2 つ追加しました。サブエージェントが別のプロバイダーに切り替わるとタスクを読めない問題と、公式の 5 時間枠を使い切った後に `/model` が Luna Reserve に固定される問題です。後者はサードパーティのプロバイダーを一時的にデフォルトにすると回避できます。
- 「Codex セッション履歴を統一」の説明を、Codex CLI だけを対象とする内容に変更しました。Codex のデスクトップ版は更新後、すべてのプロバイダーのセッションを表示できるようになったため、デスクトップ版だけを使う場合はオンにする必要はありません。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

**アップグレード後、Claude のキャッシュ書き込みの費用が高くなります。** 1 時間キャッシュを使っている場合（Claude Code のメインセッションは通常これに当たります）、新しい記録のキャッシュ書き込みは正しい料金で計算されるため、1 日あたりの費用がアップグレード前より一段高くなります。これは以前の計上が少なすぎたためで、値上げではありません。アップグレード前の記録は再計算しません。

**Claude Sonnet 5.5 と Haiku 5.5 でこれまで 0 と記録されていた費用**は、起動時に新しい料金で再計算されます。Haiku 5.5 は 10 万トークン以内の料金だけで計算するため、それより長いプロンプトは少なめに計上されます。

**追加済みの「火山 Agent Plan」プロバイダー（Pi、MiniMax Code）は自動では変更されません**。「API エンドポイント」の `/api/coding/v3` を `/api/plan/v3` に変更するか、削除して新しいプリセットで追加し直してください。

---

### 謝辞

[@ggbdpq](https://github.com/ggbdpq)（中継サービスのキャッシュヒットが 0 と表示される問題、OpenCode の追加オプションの型が変わる問題、直接接続とルーティングの切り替え後の再起動の案内）、[@Chaoqi31](https://github.com/Chaoqi31)（Claude の 1 時間キャッシュ書き込みの料金計算と、Codex のセッション取り込みでのキャッシュ書き込みの報告と修正）、[@Yanxcyan](https://github.com/Yanxcyan)（Claude Sonnet 5.5 / Haiku 5.5 の料金、火山 Agent Plan プリセット）、[@hulkbig](https://github.com/hulkbig)（OpenClaw のカスタムリクエストヘッダーが削除される問題の報告と修正）、[@Railgun-wiki](https://github.com/Railgun-wiki)（使用量統計の重複行の報告と修正）、[@funkpopo](https://github.com/funkpopo)（設定ページでアプリ設定の項目までスクロール）の貢献に感謝します。

問題の報告や提案をしてくださった [@yleo888](https://github.com/yleo888)、[@harvey500](https://github.com/harvey500)、[@friendlzw](https://github.com/friendlzw)、[@burningimlam](https://github.com/burningimlam)、[@JinLin-Yu](https://github.com/JinLin-Yu)、[@winter-maple](https://github.com/winter-maple)、[@SamPheng](https://github.com/SamPheng)、[@cjmarklll](https://github.com/cjmarklll)、[@LeenixP](https://github.com/LeenixP)、[@EMnian](https://github.com/EMnian) にも感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.6] - 2026-10-09

#### 4.0 正式版の 2 回目の修正リリース

プロバイダーページのヘッダーに検索ボタンが加わり、API アドレスでも検索できるようになりました。Skills で更新が見つかったらまとめてすべて更新でき、確認の前に更新する Skill が一覧表示されます。利用枠の数字の緑、オレンジ、赤の 3 色が戻り、残りが 20% を切ると色が変わってお知らせします。Codex の集約モードで、メインエージェントとサブエージェントが別のプロバイダーを使うとサブエージェントがタスクを読めない問題は、新しいスイッチをオンにしてクラシックなサブエージェントツールに切り替えられるようになりました。このバージョンでは、Claude Code をルーティング経由で OpenAI Chat 形式に変換したときに最後の応答が失われる問題、Codex の集約モードで公式モデルが消える問題、トレイに Volcengine などの 5 時間枠が表示されない問題なども修正しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

---

### 新機能

**プロバイダーページに検索ボタンを追加。** これまでは ⌘F / Ctrl+F で検索を開くしかなく、この機能を知らない方も多くいました。現在は「プロバイダーを追加」の隣に検索ボタンがあり、名前、メモ、公式サイトに加えて、API アドレスでも検索できます。検索ボックスを閉じると一覧は全件表示に戻り、絞り込み結果のまま止まることはなくなりました。このボタンが不要な場合は、「設定 → 一般 → サイドバーとヘッダー」で「プロバイダー検索を表示」をオフにできます。ショートカットキーはそのまま使えます。

**Skills をワンクリックですべて更新。** これまでは、まず更新を確認し、一覧を「更新あり」に絞り込んでから、フィルターバーで「すべて更新」を探す必要がありました。現在は更新が見つかると「更新を確認」ボタンがそのまま「すべて更新（N 件）」に変わり、確認ダイアログには更新する各 Skill とその取得元のリポジトリが一覧表示されます。確定するとダイアログはすぐに閉じ、ボタンに更新の進捗が表示されます。再確認は「…」メニューに移りました。

**利用枠の数字の色が戻りました。** 4.0 では利用枠の文字をすべてグレーにしたため、残りが十分なのか、もうすぐ使い切るのかがひと目でわかりにくくなっていました。現在は 3.x の緑、オレンジ、赤の 3 色に戻し、色を付けるのは数字だけで、枠の名前と「残り」の文字はグレーのままです。残りが 20% を切ると色が変わってお知らせします（以前は 10%）。トレイの「残りわずか」も 20% を基準にしました。

**Codex の集約モードで、サブエージェントにクラシックツールを使わせられるように。** 新しい Codex のサブエージェントツールは、メインエージェントから渡すタスクをメインエージェント側のプロバイダーで暗号化させるため、サブエージェントが別のプロバイダーに切り替わると復号できず、エラーになるか空のタスクを受け取るだけでした。「設定 → アプリ設定 → Codex」で「集約モードでサブエージェントにクラシックツールを使う」をオンにすると、集約内のすべてのモデルが Codex のクラシックなサブエージェントツールを使い、タスクを平文で渡します。その代わり、`followup_task`、`interrupt_agent` などの新機能は使えません。スイッチはデフォルトでオフで、集約モードにのみ影響し、変更後は Codex の再起動が必要です。スイッチがオフのままこの状況になった場合、CC Switch はその場でエラーを返して原因を説明し、このスイッチを案内します。サブエージェントが空のタスクのまま動き続けたり、Codex が何度も再試行したりすることはなくなりました。

**Codex でアカウントを切り替えた後、バックグラウンドサービスの再起動を案内するように。** Codex のバックグラウンドサービスはログイン情報を読み直すとは限らず、アカウントを切り替えた後も切り替え前のアカウントを使い続けることがあります。これまでは集約モードでモデル一覧が変わったときにしか再起動を案内していませんでしたが、現在は直接接続、ルーティング、集約の 3 つのモードのどれでもアカウントを切り替えると案内し、ボタンを押して確認してから初めてバックグラウンドサービスを再起動します。Codex のデスクトップ版やエディター拡張機能を使っている場合は、完全に終了してから開き直すよう案内します。

**CC Switch に新しいバージョンがあるとき、サイドバーの「設定」に付く点が緑色になりました**。「設定」をクリックすると「情報」ページが直接開きます。「アプリ」に付くツールの更新の点はこれまでどおりです。

### 修正

- **Claude Code をルーティング経由で OpenAI Chat 形式のプロバイダーに変換したとき、最後の応答がまるごと失われていた問題。** 上流によっては、終了時に終了理由を送らなかったり、終了理由を送った後にさらに内容を追加したりするため、変換後の最後のテキストやツール呼び出しが正しく終了せず、Claude Code がその内容を捨てたうえ、再試行も発生していました。
- **Codex の集約モードで、ウェブ検索の履歴を含むセッションのコンテキストを圧縮すると 502 になっていた問題。** 圧縮時に CC Switch はリクエストからツール定義を削除していましたが、履歴にはウェブ検索や関数呼び出しといったツール呼び出しが残っているため、一部の上流はこうしたリクエストをそのまま拒否していました。現在は圧縮時にツール定義を残し、このターンではツールを呼び出さないようモデルに指示します。
- **Codex の集約モードで、公式アカウントをデフォルトにすると `/model` にサードパーティのモデルしか残らなかった問題。** CC Switch は PATH にある `codex` コマンドのバージョンで公式のモデル一覧を取得していますが、公式は 0.140 以前のバージョンには非表示のモデルしか返しません。Codex のデスクトップ版だけを使っている方は PATH に古いコマンドラインが残っていることが多く、公式モデルがすべて非表示になっていました。現在はこの PC で実際に使われている最新のバージョン（コマンドライン、デスクトップ版、エディター拡張機能のいずれも対象）で取得します。取得した一覧に表示できるモデルがない場合は、CC Switch に同梱の一覧に切り替え、Codex のアップグレードを案内します。
- **Codex でルーティング経由で Chat 形式のサードパーティのプロバイダーや GitHub Copilot を使うと、モデルカタログが公式エントリの変更に引きずられていた問題。** これまで CC Switch は、Codex のローカルキャッシュにある公式の gpt-5.5 エントリをもとにこうしたモデルのカタログを生成していたため、公式がこのエントリを変更するたび（非表示にする、新しいツール形態に変えるなど）にサードパーティのモデルにも反映されていました。キャッシュには GPT-5.5 が 10 月 14 日に提供終了になることも書かれており、終了後は切り替えのたびに Codex のコマンドラインを余分に 1 回起動する必要がありました。現在は常に CC Switch に同梱のテンプレートを使います。
- **CC Switch で管理している ChatGPT アカウントを削除したり、すべてログアウトしたりした後、そのアカウントに紐づいた Codex プロバイダーに切り替えられなかった問題。** これらのプロバイダーが削除済みのアカウントを指したままになっていました。現在は削除やログアウトのときに紐づけも一緒に解除し、プロバイダーは Codex 自身のログインに従うようになります。プロバイダーはクラウド同期されるため、解除するのはこの PC のアカウントの紐づけだけで、ほかのデバイスのアカウントの紐づけには影響しません。
- **npm でインストールした Claude Code を macOS、Linux で「アプリ」ページからアップグレードすると、実行できなくなっていた問題。** 前のバージョンで npm 12 でのインストールは修正しましたが、アップグレード時に呼び出す `claude update` は依然として npm 12 にインストールスクリプトを止められ、しかもアップグレード成功と表示していました。現在はアップグレード時にもインストールスクリプトの実行を許可します。Windows と WSL のアップグレード経路は今回変更していません。
- **Skills のインポートダイアログを閉じられなかった問題。** 「見つける」ページを一度開いていると、インポート時に「見つける」の一覧が GitHub からすべて再ダウンロードされるまで待つ必要があり、ネットワークが遅いとダイアログが固まったままになり、キャンセルも閉じることもできませんでした。
- **トレイで、Volcengine、智譜、MiniMax など 3 段階の利用枠があるプロバイダーの 5 時間枠が表示されなかった問題。** トレイは残りの少ない 2 つの枠しか表示しておらず、5 時間枠は最も頻繁にリセットされて普段いちばん多く残っているため、ほぼ常に省かれていました。現在は 3.x と同じくすべての枠を表示します。
- **ライトモードで、「アプリ」ページの「表示」列のスイッチがオンかオフか見分けにくかった問題。** オンは濃いグレー、オフは中間のグレーでしたが、現在はほかのスイッチと同じ色を使います。

**その他：**
- 中国語版の集約モードガイドを追加し、ユーザーマニュアルに、モデル一覧の取得、models.dev によるパラメータの補完、手動入力の違いの説明を加えました。
- 3 言語のユーザーマニュアルで、Linux のアプリ内ウィンドウボタンの設定場所を更新しました。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

**Codex でルーティング経由で Chat 形式のサードパーティのプロバイダーや GitHub Copilot を使っているセッション**は、アップグレード後に以前のセッションを続けると、コンテキストが自動で 1 回圧縮されます。

---

### 謝辞

[@SailingLoong](https://github.com/SailingLoong)（Claude Code をルーティング経由で使うと最後の応答が失われる問題）、[@ggbdpq](https://github.com/ggbdpq)（集約モードでのコンテキスト圧縮時の 502）、[@Komikawayi](https://github.com/Komikawayi)（Codex のアカウント切り替え後の再起動の案内）、[@CacinieP](https://github.com/CacinieP)（npm 12 での Claude Code のアップグレード）、[@SaladDay](https://github.com/SaladDay)（アカウント削除後に紐づけが残る問題の報告と最初の修正）、[@ljie-PI](https://github.com/ljie-PI)（Codex の GitHub Copilot プロバイダーの後続の整理）、[@Lingbou](https://github.com/Lingbou)（リリース工程での Linux インストールパッケージの確認）、[@Railgun-wiki](https://github.com/Railgun-wiki)（ユーザーマニュアルの更新）の貢献に感謝します。

問題の報告や提案をしてくださった [@zjyzhj](https://github.com/zjyzhj)、[@Camsyn](https://github.com/Camsyn)、[@Tison6](https://github.com/Tison6)、[@fpga-go](https://github.com/fpga-go)、[@j1406493495](https://github.com/j1406493495)、[@RichardZhengkay](https://github.com/RichardZhengkay)、[@spancerxing](https://github.com/spancerxing)、[@HansYeoh](https://github.com/HansYeoh) にも感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.5] - 2026-10-08

#### 4.0 正式版の最初の修正リリース

Codex で GitHub Copilot アカウントを使えるようになりました。使用量の「すべて」のヒートマップは直近 1 年だけでなく、記録のある最初の日までさかのぼって見られるようになりました。このバージョンでは、Claude Code を Responses プロトコル経由で GPT にマッピングしたときにサブエージェントが常に worktree に送られる問題と、Codex の集約モードで GLM などのモデルが `/model` から消える問題も修正しました。Linux の deb、rpm パッケージもアプリ内で更新できるようになりました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.4-ja.md) をご覧ください。

> **Linux の deb、rpm をお使いの方は、このバージョンを手動でインストールしてください。** インストール済みの deb、rpm 版には古いインストール種別の目印が残っているため、アプリ内でこのバージョンに更新しても権限不足と表示されます。4.0.5 を一度手動でダウンロードしてインストールすれば、それ以降は通常どおり自動更新されます。

---

### 新機能

**Codex で GitHub Copilot アカウントを使えるように。** Codex でプロバイダーを追加するときに「GitHub Copilot」プリセットを選び、「アカウント」で GitHub アカウントにログインするだけです。Claude Code ですでにログインした Copilot アカウントはそのまま使えます。Codex のルーティングをオンにする必要があります。Copilot ではモデルによって対応するプロトコルが異なるため、ローカルルーティングがモデルに応じて Responses か Chat Completions を自動で選びます。エディターの「上流フォーマット」で手動で指定することもできます。アカウントのプランによってコンテキストウィンドウが異なるため、プリセットはデフォルトで控えめな値を使います。「モデル一覧を取得」を押すと、お使いのアカウントの実際のウィンドウと推論レベルでモデルカタログを埋めます。

**「すべて」のヒートマップで全履歴を見られるように。** これまでは期間で「すべて」を選んでも、ヒートマップには直近 53 週しか表示されませんでした。現在もデフォルトは直近 53 週ですが、「もっと見る」を押すと 53 週ごとに 1 段ずつさかのぼって並び、記録のある最初の日まで表示します。各段には期間、Token 数、リクエスト数、コストを表示し、段どうしで色の濃さをそのまま比較できます。

### 修正

- **Claude Code を Responses プロトコル経由で GPT にマッピングすると、サブエージェントが常に worktree に送られていた問題。** Claude Code がサブエージェントを呼び出すとき、「分離方式」と「モデル」は省略可能なパラメータですが、Responses プロトコルは明示されていないと省略可能なパラメータを必須として扱うため、モデルが毎回値を入れていました。その結果、サブエージェントが worktree で実行され、git リポジトリの外ではそのまま失敗したり、サブエージェント自身に設定したモデルが上書きされたりしていました。現在は変換時にこれらのパラメータが省略可能であることを明示します。Responses プロトコルを使うプロバイダーと ChatGPT アカウントの両方が影響を受けていましたが、どちらも修正しました。
- **Codex の集約モードで、GLM などのモデルが `/model` に表示されなかった問題。** CC Switch はモデルカタログを生成するときに公式の gpt-5.5 エントリをテンプレートにしています。公式がこのエントリを非表示に設定したため、集約内のサードパーティのモデルもすべて一緒に非表示になっていましたが、集約の件数にはそれらが数えられたままでした。
- **Codex の MoArk プリセットで、`/model` にモデルが 1 つしか表示されなかった問題。** プリセットにモデルカタログが含まれていなかったため、Codex はデフォルトのモデルしか表示していませんでした。現在は 5 つのモデルがすべて表示され、コンテキストウィンドウ、画像入力、推論レベルも付きます。すでに追加済みの MoArk プロバイダーは自動では更新されないため、プリセットからもう一度追加してください。
- **Linux で deb、rpm からインストールした版で、アプリ内更新が権限不足と表示されていた問題。** これまで更新プログラムは deb、rpm のインストールを認識できず、AppImage と同じ方法で `/usr/bin` にファイルを書き込もうとしていました。現在は deb、rpm それぞれに専用の更新パッケージがあります。インストール済みの版では、先にこのバージョンを一度手動でインストールする必要があります。上の案内をご覧ください。
- **Linux の Wayland で、タイトルバーの最小化、最大化、閉じるボタンを押しても反応しなかった問題。** 初めてウィンドウを開いたときや、トレイからウィンドウを開き直した後に、ボタンの上に見えない領域が重なっていました。
- **Windows で MSI からアップグレードした後、タスクバーにピン留めしたアイコンが PC の再起動後に空白になっていた問題。** これまでショートカットはアップグレードのたびに削除されるアイコンキャッシュを指していましたが、現在はプログラム自体のアイコンを直接使います。以前ピン留めしたアイコンは、今回のアップグレード後にもう一度空白になることがあります。その場合はピン留めを外して、もう一度ピン留めしてください。今後のアップグレードでは起きなくなります。
- **npm 12 で Claude Code をインストールすると実行できず、Windows では互換性のないプログラムと表示されていた問題。** npm 12 はデフォルトで Claude Code のインストールスクリプトを実行しないのに、インストール成功と表示し、残るのはプレースホルダーのファイルだけでした。現在は「アプリ」ページのインストールとアップグレード、そしてコピーできるインストールコマンドのすべてで、このインストールスクリプトの実行を許可します。
- **ルーティングをオンにしていないとき、Grok Build の使用量が使用量統計に表示されるまで 10 分かかっていた問題**。現在は 1 分ほどで表示されます。

**その他：**
- ユーザーマニュアルと README を 4.0 の画面に合わせて更新しました。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままです。

**Linux の deb、rpm をお使いの方は、このバージョンを手動でインストールしてください。** その後は通常どおり自動更新されます。

**Windows をお使いの方**：アップグレード後にタスクバーにピン留めしたアイコンが空白になった場合は、ピン留めを外してもう一度ピン留めしてください。

---

### 謝辞

[@ljie-PI](https://github.com/ljie-PI)（Codex の GitHub Copilot 対応、[@ump45nose](https://github.com/ump45nose) と共同）、[@SailingLoong](https://github.com/SailingLoong)（サブエージェントが worktree に送られないように）、[@cenglin123](https://github.com/cenglin123)（集約モードで GLM モデルが消える問題）、[@lcgash](https://github.com/lcgash)（MoArk のモデルカタログ）、[@Lingbou](https://github.com/Lingbou)（Linux の deb、rpm の自動更新）、[@Railgun-wiki](https://github.com/Railgun-wiki)（Wayland のタイトルバーボタン）、[@Besty0728](https://github.com/Besty0728)（Windows のタスクバーアイコン）、[@funkpopo](https://github.com/funkpopo)（npm 12 での Claude Code のインストール、MoArk プリセットのレビュー）の貢献に感謝します。

同じ問題の修正や実装を提出してくださった [@Timetraps-x](https://github.com/Timetraps-x)、[@ggbdpq](https://github.com/ggbdpq)、[@c2519352073-star](https://github.com/c2519352073-star)、[@yukitakasama](https://github.com/yukitakasama)、[@liuziyuan](https://github.com/liuziyuan)、[@Suaig](https://github.com/Suaig) にも感謝します。

問題の報告や提案をしてくださった [@WK-Apollo](https://github.com/WK-Apollo)、[@caoguanjie](https://github.com/caoguanjie)、[@kirkchinese](https://github.com/kirkchinese)、[@ZMKC404](https://github.com/ZMKC404)、[@sunwayking](https://github.com/sunwayking)、[@Vistonz](https://github.com/Vistonz)、[@van23qf](https://github.com/van23qf)、[@echoescheng](https://github.com/echoescheng)、[@xlht4106](https://github.com/xlht4106)、[@YueZhang2019](https://github.com/YueZhang2019)、[@hueifeng](https://github.com/hueifeng)、[@jingzhang94](https://github.com/jingzhang94) にも感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.4] - 2026-10-07

#### 正式版（4.0.4）：新しい画面、新しい集約モード、より安全な設定切り替え

v4.0 の最初の正式版です。アプリ内で自動的に更新されます。4.0 プレビュー版のすべての内容に加え、プレビュー期間中の 4.0.1〜4.0.4 の修正と新機能を含んでいます。

CC Switch 史上最大規模のアップデートです。今回は、モデルへの接続方法、プロバイダーの切り替え方、そして増え続ける AI コーディングツールの管理方法という、CC Switch の最も核となる体験を見直しました。

サイドバーからトレイまで画面をすべて作り直し、アプリ、設定、使用量、セッションのそれぞれにわかりやすい居場所を用意しました。新しい集約モードでは、複数のプロバイダーのモデルを Claude Code や Codex の 1 つのモデル一覧にまとめ、クライアントの中でそのまま切り替えられます。使用量ページも作り直しました。リクエストごとにトークン使用量、コスト、出力速度を記録し、期間で「すべて」を選ぶと、過去 1 年間の日ごとの使用量をヒートマップで確認できます。セッション管理もゼロから書き直し、AI が各ターンで何をしたか、何を変更したか、どのステップで失敗したかがひと目でわかるようになりました。さらに設定書き込みの土台も作り直しました。プロバイダーの切り替えはファイル全体の書き直しから重要項目だけの置き換えに変わり、複雑さを大きく減らすと同時に、設定が失われる一連の問題を解消しています。MCP サーバーを Pi にも同期できるようになり、1 つの MCP 設定を 8 つの AI コーディングツールで同時に使えます。

> **3.x からアップグレードしますか？** プロバイダーの切り替え方、データベースのバージョン、いくつかの設定が変わっています。先に下の「アップグレードの前に」をご覧ください。

---

### 新しい画面

新しい画面はサイドバーレイアウトとオレンジのテーマを採用しています。アプリの切り替えに加え、MCP、Skills、プロンプト、セッション、アカウント、使用量といった共通機能にも、サイドバーから直接移動できます。

![新しい画面：サイドバー、モードタブ、プロバイダーカード](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/main-en.png)

- **モードがひと目でわかる**：各アプリページの上部に「直接接続 / ルーティング / 集約」の 3 つのタブがあります。タブを押しても表示が切り替わるだけで、設定は変わりません。実際にモードを切り替えるボタンには何が起きるかが書かれており、直接接続へはワンステップで戻れて、元に戻すこともできます
- **ツールの居場所ができました**：新しい「アプリ」ページで、各 AI コーディングツールのバージョン、インストール場所、入手元をまとめて確認でき、インストール、アップグレード、一括アップグレードもここから行えます
- **すっきりしたプロバイダー追加パネル**：検索してプリセットを選び、フォームに入力するだけです。検索は中国語名やドメインにも対応し、同じ事業者のプランや地域違いは 1 行にまとめられるため、Claude のプリセットは行数が大幅に減りました。プリセットプロバイダーのおすすめ強調表示もすべて廃止しました
- **残量で表示する利用枠**：カードには「5時間 残り 94%」「残高 8.99 CNY」のように表示され、各枠の後ろにはリセットまでの残り時間（例：「⏱ 2h30m」）も表示されます。普段は控えめなグレーで、割合の枠は 10% を切ると太字になり、残高は使い切ったときにだけ赤くなります。利用枠をクリックすると再取得し、その結果も表示します。Codex のサブスクリプションでは、残りのリセット回数と有効期限も表示されます。ChatGPT のサブスクリプションでは Codex Credits の残高も、API 価格でドルに換算して表示します
- **アプリごとに整理したトレイ**：各行に「名前 · モード · プロバイダー · 利用枠」を表示し、サブメニューには今切り替えられるプロバイダーだけを並べます。トレイアイコンのドットは、本当に対応が必要なときだけ表示されます
- **用途別の設定**：一般、アプリ設定、ローカルルーティング、ネットワーク、データ、情報に分類しました。ローカルルーティングのサービス状態、待ち受けアドレス、フェイルオーバー設定も 1 か所にまとまっています
- **編集はダイアログではなくページで**：プロバイダー、MCP、プロンプトはいずれもコンテンツ領域にページ全体で開いて編集し、サイドバーはそのまま使えます。未保存の変更があるときにサイドバーをクリックしたり、⌘, を押したり、トレイから切り替えたりすると、先に確認します

![アプリページ：各 AI コーディングツールのバージョン、インストール、アップグレードを一元管理](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/apps-en.png)

既存ユーザーには、初回起動時に主な機能の移動先を説明する短い案内が表示されます。その後は更新のたびに、初めて開いたときに更新の概要が表示されます。もう一度見たいときは、「設定 → 情報」の「最近の更新」をクリックしてください。

---

### 集約：複数のプロバイダーを 1 つのモデル一覧で

これまでは別のプロバイダーのモデルを使いたいとき、CC Switch に戻ってプロバイダーを切り替え、それからクライアントに戻る必要がありました。

今は**集約**モードをオンにしてプロバイダーをいくつか追加すると、それぞれのモデルが Claude Code や Codex のモデル選択画面にまとめて表示されます。選んだモデルに応じてリクエストがそのプロバイダーへ直接送られるので、クライアントから離れる必要はありません。

![Codex のモデル選択画面に複数プロバイダーのモデルが並ぶ様子](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/agg-codex-en.png)

- **いつでも追加・削除**：プロバイダーカードの「追加」「削除」を押すだけです。さらに 1 社をデフォルトプロバイダーに選ぶと、集約モデルを指定していないリクエストはそこへ送られます
- **モデルをひと目で見分けられる**：モデル名の後ろには提供元のプロバイダーが付き（例：「Kimi K3（Kimi For Coding）」）、説明には上流の実際のモデル ID とコンテキストウィンドウ（例：`kimi-k3 · 256K`）が表示されます
- **シンプルな設定フォーム**：「集約」タブでプロバイダーを追加・編集するときは、接続情報とモデル一覧を 1 ページにまとめ、必要な項目だけを入力できます。「直接接続」「ルーティング」タブでは完全なフォームを使います
- **Codex で混在させてもエラーにならない**：公式アカウントをデフォルトにすると、公式モデルとサードパーティのモデルが並んで表示されます。異なるプロバイダーのモデルを行き来しても、コンテキスト圧縮や推論の状態が引き継がれます
- **同じセッション内でモデルを変更**：セッションの途中で別のモデルに切り替えられます。ただし切り替えるたびに新しいモデルでプロンプトキャッシュを作り直すため、切り替え直後の 1 ターン目は料金が明らかに高くなります
- **再起動のお知らせ**：Codex のモデル一覧が変わると再起動を促します。Codex CLI はバナーからワンクリックでバックグラウンドサービスを再起動できます。Claude Code の集約モデルの変更はすぐに反映され、再起動は不要です

![集約モード：デフォルトプロバイダー 1 社と、追加済みの 6 社](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/agg-en.png)

集約は手動でオンにする機能で、現在は Claude Code と Codex に対応しています。Claude Code の集約モデル一覧には Claude Code 2.1.243 以降が必要です。選んだモデルごとにリクエストを振り分ける仕組みのため、フェイルオーバーはありません。

| モード | リクエストの流れ | 向いている使い方 |
|------|-----------|--------|
| **直接接続** | クライアントがプロバイダーに直接接続 | 普段の利用 |
| **ルーティング** | ローカルルーティング経由で 1 社に転送。プロトコル変換やフェイルオーバーが可能 | プロトコルが合わないとき、フェイルオーバーが必要なとき |
| **集約** | ローカルルーティング経由で、モデルごとに複数社へ振り分け | 1 つのセッションで複数社のモデルを使い分けたいとき |

> **opencodex への敬意**
>
> 集約モードは [opencodex](https://github.com/lidge-jun/opencodex) から多くを学び、参考にしています。モデル ID にプロバイダーの接頭辞を付けて、複数社のモデルを Claude Code や Codex の選択画面に同時に並べること。サードパーティのモデルでも Codex がコンテキスト圧縮を行えるようにすること。バックグラウンドサービスが古いモデル一覧を使い続けていないか検知して再起動を促すこと。これらの発想はすべて opencodex の探求から生まれたものです。この成果をオープンソースとして公開してくださった opencodex の作者（[@lidge-jun](https://github.com/lidge-jun)）とコントリビューターの皆さんに感謝するとともに、そのオープンソース精神に心からの敬意を表します！
>
> 「あらゆるモデルを Codex と Claude Code で使う」ことに特化したツールをお探しなら、opencodex をぜひお試しください！

---

### 使用量

**使用量ページ**では、指標、トレンドグラフ、リクエストログ、そしてプロバイダー、モデル、料金の各統計表を作り直し、すべてページ送りに対応しました。新しい「すべて」の期間では、53 週分のヒートマップで日ごとの使用量を表示します。広い範囲の集計でも、ウィンドウが固まらなくなりました。

![使用量：53 週ヒートマップとリクエストログ](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/usage-en.png)

- **出力速度**は、最初のトークンまでの待ち時間を除いた生成時間だけで計算するようになりました。ルーティングを使っていなくても、Claude Code や Codex のセッションログから取り込んだリクエストには推定速度が「≈」付きで表示されます
- **モデル表に「成功率」と「速度」の 2 列を追加しました**。「平均コスト」列はなくなり、コストにマウスを重ねると確認できます
- **プロバイダー表とモデル表がキャッシュ token も集計するようになり**、各行の合計が上部の総 token 数と一致します
- ルーティングを使っていないときにセッションログから取り込んだ使用量は、プロバイダー名が「Claude Code · セッションログ」のように表示され、マウスを重ねるとプロバイダーを区別できない理由が表示されます
- 使用量の記録は別スレッドで書き込むようになり、ディスクが遅くてもルーティングサービスを遅くしません

---

### プロバイダーを切り替えても、設定はそのまま

今回のアップデートで最も重要な内部の変更です。対象は Claude Code、Codex、Gemini CLI、Grok Build、Claude Desktop です。

CC Switch を公開した 2025 年 8 月当時、API のエコシステムは今ほど成熟しておらず、公式とサードパーティのプロバイダーの間で API の形式が大きく異なることも珍しくありませんでした。そのため当初の設計では、切り替えのたびに設定ファイル全体を上書きする方式を選びました。しかしこの選択は、一連の問題と複雑さを生むことになりました。エコシステムが成熟した今こそ、作り直すときです。

**これまで**：プロバイダーを切り替えると、そのプロバイダーに保存されたスナップショットで設定ファイル全体を書き直していました。`settings.json` に追加した hooks、プラグイン、権限設定や、`config.toml` に追加した MCP サーバーは、切り替え時に失われるか、特定のプロバイダーのスナップショットに取り込まれ、別のプロバイダーに切り替えると消えてしまっていました。

**これから**：切り替えで置き換えるのは、エンドポイント、認証情報、モデル、プロトコルと、そのプロバイダー独自のスイッチだけです。それ以外はすべてそのまま残ります：

- TOML と `.env` ファイルでは、変更しない行はコメントや順序も含めて 1 バイトも変わりません
- JSON ファイルでは、ほかのすべてのキーの値と順序が保たれます
- 共有設定はもともと設定ファイルに残るため、「共通設定スニペット」機能は不要になりました

**エディターの下部に、切り替え後の設定ファイルのプレビューが表示されます**。ここで編集した全体設定は設定ファイルに書き込まれ、保存前にはほかのプログラムがファイルを変更していないかも確認します。

新しい書き込みの仕組みは、いくつもの保護も備えています：

- 設定ファイルの形式に誤りがある場合は書き込みを中止し、元のファイルには手を付けません
- 書き込み前に外部での変更を確認し、ほかのプログラムが保存したばかりの内容を上書きしません
- 複数のファイルを同時に変更するときは、先に操作内容を記録します。途中で予期せず終了しても、次回起動時に自動で後始末をするため、中途半端な状態で止まることはありません
- 新バージョンが各ファイルに初めて書き込む前に、元の状態のバックアップを取ります
- キーを含む設定ファイルは、本人だけが読み書きできるようにしています

ルーティングのオン・オフも、設定全体の「バックアップと復元」に頼らなくなりました。Codex をサードパーティのプロバイダーに切り替えたときに上書きされる ChatGPT のログイン情報はローカルに一時保存され、公式アカウントに戻すと自動で復元されます。

---

### セッション管理：AI コーディングのすべてをはっきりと

AI コーディングツールは各セッションの記録をローカルに丸ごと保存していますが、元の記録は何千行もの JSON で、そのまま読むのはほぼ不可能です。今回のバージョンではセッション管理をゼロから書き直し、記録をできる限り読みやすくしたうえで、トークン使用量と料金の集計も加えました。

![セッションビューア：実行過程の要約、ツール呼び出しの詳細、会話の目次](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/session-en.png)

- **9 つのクライアントを同じ読み方で**：Claude Code、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes、Pi、MiniMax Code の記録を構造化して解析し、本文、思考、ツール呼び出し、ツール結果、画像をそれぞれの形で表示します
- **1 ターンの作業を 1 行に要約**：AI の長い一連の操作を「実行過程 · 44 ステップ · コマンド 27 件 · 2 ファイルを変更 · 1 件失敗 · 27m45s」のように 1 行にまとめます。失敗したコマンドは赤で表示され、展開すると引数、出力、終了コードを確認できます。ファイルの読み込みや検索が続く部分は「N ファイルを参照、N 回検索」にまとめられます
- **会話の目次**：右側にあなたの各プロンプトと、そのターンのステップ数や結論を一覧表示します。失敗したステップがあるターンには赤いドットが付き、クリックするとその場所へ移動します
- **3 つの表示**：「すべて」で全過程を、「会話」であなたと AI のやり取りだけを、「変更」で変更されたファイルだけを表示します
- **セッションの全体像をひと目で**：上部にプロジェクトのディレクトリ、開始・終了時刻、プロンプト数、ツール呼び出し数、モデル、合計トークン数、API 価格で計算した料金を表示します
- **セッション内検索**：一致した内容が折りたたまれたツール出力の中にあっても、自動で展開して表示します。長いセッションでも入力がもたつきません
- **読んだらそのまま作業再開**：よく使うターミナル（Ghostty など）でワンクリックでセッションを再開でき、再開コマンドのコピーもできます。Markdown へのエクスポートや、1 ターン単位・会話全体のコピーにも対応しています
- **見つけやすい一覧**：プロジェクト別・時間別にグループ化し、タイトル、ディレクトリ、最初と最後のメッセージ、セッション ID で検索できます。一括削除にも対応しています
- OpenCode 2.x と、Gemini CLI の新しい JSONL 形式のセッションに対応し、Hermes のセッションも正しく開けるようになりました

セッションビューアの刷新は [@Owlbay](https://github.com/Owlbay) が中心となって進めてくれました。Owlbay の多大な尽力に感謝します。

---

### Pi への MCP 同期

Pi 1.0 には MCP が組み込まれており、設定形式は Claude Code と同じです。MCP ページで Pi への同期をオンにすれば、既存の MCP サーバーを Pi でそのまま使えます。Claude Code、Codex、Gemini CLI、Grok Build、OpenCode、Hermes、MiniMax Code と合わせて、1 つの MCP 設定で 8 つの AI コーディングツールを同時に管理できます。

- **接続に関するフィールドだけを書き込む**：タイムアウト、ツールの公開範囲、OAuth といった Pi 独自の設定はそのまま残ります
- **同期をオフにしてもエントリは削除しない**：Pi 側で無効としてマークするだけなので、再びオンにしたときも設定は残っています
- **対応していない設定はその場で知らせる**：Pi が対応していない SSE トランスポートや、名前に特殊文字を含むサーバーはファイルに書き込みません

Pi への MCP 同期は [@Owlbay](https://github.com/Owlbay) と [@LystranG](https://github.com/LystranG) が実装してくれました。

---

### その他の改善

- **Claude Code のクイックトグル**：「auto mode のサーバー側チェックを無効化」を追加しました。Claude Code 2.1.281 以降、サードパーティのゲートウェイやローカルルーティングを経由すると、セッションごとに一度「条件を満たしていない」という案内が出ます。チェックを入れるとローカルのチェックだけを使い、この案内は出なくなります。新しく作成するサードパーティのプロバイダーではデフォルトでオンです。公式のエンドポイントではオンにしないでください。各クイックトグルの後ろには「?」を付け、そのトグルが何をするのか、グローバル設定なのかプロバイダーごとに切り替わるのかを説明します
- **MCP**：複数のサーバー設定をまとめて貼り付けられ、JSON、TOML、Codex、OpenCode の形式を認識します。あるアプリへの書き込みに失敗してもそのアプリだけ再試行でき、1 つのサーバーのエラーがほかのサーバーに影響しなくなりました
- **Skills**：「インストール済み」と「見つける」を 1 ページに統合し、ワンクリックで一括更新できます。同期方法は自動、シンボリックリンクのみ、コピーのみから選べます。インストール済み一覧のヘッダーには全選択のチェックボックスを追加しました
- **プロンプト**：8 つのアプリのプロンプトを 1 ページで管理でき、ほかのアプリへのコピー、既存ファイルの取り込み、削除の取り消しに対応しました
- **アカウント**：アカウント、再ログインの入口、利用枠の残量がひと目でわかります
- **バックアップがひと目でわかる**：「バックアップと復元」に展開できる「その他のバックアップ」を追加し、`~/.cc-switch` にある各種バックアップのパス、サイズ、件数を一覧にしました。保存場所を開くことも、種類ごとまとめて削除することもでき、削除する前に何が失われるかを説明します
- **モデル情報の自動補完**：取得したモデルを選ぶと、プリセットと models.dev からコンテキストウィンドウ、出力上限、推論レベル、入力の種類を補完します。入力済みの値は上書きしません
- **Claude Desktop**：モデルマッピングを使うと、ローカルルーティングのサービスが自動で起動し、不要になると自動で停止します
- **OpenCode**：OpenCode 2.0 の新しいプロバイダー設定に対応し、新旧どちらの形式も読み書きできます。形式に誤りがあればどのフィールドかを具体的に示します。思考レベルを選べるようになり、推論に対応していることがわかっているモデルには自動でマークを付けます。レベルは OpenCode 自身が生成します。同期しても `opencode.jsonc` のコメントや書式が保たれ、OpenCode 2.x の使用量にも対応しました
- **MiniMax Code**：「アプリ」ページからインストールとアップグレードができ、新しいプロバイダーを作るときにプロバイダーキーを自分で指定できます
- **プリセットと料金**：Command Code、OpenCode Zen（Claude Code、Codex。OpenCode Go と 1 行にまとめています）、MoArk（Claude Code、Codex、Pi、OpenCode、OpenClaw）のプリセットを追加し、Claude Opus 5.5、GPT-6 Sol / Luna、MiMo V2.6 などの料金を更新しました。既存のプリセットすべてに正式なアイコンが付きました
- **ログで原因を調べやすく**：プロバイダーの切り替えや、ルーティング・集約への出入りのたびに、どこからどこへ切り替えたか、結果はどうだったかをログに記録します
- **プロジェクト切り替えはデフォルトで非表示**：ほとんどのユーザーは「プロジェクト」を使わないため、新規インストールではメイン画面とトレイにプロジェクト切り替えを表示しません。必要なときは設定でオンにしてください。すでに使っている場合は影響ありません

---

### アップグレードの前に

**設定の置き場所が変わりました。** 共有設定はクライアントの設定ファイルにそのまま残り、「共通設定スニペット」機能は廃止されました。クライアント内で一時的に選んだモデルや推論強度は、別のプロバイダーに切り替えて戻すと、プロバイダーに設定された値に戻ります。固定したい場合は、プロバイダーエディターで保存してください。

**一部の修正は、一度切り替えると反映されます。** Codex のモデルカタログとセッション履歴の分類に関する修正は、CC Switch が次に Codex の設定を書き込んだときに適用されます。アップグレード後にプロバイダーを一度切り替えてください。既存の MCP 設定は一度同期し直すと、古い `type` フィールドが削除されます。

**切り替え後は案内に従って再起動してください。** Codex、Gemini CLI、Grok Build はモデルを切り替えたあとに再起動が必要です。Codex の集約の一覧を変更したあとも再起動が必要です。Claude Code の集約モデルの変更では再起動は不要です。

**データベースの構造がバージョン 20 になりました。** アップグレード前のデータベースは `~/.cc-switch/backups/` に自動でバックアップされます（`db_backup_` で始まるファイル）。その後 3.x に戻すと、「データベースのバージョンが新しすぎます」と表示されます。

**既存のカードはそのままです。** プリセットの更新は新しく作成するプロバイダーにのみ適用されます。たとえば既存の Claude プロバイダーに「auto mode のサーバー側チェックを無効化」が自動で付くことはないため、必要な場合はエディターでチェックを入れてください。新しい料金で補完されるのは、これまで $0 で記録されていたリクエストだけで、それ以外の過去の料金は再計算されません。

**Claude Code の集約モードには 2.1.243 以降が必要です。** 集約したモデルは、Claude Code で追加された `modelPicker` 設定を通じて `/model` に表示されます。それより前のバージョンはこの設定を無視するため、`/model` に集約したモデルが表示されません。`claude --version` でバージョンを確認し、`claude update` でアップグレードできます。

**いくつかの設定を廃止しました。** プロバイダーのコスト倍率（中継サービスの価格にはすでに倍率が含まれているため、さらに掛けると計算がずれます）、接続チェックの詳細設定（現在は組み込みの既定値を使用します）、Claude の「Teammates モード」と「最大強度思考」の 2 つのクイックトグル（現在はどの Claude Code セッションにもチーム機能が組み込まれています。最大強度思考はすべてのセッションを最も高価なレベルに固定してしまうため、必要なときはセッション内で `/effort max` を使ってください）です。設定にすでに書かれている変数は削除されません。

---

### 修正

- **ChatGPT アカウントで使う Claude Code の会話が 400 エラーで止まる問題。** 公式の Codex バックエンドが思考の記録にフィールドを 1 つ追加したため、次のリクエストが拒否されていました。すでにエラーになった会話も、現在は自動で復旧します
- **Claude Code を GPT や Grok にマッピングすると、思考をオフにしても全力で推論する問題。** 現在は思考をオフにすると推論強度を low に下げ、変換先のモデルが対応していないレベルも自動で調整します。GPT-5.x pro で `/effort low` を使っても 400 エラーにならなくなりました
- macOS で `⌘Q`、Dock の「終了」、ログアウトで終了したあと、クライアントが停止済みのローカルルーティングを向いたままになる問題
- Codex 公式ルートの応答がなかなか表示されず、使用量が 0 と記録される問題
- Codex のモデルカタログで、GPT モデルの公式プロンプト、ツール機能、推論レベルが失われる問題
- Codex 0.158 以降、MCP 設定の `type` フィールドが原因でエラーになり、起動すらできなくなる問題
- MiniMax のツール呼び出しで引数の解析に失敗する問題と、一部モデルの思考内容が本文に混ざって表示される問題
- 一部の上流がストリーミング応答で LF と CRLF の改行を混在させると、ツール呼び出しが失われる問題
- 上流がリクエストを拒否したのに「出力の上限に達した」と報告される問題。現在は上流のエラーとして、理由とともに正しく報告します
- Claude Desktop で OpenCode Go を使うと `400 MissingSessionID` になる問題。ローカルルーティングが自動でセッション ID を補うようになりました
- Skill のインポート時にチェックした他のアプリに、実際には Skill が届かない問題と、Skills の同期で OpenClaw のディレクトリ内にある同名フォルダーを誤って削除する問題
- プロンプトを追加・取り込みしたときに、手書きのプロンプトファイルが空になることがある問題
- WSL 環境の Codex が起動とセッションのスキャンを遅くする問題
- 時刻 MCP プリセットが起動直後に終了する問題。`uvx mcp-server-time` を使うように変更しました（すでに追加したサーバーは、コマンドを `uvx`、引数を `mcp-server-time` に手動で変更してください）
- 一部の CLI をアップグレードすると、npm のコピーが余分にインストールされる問題
- 古いログを整理してもデータベースファイルが小さくならない問題
- 設定の「保存してサービスを再起動」で、実際にはサービスが再起動されない問題
- macOS でアプリ内更新や設定ディレクトリの変更の後に再起動すると、新しいウィンドウがほかのアプリの後ろに隠れる問題（今回のアップグレードでの再起動は旧バージョンが行うため、次回の更新から反映されます）
- Grok Build の「API Key を取得」が公式サイトのトップページを開く問題と、Hermes と OpenClaw の Xiaomi MiMo プリセットがデフォルトで画像に対応しないモデルを使う問題

---

### 4.0.0 プレビュー版からの変更点

4.0.0〜4.0.3 のプレビュー版をすでにインストールしている方向けに、プレビュー期間中の変更をこの節にまとめました。上の本文にはこれらの内容がすでに含まれています。

**新機能**：Claude Code の「auto mode のサーバー側チェックを無効化」クイックトグルと各トグルの説明、Pi 1.0 への MCP 同期、MCP とプロンプトのページ全体での編集と離れる前の保存確認、「その他のバックアップ」の一覧、Codex Credits の残高、OpenCode 2.0 の新しいプロバイダー設定と思考レベル、使用量のモデル表の成功率と速度の列、OpenCode Zen と MoArk のプリセット、インストール済み Skill の全選択、切り替えログ、更新後の更新概要の表示。

**修正**：ChatGPT アカウントの会話の 400 エラー、思考をオフにしても全力で推論する問題、Claude Code の集約モードで `/model` の先頭に同じモデルが 4 行並ぶ問題、Skill のインポート時にチェックしたアプリに届かない問題、他のツールが Codex のモデルカタログ設定を変更するとモデルマッピングと集約モデルが効かない問題、Gemini CLI のセッションが読み込めない問題、WSL 環境の Codex がスキャンを遅くする問題、上流のエラーが出力の上限として報告される問題、Claude Desktop で OpenCode Go を使うと 400 になる問題、ストリーミングでツール呼び出しが失われる問題、使用量の表がキャッシュ token を数えていなかった問題、使用量の書き込みがルーティングを遅くする問題、時刻 MCP プリセットが起動直後に終了する問題、Codex の使用量同期が止まることがある問題、そしてサイドバーのアニメーション、区切り線、推論レベルを多く選ぶと行が広がる問題、期間選択の枠線、アイコンを枠いっぱいに表示するなどの画面の細部。

**使い心地の改善**：Claude Code の集約モデルを変更しても再起動が不要になりました。プロバイダーのフォームは開いているタブに合わせて切り替わり、Codex の完全なフォームでは取得したモデルをモデルマッピングの表に直接追加できます。Claude の「Teammates モード」と「最大強度思考」のクイックトグルを削除しました。

**4.0.4 で新たに加わった変更**：
- macOS でアプリ内更新や設定ディレクトリの変更の後に再起動すると、新しいウィンドウが最前面に表示されるように
- 新規インストールではプロジェクト切り替えをデフォルトで非表示に
- 使用量ページでウィンドウが狭いとき、リクエストログの速度列が横スクロール領域の外に押し出されないように
- 「情報」ページのスターのお願いを独立した 1 行にし、閉じられるように

---

### 謝辞

このバージョンに貢献してくださった皆さんに感謝します：

[@Owlbay](https://github.com/Owlbay)（セッションビューアの刷新、使用量ヒートマップとパフォーマンス、ページ全体での編集と未保存の確認、Pi への MCP 同期、時刻 MCP プリセット、MiMo プリセット）、[@qyinter](https://github.com/qyinter)（UI/UX の大幅な磨き込み）、[@allenxu09](https://github.com/allenxu09)、[@parkavenue9639](https://github.com/parkavenue9639)、[@ggbdpq](https://github.com/ggbdpq)、[@SailingLoong](https://github.com/SailingLoong)、[@DEAN-Cherry](https://github.com/DEAN-Cherry)、[@LystranG](https://github.com/LystranG)、[@lcgash](https://github.com/lcgash)、[@Chris-Xie369](https://github.com/Chris-Xie369)、[@fisHarly0](https://github.com/fisHarly0)、[@minc-nice-100](https://github.com/minc-nice-100)、[@funkpopo](https://github.com/funkpopo)、[@ISuuuu](https://github.com/ISuuuu)、[@tingfeng347](https://github.com/tingfeng347)、[@Hexc01](https://github.com/Hexc01)、[@zhengkaics](https://github.com/zhengkaics)、[@7ten7](https://github.com/7ten7)、[@2doright](https://github.com/2doright)、[@RemindZ](https://github.com/RemindZ)、[@M3chD09](https://github.com/M3chD09)、[@Richard-Zhang1019](https://github.com/Richard-Zhang1019)、[@YuxuZhou-CN](https://github.com/YuxuZhou-CN)、[@Eureka0w0v0](https://github.com/Eureka0w0v0)、[@Ne1ther](https://github.com/Ne1ther)、[@h6rime](https://github.com/h6rime)、[@bigben446](https://github.com/bigben446)、[@szupzj18](https://github.com/szupzj18)、[@AnxForever](https://github.com/AnxForever)

詳しい問題報告、調査、提案で原因の特定を助けてくださった [@PnutCN](https://github.com/PnutCN)、[@Aaron-WealthTech](https://github.com/Aaron-WealthTech)、[@RuriLothlorien](https://github.com/RuriLothlorien)、[@Ming-Sir-69](https://github.com/Ming-Sir-69)、[@juntaosun](https://github.com/juntaosun)、[@killServer0](https://github.com/killServer0)、[@shangchaovo](https://github.com/shangchaovo)、[@gsmchen](https://github.com/gsmchen)、[@winter-maple](https://github.com/winter-maple)、[@guangzh3n](https://github.com/guangzh3n)、[@AltCtrlFn](https://github.com/AltCtrlFn)、[@R-Tsubasa](https://github.com/R-Tsubasa)、[@Lingbou](https://github.com/Lingbou)、[@Enough1122](https://github.com/Enough1122)、[@IAld010](https://github.com/IAld010) にも感謝します。

[opencodex](https://github.com/lidge-jun/opencodex) プロジェクトにも特別な感謝を。集約モードの多くの設計は、そのオープンソースでの探求の恩恵を受けています。

issue を報告してくださった方、問題の再現に協力してくださった方にも感謝します。技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.3] - 2026-10-06

#### 4.0 プレビュー版の 3 つ目の修正リリース

このバージョンでは、Claude Code を GPT や Grok にマッピングしたときに思考をオフにしても全力で推論してしまう問題と、Skill のインポート時にチェックした他のアプリに実際には Skill が届かない問題を修正しました。Claude Desktop でも OpenCode Go を問題なく使えるようになりました。Claude Code のクイックトグルに「auto mode のサーバー側チェックを無効化」が加わり、すべてのトグルに説明が付きました。MCP とプロンプトはページ全体で編集するようになり、離れる前に保存を促します。「バックアップと復元」ではすべてのバックアップが使っている容量を確認でき、ChatGPT サブスクリプションでは Codex Credits の残高が表示されます。プリセットに OpenCode Zen と MoArk を追加しました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.0-ja.md) をご覧ください。

> **プレビュー版は自動更新されません。** アプリ内の更新は正式版のみが対象です。4.0.0〜4.0.2 をインストール済みの場合は、このページから 4.0.3 をダウンロードして手動でインストールしてください。

---

### 新機能

**Claude Code のクイックトグル：auto mode のサーバー側チェックを無効化。** Claude Code 2.1.281 以降、auto mode はまず公式のサーバー側チェックを呼び出しますが、サードパーティのゲートウェイやローカルルーティングを経由するとチェックできず、セッションごとに一度「条件を満たしていない」という案内で止まっていました。Claude のプロバイダーエディターに「auto mode のサーバー側チェックを無効化」を追加しました。チェックを入れるとローカルのチェックだけを使い、この案内は出なくなります。新しく作成するサードパーティのプロバイダーではデフォルトでオン、公式やクラウドベンダーのプロバイダーではオフです。公式のエンドポイントでもオンにしないでください。また、これまでプロバイダーの設定に書いた `CLAUDE_CODE_AUTO_MODE_SERVER` は切り替え時に `settings.json` へ書き込まれていませんでしたが、プロバイダーと一緒に切り替わるようになりました。

**すべてのクイックトグルに説明を追加。** Claude の設定エディター上部にある各クイックトグルの後ろに「?」を付け、そのトグルが何をするのか、いつ使うのか、グローバル設定なのかプロバイダーごとに切り替わるのかを一文で説明します。

**MCP とプロンプトをページ全体で編集し、離れる前に保存を促すように。** MCP サーバーとプロンプトの編集はダイアログではなく、コンテンツ領域にページ全体で開くようになりました。サイドバーとウィンドウのドラッグ領域はそのまま使えます。プロバイダーの編集ページも幅の制限がなくなり、ウィンドウに合わせて広がります。未保存の変更があるときにサイドバーをクリックしたり、⌘, を押したり、トレイから切り替えたりすると、先に確認します。戻る、キャンセル、Esc はこれまでどおりそのまま閉じます。

**「バックアップと復元」ですべてのバックアップを確認できるように。** これまでここにはデータベースのバックアップしか表示されず、`~/.cc-switch` にある他のバックアップは気づかないうちに大きくなっていました。Codex セッションの移行バックアップは数 GB になることもあります。データベースの一覧の下に展開できる「その他のバックアップ」を追加し、Skill アンインストール時のバックアップ、Codex セッションの移行バックアップ、設定ファイル初回書き込みバックアップ、Hermes と OpenClaw の設定のバックアップ、旧バージョンが残したファイルなどを一覧にしました。各項目にパス、サイズ、件数を表示し、ファイルマネージャーで開くことも、種類ごとまとめて削除することもできます。削除する前に何が失われるかを説明します。たとえば Codex セッション統合の移行バックアップを削除すると、「Codex セッション履歴を統一」をオフにするときに「バックアップから復元」ができなくなります。

**ChatGPT サブスクリプションの Codex Credits 残高を表示。** Credits の残高があるときは、展開した上限の詳細と「アカウント」画面に「Credits」の行が加わり、残高と API 価格で換算したドル額（1 Credit は約 0.04 ドル）を表示します。Credits は上限に達した後にしか消費されないため、プロバイダーカードには普段は表示されず、いずれかの上限に達したときだけ表示されます。

**OpenCode 2.0 の新しいプロバイダー設定に対応。** OpenCode 2.0 では `providers` に新しい形式でプロバイダーを書けます。これまで CC Switch は従来の `provider` しか認識しなかったため、新しい形式のプロバイダーが見えず、書き込みも OpenCode が読まない場所に入っていました。現在はどちらの形式も読み書きでき、新しい形式のプロバイダーは JSON エディターで編集します。保存時にはコメントを残し、形式に誤りがあればどのフィールドかを具体的に示します。

**使用量の「モデル」タブに成功率と速度を追加。** 「プロバイダー」タブと同じく、モデルの統計にも「成功率」と「速度」の 2 列が加わりました。「平均コスト」列はなくなり、コストにマウスを重ねると確認できます。

**その他：**
- インストール済み Skill 一覧のヘッダーに全選択のチェックボックスを追加しました。現在の検索と絞り込みで表示されている行が対象です。
- プロバイダーの切り替えや、ルーティング・集約モードへの出入りのたびに、どこからどこへ切り替えたか、結果はどうだったかをログに記録するようになりました。「切り替えを押しても何も起きない」問題を調べやすくなります。
- 新しいプリセット：OpenCode Zen（Claude Code、Codex。OpenCode Go と 1 行にまとめています）、MoArk（Claude Code、Codex、Pi、OpenCode、OpenClaw）。

### 修正

- **Claude Code を GPT や Grok にマッピングすると、思考をオフにしても全力で推論していた問題。** Claude Code は思考をオフにしても `high` の推論強度を送るため、OpenAI 形式に変換した後も上流は全力で推論していました。現在は思考をオフにすると推論強度を `low` に下げます。変換先のモデルが対応していないレベルも、そのモデルが受け付けるレベルに自動で調整します。たとえば GPT-5.x pro は `low` を受け付けないため、これまでは `/effort low` を使うとそのまま 400 エラーになっていました。Fable や Opus 5.5 のように思考をオフにできないモデルは、マッピング後も思考を維持します。
- **Skill のインポート時にチェックした他のアプリに、実際にはその Skill が届いていなかった問題。** これまではチェック状態を記録するだけで、画面上は有効と表示されているのに、対応するアプリの Skills ディレクトリにはファイルがありませんでした。現在はインポート時に直接コピーします。コピーに失敗したアプリは有効としてマークせず、インポート結果に表示します。
- **Claude Desktop で OpenCode Go を使うと `400 MissingSessionID` になっていた問題。** OpenCode Go はリクエストごとにセッション ID を要求しますが、Claude Desktop は送りません。現在は、OpenCode へのリクエストにセッション ID がない場合、ローカルルーティングが自動で補い、同じ会話では常に同じ ID を使います。
- **一部の上流のストリーミング応答でツール呼び出しが失われていた問題。** ストリーミング応答の中で LF と CRLF の改行を混在させる上流があり、これまではイベントを誤って区切っていたため、Claude Code が OpenAI Chat 上流のツール呼び出しを受け取れませんでした。
- **使用量のプロバイダー表とモデル表がキャッシュ token を数えていなかった問題。** これまでの表は新規入力と出力しか合計しておらず、キャッシュヒット率が高いと、各行の合計が上部の総数のごく一部にしかなりませんでした。現在は上部の総 token 数と一致します。
- **ルーティングをオンにしていないときに取り込んだ使用量で、プロバイダー名が英語で表示されていた問題。** これまでは「Claude (Session)」のような英語の仮の名前が表示されていましたが、現在は「Claude Code · セッションログ」と表示され、マウスを重ねるとプロバイダーを区別できない理由が表示されます。リクエストログとリクエストの詳細では、すぐ横にアプリが書かれているため「セッションログ」とだけ表示します。
- **ディスクが遅いと、使用量の記録の書き込みがルーティングサービスを遅くしていた問題。** 使用量の記録は別スレッドで書き込むようになり、同時に届いた他のリクエストを止めなくなりました。
- **macOS で使用量ページのタブを切り替えると、グラフとアイコンががたついていた問題。**
- **Hermes と OpenClaw の Xiaomi MiMo プリセットが、デフォルトで画像に対応しないモデルを使っていた問題。** 現在は他のアプリと同じく、デフォルトで `mimo-v2.6-pro` を使います。
- **OpenCode Go プリセットの「API Key を取得」リンクを開くと、紹介キャンペーンが終了したという案内が表示されていた問題。** 紹介コードの付かないリンクに変更しました。

### 使い心地の改善

- **Claude の「Teammates モード」と「最大強度思考」の 2 つのクイックトグルを削除しました。** 現在はどの Claude Code セッションにもチーム機能が組み込まれており、Teammates のトグルに残っていたのは分割表示の役割だけでした。最大強度思考のトグルは、すべてのセッションを最も高価なレベルに固定し、`/effort` も効かなくしてしまいます。必要なときはセッション内で `/effort max` を使ってください。設定にすでに書かれているこの 2 つの変数は削除されません。

### アップグレードに関する注意

**データベースの構造は変わっていません。** バージョンは 20 のままなので、4.0.2 に戻しても問題ありません。

**プリセットの変更は、新しく追加するプロバイダーにだけ反映されます。** 既存の Claude プロバイダーに「auto mode のサーバー側チェックを無効化」が自動で付くことはありません。必要な場合はエディターでチェックを入れてください。既存の Hermes と OpenClaw の MiMo プロバイダーのモデルも変更されません。

---

### 謝辞

[@SailingLoong](https://github.com/SailingLoong)（auto mode の設定をプロバイダーと一緒に切り替え）、[@Owlbay](https://github.com/Owlbay)（ページ全体での編集と未保存の確認、MiMo プリセット）、[@DEAN-Cherry](https://github.com/DEAN-Cherry)（OpenCode 2.0 の新しいプロバイダー設定）、[@lcgash](https://github.com/lcgash)（MoArk プリセット）、[@allenxu09](https://github.com/allenxu09)（切り替えログ、Skill の全選択、使用量ページのがたつき）、[@Chris-Xie369](https://github.com/Chris-Xie369)（OpenCode Go のセッション ID）、[@ggbdpq](https://github.com/ggbdpq)（使用量の書き込みでルーティングが止まらないように）、[@fisHarly0](https://github.com/fisHarly0)（改行が混在したストリーミング応答）、[@minc-nice-100](https://github.com/minc-nice-100)（Windows のテスト分離）の貢献に感謝します。また、問題の報告や提案をしてくださった [@shangchaovo](https://github.com/shangchaovo)、[@gsmchen](https://github.com/gsmchen)、[@winter-maple](https://github.com/winter-maple)、[@guangzh3n](https://github.com/guangzh3n)、[@AltCtrlFn](https://github.com/AltCtrlFn)、[@R-Tsubasa](https://github.com/R-Tsubasa)、[@Lingbou](https://github.com/Lingbou)、[@Enough1122](https://github.com/Enough1122)、[@IAld010](https://github.com/IAld010) にも感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.2] - 2026-10-06

#### 4.0 プレビュー版の 2 つ目の修正リリース

このバージョンでは、ChatGPT アカウントで使う Claude Code の会話が 400 エラーで止まる問題や、Codex の集約モデルが表示されない問題などを修正しました。Claude Code の集約モードでは `/model` に集約したモデルだけが並び、モデルを変更しても Claude Code を再起動する必要がなくなりました。MCP サーバーを Pi 1.0 に同期することもできます。このバージョンから、更新後に初めて開いたときに短い更新の概要が表示されます。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.0-ja.md) をご覧ください。

> **プレビュー版は自動更新されません。** アプリ内の更新は正式版のみが対象です。4.0.0 または 4.0.1 をインストール済みの場合は、このページから 4.0.2 をダウンロードして手動でインストールしてください。

---

### 新機能

**MCP サーバーを Pi 1.0 に同期できるようになりました。** Pi 1.0 には MCP が組み込まれており、設定形式は Claude Code と同じです。MCP ページで Pi への同期をオンにできるようになりました。CC Switch が書き込むのは接続に関するフィールドだけで、タイムアウト、ツールの公開範囲、OAuth といった Pi 独自の設定はそのまま残ります。同期をオフにしてもエントリは削除されず、Pi 側で無効としてマークされるだけなので、再びオンにしたときも設定は残っています。Pi が対応していない設定（SSE トランスポート、名前に含まれる特殊文字）はその場で知らせ、ファイルには書き込みません。

**更新後に短い概要を表示します。** アップグレード後に初めて CC Switch を開くと、前回開いたとき以降の各バージョンの主な変更を数行ずつまとめたウィンドウが表示されます。「詳細」をクリックすると全文を確認できます。あとで見直したいときは、「設定 → 情報」の「最近の更新」をクリックしてください。

### 修正

- **Claude Code の集約モードで、`/model` の先頭に同じモデルが 4 行並んでいた問題。** これまでは集約モードをオンにすると、Claude Code のモデル一覧の先頭に同じモデルが 4 行（Opus、Sonnet、Haiku、Fable の 4 つの階層に対応）並び、その後ろにようやく集約したモデルが続いていました。現在は「Default」と集約したモデルだけが並び、各行にモデル名とコンテキストウィンドウが表示されます。集約モードを終了するとこの一覧も削除され、Claude Code は本来のデフォルトの一覧に戻ります。`settings.json` に `modelPicker` を手動で書いていた場合は、プロバイダーやモードを切り替えたときに上書きされます。Claude Code 2.1.243 以降が必要です。下の「アップグレードに関する注意」をご覧ください。
- **ChatGPT アカウントで使う Claude Code の会話が 400 エラーで止まっていた問題。** 10 月 3 日以降、公式の Codex バックエンドは思考の記録にフィールドを 1 つ追加しながら、次のリクエストではそのフィールドを受け付けなくなりました。そのため ChatGPT アカウント（Codex OAuth）経由で Claude Code を使うと、会話の次のターンで `400 Unknown parameter: 'input[N].status'` が発生していました。現在は思考の記録を再送するときに必要なフィールドだけを残すようにしており、すでにエラーになった会話も自動的に復旧します。操作は不要です。
- **他のツールが Codex のモデルカタログ設定を変更すると、CC Switch のモデルマッピングと集約モデルが効かなくなっていた問題。** 同種のツール（および旧バージョンの CC Switch）は、`config.toml` に `model_catalog_json` を書き込み、Codex に自分のモデルカタログを読ませます。これまで CC Switch はこの項目に手を付けなかったため、CC Switch が生成したモデルカタログが反映されず、直接接続モードでは警告すら出ませんでした。現在は、誰が書いたものかにかかわらず、切り替えのたびにこの項目を書き直します。モデルマッピングや集約モードでモデルカタログが必要なときは CC Switch が生成したカタログを指し、不要なときは削除します。特定のプロバイダーで独自のモデルカタログを使いたい場合は、そのプロバイダーの設定に書いてください。また、旧バージョンではプロバイダーを保存するときに、この項目が誤ってプロバイダー自身の設定に保存されることがありました。その場合は、集約モードの通知にある「CC Switch のモデルカタログを使う」ボタンをクリックすれば消去できます。
- **時刻 MCP プリセット（time）が起動直後に終了していた問題。** プリセットが使っていた npm パッケージは実際には存在しませんでした。公式に公開されている `uvx mcp-server-time` を使うように変更しました。このプリセットからすでに追加したサーバーは自動では更新されないため、コマンドを `uvx`、引数を `mcp-server-time` に手動で変更してください。
- **Codex のモデルカタログで推論レベルを多く選ぶと、その行が横に広がっていた問題。** 各行が常にヘッダーと揃うようになりました。連続して選んだレベルは「low → max」のように省略して表示し、マウスを重ねると全レベルとデフォルトのレベルを確認できます。
- **使用量の期間選択**：選択中の開始・終了の枠に余分なグレーの枠線が表示されなくなり、上のプリセットとの間隔も広げました。

### 使い心地の改善

- **Claude Code の集約モデルを変更しても再起動が不要に。** 集約するプロバイダーやモデルの追加・削除、デフォルトモデルの変更、コンテキストウィンドウの変更は、実行中の Claude Code にすぐ反映されます。これまでの「Claude Code を再起動してください」という案内もなくなりました。Codex はモデルカタログを起動時にしか読み込まないため、引き続き再起動が必要です。
- **プロバイダーのフォームが、開いているタブに合わせて切り替わるように。** 「集約」タブからプロバイダーを追加・編集すると簡易フォーム、「直接接続」や「ルーティング」タブから開くと完全なフォームになります。フォームを手動で切り替えるリンクはなくなり、簡易フォームのときはタイトルに「（集約モード）」と表示されます。
- **Codex の完全なフォームで、取得したモデルをモデルマッピングの表に直接追加できるように。** 「モデル一覧を取得」をクリックすると、モデルマッピングの欄に集約フォームと同じ検索付きの一覧が表示されます。チェックしたモデルはそのまま新しい行になり、コンテキストウィンドウと推論レベルも自動で入力されます。隣の追加ボタンは「手動で追加」という名前になり、一覧にないモデルを補うためのボタンになりました。
- **独自の背景色を持つプロバイダーアイコンがアイコン枠いっぱいに表示されるように。** 88API や Qiniu のように背景色付きのアイコンは、これまで枠の中で小さな四角に縮んでいましたが、枠全体を埋めるようになりました。背景が透明なアイコンも少し大きくなり、周囲の余白が多すぎたいくつかのアイコンはトリミングしました。

### アップグレードに関する注意

**Claude Code の集約モードには Claude Code 2.1.243 以降が必要です。** 集約したモデルは、Claude Code 2.1.243 で追加された `modelPicker` 設定を通じて `/model` に表示されるようになりました。それより前のバージョンはこの設定を無視するため、`/model` に集約したモデルが表示されません。デフォルトのモデルしか使えないか、`/model <モデル ID>` で手動で指定する必要があります。ターミナルで `claude --version` を実行するとバージョンを確認でき、`claude update` でアップグレードできます。

**データベースのバージョンが 20 になりました。** Pi の同期スイッチを記録する列が追加されましたが、アップグレード時に Pi へは何も書き込みません。4.0.2 でデータベースを開いた後に 4.0.1、4.0.0 または 3.x に戻すと、「データベースのバージョンが新しすぎます」と表示されます。アップグレード前のデータベースは `~/.cc-switch/backups/` に自動でバックアップされます（`db_backup_` で始まるファイル）。

---

### 謝辞

[@parkavenue9639](https://github.com/parkavenue9639) と [@ggbdpq](https://github.com/ggbdpq)（ChatGPT アカウントの 400 エラーの修正）、[@Owlbay](https://github.com/Owlbay) と [@LystranG](https://github.com/LystranG)（Pi への MCP 同期、および Owlbay による時刻 MCP プリセットの修正）、[@allenxu09](https://github.com/allenxu09)（使用量の期間選択）の貢献に感謝します。また、時刻 MCP プリセットの問題を報告してくださった [@killServer0](https://github.com/killServer0) にも感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.1] - 2026-10-05

#### 4.0 プレビュー版の最初の修正リリース

4.0 プレビュー版を試してフィードバックをくださった皆さん、ありがとうございます。このバージョンでは、Gemini CLI のセッションが読み込めない問題や、WSL 環境で Codex の起動が遅くなる問題などを修正し、OpenCode で思考レベルを選べるようにしました。4.0 の更新内容の全体は [v4.0 リリースノート](https://github.com/farion1231/cc-switch/blob/main/docs/release-notes/v4.0.0-ja.md) をご覧ください。

> **プレビュー版は自動更新されません。** アプリ内の更新は正式版のみが対象です。4.0.0 をインストール済みの場合は、このページから 4.0.1 をダウンロードして手動でインストールしてください。

---

### 新機能

**OpenCode で思考レベルを選べるようになりました。** OpenCode は「推論対応」とマークされたモデルにだけ思考レベル（Ctrl+T）を提供しますが、CC Switch が書き込むカスタムプロバイダーにはこのマークが付いていなかったため、CC Switch で追加したモデルではレベルを選べませんでした。現在は、推論に対応していることがわかっているプリセットや取得したモデル（プリセットまたは models.dev に基づく）に自動でマークを付けます。レベルは OpenCode 自身が生成するため、OpenCode のバージョンアップにも追従します。

**「Claude Code の初回確認をスキップ」に説明を追加しました。** この項目のヘルプアイコンを開くと、スイッチが実際に何をするか（`~/.claude.json` の `hasCompletedOnboarding` を書き込む／削除する）を確認できます。

### 修正

- **セッション管理で Gemini CLI のセッションが読み込めなかった問題。** 新しい Gemini CLI はセッションを JSONL 形式で記録し、セッション再開時に古いファイルを移行するため、セッション画面に Gemini のセッションが表示されず、使用量の同期でも何も取り込めませんでした。新形式に完全対応し、古いファイルと移行後のファイルが両方ある場合は 1 つだけ表示し、削除時は両方を削除します。セッションタイトルも、CLI が自動挿入するコンテキストやスラッシュコマンドを飛ばすようになりました。
- **WSL 環境の Codex が起動とセッションのスキャンを遅くしていた問題。** Codex の設定ディレクトリが WSL 内にある場合、Windows はそこにある SQLite データベースをロックできず、開くたびに 5 秒のタイムアウトを待っていました。そのため履歴の移行が起動のたびにやり直され、セッションのスキャンも止まっていました。こうしたデータベースはスキップするようになり、セッションタイトルはセッションインデックスから読み込みます。
- **上流がリクエストを拒否したのに「出力の上限に達した」と報告されていた問題。** 一部の Responses 上流（たとえば ChatGPT Codex バックエンドがツール定義を拒否した場合）は、リクエストを処理しないまま使用量 0 で「出力トークンの上限に達した」と返すため、Claude Code は実際には達していない上限を表示していました。現在はこれを上流のエラーとして、拒否の理由とともに正しく報告します。
- **Codex の使用量同期が止まることがあった問題。** 無関係なエラーの後、親セッションを持つ Codex の記録を同期すると止まってしまうことがありました。修正済みです。
- **Grok Build の「API Key を取得」が公式サイトのトップページを開いていた問題。** 他のアプリと同じく、プリセットが提供する登録ページを開くようになりました。

### 使い心地の改善

- **サイドバーの折りたたみと展開がよりなめらかに。** アニメーションをコンポジターで描画し、WebView のメインスレッドの 60 fps に縛られず、ディスプレイのリフレッシュレートで動きます。途中でもう一度クリックすると、現在の位置から続けて動きます。
- **サイドバー下部の区切り線**を上の区切り線と同じスタイルにし、「使用量」を選択しても線に接しなくなりました。
- **リセット回数のドロップダウン矢印**が独立した行にあるとき、上の行のカウントダウンの時計と揃うようになりました。

### ビルドとリリース

macOS の 2 つのアーキテクチャを並列でビルドするようにし、公証の再試行で最初からコンパイルし直す必要がなくなりました。いずれかのプラットフォームで更新用の署名が欠けている場合はビルドがその場で失敗し、そのプラットフォームが抜けた更新マニフェストを公開することはなくなりました。

---

### 謝辞

[@allenxu09](https://github.com/allenxu09)（Gemini CLI のセッション、サイドバーのアニメーションと区切り線）と [@parkavenue9639](https://github.com/parkavenue9639)（上流による拒否のエラー報告）の貢献に感謝します。また、Gemini CLI のセッションの問題をいち早く報告してくださった [@juntaosun](https://github.com/juntaosun) にも感謝します。

技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [4.0.0] - 2026-10-04

#### 新しい画面、新しい集約モード、より安全な設定切り替え

CC Switch 史上最大規模のアップデートです。今回は、モデルへの接続方法、プロバイダーの切り替え方、そして増え続ける AI コーディングツールの管理方法という、CC Switch の最も核となる体験を見直しました。

サイドバーからトレイまで画面をすべて作り直し、アプリ、設定、使用量、セッションのそれぞれにわかりやすい居場所を用意しました。新しい集約モードでは、複数のプロバイダーのモデルを Claude Code や Codex の 1 つのモデル一覧にまとめ、クライアントの中でそのまま切り替えられます。セッション管理もゼロから書き直し、AI が各ターンで何をしたか、何を変更したか、どのステップで失敗したかがひと目でわかるようになりました。さらに設定書き込みの土台も作り直しました。プロバイダーの切り替えはファイル全体の書き直しから重要項目だけの置き換えに変わり、複雑さを大きく減らすと同時に、設定が失われる一連の問題を解消しています。

---

### 新しい画面

新しい画面はサイドバーレイアウトとオレンジのテーマを採用しています。アプリの切り替えに加え、MCP、Skills、プロンプト、セッション、アカウント、使用量といった共通機能にも、サイドバーから直接移動できます。

![新しい画面：サイドバー、モードタブ、プロバイダーカード](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/main-en.png)

- **モードがひと目でわかる**：各アプリページの上部に「直接接続 / ルーティング / 集約」の 3 つのタブがあります。タブを押しても表示が切り替わるだけで、設定は変わりません。実際にモードを切り替えるボタンには何が起きるかが書かれており、直接接続へはワンステップで戻れて、元に戻すこともできます
- **ツールの居場所ができました**：新しい「アプリ」ページで、各 AI コーディングツールのバージョン、インストール場所、入手元をまとめて確認でき、インストール、アップグレード、一括アップグレードもここから行えます
- **すっきりしたプロバイダー追加パネル**：検索してプリセットを選び、フォームに入力するだけです。検索は中国語名やドメインにも対応し、同じ事業者のプランや地域違いは 1 行にまとめられるため、Claude の 96 個のプリセットは 73 行に収まりました。プリセットプロバイダーのおすすめ強調表示もすべて廃止しました
- **残量で表示する利用枠**：カードには「5時間 残り 94%」「残高 8.99 CNY」のように表示され、各枠の後ろにはリセットまでの残り時間（例：「⏱ 2h30m」）も表示されます。普段は控えめなグレーで、割合の枠は 10% を切ると太字になり、残高は使い切ったときにだけ赤くなります。利用枠をクリックすると再取得し、その結果も表示します。Codex のサブスクリプションでは、残りのリセット回数と有効期限も表示されます
- **アプリごとに整理したトレイ**：各行に「名前 · モード · プロバイダー · 利用枠」を表示し、サブメニューには今切り替えられるプロバイダーだけを並べます。トレイアイコンのドットは、本当に対応が必要なときだけ表示されます
- **用途別の設定**：一般、アプリ設定、ローカルルーティング、ネットワーク、データ、情報に分類しました。ローカルルーティングのサービス状態、待ち受けアドレス、フェイルオーバー設定も 1 か所にまとまっています

![アプリページ：各 AI コーディングツールのバージョン、インストール、アップグレードを一元管理](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/apps-en.png)

既存ユーザーには、初回起動時に主な機能の移動先を説明する短い案内が表示されます。

---

### 集約：複数のプロバイダーを 1 つのモデル一覧で

これまでは別のプロバイダーのモデルを使いたいとき、CC Switch に戻ってプロバイダーを切り替え、それからクライアントに戻る必要がありました。

**集約**モードをオンにしてプロバイダーをいくつか追加すると、それぞれのモデルが Claude Code や Codex のモデル選択画面にまとめて表示されます。選んだモデルに応じてリクエストがそのプロバイダーへ直接送られるので、クライアントから離れる必要はありません。

![Codex のモデル選択画面に複数プロバイダーのモデルが並ぶ様子](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/agg-codex-en.png)

- **いつでも追加・削除**：プロバイダーカードの「追加」「削除」を押すだけです。さらに 1 社をデフォルトプロバイダーに選ぶと、集約モデルを指定していないリクエストはそこへ送られます
- **モデルをひと目で見分けられる**：モデル名の後ろには提供元のプロバイダーが付き（例：「Kimi K3（Kimi For Coding）」）、説明には上流の実際のモデル ID とコンテキストウィンドウ（例：`kimi-k3 · 256K`）が表示されます
- **シンプルな設定フォーム**：接続情報とモデル一覧を 1 ページにまとめ、集約に必要な項目だけを入力できます
- **Codex で混在させてもエラーにならない**：公式アカウントをデフォルトにすると、公式モデルとサードパーティのモデルが並んで表示されます。異なるプロバイダーのモデルを行き来しても、コンテキスト圧縮や推論の状態が引き継がれます
- **同じセッション内でモデルを変更**：セッションの途中で別のモデルに切り替えられます。ただし切り替えるたびに新しいモデルでプロンプトキャッシュを作り直すため、切り替え直後の 1 ターン目は料金が明らかに高くなります
- **再起動のお知らせ**：モデル一覧が変わるとクライアントの再起動を促します。Codex CLI はバナーからワンクリックでバックグラウンドサービスを再起動できます

![集約モード：デフォルトプロバイダー 1 社と、追加済みの 6 社](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/agg-en.png)

集約は手動でオンにする機能で、現在は Claude Code と Codex に対応しています。選んだモデルごとにリクエストを振り分ける仕組みのため、フェイルオーバーはありません。

| モード | リクエストの流れ | 向いている使い方 |
|------|-----------|--------|
| **直接接続** | クライアントがプロバイダーに直接接続 | 普段の利用 |
| **ルーティング** | ローカルルーティング経由で 1 社に転送。プロトコル変換やフェイルオーバーが可能 | プロトコルが合わないとき、フェイルオーバーが必要なとき |
| **集約** | ローカルルーティング経由で、モデルごとに複数社へ振り分け | 1 つのセッションで複数社のモデルを使い分けたいとき |

> **opencodex への敬意**
>
> 集約モードは [opencodex](https://github.com/lidge-jun/opencodex) から多くを学び、参考にしています。モデル ID にプロバイダーの接頭辞を付けて、複数社のモデルを Claude Code や Codex の選択画面に同時に並べること。サードパーティのモデルでも Codex がコンテキスト圧縮を行えるようにすること。バックグラウンドサービスが古いモデル一覧を使い続けていないか検知して再起動を促すこと。これらの発想はすべて opencodex の探求から生まれたものです。この成果をオープンソースとして公開してくださった opencodex の作者（[@lidge-jun](https://github.com/lidge-jun)）とコントリビューターの皆さんに感謝するとともに、そのオープンソース精神に心からの敬意を表します！
>
> 「あらゆるモデルを Codex と Claude Code で使う」ことに特化したツールをお探しなら、opencodex をぜひお試しください！

---

### セッション管理：AI コーディングのすべてをはっきりと

AI コーディングツールは各セッションの記録をローカルに丸ごと保存していますが、元の記録は何千行もの JSON で、そのまま読むのはほぼ不可能です。今回のバージョンではセッション管理をゼロから書き直し、記録をできる限り読みやすくしたうえで、トークン使用量と料金の集計も加えました。

![セッションビューア：実行過程の要約、ツール呼び出しの詳細、会話の目次](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/session-en.png)

- **9 つのクライアントを同じ読み方で**：Claude Code、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes、Pi、MiniMax Code の記録を構造化して解析し、本文、思考、ツール呼び出し、ツール結果、画像をそれぞれの形で表示します
- **1 ターンの作業を 1 行に要約**：AI の長い一連の操作を「実行過程 · 44 ステップ · コマンド 27 件 · 2 ファイルを変更 · 1 件失敗 · 27m45s」のように 1 行にまとめます。失敗したコマンドは赤で表示され、展開すると引数、出力、終了コードを確認できます。ファイルの読み込みや検索が続く部分は「N ファイルを参照、N 回検索」にまとめられます
- **会話の目次**：右側にあなたの各プロンプトと、そのターンのステップ数や結論を一覧表示します。失敗したステップがあるターンには赤いドットが付き、クリックするとその場所へ移動します
- **3 つの表示**：「すべて」で全過程を、「会話」であなたと AI のやり取りだけを、「変更」で変更されたファイルだけを表示します
- **セッションの全体像をひと目で**：上部にプロジェクトのディレクトリ、開始・終了時刻、プロンプト数、ツール呼び出し数、モデル、合計トークン数、API 価格で計算した料金を表示します
- **セッション内検索**：一致した内容が折りたたまれたツール出力の中にあっても、自動で展開して表示します。長いセッションでも入力がもたつきません
- **読んだらそのまま作業再開**：よく使うターミナル（Ghostty など）でワンクリックでセッションを再開でき、再開コマンドのコピーもできます。Markdown へのエクスポートや、1 ターン単位・会話全体のコピーにも対応しています
- **見つけやすい一覧**：プロジェクト別・時間別にグループ化し、タイトル、ディレクトリ、最初と最後のメッセージ、セッション ID で検索できます。一括削除にも対応しています
- OpenCode 2.x のセッションに対応し、Hermes のセッションも正しく開けるようになりました

セッションビューアの刷新は [@Owlbay](https://github.com/Owlbay) が中心となって進めてくれました。Owlbay の多大な尽力に感謝します。

---

### プロバイダーを切り替えても、設定はそのまま

今回のアップデートで最も重要な内部の変更です。対象は Claude Code、Codex、Gemini CLI、Grok Build、Claude Desktop です。

CC Switch を公開した 2025 年 8 月当時、API のエコシステムは今ほど成熟しておらず、公式とサードパーティのプロバイダーの間で API の形式が大きく異なることも珍しくありませんでした。そのため当初の設計では、切り替えのたびに設定ファイル全体を上書きする方式を選びました。しかしこの選択は、一連の問題と複雑さを生むことになりました。エコシステムが成熟した今こそ、作り直すときです。

**これまで**：プロバイダーを切り替えると、そのプロバイダーに保存されたスナップショットで設定ファイル全体を書き直していました。`settings.json` に追加した hooks、プラグイン、権限設定や、`config.toml` に追加した MCP サーバーは、切り替え時に失われるか、特定のプロバイダーのスナップショットに取り込まれ、別のプロバイダーに切り替えると消えてしまっていました。

**これから**：切り替えで置き換えるのは、エンドポイント、認証情報、モデル、プロトコルと、そのプロバイダー独自のスイッチだけです。それ以外はすべてそのまま残ります：

- TOML と `.env` ファイルでは、変更しない行はコメントや順序も含めて 1 バイトも変わりません
- JSON ファイルでは、ほかのすべてのキーの値と順序が保たれます
- 共有設定はもともと設定ファイルに残るため、「共通設定スニペット」機能は不要になりました

**エディターの下部に、切り替え後の設定ファイルのプレビューが表示されます**。ここで編集した全体設定は設定ファイルに書き込まれ、保存前にはほかのプログラムがファイルを変更していないかも確認します。

新しい書き込みの仕組みは、いくつもの保護も備えています：

- 設定ファイルの形式に誤りがある場合は書き込みを中止し、元のファイルには手を付けません
- 書き込み前に外部での変更を確認し、ほかのプログラムが保存したばかりの内容を上書きしません
- 複数のファイルを同時に変更するときは、先に操作内容を記録します。途中で予期せず終了しても、次回起動時に自動で後始末をするため、中途半端な状態で止まることはありません
- 新バージョンが各ファイルに初めて書き込む前に、元の状態のバックアップを取ります
- キーを含む設定ファイルは、本人だけが読み書きできるようにしています

ルーティングのオン・オフも、設定全体の「バックアップと復元」に頼らなくなりました。Codex をサードパーティのプロバイダーに切り替えたときに上書きされる ChatGPT のログイン情報はローカルに一時保存され、公式アカウントに戻すと自動で復元されます。

---

### 使用量

**使用量ページ**では、指標、トレンドグラフ、リクエストログ、そしてプロバイダー、モデル、料金の各統計表を作り直し、すべてページ送りに対応しました。新しい「すべて」の期間では、53 週分のヒートマップで日ごとの使用量を表示します。広い範囲の集計でも、ウィンドウが固まらなくなりました。

![使用量：53 週ヒートマップとリクエストログ](https://raw.githubusercontent.com/farion1231/cc-switch/main/assets/release-notes/v4.0.0/usage-en.png)

**出力速度**は、最初のトークンまでの待ち時間を除いた生成時間だけで計算するようになりました。ルーティングを使っていなくても、Claude Code や Codex のセッションログから取り込んだリクエストには推定速度が「≈」付きで表示されます。

---

### その他の改善

- **MCP**：複数のサーバー設定をまとめて貼り付けられ、JSON、TOML、Codex、OpenCode の形式を認識します。あるアプリへの書き込みに失敗してもそのアプリだけ再試行でき、1 つのサーバーのエラーがほかのサーバーに影響しなくなりました
- **Skills**：「インストール済み」と「見つける」を 1 ページに統合し、ワンクリックで一括更新できます。同期方法は自動、シンボリックリンクのみ、コピーのみから選べます
- **プロンプト**：8 つのアプリのプロンプトを 1 ページで管理でき、ほかのアプリへのコピー、既存ファイルの取り込み、削除の取り消しに対応しました
- **アカウント**：アカウント、再ログインの入口、利用枠の残量がひと目でわかります
- **モデル情報の自動補完**：取得したモデルを選ぶと、プリセットと models.dev からコンテキストウィンドウ、出力上限、推論レベル、入力の種類を補完します。入力済みの値は上書きしません
- **Claude Desktop**：モデルマッピングを使うと、ローカルルーティングのサービスが自動で起動し、不要になると自動で停止します
- **OpenCode**：同期しても `opencode.jsonc` のコメントや書式が保たれ、OpenCode 2.x の使用量にも対応しました
- **MiniMax Code**：「アプリ」ページからインストールとアップグレードができ、新しいプロバイダーを作るときにプロバイダーキーを自分で指定できます
- **プリセットと料金**：Command Code のプリセットを追加し、Claude Opus 5.5、GPT-6 Sol / Luna、MiMo V2.6 などの料金を更新しました。756 個のプリセットすべてに正式なアイコンが付きました

---

### 修正

- macOS で `⌘Q`、Dock の「終了」、ログアウトで終了したあと、クライアントが停止済みのローカルルーティングを向いたままになる問題
- Codex 公式ルートの応答がなかなか表示されず、使用量が 0 と記録される問題
- Codex のモデルカタログで、GPT モデルの公式プロンプト、ツール機能、推論レベルが失われる問題
- MiniMax のツール呼び出しで引数の解析に失敗する問題と、一部モデルの思考内容が本文に混ざって表示される問題
- Codex 0.158 以降、MCP 設定の `type` フィールドが原因でエラーになり、起動すらできなくなる問題
- プロンプトを追加・取り込みしたときに、手書きのプロンプトファイルが空になることがある問題
- Skills の同期で、OpenClaw のディレクトリ内にある同名フォルダーを誤って削除する問題
- 一部の CLI をアップグレードすると、npm のコピーが余分にインストールされる問題
- 古いログを整理してもデータベースファイルが小さくならない問題
- 設定の「保存してサービスを再起動」で、実際にはサービスが再起動されない問題

---

### アップグレードの前に

**設定の置き場所が変わりました。** 共有設定はクライアントの設定ファイルにそのまま残り、「共通設定スニペット」機能は廃止されました。クライアント内で一時的に選んだモデルや推論強度は、別のプロバイダーに切り替えて戻すと、プロバイダーに設定された値に戻ります。固定したい場合は、プロバイダーエディターで保存してください。

**一部の修正は、一度切り替えると反映されます。** Codex のモデルカタログとセッション履歴の分類に関する修正は、CC Switch が次に Codex の設定を書き込んだときに適用されます。アップグレード後にプロバイダーを一度切り替えてください。既存の MCP 設定は一度同期し直すと、古い `type` フィールドが削除されます。

**切り替え後は案内に従って再起動してください。** Codex、Gemini CLI、Grok Build はモデルを切り替えたあとに再起動が必要です。集約の一覧を変更したあとも、クライアントの再起動が必要です。

**既存のカードはそのままです。** プリセットの更新は新しく作成するプロバイダーにのみ適用されます。新しい料金で補完されるのは、これまで $0 で記録されていたリクエストだけで、それ以外の過去の料金は再計算されません。

**2 つの設定を廃止しました。** プロバイダーのコスト倍率（中継サービスの価格にはすでに倍率が含まれているため、さらに掛けると計算がずれます）と、接続チェックの詳細設定（現在は組み込みの既定値を使用します）です。

---

### 謝辞

このバージョンに貢献してくださった皆さんに感謝します：

[@Owlbay](https://github.com/Owlbay)（セッションビューアの刷新、使用量ヒートマップとパフォーマンス）、[@qyinter](https://github.com/qyinter)（UI/UX の大幅な磨き込み）、[@funkpopo](https://github.com/funkpopo)、[@allenxu09](https://github.com/allenxu09)、[@ISuuuu](https://github.com/ISuuuu)、[@SailingLoong](https://github.com/SailingLoong)、[@ggbdpq](https://github.com/ggbdpq)、[@tingfeng347](https://github.com/tingfeng347)、[@Hexc01](https://github.com/Hexc01)、[@zhengkaics](https://github.com/zhengkaics)、[@DEAN-Cherry](https://github.com/DEAN-Cherry)、[@7ten7](https://github.com/7ten7)、[@2doright](https://github.com/2doright)、[@RemindZ](https://github.com/RemindZ)、[@M3chD09](https://github.com/M3chD09)、[@Richard-Zhang1019](https://github.com/Richard-Zhang1019)、[@YuxuZhou-CN](https://github.com/YuxuZhou-CN)、[@Eureka0w0v0](https://github.com/Eureka0w0v0)、[@Ne1ther](https://github.com/Ne1ther)、[@h6rime](https://github.com/h6rime)、[@bigben446](https://github.com/bigben446)、[@szupzj18](https://github.com/szupzj18)、[@AnxForever](https://github.com/AnxForever)

詳しい問題報告と調査で原因の特定を助けてくださった [@PnutCN](https://github.com/PnutCN)、[@Aaron-WealthTech](https://github.com/Aaron-WealthTech)、[@parkavenue9639](https://github.com/parkavenue9639)、[@RuriLothlorien](https://github.com/RuriLothlorien)、[@Ming-Sir-69](https://github.com/Ming-Sir-69) にも感謝します。

[opencodex](https://github.com/lidge-jun/opencodex) プロジェクトにも特別な感謝を。集約モードの多くの設計は、そのオープンソースでの探求の恩恵を受けています。

issue を報告してくださった方、問題の再現に協力してくださった方にも感謝します。技術的な詳細は [CHANGELOG](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md) をご覧ください。

## [3.20.4] - 2026-09-22

> 本リリースは修正が中心ですが、新たな統合も 1 つあります：**MiniMax Code が 10 番目の管理対象アプリになりました**。プロバイダ・MCP・Skills・プロンプト・セッションブラウザ・使用量統計をまとめて接続し、既定モデル・ログイン・セッション削除は引き続き MiniMax Code 自身が管理します。修正は主にローカルプロキシ経由で Codex を使う場面に集中しており、Codex を使い続けられなくなる 4 つの問題を本リリースで解消しました：Codex 0.154 以降 `additional_tools` に入れられたツールが厳格な Chat ゲートウェイでそのまま 400 になる問題、`detail: "original"` のスクリーンショット 1 枚でセッション全体がその後毎ターン 400 になる問題、一部の Codex プロバイダで、編集したり別のプロバイダへ切り替えたりすると保存済みの API Key がこっそり消える問題、そして削除済みの ChatGPT アカウントに紐づいたカードが、別のプロバイダへ切り替えることも紐づけを変えることもできない問題です。Claude Code 側では、GitHub Copilot 下の auto mode が再び使えるようになり、`/effort` の `xhigh`・`max` と Grok 4.6 の推論強度がいずれも選んだ段階どおりに送られます。Claude Desktop のサードパーティ設定も Linux に対応しました。**本リリースにはデータベースマイグレーション（v18 → v19）が含まれます。アップグレード前に一度手動でデータベースをバックアップすることをおすすめします**。詳しくは[アップグレード時の注意](#本リリースにはデータベースマイグレーションが含まれます)を参照してください。

### ハイライト：本リリースでできること

- **CC Switch で MiniMax Code を管理する**（[#7383](https://github.com/farion1231/cc-switch/pull/7383)、[#7578](https://github.com/farion1231/cc-switch/pull/7578)）：10 番目の管理対象アプリです。プロバイダは `~/.minimax/config.yaml` に書き込まれて MiniMax Code 自身の設定と共存し、複数のプロバイダを同時に置けます。MCP は `~/.minimax/mcp.json` と双方向に同期し、Skills と `AGENTS.md` のプロンプトライブラリもあわせて接続します。プリセットは Pi のプリセットカタログに由来し、計 41 個です。既定モデル・ログイン・セッション削除は**引き続き MiniMax Code 自身が管理し**、CC Switch は触れません。
- **ダッシュボードで MiniMax Code のセッションと使用量を見る**：セッションを読み取り専用で閲覧し、resume コマンドをコピーできます。使用量は独立した「MiniMax Code (Session)」ソースとして増分インポートされ、初回同期で過去分も取り込みます。
- **Linux で Claude Desktop のサードパーティプロバイダを切り替える**（[#7331](https://github.com/farion1231/cc-switch/pull/7331)、[#4855](https://github.com/farion1231/cc-switch/issues/4855) を修正）：設定パスは macOS・Windows と揃っており、Flatpak 版でも使えます。
- **Codex 0.154 以降が Chat ゲートウェイ経由で 400 にならなくなりました**（[#7454](https://github.com/farion1231/cc-switch/pull/7454)、[#7451](https://github.com/farion1231/cc-switch/issues/7451)・[#6158](https://github.com/farion1231/cc-switch/issues/6158) を修正）：`additional_tools` 内のツールはリクエストへ正しく統合され、`content: null` の system メッセージになることはなくなりました。
- **スクリーンショット 1 枚で Codex のセッション全体が壊れなくなりました**（[#7476](https://github.com/farion1231/cc-switch/pull/7476)、[#6495](https://github.com/farion1231/cc-switch/issues/6495)・[#7458](https://github.com/farion1231/cc-switch/issues/7458) を修正）：すでに壊れたセッションもアップグレード後にそのまま回復し、履歴を手で直す必要はありません。
- **Codex プロバイダを編集したり、別のプロバイダへ切り替えたりしても、保存済みの API Key が消えなくなりました**（[#7434](https://github.com/farion1231/cc-switch/pull/7434)、[#7433](https://github.com/farion1231/cc-switch/issues/7433) を修正）。
- **ChatGPT アカウントを削除した後も、それに紐づいた Codex カードを紐づけ直したり、別のプロバイダへ切り替えたりできます**（[#7395](https://github.com/farion1231/cc-switch/pull/7395)、[#7392](https://github.com/farion1231/cc-switch/issues/7392) を修正）。
- **GitHub Copilot 下で Claude Code の auto mode を使う**（[#5404](https://github.com/farion1231/cc-switch/pull/5404)、[#5175](https://github.com/farion1231/cc-switch/issues/5175) を修正）。
- **`/effort` は選んだ段階どおりに送られます**（[#7318](https://github.com/farion1231/cc-switch/pull/7318)・[#7531](https://github.com/farion1231/cc-switch/pull/7531)、[#7314](https://github.com/farion1231/cc-switch/issues/7314)・[#5367](https://github.com/farion1231/cc-switch/issues/5367) を修正）：`xhigh` が捨てられることはなくなり、Grok 4.6 へマッピングされたモデルには再び推論強度が送られるようになり、GPT-5.6 と GPT-6 Astra の `max` が `xhigh` へ下げられることもなくなりました。
- **説明のないツールがそのターンのリクエスト全体を 400 にしなくなりました**（[#7319](https://github.com/farion1231/cc-switch/pull/7319)・[#7378](https://github.com/farion1231/cc-switch/pull/7378)、[#7303](https://github.com/farion1231/cc-switch/issues/7303) を修正）。
- **リクエストログで毎秒の出力トークン数を見る**（[#3369](https://github.com/farion1231/cc-switch/pull/3369)、[#5936](https://github.com/farion1231/cc-switch/issues/5936) を修正）。
- **OpenCode のプロバイダフォームでモデルを検索して一括追加する**（[#7515](https://github.com/farion1231/cc-switch/pull/7515)、[#7423](https://github.com/farion1231/cc-switch/issues/7423) を修正）。

---

### 利用ガイド

- **[Claude Desktop](/ja/docs?section=providers&item=claude-desktop)**：本リリースで追加した Linux の設定パス、Flatpak の境界、そして更新されたサポート範囲の表。
- **[プロバイダの追加](/ja/docs?section=providers&item=add)**：Codex のネイティブ Responses 直接接続と Chat ルーティング変換の違い（「Chat のみ」の例は Baidu Qianfan Coding Plan と StepFun Step Plan を名指しする形に変更）、そして「AI署名を非表示」トグルがいま書き込む 3 つのフィールド。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

MiniMax Code は MiniMax のコーディングエージェントで、ターミナル版の `mcode` とデスクトップ版が `~/.minimax` データディレクトリを共有します。CC Switch はこれを OpenCode・Hermes・Pi と同じ加算モードで管理します：各プロバイダは `~/.minimax/config.yaml` の `custom_provider` 配下の 1 項目で、複数のプロバイダが共存し、書き込み時は MiniMax Code 自身のその他の設定を保持して、その設定ファイルロックを守ります。MCP は `~/.minimax/mcp.json` と双方向に同期し、Skills は `~/.minimax/skills/` へデプロイし、プロンプトライブラリは `~/.minimax/AGENTS.md` へ書き込みます。セッションの閲覧は読み取り専用で、使用量は MiniMax Code 自身のデータベースから増分インポートします。統合の範囲は意図的に狭く絞っています：既定モデル・ログイン・クラウド機能・セッション削除はすべて MiniMax Code に任せ、ローカルプロキシの引き継ぎ・フェイルオーバー・トレイ・共通設定スニペット・プロファイル（Profiles）も対象外です。（[#7383](https://github.com/farion1231/cc-switch/pull/7383)、[#7578](https://github.com/farion1231/cc-switch/pull/7578)）

修正のうち最も比重が大きいのは、ローカルプロキシ経由で Codex を使う場面の一群です。Codex 0.154 以降、プラグインや実行名前空間などの追加ツールは 1 つの `additional_tools` 入力項目に入れられますが、変換器はこれをメッセージとして扱い、`content: null` の system メッセージを生成していました。厳格な Chat ゲートウェイはそのまま 400 を返し、中のツールも捨てられていました（[#7454](https://github.com/farion1231/cc-switch/pull/7454)）。Codex はスクリーンショットに `detail: "original"` を付けますが、この値は Responses API でしか有効ではありません。これがそのまま Chat リクエストへ写されると、Ark/Doubao・SenseNova・GLM・vLLM といったゲートウェイはリクエスト全体に 400 を返します。Codex は毎ターン完全な履歴をリプレイするため、画像 1 枚でそのセッションは以後毎ターン失敗していました（[#7476](https://github.com/farion1231/cc-switch/pull/7476)）。残る 2 件はアカウントデータの問題です：自前の認証情報ソースを持つ Codex プロバイダを編集して保存するか、別のプロバイダへ切り替えると、保存済みの API Key が live の空の auth で上書きされていました（[#7434](https://github.com/farion1231/cc-switch/pull/7434)）。認証センターで ChatGPT アカウントを削除して再ログインすると、旧アカウントに紐づいたカードは切り替え・引き継ぎ・起動時の復元のたびに「账号不存在」（アカウントが存在しません）を報告していました（[#7395](https://github.com/farion1231/cc-switch/pull/7395)）。

Claude Code の変換済みリクエストにもいくつか修正があります：説明のないツールは `"description": null` として送られなくなりました（[#7319](https://github.com/farion1231/cc-switch/pull/7319)、[#7378](https://github.com/farion1231/cc-switch/pull/7378)）。GitHub Copilot 下で auto mode の分類器が `stop` パラメータのせいで 400 になることはなくなりました（[#5404](https://github.com/farion1231/cc-switch/pull/5404)）。`/effort xhigh` は捨てられなくなり、Grok 4.6 へマッピングされたモデルには再び推論強度が送られるようになり、GPT-5.6 と GPT-6 Astra の `max` は `xhigh` へ下げられなくなりました（[#7318](https://github.com/farion1231/cc-switch/pull/7318)、[#7531](https://github.com/farion1231/cc-switch/pull/7531)）。その他の修正は、Skills のインストール（skills.sh の id とディレクトリ名の不一致、10,000 を超えるファイルを持つリポジトリ、[#6381](https://github.com/farion1231/cc-switch/pull/6381)、[#7489](https://github.com/farion1231/cc-switch/pull/7489)）、プロンプトへの外部変更の読み戻し（[#7194](https://github.com/farion1231/cc-switch/pull/7194)）、WSL 上の OMO 統一設定（[#7550](https://github.com/farion1231/cc-switch/pull/7550)）、バージョン情報ページのバージョン検出（[#7346](https://github.com/farion1231/cc-switch/pull/7346)、[#7348](https://github.com/farion1231/cc-switch/pull/7348)）、Windows のタスクバー（[#6348](https://github.com/farion1231/cc-switch/pull/6348)）に及びます。新機能としては、Claude Desktop のサードパーティ設定が Linux に対応し（[#7331](https://github.com/farion1231/cc-switch/pull/7331)）、リクエストログに毎秒の出力トークン数が表示され（[#3369](https://github.com/farion1231/cc-switch/pull/3369)）、OpenCode のプロバイダフォームで取得したモデルを検索して一括追加できるようになりました（[#7515](https://github.com/farion1231/cc-switch/pull/7515)）。

プリセットは一巡メンテナンスしました：国内ベンダーの Codex プリセットを各社の Responses ドキュメントに合わせ（Kimi For Coding は K2.8 Preview・1M ウィンドウへ、DeepSeek の既定は `deepseek-flash` へ）、MiniMax 国内サイトと BaiLing は現在の公式ドメインへ移行し、AICodeWith の Codex 系エンドポイントを `/v1` へ訂正し、ほかにいくつかのプリセットを追加しました。DeepSeek は 2026-09-12 に V4 Pro を V4.1 Flash の価格で課金するという発表を撤回したため、v3.20.3 で前倒し実施した価格改定を本リリースで取り消し、ピーク段階の料金へ戻しました。本リリースにはデータベースマイグレーションが含まれます：`SCHEMA_VERSION` 18 → 19 で、MCP と Skills のテーブルに MiniMax Code の有効化列を追加します。

**リリース日**：2026-09-22

**変更規模**：46 commits | 156 files changed | +8,673 / -684 lines

---

### 新機能

#### MiniMax Code が 10 番目の管理対象アプリに

MiniMax Code（`app_type` は `mcode`）のターミナル版とデスクトップ版は 1 つのデータディレクトリを共有します。既定は `~/.minimax` で、`MINIMAX_DATA_DIR`（または旧来の `MAVIS_DATA_DIR`）で別の場所へ変えられます。（[#7383](https://github.com/farion1231/cc-switch/pull/7383)、[#7578](https://github.com/farion1231/cc-switch/pull/7578)）

- **プロバイダ**：OpenCode・Hermes・Pi と同じ加算モードです。各プロバイダは `~/.minimax/config.yaml` の `custom_provider` 配下の 1 項目で、カードが「追加済み」かどうかはファイルにそのキーがあるかどうかだけで決まります。フォームは OpenCode 風の構造化エディタを踏襲し、JSON エディタも備え、`anthropic-messages`・`openai-completions`・`openai-responses` の 3 つの API 形式に対応します。プリセットは Pi のプリセットカタログから派生し、リリース時点で計 41 個です。MiniMax Code で新規作成したカスタムプロバイダは一覧の読み込み時にインポートされ、MiniMax Code 側で行った変更も同期して戻ってきます。アカウント型のプロバイダ（`kind` が `custom` でないもの）はインポートも上書きもしません。書き込み時は `config.yaml` のほかのキーをすべて保持し、MiniMax Code 自身の `config.yaml.lock` ディレクトリロックを守ります（10 秒を超えたロックは回収され、そうでなければ保存は失敗して再試行を促します）。ネイティブファイルへの書き込みが失敗した場合はデータベースの変更をロールバックします。`config.yaml` から特定のプロバイダを削除すると、そのカードはすぐに未追加の状態へ更新され、再び追加できます（[#7578](https://github.com/farion1231/cc-switch/pull/7578)）。
- **既定モデルは MiniMax Code が管理します**：CC Switch は `defaultModel` / `defaultLightModel` を決して書き込みません。あるプロバイダやモデルがこの 2 つの項目から参照されている間、CC Switch はその削除や無効化を拒否するため、先に MiniMax Code で既定モデルを別のものに変える必要があります。
- **MCP**：`~/.minimax/mcp.json` と双方向に同期します。編集はトランスポートのフィールド（`command`、`args`、`env`、`url`、`headers`、`type`）だけを置き換え、`timeout` のようなネイティブのオプションは保持します。id が同じでもトランスポート方式が異なるサーバーはスキップして通知し、上書きしません。全量の再同期はスイッチがオフのエントリを削除せず、明示的な無効化または削除のときだけ取り除きます。データベースのコミットが失敗した場合はネイティブファイルを元に戻します。
- **Skills とプロンプト**：Skills は `~/.minimax/skills/` へデプロイされ、Pi の所有権チェックを踏襲し、同名でも CC Switch がデプロイしたものでない Skill には一切触れません。プロンプトライブラリは有効なプロンプトを `~/.minimax/AGENTS.md` へ書き込みます：切り替え前に、ファイルへの外部変更をまず現在のプロンプトへ書き戻します。MiniMax Code のプロンプトをまだ 1 つも有効にしていないときは、ファイル内の一致しない内容を先にバックアップのプロンプトとして保存します。最後のプロンプトを無効にするとファイルを空にします。プロンプト 1 つあたりの上限は 32 KiB（UTF-8 のバイト数で計算）です。
- **Deep link**：MCP の deep link の `apps` は `mcode` に対応します。MiniMax Code のプロバイダ deep link は拒否されます。
- **本リリースの対象外**：MiniMax Code のネイティブログインとクラウド機能、ローカルプロキシの引き継ぎとフェイルオーバー、トレイの入口、共通設定スニペット、ユニバーサルプロバイダ、プロファイル（MiniMax Code のページではプロジェクト切り替えを非表示）、カード単位のプロバイダチェック、設定でのディレクトリ上書き、そして「設定 → バージョン情報」からのインストールやアップグレード。

#### MiniMax Code のセッションと使用量がダッシュボードに

セッションブラウザは `~/.minimax/v2/sqlite/runtime-state.sqlite` を読み取り専用で開き、MiniMax Code の会話を一覧表示します（非表示・アーカイブ済み・サブセッション、および peek/channel/cron セッションは表示しません）。各セッションには resume コマンド `env MINIMAX_DATA_DIR=<dir> mcode --session <id>`（Windows では PowerShell の書き方）が用意されます。セッションは MiniMax Code の実行状態と結びついているため、画面上からは削除できず、バックエンドも削除を拒否します。

使用量は同じデータベースの `local_runtime_token_usage` テーブルから増分インポートされ、ソースは「MiniMax Code (Session)」で、ダッシュボードには独立したアプリフィルタがあります。推論トークンは出力に計上されます。モデル id は最初の `/` 以降の部分を取ります（`custom_provider:router/vendor/model` は `vendor/model` として記録）。MiniMax Code 自身が算出した `cost_usd` が有限の非負数であればそのまま採用し、欠落・負数・非有限値の場合は CC Switch の価格表で計算し直します。ネイティブのコストがちょうど $0 の行は $0 として記録されますが、トークンを持つほかの $0 行と同じく、そのモデルに価格表で価格が付いた時点で、共有の料金補填によって価格が付け直されます。Pi と同様に、MiniMax Code を含む合計には「キャッシュ書き込みが不完全」の注記が付きます。（[#7383](https://github.com/farion1231/cc-switch/pull/7383)）

#### Claude Desktop のサードパーティ設定が Linux に対応

これまで Linux で Claude Desktop のサードパーティ設定を書き込むと、プラットフォーム未対応のエラーになっていました。いまでは Linux も macOS・Windows と同じファイル構成を使います：設定のルートディレクトリは `$XDG_CONFIG_HOME`（絶対パスである必要があります）で、未設定なら `~/.config` です。CC Switch はその下の `Claude/` と `Claude-3p/` の 2 つのディレクトリにある設定ファイルを管理します。CC Switch が Flatpak で動作しているとき（`/.flatpak-info` で識別）は、サンドボックス固有の `XDG_CONFIG_HOME` ではなく、常にホストの `~/.config` へ書き込みます。お使いの Claude Desktop が独自の XDG ディレクトリを使っている場合は、ネイティブのインストールパッケージを使ってください。同梱の Flatpak マニフェストはすでにホームディレクトリへのアクセス権を付与しています。macOS と Windows のパスは変わりません。マニュアル（zh/en/ja）には Linux のパスとサポート範囲の表を追加しました。（[#7331](https://github.com/farion1231/cc-switch/pull/7331)、[#4855](https://github.com/farion1231/cc-switch/issues/4855) を修正）

#### リクエストログに毎秒の出力トークン数を表示

リクエストログの表では出力トークンの横に生成速度（例：`1,234/56 tps`）を表示し、リクエスト詳細パネルでは出力トークンの後ろに括弧書きで表示します。ストリーミングリクエストで最初のトークンの時刻が記録されている場合、速度 = 出力トークン ÷（総レイテンシ − 最初のトークンまでの時間）で、最初のトークン以降の生成だけを計算します。非ストリーミングリクエストは総レイテンシを使うため、最初のトークンを待つ時間も含まれます。速度が 1 以上なら整数に丸め、1 未満なら小数第 1 位まで残します。出力トークンがない行や有効な時間幅がない行には表示されず、Claude Code・Codex・Gemini のセッションログからインポートした行もレイテンシのデータを持たないためこれに当たります。速度は表示時に保存済みのフィールドから計算するため、スキーマやログの変更は伴いません。（[#3369](https://github.com/farion1231/cc-switch/pull/3369)、[#5936](https://github.com/farion1231/cc-switch/issues/5936) を修正）

#### OpenCode のプロバイダフォーム：モデルを検索して一括追加

「モデル一覧を取得」を押すと、フォームの上部に検索可能な複数選択リストが現れます：モデル ID または所有者で絞り込み、欲しいモデルにチェックを入れ（検索語を変えてもチェックは保持されます）、「選択したモデルを追加（N件）」を押せば一度に追加でき、モデル ID は設定キーと初期表示名の両方に使われます。設定済みのモデルはチェック済み・選択不可で「追加済み」と表示され、既存エントリの名前・制限・オプションは変わりません。Base URL または API Key を変更すると候補リストはクリアされ、前のエンドポイントから遅れて届いた応答は破棄されます。検索ボックスで Enter を押してもフォームは送信されません。各行の既存のドロップダウン選択はそのまま残ります。OpenCode のフィールドを流用する MiniMax Code のプロバイダフォームにも同じセレクタがあります。（[#7515](https://github.com/farion1231/cc-switch/pull/7515)、[#7423](https://github.com/farion1231/cc-switch/issues/7423) を修正）

#### 新しいプリセット

Kimi Global と Kimi For Coding Global（[#7526](https://github.com/farion1231/cc-switch/pull/7526)）、FluxA Token Plan と Soshow が Claude Code・Claude Desktop・Codex・Hermes・OpenClaw・OpenCode・Pi の 7 アプリに加わりました。このうち 2 つの Kimi Global プリセットは Kimi 国際版（kimi.ai）に対応します。Codex にはさらに StepFun API（国内版と国際版）、Baidu Qianfan（従量課金）、iFlytek Astron Coding Plan のネイティブ Responses プリセットを追加しました。既存のプロバイダは影響を受けません。

#### その他の新機能

- **5 つのモデルに料金を追加**：`grok-4.7`、`glm-5.3-flashx`、`hy4-preview`（Hunyuan Hy4 Preview）、`qwen3.8-2.4t-a95b`、`qwen3.8-27b` にはこれまで料金行がなく、リクエストはすべて $0 で計上されていました。アップグレード後、起動時の補填がこれらの id で過去に $0 として記録されたリクエストにコストを付けます。Grok 4.7 は 200K トークン未満の基本段階で計算します。
- **バージョン情報カードの Star の案内**：「設定 → バージョン情報」カードのタイトルとボタンの間に GitHub Star の案内を 1 行追加し、クリックするとリポジトリを開きます。GitHub ボタンはボタン行の先頭へ移りました。

---

### 変更

#### 国内ベンダーの Codex プリセットを各社の Responses ドキュメントに合わせて調整

- **Kimi For Coding**：`kimi-for-coding` はいまは K2.8 Preview が提供しており、カタログ行は「Kimi For Coding (K2.8 Preview)」に改名され、コンテキストウィンドウは 262144 から 1048576 へ上がり、テキスト＋画像入力を宣言し、推論段階は `high` のみから `low` / `high` / `max`（既定は `high`）へ広がりました。`kimi-for-coding-highspeed` は引き続き 262144 で、`high` のみです。
- **DeepSeek**：プリセットの既定は旧エイリアスの `deepseek-v4-flash` ではなく `deepseek-flash`（V4.1 Flash、テキスト＋画像）になりました。`deepseek-v4-pro` の行はテキスト専用と宣言し、2 行とも内蔵の DeepSeek 公式カタログと一致します。まだ `deepseek-v4-flash` を使っているカードは通常どおり使えます。ベンダーがこのエイリアスを `deepseek-flash` へルーティングするためです。
- **Tencent Hunyuan**：`hy4-preview`（入力 960K、テキスト専用）を追加しました。既定モデルは引き続き `hy3` です。
- **千问AI平台 と QwenCloud 従量課金**：オープンウェイトの `qwen3.8-2.4t-a95b`（テキスト専用）と `qwen3.8-27b`（テキスト＋画像）を追加しました。
- **プロトコルを変えたプリセットはありません**：Tencent Token Plan エンタープライズ版の 4 つのプリセットは引き続き Chat を使います。TokenHub は Kimi K2.7 Code が Responses に対応しないと明記しており、DeepSeek V4 と GLM-5.2 もそこではサーバー側で Chat へ変換しているにすぎないためです。

#### MiniMax 国内サイトと BaiLing を現在の公式ドメインへ移行

MiniMax の国内プリセットは 7 つのアプリで `api.minimaxi.com` から `api.minimax.cn` へ変わり（Claude Code と Claude Desktop は `/anthropic`、Codex・Hermes・OpenClaw・OpenCode・Pi は `/v1`）、公式サイトとキーのリンクは `platform.minimax.cn` へ移りました。Coding Plan の使用量検出は新旧両方のドメインを認識し、同時にホスト名をラベル単位で照合する方式へ変わったため、`api.minimax.cn.example.com` のような偽装ホストで誤って発動することはなくなりました。Codex では、`minimax.cn` も旧ドメインと同じくネイティブ Responses として扱われ、同じく `web_search` を無効にします。

BaiLing は同じ 7 つのアプリで `api.tbox.cn` から `api.ant-ling.com` へ移行しました。いまだに `Ling-2.5-1T`（ベンダーのドキュメントにはもう載っていません）のままだった 6 つのアプリは既定を `Ling-2.6-1T` に変え、Codex と揃えました。`Ling-2.6-1T` は同時にテキスト専用モデルとして登録されます。アップグレード時の注意を参照してください。

#### StepFun・Baidu Qianfan・iFlytek Astron の Responses エンドポイントで Codex の `web_search` を無効化

Codex は既定でホスト型の `web_search` ツールを付けますが、StepFun の Responses API は `function` ツールしか受け付けず、Qianfan 従量課金と Astron の Responses ドキュメントにもホスト型ツールは載っていません。`stepfun.com`・`stepfun.ai`・`qianfan.baidubce.com`・`xf-yun.com` 上のネイティブ Responses カードは、`~/.codex/config.toml` に `web_search = "disabled"` を書き込むようになりました（Qianfan と Astron は予防的な措置で、拒否されることはまだ確認されていません）。これらのドメインには Chat 製品（StepFun Step Plan、Qianfan Coding Plan / Token Plan、Astron Chat）もあるため、ドメイン全体をネイティブ Responses とみなすことはせず、Chat カードの `web_search` 設定は影響を受けません。

#### その他のプリセットメンテナンス

- SudoCode.chat の Claude Code・Claude Desktop・Codex・Grok Build プリセットに予備エンドポイント `api.sudorelay.com` を追加し、エンドポイントの速度テストに表示されるようになりました。既定のアドレスは引き続き `api.sudocode.chat` です。
- APIKEY.FUN は 9 つのアプリで公式サイト・登録リンク・Base URL を `apikey.fun` から `apikey.fan` へ移行しました。Claude Code・Claude Desktop・Codex・Gemini・Grok Build は旧アドレスを予備エンドポイントとして残します。

---

### 修正

#### Codex 0.154 以降の `additional_tools` を含むリクエストが Chat ゲートウェイで 400 にならなくなりました

Codex 0.154 以降、リクエストの追加ツール（`functions` / `collaboration` 実行名前空間、プラグイン）は 1 つの `additional_tools` 入力項目に置かれます：`{"type":"additional_tools","role":"developer","tools":[…]}` で、`role` はあるものの `content` はありません。Codex の Responses→Chat 変換器は `role` を持つ項目をすべてメッセージとして扱い、`messages[1]` に `{"role":"system","content":null}` を生成していました。厳格な Chat ゲートウェイは `messages[1]: missing field "content"` を報告してリクエスト全体を拒否し、これらのツールは Chat と Anthropic の両方の変換経路でもこっそり捨てられていました。いまではメッセージの走査がこのキャリアを読み飛ばし、中のツールはトップレベルの `tools` と重複を除いて統合されます（同名の場合はトップレベルの宣言が優先）。名前空間は展開され（`functions` 配下の `exec_command` は `functions__exec_command` になります）、レスポンス側で名前を Codex が認識する形へ戻します。キャリアを持たないリクエストの変換結果は、以前と 1 バイトも変わりません。（[#7454](https://github.com/farion1231/cc-switch/pull/7454)、[#7451](https://github.com/farion1231/cc-switch/issues/7451)・[#6158](https://github.com/farion1231/cc-switch/issues/6158) を修正）

#### `detail: "original"` の画像 1 枚で Codex のセッションが永久に失敗しなくなりました

モデルの Codex カタログエントリが `supports_image_detail_original` を宣言していると、Codex はツールが返した画像（例：`view_image` のスクリーンショット）に `detail: "original"` を付けますが、この値は Responses API でしか有効ではありません。Chat 上流へ変換するとき、これがそのまま `image_url.detail` へ写され、厳格な OpenAI 互換ゲートウェイ（Ark/Doubao・SenseNova・GLM・vLLM など）はリクエスト全体に 400 を返していました。Codex は毎ターン完全な履歴をリプレイするため、画像 1 枚でそのセッションは以後毎ターン失敗し、テキストだけのターンも例外ではありませんでした。

修正は 2 層です：プロキシは Chat の画像で `original` を `auto` へ下げ（`auto`・`low`・`high` はそのまま保持）、これによって、すでに壊れたセッションも、履歴を自分で修正しない Codex 0.155.0 より前のバージョンも、アップグレード後すぐに回復します。Chat 変換向けに生成する Codex カタログには常に `supports_image_detail_original: false` を書き込み、発生源で Codex に `original` を送らせないようにします。会話に直接貼り付けた画像はこれまで一度も影響を受けていません。（[#7476](https://github.com/farion1231/cc-switch/pull/7476)、[#6495](https://github.com/farion1231/cc-switch/issues/6495)・[#7458](https://github.com/farion1231/cc-switch/issues/7458) を修正）

#### Codex プロバイダを編集しても、別のプロバイダへ切り替えても、保存済みの API Key が消えなくなりました

一部の Codex プロバイダは `[model_providers.*]` テーブルに自前の認証情報ソース（`env_key`、`auth` / `aws` テーブル、または `http_headers` 内の `Authorization`）を持ちます。この種のプロバイダは `config.toml` へトークンを注入しない一方、既定モードではサードパーティへ切り替えるたびに共有の `~/.codex/auth.json` を削除するため、live スナップショットの auth は常に空で、データベースの `OPENAI_API_KEY` がキーの唯一のコピーになります。2 つの経路がこの空の auth を正しい値として扱っていました：現在のプロバイダの編集ダイアログは live スナップショットでフォームを埋め、別のプロバイダへ切り替える際のバックフィルは live スナップショットをデータベースへ書き戻していました。その結果、エディタを開いてそのまま保存するか、単に別のプロバイダへ切り替えるだけで、キーはこっそり消えていました。さらに使用量スクリプトのダイアログはこのキーのないカードを公式サブスクリプションとみなし、保存済みのスクリプトをリセットしていました。

いまでは両方の箇所で「認証情報のない live auth」（`auth.json` が存在しない、または `auth_mode` のログアウトマーカーしか残っていない）をフィールドの欠落として扱います：保存済みの auth を保持しつつ、live の `config.toml` は通常どおり取り込みます。live auth に実際の認証情報がある場合は引き続きそれが優先され、`~/.codex/auth.json` を手動で変更した場合もこれまでどおり有効です。（[#7434](https://github.com/farion1231/cc-switch/pull/7434)、[#7433](https://github.com/farion1231/cc-switch/issues/7433) を修正）

#### ChatGPT アカウントを削除した後、それに紐づいた Codex カードを紐づけ直したり、別のプロバイダへ切り替えたりできます

認証センターで管理対象の ChatGPT アカウントを削除して再ログインすると、同じ ChatGPT ユーザーとワークスペースであっても、新しいローカルアカウント id が生成されます。旧 id に紐づいたままの Codex カードは、その後ルーティングの切り替え・引き継ぎのオン/オフ・起動時の復元・紐づけ直しのたびに `账号不存在: <id>` を報告し、ユーザーはプロバイダを変えることも、このカードで新しいアカウントを選ぶこともできませんでした。

いまではこのカードから切り替える際に、「アカウントが削除された」場合と「アカウントは存在するが、live に対応するトークンがないだけ」の場合を区別します：削除されたアカウントは cc-switch の所有マーカーだけを解放し、`~/.codex/auth.json` には触れません。こうすることで、後からネイティブの Codex CLI でログインした同じユーザーが、cc-switch 管理のログインとして削除されることはありません。永続化された `codex_oauth_auth.json` の検証が通ったときだけ、アカウントは削除済みと判断します。ファイルが読めない・形式が不正・アカウントが実はまだディスク上にある場合は、切り替えを中止して live ファイルを変えず、推測はしません。カード自身の紐づけが無効になったときは、プロバイダカードで「アカウントを選択」を押して紐づけ直すようエラーで案内します。自動では紐づけ直しません。（[#7395](https://github.com/farion1231/cc-switch/pull/7395)、[#7392](https://github.com/farion1231/cc-switch/issues/7392) を修正）

#### 説明のないツールが `null` として送られなくなりました

Claude→OpenAI Chat と Claude→Responses の変換器は各ツールの `description` をそのままリクエストへ写すため、説明のないツールは `"description": null` になり、厳格な OpenAI 互換上流は 400 `expected string, received null` でそのターン全体を拒否していました。Anthropic のホスト型ツール（`web_search` など）は定義上説明を持たず、説明を書いていないカスタムツールや MCP ツールでも発生し、壊れるのはそのツールだけでなくリクエスト全体でした。いまでは欠落または明示的に `null` の説明は単に省略し、その他の値はそのままパススルーします。フィールドは引き続き `name` → `description` → `parameters` の順で書き込まれ、説明を持つツールのシリアライズ結果は以前と 1 バイトも変わらないため、prompt cache には影響しません。Codex の Responses→Chat 変換器にも関数ツールで同じ問題があり、あわせて修正しました（[#7378](https://github.com/farion1231/cc-switch/pull/7378)）。（[#7319](https://github.com/farion1231/cc-switch/pull/7319)、[#7303](https://github.com/farion1231/cc-switch/issues/7303) を修正）

#### Claude Code の auto mode が GitHub Copilot 経由で使えるように

Claude Code の auto mode の分類器は、安全チェックのたびに `stop_sequences` を送ります。GitHub Copilot を経由するとき、Anthropic→OpenAI Chat 変換はこれを `stop` へマッピングしますが、Copilot が Claude モデル向けに提供する Chat Completions ルートはこのパラメータに 400 を返すため、分類器は毎回失敗する一方で、通常の会話は正常に動いていました。いまではプロバイダが GitHub Copilot のときだけ変換で生じた `stop` を取り除き、その他の OpenAI 互換上流（OpenRouter など）では従来どおり残します。（[#5404](https://github.com/farion1231/cc-switch/pull/5404)、[#5175](https://github.com/farion1231/cc-switch/issues/5175) を修正）

#### `/effort` の段階が OpenAI と Grok の上流へそのまま届きます

Claude Code の推論強度を OpenAI 形式（Chat の `reasoning_effort`、Responses の `reasoning.effort`）へ変換する際に 3 つの穴があり、いずれも塞ぎました：

- `/effort xhigh` は `output_config.effort: "xhigh"` を送りますが、パーサーはこの値を認識しませんでした。さらに明示的な `output_config.effort` は `thinking` へのフォールバックを遮るため、結果としてどの段階も送られていませんでした。いまでは `xhigh` が 1 対 1 で対応します。
- 推論対応モデルのリストには `grok-4.5` 系列と `grok-build-*` しかなく、`grok-4.6` / `grok-4.6-build` へマッピングされた Claude モデルは `max` を含むすべての段階を失っていました。いまではリストに `grok-4.6` と `grok-4.6-*` が加わりました。
- 明示的な `max` は常に `xhigh` へ下げられていました。いまでは独立した max 段階を持つ `gpt-5.6`・`gpt-5.6-sol`・`gpt-5.6-terra`・`gpt-5.6-luna`・`gpt-6-astra` には `max` をそのまま送り、その他のモデルは引き続き `xhigh` へフォールバックします。

`low`・`medium`・`high` のリクエストは変わりません。（[#7318](https://github.com/farion1231/cc-switch/pull/7318)・[#7531](https://github.com/farion1231/cc-switch/pull/7531)、[#7314](https://github.com/farion1231/cc-switch/issues/7314)・[#6197](https://github.com/farion1231/cc-switch/issues/6197)・[#3389](https://github.com/farion1231/cc-switch/issues/3389)・[#5367](https://github.com/farion1231/cc-switch/issues/5367) を修正）

#### DeepSeek V4 Pro をピーク段階の料金に戻しました

v3.20.3 は DeepSeek の「2026-09-14 から V4 Pro を V4.1 Flash へルーティングする」という発表に基づき、`deepseek-v4-pro` を前倒しで Flash 段階の価格（100 万トークンあたり $0.30 / $1.20、キャッシュ読み取り $0.006）に変えていました。DeepSeek は 2026-09-12 にこの発表を撤回し、V4 Pro は従来どおり元の価格で課金されているため、V4 Pro のリクエストは実際の費用よりずっと低く計算され続けていました。本リリースは料金を 100 万トークンあたり入力 $1.32・出力 $3.96・キャッシュ読み取り $0.044（ピーク段階、つまり CNY 9 / 27 / 0.3）に戻します。修正は 4 つの価格列がまだ v3.20.3 の書き込んだ値（0.3 / 1.2 / 0.006 / 0）のままの行だけを書き換え、カスタマイズ済みの行には触れません。`deepseek-v4-flash`・`deepseek-flash` など Flash 系列の id は引き続き V4.1 Flash 段階で計算します。

#### プロンプト一覧が live ファイルへの外部変更を読み戻します

CC Switch の外でグローバルの `CLAUDE.md`・`AGENTS.md` やその他のアプリの live プロンプトファイルを変更しても、プロンプト一覧は再起動するまでデータベースの古い内容を表示し続けていました。いまではプロンプト一覧の読み込み時に live ファイルを読み戻し、内容が異なれば現在有効なプロンプトを更新します。ウィンドウが再びフォーカスを得たときも、開いているプロンプトパネルが更新されます（編集・確認・書き込みの最中は待機します）。更新するのは有効なプロンプトだけで、ほかのテンプレートには触れません。ファイルが存在しない・読めない・空・空白のみの場合は保存済みの内容を保持します。同期や復元の実行中は更新をスキップします。Pi は引き続き独自の `AGENTS.md` ベースの有効化の仕組みを使っており、対象外です。（[#7194](https://github.com/farion1231/cc-switch/pull/7194)）

#### Skills のインストール：id とディレクトリ名の不一致、ファイル数の多すぎるリポジトリ

- skills.sh はスキルの `skillId` をディレクトリ名として渡してきますが、id がリポジトリ内のディレクトリ名と一致するとは限りません。例えば `tencent/WeChatReading` は `skills/SKILL.md` で `name: weread-skills` を公開しているため、インストールに失敗していました。仮にインストールできても、更新チェックはディレクトリ名でしか照合しないため、そのスキルを見つけられませんでした。いまでは検索時にまず明示的なパスと同名ディレクトリを試し、次にメタデータの `name` が id と同じ `SKILL.md` を受け入れます（一意である必要があり、同じ名前を宣言するディレクトリが複数ある場合は、適当に 1 つを選ばずにインストールを拒否します）。更新チェックは保存済みのソースパスを優先するため、スキルがリポジトリ内で移動や改名をしても更新を続けられます。（[#6381](https://github.com/farion1231/cc-switch/pull/6381)、[#6365](https://github.com/farion1231/cc-switch/issues/6365) を修正）
- スキルのインストールは GitHub リポジトリ全体のアーカイブをダウンロードするため、`hugohe3/ppt-master` のように 13,248 エントリを持つリポジトリは 10,000 エントリの上限に当たり、`ARCHIVE_TOO_MANY_ENTRIES` を報告していました。リモートアーカイブ・ローカル ZIP インストール・WebDAV 復元のエントリ上限をすべて 30,000 へ引き上げました。実際の制限は引き続き 512 MiB の展開予算です。（[#7489](https://github.com/farion1231/cc-switch/pull/7489)、[#7475](https://github.com/farion1231/cc-switch/issues/7475) を修正）

#### WSL 上の OpenCode ディレクトリでも OMO の統一設定を見つけられます

OpenCode の設定ディレクトリが WSL を指している（`\\wsl.localhost\<distro>\home\<user>\.config\opencode` または `\\wsl$\…`）とき、OMO 4.19.3 以降は統一設定を WSL 側のホームディレクトリ（`~/.omo/omo.jsonc` または `omo.json`）に置きます。CC Switch は Windows のホームディレクトリしか探さず、見つからないと OMO がもう読まない旧プラグインファイル（`oh-my-opencode.jsonc`）へ黙ってフォールバックしていたため、切り替えは成功したように見えて、実際には効いていませんでした。いまでは OpenCode ディレクトリの WSL パスから WSL のホームディレクトリを導き出し、読み取り・書き込み・削除のいずれもまずそこを確認します。どちらにも統一設定がないときは、引き続き旧ファイルへフォールバックします。（[#7550](https://github.com/farion1231/cc-switch/pull/7550)、[#7363](https://github.com/farion1231/cc-switch/issues/7363) を修正）

#### Windows のメインウィンドウを別の入口から開いてもタスクバーボタンが残ります

サイレント起動やトレイへ閉じた後、Windows のメインウィンドウは `skip_taskbar(true)` で隠されますが、`show()` の前にこのフラグをリセットするのはトレイの「メインウィンドウを開く」だけでした。別の入口からウィンドウを呼び戻すとタスクバーボタンがなく、一度最小化すると完全に見つけられなくなっていました。いまではこれらの入口がいずれも先に `set_skip_taskbar(false)` を呼びます：起動中にショートカットやスタートメニューから再度起動したとき、メインウィンドウへフォーカスする `ccswitch://` deep link、URL オープンイベント、そしてバージョン不一致時に表示されるデータベース復元画面です。（[#6348](https://github.com/farion1231/cc-switch/pull/6348)）

#### 「AI署名を非表示」が Claude Code のセッションリンクも隠します

Claude Code がウェブ版と Remote Control のセッション向けに作るコミットと PR には claude.ai のセッションリンクが付きます。これは独立した `attribution.sessionUrl` で制御されるため、`commit` と `pr` を空にするだけではもう署名をすべて隠せません。Claude エディタの「AI署名を非表示」トグルはいま `attribution: {commit: "", pr: "", sessionUrl: false}` を書き込み、3 項目すべてを満たしたときだけチェック済みと表示されます。チェックを外すと、引き続き `attribution` オブジェクト全体を削除します。（[#7053](https://github.com/farion1231/cc-switch/pull/7053)）

#### バージョン情報ページのバージョン検出：npm メタデータ全体をダウンロードせず、Ubuntu のバージョンをツールのバージョンと取り違えません

- npm で配布されるツールの最新バージョンを照会する際、これまでは完全な npm packument（Codex・OpenCode・OpenClaw のようにリリースの頻繁なパッケージでは展開後 14–25 MB）をダウンロードしていました。その中の `dist-tags` を読むためだけにです。しかもこれは 15 秒のタイムアウトを設定していない唯一の検出で、共有クライアントの 600 秒へフォールバックしていたため、遅いネットワークではカードが「読み込み中」のまま数分間止まっていました。いまでは専用の `/-/package/{package}/dist-tags` エンドポイント（レスポンスは数十バイトから数 KB）を使い、15 秒のタイムアウトを設定します。タイムアウト・ネットワークエラー・404 の場合は「不明」と表示します。（[#7346](https://github.com/farion1231/cc-switch/pull/7346)、[#7339](https://github.com/farion1231/cc-switch/issues/7339) を修正）
- Windows で WSL 内のツールを検出する際は、ログインの対話シェルで `<tool> --version` を実行し、stdout の最初の `x.y.z` を取っていました。Ubuntu は毎日最初のログイン時に MOTD（「Welcome to Ubuntu 24.04.4 LTS …」）を出力するため、Claude Code カードが `24.04.4` と表示されていました。いまではツールを実行する前に番兵文字列を出力し、最後の番兵より後の出力だけを解析します。（[#7348](https://github.com/farion1231/cc-switch/pull/7348)、[#7347](https://github.com/farion1231/cc-switch/issues/7347) を修正）

#### Zhipu の Responses エンドポイントでモデル一覧を取得できるように

Zhipu の OpenAI Responses エンドポイント（`https://open.bigmodel.cn/api/v1`、Zhipu GLM の Codex プリセットの Base URL）が返す `/models` は、OpenAI / Anthropic の `data[].id` ではなく Codex のリモートカタログ形式（`models[].slug`）のため、Codex のプロバイダフォームでモデルを取得すると常に空でした。いまでは `data` フィールドがないときに `models[].slug` の読み取りへフォールバックし、`data` があるときの挙動は変わりません。（[#7330](https://github.com/farion1231/cc-switch/pull/7330)）

#### AICodeWith の Codex 系エンドポイントを `/v1` に変更

AICodeWith の Responses エンドポイントは `https://api.aicodewith.ai/v1` で、ベンダーのブログに書かれた `/chatgpt/v1` はドキュメントの誤りです（ベンダーに確認済み）。Codex プリセットと、同じエンドポイントを流用する Hermes・OpenClaw・Pi のプリセットを `/v1` に変更しました。既存のカードは手動での変更が必要です。アップグレード時の注意を参照してください。

#### Claude Desktop が DeepSeek V4 のルートで 1M コンテキストを提供します

DeepSeek V4 ファミリーは 1M コンテキストですが、これらのモデルに固定された Claude Desktop プリセットは `supports1m` を有効にしていなかったため、Claude Desktop のモデル一覧に 1M の選択肢が現れませんでした。DeepSeek（Sonnet / Opus は `deepseek-v4-pro`、Haiku は `deepseek-v4-flash`）、OpenCode Go（`deepseek-v4-flash`）、Baidu Qianfan Token Plan（`deepseek-v4-pro`）のプリセットはいずれも 1M を宣言するようになりました。`[1m]` サフィックスは Claude Desktop のローカルでのみ作用し、プロバイダへ送る内容は変わりません。

#### アプリを切り替えるとプロバイダ一覧が先頭へ戻ります

プロバイダビューはアプリの切り替え時にスクロールコンテナを再利用し、中のアニメーションリストだけを差し替えていたため、前のアプリのスクロール位置が持ち越されていました：一番下までスクロールした長い一覧から切り替えると、次のアプリが空白のページのように見えることがありました。いまではアプリを切り替えると、ページのメインコンテナとプロバイダ一覧のコンテナの両方が描画前に左上へ戻ります。（[#5211](https://github.com/farion1231/cc-switch/pull/5211)）

#### UI の細部

- **古くなった使用量の段階を表示しなくなりました**：使用量スクリプトをオフにするか公式サブスクリプションのテンプレートへ切り替えた後、プロバイダカードに古いスクリプト結果の複数段階の展開ボタンは表示されなくなりました。公式プロバイダのカードも同様です。
- **単色のプリセットアイコン**：プリセットセレクタの単色アイコンは前景色を使うようになり、フォームのプレビューやプロバイダカードと揃いました（9527CODE などのアイコンはこれまでやや灰色がかって見えていました）。
- **Pi のプロバイダアイコン**：アイコンを設定していない Pi のプロバイダが Pi のアプリロゴとして保存されることはなくなり、カードには名前の頭文字が表示されます。ほかのアプリのカスタムプロバイダと同じです。（[#6826](https://github.com/farion1231/cc-switch/pull/6826)）
- **繁体字中国語の用語**：Pi フォームの重複キーの注意は、フィールドラベルと一致する「供應商識別碼」を使うようになりました。（[#7187](https://github.com/farion1231/cc-switch/pull/7187)）

---

### アップグレード時の注意

#### 本リリースにはデータベースマイグレーションが含まれます

`SCHEMA_VERSION` 18 → 19：`mcp_servers` と `skills` テーブルにそれぞれ `enabled_mcode` 列を 1 つ追加し、既定はオフです。マイグレーションは初回起動時に自動で実行されます。CC Switch はまずデータベースのバックアップを試み、バックアップは `~/.cc-switch/backups/`（ファイル名は `db_backup_` で始まります）に置かれます。ただし、バックアップに失敗してもログに記録するだけで、アップグレードは中止されません。本リリースを一度実行すると、v3.20.3 以前のバージョンは「データベースのバージョンが新しすぎます」としてデータベースを開くことを拒否し、ダウングレードするにはアップグレード前のバックアップを復元するしかありません。念のため、アップグレード前に CC Switch を終了し、手動でコピーを 1 つ取っておいてください：

```bash
cp ~/.cc-switch/cc-switch.db ~/cc-switch-before-v3.20.4.db
```

Windows では既定で `%USERPROFILE%\.cc-switch\cc-switch.db` にあります。設定で設定ディレクトリを変更している場合、データベースと `backups/` はどちらもそのディレクトリにあります。

#### アプリ切り替えバーに MiniMax Code が既定で表示されます

本リリースより前の設定を持つインストールでも表示されます。使わない場合は「設定 → ホームページ表示」でオフにできます。

#### 既存の MiniMax Code のデータは自動で取り込まれます

- `~/.minimax/config.yaml` にある既存のカスタムプロバイダは、MiniMax Code のページを初めて開いたときにインポートされます。
- `~/.minimax/AGENTS.md` は、すべてのアプリのプロンプトライブラリがまだ空で（実質的には新規インストール）、かつファイルが 32 KiB 以下のときにだけ、起動時にインポートされます。Claude や Codex などのプロンプトをすでに持つアップグレードユーザーには自動インポートされません。MiniMax Code のプロンプトを初めて有効にするとき、ファイルの内容はまずバックアップのプロンプトとして保存されるため、失われることはありません。
- 最初の使用量同期は `local_runtime_token_usage` の全履歴をインポートするため、ダッシュボードの MiniMax Code の合計にはすぐに過去の使用量が含まれます。
- 既存の MCP サーバーと Skills は MiniMax Code に対して既定でオフで、手動でオンにするまで CC Switch は `~/.minimax` へ何も書き込みません。

#### MiniMax Code のデータディレクトリは環境変数だけで決まります

CC Switch は自身の環境変数から `MINIMAX_DATA_DIR`、`MAVIS_DATA_DIR` の順に読み取り、どちらもなければ `~/.minimax` を使います。設定にディレクトリ上書きの項目はありません。MiniMax Code がカスタムディレクトリを使っている場合は、CC Switch を起動するときにも同じ環境変数を付けてください。

#### 既定モデルは MiniMax Code で変更してください

`defaultModel` / `defaultLightModel` から参照されているプロバイダやモデルを削除または無効化するには、先に MiniMax Code で既定モデルを別のものに変えてください。MiniMax Code が設定ロックを保持している間、保存は失敗して再試行を促し、待ち続けることはありません。

#### 削除済みの ChatGPT アカウントに紐づいた Codex カードは手動で一度紐づけ直す必要があります

自動では紐づけ直しません：カードで「アカウントを選択」を押し、新しいログインを選べば完了です。紐づけ直すまで、このカードでは Codex 引き継ぎを有効にできません。前回終了時に引き継ぎがオンだった場合、起動時の復元は紐づけチェックの失敗により Codex 引き継ぎをオフにし、`~/.codex/auth.json` には触れません。紐づけ直した後で、引き継ぎをもう一度有効にしてください。（[#7395](https://github.com/farion1231/cc-switch/pull/7395)）

#### すでに消えた Codex の API Key は自動では復元されません

修正は今後消えるのを防ぐだけです。ある Codex プロバイダのキーが以前の編集や切り替えですでに失われている場合は、もう一度入力してください。使用量スクリプトがそのせいでリセットされた場合も、設定し直す必要があります。（[#7434](https://github.com/farion1231/cc-switch/pull/7434)）

#### 「AI署名を非表示」はもう一度チェックし直す必要があります

トグルは `attribution.sessionUrl` も `false` のときにだけオンとみなすようになったため、旧形式 `{commit: "", pr: ""}` で保存された設定はアップグレード後に未チェックと表示されます。もう一度チェックすれば `sessionUrl: false` が補われます。既存の設定が自動で書き換えられることはありません。（[#7053](https://github.com/farion1231/cc-switch/pull/7053)）

#### プロンプト一覧を開くと live ファイルへの外部変更が採用されます

あるアプリの live プロンプトファイル（`CLAUDE.md`、`AGENTS.md` など）の内容が有効なプロンプトと異なり、かつ空でない場合、プロンプト一覧を開くとファイルの内容でデータベースに保存された内容を上書きします。有効でないテンプレートは影響を受けず、Pi は対象外です。（[#7194](https://github.com/farion1231/cc-switch/pull/7194)）

#### 推論強度は選んだ段階どおりに送られます

`gpt-5.6`・`gpt-5.6-sol`・`gpt-5.6-terra`・`gpt-5.6-luna`・`gpt-6-astra` での `/effort max` は、いまでは本当に `max` 段階を要求します（[#7531](https://github.com/farion1231/cc-switch/pull/7531)）。`/effort xhigh`、および `grok-4.6` / `grok-4.6-*` へマッピングされたモデルでのあらゆる段階は、推論強度を送るようになりました。以前は何も送っていませんでした（[#7318](https://github.com/farion1231/cc-switch/pull/7318)）。推論トークンの使用量とレイテンシがそれに伴って増える可能性があります。

#### 一部の変換済みリクエストはアップグレード後に一度だけプレフィックスキャッシュのミスが発生します

2 種類のリクエストはアップグレード後にバイト列が一度だけ変わり、その後は安定します：1 つは、緩い Chat または Anthropic 上流での、`additional_tools` キャリアを持つ Codex リクエストです（[#7454](https://github.com/farion1231/cc-switch/pull/7454)）。`content: null` の system メッセージが消え、キャリア内のツールが `tools` に統合されます。もう 1 つは、これまで `"description": null` を受け付けていた緩い上流での、説明のないツールを含むリクエストです（[#7319](https://github.com/farion1231/cc-switch/pull/7319)、[#7378](https://github.com/farion1231/cc-switch/pull/7378)）。説明を持つツールのシリアライズ結果は変わりません。

#### `Ling-2.6-1T` はテキスト専用モデルとして扱われます

これはプリセットに限らず、この id を使うすべてのプロバイダに適用されます：プロキシのメディアフォールバックを有効にしている場合、このモデルへ送る画像は上流へリクエストする前に `[Unsupported Image]` マーカーへ置き換えられます。

#### Linux の Claude Desktop に移行作業は不要です

Claude Desktop のプロバイダに切り替えて Claude Desktop を再起動すれば完了で、ほかのプラットフォームと同じです。ご自身でビルドした Flatpak の権限が同梱マニフェストより狭い場合は、`xdg-config/Claude` と `xdg-config/Claude-3p` の読み書き権限を付与する必要があります。例えば次のとおりです（最後の app id はご自身のビルドのものに置き換えてください）：

```bash
flatpak override --user --filesystem=xdg-config/Claude --filesystem=xdg-config/Claude-3p com.ccswitch.desktop
```

#### アイコンのない既存の Pi プロバイダは引き続き Pi のアイコンを表示します

名前の頭文字の表示に変わるのは、今後保存するプロバイダだけです。古いカードを更新したい場合は、フォームでアイコンを一度変更してください。（[#6826](https://github.com/farion1231/cc-switch/pull/6826)）

#### プリセット変更は新規作成のプロバイダにのみ影響します

既存カードは作成時のスナップショットを保持します。本リリースで該当するのは：

- **MiniMax 国内サイト**：既存カードは `api.minimaxi.com` のままですが、使用量検出・Codex のネイティブ Responses カタログ・`web_search` スイッチはいずれもこのドメインを引き続き認識するため、そのまま使えます。
- **BaiLing**：既存カードは `api.tbox.cn` のままで、Codex 以外のアプリは `Ling-2.5-1T` のままです。Base URL とモデルを編集するか、プリセットを追加し直してください。
- **AICodeWith**：既存の Codex・Hermes・OpenClaw・Pi のカードを手動で `https://api.aicodewith.ai/v1` に変更してください。
- **APIKEY.FUN**：既存カードは `api.apikey.fun` のままです。
- **SudoCode.chat の予備エンドポイント `api.sudorelay.com`**：新規作成した Claude Code・Claude Desktop・Codex・Grok Build のカードにだけ書き込まれます。既存カードでは、エンドポイントの速度テストでこれをカスタムエンドポイントとして追加できます。
- **Codex のモデルカタログ**：Kimi For Coding の K2.8 Preview 行（1M ウィンドウ、`low` / `high` / `max`）、DeepSeek の `deepseek-flash` の既定値とテキスト専用の `deepseek-v4-pro` 行、Hunyuan の `hy4-preview`、そして Qwen のオープンウェイトモデルの行です。カードのモデルカタログで手動で追加するか、プリセットを追加し直してください。
- **Claude Desktop の 1M の選択肢**（DeepSeek、OpenCode Go、Baidu Qianfan Token Plan のプリセット）：プロバイダエディタで該当するルートの「1M 対応を宣言」にチェックを入れるか、プリセットを追加し直してください。
- **Kimi 国際版**：既存の Kimi カードは国内ドメイン（`api.moonshot.cn` / `api.kimi.com`）のままです。国際版 kimi.ai のキーには、新しい Kimi Global / Kimi For Coding Global プリセットを使ってください。

#### Codex のカタログ系修正は次回のプロバイダ切り替え時に有効になります

`config.toml` とカタログファイルはプロバイダの切り替え時に再生成されます。本リリースで該当するのは：Chat 上流のカードは `supports_image_detail_original` を宣言しなくなりました（[#7476](https://github.com/farion1231/cc-switch/pull/7476)）。`stepfun.com`・`stepfun.ai`・`qianfan.baidubce.com`・`xf-yun.com`・`minimax.cn` 上のネイティブ Responses カードは `web_search = "disabled"` を書き込みます。`minimax.cn` 上のカードはネイティブ Responses カタログを使います。`Ling-2.6-1T` はテキスト専用と宣言されます。影響を受けるカードから一度別のプロバイダへ切り替え、再び戻せば完了です。プロキシ側で `original` を `auto` へ下げる処理はすぐに有効になり、スクリーンショットで壊れたセッションも履歴を手動で編集する必要はありません。

#### 料金

- 5 つの新しい料金行は `INSERT OR IGNORE` で書き込まれ（ご自身ですでに追加した同名の行は保持されます）、起動時の補填がこれらの id でこれまで $0 として記録された過去のリクエストにコストを付けます。すでに 0 でないコストを持つ行は変わりません。
- `deepseek-v4-pro` の修正は、その行がまだ v3.20.3 の書き込んだ 0.3 / 1.2 / 0.006 / 0 そのものである場合にだけ、1.32 / 3.96 / 0.044 へ戻します。カスタマイズ済みの行には触れませんが、手動でちょうどこれらの値に設定した行は区別できないため、同じくリセットされます。v3.20.3 の期間中に記録された V4 Pro のコストは再計算*されません*。補填はコストが $0 以下かつトークン使用量のある行しか処理しないため、アップグレード後のリクエストだけが元に戻した価格で計上されます。
- Grok 4.7 は 200K トークン未満の基本段階で計算します。xAI は 200K トークン以上のプロンプトを 2 倍（$4 / $12）で課金しますが、価格表はこの段階を区別しません。

---

### リスク通知

#### 継続してお伝えしている注意事項

**xAI Grok OAuth サインイン**：公式 Grok CLI の公開 OAuth クライアント識別情報を再利用しており、利用によってアカウントの制限や停止につながる恐れがあります——詳細は [v3.18.0 release notes](/ja/changelog/3.18.0#リスク通知) を参照してください。

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**SuperGrok の残量照会**：プロバイダカードの残量表示は grok.com の非公開の課金エンドポイントに依存しており、xAI がインターフェースを変更すると機能しなくなる可能性があります——詳細は [v3.19.0 release notes](/ja/changelog/3.19.0#リスク通知) を参照してください。

**サードパーティプロバイダへのルーティング**：CC Switch のローカルプロキシで Codex・Claude Desktop・Grok Build のリクエストを変換してサードパーティのプロバイダへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダごとに異なります。利用前に対象プロバイダの利用規約をお読みください。

上記の機能を有効にした時点で、ユーザーは関連するリスクを自ら引き受けることになります。CC Switch は、これらの機能の利用に起因するアカウントの制限・警告・サービス停止について、一切の責任を負いません。

---

### 謝辞

本リリースの 46 コミットのうち 28 は 22 名の外部コントリビューターによるもので、そのうち 11 名は初コントリビューションです。

#### コード貢献

- @SaladDay さんに感謝します：MiniMax Code の統合（[#7383](https://github.com/farion1231/cc-switch/pull/7383)）と、削除済みの ChatGPT アカウントに紐づいた Codex カードの復旧（[#7395](https://github.com/farion1231/cc-switch/pull/7395)、[#7392](https://github.com/farion1231/cc-switch/issues/7392) を修正）。
- @thisTom さんに感謝します：MiniMax Code でプロバイダを削除した後のカード更新（[#7578](https://github.com/farion1231/cc-switch/pull/7578)）。
- @Railgun-wiki さんに感謝します：Claude Desktop のサードパーティ設定の Linux 対応（[#7331](https://github.com/farion1231/cc-switch/pull/7331)、[#4855](https://github.com/farion1231/cc-switch/issues/4855) を修正）、初コントリビューションです。@vianrina さんも [#7389](https://github.com/farion1231/cc-switch/pull/7389) で同じ機能を提出されており、そのうちテストのゲーティングとマニュアルのサポート範囲表の 2 つの改善は本リリースに取り込まれています。
- @SailingLoong さんに感謝します：`additional_tools` キャリアの処理（[#7454](https://github.com/farion1231/cc-switch/pull/7454)、[#7451](https://github.com/farion1231/cc-switch/issues/7451)・[#6158](https://github.com/farion1231/cc-switch/issues/6158) を修正）、説明のないツールで `null` を送らない修正（[#7319](https://github.com/farion1231/cc-switch/pull/7319)、[#7303](https://github.com/farion1231/cc-switch/issues/7303) を修正。Codex 経路の同種の修正は [#7378](https://github.com/farion1231/cc-switch/pull/7378)）、Grok 4.6 の推論強度と `xhigh` のパススルー（[#7318](https://github.com/farion1231/cc-switch/pull/7318)、[#7314](https://github.com/farion1231/cc-switch/issues/7314)・[#6197](https://github.com/farion1231/cc-switch/issues/6197)・[#3389](https://github.com/farion1231/cc-switch/issues/3389) を修正）。@BigStrongSun さんは [#6158](https://github.com/farion1231/cc-switch/issues/6158) を報告し、[#6159](https://github.com/farion1231/cc-switch/pull/6159) で修正を提出されていました。
- @nameserendipity さんに感謝します：Codex の `detail: "original"` 画像の 2 層修正（[#7476](https://github.com/farion1231/cc-switch/pull/7476)、[#6495](https://github.com/farion1231/cc-switch/issues/6495)・[#7458](https://github.com/farion1231/cc-switch/issues/7458) を修正）、初コントリビューションです。@szupzj18 さんはより早く [#6515](https://github.com/farion1231/cc-switch/pull/6515) で Ark 向けの修正を提案され、@somnifex さんも [#7104](https://github.com/farion1231/cc-switch/pull/7104) で別の修正を提案されていました。
- @YUZHEthefool さんに感謝します：Codex の保存済み API Key が消える問題の修正（[#7434](https://github.com/farion1231/cc-switch/pull/7434)、[#7433](https://github.com/farion1231/cc-switch/issues/7433) を修正）。@SailingLoong さんも [#7492](https://github.com/farion1231/cc-switch/pull/7492) で同じ修正を提出されていました。
- @liuziyuan さんに感謝します：GitHub Copilot 下の auto mode 分類器の修正（[#5404](https://github.com/farion1231/cc-switch/pull/5404)、[#5175](https://github.com/farion1231/cc-switch/issues/5175) を修正）、初コントリビューションです。
- @2doright さんに感謝します：GPT-5.6 と GPT-6 Astra での `max` 段階の保持（[#7531](https://github.com/farion1231/cc-switch/pull/7531)、[#5367](https://github.com/farion1231/cc-switch/issues/5367) を修正）、初コントリビューションです。
- @juexe さんに感謝します：リクエストログの毎秒出力トークン数（[#3369](https://github.com/farion1231/cc-switch/pull/3369)、[#5936](https://github.com/farion1231/cc-switch/issues/5936) を修正）、初コントリビューションです。
- @funkpopo さんに感謝します：OpenCode フォームのモデル検索と一括追加（[#7515](https://github.com/farion1231/cc-switch/pull/7515)、[#7423](https://github.com/farion1231/cc-switch/issues/7423) を修正）、初コントリビューションです。
- @allenxu09 さんに感謝します：live ファイルへの外部変更をプロンプトへ読み戻す処理（[#7194](https://github.com/farion1231/cc-switch/pull/7194)）。
- @xwil1 さんに感謝します：skills.sh の id とディレクトリ名が一致しないときのインストールと更新（[#6381](https://github.com/farion1231/cc-switch/pull/6381)、[#6365](https://github.com/farion1231/cc-switch/issues/6365) を修正）。
- @yovinchen さんに感謝します：大規模なスキルリポジトリのインストール（[#7489](https://github.com/farion1231/cc-switch/pull/7489)、[#7475](https://github.com/farion1231/cc-switch/issues/7475) を修正）。
- @fszcd さんに感謝します：WSL 上の OMO 統一設定の認識（[#7550](https://github.com/farion1231/cc-switch/pull/7550)、[#7363](https://github.com/farion1231/cc-switch/issues/7363) を修正）、ご自身の以前の [#7367](https://github.com/farion1231/cc-switch/pull/7367) を引き継いだものです。
- @misaka-myu さんに感謝します：Windows のメインウィンドウのタスクバーボタン（[#6348](https://github.com/farion1231/cc-switch/pull/6348)）。
- @sj817 さんに感謝します：「AI署名を非表示」のセッションリンクへの適用（[#7053](https://github.com/farion1231/cc-switch/pull/7053)）、初コントリビューションです。
- @lyfuci さんに感謝します：npm dist-tags の検出（[#7346](https://github.com/farion1231/cc-switch/pull/7346)、[#7339](https://github.com/farion1231/cc-switch/issues/7339) を修正）と、WSL のバージョン検出への MOTD の干渉（[#7348](https://github.com/farion1231/cc-switch/pull/7348)、[#7347](https://github.com/farion1231/cc-switch/issues/7347) を自ら報告し自ら修正）、初コントリビューションです。@NineSu さんはより早く [#7307](https://github.com/farion1231/cc-switch/pull/7307) で同じ検出にタイムアウトを補っていました。
- @xwwwb さんに感謝します：Zhipu の Responses エンドポイントのモデル一覧（[#7330](https://github.com/farion1231/cc-switch/pull/7330)）、初コントリビューションです。
- @Muleizhang さんに感謝します：アプリ切り替え時のスクロール位置のリセット（[#5211](https://github.com/farion1231/cc-switch/pull/5211)）、ご自身の以前の [#4397](https://github.com/farion1231/cc-switch/pull/4397) を引き継いだものです。
- @JackieJK さんに感謝します：Pi のプロバイダアイコンの名前の頭文字へのフォールバック（[#6826](https://github.com/farion1231/cc-switch/pull/6826)）、初コントリビューションです。
- @ntdatt812 さんに感謝します：繁体字中国語の Pi フォームの用語統一（[#7187](https://github.com/farion1231/cc-switch/pull/7187)）。
- @ysntony さんに感謝します：Kimi 国際版のプリセット（[#7526](https://github.com/farion1231/cc-switch/pull/7526)）と README の Kimi リンクの調整（[#7522](https://github.com/farion1231/cc-switch/pull/7522)）、初コントリビューションです。

#### 問題報告

- Codex 0.154 の `additional_tools` が Chat 変換で空の system メッセージになる件を報告してくださった @zhanghuihubei さんと @BigStrongSun さん（[#7451](https://github.com/farion1231/cc-switch/issues/7451)、[#6158](https://github.com/farion1231/cc-switch/issues/6158)）に感謝します。
- Codex のスクリーンショットが Ark/Doubao と SenseNova で 400 を返す件を報告してくださった @ywy0 さんと @BAOfanTing さん（[#6495](https://github.com/farion1231/cc-switch/issues/6495)、[#7458](https://github.com/farion1231/cc-switch/issues/7458)）に感謝します。
- Codex プロバイダを編集した後に API Key が消える件を報告してくださった @paiguFK さん（[#7433](https://github.com/farion1231/cc-switch/issues/7433)）に感謝します。
- ChatGPT アカウントを削除して再ログインした後に紐づけが宙に浮く件を報告してくださった @phjzs さん（[#7392](https://github.com/farion1231/cc-switch/issues/7392)）に感謝します。
- 説明のないツールが `null` を生成して 400 になる件を報告してくださった @Syuryuuki さん（[#7303](https://github.com/farion1231/cc-switch/issues/7303)）に感謝します。
- GitHub Copilot 下で auto mode の分類器が使えない件を報告してくださった @JoaquinHJ さん（[#5175](https://github.com/farion1231/cc-switch/issues/5175)）に感謝します。
- Grok 4.6 の推論強度が失われる件と GPT-5.6 の `max` が段階を下げられる件を報告してくださった @NorthDream-Y さんと @xiaodream551-a11y さん（[#7314](https://github.com/farion1231/cc-switch/issues/7314)、[#5367](https://github.com/farion1231/cc-switch/issues/5367)）、そして OpenAI プロトコルへルーティングすると `xhigh` などの推論強度が効かなくなる件を報告してくださった @bowendeng286-cmd さんと @icannotwait さん（[#6197](https://github.com/farion1231/cc-switch/issues/6197)、[#3389](https://github.com/farion1231/cc-switch/issues/3389)）に感謝します。
- Claude Desktop の Linux 対応を提案してくださった @xngch さん（[#4855](https://github.com/farion1231/cc-switch/issues/4855)）に感謝します。
- Skills のインストール失敗を報告してくださった @Morganwan90 さんと @CrazyFigure さん（[#6365](https://github.com/farion1231/cc-switch/issues/6365)、[#7013](https://github.com/farion1231/cc-switch/issues/7013)、[#7475](https://github.com/farion1231/cc-switch/issues/7475)）、そして ZIP のエントリ上限の緩和を要望してくださった @jambo200 さん（[#7513](https://github.com/farion1231/cc-switch/issues/7513)）に感謝します。
- WSL 下で OMO の統一設定が認識されない件を報告してくださった @liushilongpku さん（[#7363](https://github.com/farion1231/cc-switch/issues/7363)）に感謝します。
- バージョン検出が npm メタデータ全体をダウンロードし、しかもタイムアウトがない件を報告してくださった @netszzy さん（[#7339](https://github.com/farion1231/cc-switch/issues/7339)）に感謝します。
- リクエストログに出力速度を表示するよう提案してくださった @sberry007 さん（[#5936](https://github.com/farion1231/cc-switch/issues/5936)）に感謝します。
- 取得したモデルをそのまま OpenCode の設定へ追加できるよう提案してくださった @Zingsun さん（[#7423](https://github.com/farion1231/cc-switch/issues/7423)）に感謝します。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) からお使いのシステムに合ったビルドをダウンロードするか、公式サイト [ccswitch.io](https://ccswitch.io) から入手してください（ダウンロードは Cloudflare のエッジノード経由で配信され、GitHub への到達性に依存しません）。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                 | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                             |
| ---------------------------------------- | ------------------------------------------------ |
| `CC-Switch-v3.20.4-Windows.msi`          | **推奨** - MSI インストーラ、自動更新対応        |
| `CC-Switch-v3.20.4-Windows-Portable.zip` | ポータブル版、解凍してすぐ使用、レジストリ不使用 |

Windows ARM64 デバイスでは、ファイル名に `arm64` を含む成果物を選んでください。

#### macOS

| ファイル                         | 説明                                                 |
| -------------------------------- | ---------------------------------------------------- |
| `CC-Switch-v3.20.4-macOS.dmg`    | **推奨** - DMG インストーラ、Applications へドラッグ |
| `CC-Switch-v3.20.4-macOS.zip`    | 解凍後 Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.20.4-macOS.tar.gz` | Homebrew でのインストールと自動更新用                |

Homebrew でのインストール：

```bash
brew install --cask cc-switch
```

アップデート：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux の成果物は **x86_64** と **ARM64**（`aarch64`）の両アーキテクチャで提供されます。ファイル名のアーキテクチャ表記を、お使いのマシンの `uname -m` の出力に合わせて選んでください：

- `CC-Switch-v3.20.4-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.4-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を利用                              |
| その他 / 不明な場合                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

## [3.20.3] - 2026-09-11

> 主流のオープンソースモデルの公式 API は、いまやそのほとんどが OpenAI Responses 形式をネイティブにサポートしています。本リリースは Codex の Kimi の 2 プリセットも Chat Completions 変換から**ネイティブ Responses 直接接続**へ移しました——これで DeepSeek・Zhipu GLM・Qwen・MiniMax・Xiaomi MiMo・LongCat・Kimi といった主流オープンソースモデルの公式 Codex プリセットはすべてベンダーのエンドポイントへ直接接続し、Volcengine Doubao と Tencent Hunyuan と合わせて、形式変換のためにローカルルーティングを有効にする必要はなくなりました。お使いの Codex カードが以前に追加した Chat 形式のままなら、プリセットを追加し直すか、編集ページで「上流フォーマット」を Responses に変更すれば直接接続になります。残りはコントリビューター主導の正確性修正の一群です：空の `reasoning_content` プレースホルダーが Claude Code を空の Thought ブロックで埋め尽くすことはなくなり、Codex の長いタスクが進捗報告のひと言のあとで唐突に終わることはなくなり、Claude Desktop のモデルプローブが Responses 上流で「利用不可」と誤報することはなくなり、終了のたびに Claude のプロキシのリトライとタイムアウトを Codex / Gemini / Grok Build へ書き写していた書き潰しは止まり、ユニバーサルプロバイダの同期が子カードの設定を消すことはなくなりました。Codex 側では `model_provider` を省いたときのプロキシルーティング、Windows で増え続けるセッションの使用量、トレイでの管理対象アカウントの残量を補いました。プリセットと料金も一巡メンテナンスしました：アグリゲーターのカタログ刷新、千问AI平台 の改名と Qwen 3.8 への更新、MiniMax の既定 M3、DeepSeek V4 ファミリーの V4.1 Flash 段階への価格改定。**本リリースにデータベースマイグレーションは含まれません。**

### ハイライト：本リリースでできること

- **Codex で Kimi にネイティブ Responses で直接接続する**：Kimi オープンプラットフォームと Kimi For Coding の 2 プリセットが `openai_chat` から `openai_responses` へ変わり、Codex はベンダーの `/v1/responses` へ直接つながります。Responses→Chat 変換のためにローカルルーティングを有効にする必要はもうありません。これで DeepSeek・Zhipu GLM・Qwen・MiniMax・Xiaomi MiMo・LongCat・Kimi といった主流オープンソースモデルの公式 Codex プリセットはすべて直接接続になりました。Chat Completions しか提供しないエンドポイント（Baidu Qianfan、Tencent Token Plan、QwenCloud For Coding、StepFun、BaiLing、ModelScope と各アグリゲーター）は引き続きローカルルーティングで変換します。手元のカードが以前に追加した Chat 形式のまま（Kimi、そして前のリリースで切り替わった DeepSeek や GLM など）なら、プリセットを追加し直すか、編集ページで「上流フォーマット」を Responses に変更すれば直接接続になります。詳細はアップグレード時の注意を参照してください。
- **Claude Code が空の Thought ブロックで埋め尽くされなくなりました**（[#7227](https://github.com/farion1231/cc-switch/pull/7227)、[#5028](https://github.com/farion1231/cc-switch/issues/5028)・[#4404](https://github.com/farion1231/cc-switch/issues/4404) を修正）：GLM・Qwen・DeepSeek のように各 chunk に空の `reasoning_content` プレースホルダーを載せる上流でも、トークンごとに 1 行＋空の思考ブロックが並ぶことはなくなりました。
- **Codex の長いタスクが進捗報告のひと言のあとで唐突に終わらなくなりました**（[#7280](https://github.com/farion1231/cc-switch/pull/7280)、[#6529](https://github.com/farion1231/cc-switch/issues/6529) を修正）：Chat 上流を経由するとき、commentary と直後のツール呼び出しは同じ assistant メッセージにまとめられ、上流が早まって `stop` を返すことはなくなりました。
- **Claude Desktop が Responses 上流で「モデルは利用できません」と報告しなくなりました**（[#7287](https://github.com/farion1231/cc-switch/pull/7287)、[#7103](https://github.com/farion1231/cc-switch/issues/7103) を修正）：プローブの `max_tokens=1` は変換時に Responses API が許す最小値 16 へ切り上げられます。
- **終了後に Codex・Gemini・Grok Build のプロキシのリトライとタイムアウト設定が Claude のもので上書きされなくなりました**（[#7210](https://github.com/farion1231/cc-switch/pull/7210)、[#7204](https://github.com/farion1231/cc-switch/issues/7204) を修正）。
- **ユニバーサルプロバイダの同期が子カードの使用量スクリプト・共通設定のオプトアウト・並び順を消さなくなりました**（[#7212](https://github.com/farion1231/cc-switch/pull/7212)、[#7134](https://github.com/farion1231/cc-switch/issues/7134) を修正）。
- **`model_provider` を書いていない Codex カードも引き継ぎ時にローカルプロキシを経由します**（[#7263](https://github.com/farion1231/cc-switch/pull/7263)、[#6256](https://github.com/farion1231/cc-switch/issues/6256) を修正）。`api.openai.com` へこっそり直接つながることはなくなりました。
- **Windows で増え続ける Codex セッションの使用量を取りこぼさなくなりました**（[#7219](https://github.com/farion1231/cc-switch/pull/7219)、[#6060](https://github.com/farion1231/cc-switch/issues/6060) を修正）：mtime が動かないときはファイルサイズでも判定します。
- **管理対象 Codex カードに紐づいた ChatGPT アカウントの残量をトレイに表示します**（[#7267](https://github.com/farion1231/cc-switch/issues/7267) を修正）：複数アカウントを紐づけたときに名前だけになることはなくなりました。
- **Claude Fable の週次上限が見えます**：プロバイダカードとトレイのどちらも、使用量 API の新しい `limits[]` 配列を解析します。
- **Claude Code の Artifact ツールをワンクリックで無効化できます**：DeepSeek のようにツールスキーマを厳格に検証するゲートウェイが、リクエストのたびに 400 を返すことはなくなります。
- **DeepSeek 公式 Codex プリセットで画像を読めます**（[#7286](https://github.com/farion1231/cc-switch/pull/7286)、[#7283](https://github.com/farion1231/cc-switch/issues/7283) を修正）。`deepseek-flash` と V4 ファミリーは V4.1 Flash 段階で計上され、$0 や旧ピーク価格で記録されることはなくなりました。
- **千问AI平台 Token Plan をワンクリックで追加できます**（[#7183](https://github.com/farion1231/cc-switch/pull/7183)）。千问AI平台 は Qwen 3.8 へ、MiniMax の既定は M3 へ（[#7255](https://github.com/farion1231/cc-switch/pull/7255)）、アグリゲーターの Codex カタログも刷新されました。

---

### 利用ガイド

- **[プロバイダの追加](/ja/docs?section=providers&item=add)**：Codex のネイティブ Responses 直接接続と Chat ルーティング変換の違い、Claude のクイックトグル表（新しい「Artifact ツールを無効化」を含む）、そして「プリセット変更は新規プロバイダにのみ影響する」の意味。
- **[リクエストルーティング](/ja/docs?section=proxy&item=routing)**：引き継ぎモードでの設定の書き換えと復元——本リリースの Codex に `model_provider` がないときのルーティング修正はこの経路に乗ります。
- **[使用量統計](/ja/docs?section=proxy&item=usage)**：Codex のセッション解析と料金設定、本リリースのバイトカーソルと料金補填の基準。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

主流のオープンソースモデルの公式 API は、いまやそのほとんどが OpenAI Responses エンドポイントをネイティブに提供しており、Codex はもとより Responses を唯一のネイティブプロトコルとしています。これまで CC Switch は、これらのモデルの Codex プリセットを 2 つの形に分けていました：ベンダーのエンドポイントが Responses をネイティブに対応するものは直接接続、Chat Completions しか提供しないものはローカルプロキシが Codex の Responses リクエストを Chat へ変換し、ストリーミングレスポンスを戻す形です。変換経路も使えますが、翻訳が 1 層増えれば誤りの起きる場所も 1 つ増えます——本リリースが修正した [#7280](https://github.com/farion1231/cc-switch/pull/7280) はまさにこの種の変換欠陥です。Kimi オープンプラットフォームと Kimi For Coding のエンドポイントはいまやどちらも `/v1/responses` をネイティブに提供し、公式の Codex 接続ガイドも `wire_api = "responses"` を要求しているため、この 2 プリセットはネイティブ Responses 直接接続に変わりました。これで DeepSeek・Zhipu GLM・Qwen（千问AI平台 / QwenCloud）・MiniMax・Xiaomi MiMo・LongCat・Kimi といった主流オープンソースモデルの公式 Codex プリセットは、Volcengine Doubao と Tencent Hunyuan と合わせて、すべてベンダーのエンドポイントへ直接接続します。Chat Completions しか提供しないエンドポイント（Baidu Qianfan、Tencent Token Plan、QwenCloud For Coding、StepFun、BaiLing、ModelScope と各アグリゲーター）は引き続きローカルルーティングで変換し、マニュアルの「Chat のみ」の例もこれらのプロバイダを名指しする形に変わりました。

その他はコントリビューター主導の正確性修正の一群で、数か月開いたままだった issue をいくつも閉じました。プロキシ側：各 chunk に空の `reasoning_content` プレースホルダーを残す OpenAI 互換上流が Claude Code を空の Thought ブロックで埋め尽くし、トークンごとに改行させることはなくなりました。Codex の Responses→Chat 変換器は commentary メッセージと直後のツール呼び出しを 2 つの assistant メッセージに割らなくなりました——これが長いタスクを進捗報告のひと言で終わらせていた原因です。Claude Desktop の 1 トークンのモデルプローブは Responses API の最小値へ切り上げられ、マッピング先のモデルが「利用不可」と報告されることはなくなりました。Codex ルーティング下の画像生成には、貼り付けられた完全エンドポイント・大文字小文字混在の接尾辞・ストリーミング使用量の 3 点を補いました。データ整合性の問題も 2 件閉じました：正常終了のたびに Claude のリトライとタイムアウト設定が Codex・Gemini・Grok Build のプロキシ行へ書き写されていた問題と、ユニバーサルプロバイダの同期が子カードの使用量スクリプト・共通設定のオプトアウト・エンドポイント自動選択を消し、カードを一覧の最下部へ押しやっていた問題です。Codex 側：カードが `model_provider` を省いているとき、引き継ぎがプロキシアドレスを尊重するようになりました。使用量インポートは永続化したバイトカーソルによって Windows NTFS 上で増え続ける rollout を認識します。トレイは管理対象 Codex カードに紐づいた ChatGPT アカウントの残量を表示します。Claude Fable の週次上限がカードとトレイに現れます。Claude プロバイダエディタには、Claude Code の Artifact ツールスキーマを受け付けないゲートウェイ向けに「Artifact ツールを無効化」クイックトグルが加わりました。

プリセット側：アグリゲーターの Codex プリセットは現在のカタログへ刷新され、DashScope/Bailian は 千问AI平台 へ改名して Qwen 3.8 へ上がり（[#7183](https://github.com/farion1231/cc-switch/pull/7183)）、MiniMax の既定は M3 へ移り（[#7255](https://github.com/farion1231/cc-switch/pull/7255)）、内蔵の DeepSeek Codex カタログは視覚対応の `deepseek-flash` をミラーし（[#7286](https://github.com/farion1231/cc-switch/pull/7286)）、DeepSeek V4 ファミリーは V4.1 Flash 段階へ価格改定されました。本リリースはデータベーススキーマを変更しません。

**リリース日**：2026-09-11

**変更規模**：22 commits | 62 files changed | +3,458 / -802 lines

---

### 新機能

#### Claude プロバイダエディタに「Artifact ツールを無効化」クイックトグルを追加

一部のサードパーティ Anthropic 互換ゲートウェイ（DeepSeek もその 1 つ）は、ツールの JSON Schema を厳格な正規表現バリデータで検査し、Claude Code の Artifact ツールが `str_replace` データベース機能の展開後に発する Unicode プロパティエスケープ（`\p{Cc}`、`\p{Cf}` など）を受け付けません——以後はリクエストのたびに 400 `Invalid schema for function 'Artifact'` となり、選択したモデルとは無関係です。Claude のクイックトグルの隣に 6 つ目のチェックボックスが加わり、プロバイダに `env.CLAUDE_CODE_DISABLE_ARTIFACT="1"` を設定して Artifact ツールを tools 配列から丸ごと除外します。チェックを外すと、他のトグルと同じようにそのキーを削除します。4 言語の文言とマニュアル（zh/en/ja）のトグル表も同期済みです。

#### Claude Fable の週次上限がプロバイダカードとトレイに現れます

Claude OAuth 使用量 API は、モデル単位の週次上限をトップレベルの `limits[]` 配列（`kind: "weekly_scoped"`、`scope.model.display_name` と `percent` つき）に載せるようになり、独立したトップレベルのウィンドウではなくなりました。パーサーは旧来のウィンドウしか読んでいなかったため、Fable の上限は一度も表示されていませんでした。`limits[]` は `seven_day_fable`・`seven_day_opus`・`seven_day_sonnet` へ解析されるようになりました——scoped 行は同名の旧ウィンドウを上書きし、重複と不正な行はスキップし、旧ウィンドウ・追加使用量・未知のウィンドウはいずれも保持します。トレイは Fable に独立したラベル群を与え、週次 max の値に混ぜません。4 言語に「Fable」ラベルを追加しました。

#### 新しいプリセット

千问AI平台 Token Plan（[#7183](https://github.com/farion1231/cc-switch/pull/7183)）が Claude Code・Claude Desktop・Codex・Hermes・OpenClaw・OpenCode・Pi の 7 アプリのプリセットライブラリに加わりました。下記の改名と同じ回です。既存のプロバイダは影響を受けません。

#### `deepseek-flash` と `deepseek-v4-flash-vision-exp` の料金行

`deepseek-flash` は DeepSeek が現在推奨する唯一の id で、`deepseek-v4-flash-vision-exp` は公式インストールスクリプトが 1.2.0 以前に書き込んでいた旧来の視覚モデル名です。どちらも V4.1 Flash が提供し、その 100 万トークンあたり $0.30/$1.20、キャッシュ読み取り $0.006 で計上されます。これまでどちらにも行がなく、`LIKE '{id}-%'` のプレフィックスフォールバックはより長い id にしか一致しないため、この 2 つの id のリクエストはすべて $0 で計上されていました。

---

### 変更

#### Kimi の Codex プリセットがネイティブ Responses 直接接続に変わりました

Kimi オープンプラットフォーム（`api.moonshot.cn/v1`）と Kimi For Coding（`api.kimi.com/coding/v1`）はいまやどちらも `/v1/responses` をネイティブに提供し、公式の Codex 接続ガイドは `wire_api = "responses"` を要求しているため、2 つのプリセットは `openai_chat`（ローカルプロキシが Responses→Chat 変換を行い、ルーティング引き継ぎが必須）から `openai_responses`（Codex が直接接続）へ変わりました。両エンドポイントとも実キーを使い、Codex 0.153.4 の完全なリクエスト形状（`reasoning.encrypted_content`、`reasoning.summary`、ホスト型 web_search、リプレイされる reasoning 項目）で実測し、`codex exec` でエンドツーエンドのツールループも通しました。`kimi-k3` がオープンプラットフォームの既定モデルかつカタログの先頭行になり、`kimi-k2.7-code` は 2 行目として残ります。Chat 変換にしか意味のない `codexChatReasoning` は両プリセットから外れ、Kimi For Coding の `promptCacheRouting` も外れました——ネイティブ経路では Codex 自身が `prompt_cache_key` を送ります。Kimi の各行は `supportsParallelToolCalls` を宣言し、公式の Kimi Code `models.json` と揃います。reasoning の既定値は宣言しません。`config.toml` の `model_reasoning_effort` がカタログの既定値より優先され、後者は `/model` セレクタを示すだけだからです。マニュアル（zh/en/ja）の「Chat のみ」の例は、いまも Chat ルーティングを通るプロバイダを名指しする形に変わり、「Kimi Code は `codex-cli` の user agent を受け付けない」という古い記述も訂正しました。バックエンドの変更はありません。

#### アグリゲーターの Codex プリセットを現在のカタログへ刷新

SiliconFlow（.cn）は既定が `deepseek-ai/DeepSeek-V4-Flash`（1M ウィンドウ、high/max 段階、明示的な `enable_thinking`/`reasoning_effort` の取り決め）に変わりました。国内サイトの MiniMax M2.5 が提供終了になったためです。Atlas Cloud は `zai-org/glm-5.2`——その Coding Plan に含まれる最新の GLM（1M ウィンドウ）——へ。Novita は `zai-org/glm-5.3`（1M、テキスト専用）へ。NVIDIA NIM は `moonshotai/kimi-k3`（1M、テキスト＋画像。NIM は `reasoning_effort` の low/high/max を受け付け、フィールドを省略すると max 扱いになるため、プリセットは `config.toml` と揃うよう high を明示的に固定します）へ。OpenCode Go の GLM/Kimi エントリも更新され——`glm-5.3`（新しい既定）、`glm-5.3-flash`、`kimi-k3` が `glm-5.2`・`glm-5.1`・`kimi-k2.7-code` を置き換え、ウィンドウ・モダリティ・段階は models.dev をミラーし、DeepSeek V4 Pro/Flash と MiMo V2.5 Pro の行は残ります。新モデルの思考/段階の取り決めをプラットフォームが文書化していない場合（Atlas Cloud、Novita）、プリセットは明示的な空のオーバーライドを持ち、バックエンドはモデル名からベンダーネイティブの思考フィールドを注入しなくなります。

#### DashScope/Bailian プリセットを 千问AI平台 へ改名し Qwen 3.8 へ更新（[#7183](https://github.com/farion1231/cc-switch/pull/7183)）

国内の Bailian プリセットは 千问AI平台 へ改名し、専用アイコンを添え、コンソールと API キーのリンクは `platform.qianwenai.com` へ移りました。Qwen シリーズは Claude Code・Claude Desktop・Codex・Hermes・OpenClaw・OpenCode・Pi の 7 か所で 3.8 世代へ上がり——Opus/Sonnet/Haiku の役割にはそれぞれ `qwen3.8-max` / `qwen3.7-plus` / `qwen3.8-flash` が対応し、公式の 983,616 トークンウィンドウを一貫して使います。国内の `Bailian For Coding` プリセット（Claude Code、Claude Desktop、Hermes）は `千问AI平台 Coding Plan` へ改名し、エンドポイントは変わりません。OpenClaw/OpenCode/Pi のモデルメタデータは公式クライアントのドキュメントに合わせました。国際版の QwenCloud プリセットは名称を保ったまま専用アイコンへ差し替え、従量課金プリセットは Qwen 3.8 へ上がり、Token Plan プリセットもそれに揃い（Codex と Hermes はもともと 3.8 の行を持っていました）、QwenCloud For Coding は `qwen3.7-plus`・`qwen3-coder-plus` と `coding-intl` エンドポイントを保ちます。エンドポイントの例外は 1 か所だけです：Pi の QwenCloud Token Plan が `/apps/anthropic`（Anthropic Messages）から `/compatible-mode/v1`（OpenAI Chat Completions）へ切り替わりました。Hermes と OpenClaw の Token Plan は引き続き Anthropic のアドレスのままです。

#### MiniMax プリセットの既定が M3 に、期限切れの特典を削除（[#7255](https://github.com/farion1231/cc-switch/pull/7255)、[#7254](https://github.com/farion1231/cc-switch/issues/7254) を修正）

公式の MiniMax と MiniMax (en) プリセットは、7 つのプリセットファイルすべてで `MiniMax-M3` を既定にします——Claude Code は 1M コンテキストを宣言し（`MiniMax-M3[1M]` に公式の `CLAUDE_CODE_AUTO_COMPACT_WINDOW=1000000` を添えます）、Claude Desktop は 1M 対応を有効にし、OpenClaw/OpenCode/Pi のメタデータは 1,000,000 トークンのコンテキスト、131,072 トークンの出力予算、画像入力と推論対応を持ちます。期限切れの Coding Plan プロモーションは、すべてのプリセットと 4 言語の文言から削除しました。既存の設定とサードパーティの既定値は変わりません。

#### DouBaoSeed プリセットを Volcengine Doubao へ改名

7 つのアプリのプリセットファイルで表示名をローカライズしました：zh/zh-TW は「火山 豆包AI」、en/ja は「Volcengine Doubao」です。Qiniu/Compshare の慣例に倣い、トップレベルの名前はラテン文字のフォールバックを保つため、中国語でも英語でも検索できます。OpenCode と Pi がクライアントの設定ファイルへ書き込む `settingsConfig.name` も同時に改名しましたが、ASCII の形（`Volcengine Doubao`）を保ちます。live 設定内の識別子は意図的に触れていません：Codex TOML のプロバイダ名、Hermes のノードキー `doubao_seed`、Pi のプロバイダキー、OpenClaw のモデル参照の接頭辞、プロモーションキー、アイコンです。

#### DeepSeek V4 ファミリーを V4.1 Flash 段階へ価格改定

DeepSeek は V4 Flash を提供終了し、2026-09-14 12:00（北京時間）から V4 Pro のリクエストを V4.1 Flash へルーティングして Flash 価格で課金すると発表しました。本リリースはこの切り替えを前倒しで実施します。`deepseek-v4-flash`・`deepseek-v4-flash-0731`・`deepseek-v4-pro` は $0.30/$1.20、キャッシュ読み取り $0.006 へ変わります。修復エントリは前の段階のピーク値のままの行だけを訂正し、2026-08-16 のピーク/オフピーク行の後ろに連なるため、古いデータベースは段階を追って追いつきます。`deepseek-chat` と `deepseek-reasoner` は権威ある情報源がないため手を付けません。`deepseek-v4-pro` は同時にテキスト専用の確認済みリストからも外れます——いまは視覚対応のモデルに着地するため、画像のサニタイズはこのモデルに対して fail-open します。

#### Claude の「すべての役割に適用」がフォームの順序で値を取ります

1 つのモデル名を Claude のモデルマッピングの全役割へワンクリックで写すボタンは、これまで `ANTHROPIC_MODEL` を先に取っていました。いまはパネルの上から下へ（Sonnet、Opus、Fable、Haiku、サブエージェント）読み、既定モデルは最後のフォールバックとしてのみ使います。

#### Atlas Cloud はスポンサーではなくなりました

スポンサーの識別は、README 4 言語のスポンサー表、バナー、`isPartner`/`partnerPromotionKey` のフラグ、プロモーション文言から削除しました。7 つのアプリのプリセットそのものは残り、スポンサーグループから非スポンサーグループへ移り、エンドポイント・モデル・アイコンは変わりません。

---

### 修正

#### 空の `reasoning_content` プレースホルダーが Claude Code を空の Thought ブロックで埋め尽くさなくなりました

一部の OpenAI 互換上流（GLM、Qwen、ModelScope/DashScope 経由の DeepSeek-V4-Pro、Bailian、JD Cloud……）は、フィールドを省略する代わりに各コンテンツ chunk に `reasoning_content: ""` のプレースホルダーを残します。OpenAI Chat→Anthropic SSE 変換器の reasoning 分岐はフィールドの有無しか見ておらず、しかもコンテンツ分岐と「現在開いているブロック」の状態を共有していたため、コンテンツ chunk のたびに開いていたテキストブロックを閉じ、空の thinking ブロックを開き、またテキストブロックを開き直していました——N 個のコンテンツ chunk が 2N 個のコンテンツブロックになり、その半分は空の thinking ブロックです。Claude Code はこれをトークンごとに 1 行、加えて数十個の空の Thought ブロックとして描画し、セッションの JSONL も同じだけ膨らんでいました。空の reasoning は分岐に入る前に除外されるようになり、コンテンツ分岐と非ストリーミング変換器がすでに持っていたガードと揃いました。2 つのリグレッションテストが、プレースホルダー形状と本物の推論の双方でブロックのインデックス・種別・順序を固定します。（[#7227](https://github.com/farion1231/cc-switch/pull/7227)、[#5028](https://github.com/farion1231/cc-switch/issues/5028)・[#4404](https://github.com/farion1231/cc-switch/issues/4404) を修正。[#4869](https://github.com/farion1231/cc-switch/pull/4869)・[#6421](https://github.com/farion1231/cc-switch/pull/6421)・[#6576](https://github.com/farion1231/cc-switch/pull/6576) を置き換え）

#### Codex の長いタスクが Chat 上流で進捗報告のひと言のあとに止まらなくなりました

Codex の Responses→Chat Completions 変換器は、同じモデルターンの中で commentary メッセージの直後に `function_call` 項目が来ると、連続する 2 つの assistant メッセージを出力していました。Chat 上流はテキストだけのメッセージを完全な 1 ターンとみなし、期待されるツール呼び出しの前に `finish_reason=stop` を返していました。保留中のツール呼び出しは、まだ `tool_calls` を持たない直隣の assistant メッセージへまとめられるようになり、保留中の reasoning は並列呼び出しで重複しないようセグメント単位で付加され、その他の境界形状（user/tool の境界、直前のツール呼び出しのまとまり、メディアのフラッシュ）は引き続き新しいメッセージの経路を通ります。まとめた後に reasoning を持たない呼び出しには、従来どおりプレースホルダーの補填を行います。（[#7280](https://github.com/farion1231/cc-switch/pull/7280)、[#6529](https://github.com/farion1231/cc-switch/issues/6529) を修正。[#6530](https://github.com/farion1231/cc-switch/pull/6530)・[#5895](https://github.com/farion1231/cc-switch/pull/5895) を置き換え。[#5860](https://github.com/farion1231/cc-switch/issues/5860) でも報告）

#### Claude Desktop のモデルプローブが Responses 上流で失敗しなくなりました

Responses API は 16 未満の `max_output_tokens` を受け付けませんが、Anthropic クライアントはごく小さなプローブ予算を正当に送ります——Claude Desktop のモデル可用性プローブは `max_tokens=1` を使います——Anthropic→Responses 変換はこの値をそのまま写していたため、厳格な上流は 400 を返し、Claude Desktop はローカルルーティング下でマッピング先のモデルを利用不可と報告していました。1 から 15 は変換時に 16 へ切り上げられます。16 以上、0、非整数はパススルーの意味を保ち、通常のセッションリクエストは 1 バイトも変わらず、Codex OAuth 経路は引き続きその後で `max_output_tokens` を剥がします。（[#7287](https://github.com/farion1231/cc-switch/pull/7287)、[#7103](https://github.com/farion1231/cc-switch/issues/7103) を修正）

#### Codex ルーティング下の画像生成：貼り付けられた完全エンドポイント、大文字小文字混在の接尾辞、ストリーミング使用量

`/images/edits` ルートと、Images/Responses/Compact/Chat が共有する接尾辞テーブルは v3.20.2 ですでに出荷済みで、今回はその周りの 3 つの隙間を埋めます。Base URL が完全な `/chat/completions` または `/responses` エンドポイントとして貼り付けられ、「完全 URL」スイッチがオフのとき、Images と Alpha Search の兄弟エンドポイントは Chat 経路がすでに持っていた許容と同じやり方で導出されるようになり、独立したリクエストを `…/chat/completions/images/generations` へ送ることはなくなりました。接尾辞の認識と兄弟の書き換えは大文字小文字を区別せず（`/v1/Images/Edits/`、`/v1/Responses/Compact/`）、元の URL の接頭辞・パーセントエンコーディング・クエリ文字列を保ちます。ストリーミングの Images 使用量は `image_generation.completed` イベントのトップレベル `usage` から解析し（usage を持たない `partial_image` イベントは読み飛ばします）、その後 Chat Completions のストリームパーサーへフォールバックするため、ストリーミングの画像生成が 0 トークンとして記録されることはなくなりました。（[#7177](https://github.com/farion1231/cc-switch/pull/7177)、[#7036](https://github.com/farion1231/cc-switch/pull/7036) の後続）

#### 終了とポート割り当てがアプリ単位のプロキシ設定を上書きしなくなりました

正常終了時、プロキシの復元経路は、とうに退役した `live_takeover_active` フラグを消すために旧来のグローバルプロキシ設定ライターを呼んでいました。このライターは Claude の行を読み、WHERE 句のない UPDATE を走らせるため、シャットダウンのたびに Claude の `max_retries` と 3 つのタイムアウトフィールドを Codex・Gemini・Grok Build の行へ書き写していました——しかもこの UPDATE はそのフラグをそもそも載せておらず、この手順には書き潰す以外の効果が何もありませんでした。一時リッスンポートの経路も、プロキシ起動のたびに同じことをしていました。死んだ書き戻しは削除し（live 設定の復元、バックアップの掃除、ヘルスのリセットは変わりません）、解決した一時ポートは共有のリッスン/ログ列しか触らないグローバル設定インターフェース経由で永続化するようにしました。2 つのリグレッションテストが 4 つのアプリにそれぞれ異なる設定を与え、両方の経路でそれらが保たれることを表明します。（[#7210](https://github.com/farion1231/cc-switch/pull/7210)、[#7204](https://github.com/farion1231/cc-switch/issues/7204) を修正）

#### ユニバーサルプロバイダの同期が子カードの設定と位置を保ちます

ユニバーサルプロバイダを同期すると、その Claude/Codex/Gemini の子プロバイダが再生成されます。子カードの `settings_config` は既存の行とマージされていましたが、`meta`・`created_at`・`sort_index` は生成されたオブジェクトから取られており、ユニバーサルプロバイダは UI から来るときにこれらを一切持ちません——UPDATE は子カードの使用量スクリプト、共通設定のオプトアウト、エンドポイント自動選択といったアプリ単位の設定を `{}` へ消し、ソートインデックスを NULL にするため、カードは削除して作り直したかのように一覧の最下部へ落ちていました。既存の子カードはこの 3 つのフィールドを保つようになりました。名前・Base URL・キー・モデル・ウェブサイト・備考は引き続きユニバーサルプロバイダが駆動し、初回作成時は親のメタデータを継承したままです。（[#7212](https://github.com/farion1231/cc-switch/pull/7212)、[#7134](https://github.com/farion1231/cc-switch/issues/7134) を修正）

#### `model_provider` を省いた Codex カードが引き継ぎ時にプロキシアドレスを尊重します

Codex カードの TOML に `model_provider` がないとき、Codex は組み込みの `openai` プロバイダへフォールバックしますが、引き継ぎはプロキシアドレスを Codex がまったく読まないトップレベルの `base_url` に書いていたため、リクエストはローカルプロキシを迂回して `api.openai.com` へ直接向かっていました。欠けているセレクタは組み込みの `openai` プロバイダとみなされるようになり、プロキシアドレスは `openai_base_url` へ書かれます。既存の legacy-reroute マイグレーションがそれを `PROXY_MANAGED` bearer を持つ `cc-switch` カスタムプロバイダテーブルへ変えます——他のすべてのサードパーティ引き継ぎと同じ形です。明示的なプロバイダ選択は変わりません。（[#7263](https://github.com/farion1231/cc-switch/pull/7263)、[#6256](https://github.com/farion1231/cc-switch/issues/6256) を修正、[#7217](https://github.com/farion1231/cc-switch/issues/7217) 関連）

#### Codex の使用量インポートが Windows で増え続ける rollout を認識します

Codex はセッションの間ずっと rollout の追記ハンドルを開いたままにするため、Windows NTFS ではファイルが増えても mtime が動かず、mtime だけのゲートは増え続ける rollout を永遠にスキップしていました。観測したバイト長は既存の `session_log_sync.last_byte_offset` 列（Codex の行）に保存されるようになり、mtime とサイズの両方が変わらないときだけスキップします。パーサーは改行でレコードを手動に分割し、不完全な末尾レコードは次の回で再試行して行カーソルを進めません。後続の修正は、不完全な末尾のバイトも観測済みとして数えます：これまでは完全に消費したレコードだけを永続化した長さに数えていたため、末尾がレコードの途中や空白で終わる rollout（クラッシュして resume されなかったセッション）は常にファイルより短く見え、同期のたびに全量を再解析していました——行カーソルは引き続き不完全なレコードの手前で止まるため、ファイルが増えればすぐ再試行され、変わっていないファイルは mtime＋サイズのゲートでスキップされます。（[#7219](https://github.com/farion1231/cc-switch/pull/7219)、[#6060](https://github.com/farion1231/cc-switch/issues/6060) を修正。ほかに後続のコミットが 1 つ）

#### トレイが管理対象 Codex カードに紐づいた ChatGPT アカウントの残量を表示します

[#6537](https://github.com/farion1231/cc-switch/pull/6537) 以降、トレイは管理対象 ChatGPT アカウントに紐づいた Codex 公式カードの使用量サフィックスを意図的に外していました。Codex CLI の現在のログイン（まず macOS Keychain、次に `auth.json`）が供給するアプリ全体のサブスクリプションキャッシュしか持たず、複数アカウントを紐づけた後ではアカウント単位の残量を安全に表せなかったからです。プロバイダカードは紐づいたアカウントを照会していましたが、その結果はトレイに届かず、複数の ChatGPT ログインを持つユーザーには残量のない `Codex · <名称>` だけが見えていました。使用量キャッシュにアカウントをキーとする Codex OAuth スナップショット表が加わり、残量の照会はそこへ書き抜けます——転送エラーは直前の良いスナップショットを保ち、認証/HTTP の失敗はそれを置き換えるため、トレイは古い残量を出す代わりに無効な残量を隠します——書き込みのたびにトレイの更新を 1 回予約します。更新と表示は 1 つの `TrayUsageSource` の判定を共有します：管理対象 Codex カードは紐づいたアカウントのスナップショットだけを読み（プロバイダ単位や CLI のスナップショットへ決してフォールバックしません）、使用量トグルが保存されていなければ既定で有効とみなし（プロバイダカードと揃えます）、紐づけを持つ固定の公式カードも管理対象の経路を通ります。紐づけ直すと即座に新しいアカウントのスナップショットへ切り替わり、前のアカウントの遅れて届いた応答がラベルを上書きすることはありません。（[#7267](https://github.com/farion1231/cc-switch/issues/7267) を修正）

#### DeepSeek の Codex カタログが視覚対応の `deepseek-flash` をミラーします

内蔵の DeepSeek 公式 Codex カタログはベンダー現行の `models.json`（slug `deepseek-flash`、画像入力モダリティ、`supports_image_detail_original`）へ刷新され、`deepseek-v4-flash` はテキスト専用の確認済みリストから外れます：DeepSeek はこの旧 id をいまも受け付け、視覚対応の V4.1 Flash へルーティングするため、プロキシのメディアサニタイザーと生成される Codex カタログはこの id に対して fail-open するようになり、画像を `[Unsupported Image]` に置き換えたり、Codex から画像入力を隠したりしません。（[#7286](https://github.com/farion1231/cc-switch/pull/7286)、[#7283](https://github.com/farion1231/cc-switch/issues/7283) を修正）

#### サードパーティ Token Plan の DeepSeek V4 行がテキスト専用を明示的に宣言します

公式エンドポイントが `deepseek-v4-flash` を視覚モデルへルーティングした後、この id はどこでも fail-open しますが、Baidu Qianfan と Tencent Token Plan はいまもテキスト専用の V4 デプロイをホストしています——Qianfan の Coding Plan ドキュメントは画像入力が 400 を返すと明記し、Tencent の 2026-09-10 のプラン一覧は V4 しか挙げていません。これらの Codex プリセット行（flash と pro の 2 系統、`-0731`/`-0813`/`-202605`/`-202606` を含む）は、レジストリに頼る代わりに `inputModalities: ["text"]` を明示的に宣言するようになりました。プリセットのテストは同時に、公式 DeepSeek プリセットが宣言しないまま（fail-open）であることも固定します。（[#7283](https://github.com/farion1231/cc-switch/issues/7283) の後続）

---

### アップグレード時の注意

#### 本リリースにデータベースマイグレーションは含まれません

スキーマバージョンは 18 のままです。Codex のバイトカーソルは既存の `session_log_sync.last_byte_offset` 列を再利用します。

#### アップグレード後に Codex の rollout は一度だけ再解析されます

Codex の行にはまだ保存されたバイト長がないため、最初の同期パスはすべてのプラットフォームで各 rollout を読み直します（CPU のみ。インポート済みのイベントは行オフセットでスキップされるため二重に数えられることはありません）。以後のパスは変わっていないファイルをスキップします。

#### すでに上書きされたアプリ単位のプロキシ設定は自動では復元されません

[#7210](https://github.com/farion1231/cc-switch/pull/7210) は書き潰しを止めましたが、以前のシャットダウンが Claude から Codex・Gemini・Grok Build へ書き写したリトライ/タイムアウトの値を取り戻すことはできません——プロキシ設定で一度確認し、ご自身の設定と食い違うものは戻してください。

#### ユニバーサル同期は今後子カードの設定を保ちます

以前の同期がすでに消してしまった設定（使用量スクリプト、共通設定のオプトアウト、エンドポイント自動選択、並び順の位置）は、一度入れ直す必要があります。

#### `model_provider` を書いていない Codex カードは引き継ぎ時にローカルプロキシを経由します

[#7263](https://github.com/farion1231/cc-switch/pull/7263) 以降、この種のカードが `api.openai.com` へこっそり直接つながることはなくなり、他のサードパーティ引き継ぎと揃います。

#### プリセット変更は新規作成のプロバイダにのみ影響します

既存カードは作成時のスナップショットを保持します。本リリースで該当するのは：Kimi の 2 つの Codex プリセット——既存の Kimi カードは依然として `openai_chat` で、ルーティング経由で引き続き使えます。直接接続したい場合はカードの上流フォーマットを Responses に変更するか、プリセットを再インポートしてください（Kimi オープンプラットフォームの Tier 0 キーは 3 リクエスト/分に制限され、複数リクエストのツールループを回しきれない点に注意）。そのほか、アグリゲーターの Codex カタログ、千问AI平台 の改名と Qwen 3.8（Pi の QwenCloud Token Plan のプロトコル切り替えを含む）、MiniMax M3 の既定値、Volcengine Doubao の表示名、そして Qianfan/Tencent Token Plan の DeepSeek 行のテキスト専用宣言（これらのプリセット上の既存カードは、引き続きエラー時に画像を剥がして再試行するか、プリセットを再インポートしてください）。

#### Codex のカタログ系修正は次回のプロバイダ切り替え時に有効になります

カタログファイルは切り替え時に再生成されます：本リリースでは DeepSeek 公式カタログの `deepseek-flash` 視覚エントリ（[#7286](https://github.com/farion1231/cc-switch/pull/7286)）です。DeepSeek のカードで一度切り替えて戻してください。

#### 料金

`deepseek-flash` と `deepseek-v4-flash-vision-exp` は新しいシード行のため、起動時の補填がこれらの id で以前 $0 として記録された履歴リクエストに価格を付けます。`deepseek-v4-flash` / `-0731` / `-pro` の修復は、シードのピーク段階の値（0.44/1.32/0.014 と 1.32/3.96/0.044）のままの行だけを訂正します。カスタマイズ済みの行は触らず、過去のコストは再計算*しません*。V4 Pro の調整は DeepSeek の 2026-09-14 の切り替えより先に着地するため、それ以前の V4 Pro リクエストは Flash 価格で計上されます。`deepseek-chat` と `deepseek-reasoner` は元の値のままです。

#### Anthropic クライアントが Responses 上流へ `max_tokens` 1–15 で探るとき 16 を送るようになりました

設定は不要です。

#### Chat 上流の Codex カードはアップグレード後に一度だけプレフィックスキャッシュを外します

[#7280](https://github.com/farion1231/cc-switch/pull/7280) でまとめられた commentary ＋ツール呼び出しメッセージによって、リクエストのバイト列が一度だけ変わります。その後は形がターンごとに安定します。

#### 管理対象 Codex カードは既定でトレイに残量を表示します

使用量トグルを保存したことがなければ既定で表示し、プロバイダカードと揃います。カードの使用量トグルをオフにすれば隠せます。

---

### リスク通知

#### 継続してお伝えしている注意事項

**xAI Grok OAuth サインイン**：公式 Grok CLI の公開 OAuth クライアント識別情報を再利用しており、利用によってアカウントの制限や停止につながる恐れがあります——詳細は [v3.18.0 release notes](/ja/changelog/3.18.0#リスク通知) を参照してください。

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**SuperGrok の残量照会**：プロバイダカードの残量表示は grok.com の非公開の課金エンドポイントに依存しており、xAI がインターフェースを変更すると機能しなくなる可能性があります——詳細は [v3.19.0 release notes](/ja/changelog/3.19.0#リスク通知) を参照してください。

**サードパーティプロバイダへのルーティング**：CC Switch のローカルプロキシで Codex・Claude Desktop・Grok Build のリクエストを変換してサードパーティのプロバイダへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダごとに異なります。利用前に対象プロバイダの利用規約をお読みください。

上記の機能を有効にした時点で、ユーザーは関連するリスクを自ら引き受けることになります。CC Switch は、これらの機能の利用に起因するアカウントの制限・警告・サービス停止について、一切の責任を負いません。

---

### 謝辞

本リリースの 22 コミットのうち 11 は 8 名の外部コントリビューターによるものです。

#### コード貢献

- @gongzhenhu さんに感謝します：空の `reasoning_content` プレースホルダーの除外（[#7227](https://github.com/farion1231/cc-switch/pull/7227)、[#5028](https://github.com/farion1231/cc-switch/issues/5028)・[#4404](https://github.com/farion1231/cc-switch/issues/4404) を修正）、初コントリビューションです。同じ問題には @AdJIa さん（[#4869](https://github.com/farion1231/cc-switch/pull/4869)）、@U1traTC さん（[#6421](https://github.com/farion1231/cc-switch/pull/6421)）、@Hypocrite000 さん（[#6576](https://github.com/farion1231/cc-switch/pull/6576)）もそれぞれより早く修正を提案していました。
- @fszcd さんに感謝します：Codex の commentary とツール呼び出しの統合（[#7280](https://github.com/farion1231/cc-switch/pull/7280)、[#6529](https://github.com/farion1231/cc-switch/issues/6529) を修正）、初コントリビューションです。@BigStrongSun さんはこの問題をご自身で報告し [#6530](https://github.com/farion1231/cc-switch/pull/6530) で修正を提出され、@xu-xiang さんも [#5895](https://github.com/farion1231/cc-switch/pull/5895) で試みられていました。
- @SailingLoong さんに感謝します：Claude Desktop のプローブの `max_tokens` を 16 へ切り上げる修正（[#7287](https://github.com/farion1231/cc-switch/pull/7287)、[#7103](https://github.com/farion1231/cc-switch/issues/7103) を修正）と DeepSeek の視覚カタログのミラー（[#7286](https://github.com/farion1231/cc-switch/pull/7286)、[#7283](https://github.com/farion1231/cc-switch/issues/7283) を修正）。プローブの切り上げについては @John1Tang さんも [#7126](https://github.com/farion1231/cc-switch/pull/7126) でより早く修正を提案されていました。
- @Komikawayi さんに感謝します：修正 3 件——終了時にアプリ単位のプロキシ設定を書き潰す問題（[#7210](https://github.com/farion1231/cc-switch/pull/7210)、[#7204](https://github.com/farion1231/cc-switch/issues/7204) を修正）、ユニバーサルプロバイダの同期での子カードのメタデータ保持（[#7212](https://github.com/farion1231/cc-switch/pull/7212)、[#7134](https://github.com/farion1231/cc-switch/issues/7134) を修正）、Codex に `model_provider` がないときのプロキシアドレスの尊重（[#7263](https://github.com/farion1231/cc-switch/pull/7263)、[#6256](https://github.com/farion1231/cc-switch/issues/6256) を修正）。
- @woniuxiaoshu さんに感謝します：Codex 使用量の永続バイトカーソル（[#7219](https://github.com/farion1231/cc-switch/pull/7219)、[#6060](https://github.com/farion1231/cc-switch/issues/6060) を修正）、初コントリビューションです。同じ問題には @LimiChan-2026 さん（[#6080](https://github.com/farion1231/cc-switch/pull/6080)、#6060 の報告者でもあります）、@woshimaxfive さん（[#6027](https://github.com/farion1231/cc-switch/pull/6027)、[#6023](https://github.com/farion1231/cc-switch/issues/6023) で Windows での同じ現象も報告されています）、@puppnn さん（[#6246](https://github.com/farion1231/cc-switch/pull/6246)）もそれぞれより早く修正を提案していました。
- @thisTom さんに感謝します：Codex 画像生成の 3 件の後続修正（[#7177](https://github.com/farion1231/cc-switch/pull/7177)）、ご自身の [#7036](https://github.com/farion1231/cc-switch/pull/7036) を引き継いだものです。
- @shigzz さんに感謝します：千问AI平台 への改名と Qwen 3.8 への更新（[#7183](https://github.com/farion1231/cc-switch/pull/7183)）、初コントリビューションです。
- @jellyjelly814 さんに感謝します：MiniMax M3 の既定値と期限切れ特典の整理（[#7255](https://github.com/farion1231/cc-switch/pull/7255)）。[#7254](https://github.com/farion1231/cc-switch/issues/7254) を自ら報告し自ら修正、初コントリビューションです。M3 を既定にする更新は @octo-patch さんが [#3567](https://github.com/farion1231/cc-switch/pull/3567) でより早く提案されており、M3 の料金とモダリティは [#6396](https://github.com/farion1231/cc-switch/pull/6396) にあります。

#### 問題報告

- 空の thinking ブロックの氾濫とコンテンツブロックの断片化を報告してくださった @Sunshine-SACA さんと @snowing0427 さん（[#5028](https://github.com/farion1231/cc-switch/issues/5028)、[#4404](https://github.com/farion1231/cc-switch/issues/4404)）、そして #4404 で v3.20.0 上の ModelScope Qwen3-Coder での再現を補足してくださった @csj-ccc さんに感謝します。
- Responses→Chat 変換が assistant のターンを割ってしまう件を報告してくださった @BigStrongSun さんと @aducker2016 さん（[#6529](https://github.com/farion1231/cc-switch/issues/6529)、[#5860](https://github.com/farion1231/cc-switch/issues/5860)）に感謝します——後者は DeepSeek が無限に繰り返す現象が同じ根本原因であることを突き止めてくださいました。
- Claude Desktop のプローブが Responses 上流で 400 になる件を報告してくださった @haoyubai212 さん（[#7103](https://github.com/farion1231/cc-switch/issues/7103)）に感謝します。
- DeepSeek の画像が `[Unsupported Image]` に置き換えられ、カタログがテキスト専用を宣言していた件を報告してくださった @HEYUESAMA さん（[#7283](https://github.com/farion1231/cc-switch/issues/7283)）に感謝します。
- 再起動後に Codex のフェイルオーバー設定が Claude のもので上書きされる件を報告してくださった @Jason-purse さん（[#7204](https://github.com/farion1231/cc-switch/issues/7204)）に感謝します。
- ユニバーサルプロバイダの同期で使用量照会などの設定が効かなくなる件を報告してくださった @auqhjjqdo さん（[#7134](https://github.com/farion1231/cc-switch/issues/7134)）に感謝します。
- Codex が `api.openai.com` へ直接つながりローカルルーティングを迂回する件を報告してくださった @pemagic さん（[#6256](https://github.com/farion1231/cc-switch/issues/6256)）と、同じ現象が Codex 0.153.x でどう現れるかを [#7217](https://github.com/farion1231/cc-switch/issues/7217) に記録してくださった @Tiacoo さんに感謝します。
- Windows で Codex の使用量が取りこぼされる件を報告してくださった @LimiChan-2026 さんと @MoEternal さん（[#6060](https://github.com/farion1231/cc-switch/issues/6060)、[#7264](https://github.com/farion1231/cc-switch/issues/7264)）に感謝します。
- 複数の ChatGPT アカウントを紐づけるとトレイに残量が出ない件を報告してくださった @ringzxw さん（[#7267](https://github.com/farion1231/cc-switch/issues/7267)）に感謝します。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) からお使いのシステムに合ったビルドをダウンロードするか、公式サイト [ccswitch.io](https://ccswitch.io) から入手してください（ダウンロードは Cloudflare のエッジノード経由で配信され、GitHub への到達性に依存しません）。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                 | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                             |
| ---------------------------------------- | ------------------------------------------------ |
| `CC-Switch-v3.20.3-Windows.msi`          | **推奨** - MSI インストーラ、自動更新対応        |
| `CC-Switch-v3.20.3-Windows-Portable.zip` | ポータブル版、解凍してすぐ使用、レジストリ不使用 |

Windows ARM64 デバイスでは、ファイル名に `arm64` を含む成果物を選んでください。

#### macOS

| ファイル                         | 説明                                                 |
| -------------------------------- | ---------------------------------------------------- |
| `CC-Switch-v3.20.3-macOS.dmg`    | **推奨** - DMG インストーラ、Applications へドラッグ |
| `CC-Switch-v3.20.3-macOS.zip`    | 解凍後 Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.20.3-macOS.tar.gz` | Homebrew でのインストールと自動更新用                |

Homebrew でのインストール：

```bash
brew install --cask cc-switch
```

アップデート：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux の成果物は **x86_64** と **ARM64**（`aarch64`）の両アーキテクチャで提供されます。ファイル名のアーキテクチャ表記を、お使いのマシンの `uname -m` の出力に合わせて選んでください：

- `CC-Switch-v3.20.3-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.3-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を利用                              |
| その他 / 不明な場合                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

## [3.20.2] - 2026-09-07

> 本リリースも Codex が主軸ですが、形は前回の「ひとつの再設計」から「互換性修正の一群」へ変わりました。**Grok がついに xAI ネイティブ Responses API 経由で Codex ルーティング下で動きます**——xAI が拒否するツールスキーマ、Codex が拒否する整数値の浮動小数、マルチエージェントが注入するメールボックスメッセージ、xAI が知らない Codex のロールモデル、という 4 つの壁をひとつずつ取り払いました。その周辺には「一因一果」の修正群：Grok OAuth カードが v3.20.1 の切り替えゲートに誤って拒否されなくなり、引き継ぎが Codex をログイン画面に閉じ込めなくなり、GPT-6 を Codex OAuth で使うときの「Codex を更新してください」が消え、Claude Code は Codex OAuth 上で並列ツール呼び出しを取り戻し、組み込みの画像生成がローカルルーティングで動き、4 件のカタログ欠陥（旧版 Codex の読み込み拒否、DeepSeek 下で MCP ツールが全部隠れる、視覚モデルがテキスト専用と判定される、Kimi のツールスキーマ 400）が閉じ、Zhipu GLM プリセットは公式 Responses エンドポイントを指すようになりました。使用量側では、Codex の resume 後に統計が止まる問題と、プロキシが毎ターンプレフィックスキャッシュを壊す問題の 2 つの根本修正が入りました。プリセットには Tencent Cloud Token Plan・QwenCloud・AICodeWith と、スポンサーの 9527CODE・SoleAPI が加わり、料金表には 7 つの新モデルと 9 月の価格改定が反映されました。**本リリースにデータベースマイグレーションは含まれません。**

### ハイライト：本リリースでできること

- **Codex で xAI ネイティブ Responses 経由で Grok を使う**（[#6917](https://github.com/farion1231/cc-switch/pull/6917)、[#6815](https://github.com/farion1231/cc-switch/issues/6815) を修正）：xAI が拒否する Codex Desktop のツールスキーマは折りたたまれ、Grok が返す整数値の浮動小数は書き換えられ、マルチエージェントのサブタスクの `agent_message` は通常のメッセージに変換され、`gpt-5.6-sol` のようなロールモデルは設定済みの Grok モデルにマッピングされます——サブエージェントはもう 422 にならず、ツール呼び出しも拒否されません。
- **Grok OAuth カードを普通に切り替え、普通に引き継ぐ**：v3.20.1 のキーなし安全ゲートは、プロキシがトークンを注入する OAuth カードを誤って拒否していました。直接切り替えで `auth.json` を削除した後に引き継ぎを有効にしても、Codex がログイン画面に閉じ込められることはなくなりました。
- **GPT-6 を Codex OAuth 引き継ぎで使う**（[#7132](https://github.com/farion1231/cc-switch/pull/7132)）：自己申告する Codex クライアントバージョンが 0.153.4 に上がり、ChatGPT バックエンドに「Codex を更新してください」と拒否されなくなりました。
- **Claude Code に Codex OAuth 上で並列ツール呼び出しをさせる**（[#7024](https://github.com/farion1231/cc-switch/pull/7024)、[#5719](https://github.com/farion1231/cc-switch/issues/5719) を修正）：`parallel_tool_calls` の既定が true になり、1 ターンにツール呼び出し 1 回という制限はなくなりました。
- **Codex ルーティング下で組み込みの画像生成と編集を使う**（[#7036](https://github.com/farion1231/cc-switch/pull/7036)、[#5429](https://github.com/farion1231/cc-switch/issues/5429)・[#6745](https://github.com/farion1231/cc-switch/issues/6745) を修正）：`/images/generations` と `/images/edits` の 2 ルートがローカルプロキシを透過し、使用量はトークン単位で計上されます。
- **DeepSeek ネイティブプリセットで MCP ツールを見る**（[#6653](https://github.com/farion1231/cc-switch/pull/6653)、[#6647](https://github.com/farion1231/cc-switch/issues/6647) を修正）：カタログは DeepSeek が対応していない `tool_search` を宣言しなくなり、MCP ツールはそのまま一覧に出ます。
- **Codex デスクトップ版からローカルプロキシ経由で Kimi/Moonshot に接続しても必ず 400 になることはもうない**（[#6863](https://github.com/farion1231/cc-switch/pull/6863)、[#6867](https://github.com/farion1231/cc-switch/issues/6867) を修正）：兄弟キーワードを伴う `$ref` は Moonshot ドメインに限って `allOf` に書き換えられ、他のプロバイダのスキーマはバイト単位で不変です。
- **Zhipu GLM を Codex から直接接続する**（#6957、[#6944](https://github.com/farion1231/cc-switch/issues/6944) を修正）：プリセットは公式 Responses エンドポイント `/api/v1`・既定 glm-5.3 を指すようになりました。既存カードは再インポートが必要です。
- **resume の後も使用量を積算し続ける**（[#6905](https://github.com/farion1231/cc-switch/pull/6905)、[#6904](https://github.com/farion1231/cc-switch/issues/6904) を修正）：revert したスレッドを再開したときに書かれる二重 UUID の rollout ファイルが恒久的に隔離されることはなくなり、溜まっていた使用量は元の日付に補填されます。
- **OpenAI 形式の上流でプレフィックスキャッシュに再びヒットする**（[#6941](https://github.com/farion1231/cc-switch/pull/6941)、[#6789](https://github.com/farion1231/cc-switch/issues/6789) を修正）：Claude Code が毎ターン注入する会話途中の system メッセージは会話の先頭に統合されなくなり、DeepSeek・GLM・Kimi のようなエンドポイントでキャッシュヒット率が 99% から 20% へ落ちることはなくなりました。
- **新しいプロバイダをワンクリックで追加する**：Tencent Cloud Token Plan（6 アプリ、[#7011](https://github.com/farion1231/cc-switch/pull/7011)）、QwenCloud（7 アプリ、[#6214](https://github.com/farion1231/cc-switch/issues/6214)）、AICodeWith（8 アプリ）、スポンサーの 9527CODE と SoleAPI（9 アプリ）。Pi には Tencent TokenHub / Token Plan（[#7159](https://github.com/farion1231/cc-switch/pull/7159)）と PPIO（[#6870](https://github.com/farion1231/cc-switch/pull/6870)）が加わりました。
- **Fable 5.1 / Mythos 5.1、GPT-6 Astra、GLM-5.3、Gemini 3.8 Flash の実コストを見る**：これらのリクエストはこれまで $0 で計上されていました。Sonnet 5 は Anthropic の正式価格に合わせて $2/$10 に戻ります。
- **Hermes のアップグレードボタンを再び見る**：最新バージョンは GitHub Releases から読むようになり、PyPI の 0.19.0 に永遠に止まることはなくなりました。

---

### 利用ガイド

- **[プロバイダの追加](/ja/docs?section=providers&item=add)**：新プリセットのインポート入口と、「プリセット変更は新規プロバイダにのみ影響する」の意味。
- **[リクエストルーティング](/ja/docs?section=proxy&item=routing)**：xAI ネイティブ Responses 経由の Grok と Codex 画像エンドポイントの透過は、いずれもこの経路を通ります。
- **[使用量統計](/ja/docs?section=proxy&item=usage)**：料金表の補填と resume 後の溜まった使用量の計上基準。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

v3.20.1 以降の開発も Codex が牽引していますが、今回は再設計ではなく互換性修正の一群です。最も長い線は Grok です。xAI のネイティブ Responses API は数か所で Codex の前提と食い違います——サンプリング前に Codex Desktop のツールスキーマを拒否し、Grok が返す JSON の整数には小数点が付いていて Codex のパーサーが拒否し、Codex のマルチエージェントモードが注入する `agent_message` メールボックス項目を xAI はデシリアライズできず、Codex 自身のロールモデル（`gpt-5.6-sol` など）は xAI で即 404 になります。本リリースはこの 4 つの壁を同じネイティブ Responses ゲートの内側でひとつずつ取り払い、Grok はサブエージェントを含めて Codex ルーティング下で完全に動くようになりました。

その周辺には「一因一果」の修正群があります。v3.20.1 で導入したキーなし安全ゲートは、プロキシがトークンを注入する Grok OAuth カードを誤って拒否していました。直接切り替えで `auth.json` を削除した後に引き継ぎを有効にすると、古い `requires_openai_auth = true` のせいで Codex がログイン画面に閉じ込められました。GPT-6 を Codex OAuth 引き継ぎで使うとクライアントバージョンが古いとしてバックエンドに拒否されました。Claude Code は Codex OAuth 上でツール呼び出しを直列に強制されていました。組み込みの画像生成はローカルルーティング下で 404 でした。4 件のカタログ欠陥——旧版 Codex がカタログを読み込めない、DeepSeek プリセット下で MCP ツールがすべて隠れる、DeepSeek の視覚モデルがテキスト専用と判定される、Kimi のツールスキーマが必ず 400 になる——はそれぞれ閉じました。Zhipu GLM プリセットは Chat エンドポイントから公式 Responses エンドポイントへ移りました。使用量側の根本修正は 2 件：Codex の resume 後に統計が黙って止まる問題と、Claude Code が毎ターン注入する会話途中の system メッセージをプロキシが先頭へ統合して上流のプレフィックスキャッシュを壊していた問題です。

プリセットライブラリには Tencent Cloud Token Plan・QwenCloud・AICodeWith とスポンサーの 9527CODE・SoleAPI が加わり、Pi には Tencent と PPIO が加わりました。料金表には 7 つの新モデル行が追加され、各ベンダーの 9 月の公式価格ページに合わせた改定が入りました。本リリースはデータベーススキーマを変更しません。

**リリース日**：2026-09-07

**変更規模**：52 commits | 71 files changed | +10,483 / -573 lines

---

### 新機能

#### 新しいプリセット

Tencent Cloud Token Plan（6 製品 × 6 アプリ、[#7011](https://github.com/farion1231/cc-switch/pull/7011)）、QwenCloud（3 プラン × 7 アプリ、[#6214](https://github.com/farion1231/cc-switch/issues/6214)）、AICodeWith（8 アプリ）、スポンサー 2 社の 9527CODE と SoleAPI（9 アプリ）がプリセットライブラリに加わりました。Pi には Tencent TokenHub / Token Plan（[#7159](https://github.com/farion1231/cc-switch/pull/7159)）と PPIO（[#6870](https://github.com/farion1231/cc-switch/pull/6870)）が加わりました。既存のプロバイダは影響を受けません。再インポートが必要なケースはアップグレード時の注意を参照してください。

#### 7 つの新モデルの料金行

Claude Fable 5.1 と Mythos 5.1：100 万トークンあたり $10/$50、キャッシュ読み取り $0.25、キャッシュ書き込み $12.50（[#7051](https://github.com/farion1231/cc-switch/pull/7051)、[#7050](https://github.com/farion1231/cc-switch/issues/7050) を修正）——これまで行がなく、これらのリクエストはすべて $0 で計上されていました。プレフィックス規則は日付付きのより長い id しか探さず、`claude-fable-5` へフォールバックできないためです。GLM-5.3：$1.40/$4.40、キャッシュ読み取り $0.26、Z.ai の公式価格と一致（[#6591](https://github.com/farion1231/cc-switch/pull/6591)）。GLM-5.3 Flash：$0.15/$0.50、キャッシュ読み取り $0.03（[#7163](https://github.com/farion1231/cc-switch/pull/7163)）。GPT-6 Astra：$10/$50、キャッシュ読み取り $1、キャッシュ書き込み $12.50、low/medium/high/xhigh の接尾辞は基本行へフォールバック（[#7162](https://github.com/farion1231/cc-switch/pull/7162)）。Gemini 3.8 Flash：$0.75/$3.75、キャッシュ読み取り $0.075、キャッシュ書き込み料金なし（[#7164](https://github.com/farion1231/cc-switch/pull/7164)）。Qwen3.8 Flash：$0.15/$0.47、1M ウィンドウ内は段階なし、キャッシュ読み取り/書き込み $0.016/$0.20。いずれもシード行のみでスキーマは変わりません。既存インストールは次回起動時に取り込み、起動時のコスト補填がこれらの id で $0 として記録されていた履歴行に価格を付けます。

---

### 変更

#### 2026 年 9 月の価格改定

Sonnet 5 は $2/$10 に戻ります——Anthropic の価格ページには導入価格がそのまま標準価格であると明記され、9 月 1 日に $3/$15 へ引き上げる計画は実施されません——ガード修正つきです：シード値 3/15/0.30/3.75 のままのインストールは訂正され、ユーザーがカスタマイズした行は触りません（[#7051](https://github.com/farion1231/cc-switch/pull/7051)）。GPT-5.6 Sol、裸の `gpt-5.6` とその 5 つの段階接尾辞行は $5/$30（キャッシュ読み取り $0.50、書き込み $6.25）からプロモーション価格 $4/$20（キャッシュ読み取り $0.40、書き込み $5）へ下がり、少なくとも 2026-11-21 まで続きます。Gemini 3.6 Flash は $1.50/$7.50/$0.15 から 3.8 Flash と同じ導入価格 $0.75/$3.75/$0.075 へ下がり、2026-12-31 までです。MiniMax M2・M2.1・M2.5 は公式の従量価格 $0.30/$1.20、キャッシュ読み取り $0.03、キャッシュ書き込み $0.375 に統一されました——後者はこれまでゼロとして記録されていました。各改定はシードと旧値をガードとする修復エントリの組で、既存のチェーンの後ろに追加されるため、古いデータベースは中間価格を段階的に経由します。

---

### 修正

#### Grok が xAI ネイティブ Responses API 経由で Codex ルーティング下で動くようになりました

一連のコントリビューターコミットが、ネイティブ Responses から xAI へ至る経路上の互いに独立した 4 つの障害を閉じました。xAI はサンプリング前に Codex Desktop の組み込みツールスキーマを拒否するため、リクエスト経路でルートレベルの `oneOf`/`anyOf` 関数パラメータを折りたたみます（[#6815](https://github.com/farion1231/cc-switch/issues/6815)）。各分岐の required は和集合ではなく積集合を取り、平坦化した `oneOf` が選択した分岐にないフィールドを要求することはありません。Grok が返す JSON の整数には小数点が付いていて Codex のパーサーは整数として拒否するため、完了した `function_call` 引数内の整数値の浮動小数を書き換えます（ちょうど 2^64 は黙って 1 ずれた値に書き換える代わりに明示的に拒否します）。Codex のマルチエージェントモードが注入する `agent_message` メールボックス項目を xAI はデシリアライズできず、各サブタスクはツールが動く前に 422 になっていたため、これらの項目は通常の user メッセージに書き換え、暗号化コンテンツはテキストに平坦化します。xAI は Codex のロールモデル（`gpt-5.6-sol` など）を即 404 にするため、未知のリクエストモデルはプロバイダに設定されたモデルへマッピングします（カタログ内の `grok-4.5` などと `grok` 接頭辞の id はそのまま通します）。マッピングはサニタイズより先に実行され、grok-4.5 に着地したサブエージェントも非対応のサンプリングフィールドを剥がされます。すべてのロジックはネイティブ Responses ゲートの内側の独立モジュールに収められ、上流が同じケースをカバーするまで rebase や cherry-pick が容易です。grok-4.5 の xAI プリセットは low/medium/high/xhigh を宣言するようになりました：2026-08-30 の実測でこのエンドポイントはこの 4 段階を受け付け、`max` には HTTP 400 を返し、Codex はカタログ外の段階を範囲内に丸めません。（[#6917](https://github.com/farion1231/cc-switch/pull/6917)）

#### Grok OAuth へ切り替える Codex カードが拒否されなくなりました

v3.20.1 の config-only 切り替えリファクタリングはキーなし安全ゲートをすべての書き込み経路に広げ、プロキシ管理の OAuth カード（xAI Grok OAuth）を巻き込みました。これらは設計上キーを持たず——ローカルプロキシがリクエストごとに本物のトークンを注入します——プリセットのスナップショットは 0.149 以前のテンプレートから `requires_openai_auth = true` を継承していたため、ゲートはそれを「公式ログインへフォールバックする」と読んで切り替えを拒否していました。修正はゲートの例外ではなくスナップショット側です：プロキシがトークンを注入する OAuth プロバイダ（xAI OAuth と GitHub Copilot。Codex OAuth は意図的に除外——公式ログインこそがその認証情報だからです）について、アクティブなカスタムテーブルのこのフラグを `false` に強制します。共有の有効プロバイダビルダーに組み込まれているため、事前検証・通常の書き込み・プロキシのバックアップ/引き継ぎ投影が同じ形を見ることになり、Codex 0.149 は `auth.json` を読まずに未認証と判定します。プリセットのソースは最初から `false` を出力するようになり、既存カードは次の切り替え時に自己修復します。

#### 引き継ぎが Codex をログイン画面に閉じ込めなくなりました

「直接切替時に公式ログインを保持」がオフ（既定）のとき、サードパーティプロバイダへの直接切り替えは `~/.codex/auth.json` を削除します。その後にプロキシ引き継ぎを有効にすると、`config.toml` は保存済みカードから再構築されますが、カードには 0.149 以前の `requires_openai_auth = true` が残っており、Codex ≥ 0.149 はプロキシのプレースホルダー bearer token があってもログイン画面で止まっていました——引き継ぎ中に `codex logout` を実行してからホット切り替えしても同じ罠にはまります。引き継ぎライターは、Codex 自身が観測するログイン状態に従ってアクティブなカスタムテーブルのフラグを刻印するようになり、直接切り替えの計画と揃いました：まず Codex 自身の規則で認証モードを解決し（明示的な `auth_mode` が最優先、次に personal access token、Bedrock API キー、Bedrock アクセスキー、`OPENAI_API_KEY`、ChatGPT）、その後で認証情報と照合するため、期限切れの API キーの隣にある Bedrock 認証情報が OpenAI ログインへ格上げされることはありません。`auth.json` に触れる前に認証情報ストアを判定します——keyring と auto ストアはディスクから判定できないためカードの元の値を保持し、ephemeral ストアは常に未ログインとみなし、file ストアだけがファイルを読み、ファイルの欠落・読み取り不能・破損はいずれも未ログインとみなして引き継ぎ書き込みを失敗させません。プロキシがトークンを注入する OAuth カードはディスク上に何があっても中和済みの `false` を保ち、公式パススルーと管理対象公式の分岐は変更されません。

#### 重複する管理対象 ChatGPT アカウントは拒否されます

通常の管理対象アカウントのログインで、ChatGPT ワークスペース*と*安定したユーザー身元（id_token の subject）の両方が既存アカウントと一致する場合、2 件目の行を作る代わりにローカライズされたメッセージで拒否します。チェックはストレージロックの内側で実行されるため、同時に完了したログインが重複をすり抜けることはありません。リフレッシュロックは対象を絞った再認証のときだけ取得され、拒否された追加はロックエントリを残しません。同一ワークスペースの別ユーザーは引き続き共存できます。（[#7061](https://github.com/farion1231/cc-switch/pull/7061)）

#### GPT-6 を Codex OAuth 引き継ぎで使うときに「Codex を更新してください」と拒否されなくなりました

Claude から Codex OAuth へのルート上の `gpt-6-astra` リクエストは Codex 0.144.1 を自己申告していましたが、このモデルの最低クライアントバージョン 0.153.0 を下回るため、ChatGPT バックエンドは HTTP 400 を返していました。自己申告バージョンは 0.153.4 に上がり、originator とバージョン定数は生成とモデル発見の間で共有されます——後者はこれまで cc-switch 自身のパッケージバージョンと originator を送っていました。（[#7132](https://github.com/farion1231/cc-switch/pull/7132)、[#7129](https://github.com/farion1231/cc-switch/issues/7129) 関連）

#### Claude Code が Codex OAuth 上で並列ツール呼び出しを取り戻しました

Anthropic 由来のリクエストに明示的な値がないとき、Codex OAuth リクエストは `parallel_tool_calls` を false に既定しており、Claude Code は 1 ターンにツール 1 回の呼び出しを強制されていました。既定は true（codex-rs と一致）になり、Anthropic の `tool_choice.disable_parallel_tool_use` は Responses 側で反転値にマッピングされ、明示的な直列指定は引き続き尊重されます。[#5722](https://github.com/farion1231/cc-switch/pull/5722) を引き継いだものです。（[#7024](https://github.com/farion1231/cc-switch/pull/7024)、[#5719](https://github.com/farion1231/cc-switch/issues/5719) を修正）

#### Codex の組み込み画像生成がルーティング下で使えます

Codex の ImageGen ツールは旧来の OpenAI Images API を呼びますが、ローカルプロキシは Responses・Chat Completions・Compact・Alpha Search のルートしか登録しておらず、`/v1/images/generations` は空の 404 を返していました。generations のエイリアス（裸のパス、`/v1`、`/v1/v1`、`/codex/v1`）は Alpha Search と共有する Codex 専用の透過として転送されるようになりました。Alpha Search の完全 URL 書き換えは、完全な Responses/Compact/Chat URL から兄弟の Images URL を導出する形に一般化され（既存の Images URL はそのまま、不透明な完全 URL は fail-closed）、レスポンス内の入出力トークンは Codex の使用量パーサーで計上されます。後続のコミットで `/images/edits` が追加されました——ImageGen は既存の画像（明示的なパス、または直近に生成した N 枚）を参照するとすぐこちらへ切り替わり、これまでは空のルートに当たっていました。2 つのルートは 1 枚の接尾辞テーブルを共有するため、どちらか一方を完全 URL で設定したプロバイダはもう一方も導出できます。（[#7036](https://github.com/farion1231/cc-switch/pull/7036)、[#5429](https://github.com/farion1231/cc-switch/issues/5429)・[#6745](https://github.com/farion1231/cc-switch/issues/6745) を修正）

#### 旧版 Codex が再びカタログを読み込めるようになりました

Codex 0.144.5 から 0.148.0-alpha.15 は `supports_parallel_tool_calls` をカタログの必須フィールドとして宣言していますが、上流は 2026-08-14 にそれをモデル情報から削除しました——新版が更新した `models_cache.json` にはこのフィールドがなく、そこから複製した ProxyChat カタログは同じマシンの旧版 Codex に「missing field」として拒否されていました。このフィールドは必須補填リストに加わり、組み込みの gpt-5.5 テンプレートから値（true）を取ります。既存の値は決して上書きされず、新版は余分なキーを無視します。実バイナリで検証済み：旧カタログは 0.147.0 と 0.148.0-alpha.15 に拒否され、新カタログは両方と 0.148.0 で読み込めます。（[#6666](https://github.com/farion1231/cc-switch/pull/6666)、[#6661](https://github.com/farion1231/cc-switch/issues/6661)・[#6709](https://github.com/farion1231/cc-switch/issues/6709) を修正）

#### DeepSeek ネイティブプリセットで MCP ツールが再び見えるようになりました

同梱の公式カタログは deepseek-v4-pro と deepseek-v4-flash に `supports_search_tool = true` を宣言しており、Codex はこのフラグで MCP ツールを `tool_search` の後ろに遅延させるかを決めます——DeepSeek の Responses API は `tool_search` をそもそも提供していないため、すべての MCP ツールが隠され、ひとつも呼べませんでした。両モデルは false を宣言するようになり、Codex は MCP ツールをそのまま一覧に出します。ホスト型 web search はこのフラグではなくプロバイダ能力でゲートされるため影響を受けず、DeepSeek サーバー側のウェブ検索も従来どおり動きます。（[#6653](https://github.com/farion1231/cc-switch/pull/6653)、[#6647](https://github.com/farion1231/cc-switch/issues/6647) を修正）

#### DeepSeek ミラーカタログの視覚モデルがテキスト専用と判定されなくなりました

同梱の DeepSeek カタログにないモデルはフラッグシップのエントリを複製してそのテキスト専用の入力モダリティを継承し、`deepseek-v4-flash-vision-exp` のような視覚モデルは画像入力を失っていました。一致しないモデルは非ベンダー経路と同様にレジストリでモダリティを解決し、失敗時はそのまま通します。ユーザーが明示的に設定したモダリティは引き続き優先され、一致したモデルはベンダーの宣言をそのまま保持します。あわせて `glm-5.3` が確認済みテキスト専用リストに加わり、その `[1M]` バリアントは認識され、`glm-5.3v` には影響しません（[#6851](https://github.com/farion1231/cc-switch/pull/6851)）。（[#6750](https://github.com/farion1231/cc-switch/pull/6750)、[#6725](https://github.com/farion1231/cc-switch/issues/6725) を修正）

#### Codex デスクトップ版からローカルプロキシ経由の Kimi/Moonshot がツールスキーマで必ず 400 になることはなくなりました

Moonshot の Chat Completions バリデータ（`api.moonshot.cn`、`api.moonshot.ai`、Kimi For Coding エンドポイント `api.kimi.com`）は兄弟キーワードを伴う `$ref` を拒否し、Codex Desktop の組み込みツールスキーマはまさにその形です——ローカルプロキシ経由で Kimi にルーティングされたデスクトップのリクエストは毎ターン失敗していました。解決した上流ドメインが Moonshot/Kimi のとき、Responses から Chat への変換後に兄弟キーを持つ各 `$ref` を `allOf` へ移し、兄弟キーはその場に残します。走査はスキーマ値を持つキーワードにしか降りず、書き換えは冪等です。他のプロバイダのツールスキーマはバイト単位で不変で、Codex から Anthropic への経路は触りません——Moonshot の Anthropic 互換エンドポイントは元の形を受け付けます。（[#6863](https://github.com/farion1231/cc-switch/pull/6863)、[#6867](https://github.com/farion1231/cc-switch/issues/6867) を修正）

#### Zhipu GLM の Codex プリセットが公式 Responses エンドポイントを指すようになりました

Zhipu の各サイトのドキュメントは 3 つの Base URL——Anthropic `/api/anthropic`、Chat `/api/coding/paas/v4`、Responses `/api/v1`——を明記し、誤ったエンドポイントでは Coding Plan の枠を消費できないと警告しています。Codex 直接接続のガイドが指すのは Responses で、400 `unknown variant custom` は Chat エンドポイントの裏にある厳格な旧ゲートウェイ由来でした。「Zhipu GLM」と「Zhipu GLM (en)」プリセットは `/api/v1` 上のネイティブ Responses（シェルコマンド式の編集、freeform apply_patch は送らない）に変わり、公式モデル一覧を反映します：glm-5.3（1M ウィンドウ、low/high/max、既定 max）、中国サイトはさらに glm-5-turbo。glm-5.2 と `none` 段階は削除されました。ドメインフォールバックにより、「Chat 形式で保存されているが Base URL はすでにネイティブ Responses」の行は再保存なしで Responses カタログを得ます（Chat エンドポイントのパスは除外）。ベンダードメインは DNS ラベル境界で一致させるため、`z.ai` が `xyz.ai` を誤って捕まえることはなくなりました。`bigmodel.cn`、`z.ai`、`glm` 接頭辞は Codex ホスト型 web search の拒否リストに加わりました。（#6957、[#6944](https://github.com/farion1231/cc-switch/issues/6944) を修正）

#### Codex の resume 後に使用量が止まらなくなりました

スレッドが revert されると、Codex は 2 つの UUID を持つ置き換え rollout ファイル（`rollout-<ts>-<threadId>_<rolloutId>.jsonl`）を新規作成し、以後そのスレッドの resume はすべてそこに追記します。ファイルのルートメタデータは元のスレッド id を保持しますが、インポーターの整合性チェックはそれをファイル名末尾の UUID としか比較していませんでした——このようなファイルは恒久的に隔離され、ユーザーがそのスレッドを resume した時点から使用量の積算が黙って止まっていました（現場での再現：未インポートのトークン計数イベント 152 件、隔離警告が 60 秒ごとに繰り返し）。チェックは二重セグメントのファイル名の先頭 UUID に一致するメタデータ id も受け付けるようになりました。単一 UUID のファイル名は厳格なチェックを維持し、revert されたことのない通常のセッションは元々影響を受けていません。このようなファイルが保存するセッション id は、末尾の rollout id ではなく先頭の論理スレッド id——セッション一覧のキー——になりました。末尾の id は引き続き request id の接頭辞として働き、同じスレッドの複数セグメントが重複排除キーで衝突することを防ぎます。（[#6905](https://github.com/farion1231/cc-switch/pull/6905)、[#6904](https://github.com/farion1231/cc-switch/issues/6904) を修正）

#### プレフィックスキャッシュが毎ターン壊されなくなりました

Anthropic から OpenAI への変換はすべての system メッセージを会話の先頭に統合していましたが、Claude Code は毎ターン `<total_tokens>` メタデータを会話途中の system メッセージとして注入します——統合のせいでプレフィックスは毎ターン変わり、上流の radix プレフィックスキャッシュは無意味になっていました。トップレベルの system ブロックは引き続き先頭の 1 つの system メッセージに統合されます（ターンをまたいでバイト単位で安定）。メッセージ一覧内の system メッセージはその場に留まり、統合も並べ替えもされません。報告者は DeepSeek・GLM・Kimi のような OpenAI 形式のエンドポイントで、この問題によりヒット率が 99% から 20% に落ちることを実測していました。（[#6941](https://github.com/farion1231/cc-switch/pull/6941)、[#6789](https://github.com/farion1231/cc-switch/issues/6789) を修正）

#### Hermes の「最新バージョン」を GitHub Releases から読むようになりました

ツールパネルは PyPI に問い合わせていましたが、上流は 0.19.0（2026-07-20）以降そこへの公開をやめ、GitHub Releases のみで配布しています——ユーザーには「最新 0.19.0」が永遠に表示され、インストール済みバージョンより低いことも多く、アップグレードボタンは一度も現れませんでした。PyPI は cc-switch が Hermes をインストール・アップグレードする経路ではそもそもありません（公式インストールスクリプトも `hermes update` も git を使います）。探索はまず GitHub Releases を確認し、GitHub に到達できないかレート制限のときだけ PyPI へフォールバックします。タグはカレンダーバージョンのため、セマンティックバージョンはリリース名（`Hermes Agent v0.21.0 (v2026.8.31)`）から解析します。両経路ともカレンダー数値を拒否するため、`2026.8.31` が恒久的な「更新あり」として報告されることはありません。ローカルバージョンが先行している場合は PyPI のフォールバック値を隠します。両方の探索に 15 秒のタイムアウトを付け、共有クライアントの 600 秒は使いません——それは `api.github.com` がハングしたときに Hermes カードと更新/全部アップグレードボタンを固まらせていました。（[#6475](https://github.com/farion1231/cc-switch/issues/6475)・[#6618](https://github.com/farion1231/cc-switch/issues/6618)・[#7033](https://github.com/farion1231/cc-switch/issues/7033) 関連、[#6621](https://github.com/farion1231/cc-switch/pull/6621) を置き換え）

#### 引き継ぎモードで Claude Code のモデルメニューに Opus 5 と Sonnet 5 が出るようになりました

引き継ぎが Claude Code に書く安定したロールエイリアスは `claude-opus-4-8`/`claude-sonnet-4-6` から `claude-opus-5`/`claude-sonnet-5` に変わり、すでに移行済みの Claude Desktop の既定ルートとプリセット既定値に揃いました。`opus-5` はアダプティブ思考の分類器に加わり、モデルマッピングの前にクライアントエイリアスで動く Bedrock 思考オプティマイザは、削除済みの `budget_tokens` ではなくアダプティブ思考を送り続けます。ルーティングは影響を受けず——プロキシはロールのキーワードでクライアントエイリアスをマッピングします——エイリアスはプロキシの次回起動時に自動で書き換わります。（[#5882](https://github.com/farion1231/cc-switch/pull/5882)、[#5876](https://github.com/farion1231/cc-switch/issues/5876) を修正）

#### PPIO・JieKou・Novita の Claude プリセットで「モデルを取得」が動くようになりました

3 社とも 1 つのパスの下に Anthropic 互換 API を提供しつつ、OpenAI 互換のモデル一覧は `/openai/v1` にぶら下げているため、Base URL から導出した候補はすべて 404 になり、モデル発見は一度も成功していませんでした。3 つのプリセットはそれぞれ明示的なモデル一覧 URL を固定し、フォームは取得時にカードの Base URL で逆引きして使います——プリセットの既定アドレスのままの既存カードは何も変えずに有効になります。誤った挙動を固定していた JieKou のテストは削除されました。（[#6870](https://github.com/farion1231/cc-switch/pull/6870) と後続）

#### その他の修正

- **Claude セッション一覧に幽霊の「journal」セッションが出なくなりました**：Claude Code の workflow 機能は `journal.jsonl` をセッションディレクトリに書きますが、スキャナは `agent-*` ファイルしか除外しておらず、各 journal が「journal」というタイトルの空セッションとして解析されていました。（[#6043](https://github.com/farion1231/cc-switch/pull/6043)、[#6042](https://github.com/farion1231/cc-switch/issues/6042) を修正）
- **更新チェックの失敗時に本当の理由を表示します**：アップデータープラグインは素の文字列で reject するため `instanceof Error` の判定が決して成立せず、実際の失敗理由（ネットワークエラー、レート制限、不正なマニフェスト）は汎用の文言に置き換えられ、誰も読まない状態に置かれていました。復元されたメッセージは失敗通知に直接届きます。（[#6482](https://github.com/farion1231/cc-switch/pull/6482)）
- **プロキシアドレスのマスキングがマルチバイト文字でクラッシュしなくなりました**：プロキシ URL の解析に失敗したときのフォールバック分岐は 20 バイト目で硬く切り、マルチバイトの UTF-8 文字がそのオフセットをまたぐと panic していました——グローバルプロキシアドレスに中国語を貼るだけで発生します。切断位置は文字境界に揃えられました。（[#6908](https://github.com/farion1231/cc-switch/pull/6908)）
- **Pi の重複キーエラーと折りたたみラベルが生のキーではなく文言を表示します**：Pi バックエンドの重複キーエラーがマッピングする翻訳キーは 4 言語のどれにも存在せず、思考マッピングの折りたたみボタンのアクセシブルラベルも欠けていました。両方を zh/en/ja/zh-TW に追加し、言語カバレッジテストで固定しました。（[#6768](https://github.com/farion1231/cc-switch/pull/6768)）
- **スクリーンリーダーがアイコンのみのコントロールの名前を読めるようになりました**：アイコンのみの戻るボタン、ヘッダーのローカルルーティングスイッチ、プロジェクト切り替えポップオーバー、Claude JSON エディタ、既存 Skills のインポートチェックボックスにプログラム的な名前が付き、できるだけ既存の文言を再利用し、短いラベルを 2 つ追加しました。（[#7049](https://github.com/farion1231/cc-switch/pull/7049)、[#7048](https://github.com/farion1231/cc-switch/issues/7048) を修正）
- **使用量トレンドグラフのトークン軸がローカライズされたコンパクト表記になりました**：目盛りは「値/1000 に k」で固定されていたため、使用量の多い日は `1500k` と表示されていました。ロケールのコンパクト表記（`1.5M`）で表示し、軸幅もそれに合わせて調整しました。（[#7016](https://github.com/farion1231/cc-switch/pull/7016)）
- **料金ソースのドロップダウンにローカライズ文言が収まるようになりました**：使用量コスト設定の料金モデルソースセレクタはラベルに約 70 px しか確保しておらず、英語と日本語には約 107 px 必要でした。幅を広げ、隣の入力欄と高さを揃えました。（[#6980](https://github.com/farion1231/cc-switch/pull/6980)）

---

### アップグレード時の注意

#### 本リリースにデータベースマイグレーションは含まれません

スキーマバージョンは 18 のままで、マイグレーションバックアップは作成されません。

#### プリセット変更は新規作成のプロバイダにのみ影響します

既存カードは作成時のスナップショットを保持します。本リリースで該当するのは：Zhipu GLM プリセット（既存の Zhipu Codex カードは依然として Chat エンドポイントを指し、直接接続は失敗したままです——プリセットを再インポートすれば `/api/v1` になります）、Tencent の Pi プリセットの思考制御（本当に効く「off」と訂正済みの Kimi 段階には再インポートが必要）、grok-4.5 の xhigh 段階、Tencent プリセットからの `minimax-m2.5` の削除。PPIO・JieKou・Novita のモデル一覧 URL は例外です：フォームはカードの Base URL でプリセットを逆引きするため、既定アドレスのままの既存カードは変更不要です。

#### Codex のカタログ系修正は次回のプロバイダ切り替え時に有効になります

カタログファイルは切り替え時に再生成されます：DeepSeek の MCP 可視性（[#6653](https://github.com/farion1231/cc-switch/pull/6653)）、`supports_parallel_tool_calls` の補填（[#6666](https://github.com/farion1231/cc-switch/pull/6666)）、視覚モダリティ（[#6750](https://github.com/farion1231/cc-switch/pull/6750)）、glm-5.3 のテキスト専用エントリ（[#6851](https://github.com/farion1231/cc-switch/pull/6851)）はいずれもこれに該当します。該当カードで一度切り替えて戻してください。

#### Codex OAuth 引き継ぎは Codex 0.153.4 を自己申告するようになりました

設定は不要です。cc-switch を介さず Codex CLI を直接使う場合、GPT-6 にはローカルの Codex ≥ 0.153.0 が必要です。

#### 認証センターにすでにある ChatGPT アカウントは重複して追加できません

同じユーザー・同じワークスペースの再追加は拒否されます。そのアカウント行の「再ログイン」を使ってください。同一ワークスペースの別ユーザーは引き続き共存できます。

#### Grok OAuth カードは次回の切り替え時に自己修復します

`requires_openai_auth` フラグは `false` に補填されます。追加し直す必要はありません。

#### 引き継ぎ書き込み時の `requires_openai_auth` は Codex の認証情報ストアに従って上書きされます

アクティブなサードパーティテーブルのこのフラグは、引き継ぎ書き込みのたびに Codex が観測するログイン状態に従って上書きされます：file ストア（既定）では `auth.json` が公式ログインを保持しているかに従い、ephemeral ストアでは Codex は起動のたびに未ログインなのでフラグは `false` と書かれ、keyring と auto ストアではログイン状態をディスクから読めないためカードの元の値を保持します。

#### resume で止まっていた使用量は次回のスキャンで補填されます

補填されたエントリは実際に発生した日付で計上されるため、その日のダッシュボード合計が跳ね上がることがあります。revert したスレッドは今後正しいセッション id を記録します。以前に rollout id で書かれた行は書き換えません。

#### 料金

Sonnet 5 のガードはシード値 3/15/0.30/3.75 のままの行だけを訂正します。カスタマイズ済みの Sonnet 5 行は触らず、過去の Sonnet 5 コストは再計算*しません*——コストは記録時に凍結され、補填は $0 で記録された行だけを埋めます（そのため Fable 5.1、GLM-5.3、GLM-5.3 Flash、GPT-6 Astra、Gemini 3.8 Flash の履歴は補填*されます*）。MiniMax M2 系列にはこれまでゼロだったキャッシュ書き込み価格が加わり、その分のコストは今後上がります。GPT-5.6 のプロモーション価格（少なくとも 2026-11-21 まで）と Gemini 3.6/3.8 Flash の導入価格（2026-12-31 まで、以後 $1.50/$7.50/$0.15）にはいずれも期限がありますが、料金表は日付を表現できないため、後続のリリースで再シードします。

#### Codex ルーティング経由の画像生成はトークン単位で計数され、組み込みの料金はまだありません

画像モデルには料金行がまだなく、追加されるまでコストは $0 と表示されます。

#### Hermes のバージョン探索は劣化時に「不明」を表示します

GitHub に到達できず PyPI のフォールバック値がインストール済みバージョンより低い場合、誤解を招く「最新 0.19.0」ではなく「不明」を表示します。

#### 会話途中の system メッセージはその場で転送されるようになりました

OpenAI 形式の上流へ送る会話途中の system メッセージは先頭に統合されなくなりました。これがプレフィックスキャッシュのヒットが回復する理由そのものであり、Claude Code がネイティブに送る形とも一致します。付随する影響が 2 つあります：アップグレード後の最初のリクエストでプレフィックスのバイト列が変わるため、キャッシュは一度だけ冷え、その後回復します。また、system メッセージがすべて先頭にあることを要求する厳格なバックエンド（[#1881](https://github.com/farion1231/cc-switch/issues/1881) の Nvidia・Qwen のようなエンドポイント。`System message must be at the beginning` を返します）は、会話途中の system メッセージが現れると再び 400 を返します——元の統合ロジックはまさにそれらのために導入されたもので、プレフィックスの安定と厳格なバックエンドの検証は同じグローバルな挙動の中で両立できません。お使いの上流が後者に該当する場合は issue でお知らせください。

---

### リスク通知

#### 継続してお伝えしている注意事項

**xAI Grok OAuth サインイン**：公式 Grok CLI の公開 OAuth クライアント識別情報を再利用しており、利用によってアカウントの制限や停止につながる恐れがあります——詳細は [v3.18.0 release notes](/ja/changelog/3.18.0#リスク通知) を参照してください。

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**SuperGrok の残量照会**：プロバイダカードの残量表示は grok.com の非公開の課金エンドポイントに依存しており、xAI がインターフェースを変更すると機能しなくなる可能性があります——詳細は [v3.19.0 release notes](/ja/changelog/3.19.0#リスク通知) を参照してください。

**サードパーティプロバイダへのルーティング**：CC Switch のローカルプロキシで Codex・Claude Desktop・Grok Build のリクエストを変換してサードパーティのプロバイダへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダごとに異なります。利用前に対象プロバイダの利用規約をお読みください。

上記の機能を有効にした時点で、ユーザーは関連するリスクを自ら引き受けることになります。CC Switch は、これらの機能の利用に起因するアカウントの制限・警告・サービス停止について、一切の責任を負いません。

---

### 謝辞

本リリースの 52 コミットのうち 36 は 26 名の外部コントリビューターによるものです。

#### コード貢献

- @loocor さんに感謝します：xAI ネイティブ Responses 経由の Grok の主軸全体（[#6917](https://github.com/farion1231/cc-switch/pull/6917)）——ツールスキーマの折りたたみと整数値浮動小数の書き換え、`agent_message` メールボックス項目の書き換え、サブエージェントの未知モデルマッピング、ゲートの集約と CI の整理、計 6 コミット。
- @szupzj18 さんに感謝します：Codex カタログの修正 3 件——DeepSeek の MCP 可視性（[#6653](https://github.com/farion1231/cc-switch/pull/6653)）、`supports_parallel_tool_calls` の補填（[#6666](https://github.com/farion1231/cc-switch/pull/6666)）、未知モデルの入力モダリティ（[#6750](https://github.com/farion1231/cc-switch/pull/6750)）。Moonshot の `$ref` 兄弟キーの修正も [#6627](https://github.com/farion1231/cc-switch/pull/6627) でより早く試みられていました。
- @yovinchen さんに感謝します：GPT-6 Astra、GLM-5.3 Flash、Gemini 3.8 Flash の料金 3 件（[#7162](https://github.com/farion1231/cc-switch/pull/7162)、[#7163](https://github.com/farion1231/cc-switch/pull/7163)、[#7164](https://github.com/farion1231/cc-switch/pull/7164)）。
- @thisTom さんに感謝します：Codex 画像生成エンドポイントの透過（[#7036](https://github.com/farion1231/cc-switch/pull/7036)）と使用量トレンドグラフのコンパクトな軸ラベル（[#7016](https://github.com/farion1231/cc-switch/pull/7016)）。同じ透過は @Komikawayi さんが [#5484](https://github.com/farion1231/cc-switch/pull/5484) でより早く修正を提案していました。
- @zmq1121 さんに感謝します：Tencent Cloud Token Plan の 6 製品 × 6 アプリのプリセット（[#7011](https://github.com/farion1231/cc-switch/pull/7011)）。エンドポイントと思考スイッチはすべて実キーで検証済みです。
- @2691176649-cloud さんに感謝します：Pi の Tencent TokenHub / Token Plan 8 プリセットと思考制御の宣言（[#7159](https://github.com/farion1231/cc-switch/pull/7159)）。
- @SaladDay さんに感謝します：重複する管理対象アカウントの拒否（[#7061](https://github.com/farion1231/cc-switch/pull/7061)）。ご自身が報告した [#7055](https://github.com/farion1231/cc-switch/issues/7055) から切り出されたものです。
- @RemindZ さんに感謝します：Codex OAuth クライアント識別情報の GPT-6 への整合（[#7132](https://github.com/farion1231/cc-switch/pull/7132)）、初コントリビューションです。
- @liqimore さんと @li-keli さんに感謝します：Codex OAuth の並列ツール呼び出し（[#7024](https://github.com/farion1231/cc-switch/pull/7024)、[#5722](https://github.com/farion1231/cc-switch/pull/5722) を引き継ぎ。@li-keli さんは [#5719](https://github.com/farion1231/cc-switch/issues/5719) の報告者でもあります）。
- @czhmartinez さんに感謝します：Moonshot/Kimi の `$ref` 兄弟キーの書き換え（[#6863](https://github.com/farion1231/cc-switch/pull/6863)）。同じ問題には @jacker-son さん（[#5125](https://github.com/farion1231/cc-switch/pull/5125)）と loulanyue さん（#6869）もそれぞれ修正を提案していました。
- loulanyue さんに感謝します：Zhipu GLM プリセットの公式 Responses エンドポイントへの移行（#6957）。
- @htyvista さんに感謝します：会話途中の system メッセージのその場保持、プレフィックスキャッシュの修正（[#6941](https://github.com/farion1231/cc-switch/pull/6941)、[#6789](https://github.com/farion1231/cc-switch/issues/6789) を修正）。
- @3351163616 さんに感謝します：Codex の resume 後に使用量が止まる問題の修正（[#6905](https://github.com/farion1231/cc-switch/pull/6905)）。[#6904](https://github.com/farion1231/cc-switch/issues/6904) を自ら報告し自ら修正されました。
- @Eureka0w0v0 さんに感謝します：Fable 5.1 / Mythos 5.1 の料金と Sonnet 5 の標準価格への復帰（[#7051](https://github.com/farion1231/cc-switch/pull/7051)）。[#7050](https://github.com/farion1231/cc-switch/issues/7050) を自ら報告し自ら修正、初コントリビューションです。
- @nightcityblade さんに感謝します：引き継ぎエイリアスの Opus 5 / Sonnet 5 への更新（[#5882](https://github.com/farion1231/cc-switch/pull/5882)）。
- @hu-miao さんに感謝します：PPIO の Pi への拡張と Claude プリセットのモデル一覧 URL（[#6870](https://github.com/farion1231/cc-switch/pull/6870)）。[#6868](https://github.com/farion1231/cc-switch/issues/6868) を自ら報告し自ら修正されました。
- @arichyx さんに感謝します：GLM-5.3 の料金（[#6591](https://github.com/farion1231/cc-switch/pull/6591)）。
- @teddyli18000 さんに感謝します：glm-5.3 のテキスト専用マーク（[#6851](https://github.com/farion1231/cc-switch/pull/6851)）、初コントリビューションです。
- @jintonglu6688 さんに感謝します：アクセシブルネームの補完（[#7049](https://github.com/farion1231/cc-switch/pull/7049)）。[#7048](https://github.com/farion1231/cc-switch/issues/7048) を自ら報告し自ら修正、初コントリビューションです。
- @SailingLoong さんに感謝します：更新チェック失敗時の本当の理由の表示（[#6482](https://github.com/farion1231/cc-switch/pull/6482)）、初コントリビューションです。Hermes のバージョンソースの問題も [#6621](https://github.com/farion1231/cc-switch/pull/6621) で最初に修正を提案されました。
- @nasymonk さんに感謝します：幽霊の「journal」セッション（[#6043](https://github.com/farion1231/cc-switch/pull/6043)）。[#6042](https://github.com/farion1231/cc-switch/issues/6042) を自ら報告し自ら修正されました。
- @xu-kai-quan さんに感謝します：プロキシアドレスマスキングのマルチバイト panic（[#6908](https://github.com/farion1231/cc-switch/pull/6908)）。
- @ntdatt812 さんに感謝します：Pi の欠けていた翻訳キー 2 件（[#6768](https://github.com/farion1231/cc-switch/pull/6768)）。
- @Chang-Yo さんに感謝します：料金ソースドロップダウンの幅（[#6980](https://github.com/farion1231/cc-switch/pull/6980)）。
- @wanwan-doudou さんに感謝します：テストでの `LOCALAPPDATA` の隔離（[#6078](https://github.com/farion1231/cc-switch/pull/6078)）。[#6077](https://github.com/farion1231/cc-switch/issues/6077) を自ら報告し自ら修正されました。
- @why19970628 さんに感謝します：README のディレクトリツリーの翻訳パス修正（[#6100](https://github.com/farion1231/cc-switch/pull/6100)）。

#### 問題報告

- [#6789](https://github.com/farion1231/cc-switch/issues/6789) で実測データ（ヒット率 99% → 20%）により会話途中の system メッセージの統合を突き止めてくださった @elizax さんに感謝します——本リリースのプレフィックスキャッシュ修正の出発点です。
- @jonneyz さんに感謝します：xAI がルートレベルの `oneOf`/`anyOf` ツールスキーマを拒否する件（[#6815](https://github.com/farion1231/cc-switch/issues/6815)）と Moonshot の `$ref` 兄弟キー 400（[#6867](https://github.com/farion1231/cc-switch/issues/6867)）、フィールド単位で正確な 2 件の報告。
- Moonshot ツールスキーマ 400 一族のその他の報告者の皆さんに感謝します：@Cinnamanthus さん（[#6614](https://github.com/farion1231/cc-switch/issues/6614)、検証済みの修正案つき）、@IchenDEV さん（[#6834](https://github.com/farion1231/cc-switch/issues/6834)）、@ghostman-git さん（[#6861](https://github.com/farion1231/cc-switch/issues/6861)）、@dolami0 さん（[#6976](https://github.com/farion1231/cc-switch/issues/6976)）、@RN0817 さん（[#7000](https://github.com/farion1231/cc-switch/issues/7000)）、@Lw2xy さん（[#7028](https://github.com/farion1231/cc-switch/issues/7028)）。
- Zhipu の Codex 直接接続での `unknown variant custom` を報告してくださった @loveyang2012 さん（[#6944](https://github.com/farion1231/cc-switch/issues/6944)）に感謝します。
- DeepSeek プリセット下で MCP ツールが使えない件を報告してくださった @vdiskg さん（[#6647](https://github.com/farion1231/cc-switch/issues/6647)）と、コメントでソースレベルの根本原因と検証済みの修正を示してくださった @wqzhellohhwy さんに感謝します。
- カタログの `supports_parallel_tool_calls` 欠落を報告してくださった @OhtoAi583 さんと @dydydd さん（[#6661](https://github.com/farion1231/cc-switch/issues/6661)、[#6709](https://github.com/farion1231/cc-switch/issues/6709)）に感謝します。@dydydd さんは [#6710](https://github.com/farion1231/cc-switch/pull/6710) で同じ修正も提出され、@zmzwynzj さんは #6661 で Windows での再現を追加し、問題が Kimi や macOS に限らないことを示してくださいました。
- DeepSeek の視覚モデルが画像を読めない件を報告してくださった @deadman49 さん（[#6725](https://github.com/farion1231/cc-switch/issues/6725)）に感謝します。
- GPT-6 が使えない件を報告してくださった @zhou0722jack さん（[#7129](https://github.com/farion1231/cc-switch/issues/7129)）と、同じ issue で 400 の原文を貼り修正を検証してくださった @AiIsBetter さんに感謝します。
- ローカルルーティング下で画像生成が 404 になる件を報告してくださった @Hewitt-Qiao さんと @JerryChen001 さん（[#5429](https://github.com/farion1231/cc-switch/issues/5429)、[#6745](https://github.com/farion1231/cc-switch/issues/6745)）に感謝します。
- 引き継ぎ下で Opus 5 を選べない件を報告してくださった @SHIZHENGYE さん（[#5876](https://github.com/farion1231/cc-switch/issues/5876)）に感謝します。
- [#6904](https://github.com/farion1231/cc-switch/issues/6904) で resume 後の使用量停止を併せて報告してくださった @matthewdm0816 さんと @lagolas さんに感謝します——前者の「1M コンテキストに切り替えてから resume」は同じ根本原因の別の現れです。
- Hermes の最新バージョンが 0.19.0 で止まる件を報告してくださった @FlyinheartLee さん、@t5yhuangxing さん、@Tsuki-hash さん（[#6475](https://github.com/farion1231/cc-switch/issues/6475)、[#6618](https://github.com/farion1231/cc-switch/issues/6618)、[#7033](https://github.com/farion1231/cc-switch/issues/7033)）に感謝します。
- QwenCloud プリセットを要望してくださった @QianWen-AI-Platform さん（[#6214](https://github.com/farion1231/cc-switch/issues/6214)）に感謝します。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) からお使いのシステムに合ったビルドをダウンロードするか、公式サイト [ccswitch.io](https://ccswitch.io) から入手してください（ダウンロードは Cloudflare のエッジノード経由で配信され、GitHub への到達性に依存しません）。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                 | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                             |
| ---------------------------------------- | ------------------------------------------------ |
| `CC-Switch-v3.20.2-Windows.msi`          | **推奨** - MSI インストーラ、自動更新対応        |
| `CC-Switch-v3.20.2-Windows-Portable.zip` | ポータブル版、解凍してすぐ使用、レジストリ不使用 |

Windows ARM64 デバイスでは、ファイル名に `arm64` を含む成果物を選んでください。

#### macOS

| ファイル                         | 説明                                                 |
| -------------------------------- | ---------------------------------------------------- |
| `CC-Switch-v3.20.2-macOS.dmg`    | **推奨** - DMG インストーラ、Applications へドラッグ |
| `CC-Switch-v3.20.2-macOS.zip`    | 解凍後 Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.20.2-macOS.tar.gz` | Homebrew でのインストールと自動更新用                |

Homebrew でのインストール：

```bash
brew install --cask cc-switch
```

アップデート：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux の成果物は **x86_64** と **ARM64**（`aarch64`）の両アーキテクチャで提供されます。ファイル名のアーキテクチャ表記を、お使いのマシンの `uname -m` の出力に合わせて選んでください：

- `CC-Switch-v3.20.2-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.2-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を利用                              |
| その他 / 不明な場合                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

## [3.20.1] - 2026-08-28

> 本リリースは Codex まわりの 2 つの大きな課題を解決します。**Codex CLI 0.149 への対応**——サードパーティ切り替えが 401「Missing API key」で失敗する問題の根治です。切り替えは config-only になり、キーはプロバイダ自身のテーブルに書かれ、`auth.json` には二度と入りません。0.149 が起動を拒否する一連の旧設定形状も、切り替えのたびに自動修復されます。もうひとつは **同じ ChatGPT Team ワークスペースの複数アカウントが互いを上書きしなくなったこと**——既存の管理対象アカウントは 1 回ずつ再ログインが必要です（アップグレード時の注意を参照）。データ信頼性の修正も 3 件：プロバイダ編集は必ず live 設定に届き、Codex の編集ダイアログが別カードのキーを表示することはなくなり、復元が手書きのプロンプトファイルを消すこともなくなりました。使用量側には「セッションログの自動スキャン」スイッチが加わり、大きなセッションファイルのスキャンは秒単位からミリ秒単位になりました。本リリースには**データベースマイグレーション（v17 → v18）が含まれます**——マイグレーション前にバックアップが自動作成され、ダウングレードにはその復元が必要です。

### ハイライト：本リリースでできること

- **Codex CLI ≥ 0.149 でサードパーティプロバイダを普通に切り替える**（[#6744](https://github.com/farion1231/cc-switch/issues/6744)）：0.149 以降、カスタムプロバイダは `auth.json` から環境認証情報を継承しなくなり、旧来の既定方式（キーを `auth.json` だけに書く）で行われたサードパーティ切り替えはすべて 401 で失敗していました。切り替えは全面的に config-only になりました——キーはプロバイダ自身の `[model_providers.*]` テーブル（`experimental_bearer_token`、Codex 0.48 から対応）に入り、`auth.json` は純粋な公式 ChatGPT ログインファイルに戻ります。
- **同じ Team ワークスペースの複数の ChatGPT アカウントを安全に共存させる**（[#6780](https://github.com/farion1231/cc-switch/pull/6780)、[#2245](https://github.com/farion1231/cc-switch/issues/2245) を修正）：これまでアカウントはワークスペース ID をキーにしていたため、同じ Team の 2 人のメンバーは 1 件のレコードに統合され、後からログインした人が先の人のトークンを黙って上書きしていました。同一ワークスペースのログインは別々のアカウント行として共存し、引き継ぎ経由のリクエストは紐付けアカウントと照合されます——請求が別のメンバーに載ることはありません。
- **「保存しました」を信じる**（[#6779](https://github.com/farion1231/cc-switch/pull/6779)）：クラッシュで残った引き継ぎバックアップ行のせいで、アクティブなプロバイダの編集がデータベースだけを更新し、実際の設定ファイルがまったく変わらないことがありました。所有権判定は作り直され、編集は必ず live 設定に届きます。
- **編集ダイアログでそのカード自身のキーを見る**（[#6534](https://github.com/farion1231/cc-switch/pull/6534)、[#6414](https://github.com/farion1231/cc-switch/issues/6414) を修正）：共有の `auth.json` にはプロバイダの身元がなく、アクティブな Codex プロバイダを編集すると別カードの残置キーが表示され——保存すると固定化され——同じ Base URL を共有するカードのキーが互いに収斂していました（「model not found」）。フォームは `config.toml` 内のそのカード自身の bearer token からキーを再構築します。
- **安心してバックアップを復元する**（[#6810](https://github.com/farion1231/cc-switch/pull/6810)、[#6778](https://github.com/farion1231/cc-switch/issues/6778) を修正）：クラウドスナップショットに有効なプロンプトがひとつもないアプリについて、WebDAV/S3 ダウンロードやバックアップインポートが手書きの `CLAUDE.md` / `AGENTS.md` / `GEMINI.md` / `SOUL.md` を空に切り詰めることはなくなりました。
- **バックグラウンドのセッションスキャンをオフにする**：使用量ページに「セッションログの自動スキャン」スイッチが加わりました。オフにすると手動モードになり、「今すぐ同期」を押したときだけローカルのセッションログをスキャンします。プロキシ引き継ぎのリクエスト計上はリアルタイムでデータベースに記録され、セッションファイルを読まないため、どちらでも記録は続きます。
- **OpenCode Go のサブスクリプション残量を見る**：使用量スクリプトの Token Plan 照会が OpenCode Go を認識し、5 時間 / 週 / 月の 3 つのウィンドウの使用率とリセット時刻が使用量カードとトレイに表示されます。
- **macOS でターミナルに Otty を選ぶ**（[#6620](https://github.com/farion1231/cc-switch/pull/6620)）：セッション再開・プロバイダターミナル・ツールコマンドの 3 か所で選べます。
- **大きなセッションファイルのスキャンを秒からミリ秒にする**：Claude セッションログはバイトカーソルの増分スキャンに移行し、12 MB のアクティブなセッションファイルは全読み 6.04 秒から増分 9.3 ミリ秒になりました。

---

### 利用ガイド

- **[プロバイダの追加](/ja/docs?section=providers&item=add)**：Codex config-only 切り替え後のプロバイダ管理の入口です。
- **[使用量統計](/ja/docs?section=proxy&item=usage)**：セッションスキャンスイッチと Token Plan 残量照会の集計基準。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

本リリースの主軸は Codex にあり、出発点は上流の互換性の断絶です。Codex CLI 0.149 は認証情報の継承を厳格化し、カスタムプロバイダは `auth.json` の環境認証情報を読まなくなりました——旧来の既定方式で書かれたサードパーティ切り替えはすべて 401 で失敗します。CC Switch の答えはパッチではなく再設計です。サードパーティ切り替えは config-only になり——キーはプロバイダ自身の設定テーブルに入り、`auth.json` は純粋な公式 ChatGPT ログインファイルに戻ります。あわせて、0.149 が読み込みを拒否する一連の旧設定形状（予約 id を占有する古いテーブル、`name` のないテーブル、トップレベル `openai_base_url` の旧式ルーティング）は、切り替えと引き継ぎ投影のたびに自動修復され、新しい事前検証が 0.149 の読み込めない組み合わせを名指しで拒否します——「切り替え成功」の後に Codex が起動しない、という事態の代わりに。

第 2 の主軸はアカウントとデータの安全です。同じ ChatGPT Team ワークスペースのメンバーが認証センターで互いを上書きすることはなくなり（既存の管理対象アカウントは 1 回の再ログインが必要）、プロバイダ編集は必ず live 設定に届き、Codex の編集ダイアログが別カードのキーを混入させることも、復元が手書きのプロンプトファイルを消すこともなくなりました。使用量側では、セッションスキャンに自動/手動スイッチとバイトカーソル増分スキャン（6.04 秒 → 9.3 ミリ秒）が加わり、Claude セッション計上の正確性の欠陥も 3 件修正されました——これが本リリース唯一のデータベースマイグレーション（v17 → v18）の由来です。

**リリース日**：2026-08-28

**変更規模**：26 commits | 66 files changed | +7,474 / -1,000 lines

---

### 新機能

#### セッションログスキャン：自動/手動モード

使用量ページに「セッションログの自動スキャン」カードとスイッチが加わりました（既定はオン、アップグレード後の挙動は不変です）。オフにするとバックグラウンドのセッションスキャンは起動時の初回分も含めてすべて停止し、手動の入口として「今すぐ同期」ボタンが現れ、完了時にインポート件数・スキャンファイル数・エラー数を通知します。プロキシ引き継ぎのリクエスト計上はリアルタイムでデータベースに記録されセッションファイルを読まないため、スイッチに関係なく記録が続きます。起動時のコスト補填（データベースの既存行だけを修正）も手動モードで引き続き実行されます。

#### OpenCode Go サブスクリプション使用量

使用量スクリプトの Token Plan 照会が OpenCode Go を認識し、5 時間 / 週 / 月の 3 つのウィンドウの使用率とリセット時刻を、既存のクォータ階層表示を再利用して使用量カードとトレイに表示します。エンドポイントは Bearer 認証のみ（`x-api-key` しか受け付けない推論側とちょうど正反対）。キーは有効でも Go サブスクリプションがない場合は、汎用の認証エラーではなく専用のメッセージ（HTTP 403）を表示し、使用量ゼロのウィンドウでは上流のプレースホルダーのリセット時刻を捨て、認識できないレスポンス形状では空のカードではなくエラーを報告します。Claude Code・Claude Desktop・Codex・OpenCode・Pi で新規追加した OpenCode Go プロバイダは照会を自動で有効化します。OpenCode Zen の従量課金は意図的に対象外です——このプランには上流に使用量 API がありません。

#### Otty ターミナル対応（macOS）

「Otty」が macOS のターミナル選択肢に加わり、セッション再開・プロバイダターミナル・ツールコマンドの 3 つの入口をカバーします。起動時はまず Otty CLI 経由で既存ウィンドウの新しいタブを試み、次に新しい Otty ウィンドウへフォールバックします。プロバイダターミナルとツールコマンドは失敗時にさらに Terminal.app へフォールバックしますが、セッション再開の失敗はそのままエラーを報告し——Otty CLI が見つからない場合は明示的なインストール案内つき——コマンドをクリップボードにコピーします。CLI の探索はアプリバンドル（システムとユーザー単位）・Homebrew のパス・PATH を調べます。ユーザーマニュアルの macOS ターミナル表も修正されました——Kaku と Warp は以前から対応していたのに表に載っていませんでした。（[#6620](https://github.com/farion1231/cc-switch/pull/6620)）

---

### 変更

#### Codex のサードパーティ切り替えは config-only になりました

サードパーティ Codex プロバイダへの切り替えは、API キーをそのプロバイダ自身の `[model_providers.*]` テーブル（`experimental_bearer_token` フィールド、Codex 0.48 から対応）に書き込み、**`auth.json` には二度と書きません**——`auth.json` は純粋な公式 ChatGPT ログインファイルに戻ります。背景は、Codex 0.149 がカスタムプロバイダによる `auth.json` の環境認証情報の継承をやめたことです。旧来の既定方式（キーを `auth.json` だけに書く）で行われたサードパーティ切り替えは、それ以来 401 で失敗していました。

「直接切替時に公式ログインを保持」スイッチの意味はひとつだけになりました。オンなら公式 ChatGPT ログインはサードパーティ切り替えを通じて一切触れられません。オフなら `auth.json` を API キーで上書きする代わりに**削除**します（削除に失敗すると、公式ログインが Codex 設定ディレクトリに残っている旨の警告が表示されます）。2 つの安全ゲートは保持モードに限らず**サードパーティ切り替えのたびに**実行されます。キーがあるのに受け皿となるプロバイダテーブルがない設定、キーがないのに公式ログインへフォールバックしてしまう設定（自前の認証情報のない `requires_openai_auth = true`、あるいは裸のトップレベル `openai_base_url` ルーティング）は、どちらも名指しで拒否されます——空設定のサードパーティカード（これまで黙って `auth.json` に相乗りしていました）も含めてです。アクティブなキー付きサードパーティテーブルの `requires_openai_auth` は直接切り替えのたびに保持スイッチへ合わせて刻印し直され、Codex のログイン画面はディスク上の実態と一致します。（[#6744](https://github.com/farion1231/cc-switch/issues/6744)、[#6746](https://github.com/farion1231/cc-switch/pull/6746)）

#### TeamoRouter プリセットが teamorouter.cn へ移行

8 アプリのプリセットはすべて `api.teamorouter.cn` を指すようになり、旧 `.com` エンドポイントは Claude Code・Claude Desktop・Codex・Grok Build で選択・速度測定可能なフォールバック候補として登録されます。保存済みの既存 TeamoRouter プロバイダは、それぞれ保存時の Base URL を保ちます。

---

### 修正

#### 同一ワークスペースの ChatGPT アカウントが認証センターで統合されなくなりました

管理対象の Codex OAuth アカウントは `chatgpt_account_id` をキーにしていましたが、これは人ではなく ChatGPT ワークスペースを識別する値です。同じ Team ワークスペースの 2 人のメンバーは 1 件のレコードに統合され、後のログインが先のトークンを黙って上書きし、プロバイダの紐付けは最後にログインした人を指していました。アカウントはローカルの識別子をキーにし、ユーザー身元の証明として OIDC subject を保持するようになり、同一ワークスペースのログインは別々の行として共存します。引き継ぎ経由のリクエストは、さらに紐付けアカウントの live トークンと照合されます。別のメンバーのログイン状態を保持したままの Codex セッションは、誤った身元で転送される代わりに「Codex を再起動してください」という明確なエラーを受け取り、外向きのワークスペースヘッダは常にクライアントの自己申告ではなくアカウント紐付けに由来します。CLI がローテーションしたリフレッシュトークンの取り込みと、アカウント削除時の `auth.json` 削除は、いずれも証明可能な所有権を要求するようになりました——CC Switch が同一ワークスペースの別メンバーのログインを取り込んだり削除したりすることはもうできません。各アカウント行はその場で「再ログイン」（紐付けは保持）でき、デバイスログインのキャンセルや置き換えは保留中のフローを CC Switch 内部で破棄します——放置されたブラウザ認可が数分後にコミットされてアカウントを黙って上書きすることはできません。正しい JWT の形をしていない id_token は一切の身元を生みません——不正な形式や切り詰められたトークンがユーザーの代わりになることはありません。（[#6780](https://github.com/farion1231/cc-switch/pull/6780)、[#6831](https://github.com/farion1231/cc-switch/pull/6831)、[#2245](https://github.com/farion1231/cc-switch/issues/2245) を修正）

#### Codex 0.149 互換性修復の一群：既存設定が Codex の起動を妨げなくなりました

Codex 0.149 に読み込みを拒否させる一連の設定形状——ユーザーには「CC Switch は切り替え成功と言うのに Codex が起動しない」と見えていました——が、プロバイダ切り替えと引き継ぎ投影のたびに自動修復されるようになりました。具体的には：古い引き継ぎ投影が書いた `[model_providers.openai]` / `.ollama` / `.lmstudio` の残置テーブル（予約 id の上書きは検証エラーになります）は CC Switch 自有の id へ無損失で改名され、読み込み可能な形に正規化されます。`name` のないプロバイダテーブルは補填されます（0.149 は名無しテーブルが 1 つでもあると設定全体を拒否します——Bedrock テーブルは意図的に名無しのままです。名前を付けると組み込みのマージが壊れるためです）。使用可能なキーを持つ旧式のトップレベル `openai_base_url` ルーティングは正規のカスタムプロバイダテーブルへ移行されます（キーのないルーティングは代わりに切り替え時の安全ゲートに拒否されます）。新しい事前検証は 0.149 の読み込めないフィールドの組み合わせを、問題のテーブルを名指しして拒否します——「切り替え成功」として書き出す代わりに。組み込み `openai` プロバイダへルーティングされたカードの引き継ぎは、予約テーブルを作る代わりに公式対応のトップレベル設定を使い、`ollama` / `lmstudio` へルーティングされたカードの引き継ぎは明示的なエラーで失敗します。予約 id リストは上流と完全に一致し（大文字小文字を区別。`amazon-bedrock-runtime` を追加、旧 `oss` / `ollama-chat` は通常のカスタムプロバイダとして扱われ、キーがようやく自分のテーブルに届きます）、インラインの `model_providers` テーブルも注入トークンを受け取ります——死んだトップレベルフィールドが残る代わりに。

#### 拒否された切り替えが、拒否されたカードを壊さなくなりました

live 書き込みの検証は、現在プロバイダのポインタが動く前の事前検証として実行されるようになりました。以前は書き込み層の拒否が `current` のコミット後に起きていたため、次の切り替えが古い live 設定を拒否されたプロバイダの保存済み設定へ書き戻していました。

#### プロバイダ編集は必ず live 設定ファイルに届きます

クラッシュや復元失敗で残った引き継ぎバックアップ行のせいで、アクティブなプロバイダの保存（Claude Desktop を除く）が引き継ぎ経路に乗ってしまい——データベースとバックアップ行だけを更新し、実際の設定ファイルは古いエンドポイントと古いキーのまま無期限に放置されていました。所有権は引き継ぎの実際の証拠を要求する単一の述語で判定されるようになりました（live ファイル内のプレースホルダー、またはプロキシが有効かつ稼働中でバックアップ行がある、または切り替え処理がアプリ単位のロックとバックアップ行を併せ持つ）。古いバックアップ行は書き込みを乗っ取る代わりに、編集されたプロバイダに合わせて更新されます。ユニバーサルプロバイダの保存は、生成された各子設定を、それをアクティブプロバイダとするアプリの live 設定へ再投影し、失敗をアプリ名つきで個別報告します——一律「成功」と言う代わりに。（[#6779](https://github.com/farion1231/cc-switch/pull/6779)）

#### Codex 編集ダイアログが別のプロバイダのキーを表示しなくなりました

公式ログイン保持が有効なとき、`auth.json` はプロバイダの身元を持たない共有スロットであり、編集ダイアログはフォームの初期値としてそれを優先していました——アクティブな Codex プロバイダを編集すると、別カードの残置キーが表示され、保存で固定化され、同じ Base URL を共有するカードのキーが互いに収斂していました（「model not found」エラー）。ダイアログは `config.toml` 内のそのプロバイダ自身の bearer token からキーを再構築するようになりました。公式カテゴリと OAuth 専用のプロバイダは影響を受けません。また `config.toml` に自前の bearer token を持たないカード——旧バージョンや手書き保守の形状で、本リリースからはサードパーティ切り替えのたびに書き込まれます——は従来どおり live の `auth.json`（手動編集を含む）を読み続けます。（[#6534](https://github.com/farion1231/cc-switch/pull/6534)、[#6414](https://github.com/farion1231/cc-switch/issues/6414) を修正）

#### 復元が管理外のプロンプトファイルを消さなくなりました

スナップショットにあるアプリの有効なプロンプトがひとつもない場合、WebDAV/S3 ダウンロードやバックアップインポートはそのアプリの live プロンプトファイル（`CLAUDE.md` / `AGENTS.md` / `GEMINI.md` / `SOUL.md`）を空に切り詰めていました——同期ペイロードに一度も含まれたことのない、ローカルの手書き内容を破壊していたのです。そのような復元はファイルに一切触れなくなりました。プロンプトパネルから最後のプロンプトを無効化した場合は、従来どおりファイルをクリアします。（[#6810](https://github.com/farion1231/cc-switch/pull/6810)、[#6778](https://github.com/farion1231/cc-switch/issues/6778) を修正）

#### リカバリ画面の終了ボタンが本当に終了するようになりました

`process:allow-exit` 権限が欠けていたため、v3.20.0 では「データベースバージョンが新しすぎる」リカバリ画面の終了ボタンと、設定読み込み失敗後の終了呼び出しが、どちらも IPC 層に黙って拒否されていました。終了ボタンは何も起こさず（ウィンドウを閉じれば終了できました）、設定読み込み失敗後はアプリが意図された終了の代わりに通常の UI へ進んでいました。この問題は @SaladDay さんが [#6567](https://github.com/farion1231/cc-switch/pull/6567) でより早く独立に発見し、先に修正していたものです。

#### Claude セッション計上の正確性修正 3 件

増分スキャナとともに、いずれも Claude セッションログ経路のデータ正確性修正が 3 件入りました。書き込み途中のログ行は、旧来の行番号カーソルに恒久的にスキップされていました（未完成の末尾がカーソルを進めてしまい、完成後のメッセージは二度とインポートされません）——バイトカーソルは完全な行までしかコミットしないため、そのメッセージは次のラウンドで取り込まれます。外部で切り詰められた・書き換えられたセッションファイルは**決して再取り込みしません**。30 日ロールアップが明細行をすでに整理した後の再インポートは合計を恒久的に水増しするため、カーソルは新しいファイル末尾に固定され、スキップされた範囲は黙って捨てられる代わりに同期結果のエラー一覧に報告されます（切り詰めはカーソルのファイル超過で、同サイズの書き換えはカーソル前バイトのフィンガープリントで検出します）。ファイル途中の読み取りエラーは、コミット済みの進捗を保持して次のラウンドに同じ位置から再開し、報告されます——きれいな成功を返す代わりに。カーソルの事前取得に失敗した場合はそのラウンドを中止します——初回スキャンのように振る舞って履歴を二重インポートする代わりに。

---

### パフォーマンス

#### Claude セッションログ：バイトカーソルによる増分スキャン

各スキャンラウンドは、最後にコミットしたバイトオフセットへ直接シークし、追記された分だけを読みます——変更のあったファイルを最初から最後まで読み直す代わりに。変更に付属するベンチマークでは、12 MB のアクティブなセッションファイルが全読み解析 6.04 秒から増分読み取り 9.3 ミリ秒になりました。Claude・Gemini・OpenCode・Grok Build・Pi のファイル単位カーソルは、ファイルごとの照会の代わりにインポーターごとに毎ラウンド 1 回のテーブル読み取りで事前取得されます。Claude 経路では各ファイルのインポートとカーソル前進が単一トランザクションでコミットされます。1,017 個のセッションファイル（409 MB）の凍結スナップショット再生では、旧スキャナと完全に一致する集計が得られました。スキーマのマイグレーション（v17 → v18）が必要で、NULL 許容の 2 列——バイトカーソルと末尾フィンガープリント——を追加します。既存の行番号カーソルは初回スキャンでその場で変換され、何も再インポートしません。

#### Pi セッション重複排除がアイデンティティインデックスを使うようになりました

統合された重複排除クエリ（2 つのアイデンティティ列にまたがる OR）はデータソース接頭辞しか絞り込めず、解析レコードごとに台帳の Pi 区画全体を走査していました——Pi のインポートは使用量履歴が増えるほど遅くなっていました。同一の結果を返すインデックス活用の点照会に分割され、インポート時間は履歴の規模で劣化しなくなりました。（[#6667](https://github.com/farion1231/cc-switch/pull/6667)）

---

### アップグレード時の注意

#### 本リリースにはデータベースマイグレーションが含まれ、ダウングレードにはバックアップの復元が必要です

スキーマは v17 から v18 へ移行します（セッションスキャンのカーソルテーブルにバイトカーソルと末尾フィンガープリントの 2 列を追加）。マイグレーション前にバックアップが自動作成されます。本リリースを一度実行すると、旧バージョンの CC Switch はデータベースを開けなくなります——ダウングレードにはそのバックアップの復元が必要です。旧来の書き込み途中行の欠陥がすでに取りこぼした使用量エントリは遡って回収しません——その再取り込みは、ロールアップ済み履歴の再インポートと区別できないためです。

#### 既存の Codex OAuth アカウントは 1 回の再ログインが必要です

本リリース以前に追加された管理対象 ChatGPT（Codex OAuth）アカウントはすべて、認証センターの該当アカウント行で「再ログイン」を押すまで隔離状態になります——旧レコードは ChatGPT ワークスペース ID をアカウントキーとして使い、個別に記録されたユーザー身元を持たないため、通常のトークン更新では旧レコードがどのユーザーのものか証明できません。プロバイダの紐付けは保持され、再ログインはアカウントをその場で更新します。必ずアカウント行の「再ログイン」ボタンを使ってください。「アカウントを追加」から再ログインしても 2 件目のレコードが作られるだけで（ログインはもうワークスペース単位で統合されません）、旧レコード——およびそれに紐付いたプロバイダ——は隔離されたままです。（[#6780](https://github.com/farion1231/cc-switch/pull/6780)）

#### Codex 0.48 より前のバージョンはサードパーティ認証を失います

config-only 切り替えが書き込むプロバイダテーブルのトークンフィールドを、0.48 より前の Codex は一切読みません。古い Codex をお使いの場合はアップグレードしてください。

#### 保持スイッチがオフのとき、サードパーティへの切り替えは auth.json を削除します

「直接切替時に公式ログインを保持」スイッチが**オフ（既定）**のとき、サードパーティ Codex プロバイダへの切り替えは `auth.json` を API キーで上書きする代わりに**削除**するようになりました。ChatGPT ログインを取り戻すには：認証センターのアカウントに紐付いた公式プロバイダへ切り替えれば、ログインは保存済みアカウントから完全に書き戻されます。Codex CLI 自身のログインに追従する紐付けなしの公式カードの場合は `codex login` の実行が必要です。公式ログインをサードパーティ切り替え越しに残したい場合は、スイッチをオンにしてください。

#### これまで「動いていた」一部の Codex カードは切り替え時に拒否されるようになります

空設定のサードパーティカード（キーの受け皿となるテーブルがない）、および `requires_openai_auth = true` や裸の `openai_base_url` ルーティングで公式ログインを借用していたキーなしカードは、名指しで拒否されるようになりました。そうしたカードには正規の `[model_providers.<id>]` エントリか API キーを追加してください。

#### 既存の Codex 設定は、0.149 が必要とする範囲で次回の live 書き込み時に書き換えられます

使用可能なキーを持つ旧式 `openai_base_url` ルーティングは `[model_providers.cc-switch]` テーブルになり、予約 id を占有する残置テーブルは CC Switch 自有の id へ改名され、欠けている `name` フィールドは補填されます。アクティブなキー付きサードパーティテーブルの `requires_openai_auth` は切り替えのたびに保持スイッチへ合わせて上書きされます——そのテーブルに手動設定した値は切り替え後には残りません。

#### 切り詰め・外部書き換えされた Claude セッションログは、設計として恒久的にスキップされます

書き換えられた範囲は再取り込みされず（再取り込みは整理済みロールアップとの二重計上になります）、スキップは同期結果のエラー一覧に報告されます。

#### #6534 修正以前にすでに混入したキーは自動修復されません

同じ Base URL を共有する Codex プロバイダのキーがすでに 1 つに収斂している場合は、影響を受けた各カードで正しいキーを一度入力し直してください。

#### 復元の挙動変更（#6810）

あるアプリの有効なプロンプトがひとつもないスナップショットを復元しても、そのアプリの live プロンプトファイルは保持されるようになりました——プロンプトパネルではすべて無効と表示されていても、クライアントは古い内容を読み込み続けます。クリアしたい場合は、パネルでプロンプトを有効化してから無効化してください（またはファイルを直接編集してください）。

#### ユニバーサルプロバイダの保存は明示的に失敗することがあります

生成された子設定をアクティブプロバイダとするアプリの live 設定ファイルへの書き込みに失敗した場合、保存はそのアプリ名を挙げてエラーを報告します。データベースのレコードは保存済みです——同期を再試行するか、そのアプリのプロバイダを一度切り替え直してください。

#### 既存の TeamoRouter プロバイダは `api.teamorouter.com` のままです

プリセットから追加し直すか、Base URL を編集すれば `.cn` へ移行できます。

#### OpenCode Go の使用量照会は、本リリース以降に追加したプロバイダのみ自動で有効になります

既存のカードでは、使用量スクリプト設定を開いて Token Plan テンプレート → OpenCode Go を一度選んでください。

---

### リスク通知

#### 継続してお伝えしている注意事項

**xAI Grok OAuth サインイン**：公式 Grok CLI の公開 OAuth クライアント識別情報を再利用しており、利用によってアカウントの制限や停止につながる恐れがあります——詳細は [v3.18.0 release notes](/ja/changelog/3.18.0#リスク通知) を参照してください。

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**SuperGrok の残量照会**：プロバイダカードの残量表示は grok.com の非公開の課金エンドポイントに依存しており、xAI がインターフェースを変更すると機能しなくなる可能性があります——詳細は [v3.19.0 release notes](/ja/changelog/3.19.0#リスク通知) を参照してください。

**サードパーティプロバイダへのルーティング**：CC Switch のローカルプロキシで Codex・Claude Desktop・Grok Build のリクエストを変換してサードパーティのプロバイダへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダごとに異なります。利用前に対象プロバイダの利用規約をお読みください。

上記の機能を有効にした時点で、ユーザーは関連するリスクを自ら引き受けることになります。CC Switch は、これらの機能の利用に起因するアカウントの制限・警告・サービス停止について、一切の責任を負いません。

---

### 謝辞

本リリースの 26 コミットのうち 8 は 5 名の外部コントリビューターによるものです。

#### コード貢献

- @SaladDay さんに感謝します：ワークスペースアカウント分離の主軸全体（[#6780](https://github.com/farion1231/cc-switch/pull/6780)）、JWT 身元解析の整合（[#6831](https://github.com/farion1231/cc-switch/pull/6831)）、Pi セッション重複排除のインデックス化（[#6667](https://github.com/farion1231/cc-switch/pull/6667)）。終了ボタンの権限欠落も、[#6567](https://github.com/farion1231/cc-switch/pull/6567) でより早く独立に発見し先に修正されたのは同氏です。
- @YUZHEthefool さんに感謝します：プロバイダ編集の live 設定への必達（[#6779](https://github.com/farion1231/cc-switch/pull/6779)、@BingZi-233 さんとの協働）と、Codex 編集ダイアログのキー混入修正（[#6534](https://github.com/farion1231/cc-switch/pull/6534)）——「修正」章のデータ正確性の 2 大項目はこの仕事です。
- @SailingLoong さんに感謝します：復元時の管理外プロンプトファイルの保全（[#6810](https://github.com/farion1231/cc-switch/pull/6810)）。
- @yovinchen さんに感謝します：Otty ターミナル対応（[#6620](https://github.com/farion1231/cc-switch/pull/6620)）。
- @ISuuuu さんに感謝します：WSL2 契約テストのプリビルドバイナリ実行化（[#6472](https://github.com/farion1231/cc-switch/pull/6472)）。

#### 問題報告

- [#6744](https://github.com/farion1231/cc-switch/issues/6744) で Codex 0.149 の認証情報継承の変化を正確に報告してくださった @hlwhl さんに感謝します——本リリース最大の主軸の方向を直接定めたうえ、最初に修正 PR（[#6746](https://github.com/farion1231/cc-switch/pull/6746)）を提案してくださったのも同氏です。
- Team ワークスペースのアカウント上書き問題の報告者の皆さんに感謝します：@cp7553479 さん（[#2245](https://github.com/farion1231/cc-switch/issues/2245)）、@Smilenize さん（[#5885](https://github.com/farion1231/cc-switch/issues/5885)）、@yingjiezhao0820 さん（[#6688](https://github.com/farion1231/cc-switch/issues/6688)）、@buqi759 さん（[#6738](https://github.com/farion1231/cc-switch/issues/6738)）。
- キー混入一族の報告者の皆さんに感謝します：@Joaging さん（[#6414](https://github.com/farion1231/cc-switch/issues/6414)）、@KawaiiSh1zuku さん（[#6594](https://github.com/farion1231/cc-switch/issues/6594)）、@Michael-py001 さん（[#6827](https://github.com/farion1231/cc-switch/issues/6827)）。
- WebDAV 復元による AGENTS.md 消失を報告してくださった @gyzerocc さん（[#6778](https://github.com/farion1231/cc-switch/issues/6778)）に感謝します——トリガー条件が正確に特定されていました。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) からお使いのシステムに合ったビルドをダウンロードするか、公式サイト [ccswitch.io](https://ccswitch.io) から入手してください（ダウンロードは Cloudflare のエッジノード経由で配信され、GitHub への到達性に依存しません）。

#### システム要件

| システム | 最低バージョン             | アーキテクチャ                      |
| -------- | -------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降            | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降   | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                   | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                              |
| ---------------------------------------- | ------------------------------------------------- |
| `CC-Switch-v3.20.1-Windows.msi`          | **推奨** - MSI インストーラ、自動更新対応         |
| `CC-Switch-v3.20.1-Windows-Portable.zip` | ポータブル版、解凍してすぐ使用、レジストリ不使用  |

Windows ARM64 デバイスでは、ファイル名に `arm64` を含む成果物を選んでください。

#### macOS

| ファイル                         | 説明                                                  |
| -------------------------------- | ----------------------------------------------------- |
| `CC-Switch-v3.20.1-macOS.dmg`    | **推奨** - DMG インストーラ、Applications へドラッグ  |
| `CC-Switch-v3.20.1-macOS.zip`    | 解凍後 Applications へドラッグ、Universal Binary      |
| `CC-Switch-v3.20.1-macOS.tar.gz` | Homebrew でのインストールと自動更新用                 |

Homebrew でのインストール：

```bash
brew install --cask cc-switch
```

アップデート：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux の成果物は **x86_64** と **ARM64**（`aarch64`）の両アーキテクチャで提供されます。ファイル名のアーキテクチャ表記を、お使いのマシンの `uname -m` の出力に合わせて選んでください：

- `CC-Switch-v3.20.1-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.1-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を利用                          |
| その他 / 不明な場合                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.20.0] - 2026-08-18

> 本リリースは 3 つの構造的な主軸で成り立っています。**Pi が 9 番目の管理対象アプリになりました**——プロバイダ・プロンプト・Skills・セッションブラウザ・使用量統計をひとつの場所で。**Codex が複数の ChatGPT アカウントに対応しました**——認証センターに好きなだけサインインし、公式カードごとにアカウントを紐付け、切り替えで課金先を取り違えることはありません。そして **Claude Code 内蔵の WebSearch が GPT ルーティングでついに動くようになりました**。緊急の修正も 1 件あります。v3.19.2 は WSL パス上で既存設定の更新・切り替えができませんでした——該当するユーザーは本リリースへ直接アップグレードしてください。同じ Windows の一群には、バージョン検出の全面刷新（5 件の issue を一挙に修正）、起動時のちらつき修正、MSI レジストリキーの是正も含まれます。本リリースには**データベースマイグレーション（v16 → v17）が含まれます**——マイグレーション前にバックアップが自動作成され、ダウングレードにはその復元が必要です。

### ハイライト：本リリースでできること

- **CC Switch で Pi を管理する**：9 番目の管理対象アプリです（[#6064](https://github.com/farion1231/cc-switch/pull/6064)）。プロバイダフォームは Pi のネイティブスキーマに沿った構造化エディタで、58 のプリセットと 57 モデルの能力カタログを内蔵。プロンプトライブラリ、`SYSTEM.md` / `APPEND_SYSTEM.md` エディタ、スラッシュコマンドテンプレート、Skills、セッションブラウザ、インストール/アップグレードも揃っています。Pi 自身のログイン・既定プロバイダ・既定モデルには**一切触れません**。初回起動時に `models.json` 内の既存プロバイダをインポートします——[アップグレード時の注意](#pi-の初回起動は既存プロバイダのインポートと過去使用量の取り込みを行います)を参照してください。
- **ダッシュボードで Pi のセッション使用量を見る**：モデルごとのトークン・コスト・エラー・中断ターンを、専用の「Pi (Session)」ソースとアプリフィルタで表示。増分同期はファイルに追記された分だけを解析します（[#6463](https://github.com/farion1231/cc-switch/pull/6463)）。
- **Codex 公式プロバイダの追加時に認可済み ChatGPT アカウントを直接選ぶ**：認証センターに複数のアカウントをサインインし、新しい公式カードの作成時にドロップダウンから 1 つ選んで紐付けます。従来どおり、紐付けのない空の公式カード（Codex CLI 自身のログインに追従し、ローカルの access token を読む方式）も選べます。紐付けカードへの切り替えはそのアカウントの完全なトークン一式を書き込みます——素の `codex` CLI もそのアカウントとして動作し、自力で更新も可能です（[#3879](https://github.com/farion1231/cc-switch/pull/3879)、[#6535](https://github.com/farion1231/cc-switch/pull/6535)）。
- **GPT ルーティングで Claude Code 内蔵の WebSearch を使う**：検索は上流で実行され、結果は引用付きで返り、回数は使用量に計上されます。新しい Codex クライアントが呼ぶ Alpha Search エンドポイントも 404 ではなくなりました（[#5681](https://github.com/farion1231/cc-switch/pull/5681)）。
- **v3.19.2 の WSL 障害から抜け出す**：v3.19.2 は `\\wsl.localhost` パス上で既存設定の更新・切り替えができず（[#6188](https://github.com/farion1231/cc-switch/issues/6188)）、そのバージョン内に回避策はありません——本リリースへ直接アップグレードしてください。CI は今後、実際の WSL2 ファイルシステム上でテストを実行します（[#6233](https://github.com/farion1231/cc-switch/pull/6233)）。
- **Windows のバージョン検出をターミナルと同じ目線にする**：検出はレジストリ PATH（ユーザー＋マシン）をマージし、スタンドアロンインストーラのディレクトリを走査し、PATH の既定を最優先で探します——アプリ内自己更新後の「未インストール」、winget 版 Claude Code の未検出、古い npm shim による新バージョンの隠蔽という 5 件の issue 一族を一挙に修正しました（[#6284](https://github.com/farion1231/cc-switch/pull/6284)）。
- **モデルごとに実際へ対応する思考レベルを宣言する**：Codex モデルカタログは 8 つの標準レベルからのモデル単位の複数選択と既定値に対応し、各プリセットはベンダー文書に基づく実レベルを事前設定済みです（[#6228](https://github.com/farion1231/cc-switch/pull/6228)）。
- **バックアップを信頼する**：SQL バックアップは全値を忠実に往復し、切り詰められたファイルはインポート前に拒否されます（[#6146](https://github.com/farion1231/cc-switch/pull/6146)）。バックアップファイルはアトミックに公開され、復元はまずステージングデータベースで検証し、`.db` 復元は各アプリの live 設定を再構築し、すべての同期/復元経路は厳密に直列実行されます（[#6147](https://github.com/farion1231/cc-switch/pull/6147)）。
- **数百のモデルから直接検索する**：全アプリのモデルドロップダウンが入力フィルタ付きコンボボックスになり、モデル id とベンダー名の両方でマッチします（[#6285](https://github.com/farion1231/cc-switch/pull/6285)）。
- **白/黒のちらつきなしで起動する**：テーマは初回描画前に同期適用され、Windows ではページ読み込み完了までウィンドウが非表示のままです（[#6252](https://github.com/farion1231/cc-switch/pull/6252)）。

---

### 利用ガイド

本リリースの変更はプロバイダ管理と使用量統計に集中しています。以下のドキュメントとあわせてお読みください：

- **[プロバイダの追加](/ja/docs?section=providers&item=add)**：Pi と新プリセットの入口です。
- **[使用量統計](/ja/docs?section=proxy&item=usage)**：Pi セッション使用量の出所と集計基準、そして DeepSeek の価格改定が数字へ与える影響。
- **[リクエストルーティング](/ja/docs?section=proxy&item=routing)**：WebSearch ブリッジが適用されるルーティングのシナリオです。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

CC Switch v3.20.0 はほぼすべてのサブシステムにまたがり、軸は 3 つあります。1 つ目は対応範囲の拡大です。Pi が 9 番目の管理対象アプリとなり、プロバイダ編集からセッション使用量までエンドツーエンドで接続され、本リリース唯一のデータベースマイグレーション（v16 → v17、Pi 使用量の重複排除台帳）をもたらします。Codex 側では要望の多かった複数 ChatGPT アカウント管理が実現し、公式カードはアカウントを個別に紐付けられるうえ、意図的に自動フェイルオーバーから外れます——リトライが別アカウントに課金することは決してありません。2 つ目はプロキシ能力です。Claude Code 内蔵の WebSearch を OpenAI Responses と Codex OAuth バックエンドへブリッジし、Codex 単体の Alpha Search エンドポイントをセマンティックパススルーとして登録しました——「GPT ルーティングではウェブ検索が使えない」は過去の話です。

3 つ目は Windows とデータ信頼性の負債返済です。v3.19.2 の WSL 書き込みリグレッションのホットフィックス（実 WSL2 の CI カバレッジも追加）、レジストリ PATH に基づくバージョン検出の刷新、起動時のちらつき修正、v3.4.0 以来 MSI が書き込んでいたゴミレジストリキーの是正。バックアップと同期は外部コントリビューターの監査を経て二波の強化が入りました——値の完全往復、アトミックな公開、ステージング検証、厳密な直列化です。加えて、Codex の思考レベル体系の一巡（モデル単位のレベル＋ベンダー文書のレベル事前設定＋アグリゲータの方言修正）、プロバイダフォームの一貫性向上、macOS の日本語・中国語入力の修正、DeepSeek V4 のベンダー新価格への改定があります。

**リリース日**：2026-08-18

**変更規模**：69 commits | 284 files changed | +53,108 / -6,678 lines

---

### 新機能

#### Pi が 9 番目の管理対象アプリに

Pi は加算モードで動作します（OpenCode・Hermes と同型）。プロバイダの有効化は `~/.pi/agent/models.json` にキーが存在することと等価で、複数プロバイダが共存します。プロバイダフォームは Pi のネイティブスキーマに沿った構造化エディタです——API 形式、Pi の 7 段階にわたるモデル単位の思考レベルマップ、互換キー——58 のプリセット（フォームが提供する 5 つの API 形式のうち 4 つをカバー）と人手でレビューした 57 モデルの能力カタログを内蔵し、生 JSON エディタとモデル取得ボタンが補完します。既存ノードの未知フィールドはそのまま保持されます。すべての読み取り・変更・書き込みは内容リビジョン検査で守られ、別プロセスに変更されたファイルは競合エラーで拒否され、上書きされることはありません。

境界は意図的に引かれ、文書化されています。CC Switch は Pi の組み込みプロバイダを models.json に**決して**実体化せず、Pi の `auth.json` を**決して**読み書きせず、`defaultProvider` / `defaultModel` に**決して**触れません——Pi 自身のログインとモデル選択は Pi のものです。プロバイダ以外では：選んだ 1 件を Pi のグローバル `AGENTS.md` に書き込むプロンプトライブラリ（一致しない既存内容は先にライブラリ項目として自動バックアップ）、`SYSTEM.md`（Pi の基本プロンプトを置換）と `APPEND_SYSTEM.md` の専用エディタ、`~/.pi/agent/prompts/*.md` のスラッシュコマンドテンプレート管理、「存在＝有効」規則の Skills（CC Switch の所有でない同名 Skill は上書きも削除もしません）、JSONL セッションブラウザ、設定 → バージョン情報からの Pi インストール/アップグレードがあります。Pi にはネイティブの MCP レジストリがないため、意図的に MCP 同期から外れています。プロキシ引き継ぎ・フェイルオーバー・トレイ表示もありません——プロキシとフェイルオーバーのコマンドは、ローカルゲートウェイのないすべてのアプリを明示的に拒否するようになりました。死んだ設定を書き込むことはありません。（[#6064](https://github.com/farion1231/cc-switch/pull/6064)）

#### Pi のセッション使用量がダッシュボードに

新しいインポーターが Pi のセッションファイルを読み取り、専用の「Pi (Session)」ソースとアプリフィルタの下で、モデルごとのトークン・コスト・エラー・中断ターンを記録します。Pi は記録ごとに自前のコストを報告し、正の値であれば優先採用します。欠落またはすべてゼロの場合は CC Switch の価格表にフォールバックします。増分同期は各ファイルの末尾をフィンガープリントし、追記されたバイトだけを解析します。書き換えられたセッションや分岐したセッションは、新しい永続台帳——本リリースの v16 → v17 マイグレーションの理由である `session_usage_dedup` テーブル——で重複排除されます。この台帳は明細行の削除後も存続し、デバイスローカルに留まります（クラウド同期から除外、インポート時は保持）。Pi のセッションは Anthropic 系と OpenAI 系の API を混在させうるため、Pi を含む合計には無条件の数字ではなく「キャッシュ書き込みが不完全」の注記が付きます。（[#6463](https://github.com/farion1231/cc-switch/pull/6463)）

#### Codex：複数の ChatGPT アカウント、カードごとの紐付け

認証センターは任意の数の ChatGPT（Codex OAuth）サインインを保持できます。**Codex 公式プロバイダの追加時、フォーム内で認可済みアカウントから直接 1 つ選んで紐付けられます**——先にカードを作って後から設定し直す必要はありません。従来どおり、紐付けのない空の公式カード（Codex CLI 自身のログインに追従し、ローカルの access token を読む方式）も選べます。公式カードの数に制限はなく、両方式のカードが共存でき、紐付け・解除でカードの識別情報・エンドポイント・健全性履歴は保たれます。紐付けカードへの切り替えはそのアカウントの**完全なトークン一式**を `~/.codex/auth.json` に書き込みます——素の `codex` CLI もそのアカウントとして動作し、アクセストークンの寿命を超えて自力更新できます。同一アカウントで CLI がローテーションしたリフレッシュトークンは書き込み前に取り込まれるため、再切り替えが新しいログインを古いもので上書きすることはありません。

アカウント選択はラベル付きドロップダウンで、認証センターへ直接ジャンプできます。アカウント状態の**読み込み失敗**は「未サインイン」と誤読させる代わりに再試行付きの警告を表示し、次回保存時に静かに紐付けを解除することもなくなりました。サインアウトとアカウント削除はプロバイダ切り替えと直列化され、OAuth リクエストのタイムアウトは 10 分から 30 秒に短縮。サインアウトはネットワーク往復中のデバイスログインもキャンセルします——放棄されたフローがバックグラウンドで完了して静かにアカウントを復活させることはもうありません（[#6506](https://github.com/farion1231/cc-switch/pull/6506)）。引き継ぎ経由のリクエストは紐付けアカウントと照合されます。別の ChatGPT アカウントとして認証されたままの Codex セッションは、誤ったアカウントへ静かに課金する代わりに「Codex を再起動してください」という明確なエラーになります。（[#3879](https://github.com/farion1231/cc-switch/pull/3879)、[#6535](https://github.com/farion1231/cc-switch/pull/6535)、[#6506](https://github.com/farion1231/cc-switch/pull/6506)）

#### Codex モデルカタログ：モデル単位の思考レベル

Codex プロバイダフォームの各モデル行で、上流が実際に受け付ける思考レベルを宣言できるようになりました——8 つの標準レベル（none から ultra）からの複数選択と任意の既定値です——生成されるカタログはベーステンプレートを継承する代わりにそれらを Codex の選択肢へ運びます。未知の値は破棄され（タイプミスが Codex に届くことはありません）、明示的な既定値は宣言セットに対して検証され、上書きはネイティブ Responses と Chat 変換の両経路で有効です。プロキシ変換は同時に `ultra` を学びました。これまでルーティングされたプロバイダで最深レベルを選ぶと、拡張思考が静かに無効化されるか（Anthropic 経路）、effort パラメータが落ちていました。現在は上流の合法な最深レベルにマップされます。（[#6228](https://github.com/farion1231/cc-switch/pull/6228)、[#6181](https://github.com/farion1231/cc-switch/issues/6181)）

#### 各社プリセットにベンダー文書どおりの思考レベルを事前設定

プリセットは各ベンダーが実際に文書化しているレベルを搭載するようになりました——Volcengine Ark low/medium/high、DouBaoSeed minimal〜high、Hunyuan low/high、DeepSeek low/high/max、xAI Grok low/medium/high（`none` なし：思考は無効化できません）、Zhipu GLM none/high など——新規作成したプロバイダの Codex 選択肢は事実から始まります。Zhipu GLM では「思考を無効化」が Codex からそもそも選べるようになりました。2 つの Kimi プリセットは Moonshot 自身の接続ガイドに従い推論強度を有効化し（トップレベルの `reasoning_effort`、ゲートウェイが受け付けるレベルのみ）、Kimi For Coding は 1 モデルから公式の 4 モデルに拡大。百度 Qianfan Coding Plan プリセットはプラットフォーム文書化の `thinking` オブジェクトによる本物の思考オン/オフを獲得しました。レベルはベンダー文書またはベンダー自身の Codex カタログに由来し、実際に挙動が異なるレベルへ絞り込まれています——根拠が皆無のモデルは未設定のままです。

#### Claude Code WebSearch と Codex Alpha Search がローカルプロキシを通過

プロキシで行き止まりだった 2 つのウェブ検索経路が開通しました。Claude Code 内蔵の WebSearch ツールは OpenAI Responses と Codex OAuth バックエンドへブリッジされます。検索は上流で実行され、結果は引用を保持・統合した Anthropic 検索ブロックの組として返り、検索回数は使用量に計上されます。`max_uses` は Responses API が対応する箇所では `max_tool_calls` によりネイティブに強制されます。Codex OAuth バックエンドはそのパラメータを拒否するため、リクエストがホスト型ツールを強制する場合に限りストリーム途中の打ち切りでローカルに強制し、強制していないのに `max_uses` を持つリクエストは明示的にエラーとなります。Responses API が表現できない制約（`blocked_domains`、非直接の呼び出し元、`response_inclusion`、未知のツールバージョン）も同様に明示的に失敗し、指定より広く検索することはありません。ブリッジは Responses 変換経路のみが対象です——Chat Completions 上流はいまもホスト型 WebSearch を提供できません。これとは別に、Codex 単体の Alpha Search エンドポイントがセマンティックパススルーとして登録され、プロバイダ選択・認証・モデルマッピング・リトライ・ログの完全なパイプラインを備え、新しい Codex クライアントの 404 は終わりました。Claude-in-Codex ルーティングガイドは 3 言語で更新済みです。「GPT ルーティングではウェブ検索が使えない」は、これらの経路ではもう当てはまりません。（[#5681](https://github.com/farion1231/cc-switch/pull/5681)、[#5363](https://github.com/farion1231/cc-switch/issues/5363)、[#5378](https://github.com/farion1231/cc-switch/issues/5378)）

#### 百度 Qianfan Token Plan プリセット

Qianfan の Token Plan（個人版）——2026 年 7 月に新規購入の Coding Plan を置き換えたもの——が、`/tokenplan/personal` エンドポイント上で Claude Code・Claude Desktop・Codex・OpenCode・OpenClaw・Hermes の 6 アプリのプリセットを獲得しました。Codex プリセットは 6 モデルのカタログ（DeepSeek V4 Pro / V4 Flash / V4 Flash 0731、GLM 5.2/5.1、Kimi K2.6）を搭載し、思考スイッチと推論強度セレクタの両方が実際に機能する初の Qianfan プリセットです。キーは Token Plan サブスクリプション専用のキーが必要で、汎用の Qianfan アプリケーションキーではありません。既存契約向けに旧 Coding Plan プリセットは残ります。

#### すべてのモデル選択にファジー検索

プロバイダフォームのあらゆる「モデルを選ぶ」ドロップダウン——Claude Code（Copilot 含む）、Claude Desktop のマッピング行、Codex、Gemini CLI、OpenCode、Hermes、OpenClaw、Pi——が入力フィルタ付きコンボボックスになり、モデル id とベンダー名の両方でマッチし、あわせて 4 つの重複インライン実装を 1 つに統合しました。数百のモデルを返すプロバイダに特に有効です。（[#6285](https://github.com/farion1231/cc-switch/pull/6285)、[#6353](https://github.com/farion1231/cc-switch/pull/6353)）

#### その他の新機能

- **引き継ぎオン時の確認アニメーション**：現在のアプリでルーティング引き継ぎをオンにすると、ヘッダーのブランド部で短い一回限りのエフェクトが再生されます——アプリ起動時、アプリ切り替え時、「視差効果を減らす」設定時には決して発火しません。同じ変更が実際の欠陥も塞ぎました。引き継ぎスイッチは初期プロキシ状態の読み込み完了まで無効化され、未知の状態へのクリックが引き継ぎを誤った方向に倒すことはもうありません。（[#6209](https://github.com/farion1231/cc-switch/pull/6209)）
- **Codex フォームに 1M コンテキストウィンドウのトグルが復活**：上流の Codex が `model_context_window = 1000000` を再び受け付けるため、4 月に隠したトグル（対になる自動圧縮しきい値の入力も）が戻りました。書き込むのは従来と同じ 2 つの config.toml フィールドです。
- **新プリセット**：PPIO（ベンダー貢献）、JieKou AI（ベンダー貢献）、XycAi（パートナー）が、それぞれ対応アプリに追加されました。（[#6239](https://github.com/farion1231/cc-switch/pull/6239)、[#6356](https://github.com/farion1231/cc-switch/pull/6356)）

---

### 変更

#### Codex 公式アカウントカードは自動フェイルオーバーから離脱

公式 ChatGPT カードはフェイルオーバーキューへの追加・列挙・リトライの対象外となり、公式ルート上のすべてのエラー種別はリトライ不可です——別プロバイダへのリトライは、入ってきた ChatGPT 認可を別アカウントに対して使い回すことになるためです。組み込み公式カードの既存キュー行は読み取り時に除外されます。公式カードの判定もカテゴリラベルだけに頼るのをやめました。保存設定に実 API キーや明示的なサードパーティ上流を持つカードは通常プロバイダとして扱われ、直接 API 経路とフェイルオーバー資格を保ちます。（[#3879](https://github.com/farion1231/cc-switch/pull/3879)、[#6535](https://github.com/farion1231/cc-switch/pull/6535)）

#### Codex OAuth の残量表示はカードごとに設定可能に

ChatGPT アカウントを紐付けたカードは、スクリプト型プロバイダと同じ「使用量設定」の入口を獲得します。残量フッターはオフにでき、更新間隔も変更可能（従来は 5 分固定でオフのスイッチなし）。ダイアログのテストボタンは CLI がたまたまログインしているアカウントではなく**紐付けたアカウント**へ問い合わせ、トレイがアカウント紐付けカードにアプリ全体のサブスクリプション割合を飾ることもなくなりました。（[#6537](https://github.com/farion1231/cc-switch/pull/6537)）

#### OpenCode Go は直接接続に

OpenCode Go ゲートウェイはネイティブの Anthropic Messages を提供しますが、その `/v1/messages` は `x-api-key` しか受け付けず、Bearer ヘッダーを静かに無視します——そこで Claude Code プリセットはキーを `ANTHROPIC_API_KEY` として保存し、Chat 形式宣言を外しました。Claude Code はゲートウェイへ直接つながり、ルーティング引き継ぎも「ルーティングが必要」バッジも不要です。Claude Desktop は設計上プロキシモードを維持します（自身でモデル名を変更できないため）が、プロキシは OpenAI Chat への変換ではなく Anthropic Messages のパススルーになりました。Codex 側プリセットは DeepSeek V4 系モデルのコンテキストウィンドウを 1,048,576 に設定し、Codex が 128K フォールバック付近で自動圧縮するのを止めます。（[#6171](https://github.com/farion1231/cc-switch/issues/6171)、[#6196](https://github.com/farion1231/cc-switch/pull/6196)）

#### プロバイダフォームの一貫性向上

コントリビューター主導で全アプリのプロバイダダイアログを揃える一巡です。Grok Build と Claude Desktop のフォームは他と同じガラスカードに移動。サブセクションは 1 つの左罫線階層を共有。空の設定エディタは 6〜14 行を確保する代わりに 3 行へ収縮。Hermes と OpenClaw のモデルエディタは展開可能な詳細を備えたコンパクト行になり、アクセシビリティラベルも整備（展開状態は安定した行キーで管理され、モデル削除で無関係な行が開いたままになることはもうありません）。チェックボックスは 1 つのネイティブコンポーネントに統一。Claude フォームの「API 形式」は「上流形式」に改名され、どの形式にルーティング引き継ぎが必要かの選択肢ごとの説明が付きました。あわせて、メインパネルのプロバイダカードからパートナーの星印を撤去——パートナー表示はプリセット選択画面にのみ残ります。（[#6198](https://github.com/farion1231/cc-switch/pull/6198)–[#6201](https://github.com/farion1231/cc-switch/pull/6201)、[#6203](https://github.com/farion1231/cc-switch/pull/6203)–[#6208](https://github.com/farion1231/cc-switch/pull/6208)）

#### Claude Desktop：接続モードはドロップダウンで選択、モデルリストは別々に保持

直接接続とモデルマッピングはスイッチではなくラベル付きドロップダウンで選ぶようになりました。行き来してもモードごとのモデル行は保持され、直接モードのモデルリストは「詳細」折りたたみに隠れる代わりに常時表示、直接プリセットの選択はモデルリストを破棄せず事前設定します。（[#6208](https://github.com/farion1231/cc-switch/pull/6208)）

#### Grok Build フォームは Codex レイアウトの上に再構築

Grok Build のプロバイダダイアログは Codex と共有のフィールドセット——エンドポイント・キー・既定モデル・上流形式/思考/User-Agent を含む詳細オプション——を、全体を Grok 向けの文言で描画するようになりました（整列時に紛れ込んだ Codex 文言のヒント 5 か所はフォローアップが捕捉）。独立した「API Backend」と「クライアントモデルプロファイル」の入力は撤去。クライアントは常に Responses を話します——Chat や Anthropic の上流で変換が必要ならローカルプロキシへ、それ以外は上流へ直接——上流プロトコルは詳細 → 上流形式で表現します。フォーム経由の保存は保存設定の `api_backend` を `responses` に固定します——現在のプロバイダには即座に live 設定へ反映、それ以外は次回の切り替え時に反映——「アップグレード時の注意」を参照してください。（[#6427](https://github.com/farion1231/cc-switch/pull/6427)、[#6511](https://github.com/farion1231/cc-switch/pull/6511)）

#### Kimi 上流はクリーンなパススルーに

Moonshot 側の要請により、プロキシは Kimi/Moonshot エンドポイントのツール呼び出し履歴へプレースホルダー思考ブロックを注入することも、非標準の `reasoning_content` フィールドを発出することもやめました——同社のゲートウェイはもう思考リプレイを要求せず、注入されたプレースホルダーはむしろモデルの思考連鎖を乱していました。Kimi ルートのツール呼び出し履歴はそのまま転送され（プロキシパイプラインの他の部分は不変）、既存プロバイダに即時適用されます。DeepSeek と MiMo はこの挙動を維持します——そちらは文書に明記されたサーバー側要件です。

#### DeepSeek V4 を新ピーク価格に改定、Gemini 3.7 Flash を追加

DeepSeek は 2026-08-16 にピーク/オフピーク課金を導入し、大幅に値上げしました。`deepseek-v4-flash`（および `-0731`、`deepseek-chat`、`deepseek-reasoner` の別名）の組み込み価格は 100 万トークンあたり入力/出力 $0.14/$0.28 から **$0.44/$1.32**（キャッシュ読み取り $0.014）へ、`deepseek-v4-pro` は $0.435/$0.87 から **$1.32/$3.96**（キャッシュ読み取り $0.044）へ移行します。価格表に時間帯の次元はないため、**意図的にピーク価格を記録しています**——ピーク時間帯（北京時間 9:00–12:00、14:00–18:00）は業務時間と重なります。したがって 1 日の残り 17 時間の使用量は、実際の請求のおよそ 2 倍で表示されます。保護付きの修復が旧組み込み価格を保持するデータベースを移行し、自分で編集した価格には決して触れません。`gemini-3.7-flash` は導入価格 $0.75/$3.75（キャッシュ読み取り $0.075）で追加され、2027 年から定価に戻ります。`gemini-3.6-flash` は変更なしです——プロモーション価格の対象ではありません。

#### その他の変更

- **BytePlus プリセットをネイティブ Responses に切り替え**：BytePlus 自身の Codex ガイドが、プリセットが使うまさにそのエンドポイントで `wire_api = "responses"` を設定しているため、国内の Volcengine 系プリセットと同様にネイティブ Responses を宣言し、文書化された low/medium/high レベルを事前設定します。
- **Codex フォームから Goal モードのトグルを撤去**：codex-cli 0.147.0 が goals を既定で有効にしたため、トグルは積極的に誤解を招くものになっていました——チェックを外すと設定行が削除され、それは有効へのフォールバックを意味します。表示はオフなのに機能は有効のまま。もう何も設定する必要はありません。以前書き込んだ `goals = true` は config.toml に残りますが、影響はありません。
- **プロジェクトプロファイルの変更が自動同期を起動**：WebDAV/S3 自動同期のトリガー一覧が `profiles` テーブルに対応しておらず、プロファイル編集は他のテーブルがたまたま変わったときだけクラウドに届いていました。トランスポートごとの 2 つの一覧は profiles を含む 1 つの共有一覧になりました。（[#6147](https://github.com/farion1231/cc-switch/pull/6147)）
- **パートナー一覧のメンテナンス**：RunAPI のプリセットは新ドメイン `runapi.host` へ移行（プリセット型が対応する場合は旧ドメインをフォールバック候補として保持）。PPIO はプロジェクトスポンサーとして記載されます。

---

### 修正

#### Windows：v3.19.2 で WSL パス上の設定更新が失敗

v3.19.2 は Windows のアトミック書き込みを `ReplaceFileW` に切り替えましたが、WSL のファイルシステムはこれを `ERROR_NOT_SUPPORTED` (50) で拒否します——rename フォールバックは NotFound のときにしか働かず、`\\wsl.localhost` / `\\wsl$` パス上で既存の live 設定を置き換える書き込みはすべて即失敗していました。既存プロバイダの更新・切り替えができません（欠落したターゲットが元々フォールバックを起こす、設定ファイルの初回作成だけは機能していました）。エラー 50 は WSL が受け付ける rename 経路へ落ちるようになりました。影響は v3.19.2 のみです。そのバージョン内に回避策はないため、該当ユーザーは直接アップグレードしてください。（[#6232](https://github.com/farion1231/cc-switch/pull/6232)、[#6224](https://github.com/farion1231/cc-switch/issues/6224)、[#6219](https://github.com/farion1231/cc-switch/issues/6219)、[#6188](https://github.com/farion1231/cc-switch/issues/6188)、[#6247](https://github.com/farion1231/cc-switch/issues/6247)）

#### Windows：CLI 検出がようやくターミナルと同じものを見る

バージョン検出は継承したプロセス PATH とハードコードされたディレクトリ一覧に依存し、しかも探索順序が誤っていました。3 つの可視的な故障、それぞれに 1 つの原因：アプリ内自己更新後、再起動したプロセスはマシン PATH しか継承せずユーザー PATH を失い、ユーザーがインストールした CLI はスタートメニューから完全に再起動するまで「未インストール」と表示（[#6061](https://github.com/farion1231/cc-switch/issues/6061)）。winget 版 Claude Code、スタンドアロンインストーラの Codex、カスタム npm prefix は一度も走査されないディレクトリにありました（[#6278](https://github.com/farion1231/cc-switch/issues/6278)、[#6047](https://github.com/farion1231/cc-switch/issues/6047)、[#4366](https://github.com/farion1231/cc-switch/issues/4366)）。ハードコードのディレクトリが PATH 既定より先に探られ、古い `%APPDATA%\npm` の shim が PATH 上の新しいインストールを隠しました——「更新したのに古いバージョンのまま」（[#4701](https://github.com/farion1231/cc-switch/pull/4701)）。検出はレジストリ PATH（ユーザーとマシン、`%VAR%` 展開付き）を有効な探索パスへマージし、スタンドアロンインストーラのディレクトリを走査し、明示的な `where.exe` 呼び出しで PATH 既定を最優先に探り（Microsoft Store のアプリエイリアスをスキップ、カレントディレクトリは決して探索しない）、同じマージ済み PATH をインストール競合診断とアンカー付きアップグレードにも供給します。（[#6284](https://github.com/farion1231/cc-switch/pull/6284)）

#### 起動時の白/黒ちらつきを解消

テーマクラスの適用前にウィンドウが表示され、未着色のページが先に描画されていました。インラインの事前描画スクリプトがバンドル読み込み前に永続化テーマを同期適用し（全プラットフォーム）、Windows ではさらにページ読み込み完了までウィンドウを非表示に保ちます。（[#6252](https://github.com/farion1231/cc-switch/pull/6252)、[#6182](https://github.com/farion1231/cc-switch/issues/6182)）

#### Windows インストーラがゴミレジストリキーを書き込まないように

WiX テンプレートの `Software\{{manufacturer}}\{{product_name}}` は単一のバックスラッシュを使っており、Handlebars がエスケープシーケンスとして消費していました——そのため v3.4.0 以来のすべての MSI が、意図したパスの代わりにリテラルの `HKCU\Software{{manufacturer}}{{product_name}}` キーを作成していました。両方のバックスラッシュを二重化し、テンプレート内の他のキーと揃えました。インストール済みマシン上の古いキーはクリーンアップされません——「アップグレード時の注意」を参照してください。（[#6283](https://github.com/farion1231/cc-switch/issues/6283)）

#### プロキシ引き継ぎの復元が公式 ChatGPT ログインを消さないように

引き継ぎの復元バックアップは引き継ぎ開始時のスナップショットです。引き継ぎ中に `codex login` を実行していた場合、あらゆる復元——引き継ぎ停止、アプリ終了、クラッシュ回復——が新しいログインをログイン前のスナップショットで上書きし、起動時の自動再引き継ぎがその消去を再起動のたびに繰り返していました。復元は仲裁するようになりました。live のログイン素材が常に勝ちます（それを進められるのは Codex 自身だけなので、スナップショットより必ず新しい）。バックアップ内のサードパーティ API キーは auth.json を潰す代わりに config.toml へ降格して保存されます。過去のリリースで既に破壊されたログインは復元されません——`codex login` を 1 回実行してください。（[#6277](https://github.com/farion1231/cc-switch/issues/6277)）

#### 環境チェックが「すべて更新」や競合診断で固まらないように

v3.19.2 に含まれたリファクタリングが、PATH 探測のログインシェルを制御端末を保持したままのバックグラウンドプロセスグループに起動していました。ターミナルから起動したインスタンスでは、ジョブ制御が SIGTTIN でシェルを停止させ、期限のない待機は決して戻りません——プリフライト全体が凍結します。それが起こりえない場所でも（通常起動のビルドには制御端末がありません）、この経路には期限が一切なく、Windows も同様でした——固まった探測 1 件（ブロックする `.zshrc`、終了しない `--version`）が同じように全体を凍結させます。探測は完全に分離されたセッションで実行され、stdin は null 化、10 秒の期限でプロセスツリー全体を停止します。失われた探測はその 1 ツールの報告を劣化させるだけで、実行を固まらせません。ボタンは探測フェーズ中、クリックを無視しているように見える代わりにスピナーを表示します。（[#5522](https://github.com/farion1231/cc-switch/pull/5522) のリグレッション）

#### macOS の入力メソッドがプロバイダフォームを壊さないように

中国語/日本語の入力メソッドでプロバイダフォームに高速入力すると、文字が断続的に重複・並べ替えられていました——報告された再現では 12 文字の値が 1,396 文字に膨張。制御されたインプットが、IME がまだ変換範囲を保持している間に親状態を DOM へ書き戻し、プロバイダキーのフィールドは変換途中の状態にまで小文字化・除去の正規化を実行していました。共有の IME セーフ入力は、確定まで変換テキストをローカルに保持し、正規化は完成テキストのみに適用し、変換途中でフォーカスが外れた場合は保留テキストを強制確定します（`compositionend` を配送しない WebKit のウィンドウ切り替え経路対策）。全アプリ共有の名前/メモ/サイトフィールドと、破損が報告された Hermes・OpenClaw・OpenCode のフィールド群に適用されています。すでに破損して保存された値は直りません——1 回編集し直してください。（[#6308](https://github.com/farion1231/cc-switch/issues/6308)、[#6333](https://github.com/farion1231/cc-switch/pull/6333)、[#6507](https://github.com/farion1231/cc-switch/pull/6507)）

#### SQL バックアップは全値を忠実に往復し、切り詰めインポートは拒否

SQL ダンプ/インポートサイクルの 4 つの欠陥：非 UTF-8 バイトを含む TEXT 値はエクスポートを中断させ、NUL バイトは文を静かに切り詰めていました。REAL 値はストレージクラスを失っていました（無限大、負のゼロ、整数値の REAL）。AUTOINCREMENT の最高値は保存される代わりに生存行から再導出されていました。復元後はデータベースの `auto_vacuum` モードが格下げのままになり、次回起動が全体 VACUUM 再構築で修復していました。4 つすべてを修正。検証もテーブル作成前に移動しました。切り詰められた SQL ファイル——あるいは CC Switch のコアテーブルを欠くファイル——は live データベースに手を付けずに拒否されます。以前はスキーママイグレーションが欠けたテーブルをでっち上げ、不完全なデータにデータベースを置き換えさせる可能性がありました。プロバイダも MCP もない正真のエクスポートは、拒否される代わりにインポートできるようになりました。（[#6146](https://github.com/farion1231/cc-switch/pull/6146)）

#### バックアップはアトミックに公開、復元はステージングで検証、全経路が直列実行

バックアップは従来、ページを 1 つもコピーしないうちに最終名で作成され、コピー結果は無視されていました——中断されたコピーが一見有効なバックアップファイルになります。バックアップは一時ファイルで構築し、完全性検査を経てから、同名を潰さずに公開するようになりました。復元は live データベースに触れる前にイメージ全体——完全性・スキーマテーブル・マイグレーション——をステージングデータベースで検証するため、破損した、あるいは新しいスキーマのバックアップは置換の途中で発覚する代わりにきれいに失敗します。保持ポリシーは復元中のバックアップと新しい安全スナップショットの両方を守ります。並行性の面では：WebDAV と S3 は各自のロックを持ち（2 つのトランスポートが同時に復元できました）、手動インポートと `.db` 復元はロックを一切取らず、Skills のファイルはミラー元のデータベース行とロックを共有していませんでした。1 つのグローバル同期ロックがすべての経路をエンドツーエンドで直列化し、Skills 状態ロックが行とファイルを一緒に動かし、自動同期の抑制はダウンロードが実際に始まったときにだけ開始されます——キュー待機中のローカル編集が静かに飲み込まれることはもうありません。セッションログの読み取りカーソルもクラウドスナップショットから除外されました。これは絶対的なローカルファイル位置であり、他マシンのカーソルをインポートするとローカルの使用量取り込みが狂うためです。（[#6147](https://github.com/farion1231/cc-switch/pull/6147)、[#6129](https://github.com/farion1231/cc-switch/issues/6129)）

#### バックアップの復元がデータベースに依存するものを再構築

`.db` バックアップの復元は従来データベースしか変更しませんでした——各アプリの live 設定は次に手動でプロバイダを切り替えるまで復元前の内容のままで、SQL インポートやクラウドダウンロード後の後処理は使い捨ての状態オブジェクトに対して走り、キャッシュ無効化はどこにも届きませんでした。すべての復元経路は復元後のデータベースを外へ投影するようになりました——Pi を除く全管理対象アプリの live 設定（Pi の `models.json` は事実源のままで、次回起動時に逆方向へインポート）、アプリごとのプロンプトファイル、ランタイムのログレベル、トレイの使用量キャッシュ——そして復元された行の上に、ローカルの設定ファイルとユーザー自身のモデル価格の上書きを再適用します。1 つのアプリの失敗が残りを静かにスキップさせることはもうありません。（[#6147](https://github.com/farion1231/cc-switch/pull/6147)、[#6129](https://github.com/farion1231/cc-switch/issues/6129)）

#### 使用量トレンドのツールチップとハイライトが年をまたいで一致

複数年にわたる範囲では、ホバーがある年の点をハイライトし、ツールチップは別の年を説明していました。チャートはローカライズされた MM/DD ラベルを X 軸のキーにしており、異なる年のバケットが 1 つのカテゴリ値を共有し、チャートライブラリのアクティブポイント検索は最初の一致を返します——ハイライトは早い年の点に吸い付き、ツールチップはカーソルに従っていました（描画された点そのものは常に正しい位置でした）。軸はバックエンドの完全なバケットタイムスタンプをキーにし、目盛りラベルとツールチップは別々に解決されます（範囲が年をまたぐ場合は年も表示）。（[#6337](https://github.com/farion1231/cc-switch/pull/6337)、[#6302](https://github.com/farion1231/cc-switch/issues/6302)）

#### Volcengine Ark：Agent Plan プリセットが本当に Agent Plan を指すように

Agent Plan の名を冠したプリセットが、肝心なところ——エンドポイントと招待リンク——で Coding Plan を指していました。2 つのプランはクォータを共有しない別々のサブスクリプションです。6 アプリで 2 つのプリセットに分割されました。Agent Plan は `/api/plan[/v3]`（Codex ではネイティブ Responses）、Coding Plan は従来の `/api/coding[/v3]` です。プランクォータ検出は Agent Plan エンドポイントを認識するよう広げられ、保存済みプロバイダに即時適用されます。プリセット自体は新規作成にのみ適用されます——旧プロバイダを持つ Agent Plan 契約者は再作成するか Base URL を編集してください。（[#6070](https://github.com/farion1231/cc-switch/issues/6070)、[#6448](https://github.com/farion1231/cc-switch/issues/6448)）

#### 思考スイッチと推論レベルの方言修正の一括処理

- **ModelScope / Novita / Nvidia の思考方言**：3 つのアグリゲータプリセットはいずれも、どのプラットフォームも文書化していない Zhipu 式 `thinking:{type}` オブジェクトを宣言していました——ModelScope と Novita ではトグルが無効で、Nvidia NIM では注入フィールドが丸ごと拒否されえます。前 2 者は文書化された `enable_thinking` ブール値を送るようになり、Nvidia のスイッチは全面撤去——本当の制御はこのパラメータの届く範囲にありません。プラットフォーム推論テーブルに ModelScope の分岐が追加され、宣言のない手動作成の ModelScope プロバイダは即座に是正されます。
- **StepFun の推論強度が step-3.7-flash に届く**：推論の分岐は 2603 サフィックスのモデルにしか effort を与えず、Codex で選んだレベルは step-3.7-flash では静かに破棄されていました。現在は low/medium/high をそのまま透過し、2603 系は 2 段階マッピングを維持、サフィックスなしの step-3.5-flash には意図的に effort フィールドを送りません——StepFun はこのモデルの強度制御を一切文書化していません。
- **OpenCode Zen の推論強度がゲートウェイに届く**：ルーティングモードでは Codex で選んだレベルが選んだとおりに届いていませんでした——GLM/Kimi/MiMo のモデルではプロキシがベンダー推定にフォールバックし、レベルを落とし、ゲートウェイが無視する Zhipu 形のフィールドを送り、DeepSeek のモデルでは DeepSeek 方言に強制変換された値を送っていました。`opencode.ai` のプラットフォーム規則はトップレベルの `reasoning_effort` を送り、モデルごとに宣言されたレベルへクランプし、強度制御のないモデルには推測する代わりに何も送りません。既存プロバイダはモデル単位のレベル表を得るためプリセットの再追加が 1 回必要です。（[#6123](https://github.com/farion1231/cc-switch/pull/6123)、[#6112](https://github.com/farion1231/cc-switch/issues/6112)）
- **SiliconFlow と ModelScope のプリセットが存在しないモデルを指していた**：ベンダーカタログ監査で、SiliconFlow プリセットが両サイトに存在しない MiniMax id を搭載しており（最初のリクエストが 400「Model does not exist」で失敗）、ModelScope プリセットが無料ルートで利用できない GLM id を指していることが判明。現在は `Pro/MiniMaxAI/MiniMax-M2.5`（.cn）、`MiniMaxAI/MiniMax-M3`（.com、実際の 1M ウィンドウ付き）、`ZhipuAI/GLM-5.2` を、これらのプロバイダを持つ 7 アプリすべてで搭載します。

#### 使用量と価格の修正の一括処理

- **Chat 経路で DeepSeek のキャッシュヒットがゼロ計上**：DeepSeek 文書のフィールド `prompt_cache_hit_tokens` だけを転送し OpenAI 式フィールドへミラーしない中継業者では、キャッシュヒットが 0 と記録され、ヒットトークンを新規入力として課金しコストを過大計上していました。このフィールドは標準フォールバック連鎖の末尾に加わり、使用量パーサと合成された Codex 使用量の両方をカバーします。（[#6126](https://github.com/farion1231/cc-switch/pull/6126)、[#6073](https://github.com/farion1231/cc-switch/issues/6073)）
- **Grok Build の会話が使用量フィールド欠落で失敗しないように**：Chat 上流がキャッシュトークンを報告しないターンはすべて「missing field `input_tokens_details`」で失敗していました——報告された GLM-5.2 上流は常に `cached_tokens: 0` を送るため、毎ターンです。Chat→Responses の使用量翻訳はキャッシュトークンがあるときだけこのオブジェクトを発出していましたが、Grok クライアントは必須としています。現在は常に発出され、ストリーミング経路も同様です。（[#6423](https://github.com/farion1231/cc-switch/pull/6423)、[#6140](https://github.com/farion1231/cc-switch/issues/6140)）
- **CREDIT_LIMIT 改名後に Zhipu のクォータ階層が再表示**：Zhipu は中国本土エンドポイントのクォータ項目タイプを `TOKENS_LIMIT` から `CREDIT_LIMIT` に改名しましたが、パーサは旧値だけでフィルタし、全階層を落とし、パネルは空でした。両方の値を受け付けます。（[#6160](https://github.com/farion1231/cc-switch/pull/6160)、[#6153](https://github.com/farion1231/cc-switch/issues/6153)）
- **Grok 4.5 のキャッシュ価格を修正、Grok 4.6 と DeepSeek の別名に価格を追加**：`grok-4.5` は grok-4.6 の $0.50 キャッシュ読み取り価格で登録されていました。実際の $0.30 に修正し、既存データベースには保護付き修復を適用します。`grok-4.6` は $2/$6、キャッシュ読み取り $0.50 で追加——基本価格です。xAI は 200K を超えるプロンプトで Grok 4.5/4.6 の全価格を倍にしますが、価格表に段階の列はないため、長コンテキストの Grok リクエストは請求のおよそ半分で表示されます。そして `deepseek-v4-flash-0731`——id 正規化が剥がせない 4 桁日付の変種で、どの価格行にも一致せず $0 で計上されていました——が独自の行を獲得。過去の $0 行は現行価格で遡及計上され、このモデルの過去合計は上昇します。

#### その他の修正

- **ファイルが消えた Skill は更新可能と表示**：更新チェックはファイルシステムを一度も見ずにデータベースキャッシュのコンテンツハッシュを信じていたため、ファイルが消えた Skill（典型例はマシン間のデータベース復元——行は移りますがファイルは移りません）は永久に「更新なし」と報告し、唯一の回復手段はアンインストール後の再インストールでした。チェックはまず Skill のディレクトリの存在を確認します。ディレクトリの欠落は利用可能な更新として表示され、そのインストールがファイルを再構築します。対象はリポジトリからインストールした Skill です——ローカル作成の Skill は更新チェックの対象外のため、ファイル欠落は手動での再追加が必要です。
- **OpenClaw の「既定に設定」がモデルを尋ね、フォールバックを保持**：既定への設定は常に最初のモデルを選び、`openclaw.json` にあるフォールバック連鎖を合成したもので置き換えていました。複数モデルのプロバイダには選択画面が表示され、書き込みは既存の既定モデルブロックへマージされ、フォールバックと未知キーを保持します。（[#6201](https://github.com/farion1231/cc-switch/pull/6201)）
- **ユーザー所有の Codex `model_catalog_json` が上書きされないように**：プロバイダ切り替えは `~/.codex/config.toml` の `model_catalog_json` を無条件にアプリ生成のカタログへ向け直し、カスタムカタログのパスを破棄していました。ポインタは、欠落しているか既に CC Switch 自身のファイル名である場合にのみ取得されます。予防のみです——過去のバージョンに書き換えられたポインタは復元されません。「アップグレード時の注意」を参照してください。（[#6087](https://github.com/farion1231/cc-switch/pull/6087)）
- **ミラーされた DeepSeek Codex カタログの山括弧テキストを復元**：内蔵の DeepSeek 公式 Codex カタログミラーは、タグ除去の前に HTML アンエスケープを適用して抽出されており、4 つのハーネス文字列内のリテラルな山括弧テキストがマークアップとして飲み込まれていました——`base_instructions` の指示文と markdown リンクの例、両モデルのメッセージテンプレートが損傷。ミラーは再びバイト単位で忠実になり、既存の DeepSeek ネイティブ Responses プロバイダは次回の切り替え時に自動で取得します。再保存は不要です。

---

### セキュリティ強化

#### モデル取得のエラーが認証情報を映さないように

失敗した「モデルを取得」呼び出しが API キーを可視のエラーメッセージへ反射することがあり、他所のマスキングも 8 文字以上の秘密にしか働きませんでした。取得エラーの本文は厳格な秘匿処理を通ります——API キーと、本リリースで新たに対応したカスタムヘッダー値を、1 文字まで隠します——全アプリのプロバイダフォームが対象です。取得自体も Pi 向けに形式対応になりました。認証ヘッダーはプロバイダの API 形式に従い、検証済みカスタムヘッダー（ヘッダーのみの認証を含む）に対応します。（[#6064](https://github.com/farion1231/cc-switch/pull/6064)）

---

### アップグレード時の注意

#### 本リリースにはデータベースマイグレーションが含まれ、ダウングレードにはバックアップの復元が必要です

スキーマは v16 から v17 に移行します（Pi インポーター用のセッション使用量重複排除台帳）。移行前にバックアップが自動作成されます。本バージョンを一度実行すると、旧版の CC Switch はデータベースを開けなくなります——ダウングレードにはそのバックアップの復元が必要です。

#### Pi の初回起動は既存プロバイダのインポートと過去使用量の取り込みを行います

Pi は既定で新しいアプリタブとして表示されます。初回起動時、`~/.pi/agent/models.json` に書かれた既存プロバイダが管理可能なカードとしてインポートされます。最初の使用量同期は発見可能なすべての Pi セッションを走査して過去の使用量を取り込むため、**ダッシュボードの合計が跳ね上がることがあります**。Pi 自身のログイン・既定プロバイダ・既定モデルには一切触れません。相対パスで設定された Pi の `sessionDir` は列挙できません——セッションブラウザと使用量インポートには絶対パスを設定してください。

#### v3.19.2 の WSL ユーザーは直接アップグレードしてください

v3.19.2 で WSL 上の設定ディレクトリを使っている場合、そのバージョンでは既存設定の更新・切り替えができません——本リリースへ直接アップグレードしてください。

#### MSI の古いレジストリキーはクリーンアップされません

v3.4.0 から v3.19.2 の間に MSI でインストールした Windows マシンには、アップグレード後も古い `HKCU\Software{{manufacturer}}{{product_name}}` キーが残ります。本修正はこれを削除しません。消したい場合は regedit で手動削除してください——このキーはインストールのキーパスとして登録されていたため、削除により一度だけ Windows Installer の修復プロンプトが出ることがあります。

#### 一部の ChatGPT アカウントは再ログインが 1 回必要です

本リリース以前に認証センターへサインインした ChatGPT アカウントは id_token 永続化より前のもので、「再ログインが必要」バッジが表示されます。プロバイダカードへ紐付ける前にもう一度サインインしてください。修正前の引き継ぎ復元バグに消されたログインも同様に復元されません——`codex login` を 1 回実行してください。

#### フェイルオーバーキューの公式カードは除外されます

組み込みの Codex 公式カードが自動フェイルオーバーキューにあった場合、現在は除外され、Auto モードは公式カードから開始しません。サードパーティの Codex プロバイダをプライマリに選んでください。

#### WSL / exFAT では Codex 引き継ぎの停止が復元を拒否します

WSL や exFAT の設定ディレクトリでは、Codex 引き継ぎの停止は、中途半端な auth ファイルを書くリスクを冒す代わりに、「ファイルシステムが安全な復旧に対応していません」という明確なエラーで拒否されます。何も削除されませんが、引き継ぎ前の認証情報が**書き戻されることもありません**——その後 `codex login` を再実行するか、安全性検査に対応したファイルシステムに Codex ディレクトリを置いてください。

#### プリセットの変更は新規作成プロバイダにのみ適用されます（例外は下記）

保存済みプロバイダは作成時の設定を保持します。本リリースでの対象：Volcengine Agent Plan のエンドポイント、ModelScope/Novita/Nvidia の思考方言、Kimi の推論強度、BytePlus のネイティブ Responses、SiliconFlow/ModelScope のモデル id 置換、OpenCode Go の直接接続と 1M ウィンドウ、事前設定された推論レベル、RunAPI の新ドメイン。プリセットから再作成する（または該当フィールドを編集する）ことで取得できます。**既存プロバイダに即時適用される例外**：Kimi のパススルー変更、保存宣言のないプロバイダへのプラットフォーム推論修正（ModelScope、StepFun、opencode.ai）、Volcengine Agent Plan エンドポイントのクォータ検出、修正済み DeepSeek ベンダーカタログ（次回切り替え時）。

#### 書き換えられた `model_catalog_json` ポインタは手動で 1 回戻す必要があります

過去のバージョンが `~/.codex/config.toml` の `model_catalog_json` を既に書き換えている場合、本リリースは元のポインタを復元しません——自分のファイルへ 1 回向け直せば、以後は触れられません。ユーザー所有のファイルを指している間、CC Switch のプロバイダ単位のモデル表（表示名・コンテキストウィンドウ・思考レベル）は Codex に届きません。

#### Grok Build のフォーム保存は `api_backend` を固定します

フォーム経由で既存の Grok Build プロバイダを保存すると、保存設定の `api_backend` が `responses` に固定されます——現在のプロバイダなら即座に live 設定へ書き込まれ、それ以外は次回そのプロバイダへ切り替えたときに反映されます。上流プロトコルは詳細 → 上流形式で設定してください。

#### IME バグで壊れたテキストは 1 回編集し直してください

本リリース以前に入力メソッドのバグで壊れたテキストは、データベースと live 設定に壊れたまま残ります——影響を受けたプロバイダの名前/キー/モデルのフィールドを 1 回編集し直してください。

#### DeepSeek V4 のコスト表示は大幅に上がります

ダッシュボードの DeepSeek V4 コストは今後、およそ入力 3 倍・出力 4.5〜4.7 倍・キャッシュ読み取り 5 倍（Flash）〜12 倍（Pro）になります。これはベンダーの新しいピーク価格であり、集計方法の変更ではありません。コストは記録時に固定されるため、過去は再計算されません——例外として、これまで無価格だった `deepseek-v4-flash-0731` の行は $0 から現行ピーク価格で遡及計上されるため、その過去合計は高めに表示されます。手動編集した価格には決して触れません。Gemini 3.7 Flash はベンダーが 2026 年まで掲示する導入価格で追加されます。

#### バックアップと復元の挙動変更

旧バージョンでエクスポートした SQL バックアップは、以前の忠実度損失をそのまま持ちます——正確な往復に依存する場合は新しいバックアップをエクスポートしてください。切り詰められた、あるいはコアテーブルを欠く SQL ファイルは、旧バージョンでは受け入れられた可能性がある場面でも、インポート時に拒否されます。`.db` バックアップの復元は、Pi を除く全管理対象アプリの live 設定ファイルを復元後のデータベースから書き直します（従来はデータベースのみ変更）。WebDAV/S3 自動同期が有効な場合、プロジェクトプロファイルの編集もスナップショットのアップロードをキューに入れるようになりました。

#### WebSearch の表現できない制約は明示的にエラーになります

Responses API が表現できない制約を持つ Claude Code WebSearch リクエスト（`blocked_domains`、非直接の呼び出し元、`response_inclusion`、あるいはツールを強制しない Codex OAuth 上の `max_uses`）は、指定より広く検索する代わりに明示的なエラーで失敗します。Chat 形式の上流はいまもホスト型 WebSearch を提供できません。

#### Kimi エンドポイントが思考関連の 400 を返し始めた場合

まず、再追加したプリセットが新たに送る `thinking` / `reasoning_effort` フィールドを確認してください——Moonshot のパラメータ文書と Codex 接続ガイドは kimi-k3 が `thinking` を受け付けるかで矛盾しており、プリセットは接続ガイドに従っています。「思考履歴を返すように」と要求する形の 400 だけが、撤去された履歴注入を指します。

---

### リスク通知

#### 継続してお伝えしている注意事項

**xAI Grok OAuth サインイン**：公式 Grok CLI の公開 OAuth クライアント識別情報を再利用しており、利用によってアカウントの制限や停止につながる恐れがあります——詳細は [v3.18.0 release notes](/ja/changelog/3.18.0#リスク通知) を参照してください。

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**SuperGrok の残量照会**：プロバイダカードの残量表示は grok.com の非公開の課金エンドポイントに依存しており、xAI がインターフェースを変更すると機能しなくなる可能性があります——詳細は [v3.19.0 release notes](/ja/changelog/3.19.0#リスク通知) を参照してください。

**サードパーティプロバイダへのルーティング**：CC Switch のローカルプロキシで Codex・Claude Desktop・Grok Build のリクエストを変換してサードパーティのプロバイダへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダごとに異なります。利用前に対象プロバイダの利用規約をお読みください。

上記の機能を有効にした時点で、ユーザーは関連するリスクを自ら引き受けることになります。CC Switch は、これらの機能の利用に起因するアカウントの制限・警告・サービス停止について、一切の責任を負いません。

---

### 謝辞

本リリースの 69 コミットのうち 38 は 11 名の外部コントリビューターによるものです——3 つの主軸のすべてに外部の深い関与がありました。

#### コード貢献

- @SaladDay さんに感謝します——19 コミット、本リリース最大のコントリビューターです。Pi の主軸全体（[#6064](https://github.com/farion1231/cc-switch/pull/6064)、[#6463](https://github.com/farion1231/cc-switch/pull/6463)）、Codex マルチアカウントの主軸全体（[#3879](https://github.com/farion1231/cc-switch/pull/3879)、[#6535](https://github.com/farion1231/cc-switch/pull/6535)、[#6506](https://github.com/farion1231/cc-switch/pull/6506)、[#6537](https://github.com/farion1231/cc-switch/pull/6537)）、10 PR に及ぶフォーム一貫性の磨き込み、Windows 起動ちらつきの修正（[#6252](https://github.com/farion1231/cc-switch/pull/6252)）、Grok Build 使用量フィールドの修正。
- @YUZHEthefool さんに感謝します：バックアップと同期の二波の強化（[#6146](https://github.com/farion1231/cc-switch/pull/6146)、[#6147](https://github.com/farion1231/cc-switch/pull/6147)）——「修正」章のデータ信頼性の大きな 3 項目はこの仕事です。さらに Windows CLI 検出の刷新（[#6284](https://github.com/farion1231/cc-switch/pull/6284)）、モデル選択のファジー検索（[#6285](https://github.com/farion1231/cc-switch/pull/6285)、[#6353](https://github.com/farion1231/cc-switch/pull/6353)）、Zhipu CREDIT_LIMIT の修正、Grok Build フォームの整列も。
- @allenxu09 さんに感謝します：v3.19.2 の WSL 書き込みリグレッションのホットフィックス（[#6232](https://github.com/farion1231/cc-switch/pull/6232)）と、実 WSL2 ファイルシステムでの CI カバレッジ（[#6233](https://github.com/farion1231/cc-switch/pull/6233)）——バグを直したうえで、それを世に出してしまったテストの穴も塞ぎました。
- @Program120 さんに感謝します：WebSearch と Alpha Search のプロキシブリッジ（[#5681](https://github.com/farion1231/cc-switch/pull/5681)）——お一人で本リリースの第 3 の主軸を開通させました。
- @stofancy さんに感謝します：Codex カタログのモデル単位思考レベル（[#6228](https://github.com/farion1231/cc-switch/pull/6228)）——本リリースの思考レベル一巡の土台です。
- @zayokami さんに感謝します：OpenCode Zen の推論強度ルーティング（[#6123](https://github.com/farion1231/cc-switch/pull/6123)）、DeepSeek キャッシュヒットの計上（[#6126](https://github.com/farion1231/cc-switch/pull/6126)）、Grok Build の文言修正（[#6511](https://github.com/farion1231/cc-switch/pull/6511)）。
- @yovinchen さんに感謝します：macOS 入力メソッドの破損修正とその強化（[#6333](https://github.com/farion1231/cc-switch/pull/6333)、[#6507](https://github.com/farion1231/cc-switch/pull/6507)）。
- @Hexc01 さんに感謝します：使用量トレンドの複数年ずれの修正（[#6337](https://github.com/farion1231/cc-switch/pull/6337)）。
- @misaka-myu さんに感謝します：ユーザー所有の `model_catalog_json` の尊重（[#6087](https://github.com/farion1231/cc-switch/pull/6087)）。
- また、それぞれのプラットフォームのプリセットを貢献してくださった @hu-miao さんと @jiekouai さんにも感謝します（[#6239](https://github.com/farion1231/cc-switch/pull/6239)、[#6356](https://github.com/farion1231/cc-switch/pull/6356)）。

#### 問題報告

- [#6188](https://github.com/farion1231/cc-switch/issues/6188) で WSL 書き込みリグレッションを報告してくださった @vxzhong さんに感謝します——os error 50 の正確な特定がホットフィックスの方向を直接定めました。
- Windows CLI 検出の 5 issue 一族の皆さんに感謝します：@RonsonNamek さん（[#6061](https://github.com/farion1231/cc-switch/issues/6061)）、@gaoqiong001 さん（[#6278](https://github.com/farion1231/cc-switch/issues/6278)）、@lovelyhjqhs さん（[#6047](https://github.com/farion1231/cc-switch/issues/6047)）、@baoyu0 さん（[#4366](https://github.com/farion1231/cc-switch/issues/4366)）——@jiangliushi666 さんは [#4701](https://github.com/farion1231/cc-switch/pull/4701) で PATH 探索順序の問題をより早く指摘してくださいました。
- 引き継ぎ復元が ChatGPT ログインを消す問題を報告してくださった @HyskoaMorroh さん（[#6277](https://github.com/farion1231/cc-switch/issues/6277)）、正確な再現手順で IME 破損を報告してくださった @CacinieP さん（[#6308](https://github.com/farion1231/cc-switch/issues/6308)）、起動時のちらつきを報告してくださった @FishV6A さん（[#6182](https://github.com/farion1231/cc-switch/issues/6182)）、MSI レジストリの誤書き込みを報告してくださった @Destiny4073 さん（[#6283](https://github.com/farion1231/cc-switch/issues/6283)）に感謝します。
- @totoneei さん（[#6302](https://github.com/farion1231/cc-switch/issues/6302)）、@zju-zhanglu さん（[#6153](https://github.com/farion1231/cc-switch/issues/6153)）、@xiaoyu753 さん（[#6073](https://github.com/farion1231/cc-switch/issues/6073)）、@GengchenXU さん（[#6140](https://github.com/farion1231/cc-switch/issues/6140)）、@HOnnTaka さん（[#6112](https://github.com/farion1231/cc-switch/issues/6112)）、@Xiao0219 さん（[#6171](https://github.com/farion1231/cc-switch/issues/6171)）、@STEVENTAN100 さん（[#6181](https://github.com/farion1231/cc-switch/issues/6181)）、@20130101 さん（[#6070](https://github.com/farion1231/cc-switch/issues/6070)）、@leoncdq さん（[#6448](https://github.com/farion1231/cc-switch/issues/6448)）に感謝します——使用量・クォータ・レベルの一連の修正は、これらの報告から始まりました。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) からお使いのシステムに合ったビルドをダウンロードするか、公式サイト [ccswitch.io](https://ccswitch.io) から入手してください（ダウンロードは Cloudflare のエッジノード経由で配信され、GitHub への到達性に依存しません）。

#### システム要件

| システム | 最低バージョン             | アーキテクチャ                      |
| -------- | -------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降            | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降   | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                   | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                              |
| ---------------------------------------- | ------------------------------------------------- |
| `CC-Switch-v3.20.0-Windows.msi`          | **推奨** - MSI インストーラ、自動更新対応         |
| `CC-Switch-v3.20.0-Windows-Portable.zip` | ポータブル版、解凍してすぐ使用、レジストリ不使用  |

Windows ARM64 デバイスでは、ファイル名に `arm64` を含む成果物を選んでください。

#### macOS

| ファイル                         | 説明                                                  |
| -------------------------------- | ----------------------------------------------------- |
| `CC-Switch-v3.20.0-macOS.dmg`    | **推奨** - DMG インストーラ、Applications へドラッグ  |
| `CC-Switch-v3.20.0-macOS.zip`    | 解凍後 Applications へドラッグ、Universal Binary      |
| `CC-Switch-v3.20.0-macOS.tar.gz` | Homebrew でのインストールと自動更新用                 |

Homebrew でのインストール：

```bash
brew install --cask cc-switch
```

アップデート：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux の成果物は **x86_64** と **ARM64**（`aarch64`）の両アーキテクチャで提供されます。ファイル名のアーキテクチャ表記を、お使いのマシンの `uname -m` の出力に合わせて選んでください：

- `CC-Switch-v3.20.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.20.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を利用                          |
| その他 / 不明な場合                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.19.2] - 2026-08-06

> 本リリースの主軸は**数字を正しくし、境界を固めること**です。Codex の使用量統計では、カウンターが交錯したファイルを数倍に計上してしまう欠陥を修正しました——アップグレード後の新しいデータは直ちに正しくなり、過去の水増しは手動での 1 回の再構築で正常化できます（「アップグレード時の注意」を参照）。6 項目のセキュリティ強化により、使用量スクリプト・セッションログ・カタログファイル・プロキシがバッファするレスポンスボディの無制限読み取りをすべて上限で抑えました。日常の使い勝手も補いました。MCP / プロンプト / Skills パネルで検索ができるようになり、MCP と Skills はアプリ単位の一括切り替えにも対応。認証センターは ChatGPT アカウントごとのサブスクリプション使用量を表示し、OMO ユーザーは動作する連携を取り戻します。2 つの書き込み経路のバッチ化により、大きなデータベースでのバックアップのインポート・自動同期・使用量の再インポートが頻繁に固まることはなくなりました。本リリースに**データベースマイグレーションはありません**。

### ハイライト：本リリースでできること

- **正しい Codex の使用量を得る**：実際のログにはカウンターが交錯したファイルが存在します——同じスナップショットをゲートウェイがレート制限バケットを変えながら繰り返し再送するもの、あるいは 2 つの累計カウンターが交互に現れるものです——旧アルゴリズムはこれらを新しい増分として扱い、現場のファイルでは実測で 6〜8 倍の水増しがありました。修正は約 1,900 件の実セッションファイルのリプレイで検証済みで、独立に再計算した理想値との差は 0.001% です。過去のデータが自動で書き換えられることはありません。正常化の方法は[アップグレード時の注意](#codex-の過去の使用量の水増しは手動で-1-回再構築が必要です)を参照してください。
- **MCP・プロンプト・Skills パネルで直接検索する**：3 つのパネルに検索ボックスが付きました。MCP と Skills の一覧にあるアプリバッジは 3 状態のトグルにもなり、あるアプリを一覧全体でまとめて有効化・無効化できます（[#5954](https://github.com/farion1231/cc-switch/issues/5954) と [#5935](https://github.com/farion1231/cc-switch/issues/5935) はいずれもユーザーの声から生まれました）。
- **新しい Claude Code で Copilot 引き継ぎのセッションにそのまま入る**：新しい Claude Code は未知の API キーに対して確認ダイアログを表示し、既定で「No (recommended)」が選ばれています。これまで引き継ぎが書き込んでいたプレースホルダーはちょうどこれに当たってしまい、ユーザーの目の前には未ログインのセッションがありました。現在は `ANTHROPIC_AUTH_TOKEN` のプレースホルダーを書き込み、ダイアログなしでそのまま入れます。
- **CC Switch で OMO を管理し続ける**：OMO 4.19.3 から設定は `~/.omo/omo.jsonc` に統一され、旧ファイルは読まれなくなりました。これまでのプロバイダ切り替えは成功したように見えて、実際にはすべて空振りでした。現在は統一設定ファイル（`omo.jsonc` または `omo.json`）を検出すると、その `"[opencode]"` セクションに書き込みます。OMO フォームのモデル選択には、`opencode models` が実際に報告するランタイムのモデルもマージされます。
- **認証センターで ChatGPT アカウントごとのサブスクリプション使用量を見る**：複数アカウントでも、切り替えながら 1 つずつ確認する必要はもうありません。
- **大きなデータベースで頻繁に固まらない**：バックアップのエクスポートはバッチ INSERT に、同期の復元は単一トランザクションになりました——行ごとの fsync こそが自動同期の周期的な固まりの元凶でした。Codex 使用量の全量再インポートは実コーパスで 36.3 秒から 11.1 秒に短縮（macOS）、Windows ではさらに大きく縮まります。
- **ゲートウェイに握りつぶされたツール呼び出しを、静かに放置されるのではなく見えるようにする**：サードパーティの Chat ゲートウェイが関数名のないツール呼び出しを返した場合、変換層はこれまでそれらを捨てたうえで「このターンは完了」と報告し、Codex はそのまま静かにループを終えていました。現在この状況は明確にエラーとなり、破棄箇所には構造化ログが付くため、[#4341](https://github.com/farion1231/cc-switch/issues/4341) のような問題をようやく実トラフィックから診断できます。
- **Hermes のプロンプトを本当に効かせる**：Hermes が実際に読み込む `~/.hermes/SOUL.md` に書き込みます。読まれることのない `AGENTS.md` ではありません。
- **これまで入らなかった Skill をインストールする**：ast-grep のような同名のラッパーディレクトリを持つリポジトリがインストールできるようになりました。skills.sh の入れ子 Skill の README リンクも 404 ではなくなります（既存レコードの回復には 1 回の再インストールが必要です。[アップグレード時の注意](#入れ子の-skill-の既存レコードは-1-回再インストールが必要です)を参照）。

---

### 利用ガイド

本リリースの変更は使用量統計と拡張管理パネルに集中しています。以下のドキュメントとあわせてお読みください：

- **[使用量統計](/ja/docs?section=proxy&item=usage)**：使用量ダッシュボードのデータソースと集計基準。交錯カウンターの多重計上がどう起きたか、どのような場合に手動での再構築が必要かを理解する助けになります。
- **[MCP 管理](/ja/docs?section=extensions&item=mcp)** と **[Skills 管理](/ja/docs?section=extensions&item=skills)**：新しい検索と一括切り替えが加わった 2 つのパネルです。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

CC Switch v3.19.2 は正確性を主眼としたメンテナンスリリースで、軸は 3 つあります。1 つ目は数字を正しくすることです。Codex のセッションインポーターはカウンターが交錯したファイルで使用量を数倍に計上することがありました（[#3011](https://github.com/farion1231/cc-switch/issues/3011)）。本リリースでは「各ターンの明示的な増分を優先し、完全な署名でリプレイを識別する」アルゴリズムに切り替え、約 1,900 件の実セッションファイルのリプレイ検証で締めくくりました。バックアップと使用量インポートの 2 つの書き込み経路も同時にバッチ化され、大きなデータベースでのインポートの固まりが大幅に緩和されます（[#2100](https://github.com/farion1231/cc-switch/issues/2100) も改善が見込まれます）。

2 つ目は境界を固めることです。外部コントリビューターによるセキュリティ強化の一巡で、使用量スクリプトのランタイム、Grok のセッションログ、Codex のカタログファイル、プロキシがバッファするレスポンスボディの無制限読み取りをすべて上限で抑え、ディープリンクのインポート確認ダイアログには、これまで収集していながら表示していなかった 2 つの認証情報フィールドを追加しました。3 つ目は日常の使い勝手を補うことです。MCP / プロンプト / Skills の 3 パネルの検索、MCP と Skills のアプリ単位の一括切り替え、認証センターのアカウントごとのサブスクリプション使用量、そして OMO の統一設定とランタイムモデルの 2 つの適応です。このほか、Copilot のログイン、Hermes のプロンプト、Skill のインストールなど 7 件の個別の不具合修正があります。本リリースに**データベーススキーマのマイグレーションはなく**（バージョンは v16 のまま）、アップグレードは軽量です。

**リリース日**：2026-08-06

**変更規模**：24 commits | 109 files changed | +12,340 / -1,897 lines

---

### 追加機能

#### 管理パネル：検索とアプリ単位の一括切り替え

MCP・プロンプト・Skills の 3 つのパネルに共通の検索ボックスが付きました——Esc でクリアでき、内容があるときだけグローバルの「戻る」ショートカットを横取りするため、普段の操作の癖に影響しません。MCP と Skills の一覧上部にあるアプリ別のカウントバッジは 3 状態のトグルボタンになりました。あるアプリを一覧全体でまとめて有効化・無効化でき、1 件ずつスイッチを切り替える日々は終わりです（[#5954](https://github.com/farion1231/cc-switch/issues/5954)、[#5935](https://github.com/farion1231/cc-switch/issues/5935)）。

一括操作は意図的に並行ではなく**直列で実行**します——各アプリのライブ設定は単一のファイルで、並行に書き込むと互いに上書きし合うためです。失敗した項目は集めてまとめて報告されます。一括切り替えは検索で絞り込んだ部分集合ではなく**一覧全体**に作用します。「絞り込んだ結果だけを切り替えたつもりが、実際の状態が不明」という曖昧さを避けるためです。

底層ではデータ層の古い問題も 2 つ修正しました。MCP の切り替えは「行全体を読み、メモリで変更し、行全体を書く」方式から単一カラムのアトミックな UPDATE に変わり、2 つのアプリをほぼ同時に切り替えても更新が失われなくなりました。Skill の更新は保存前にレコードがまだ存在しインストール世代が変わっていないことを再確認するため、遅い更新タスクがアンインストール直後の Skill を復活させることはもうできません。検索インデックスは明示的なホワイトリストで、環境変数とリクエストヘッダが検索対象のテキストに**入ることは決してありません**。

#### 認証センター：アカウントごとのサブスクリプション使用量

設定 → 認証センターは、ChatGPT（Codex OAuth）の各アカウントのサブスクリプション使用量をインラインで表示するようになりました。プロバイダカードのフッターがすでに使っているクエリを再利用します——アカウント単位で重複を除き、5 分間キャッシュし、マウント時に 1 回だけ取得してポーリングしません。複数アカウントのユーザーが残量を見るために 1 つずつ切り替える必要はなくなりました。（[#4887](https://github.com/farion1231/cc-switch/pull/4887)）

#### OMO のモデル選択にランタイムのモデルをマージ

OMO フォームのモデル選択はこれまで静的な一覧だけでした。現在は `opencode models` も実行し、ローカルにインストールされた OpenCode が実際に報告するモデルをマージします。この補助プロセスは意図的にサンドボックスに閉じ込めています。プロジェクトレベルの設定探索を無効化し、作業ディレクトリを OpenCode の設定ディレクトリに固定するため、フォームを開いただけでどこかのプロジェクトの `.opencode/` プラグインが実行されることはありません。全体は 20 秒の制限時間付きで、超過するとプロセスツリーごと終了します（macOS / Linux はプロセスグループ、Windows は `taskkill /T`、WSL はディストリビューション内の `timeout`）。失敗した場合はいずれも静的な一覧にフォールバックし、通知を表示します。（[#5522](https://github.com/farion1231/cc-switch/pull/5522)）

#### Qwen3.8 Max の組み込み価格

`qwen3.8-max` を公式の定価で投入します。100 万 token あたり入力 $2 / 出力 $6、キャッシュ読み取り $0.25、キャッシュ書き込み $2.50（入力価格の 125%、公式の明示的なコンテキストキャッシュ料率）です。「存在しない場合のみ挿入」で投入されるため、自分で変更した価格は影響を受けません。（[#6053](https://github.com/farion1231/cc-switch/pull/6053)）

---

### 変更

#### パートナー一覧のメンテナンス

NekoCode と Unity2.ai のパートナープリセットを、すべてのアプリ・README・言語ファイルから削除しました。七牛（Qiniu）プリセットの並び順も調整しています。

---

### 修正

#### カウンターが交錯すると Codex の使用量が多重計上される問題（最大数倍）

セッションインポーターはこれまで、単一の高水位線から累計値の差分を取っていました——1 つのファイルに単調増加のカウンターが 1 つだけならこれで正しいのですが、実際のログには 2 つの交錯形態が存在します。ゲートウェイが同じ**変化していない**スナップショットをレート制限バケットを変えながら繰り返し再送するものと、本当に異なる 2 つの累計カウンターが交互に現れるものです。旧アルゴリズムはどちらの形態でも再送や交互出現を新しい増分として扱い、現場のファイルでは実測で 6〜8 倍の水増しがありました。

現在のインポーターは、各イベントが明示的に持つ「このターンの使用量」を優先して読み取り、完全な token 署名でリプレイを識別します。重複排除は意図的に狭くしてあります。スナップショットは**同じソース自身の直前の署名**か**直前の token イベント**とだけ比較します——他のソースの古い署名とは比較しません。正当なカウンターのリセットは古い数値を再現するため、テーブル全体を走査すると誤って飲み込んでしまうからです。累計値しか持たない旧形式は単一のグローバル基線にフォールバックし、意味はこれまでと同じです。

修正は約 1,900 件・計 1.7 GB の実セッションファイルのリプレイで検証しました。独立に再計算した理想値との差は 0.001% で、残る差分はすべて、旧アルゴリズムがカウンターのリセットを切り詰めて飲み込んでいたリクエストを、新アルゴリズムが正当に救い出したものです。過去のデータは意図的に書き換えません——正常化の方法は「アップグレード時の注意」を参照してください。（[#3011](https://github.com/farion1231/cc-switch/issues/3011)、[#3015](https://github.com/farion1231/cc-switch/issues/3015)）

#### 破棄されたツール呼び出しが「ターン完了」を装わなくなりました

サードパーティの Chat ゲートウェイは、まれに**関数名のない**ツール呼び出しを返します。Chat → Responses の変換層はこれまでそれらを黙って破棄したうえ、そのターンを `completed` と報告していました——Codex には「成功したが何もすることがないターン」が見え、静かにエージェントループを終えていました。診断可能なはずの上流の障害が、無音の停止に変わっていたのです。

現在は、あるターンのツール呼び出しがすべて破棄され使えるものが 1 つも残らなかった場合、ストリーミング経路は `response.failed` を発行し、非ストリーミング経路は変換エラーを報告します。判定は `status == "completed"` に限定されるため、`finish_reason: length` の切り詰めは自身の `incomplete` の意味を保ちます。3 つの破棄箇所はいずれも、内容を含まない構造化フィールドを記録します——call id の有無、引数のバイト数、終了理由です——[#4341](https://github.com/farion1231/cc-switch/issues/4341) のような問題をようやく実トラフィックから診断できます。有効なツール呼び出しを含むターン、テキストのみのターン、切り詰められたターンの動作は変わりません。

#### OMO の設定が、もう読まれないファイルに書き込まれていた問題

OMO 4.19.3 は設定を `~/.omo/omo.jsonc`（次いで `omo.json`）に統一し、移行時に旧来のアプリ別ファイルを改名して退避します。それ以降、旧パスしか知らない CC Switch は OMO の設定チェーンから外れたファイルに書き込み続けており、プロバイダの切り替えは成功したように見えて、実際にはすべて空振りでした（[#5945](https://github.com/farion1231/cc-switch/issues/5945)）。

現在は統一設定ファイルを検出すると、OpenCode の設定を OMO の `"[opencode]"` セクションに書き込みます——そして**ここにしか書きません**。OMO はルートのスキーマを厳格に検証し、未知のルートキーが 1 つでもあるとファイル全体を破棄するためです。書き込みはドキュメントを JSON5 として扱います。コメント・キーの順序・行末はそのまま保たれ、内容に変化がなければ書き込みません。さらに毎回の書き込み前に結果を再パースし、意図した内容と意味的に比較します——シリアライズがドキュメントを壊す場合、書き込みは拒否され、元のファイルはそのまま残ります。壊れたファイルを保存することは決してありません（既知の発生条件は「アップグレード時の注意」を参照）。同じ変更で、すべての受管アプリの Windows でのアトミック書き込みを `ReplaceFileW` に置き換え、旧来の「削除してから改名」の手順で対象ファイルが一瞬存在しなくなる窓を塞ぎました。

#### Copilot 引き継ぎで新しい Claude Code がログイン状態に入れない問題

新しい Claude Code は未知の API キーに確認ダイアログを表示し、既定で「No (recommended)」が選ばれています——Copilot 引き継ぎがこれまで書き込んでいた `ANTHROPIC_API_KEY` のプレースホルダーはちょうどこれに当たっていました。推奨に従うとキーは無視され、ユーザーの前には未ログインのセッションが残ります。引き継ぎは現在 `ANTHROPIC_AUTH_TOKEN` のプレースホルダーを書き込み、ダイアログなしでそのまま入れます。プロバイダフォームの詳細設定で `ANTHROPIC_API_KEY` フィールドを明示的に選んでいるプロバイダは旧来の動作を保ちます。Copilot の転送経路には、他の経路がすでに持っていた `[1M]` コンテキストマーカーの除去も追加され、`claude-*[1M]` 形式のモデル ID がそのまま GitHub の API に送られることはなくなりました。（[#5832](https://github.com/farion1231/cc-switch/pull/5832)）

#### Hermes のプロンプトのファイル名が間違っていた問題

Hermes が `~/.hermes/` から読み込む人格ファイルは `SOUL.md` で、そこで `AGENTS.md` を探すことはありません——後者はプロジェクトレベルのコンテキストで、作業ディレクトリから上に向かって探索されるものです。CC Switch のプロンプト管理は Hermes 対応を追加した日から `~/.hermes/AGENTS.md` を書いており、Hermes プロンプトを有効にしても生まれるのは読まれないファイルでした。現在は `~/.hermes/SOUL.md` を読み書きし、既存の取り込み機構もそのまま働きます。自分で書いた SOUL.md は、置き換えられる前にデータベースへ取り込まれます。（[#5777](https://github.com/farion1231/cc-switch/issues/5777)）

#### 同名のラッパーディレクトリを持つ Skill リポジトリが入らない問題

ast-grep の公式 Skill をインストールすると「SKILL.md がない」と報告されていました。このリポジトリはルートに Skill と同名のラッパーディレクトリを持ち、本物の Skill はさらに深くに入れ子になっていますが、リゾルバーは名前が一致した最初のディレクトリを返していたのです。ソースディレクトリの解決は現在 SKILL.md 自体をアンカーとします——それを持たないディレクトリが選ばれることはありません——あわせて、この種のリポジトリで更新チェックが「常に更新あり」と報告し続ける幻の通知も直りました。（[#4141](https://github.com/farion1231/cc-switch/issues/4141)）

#### skills.sh の入れ子 Skill の README リンクが 404 になる問題

skills.sh の発見フローは Skill の末端のディレクトリ名しか報告しません。インストール時には本物の入れ子ディレクトリを解決できていたのに、保存される README リンクは相変わらず名前からの推測で組み立てられており、開くと 404 でした。リンクは現在、インストーラーが**実際に解決したディレクトリ**から生成されます。修正はインストール経路のみに働きます——旧バージョンで書き込まれたレコードは 1 回再インストールしないと回復しません。「アップグレード時の注意」を参照してください。（[#6111](https://github.com/farion1231/cc-switch/issues/6111)）

#### すべてのアプリを有効にするとヘッダのボタンが切れる問題

すべてのアプリタブ・プロファイル切り替え・引き継ぎスイッチを同時に表示するとヘッダが溢れ、「プロバイダを追加」ボタンが切れていました。主要な操作は縮まない領域に固定され、アプリ切り替えは幅を認識するようになりました。収まらないアプリは「その他」のポップオーバーに畳まれ、現在のアプリは常に見えています。

#### ルート状態のアニメーションがバックグラウンドで GPU を浪費する問題

ルート状態インジケーターのパルスアニメーションは、ウィンドウのフォーカスが外れても動き続け、純粋な装飾のために GPU を占有していました。現在はウィンドウのフォーカスが data 属性と CSS を通じて鼓動を制御します——フォーカスが外れるとアニメーションは完全な不透明度で静止し、システムの「視覚効果を減らす」設定では完全に無効になります。データのポーリングは影響を受けません。止まるのは装飾だけです。（[#5767](https://github.com/farion1231/cc-switch/pull/5767)）

---

### セキュリティ強化

#### 無制限読み取りをすべて上限で抑え、確認ダイアログはフィールドを隠さない

外部コントリビューターによる 6 項目の強化です（[#5919](https://github.com/farion1231/cc-switch/pull/5919)）：

- **使用量スクリプトにリソースと時間の制限**：使用量スクリプトはディープリンクや同期されたデータベース経由でマシンに到達しえますが、これまで制限のない JS ランタイムで動いており、`while(true)` の 1 行でバックエンドのスレッドを永久に固められました。ランタイムは現在、5 秒での中断、16 MiB のメモリ上限、256 KiB のスタック上限を強制します。
- **Grok セッションログの読み取りに境界**：50 MiB を超えるファイルはスキップし、ディレクトリの再帰は 16 階層まで、シンボリックリンクはたどりません——`~/.grok/sessions` 配下のシンボリックリンクの環は、これまでスタックオーバーフローを起こせました。
- **Codex モデルカタログのパスを制限**：`model_catalog_json` はこれまでファイル名だけを見て任意の絶対パスを信頼していました。現在は Codex の設定ディレクトリの中に解決されることが必須で——`canonicalize` の後にも再チェックするためシンボリックリンクでは抜け出せません——1 回の読み取りは 32 MiB が上限です。
- **プロキシがバッファするレスポンスボディに上限**：全体を収集するボディ——非ストリーミングのレスポンス、エラーレスポンス、全体の検証が必要な経路——は 128 MiB が上限で、チャンクの到着時に逐次加算し、上限を超えた瞬間に接続を切断します。収集し終えてから比較するのではありません。ストリーミング経路（透過転送とストリーミング変換）はもともと全体をバッファしないため、総量の上限はありません。
- **展開の予算を前置**：展開の上限はデコーダーの読み取り側に置かれ、gzip・deflate・zstd・brotli をすべてカバーします。圧縮爆弾が無制御に膨張することはできません。上限を超えたレスポンスは独立した 502 に対応付けられ、再試行可能なネットワークエラーと誤判定されることはありません。
- **ディープリンクの確認ダイアログに 2 つのフィールドを追加**：プロバイダのインポート確認はこれまで `usageAccessToken` と `usageUserId` を解析・保存しながら一度も表示していませんでした。現在はどちらも承認前に表示され、トークンは通常どおりマスクされます。

---

### パフォーマンス

#### バックアップ：エクスポートをバッチ化、復元を単一トランザクションに

2 つの方向にはそれぞれ独立したコストがありました。**エクスポート側**はこれまで 1 行ごとに 1 つの INSERT で、大きなバックアップのインポートでは SQLite が数万の文を 1 つずつ解析・準備・破棄していました。現在は 200 行 / 1 MB を 1 バッチとして複数行の INSERT を生成し、文の数は 2 桁減り、バックアップファイル自体も約 4 分の 1 に縮みます。**復元側**では、WebDAV / S3 の同期インポートのたびにローカル保持のテーブルを書き戻しますが、これまでは 1 行ごとが暗黙のトランザクションでした——1 行につき完全なジャーナル書き込みと fsync を 1 回ずつ払っており、これこそが大きなデータベースで自動同期が周期的にアプリを固める元凶でした。現在は復元全体が単一のトランザクションで完了します。

旧形式の 1 行ずつのバックアップは従来どおりインポートでき、新形式もアプリに同梱されるすべての SQLite のサポート範囲内で、バージョン間で双方向に互換です。[#2100](https://github.com/farion1231/cc-switch/issues/2100) で報告されたマシン間インポートの固まりはこれで緩和される可能性が高いです——実際の結果を同 issue にお寄せください。（[#6122](https://github.com/farion1231/cc-switch/pull/6122)）

#### Codex 使用量の全量再インポートが約 3 倍高速化、Windows ではさらに

全量の再インポート——v16 より前の SQL バックアップの取り込み、マシン間復元後のカーソル不一致、手動の再構築で発生します——は、大きなコーパスで CPU コアを数分間占有していました。token イベントの 1 つ 1 つが自動コミットのトランザクションを構成し、1 行ごとにジャーナルの作成 / fsync / 削除のサイクルを丸ごと払い、さらにアーカイブファイルごとにインデックスの効かないカーソル継承クエリを実行していたためです。

現在はイベントを 1,000 件ずつのバッチでコミットし、バッチ間で接続ロックを解放するため UI のクエリが割り込めます。カーソルは最後のバッチと同じトランザクション内で前進するため、クラッシュしてもカーソルがデータより先行することは決してありません。カーソルとモデル価格はパスごとに 1 回先読みされ、頻出の文はプリペアドステートメントのキャッシュを使います。1,920 件 / 1.7 GB の実コーパスは macOS（release ビルド）で 36.3 秒から 11.1 秒に短縮。Windows では 1 行ごとの fsync に数ミリ秒かかるため、絶対的な短縮幅は 1 桁大きくなります。変更の前後で同じコーパスをリプレイして等価性を検証済みです。82,000 行のインポート結果はすべてのエクスポート列でバイト単位に一致し、インポート / スキップの件数も完全に同じです。

---

### アップグレード時の注意

#### 本リリースにデータベースマイグレーションはありません

v3.19.2 にスキーマのマイグレーションは含まれず（バージョンは v16 のまま）、アップグレード前のバックアップも発生しないため、そのまますぐに利用できます。

#### Codex の過去の使用量の水増しは手動で 1 回再構築が必要です

交錯カウンターの修正が保証するのは**今後の正しさだけ**です。過去の行は意図的に書き換えず、自動の再構築もありません。ダッシュボードの Codex の数字が明らかに高すぎ、セッションファイルに交錯の形態がある場合は、アップグレード後に**使用量ページ → Codex 使用量のメンテナンス →「Codex 使用量を再構築」**で 1 回だけ手動で再構築してください——再構築の前にデータベースは自動でバックアップされます。削除済みのセッションログに対応する過去の分は再インポートできません。本リリースのインポート高速化により、この再構築は従来より約 3 倍速くなっています。

ほとんどのインストールは影響を受けません。交錯の形態を含まないデータでは、新旧アルゴリズムの差は 1,000 分の 1 以内です。

#### 入れ子の Skill の既存レコードは 1 回再インストールが必要です

skills.sh 経由でインストールされ README リンクが 404 になっている既存の Skill は、アンインストールして再インストールすれば正しいリンクに戻ります。その場での「更新」ではリンクは書き換わりません。

#### アップグレード後の初回同期でバックアップファイルが 1 回丸ごと再転送されます

バックアップの dump の形式が変わり、同期プロトコルはこれを全体のハッシュで扱う不透明な成果物と見なすため、アップグレード後の最初の WebDAV / S3 同期では `db.sql` が丸ごと再転送されます——1 回きりで、害はありません。

#### Copilot のプレースホルダーは次回の引き継ぎ書き込みで有効になります

`AUTH_TOKEN` のプレースホルダーは、引き継ぎが次にライブ設定を書き換えるときに有効になります——プロバイダを切り替えるか、引き継ぎを再起動してください。プロバイダフォームの詳細設定で `ANTHROPIC_API_KEY` フィールドを明示的に選んだプロバイダは影響を受けず、選択はそのまま保たれます。

#### OMO の統一設定はファイルの存在で判定します

判定の根拠はファイルが存在するかどうかであり、OMO のバージョンではありません。`~/.omo/omo.jsonc`（または `omo.json`）が存在すればその場で編集し、どちらも存在しなければ従来どおり旧来の OpenCode 層のファイルに書き込みます。既知の制限：統一設定ファイルに**ブロックコメント**（`/* … */`）が含まれると、ドキュメント保護のため書き込みはエラーで拒否されます——行コメント（`//`）は影響を受けません。上流の JSON5 ライターが修正されるまでは、プロバイダを切り替える前にブロックコメントを取り除いてください。

#### 一括切り替えは一覧全体に作用します

管理パネルの一括アプリ切り替えは、検索で絞り込んだ部分集合ではなく、すべての項目に作用します。

#### プロキシがバッファするレスポンスボディの上限は 128 MiB です

全体のバッファが必要なプロキシレスポンス——非ストリーミングのレスポンスとエラーレスポンス——は、128 MiB を超えると転送されず 502 で失敗します。透過転送のストリーミングレスポンスは影響を受けません。通常の LLM レスポンスは大きくても数 MB なので、この上限に達するのは上流の異常時だけです。この失敗はリクエストを終了させ、次のアドレスへのフェイルオーバーは発生しません。

---

### リスク通知

#### 継続してお伝えしている注意事項

**xAI Grok OAuth サインイン**：公式 Grok CLI の公開 OAuth クライアント識別情報を再利用しており、利用によってアカウントの制限や停止につながる恐れがあります——詳細は [v3.18.0 release notes](/ja/changelog/3.18.0#リスク通知) を参照してください。

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**SuperGrok の残量照会**：プロバイダカードの残量表示は grok.com の非公開の課金エンドポイントに依存しており、xAI がインターフェースを変更すると機能しなくなる可能性があります——詳細は [v3.19.0 release notes](/ja/changelog/3.19.0#リスク通知) を参照してください。

**サードパーティプロバイダへのルーティング**：CC Switch のローカルプロキシで Codex・Claude Desktop・Grok Build のリクエストを変換してサードパーティのプロバイダへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダごとに異なります。利用前に対象プロバイダの利用規約をお読みください。

上記の機能を有効にした時点で、ユーザーは関連するリスクを自ら引き受けることになります。CC Switch は、これらの機能の利用に起因するアカウントの制限・警告・サービス停止について、一切の責任を負いません。

---

### 謝辞

本リリースの 24 コミットのうち 13 は外部コントリビューターの PR です——9 名のコントリビューターが、使用量のヘッドライン修正からセキュリティ強化まで、ほぼすべての主軸をカバーしました。

#### コード貢献

- [#5854](https://github.com/farion1231/cc-switch/pull/5854)：Codex の交錯カウンター使用量修正——本リリースのヘッドラインです。@MJYKIM99 さんに感謝します。実ファイルの証拠を携えて登場し、レビューに沿って 3 巡の磨き込みを経て全量リプレイの収束まで到達しました。また、自身の交錯ファイルで独立にリプレイし、こちらの検証と突き合わせてくださった @ayanamislover さんにも感謝します。
- [#5919](https://github.com/farion1231/cc-switch/pull/5919)、[#6122](https://github.com/farion1231/cc-switch/pull/6122)、[#6119](https://github.com/farion1231/cc-switch/pull/6119)：6 項目のセキュリティ強化、バックアップ性能の改造、skills.sh の README 修正。@zayokami さんに感謝します——本リリースの「セキュリティ強化」と「パフォーマンス」の 2 章は、大半がこの 3 つの仕事です。
- [#6011](https://github.com/farion1231/cc-switch/pull/6011)、[#5522](https://github.com/farion1231/cc-switch/pull/5522)、[#5767](https://github.com/farion1231/cc-switch/pull/5767)：OMO 統一設定への適応、ランタイムモデルの発見、ルート状態アニメーションの GPU 修正。@allenxu09 さんに感謝します。
- [#5967](https://github.com/farion1231/cc-switch/pull/5967)：管理パネルの検索と一括切り替え、あわせてデータ層の並行性の古い問題を 2 つ修正。@YUZHEthefool さんに感謝します——#6119 でも協力し、修正を最小の形に収束させました。
- [#4887](https://github.com/farion1231/cc-switch/pull/4887)：認証センターのアカウントごとのサブスクリプション使用量。@SaladDay さんに感謝します。
- [#5832](https://github.com/farion1231/cc-switch/pull/5832)：Copilot 引き継ぎの新しい Claude Code への対応。@Suaig さんに感謝します。
- [#5779](https://github.com/farion1231/cc-switch/pull/5779)：Hermes プロンプトのファイル名修正。@mmm-05610 さんに感謝します——報告の [#5777](https://github.com/farion1231/cc-switch/issues/5777) から修正の提出まで、お一人で完結させました。
- [#4153](https://github.com/farion1231/cc-switch/pull/4153)：Skill のソースディレクトリを SKILL.md をアンカーとして解決。@makoMakoGo さんに感謝します。
- [#6053](https://github.com/farion1231/cc-switch/pull/6053)：Qwen3.8 Max の組み込み価格。@mhy1227 さんに感謝します。

#### 問題報告

- [#3011](https://github.com/farion1231/cc-switch/issues/3011) で「`total_token_usage` が単調増加ではない / 再送が新しい増分として扱われている」と正確に指摘してくださった @KeShih さんに感謝します——本リリースのヘッドライン修正の問題定義はこの報告から直接来ており、[#3015](https://github.com/farion1231/cc-switch/issues/3015) では修正の方向性も先んじて提案してくださいました。
- OMO 統一設定が未対応であることを報告してくださった @Syuryuuki さん（[#5945](https://github.com/farion1231/cc-switch/issues/5945)）、ast-grep の Skill が入らないことを報告してくださった @abcfy2 さん（[#4141](https://github.com/farion1231/cc-switch/issues/4141)）、skills.sh の入れ子 Skill のリンクが 404 になることを報告してくださった @mortalBibo さん（[#6111](https://github.com/farion1231/cc-switch/issues/6111)）に感謝します。
- @kith13 さん（[#5954](https://github.com/farion1231/cc-switch/issues/5954)）と @Getianyu1998 さん（[#5935](https://github.com/farion1231/cc-switch/issues/5935)）に感謝します——管理パネルの検索と一括切り替えは、この 2 つの提案から生まれました。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードするか、公式サイト [ccswitch.io](https://ccswitch.io) から入手してください（ダウンロードは Cloudflare のエッジノード経由で配信され、GitHub への到達性に依存しません）。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                         |
| ---------------------------------------- | -------------------------------------------- |
| `CC-Switch-v3.19.2-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー |
| `CC-Switch-v3.19.2-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます   |

Windows ARM64 デバイスでは、ファイル名に `arm64` が含まれる対応する成果物を選択してください。

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.19.2-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.19.2-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.19.2-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名のアーキテクチャ識別子を、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.19.2-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.19.2-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を利用                              |
| その他 / 不明な場合                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

## [3.19.1] - 2026-07-31

> 本リリースの主軸は**前バージョンの積み残しを片付けること**です。中国系 Codex ゲートウェイ 3 社が Responses API のネイティブ対応を確認できたため、**ローカルルーティングの引き継ぎが不要**になりました——DeepSeek と火山方舟 Coding Plan のプリセットはローカルルーティング経由から直接接続へ変更、新規追加の Tencent Hunyuan TokenHub は最初から直接接続です。日常的に遭遇しうる 4 つの不具合も修正しました——**Claude Desktop の使用量が v3.18.0 以降 2 重に計上されていた問題**（アップグレード後に過去の数値も自動で正常化しますが 30 日の期限があります。「アップグレード時の注意」を参照）、公式 Codex プロバイダに戻すと 401 のままログイン画面も表示されなくなる問題、設定ページからの Grok Build アップグレードが `os error 2` の一言で失敗する問題、Grok Build で引き継ぎを有効にすると 404 になる問題です。さらに、これまで $0 で計上されていた 8 モデルに組み込み価格を追加し、UI 文言 39 件の言語の問題を修正しました。本リリースに**データベースマイグレーションはなく**、また本プロジェクト史上初めて削除行数が追加行数を上回ったリリースでもあります。

### ハイライト：本リリースでできること

- **DeepSeek・火山方舟 Coding Plan・Tencent Hunyuan を Codex から直接接続する**：3 社の公式 Codex ドキュメントで、エンドポイントが Responses API をネイティブ提供していることが確認できました。DeepSeek と火山方舟 Coding Plan の既存プリセットは Chat 形式からネイティブ形式に変わり、プロバイダカードの「ルーティングが必要」バッジと切り替え時の確認メッセージがなくなり、リクエストはローカルプロキシのプロトコル変換を通らなくなります。Tencent Hunyuan TokenHub は本リリースで追加されたプリセットで、最初からネイティブ形式です。**DeepSeek V4 Pro はまだ直接接続で使えない点にご注意ください**——ベンダー側で Codex 連携がまだ開放されていません。直接接続では V4 Flash（プリセットの既定モデル）をご利用ください。詳細は[アップグレード時の注意](#deepseek-v4-pro-はまだ直接接続で使えません)を参照してください。
- **DeepSeek に DeepSeek 自身が公開したモデルカタログを使わせる**：新しい「公式ベンダーカタログのミラーリング」機構は、ベンダーが公開している `models.json` をそのまま当該ベンダーのエンドポイント向けに配信します。これにより freeform な `apply_patch` の登録と、対になる GPT-5 ハーネスがセットのまま保持され、中立テンプレートに押し込められることがなくなります。判定はホスト名のみで行い、モデル名では行いません——同じモデルでも、再販するアグリゲータが同じ機能を実装しているとは限らないためです。
- **Claude Desktop の正しい使用量を得る**：v3.18.0 以降、ローカルゲートウェイ経由の Claude Desktop のトラフィックはダッシュボードに 2 回記録されていました——1 回はプロキシから、もう 1 回はセッションログの取り込みから——token・費用・リクエスト数がおよそ 2 倍になっていました。本リリースの修正後、明細行が残っている日は自動的に正しい数値に戻ります。**再構築の操作は不要です。**
- **公式 Codex プロバイダに戻した後に正常にログインする**：これまでサードパーティのプロバイダから組み込みの公式 Codex エントリに戻すと、サードパーティのキーが `~/.codex/auth.json` に残っていました。Codex はそのキーで公式エンドポイントにリクエストし、確実に 401 になります——しかもファイルが存在するため Codex 自身のログイン画面にも戻らず、アプリ内から抜け出す手段がありませんでした。
- **設定ページから Grok Build をアップグレードする**：`grok update` は 0.2.112 以降、内部で npm を呼び出して配布を行うようになりましたが、GUI から起動したアプリからは node が見えないため、アップグレードは `Error: No such file or directory (os error 2)` の一言で失敗していました。
- **Grok Build で 404 にならずに引き継ぎを有効にする**：API 形式を手動で OpenAI Chat または Anthropic に変更した Grok Build プロバイダで引き継ぎを有効にすると、プロキシが登録していないルートにリクエストが送られ、そのまま 404 になっていました。フェイルオーバーも使用量の記録もありません。さらに Grok Build のリクエストはこれまで毎回新しいセッションとして扱われ、キャッシュキーの注入とセッション単位の集計がどちらも効かなくなっていました。
- **これまで $0 で計上されていた 8 モデルの実際のコストを見る**：`gpt-5.3-codex-spark`、`gemini-3.5-flash-lite`、`kimi-k2.7-code-highspeed`、`glm-5-turbo`、`glm-5v-turbo`、`qwen3.6-flash`、および日付サフィックスのない `claude-opus-4-6` / `claude-sonnet-4-6` です。
- **繁体字中国語の UI で「バージョン情報」ページのツール管理を読む**：30 件の文言が簡体字中国語・英語・日本語にしか追加されておらず、繁体字中国語が漏れていました。i18next は黙って英語にフォールバックするため、このパネルは v3.16.0 以降ずっと半分英語のままでした。さらに 9 件の文言は**すべての言語で**簡体字中国語が表示されていました。
- **公式サブスクリプションと DeepSeek を二者択一ではなく行き来する**：`auth.json` と `config.toml` はどちらもスロットが 1 つしかないファイルで、Codex 自身は 2 組目の認証情報を保持できません。ベンダーのワンクリックスクリプトはこの設定を自分専用に書き換えますが、CC Switch はプロバイダごとにまとめてスナップショットして復元します——これが公式スクリプトとの最も実際的な違いです。詳細は[後述の比較](#cc-switch-経由の導入と公式スクリプトの違い)を参照してください。

---

### 利用ガイド

本リリースの変更は Codex の接続方式と使用量の集計基準に集中しています。以下のドキュメントとあわせてお読みください：

- **[ローカルルーティング](/ja/docs?section=proxy&item=routing)**：どのプロバイダで引き継ぎが必要か、引き継ぎが何をするか。本リリース以降、DeepSeek・火山方舟 Coding Plan・Tencent Hunyuan には不要になります。
- **[使用量統計](/ja/docs?section=proxy&item=usage)**：使用量ダッシュボードのデータソースと集計基準。Claude Desktop の 2 重計上がどう起きたか、修正後もなぜ一部の過去日を戻せないかを理解する助けになります。
- **[Codex で DeepSeek のような Chat 形式 API を使う](/ja/tutorials/codex-deepseek-routing-guide)**：このガイドはローカルルーティングが Responses を Chat Completions に変換する仕組みを説明したもので、**本リリースに合わせて更新済み**です。冒頭に判定セクションを追加しました——プリセットから新規作成した DeepSeek は直結でルーティング不要ですが、アップグレード前に保存したプロバイダと `deepseek-v4-pro` は引き続き必要です。仕組みの部分は Kimi・Zhipu GLM・SiliconFlow など Chat 形式のままのプロバイダにはそのまま当てはまります。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

CC Switch v3.19.1 はメンテナンスリリースで、軸は 3 つあります。1 つ目は中国系 Codex ゲートウェイがまとめてネイティブ Responses に移行したことです。DeepSeek は `api.deepseek.com` に直接接続し、あわせて再利用可能な機構をもたらしました——ベンダー自身が公開するモデルカタログをそのままミラーリングして配信し、freeform な `apply_patch` の登録と対になる GPT-5 ハーネスが中立テンプレートに畳み込まれず、整合したまま保たれます。火山方舟の Coding Plan エンドポイント `/api/coding/v3` も公式ドキュメントでの確認を経て追随し、Tencent Hunyuan の TokenHub が新しいプリセットとして加わりました。3 つとも、もうローカルルーティングの引き継ぎを有効にする必要はありません。

2 つ目は実際に遭遇しうる 4 つの不具合の修正です。Claude Desktop の使用量が v3.18.0 以降 2 回記録されていた問題（[#5938](https://github.com/farion1231/cc-switch/issues/5938)）、組み込みの公式 Codex プロバイダに戻すとサードパーティの `auth.json` が残り、401 になったうえログイン画面も出なくなる問題、`grok update` が GUI 環境では `os error 2` としか報告しない問題、そして Grok Build のプロキシ引き継ぎが Responses 以外のバックエンドで 404 になり、かつ毎回のリクエストが新規セッション扱いになっていた問題（[#5677](https://github.com/farion1231/cc-switch/pull/5677)）です。3 つ目は減量です。呼び出し元が 1 つもないコード 3,166 行と、未使用の npm 依存 4 件を削除しました——本プロジェクト史上初めて、削除行数が追加行数を上回ったリリースです。このほか、ディープリンクのインポート確認ダイアログはマスクをより厳しく、切り詰めをより少なくし、$0 で計上されていた 8 モデルに価格を追加し、組み込み価格 4 件をベンダーの定価に合わせ直しました。本リリースに**データベーススキーマのマイグレーションはなく**（バージョンは v16 のまま）、アップグレードは軽量です。

**リリース日**：2026-07-31

**変更規模**：12 commits | 71 files changed | +2,324 / -3,680 lines

---

### 追加機能

#### 公式ベンダーモデルカタログのミラーリング（DeepSeek が第 1 号）

Codex はカタログファイルからモデルの機能を読み取りますが、CC Switch はこれまでどのプロバイダに対しても中立テンプレートからカタログを生成していました。アグリゲータにはこれが正しいものの、ベンダー自身の連携が前提としている機能が落ちてしまいます。本リリースからは、公式カタログをアプリに同梱しているベンダーについては、そのベンダー自身のファイルをそのまま配信します。

DeepSeek が第 1 号です。同梱ファイルは `deepseek-v4-flash` と `deepseek-v4-pro` の 2 エントリを持ち、`apply_patch_tool_type: "freeform"`、`web_search_tool_type: "text"`、`supports_search_tool: true`、low / high / max の 3 段階の推論レベル、そして `base_instructions` と `model_messages` に入っている 17,644 文字の GPT-5 ハーネスを保持します——**このハーネスは freeform なツール登録とセットで扱う必要があります**。ハーネス自体がモデルに `apply_patch` の使用を指示しているため、どちらか一方だけを取り出すと整合しなくなるからです。

判定条件は意図的に狭くしてあります。プロバイダがネイティブ Responses の区分に該当し、**かつ** `base_url` が `deepseek.com` 上にあることが条件です。**判定はホスト名で行い、モデルのブランド名では行いません**——同じモデルを再販するアグリゲータが同じ機能を実装しているとは限らず、ブランド名で付与することは、実装していないサービスに機能を与えることになるからです。プロバイダが自身のカタログで明示した項目は引き続き優先されます。未知のモデル ID の場合はフラッグシップのエントリを複製したうえで、そのモデル自身の名称を保ちます。他のすべての区分で生成されるカタログは、変更前とバイト単位で同一です。

#### Tencent Hunyuan（TokenHub）Codex プリセット

Codex のプリセット選択に「Tencent Hunyuan」が追加され、「オープンソース公式」カテゴリの Bailian と StepFun の間に入ります。選択すると `https://tokenhub.tencentmaas.com/v1`、`wire_api = "responses"`、および TokenHub が必須としている `disable_response_storage = true` が書き込まれます。モデルは `hy3` と `hy3-preview` の 2 つを宣言し、コンテキストウィンドウは **256K**（Codex の既定である 128K を受け入れるのではなく）、さらにテキスト専用として印を付けます——Codex が `view_image` の画像ペイロードを、画像を読めないモデルに送ることはなくなります。

ネイティブ Responses のプロバイダであるため、Codex はローカルルーティングなしでゲートウェイに直接接続します。生成されるカタログは中立のネイティブテンプレートを使い、`shell_type = "shell_command"` を固定し、ネイティブゲートウェイが受け付けない freeform な `apply_patch` の登録を外します。アドレス管理と速度計測には最初から 2 つの候補があります——メインドメインと、公式のバックアップである `.cn` ドメインです。地域が独立している国際サイトは、API キーがサイト間で共通ではないため意図的に除外しています。

**API キーは Hy3 の権限が有効な TokenHub のキーである必要がある**点にご注意ください。Coding Plan や Token Plan のサブスクリプションキーは、このエンドポイントでは利用できません。

#### $0 で計上されていた 8 モデルに組み込み価格を追加

`gpt-5.3-codex-spark`、`gemini-3.5-flash-lite`、`kimi-k2.7-code-highspeed`（Kimi の Turbo の慣例に従い `kimi-k2.7-code` の基準価格の 2 倍）、`glm-5-turbo`、`glm-5v-turbo`、`qwen3.6-flash` は組み込み価格テーブルに行そのものが存在せず、プレフィックスによるフォールバックでも届かなかったため、これらへのリクエストはすべてコスト 0 として記録されていました。

さらに 2 行——日付サフィックスのない `claude-opus-4-6` と `claude-sonnet-4-6`——は、より分かりにくい隙間を塞ぐものです。モデル ID の解決は日付サフィックスを**取り除く**ことしかせず、**付け足す**ことはないため、日付なしの ID を持つログはどれにも一致しませんでした。8 行はいずれも「存在しない場合のみ挿入」で投入されるため、変更済みの価格は影響を受けません。

#### Grok Build がフェイルオーバータブと環境変数の競合検出に加わりました

設定ページのフェイルオーバーに、Claude Code・Codex・Gemini に続く 4 つ目の Grok Build タブが追加されました。起動時の環境変数競合バナーも `XAI_API_KEY` と `GROK_DEFAULT_MODEL` の検出を開始します——この 2 つはアプリで選んだプロバイダを黙って上書きしてしまう変数です。検出は完全一致とプレフィックスを区別するため、CC Switch 自身が使う `GROK_BIN_DIR` や `GROK_HOME` が誤検出されることはありません。

---

### 変更

#### DeepSeek と火山方舟 Coding Plan が Codex に直接接続、ローカルルーティング不要に

両プリセットはこれまで OpenAI Chat 形式として扱われていたため、どちらも「引き継ぎが必要」でした。プロバイダカードには「ルーティングが必要」バッジが付き、プロキシを起動せずに切り替えると確認が出て、リクエストは毎回 Codex → ローカルプロキシ → Responses から Chat への変換 → 上流、という経路をたどっていました。

両社の公式 Codex 連携ドキュメントで、エンドポイントが Responses API を提供していることが確認できました——DeepSeek の `api.deepseek.com` と火山方舟の `/api/coding/v3` です。これに伴い両プリセットはネイティブ Responses として宣言され、バッジと確認メッセージはなくなり、Codex はゲートウェイに直接接続します。両社とも生成される `config.toml` に変化はありません（もともと `wire_api = "responses"` でした）。変わるのはカタログの生成区分と、DeepSeek についてはコンテキストウィンドウで、1,000,000 からベンダー自身の 1,048,576 に合わせ直しました。

BytePlus の国際サイトは、ドキュメントを個別に確認するまで意図的に Chat ルーティングのままとします。火山方舟のプリセットには、知っておく価値のある課金上の注記も残しました。従量課金の `/api/v3` エンドポイントは、このプリセットのバックアップアドレスに**絶対に追加してはいけません**——別勘定で課金され、プランの残量を消費しないためです。

#### カタログの表示名とコンテキストウィンドウが「明示した場合のみ有効」に

この 2 つのフィールドには、これまでローカルの既定値——モデル ID と 128,000 のウィンドウ——が付いており、しかもベンダーの値が関与する前に適用されていたため、ミラーリングしたカタログの 1M のウィンドウが 128K に上書きされてしまう状態でした。現在この 2 つは省略可能になり、フォールバックはエントリ構築の層まで下ろされたため、「空のままにする」ことが本当に「ベンダーが宣言した値を使う」を意味するようになりました。この 2 つを明示したプロバイダ、およびミラーリング以外のすべての区分では、生成されるカタログは以前とまったく同じです。

---

### CC Switch 経由の導入と公式スクリプトの違い

DeepSeek は Codex のワンクリック導入スクリプトを公開しています。これはきちんと動き、バックアップも取り、復元メニューも備えています。**このマシンで DeepSeek だけを使うつもりなら、公式スクリプトを実行して何の問題もありません。** CC Switch が扱うのは別の場面です——複数のプロバイダを行き来したい場合です。

#### プロバイダを切り替えるとき、ログイン状態と設定がまとめて入れ替わる（自分でバックアップする必要はありません）

`~/.codex/auth.json` と `~/.codex/config.toml` はどちらも**スロットが 1 つしかないファイル**です——Codex 自身に複数の認証情報を保持する仕組みはなく、1 つの設定は 1 つのプロバイダにしか対応できません。CC Switch はあるプロバイダから切り替えるとき、この 2 ファイルの内容をまとめてそのプロバイダのレコードにスナップショットし、戻すときにまとめて書き戻します。そのため「ChatGPT サブスクリプション → DeepSeek → サブスクリプションに戻る」で通常 `codex login` をやり直す必要はなく、サードパーティ間の行き来には手作業がまったく不要です。同じことを手作業で行う場合は、切り替えのたびに前後でこの 2 ファイルをコピーする必要があり、一度でも漏らせば、上書きされた OAuth の認証情報はログインし直す以外に取り戻せません。

公式スクリプトのトレードオフは異なります。`config.toml` を DeepSeek 専用の設定に作り替え——トップレベルに `preferred_auth_method = "apikey"` と `forced_login_method = "api"` を固定して認証方式を API キーに固定し、さらに **`config.toml` にすでにある `[profiles.*]` を削除します**（Codex 自身が持つ、複数プロバイダを切り替える仕組みです）。ChatGPT のログイン認証情報そのものは削除されず、`auth.json` はそのまま残りますが、その設定のもとでは使えません。サブスクリプションに戻すにはスクリプトの復元メニューで全体をロールバックする必要があり、そのロールバックではインストール後に `config.toml` へ加えた手動の変更もあわせて失われます。スクリプト自体も flash と pro の切り替えしかできず、「3 つ目のプロバイダに移る」という選択肢はありません。

#### プロバイダを切り替えた後も、`codex resume` に以前のセッションが残る

Codex は各セッションに記録された `model_provider` によって、再開一覧を引き出しのように分けています。CC Switch が作成するサードパーティの Codex プロバイダは——DeepSeek でも Kimi でもアグリゲータでも——すべて同じ識別子 `custom` を書き込むため、それらの間をどう切り替えても `codex resume` からは常に全履歴が見えます。CC Switch は初回起動時に一度だけ移行処理も行い、ベンダーごとに分かれていた既知の古いセッション（公式スクリプトが書き込む `deepseek` もこれに含まれます）をこの共有の引き出しへまとめます。その際、元のファイルは先に `~/.cc-switch/backups/` へバックアップされます。

**ここには明確な境界があります**。この移行は CC Switch の初回起動時に一度だけ実行されます。**先に CC Switch をインストールし、その後で公式スクリプトを実行した場合**、`deepseek` の識別子を持つそれらのセッションはもうまとめられず、自分の引き出しに残ったままになります。また、手書きで指定した、既知の一覧にないプロバイダ識別子は、CC Switch が意図的に変更しません。

#### 公式サブスクリプションのセッションは、CC Switch ではもともとサードパーティと同じ一覧に並んでいます

CC Switch の**セッション管理パネルはセッションディレクトリを直接スキャンし、`model_provider` を読みません**。そのため公式サブスクリプションの利用中に生まれた Codex セッションは、以前からサードパーティのセッションと同じ一覧にあり、検索・再開・削除ができます——**どのスイッチも有効にする必要はありません**。

さらに **Codex 自身の `codex resume` の一覧**でも公式とサードパーティをまとめたい場合は、それは別の話になります。設定 → 一般 → Codex アプリ拡張 → **「Codex セッション履歴を統一」**で、既定はオフです。有効にすると新しいセッションのみが対象になります。既存の公式セッションもあわせて移すには、有効化の確認ダイアログで「既存の公式セッション履歴もあわせて移行する」にチェックを入れる必要があります（こちらも既定ではチェックなしです）。この 2 つはどちらも既存機能で、本リリースでの新規追加ではありません。境界となるケースについては[「Codex セッション履歴の統一」ガイド](/ja/tutorials/codex-unified-session-history-guide)を参照してください。

> **共通の前提が 2 つあります。後で戸惑わないよう先に明記します：**
>
> **1. すべては CC Switch が参照している Codex ディレクトリが基準です。** 既定は `~/.codex` で、設定から変更できます。**CC Switch は `CODEX_HOME` 環境変数を読みません**——この変数で Codex を別の場所に向けている場合、そちらのセッションは CC Switch からは見えず、プロバイダの切り替えも CLI が使っていないディレクトリに書き込まれます。ディレクトリを変更するときは、CC Switch 自身の「設定ファイルのディレクトリ」設定をお使いください。
>
> **2. 同じ一覧に並ぶことは、必ず再開できることを意味しません。** Codex の推論内容（`encrypted_content`）は、それを生成したバックエンドでしか復号できないため、別のプロバイダで以前のセッションを続けようとすると失敗することがあります——これは上流の設計であり、CC Switch が回避できるものではありません。

---

### 修正

#### Claude Desktop の使用量が 2 回計上されていた問題

ローカルゲートウェイ経由の Claude Desktop のトラフィックは、使用量ダッシュボードに 2 回入っていました——1 回はプロキシの行、もう 1 回はセッション記録の取り込みの行です——その結果、token・費用・リクエスト数がおよそ 2 倍になっていました。

これは v3.18.0 で入った回帰です。プロキシ側の重複排除 ID は `claude` 以外のすべてのアプリにスコープのプレフィックスを付け、`session:{アプリ}:{プロバイダ}:{メッセージID}` の形にしていました。これにより `claude-desktop` が独立した名前空間に入る一方、セッションの取り込み側は同じ Claude のメッセージを、素の `session:{メッセージID}` の形かつ `app_type = 'claude'` で書き続けていました。その結果、3 つの重複排除の防御が同時に破られました——プロキシの行が既存のセッション行を吸収するための主キーの収束、書き込み側のフィンガープリント照合、読み取り側のフィルタです。後の 2 つはどちらもアプリ種別を厳密な等価比較で判定していました。

現在は 2 つのアプリが再び素の名前空間を共有し、2 か所の比較は一方向の規則で緩和されています。`claude` のセッション行は `claude-desktop` のプロキシ行に吸収されうる一方、**その逆は成立しません**。読み取り側のフィルタは日次ロールアップの集計が通るものと同一であるため、すでに保存済みの重複行も計上されなくなります。**行の書き換えも削除も行いません**——この自動修復には保持期間の制限があります。「アップグレード時の注意」を参照してください。Codex・Gemini・OpenCode では緩和後の比較はもとの厳密一致に退化し、上限チェックは引き続き厳密一致を使います。（[#5938](https://github.com/farion1231/cc-switch/issues/5938)、[#5951](https://github.com/farion1231/cc-switch/pull/5951)）

#### 公式 Codex プロバイダに戻すと 401 のまま、ログイン画面も出ない問題

Codex の API キー保持スイッチがオフのとき（既定はオフです）、サードパーティのプロバイダに切り替えると相手のキーが `~/.codex/auth.json` に書き込まれます。その後、組み込みの公式プロバイダ——保存されている認証情報は空です——に切り替えると「設定だけを書く」分岐を通るため、`config.toml` は置き換えられる一方、サードパーティの `OPENAI_API_KEY` はそのままディスクに残りました。Codex はその外部のキーで公式エンドポイントにリクエストして確実に 401 になり、さらに `auth.json` が存在するため自身のログイン画面にも戻らず、アプリ内には出口がありませんでした。

現在は、公式 Codex プロバイダへの切り替えが成功した後、`auth.json` の中身が `OPENAI_API_KEY` のみで、その横に第一級の認証情報が何もない場合、このファイルを削除します——OAuth トークン、パーソナルアクセストークン、agent の識別情報、Bedrock のキーのいずれかがあれば本物の認証情報であることを示すため、完全に保持されます。一方、`auth_mode`・`last_refresh`・アカウント ID のような単なるメタデータは、古くなったキーを「かばう」ことがもうできません。

**`{}` を書き込むのではなくファイルを削除する**のは意図的な選択です。空のオブジェクトは Codex にトークンのない ChatGPT モードと判定され、起動時にエラーになります。ファイルがない状態こそが未ログインと等価で、そのままログインの流れに入ります。このクリーンアップは、以前のプロバイダがデータベースへ正常に書き戻された後にのみ実行されるため、削除されたキーは失われていません——そのプロバイダのレコードに保存されており、再び選択すれば戻ってきます。同じ変更でライブ設定の読み取りも緩和され、クリーンアップ後の状態（`auth.json` がなく `config.toml` がある）が「Codex がインストールされていません」と報告されることはなくなりました。

#### 設定ページからの Grok Build アップグレードが `os error 2` の一言で失敗する問題

設定 → バージョン情報から Grok Build をアップグレードすると、`Error: No such file or directory (os error 2)` で失敗し、それ以外の情報は何も出ませんでした。

根本原因は、検出の経路と実行の経路の非対称性です。検出はログインシェルを通るためユーザーの rc ファイルを読み、nvm・Homebrew・Volta が見えます。一方、ライフサイクルのスクリプトは非ログインシェルで実行され、GUI アプリの起動時に受け継がれる非常に狭い PATH を引き継ぎます。本来これは問題になりません。アンカーされたコマンドは対象のプログラムを絶対パスで呼び出すからです——しかし grok 0.2.112 は自己更新を npm 配布に移し、`grok update` は内部で `npm view` と `npm i -g` を呼び出すようになりました。そして npm 自身は shebang を通じて node を解決します。内側の呼び出しが ENOENT を返し、grok はそれをそのまま `os error 2` として投げていました。

現在、macOS と Linux のライフサイクルコマンドは、ログインシェルの実際の PATH を、引き継いだ PATH の前に結合します。読み取りは変数をエコーするのではなく `/usr/bin/env` を実行して行います——fish は PATH をリストとして保持しており、エコーするとスペース区切りの断片になってしまうためです。ネイティブインストールの Grok については、アップグレードの連鎖に公式 xAI インストーラーをフォールバックとして追加しました。**あえて `npm i -g` は使いません**：npm は主経路と同じ 2 つの失敗モード（node がない、ミラーにパッケージがない）を共有しており、一緒に失敗するからです。公式インストーラーは node に依存しない唯一の経路で、配置先も同じであり、さらに CLI 自身の `installer` 設定を `internal` に書き戻すため、初期の npm フォールバックによって npm 配布に切り替わってしまったユーザーも、ついでに元に戻ります。

#### Grok Build で引き継ぎを有効にすると 404 になり、毎回のリクエストが新規セッションのように扱われる問題

API 形式を OpenAI Chat または Anthropic に変更した Grok Build プロバイダで引き継ぎを有効にすると、ただちに 404 になり、フェイルオーバーも使用量の記録もありませんでした——引き継ぎはアドレスとキーを書き換える一方、バックエンドのフィールドには手を付けなかったため、CLI がプロキシの登録していないルートにリクエストを送っていたのです。現在は引き継ぎがバックエンドも Responses に固定します。個別のプロバイダに応じて Chat Completions へ落とす処理は引き続き転送層で行われ、この強制された値はプロキシ停止時にライブ設定のバックアップとともに元へ戻ります。

もう 1 つの問題は、プロキシのセッション判定が Codex と OpenAI のクライアントしか認識していなかったことです。そのため Grok Build のリクエストは毎回新しいセッション ID を生成して「クライアント提供ではない」と印を付けられ、キャッシュキーの注入とダッシュボードのセッション単位の集計がどちらも効かなくなっていました。現在は Grok 自身のヘッダを読みます——まずセッションが属する会話の ID、次にセッション ID を見て、リクエストごとに変わる ID は無視します——さらに専用のプレフィックスを使い、Codex の記録と衝突しないようにしています。（[#5677](https://github.com/farion1231/cc-switch/pull/5677)）

#### 9 件の UI 文言がすべての言語で簡体字中国語を表示していた問題

9 件の文字列が、UI の言語にかかわらず簡体字中国語で表示されていました。英語や日本語の UI でも同様です。各呼び出し箇所は「インラインの既定値」の書き方を使い、既定値には中国語のリテラルが入っていましたが、対応するキーは 4 つの言語ファイルの**どれにも存在しませんでした**——そして i18next は言語チェーンをすべてたどってからインラインの既定値を検討するため、英語へのフォールバックが働く機会がそもそもなく、中国語のリテラルがすべての言語で勝っていました。

対象の文言は、Grok Build プロバイダフォームの必須項目チェック、アプリがまだ引き継がれていないときのフェイルオーバーのホバー説明、別のアプリが引き継ぎを保持している状態で Claude Desktop のルーティングを停止しようとしたときの警告とその理由の説明、プロバイダ識別子の読み取り失敗、Codex 共通設定が空のときのエラー、ルーティングサービスの停止と停止失敗の 2 つの通知、そして使用量テーブルで「token はあるがコストが 0 と算出された」リクエストに付く「未計算」のラベルにわたります。9 件のキーは現在、簡体字中国語・英語・日本語・繁体字中国語のすべてに存在します。（[#5960](https://github.com/farion1231/cc-switch/pull/5960)）

#### 繁体字中国語の「バージョン情報」ページでツール管理が英語にフォールバックしていた問題

UI の言語を繁体字中国語に設定すると、「バージョン情報」ページのツール管理の領域が英語で表示されていました——バージョンの行、インストールと更新のボタン、結果の通知、インストール競合の診断、そして更新確認ダイアログ全体です。このパネルは 3 回の変更を経て段階的に作られましたが、そのたびに簡体字中国語・英語・日本語だけが追加されていました。i18next の方針はエラーにせず英語へフォールバックすることなので、欠けていた 30 件のキーはテストからまったく見えませんでした。**この欠落は v3.16.0 から v3.19.0 までずっと出荷され続けていました。**

30 件の文言はすべて翻訳され、インストールの説明も他の言語と揃えました。新しく追加した言語テストは、ツール管理のすべての文言が 4 言語に存在し、かつ補間変数が一致することを要求するため、この種のずれは今後リリースされる前にテストで失敗します。（[#5943](https://github.com/farion1231/cc-switch/pull/5943)）

#### 組み込み価格がベンダーの定価とずれていた問題

コストはログに書き込む時点で組み込み価格テーブルに従って確定するため、古い初期値は以後のすべてのリクエストを黙って誤って計算します。本リリースでは 4 行を修正しました。`deepseek-chat` と `deepseek-reasoner` は V4 Flash の旧称エイリアスとなり、100 万 token あたり入力 $0.14 / 出力 $0.28、キャッシュ読み取り $0.0028 になりました（従来は $0.27/$1.10 と $0.55/$2.19）。`minimax-m3` は公式の標準区分に合わせて半額の $0.30/$1.20 に。`gpt-5.6-luna` は OpenAI の 2026-07-30 の値下げに合わせて 80% 引き下げて $0.20/$1.20、`gpt-5.6-terra` は 20% 引き下げて $2/$12 とし、`gpt-5.6-sol` は意図的に据え置き、このシリーズのキャッシュ書き込みの比率も維持しています。

この修正は、行の 4 つの価格列が**すべて従来の組み込み値と等しいままである場合にのみ**書き換えます。そのため、自分で変更した価格——あるいは models.dev の同期によって書き込まれた価格——が触られることはありません。

---

### セキュリティ強化

#### ディープリンクのインポート確認：マスクをより厳しく、切り詰めをより少なく

これは v3.19.0 の `ccswitch://` 確認ダイアログ強化の続きです。設定のプレビューは共有モジュールで一元的に構築するようになり、入れ子になった TOML テーブルや JSON オブジェクトの中の秘匿値も再帰的にマスクします。これにより、方向の異なる 2 つの欠陥が同時に解消されました。Grok Build のインポートはこれまで設定のプレビューが**まったく描画されず**、Codex のインポートは埋め込まれた `api_key` を**平文で表示**していました。

設定プレビューにあった 300 文字の切り詰めは撤廃され、全文がスクロール可能な枠内に描画されるようになりました——確認ダイアログが「これから何を書き込むか」を隠しうる最後の箇所が塞がれます。マスク自体も、使われているすべての箇所で厳しくなりました。**MCP のインポート確認ダイアログも含みます**：秘匿キー名の照合に `AUTHORIZATION`・`COOKIE`・`CREDENTIAL` と、完全一致の `AUTH`・`BEARER` を追加し、マスク後に表示される平文のプレフィックスは 8 文字から 4 文字に縮小、長さが 8 文字以下の値は、そのまま表示するのではなく全体を置き換えるようになりました。

最後に、フロントエンドの Base64 デコーダーは前後の空白を切り落とさなくなりました——それは URL デコードによって `+` が空白になったものである可能性があるためです。これは v3.19.0 で修正したのと同じ種類の、フロントエンドとバックエンドのデコード基準のずれです。確認ダイアログが表示するものと、インポーターが書き込むものが食い違ってしまいます。

---

### 内部変更

#### 呼び出し元のないコード 3,166 行、14 モジュール、依存 4 件を削除

「呼び出し元が 1 つもない」コードを対象にした整理です。バックエンドではプロバイダのアイコン推定テーブル、プレースホルダーのヘルスチェッカー、一度も接続されていない SSE 実装（ストリーミングと非ストリーミングのハンドラを含みます）、未使用のプロキシセッション型 2 つ、参照のない使用量パーサー 4 つ、そして使われていないコスト計算の入口を削除しました——**本番の課金経路、その自動判別パーサー、セッション ID の抽出はすべて手つかずです**。コンパイラが今まで警告しなかった原因である 22 か所の `#[allow(dead_code)]` も、あわせて削除しました。

フロントエンドではインポート元のない 14 モジュールを削除しました。パネルへの作り直しで置き換えられたプロンプトフォームのモーダルとリポジトリマネージャ、重複したプロキシ設定の hook、プロジェクトの歴史上一度もインポート元を持たなかったサーキットブレーカーのパネル、そして 3 つの schema ファイルが含まれます。これらの文言も 4 言語から同時に削除しました。これらのモジュールの背後にある Tauri コマンドは意図的に残しています。未使用の npm 依存 4 件も削除しました。手動管理のアイコンインデックスを再生成する 2 つのスクリプトを削除し、インデックスファイルのヘッダには「自動再生成は意図的にサポートしない」と明記しました。

あわせて、プロキシの状態と引き継ぎの状態を単一のクエリ層に統合しました——これまで同じコマンドを対象とする 2 つ目の hook 群が並存していましたが、呼び出し元はゼロで、そのクエリキーには観測者が一度も付かず、それらを対象とした無効化はすべて空振りでした。クエリキーの文字列は一字も変わっておらず、残した hook は従来のポーリング動作を維持しています。（[#5916](https://github.com/farion1231/cc-switch/pull/5916)、[#5928](https://github.com/farion1231/cc-switch/pull/5928)）

---

### アップグレード時の注意

#### 本リリースにデータベースマイグレーションはありません

v3.19.1 にスキーマのマイグレーションは含まれず（バージョンは v16 のまま）、アップグレード前のバックアップも発生しないため、そのまますぐに利用できます。

#### Claude Desktop の 2 重計上の自動修復には 30 日の期限があります（要確認）

この修正はデータを書き換えたり削除したりするのではなく、クエリ時に重複行を抑制します。そのため**明細行が残っている日は、次回起動時に正しい合計へ戻ります**。再構築の操作は必要ありません。

ただし明細行は 30 日を超えると日次ロールアップに集計され、削除されます。そしてロールアップは集計時点で有効だった基準で一度計算され、そのまま固定されます。**この修正を含まないバージョンですでに集計されてしまった日は、水増しされた数値が永久に残ります。** この回帰は v3.18.0（2026-07-21）で入ったため、アップグレードが早いほど、取り戻せる過去の範囲は広くなります。

#### 新しい価格が過去のデータに与える 2 通りの影響

新たに価格を追加した 8 モデルは**遡って再計算されます**。起動時にコストが 0 と記録されているリクエストへコストが補われるため、これらのモデルのダッシュボードの数値は**上がります**。すでに集計・削除された明細行は再計算できず、0 のままです。

価格を変更した 4 モデルは逆方向です。補正は 0 コストの行しか扱わないため、すでに記録済みのリクエストは旧価格のままで、新しいリクエストのみが新価格で計上されます——同じモデルでも、過去の費用と今後の費用は一致しません。どちらの経路でもご自身の価格は保護されます。修正は元の組み込み値のままの行しか変更せず、`~/.cc-switch/model-pricing.json` にある手動での価格変更・models.dev の同期値・削除の記録は、投入と修正の後に再適用され、常に優先されます。

#### プリセットの変更は新規作成のプロバイダにのみ影響します

すでに保存済みの DeepSeek や火山方舟 Coding Plan のプロバイダは、保存されている API 形式を保ち、引き続きローカルルーティングを必要とし、従来のカタログを使います。直接接続にするには、プリセットからプロバイダを作り直すか、プロバイダフォームの詳細設定で API 形式をネイティブ Responses に変更してください。

ただし、**すでにネイティブ Responses で、アドレスが `deepseek.com` 上にあるプロバイダは、次回の切り替え時に自動でミラーリングされた公式カタログを使うようになります**。保存し直す必要はありません——判定はライブ設定を読むためです。

#### DeepSeek V4 Pro はまだ直接接続で使えません

プリセットには引き続き `deepseek-v4-pro` が並んでおり、ベンダー自身が公開しているカタログにも含まれていますが、**DeepSeek 側で pro 向けの Codex 連携がまだ開放されていません**。公式に示されている時期は 2026 年 8 月上旬です。それまでは直接接続モードで pro を選ぶと上流でエラーになります——プリセットの既定モデルでもある `deepseek-v4-flash` をご利用ください。

いま pro をどうしても使いたい場合は、そのプロバイダの API 形式を「OpenAI Chat」に戻し、ローカルルーティングの引き継ぎを有効にしてください。これは v3.19.1 より前に DeepSeek がずっと通っていた経路そのものです。ローカルプロキシが Codex の送る Responses リクエストを Chat Completions に変換するため、pro はこの経路では影響を受けません。

#### DeepSeek 公式カタログの 2 つの前提

ミラーリングされたカタログは Codex クライアントの最低バージョンとして 0.144.0 を宣言していますが、**CC Switch 自身は検証を行いません**——カタログが持つ freeform な `apply_patch` の登録には、このバージョン以降が必要です。また、生成されるカタログファイルは（ミラーリングされた 2 モデルで）約 75 KB まで大きくなります。各エントリがハーネスの全文を含むためです。

#### 直接接続の後、使用量の帰属はプロバイダ名から `Codex (Session)` に変わります

DeepSeek・火山方舟 Coding Plan・Tencent Hunyuan は引き継ぎを必要としなくなったため、そのトラフィックはローカルプロキシを完全に迂回でき、プロキシ側のリクエスト単位の記録からは見えなくなります。

**使用量そのものは失われませんし、区別もできます**——Codex のセッションログの取り込みが従来どおり記録します。ただしこの経路はプロバイダの識別情報を持ちません。ローカルプロキシを通らなかった Codex の使用量はすべて `Codex (Session)` という名前の項目にまとめられ、公式サブスクリプションの消費もこの行に入ります。つまり DeepSeek がルーティング経由から直接接続に変わると、その使用量は「DeepSeek」という名前の下から `Codex (Session)` に移ります。

**区別するにはモデルを見てください**：使用量の各レコードはそれぞれのモデル ID を保持しており、使用量パネルの「モデル統計」がモデルごとに 1 行ずつ表示します——`deepseek-v4-flash`・`hy3`・`ark-code-latest` と公式サブスクリプションの GPT 系は、それぞれ別の行になり、費用も token も分かれています。**プロバイダ単位**という軸そのものが必要な場合（たとえば同じモデルを複数のアグリゲータ間で比較したい場合）にのみ、引き続きローカルルーティングの引き継ぎを使う必要があります——この経路は実際のプロバイダ名を記録します。

#### Codex の古い認証情報のクリーンアップには 2 つの前提があります

クリーンアップは「切り替え先のプロバイダに明示的な公式カテゴリが付いている」**かつ**「切り替え元のプロバイダが正常に書き戻された」場合にのみ実行されます。手動で作成し公式カテゴリを付けていないエントリや、書き戻しに失敗した切り替えでは、古い認証情報はディスクに残ったままです。

#### Grok Build で引き継ぎを有効にするとバックエンドのフィールドが書き換わります

Grok Build のプロバイダで引き継ぎを有効にすると、ライブ設定のバックエンドのフィールドが Responses に書き換えられるようになりました。データベースに保存されているプロバイダのレコードは影響を受けず、プロキシ停止時にライブファイルはバックアップから丸ごと復元されます。

#### ツールのインストールと更新における PATH の変化（macOS / Linux のみ）

設定 → バージョン情報から実行するツールのインストールと更新はすべて、ログインシェルの PATH を、引き継いだ PATH の前に結合するようになりました。そのためライフサイクルのスクリプトが名前で解決するプログラムが、以前と異なるものになる可能性があります。また各操作でこの PATH を読むためのシェルが 1 つ余分に起動され、対話用の起動ファイルが実行されます。**Windows は影響を受けません。**

grok 0.2.112 以降を使っているユーザーは、インストールの記録が 2 つ見えることがあります——ネイティブのものと、`grok update` 自身が作成したグローバルの npm パッケージです。これらは上流によって同期が保たれ、同じバージョンを報告します。

#### 環境変数の競合検出の照合基準が変わりました

Claude Code・Codex・Gemini の検出は「部分一致」から「プレフィックス」に引き締められました。そのため、単に名前にアプリ名を含むだけの変数——`MY_ANTHROPIC_API_KEY`、`OLD_GEMINI_API_KEY`——は**競合として報告されなくなります**。あわせて Grok Build の検出を追加しました。

#### ディープリンクのインポート確認で表示される秘匿値が減ります

マスク後に表示される平文のプレフィックスは 8 文字から 4 文字に縮小され、長さが 8 文字以下の値は全体がマスクされます。これは MCP のインポート確認ダイアログにも影響します。

---

### リスク通知

#### 継続してお伝えしている注意事項

**xAI Grok OAuth サインイン**：公式 Grok CLI の公開 OAuth クライアント識別情報を再利用しており、利用によってアカウントの制限や停止につながる恐れがあります——詳細は [v3.18.0 release notes](/ja/changelog/3.18.0#リスク通知) を参照してください。

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**SuperGrok の残量照会**：プロバイダカードの残量表示は grok.com の非公開の課金エンドポイントに依存しており、xAI がインターフェースを変更すると機能しなくなる可能性があります——詳細は [v3.19.0 release notes](/ja/changelog/3.19.0#リスク通知) を参照してください。

**サードパーティプロバイダへのルーティング**：CC Switch のローカルプロキシで Codex・Claude Desktop・Grok Build のリクエストを変換してサードパーティのプロバイダへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダごとに異なります。利用前に対象プロバイダの利用規約をお読みください。

上記の機能を有効にした時点で、ユーザーは関連するリスクを自ら引き受けることになります。CC Switch は、これらの機能の利用に起因するアカウントの制限・警告・サービス停止について、一切の責任を負いません。

---

### 謝辞

本リリースの修正は、その大半が外部のコントリビューターによるものです——6 つの PR のうち 5 つは私が書いたものではありません。

#### コード貢献

- [#5677](https://github.com/farion1231/cc-switch/pull/5677)：Grok Build のプロキシ引き継ぎとディープリンク連携の仕上げ——バックエンドのフィールド、セッションの識別、フェイルオーバータブ、環境変数の検出、さらに設定プレビューでの秘匿値の漏れの修正まで。@YUZHEthefool さんに感謝します。本リリースで最も広い範囲をカバーした仕事です。
- [#5951](https://github.com/farion1231/cc-switch/pull/5951)：Claude Desktop の使用量 2 重計上の修正。@Komikawayi さんに感謝します。v3.18.0 のどの変更が 3 つの重複排除の防御を同時に破ったのかを突き止めたのは、本リリースで最も根気を要した調査でした。
- [#5916](https://github.com/farion1231/cc-switch/pull/5916)、[#5928](https://github.com/farion1231/cc-switch/pull/5928)：呼び出し元のないコード 3,166 行と、重複したプロキシのクエリ層の削除。@SaladDay さんに感謝します。
- [#5943](https://github.com/farion1231/cc-switch/pull/5943)：繁体字中国語のツール管理の文言を補い、言語のずれを防ぐテストを追加。@yovinchen さんに感謝します。
- [#5960](https://github.com/farion1231/cc-switch/pull/5960)：すべての言語で簡体字中国語が表示されていた 9 件の文言の補完。@mhy1227 さんに感謝します。

#### 問題報告

[#5938](https://github.com/farion1231/cc-switch/issues/5938) で、Claude Desktop のリクエストごとに `session_log` を出所とするログが 1 行余分に生まれ、token が 2 回集計されていることを報告してくださった @Alaric-L さんに感謝します——データソースまで特定された報告で、本リリースで最も重要な使用量の修正はこの報告から直接たどり着いたものです。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードするか、公式サイト [ccswitch.io](https://ccswitch.io) から入手してください（ダウンロードは Cloudflare のエッジノード経由で配信され、GitHub への到達性に依存しません）。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                         |
| ---------------------------------------- | -------------------------------------------- |
| `CC-Switch-v3.19.1-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー |
| `CC-Switch-v3.19.1-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます   |

Windows ARM64 デバイスでは、ファイル名に `arm64` が含まれる対応する成果物を選択してください。

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.19.1-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.19.1-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.19.1-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名のアーキテクチャ識別子を、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.19.1-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.19.1-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を利用                              |
| その他 / 不明な場合                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

## [3.19.0] - 2026-07-30

> 本リリースの主軸は**より安心して使えること**です。集中的なセキュリティ強化——Skill のインストール、`ccswitch://` インポート確認、SQL バックアップのインポート、共通設定のマージ、ターミナル起動をすべて引き締めました。うち 2 点は 1 分ほど確認をお願いします——Gemini 共通設定の API キー漏えいを修正し、アップグレード後に自動でクリーンアップします（**キーのローテーションが必要です**）。そして `ccswitch://` の MCP インポート確認ダイアログは、これまで書き込まれるコマンドを表示できないことがありました（**出所の不明なインポートリンクを開いたことがある場合は、一度確認することをおすすめします**）。どちらも「アップグレード時の注意」を参照してください。プロキシの正確性についても大きな修正があります——**プロキシ経由の画像読み取りでコンテキストが溢れなくなりました**（スクリーンショット 1 枚が 10 万 token 超を消費し、2〜3 枚で Codex のセッションが 400 で固まっていました）。手間を減らす部分も実質的です——**モデル価格を models.dev に自動メンテナンスさせられる**ようになり、Grok CLI 公式ログインモードの使用量と SuperGrok サブスクリプション残量がついにダッシュボードに入り、**アプリ内更新は `dl.ccswitch.io` ミラー経由**になりました——GitHub につながりにくい環境でも問題なくアップグレードできます。

### ハイライト：本リリースでできること

- **プロキシ下でも画像を普通に読める、コンテキストは溢れない**：Codex の `view_image` や画像を返す MCP ツールでは、これまで画像がツールテキストへシリアライズされ、プレーンテキストとして token 計算されていました（約 9,000 倍の膨張）。現在はすべての変換ブリッジが画像をネイティブ形式へ復元してから送信します（ファイルと音声は 2 本の Chat ブリッジで併せて対応）。実測では同一のリプレイターンが 85k+ token から約 12k へ下がり、キャッシュヒット率は 99% でした。
- **モデル価格を models.dev に自動メンテナンスさせる**：使用量パネルに「models.dev 自動価格同期」を追加しました（既定は無効）。有効にすると、起動時に選択したモデルの価格を自動更新します（6 時間に最大 1 回）。完全なカタログから追跡するモデルを選ぶことも、各社の最新のよく使うモデルを自動的に含めることもできます。手動での価格変更と削除は、本リリースから `~/.cc-switch/model-pricing.json` に記録され、データベースを再構築しても失われません。
- **Grok 公式モードの使用量とサブスクリプション残量が見える**：Grok CLI が公式 OAuth でログインしている場合はローカルプロキシを経由できないため、この分の消費はこれまでまったく見えませんでした。現在はセッションログからターンごとの使用量をインポートし、ダッシュボードに「Grok Build (Session)」として表示します。公式カテゴリの Grok Build プロバイダーのカードには、SuperGrok サブスクリプションのクォータ使用量とリセット時刻も直接表示されます。
- **`ccswitch://` インポートリンクをより安心して開ける**：確認ダイアログはコマンド、各引数、URL、環境変数を余さず表示し（認証情報らしき値はマスク表示）、よく見るべき値をハイライトします——シェルのインライン実行、ロード挙動を変える環境変数、内部ネットワーク / メタデータのアドレスです。使用量照会スクリプトはコード全文を表示し、**既定では無効の状態でインポート**されます。
- **Gemini プロバイダーに他人のキーが混入していないことを確認**：共通設定の共有スニペットは、これまで `GOOGLE_API_KEY` などの認証情報を、それを使うすべての Gemini プロバイダーにコピーしていました。本リリースでこの経路を閉じ、アップグレード後の初回起動で一回限りのクリーンアップを自動実行します。**共有 Gemini スニペットを通過したキーはすべて漏えい済みとみなし、ローテーションしてから入力し直してください**（「アップグレード時の注意」参照）。
- **GitHub につながりにくくてもアプリを更新できる**：アプリ内アップデーターは `https://dl.ccswitch.io/latest.json`（Cloudflare R2 ミラー）を優先して照会し、GitHub をフォールバックにします。minisign の署名検証は変わらず、ミラー自体は信頼されません。
- **新規プロバイダーで最新モデルをすぐ使える**：プリセットの既定モデルを Claude Opus 5、GPT-5.6 Sol、Gemini 3.6 Flash にアップグレードし、対応する価格も登録しました。作成済みのプロバイダーはそのままです。
- **fork の多い Codex 使用量履歴をより速くインポート**：親 rollout ファイルは一度だけ解析してすべての fork 地点で共有するようになり、fork の多い履歴の再構築が明らかに高速化します。インポート結果はバイト単位で変わりません。

---

### 利用ガイド

本リリースの新機能は主に使用量パネルと `ccswitch://` ディープリンクインポートにあります。以下のドキュメントもあわせてご覧ください：

- **[使用量統計](/ja/docs?section=proxy&item=usage)**：使用量ダッシュボードのデータソースと集計方法を確認できます。本リリースでは models.dev 自動価格同期と Grok 公式モードの使用量インポートを追加しました。
- **[ディープリンクインポート（ccswitch://）](/ja/docs?section=faq&item=deeplink)**：インポート確認ダイアログの各フィールドと、`usageEnabled` などのパラメーターの既定値を説明します（本リリースから使用量スクリプトは既定で無効の状態でインポートされます。ドキュメントも修正済みです）。
- **[セキュリティポリシー（SECURITY.md）](https://github.com/farion1231/cc-switch/blob/main/SECURITY.md)**：本リリースで脅威モデルと報告範囲を整備しました——どの入力を信頼しないか、どのような問題の報告を歓迎するかが一目で分かります。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

CC Switch v3.19.0 は、集中的なセキュリティ強化と、プロキシの正確性に関する大きな修正が主役です。セキュリティ側（[#5811](https://github.com/farion1231/cc-switch/pull/5811) および後続の個別修正）：GitHub リポジトリからの Skill インストールは zip-slip とパストラバーサルを塞ぎ、アーカイブに上限を設けました。Gemini 共通設定のキー漏えい経路を閉じ、アップグレード後の初回起動で一回限りのクリーンアップを自動実行して、既に他プロバイダーの設定へ漏れ出したキーを取り除きます。SQL バックアップのインポートは SQLite authorizer の下で実行するようになり、`ATTACH` などインポート対象データベースの外に触れられる文はすべて拒否します。共通設定スニペットのマージは `__proto__` をたどってグローバルなプロトタイプを汚染しなくなりました。外部ターミナルの起動は POSIX のシングルクォートエスケープに変え、ディレクトリ名からコマンドを注入することはもうできません。`ccswitch://` のインポート確認ダイアログはペイロードを余さず表示し（認証情報らしき値はマスク表示）、リスクのある値をマークします。使用量スクリプトは既定で無効の状態でインポートされます。プロキシ側では、ツール結果に含まれる画像がツールテキストへシリアライズされなくなり、各変換ブリッジでネイティブなメディアとして復元して送信されるようになりました（ファイルと音声は 2 本の Chat ブリッジで併せて対応）——「113 KB のスクリーンショット 1 枚が 10 万 token 超を食い、2〜3 枚で Codex のセッションが 400 で固まる」問題に終止符を打っています（[#4465](https://github.com/farion1231/cc-switch/issues/4465)、[#5663](https://github.com/farion1231/cc-switch/issues/5663)）。

使用量統計には 2 つの新機能が入りました。**models.dev 自動価格同期**（オプトイン、[#5734](https://github.com/farion1231/cc-switch/pull/5734)）と、それに伴う手動の価格変更 / 削除の、人間が編集可能な `~/.cc-switch/model-pricing.json` への永続化。そして **Grok CLI 公式 OAuth モードの使用量インポート**——このトラフィックはローカルプロキシを通せず、これまでまったく見えませんでした——加えてプロバイダーカードでの SuperGrok サブスクリプションクォータの表示です。配信と使い勝手まわりでは、アプリ内更新が `dl.ccswitch.io` の Cloudflare R2 ミラーを優先するようになり（GitHub にフォールバック、署名検証は不変）、Codex 使用量インポートは fork セッションで解析済みの親 rollout タイムラインを再利用し（[#5626](https://github.com/farion1231/cc-switch/pull/5626)）、プリセットの既定モデルは Claude Opus 5、GPT-5.6 Sol、Gemini 3.6 Flash にアップグレード、OpenClaw の Kimi For Coding プリセットは base URL を修正、ツールバーのアプリ切り替えはアイコンのみになりました。本リリースに**データベースの schema 移行はありません**。アップグレードは軽量です。

**リリース日**: 2026-07-30

**Stats**: 38 commits | 132 files changed | +14,926 / -1,415 lines

---

### 追加機能

#### models.dev 自動価格同期

使用量パネルの価格セクションに「models.dev 自動価格同期」カードが加わりました。**既定は無効で、手動での有効化が必要です**。有効にする際には確認の説明が表示されます——CC Switch は起動時に（6 時間に最大 1 回）models.dev から選択したモデルの価格を更新し、**同名モデルの内蔵価格も手動で設定した価格も上書きされます**。「モデルを選択」ダイアログでは models.dev の完全なカタログを検索・絞り込みでき、さらに「よく使うモデルを自動的に含める」オプションもあります。これは Claude、GPT、Gemini、Grok、DeepSeek、Qwen、MiMo、LongCat、Kimi、MiniMax、GLM 各社の最近リリースされたモデル（ファミリーごとに最大 6 個、個別に除外可能）をカバーします。カードには前回の同期時刻とエラーが表示され、「今すぐ同期」を実行でき、ローカルの価格ファイルを開いたり再読み込みしたりもできます。

本リリースから、手動での価格変更と価格削除は、データベースの隣に置かれる人間が編集可能なファイル `~/.cc-switch/model-pricing.json` にも記録され、起動のたびに再適用されます——データベースを再構築しても手動価格が失われなくなり、削除した内蔵価格もようやく削除したままにできます（tombstone として記録され、再シードされません）。なおこのファイルは作成時点では空で、**既存の価格テーブルから遡って書き出すことは意図的にしていません**（そうすると内蔵価格までオーバーライド項目として書き込まれ、将来の内蔵価格の修正を塞いでしまうためです）。アップグレード前に行った価格変更は引き続きデータベースにのみ存在するので、一度保存し直せばファイルに入ります。同期によって実際に価格が変わった場合は、**これまでコストが算出されたことのない**（ゼロまたは欠落の）過去の使用量行を新しい価格で計算し直します——既にコストがある行は元の値のままです。取得に失敗した場合やオフラインの場合でも、起動をブロックすることは決してありません。models.dev のリストからはテキスト以外のモデルと非推奨のモデル（音声 / 画像 / 動画 / embedding など）も除外し、手動で価格を選ぶダイアログもすっきりしました。（[#5734](https://github.com/farion1231/cc-switch/pull/5734)）

#### Grok 公式モードの使用量が、ついにダッシュボードへ

Grok CLI が公式 OAuth でログインしているときはローカルプロキシへルーティングできません——Grok は空の設定をモードスイッチとして使うため、CC Switch を指し示す場所がないのです——そのためこの分の消費は、これまで使用量ダッシュボードでまったく見えませんでした。現在は通常のセッションログ同期に合わせて、`~/.grok/sessions`（アーカイブ済みセッションを含む）の `updates.jsonl` から `turn_completed` イベント単位でターンごとの使用量をインポートします。コストは CLI 自身が報告する正確な数値を優先し、欠落時はローカル価格にフォールバックします（内蔵価格テーブルに `grok-4.5-build` を追加。100 万 token あたり入力 $2 / 出力 $6 / キャッシュ読み取り $0.30）。インポート行は上流のターンごとの ID をキーにするため、巻き戻したセッションで重複計上されることはありません。確定待ちウィンドウには直近のプロキシ活動チェックを加え、「ルーティング + 公式」を併用しても同じトラフィックが二重に計上されないようにしています。ダッシュボードでは新しい行がプロバイダー名「Grok Build (Session)」として表示され、アプリフィルターに Grok Build の選択肢が加わり、データソース内訳に専用アイコン付きの「Grok Build Session」項目が追加されました。4 言語対応です。

#### プロバイダーカード上の SuperGrok サブスクリプションクォータ

カテゴリが「公式」の Grok Build プロバイダーでは、カード上に SuperGrok サブスクリプションの使用量が直接表示されるようになりました——Claude Code / Codex / Gemini の公式サブスクリプションのフッターと並ぶ形です。CC Switch は Grok CLI 自身の OAuth 認証情報（`~/.grok/auth.json`）を読み取り、grok.com の課金 endpoint に問い合わせて、クォータウィンドウの使用率とリセット時刻を取得します。リセット間隔が判別できる場合は「週」または「月」と表示し、そうでない場合は新設の「Credits」区分に入ります（トレイの使用量サマリーでは `c` グループとして表示）。ネットワークの一時的な切断時は前回の値を保持して再試行し、フッターを空にしません。トークンが期限切れの場合は `grok login` のやり直しを促します。Claude Code、Claude Desktop、Codex の管理下 xAI OAuth（SuperGrok）プロバイダーにも同じクォータ表示が自動的に付きます——データはそのプロバイダーに紐づくアカウントから取得され、使用量スクリプトの入口はそれに伴って非表示になります。なお Grok Build プロバイダーの「公式」判定は、現在は `category` フィールドのみで行い、設定内容の推定は行いません。

#### Claude Opus 5 の内蔵価格

`claude-opus-5` を内蔵価格テーブルに追加しました。100 万 token あたり入力 $5 / 出力 $25、キャッシュ読み取り $0.50 / キャッシュ書き込み $6.25 で、使用量が $0 と表示されなくなります。「存在しなければ挿入」でシードするため、編集済みの価格は影響を受けません（Opus 5 の fast モードは別建ての課金のため、意図的にテーブルへ入れていません）。

#### プリセットカタログの更新

A6API（同一モデルに複数の上流を持ち自動で最適な経路を選ぶアグリゲーションプラットフォーム）を 8 つのアプリのスポンサープリセットに追加しました。PackyCode のプリセットは、バックアップ endpoint に対応する 5 種類のプリセット（Claude Code / Claude Desktop / Codex / Gemini CLI / Grok Build）で 3 つのバックアップアドレスを追加し、アドレスマネージャーと速度計測から選択できます。AICoding パートナープリセットが 7 アプリで復帰し、スポンサーの並び順を README と再度揃えました。

---

### 変更

#### プリセット既定モデルのアップグレード：Claude Opus 5、GPT-5.6 Sol、Gemini 3.6 Flash

内蔵プリセットの既定モデルが全面的に現行世代になりました。`claude-opus-5` が `claude-opus-4-8` を置き換え（3 種類の命名形態すべてをカバー）、`gpt-5.6-sol` が `gpt-5.5` と裸の `gpt-5.6` を置き換え、`gemini-3.6-flash` が `gemini-3.5-flash` を置き換えます。ミラーされているすべての箇所も同期更新しました——汎用 / NewAPI の既定値、Codex カスタム `config.toml` テンプレート、推奨リスト、フォームのプレースホルダー、4 言語の文言です。`gemini-3.6-flash` の価格も登録しました（100 万 token あたり $1.50 / $7.50、キャッシュ読み取り $0.15）。`gemini-3.1-pro-preview` に固定されたままだった Code0 と Qiniu の Gemini プリセットも 3.6 Flash に揃えています——これは**意図的な tier の調整**です。3.6 に Pro 版はなく、3.5 Pro は引き続きパートナーテストに限定されています。**既定値は新規作成するプロバイダーにのみ影響します**。保存済みのプロバイダーは作成時のモデルを維持します。Claude Desktop の opus ルートの現在値は `claude-opus-5` に前進し、`claude-opus-4-8` は互換エイリアスのスロットへ移りました。既存の設定は従来どおり解決されます。

#### アプリ内更新は ccswitch.io ミラー経由へ

アップデーターは `https://dl.ccswitch.io/latest.json`——リリースマニフェストの Cloudflare R2 ミラー——を優先して照会し、GitHub Releases をフォールバックにするようになりました。更新の確認とダウンロードが GitHub への到達性に依存しなくなります。ミラーのマニフェストは各プラットフォームのダウンロードを同一のバケットへ向けますが、minisign の署名はそのままです。署名が保証するのは URL ではなくファイルの内容であり、ダウンロードした成果物はいずれも内蔵の公開鍵に対して検証されます——**ミラー自体は常に信頼されません**。配信は release でゲートされた同期ワークフローが担当し、tag が確かに GitHub の `releases/latest` である場合にのみルートのマニフェストを書き換えるため、ミラーがユーザーを古いバージョンへ引き戻すことはありません。

#### Codex 使用量インポート：fork セッションの高速化

Codex 使用量統計のインポートと再構築で、同じ親 rollout ファイルを fork 地点ごとに読み直すことはなくなりました。親の `~/.codex/sessions/*.jsonl` は 1 回だけ解析してメモリ上の token タイムラインを生成し、そこから fork したすべての子セッションで共有します。各子セッションの切り詰め位置はメモリ上のフィルタリングで処理されます。キャッシュはファイル同一性のスタンプ（更新時刻、サイズ、加えて Unix では device/inode、Windows ではボリュームシリアル番号 + ファイル ID）で検証されるため、追記・ローテーション・置換された親ファイルは古いデータを返さず読み直されます。高速化の度合いは fork の密度に応じて変わります——fork の多い履歴では冗長な解析が大幅に減り、fork の少ない履歴はほぼ変わりません。いずれの場合もインポート結果はバイト単位で同一です。（[#5626](https://github.com/farion1231/cc-switch/pull/5626)）

#### ツールバーのアプリ切り替えをアイコンのみに

切り替えボタンはアイコンの横にテキストラベルを描画しなくなりました——管理対象アプリが 8 つに増えてからは、ラベルはほぼ常にオーバーフロー検出で畳まれていたためです。そこで ResizeObserver ベースの自動コンパクト機構を取り除き、常にアイコンのみを表示します。アプリ名はホバー時のツールチップに残り、スクリーンリーダーからは `aria-label` 経由で従来どおりアクセスできます。

#### スポンサーのドメインと紹介リンクの更新

複数のスポンサーがドメインを移転したため、プリセットのアドレス、バックアップ endpoint、紹介リンク、README の行を同期しました（PackyCode → `www.packyapi.ai`、RightCode → `www.rightapi.ai`、ClaudeAPI → `www.apito.ai`、APINebula → `apinebula.ai`、AICodeMirror → `.ai`、AICoding → `.inc`、AIGoCode → `.app`）。あわせて、既に無効になっていたバックアップ endpoint を 2 つ削除しています。**作成済みのプロバイダーはデータベースに保存された旧アドレスを保持します**——新しいドメインへ移したい場合は、アドレスを手動で変更するか、更新後のプリセットから作り直してください。

---

### 修正

#### プロキシ経由の画像読み取りでコンテキストが溢れない

クライアントがツール呼び出しで画像を読み取るとき——Codex の `view_image` や、画像を返す任意の MCP ツール——プロキシのプロトコル変換は画像ブロック全体をツールメッセージのテキストへシリアライズしており、上流は base64 をプレーンテキストとして token 計算していました。約 9,000 倍の膨張で、113 KB の PNG 1 枚が 10 万 prompt token 超に換算されていました。Codex は毎ターン履歴全体をリプレイするため、スクリーンショットが 2〜3 枚あればセッションをコンテキストウィンドウの外へ押し出し、400 の繰り返しで固まらせるのに十分でした（[#4465](https://github.com/farion1231/cc-switch/issues/4465)、[#5663](https://github.com/farion1231/cc-switch/issues/5663)）。

プロキシはメディアのペイロードをツール結果から取り出し、各ブリッジのネイティブ形式で送り直すようになりました——**画像は全ブリッジでカバーされ、ファイルと音声は対象プロトコルが対応している箇所で有効になります**。2 本の Chat ブリッジ（Claude→Chat、Codex Responses→Chat）は画像 / ファイル / 音声を運び、ツールメッセージには短いマーカーを残して、メディアは合成したユーザーメッセージとしてツールバッチの直後に続きます。Claude→Responses はネイティブな `input_image` に復元し、Codex / GrokBuild→Anthropic は標準の Anthropic 画像ブロックを再構築し、Claude→Gemini は Gemini 3 ではマルチモーダルな `functionResponse.parts` を使い（旧モデルでは `inlineData`）、インライン base64 画像のみを受け付けます。検出は型付きの Responses ブロック、Anthropic の `source` ブロック、MCP の `data`+`mimeType` 結果、画像 data URL 全体をカバーし、配列やネストされた `content` ラッパー（JSON エンコードされたツール出力を含む）も貫通します。出力がメディアを含むと判定された場合に限り、そこに残る data URL と裸の base64 はプレースホルダーへ畳まれます——**裸の base64 それ自体がメディア判定を引き起こすことは決してありません**。通常のツール出力はそのままです。メディアを含まないツール結果はすべてのブリッジで従来どおりバイト単位に同一で、prompt キャッシュのプレフィックスには影響しません。送信するメディアブロックには意図的に `cache_control` マーカーを付けないため、GLM や Qwen のような厳格な上流に拒否されることもありません。Kimi K3 でのエンドツーエンド実測では、同一のリプレイターンが安定して入力約 12k token・キャッシュヒット率 99% となりました。以前は毎回のリプレイで 85k+ の base64 テキストを背負っていました。

#### 「非対応画像フォールバック」がツール結果の中の画像も見えるように

「非対応画像フォールバック」設定は、プロバイダーがテキストのみの場合や上流が画像を拒否した場合に、画像ブロックをプレースホルダーマーカーへ置き換えます。しかしこれまでは、構造化ブロックのままの画像しか見えていませんでした——base64 テキストへ平坦化されたツール結果の画像は見えず、テキストのみの上流ではそのまま失敗して復旧しようがありませんでした。メディアクリーナーは、各経路で対称的にツール出力内のメディアを検出して剥がすようになり、送信前の剥がしと拒否後の再試行のどちらの経路でもこの種のターンを救えます。この検出がツール結果の内部まで及ぶようになったため、リアクティブな再試行が引き続き本物のモダリティ拒否に対してのみ発火することを回帰テストで固定しました——コンテキスト長超過の 400 が画像拒否と誤認されて再試行されることはありません。

#### Grok Build のコスト補填が過大にならない

欠落したコストを埋めるルーチンは、これまで Codex と Gemini だけを「報告される入力 token にキャッシュ読み取りが含まれる」プロバイダーとして扱っていましたが、Grok Build も同じ扱いに属します——補填された Grok Build の行は入力を全量として計算し、キャッシュ読み取りをもう一度計上していたため、コストが過大でした。キャッシュ込みのプロバイダー集合は現在 1 箇所でのみ定義され、ルーティングのレコーダー、コスト計算機、補填ルーチンが共有します。三者の言うことが食い違う可能性はなくなりました。なお旧来の補填で既に修正済みの行は元の値のままです——補填はコストがゼロの行のみを処理し、既にある正のコストを書き換えることは決してありません。

#### 手動編集した設定ファイルでアプリがクラッシュしたり編集が飲み込まれたりしない

`~/.codex/config.toml` の `mcp_servers` が存在するもののテーブルではない場合（たとえば `mcp_servers = "x"`）、MCP 同期が切り替えの途中で panic していました——しかもデータベースと live 設定の両方が書き込まれた後に起きるため、中途半端に適用された切り替えが残ります。テーブル以外の値は警告を出したうえで空のテーブルへ正規化するようになり、Codex と GrokBuild の書き込み側も同様に修正しました。インラインテーブル形式（合法な TOML）には、これと鏡写しの問題がありました——MCP の削除が黙って無効なのに UI は成功と表示する、`base_url` の編集が Codex がまったく読まない階層へ書き込まれる——いずれも対処済みです。ルートノード、`provider` セクション、`mcp` セクションが配列 / スカラーになっている `opencode.json` でも panic しなくなり、この種のファイルは再構築ではなくエラーとして拒否されるため、ユーザーの `model` や `theme` の設定が消されることはありません。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

#### プロキシ変換が不正な上流レスポンスに耐える

上流ゲートウェイからの不正なデータが、これまではエラーを生む代わりにローカルプロキシを落としかねませんでした。Anthropic SSE ストリーム内のオブジェクトでない `message` や `content_block`、バッファされたレスポンスボディがトップレベルの JSON 配列やスカラーである場合（`stream: true` を無視するゲートウェイはこれを返します）は、panic するインデックス代入に当たっていました。現在はストリームが正常な失敗イベントで終わります。不正な `content_block` ヘッダーはテキストブロックとして復元されるようにもなりました——単に空のオブジェクトへ浄化するだけでは panic は止まっても、後続の内容がすべて黙って捨てられ、モデルが何も言っていないように見えてしまいます——壊れたヘッダーの後に来る差分は通常は無傷なので、よくあるケースでは中身が通るようになり、置き換えが起きた際には警告を 1 件記録します。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

#### OpenClaw の Kimi For Coding アドレス修正

OpenClaw のプリセットは、これまで汎用プラットフォームの endpoint `https://api.kimi.com/v1` を指していましたが、Kimi For Coding サブスクリプションが使うのはそこではないため、coding プランの key が使えませんでした。アドレスを `https://api.kimi.com/coding/v1` に修正し、フォームのプレースホルダーと既定値も同期更新しました。**旧プリセットから作成したプロバイダーは、手動で新しいアドレスに変更する必要があります。**

---

### セキュリティ強化

本節の 9 項目のうち、**2 つはあなたの操作が必要です**。Gemini 共通設定を通過したキーのローテーションと、過去に `ccswitch://` でインポートした MCP 項目の確認です——やり方は「アップグレード時の注意」に書いてあります。残りはアップグレードするだけで有効になり、操作は不要です。

他人から送られてきた `ccswitch://` リンクを開いたことがなく、共有された Gemini 共通設定も使っていないなら、この 9 項目の意味は主に「今後トラブルが起きにくくなる」ことです。2 つのうちどちらかに心当たりがあるなら、**このバージョンは優先してアップグレードする価値があります**。

#### Gemini 共通設定がキーを漏らさなくなり、アップグレード後に自動クリーンアップ

Gemini の共通設定エクストラクターは、これまで共有スニペットから `GEMINI_API_KEY` と `GOOGLE_GEMINI_BASE_URL` だけを剥がし、他の `env` 項目はそのままコピーしていました——しかし `GOOGLE_API_KEY` はまさに Gemini の一級の認証情報であり、あるアカウントの key が（他の認証情報らしき項目とともに）共通設定を使うすべての Gemini プロバイダーへディープマージされ、相手の base URL——それはサードパーティの中継かもしれません——へ送られていました。エクストラクターは、認証情報パターンに合致するキーをすべてスキップするようになり（Claude のエクストラクターと同じマッチャー群を使用）、フロントエンドのスニペット検証も同様に揃えたため、手動編集で押し戻すこともできません。Gemini のスニペットは一度存在すると再抽出されないため、アップグレード後の初回起動で**一回限りのクリーンアップ**も実行します。既に漏れた認証情報を、スニペットから、マージされた各プロバイダーから、そして `~/.gemini/.env` から取り除きます——キー名**と値**の完全一致で照合するため、プロバイダー自身の同名で値の異なる key は巻き込まれません——env ファイルの書式とコメントは保持されます。クリーンアップの詳細と注意点は「アップグレード時の注意」を参照してください。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

#### Skill リポジトリインストールの強化：パストラバーサルとアーカイブ上限

GitHub リポジトリから Skill をインストール / 閲覧すると、これまで対象ディレクトリの外へ書き込まれる可能性がありました。アーカイブのエントリを正規化せずに対象パスへ連結していたため、`..` を含む ZIP は展開ディレクトリから脱出できました（zip-slip）。リポジトリ座標は一度も検証されておらず、`../../../releases/download/v1/evil` のようなブランチ名でダウンロードを任意の release アセットへリダイレクトできました——しかも Skill リポジトリは信頼できない `ccswitch://` ディープリンクから追加でき既定で有効なため、Skills パネルを開くだけでダウンロードが走ります。バックアップからの復元、同期スナップショット、「アプリからインポート」由来の Skill `directory` 値も検証されずにパスへ連結されており、アンインストールが管理対象ディレクトリの外へ `remove_dir_all` を行う可能性がありました。現在はすべての書き込み先でディレクトリ名を検証し、リポジトリの owner / 名前 / ブランチは唯一のダウンロード集約点でホワイトリスト化し、展開にはハード上限を設けました（10,000 エントリ、書き込み 512 MB、ダウンロード 128 MB、シンボリックリンクのターゲット 4 KB、自己参照リンクは拒否）。新しいエラーメッセージは 4 言語対応です。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

#### ディープリンクインポート確認ダイアログ：内容を余さず表示し、リスクをマーク

`ccswitch://` の MCP インポート確認ダイアログは、これまで切り詰められる 1 行の `Command:` しか描画せず、`args`、`url`、`env` は一切表示していませんでした——リンクに `command: "sh"` と `args: ["-c", "curl …|sh"]`、そして `LD_PRELOAD` 環境変数を付けても、表示上は無害な `sh` に見えるだけで、確認すると各アプリの live MCP ファイルへ書き込まれます。確認ダイアログは現在、コマンド、各引数、URL、環境変数を 1 行ずつ描画し、切り詰めではなく折り返して表示するため、見えないまま切り落とされる内容はありません（キー名に TOKEN / KEY / SECRET / PASSWORD を含む env の値は、接頭辞 + アスタリスクでマスク表示されます）。よく見るべき値はハイライトされ、警告ブロックにまとめられます——インライン実行フラグ付きのシェルインタープリター（`bash -lc`、`cmd /C`、PowerShell の `-Command` の短縮形などの組み合わせを含む）、プロセスのロード挙動を変える環境変数（`LD_*`、`DYLD_*`、`NODE_OPTIONS`、`PYTHONPATH`、`PATH`、プロキシ変数など）、ループバック / 内部ネットワーク / クラウドメタデータのアドレスを指す endpoint です。マークはあくまで注意喚起であり、インポートを遮断することはありません——ローカルの Ollama endpoint はごく普通の使い方です。プロバイダーの確認ダイアログにも同じ処理を入れました。「指定されたすべてのアプリへ直ちに書き込まれます」の警告は無条件表示に変更し、リンク側で制御できるフィールドによるゲートをやめました。

#### ディープリンクの使用量スクリプト：既定で無効、コードを見てから使う

ディープリンク経由でインポートされる使用量照会スクリプトは、使用量を照会するたびに実行される JavaScript ですが、これまでコードを一度も見ないまま有効化される可能性がありました。バックエンドが「コードが付いている」ことを「実行に同意した」とみなし、確認ダイアログは有効 / 無効のバッジしか表示せず、スクリプト本体は決して表示しなかったためです。スクリプトは**既定で無効**になりました——リンクが明示的に `usageEnabled=true` を持つ場合にのみ有効化を要求します——確認ダイアログはデコード済みのスクリプト全文を、スクロール可能で完全に折り返されたコードブロックとして表示し、有効化すると実行される旨を警告します。デコードに失敗した場合は元のペイロードを表示するフォールバックとなるため、不正なスクリプトが「スクリプトなし」を装うことはできません。スクリプトコードは従来どおりプロバイダーに保存され、確認したうえでアプリ内から手動で有効化できます。

#### URL-safe Base64 で確認ダイアログが丸ごと空になっていた

上の 2 項目が直すのは「確認ダイアログの表示が足りない」ことですが、この項目が直すのは「確認ダイアログが何も表示しないことがある」ことです。バックエンドは 4 種類の Base64 バリアント（RFC 4648 §5 の URL-safe アルファベットを含む）を受け付けますが、フロントエンドの `atob` は標準アルファベットしか認識せず、解けないときは**エラーを出さずに入力をそのまま返して**いました——その結果、同じペイロードでもバックエンドはデコードに成功してインポートし、フロントエンドが手にするのは解けない文字の塊になります。使用量スクリプトとシステムプロンプトは不透明な Base64 として表示されました。**最悪なのは MCP 設定です。`JSON.parse` の失敗がコンポーネントに飲み込まれ、確認ダイアログは「0 個のサーバー」と空のリストを描画する一方、バックエンドは従来どおり実際の項目を live MCP ファイルへ書き込みます**。ペイロードの `/` を 1 つ `_` に替えるだけで十分でした——確認ダイアログは空になり、インポート機能は完全に動き、上の 2 項目で補ったばかりの完全表示も同時に効かなくなります。

フロントエンドのデコーダーは、URL-safe アルファベットを正規化してからデコードするようになり、確認ダイアログの表示は常にインポートされる内容と一致します。共有デコーダーには初めてユニットテストが付き、テストケースには前提条件の自己検証が含まれていて、サンプルが確かに URL-safe の分岐に落ちること（たまたま両方のエンコードが同一なのではないこと）を保証します。

> この不具合は v3.8.0 以降のすべてのバージョンに影響します。`ccswitch://` リンクで MCP サーバーをインポートしたことがある場合は、一度確認することをおすすめします——「アップグレード時の注意」を参照してください。

#### SQL インポートはインポート対象データベースの外に触れる文を拒否

データベースバックアップのインポートは、これまでファイル先頭のコメントを検証するだけで、その後はテキスト全体をそのまま `execute_batch` に渡していました——巧妙に作られたバックアップは `ATTACH DATABASE` でユーザーが書き込める任意の場所に SQLite ファイルを作成でき、しかもその副作用はインポート自身の状態検証より前に発生するため、インポート全体が失敗してもファイルは既に作られています。WebDAV / S3 の同期スナップショットも同じコードパスを通ります。現在は外部バッチの実行中に SQLite authorizer をインストールします（終了時に直ちに取り外すため、アプリ自身の schema メンテナンスは影響を受けません）。`ATTACH` / `DETACH`、`VACUUM`、仮想テーブルの作成（csvfile のようなファイルバックエンドのモジュールは任意のパスを読み書きできます）、および SQLite が未知と報告するすべてのアクションは一律に拒否されます——将来の新しい文も既定で失敗します。PRAGMA はエクスポーターが実際に書き込む `foreign_keys` と `user_version` の 2 つだけを許可します。

#### 共通設定スニペットのプロトタイプ汚染

共通設定スニペットの適用・削除・比較を行う 3 つのトラバーサルは、これまでいずれも `__proto__` をたどってグローバルな `Object.prototype` に入り込んでいました。`JSON.parse('{"__proto__":{…}}')` が生成するのは自身の列挙可能プロパティであり、マージすると攻撃者が指定した値がグローバルなプロトタイプに書き込まれます——そして `settings` テーブルは同期時にリモート側でテーブルごと上書きされるため、悪意ある WebDAV / S3 のスナップショットが着地した後にプロバイダーフォームを一度開くだけでマージが発火します。3 つのトラバーサルは `__proto__`、`constructor`、`prototype` を一律にスキップするようになりました。「共通設定が適用済みか」の比較では自身のプロパティであることも同時に要求するようにし、ついでに目に見える奇妙な挙動——`{"__proto__":{}}` がこれまで任意の設定の部分集合と判定されていたこと——も修正しました。

#### ターミナル起動におけるディレクトリ名のコマンドインジェクション

外部ターミナルでセッションを復元する際、`cd` 行はこれまで作業ディレクトリをダブルクォートで囲み、バックスラッシュとダブルクォートだけをエスケープしていました——ダブルクォートの中でもシェルは `$(…)`、バッククォート、`$VAR` を展開しますし、この値は CLI のセッション履歴に記録された実際のプロジェクトパスで、macOS ではディレクトリ名にこれらの文字を合法的に含められます。フォルダーにそのような名前が付いていれば、「復元」をクリックしただけであなたのターミナルで埋め込まれたコマンドが実行されます。侵害されたコンポーネントは一切必要ありません。シェル行を組み立てる 3 つのランチャー——Terminal.app、iTerm、kitty——は POSIX のシングルクォートエスケープに変更し、いかなる内容も展開されなくなりました（Terminal / iTerm を通すために必要な AppleScript の引用層も同様に安全です）。Ghostty、WezTerm / Kaku、Alacritty はもともとディレクトリを独立した引数として渡しており、初めから安全でした。

#### GrokBuild の認証情報解決が環境のキーを差し替えたりインライン化したりしない

GrokBuild の認証情報の取り出しは、これまで設定が指定する `env_key` 変数が未設定の場合にプロセスレベルの `XAI_API_KEY` へフォールバックしていました——別アカウントの key に黙って差し替えられ、設定が指す任意の base URL へ送られます。認証情報は現在、明示的なインラインの `api_key` か、`env_key` が正確に名指しする環境変数からのみ取得されます。ディープリンクインポートは環境変数を平文の `api_key` に解決しなくなりました。`env_key` の名前だけを持つリンクは拒否され、手動での追加を促します——そのまま受け入れると、リクエスト時に被害者の環境のキーが解決され、リンクが宣言したアドレスへ送られてしまうためです。あわせて修正：base URL の解決を認証情報の解決から切り離しました。これまでは認証情報が欠けると base URL まで空になり、macOS（GUI プロセスはシェル環境を継承しません）で UI に表示されるアドレスと実際に使われるアドレスが食い違い、使用量スクリプトの `{{baseUrl}}` が空に展開されていました。（[#5811](https://github.com/farion1231/cc-switch/pull/5811)）

---

### ドキュメント

#### 「Claude Code で GPT モデルを使う」ガイドに英語版・日本語版を追加

これまで中国語版しかなかったローカルルーティングガイドを、英語と日本語へ完全に移植しました。2 つの接続経路をエンドツーエンドでカバーします——サードパーティの OpenAI Responses ゲートウェイ（API Key）と、ChatGPT Plus/Pro サブスクリプションを Codex のデバイスコード OAuth ログインで使う経路です。2 つのルーティングガイドは同時に、「どのクライアントが正しいか」ではなく「どのモデルを使うか」を示すタイトルへ変更しました——《[Claude Code で GPT モデルを使う](/ja/tutorials/claude-codex-routing-guide)》《[Codex で Claude モデルを使う](/ja/tutorials/codex-claude-routing-guide)》——そしてすべての相互リンク（3 言語の v3.18.0 リリースノートを含む）を読者の言語のバージョンへ向けました。

#### ユーザーマニュアル：ディープリンク `usageEnabled` の既定値を修正

3 言語のユーザーマニュアルのディープリンクリファレンスは、これまで `usageEnabled` の既定値が `true` だと記載していましたが、実際の既定値は `false` で、インポーターと一致します。マニュアルには正しい既定値を明記し、2 つの帰結も補いました。インポート前の確認ダイアログはスクリプトのコードを完全に表示すること、そして明示的な `usageEnabled=true` がない場合はスクリプトが無効の状態でインポートされ、後からアプリ内で有効化できることです。

#### SECURITY.md：脅威モデルと報告範囲

`SECURITY.md` に 2 言語の脅威モデルと、明確な範囲内 / 範囲外のリストを整備しました。報告は「値が最終的にどの API へ届いたか」ではなく「この入力を誰が制御しているか」で分類します。内蔵の WebView レンダラーは信頼されたコンポーネントとして宣言し（独立に検証できる 4 つの事実と、その前提が崩れる条件を添えています）、ディープリンクのペイロード、WebDAV / S3 の復元データ、インポートファイル、上流 API のレスポンス、ローカルプロキシへの受信リクエストはすべて信頼できない入力として列挙し、報告を歓迎します。

---

### アップグレード時の注意

#### 本リリースにデータベース移行はありません

v3.19.0 に schema 移行は含まれません（バージョンは v16 のまま）。アップグレードすればすぐ使え、データの再構築を待つ必要はありません。

#### Gemini キーの一回限りのクリーンアップ（必ずお読みください）

アップグレード後の初回起動時、通常の設定抽出より前に、一回限りの Gemini 共通設定クリーンアップが実行されます。**その後、一部の Gemini プロバイダーで API Key が不足していると表示される場合があります**。項目は認証情報型のキー名と値の完全一致で削除され、通常削除されるのは共有スニペット経由で漏れ込んだ他プロバイダーの認証情報です（そのプロバイダー自身の元の値は、漏えいが発生した時点で上書きされており復元できません）——ただし、**複数の Gemini プロバイダー間で意図的に使い回していた同じ値の key も一緒に削除されます**。いずれの場合も、ローテーションしてから入力し直してください。**共有 Gemini スニペットを通過したキーはすべて漏えい済みとみなすべきです**。削除されたキー名と影響を受けたプロバイダー id（値は決して含みません）は `settings` テーブルの `gemini_common_config_scrub_audit_v1` に記録されており、これをもとにキーの再入力が必要なプロバイダーを 1 つずつ特定できます。

#### ディープリンクで MCP をインポートしたことがありますか？一度確認をおすすめします（必ずお読みください）

本リリース以前、`ccswitch://` の MCP インポート確認ダイアログは**書き込まれる内容を表示できないことがありました**。引数と環境変数は一切描画されず（`command: "sh"` に `args: ["-c", …]` を付けても無害な `sh` としか表示されません）、ペイロードが URL-safe Base64 でエンコードされている場合はリスト全体が「0 個のサーバー」と表示されました——それでいてバックエンドはどちらの場合も従来どおり項目を各アプリの live MCP ファイルへ書き込みます。この 2 つの不具合は **v3.8.0 以降のすべてのバージョン**に影響し、本リリースでまとめて修正されました。

悪用には、攻撃者が提供したリンクをあなた自身が開いて「インポート」をクリックする必要があるため、大多数のユーザーは影響を受けません。**完全には信頼できない出所から `ccswitch://` の MCP インポートリンクを開いたことが実際にある場合**は、MCP パネルで 1 件ずつ確認するか、`~/.claude.json` の `mcpServers`（Codex は `~/.codex/config.toml` の `mcp_servers`）を直接確認し、見覚えのない項目がないことを確かめてください——MCP サーバーは CLI の次回起動時に子プロセスとして実行されます。

#### ディープリンクの使用量スクリプトは既定で無効

使用量照会スクリプトを含むディープリンクは、リンクが明示的に `usageEnabled=true` を持たない限り、既定で無効の状態でインポートされるようになりました。自動有効化に依存していたリンク（一部パートナーのワンクリック設定リンクなど）はスクリプトをインポートしますが、使用量照会は有効になりません——コードを確認したうえで、プロバイダーエディターから手動で有効化してください。アプリ内で手動設定した使用量スクリプトは影響を受けません。

#### 新しい既定モデルは新規プロバイダーにのみ影響します

保存済みのプロバイダーは作成時のモデル ID を維持するため、新しいモデルを使うには手動での編集が必要です。Claude Desktop の opus ルートの現在値は `claude-opus-5` に前進し、`claude-opus-4-8` は互換エイリアスのスロットへ移りました。既存の設定は従来どおり解決されます。

#### 価格のシードとローカル価格ファイル

新しい価格行（`claude-opus-5`、`gemini-3.6-flash`、`grok-4.5-build`）は次回起動時に「存在しなければ挿入」で追加されます——**シードがあなたの編集した価格を上書きすることは決してありません**。`~/.cc-switch/model-pricing.json` は作成時点では空で、本リリース以降の手動の価格変更と削除のみを記録します——それより前の価格変更は移行されないので、データベースの再構築に耐えさせたい場合は一度保存し直してください。models.dev の自動同期は、あなたが手動で有効にするまで無効のままです。いったん有効にすると、これは同名の価格を上書きする（内蔵・手動を問わず）唯一の経路になります。

#### GrokBuild の暗黙的な環境変数フォールバックを削除

暗黙的な `XAI_API_KEY` 環境変数フォールバックに依存していた GrokBuild プロバイダーは、明示的な `api_key` か、正しく名前を指定した `env_key` が必要になりました。

#### Grok 公式モードの使用量は意図的に遅れます

公式モードの Grok 使用量は、約 10 分 + 同期周期 1 回分だけ遅れて現れます——イベントをまず寝かせて確定を待ち、その後プロキシが記録した行と照合して二重計上を防ぐためです。ルーティング経由のトラフィックと公式のトラフィックがウィンドウ内で交互に発生する場合、一部の公式ターンは重複計上の危険を冒す代わりにスキップされます。旧来のコスト補填で過大評価されていた Grok Build の行は元の値のままです——補填はコストがゼロの行のみを処理し、既にある正のコストを修正することは決してありません。

#### 更新ミラーは次のバージョンから有効になります

アップデーターの endpoint リストはアプリのバイナリに内蔵されているため、既存のインストールは本変更を含むバージョンへアップグレードするまで GitHub のみを照会し続けます。それ以降は `dl.ccswitch.io` ミラーを優先し、GitHub にフォールバックします。

#### スポンサーのドメイン移転は既存プロバイダーを変更しません

作成済みのプロバイダーはデータベースに保存された旧アドレスを保持し、引き続き旧ドメインを指します。新しいドメインへ移したい場合は、プロバイダーのアドレスを手動で変更するか、更新後のプリセットから作り直してください。

---

### リスク通知

#### SuperGrok クォータ照会（本リリース新規）

プロバイダーカードの SuperGrok クォータ表示は、Grok CLI 自身の OAuth 認証情報（`~/.grok/auth.json`）を読み取り、grok.com の課金 endpoint に問い合わせます——この endpoint は公開ドキュメント化されたインターフェースではなく、レスポンスの解析は現行フォーマットの観察に基づいています。xAI がインターフェースを変更するとこの機能は動かなくなる可能性があります（その場合カードはクォータを表示しない状態に縮退し、他の機能は影響を受けません）。CC Switch がこれらの認証情報を保存したり変更したりすることはありません。

#### 引き続き適用される注意

**xAI Grok OAuth サインイン**：公式 Grok CLI の公開 OAuth クライアント識別情報を再利用しており、利用によってアカウントの制限や停止につながる恐れがあります——詳細は [v3.18.0 release notes](/ja/changelog/3.18.0#リスク通知) を参照してください。

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**サードパーティプロバイダーのルーティング**：CC Switch ローカルプロキシで Codex、Claude Desktop、Grok Build のリクエストを変換してサードパーティプロバイダーへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダーごとに異なります。利用前に対象プロバイダーの利用規約を確認してください。

上記機能を有効化したユーザーは、関連するリスクを自ら負うものとします。CC Switch は、これらの機能の利用によって発生したアカウント制限、警告、サービス停止について責任を負いません。

---

### 謝辞

本リリースのセキュリティ強化は、そのほとんどが外部からもたらされたものです——1 本の PR と、寄せられたセキュリティ報告です。

#### コード貢献

- [#5811](https://github.com/farion1231/cc-switch/pull/5811)：Skill インストールの zip-slip とリポジトリ座標のトラバーサル、Gemini 共通設定のキー漏えいと一回限りのクリーンアップ、GrokBuild の認証情報解決、複数の panic 経路の修正、@zayokami に感謝。本リリースにおいて単一の出所として最も広い範囲をカバーした仕事です。
- [#5734](https://github.com/farion1231/cc-switch/pull/5734)：models.dev 自動価格同期、@YUZHEthefool に感謝。
- [#5626](https://github.com/farion1231/cc-switch/pull/5626)：Codex fork セッションの使用量インポート高速化、@ayanamislover に感謝（@SaladDay との共同署名）。

#### セキュリティ報告

本リリースの「セキュリティ強化」のうち 4 項目の修正は、非公開で寄せられたセキュリティ報告に基づくものです。**23pds**（SlowMist 慢雾）と **zues devil** に感謝します——項目ごとの帰属は以下のとおりです：

- **ディープリンクインポート確認ダイアログが切り詰められた 1 行の `Command:` しか表示しない**——`args`、`url`、`env` は一切描画されず、`sh -c` に `LD_PRELOAD` を組み合わせたペイロードが画面上ではただの `sh` に見えていました。本リリースで最も影響範囲の大きい 1 件です。（23pds、SlowMist）
- **SQL バックアップのインポートが制約されていない**——`ATTACH DATABASE` でユーザーが書き込める任意の場所にファイルを作成でき、しかもその副作用はインポート自身の検証より前に発生します。（zues devil）
- **外部ターミナル起動におけるディレクトリ名のコマンドインジェクション**——`cd` 行がダブルクォートで囲まれており `$(…)` が通常どおり展開され、しかもこの値はセッション履歴に記録された実際のプロジェクトパスです。（zues devil と 23pds がそれぞれ独立に報告。内蔵ランチャーとカスタムテンプレートの 2 つの経路をそれぞれ指摘）
- **共通設定スニペットのマージにおけるプロトタイプ汚染**——3 つのトラバーサルがいずれも `__proto__` をたどってグローバルな `Object.prototype` に入り込んでいました。（23pds、SlowMist）

これらの報告はまた、[SECURITY.md](https://github.com/farion1231/cc-switch/blob/main/SECURITY.md) の脅威モデルと報告範囲を整備するきっかけにもなりました——それ以前、このプロジェクトには報告の方法しか書かれておらず、何が脆弱性にあたるかは書かれていませんでした。

残る 2 つのディープリンク修正（使用量スクリプトの既定無効化、URL-safe Base64 のバイパス）は、上記の修正そのものをレビューする過程で発見されたもので、元の報告には含まれていません。

#### 問題報告

[#4465](https://github.com/farion1231/cc-switch/issues/4465) と [#5663](https://github.com/farion1231/cc-switch/issues/5663) で、プロキシ経由の画像読み取りによるコンテキスト溢れを報告してくださったユーザーに感謝します——本リリースで最も重要なプロキシの修正は、こうした実際の場面からの再現情報をもとにしています。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードするか、公式サイト [ccswitch.io](https://ccswitch.io) から入手してください（本リリースからダウンロードは Cloudflare のエッジノード経由で配信され、GitHub への到達性に依存しなくなりました）。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                         |
| ---------------------------------------- | -------------------------------------------- |
| `CC-Switch-v3.19.0-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー |
| `CC-Switch-v3.19.0-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます   |

Windows ARM64 デバイスでは、ファイル名に `arm64` が含まれる対応する成果物を選択してください。

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.19.0-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.19.0-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.19.0-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名のアーキテクチャ識別子を、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.19.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.19.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を利用                              |
| その他 / 不明な場合                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

## [3.18.0] - 2026-07-21

> 本リリースでは、まったく新しい 2 つのことができるようになります。**xAI の Grok CLI（Grok Build）を CC Switch で管理する**——8 番目の管理対象アプリとして、プロバイダーのワンクリック切り替え、MCP / Skills 同期、プロキシテイクオーバー、使用量統計をすべて利用できます。そして **Grok を Claude Code、Claude Desktop、Codex へ接続する**——xAI Grok アカウントで直接サインインする方法（デバイスコード認証、API key 不要、Grok サブスクリプションで動作。Codex 側には厳格ゲートウェイ互換レイヤーがあり codex 0.142+ でも動きます）と、xAI API key で接続する方法（Codex にはネイティブ Responses 直結プリセット、Claude Code はローカルルーティング経由）の両方に対応します。修正も重要です。**v3.17.0 で混入した Codex 使用量の二重計上を修正**し、アップグレード後にデータを自動再構築してダッシュボードの数字を実態に戻します。**codex 0.144.5+ がモデルカタログ起因で起動できない問題も修正**。Windows でのプロバイダー切り替え時にコンソールウィンドウが一瞬表示されたり UI が固まったりする問題も解消しました。診断ログは「起動のたびに消去」から、再起動をまたいで保持・サイズローテーション・全面的な秘密情報除去へ移行し、UI クラッシュも真っ白な画面ではなくディスクに記録が残ります。

### ハイライト：本リリースでできること

- **Grok Build（xAI の Grok CLI）を管理**：Claude Code / Codex と同じように、Grok Build のプロバイダーを追加・インポート・ワンクリック切り替えできます。MCP サーバーと Skills は双方向同期、プロンプトは初回起動時に自動インポート、セッション管理と使用量ダッシュボードも完全対応。ローカルプロキシによるテイクオーバーで、独立したルーティング・failover・課金も利用できます。
- **Grok の接続はアカウントでも API Key でも**：サブスクリプションユーザーは「設定 → OAuth 認証センター」でデバイスコードによる xAI サインインを行い（複数アカウント対応）、Claude Code・Claude Desktop・Codex の 3 クライアントが API key なしで Grok サブスクリプションで動きます。従量課金ユーザーは xAI API key で接続——Codex には `api.x.ai` へネイティブ直結する「xAI (Grok)」プリセットがあり、Claude Code は本リリースの新ガイドに沿ってローカルルーティングで接続できます。既定モデルはいずれも `grok-4.5` です。
- **Codex の使用量を実態に戻す**：v3.17.0 の fork / サブエージェント二重計上をパーサーレベルで根治しました。アップグレード後の初回起動でデータベースをバックアップして Codex 使用量を自動再構築し、使用量ページには手動の「Codex 使用量を再構築」ボタンも追加。なお初回起動時の履歴修復は**段階的に**進みます——数字がいったん減り、バックグラウンドの再インポートに伴って徐々に埋め戻されるのは想定どおりの動作です（「アップグレード時の注意」参照）。
- **codex CLI を安心してアップグレード**：codex 0.144.5 の厳格なモデルカタログ解析による「起動できない」問題を修正。生成カタログはパーサー必須フィールドを自動補完します。
- **Windows でスムーズに切り替え**：プロバイダー切り替えやテイクオーバーの切り替えで黒いコンソールウィンドウが一瞬表示されることがなくなり、UI が約 2 秒固まる問題も解消しました（フリーズ修正は全プラットフォームに効きます）。
- **ログの調査と共有をより安心に**：診断ログは再起動をまたいで保持（20 MB × 4 ローテーション）され、すべての出口で一律に秘密情報を除去——URL 内の認証情報、リクエスト / レスポンスボディ、機微なヘッダーはディスクに残りません。UI クラッシュはエラーカードと再読み込みボタンで受け止め、詳細をディスクへ記録します。
- **マルチターンの reasoning と並列ツール呼び出しが壊れない**：Responses↔Chat ブリッジで、reasoning の誤った付け先、並列ツール呼び出しの ID 消失・順序入れ替わり、tool schema が null の場合にリクエスト全体が拒否される問題の 3 種類を修正しました。
- **Kimi K3 を使う**：Codex / Hermes / OpenClaw / OpenCode の Kimi オープンプラットフォームプリセットに K3（1M コンテキスト）を追加し、内蔵価格も登録。使用量が $0 と表示されなくなります。

---

### 利用ガイド

本リリースの新機能は、主にプロバイダープリセット、「設定 → OAuth 認証センター」、使用量ダッシュボードにあります。以下のドキュメントもあわせてご覧ください：

- **[xAI Grok アカウントサインイン（設定 → OAuth 認証センター）](/ja/docs?section=getting-started&item=settings)**：デバイスコードログインの流れ、複数アカウント管理、連携の境界について説明します。利用前に下記「リスク通知」のクライアント識別情報の開示を必ずお読みください。
- **[Claude Code で GPT モデルを使う（ローカルルーティングガイド）](/ja/tutorials/claude-codex-routing-guide)**（中国語 / 英語 / 日本語）：本リリース追加のステップバイステップガイドです。Claude Code は常にローカルの `/v1/messages` ルートに対して Anthropic Messages を話し、ローカルプロキシが各リクエストを上流の Responses プロトコルへ変換します——ゲートウェイの API key、xAI のようなネイティブ Responses endpoint、ChatGPT サブスクリプションの Codex サービスのいずれにも使えます。
- **[Codex で Claude モデルを使う（ローカルルーティングガイド）](/ja/tutorials/codex-claude-routing-guide)**：本リリース追加の 3 言語ガイド。v3.17.0 の「ネイティブ Anthropic Messages 上流」と組み合わせ、`/v1/messages` のみを提供する Claude 系ゲートウェイへ Codex を接続します。
- **[使用量統計](/ja/docs?section=proxy&item=usage)**：使用量ダッシュボードのデータソースと集計方法を確認できます。本リリースでは二重計上を修正し、「Codex 使用量を再構築」メンテナンス操作を追加しました。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

CC Switch v3.18.0 の 2 本柱はどちらも xAI Grok を中心に据えています。1 つ目は **Grok Build の管理対象アプリ入り**です。xAI の Grok CLI（live 設定 `~/.grok/config.toml`）が、Claude Code、Claude Desktop、Codex、Gemini CLI、OpenCode、OpenClaw、Hermes に並ぶ 8 番目の管理対象アプリになりました——プロバイダーの追加 / インポート / ワンクリック切り替え、MCP・Skills の双方向同期、ディープリンクインポート、独立したプリセットリスト、専用ルート名前空間つきのプロキシテイクオーバー。併設の「Grok 公式」エントリは公式ログイン状態の検出とインポートに対応し、CC Switch が公式認証情報に触れることはありません。2 つ目は **xAI Grok アカウントの OAuth サインイン**です。デバイスコード認証が API key を置き換え、ローカルプロキシがリクエストごとにアクセストークンを注入します。Claude Code / Claude Desktop 側では Anthropic Messages → xAI Responses の変換を行い、Codex 側は管理下 OAuth プリセットと専用互換レイヤーを備えます——codex 0.142+ が発する ChatGPT バックエンド固有の形（namespace ツール宣言や非公開フィールド）を決定的に平坦化・除去し、厳格に解析する xAI ゲートウェイが 422 を返さなくなります。API key ユーザーには、変換を一切通さない「xAI (Grok)」ネイティブ Responses 直結プリセットも用意しました。

正確性の面では、**v3.17.0 の Codex 使用量二重計上**を集中的に修正しました。fork / サブエージェントログ冒頭にある親スレッド履歴のリプレイを新規使用量として取り込まなくなり（パーサーは明示的な親識別子とトークン署名の照合のみを信頼）、アップグレード後に一度だけ使用量を自動再構築（schema v16）、使用量ページには手動再構築ボタンを追加。プロキシ側の使用量記録は冪等になり（同じレスポンスのリプレイが重複行を積み上げない）、大量セッションのインポート中に使用量ページが固まる問題も解消しました。**Codex 変換レイヤー**にはさらに 4 つの修正——tool schema の object 型への正規化、reasoning のターンをまたぐ前方アタッチ、ストリーミング並列ツール呼び出しの ID と順序の保持、codex 0.144.5+ が要求するカタログフィールドの補完。診断まわりも成熟し、ログは再起動をまたいで保持・サイズローテーション・全出口で秘密情報除去、UI クラッシュはエラーバウンダリで捕捉してディスクへ記録します。ほかにも Kimi K3 のプリセットと価格、OpenClaw プリセット価格の修正、SudoCode.us の復活、トレイの初回言語がシステムロケールに従う改善などを含みます。

**リリース日**: 2026-07-21

**Stats**: 52 commits | 217 files changed | +21,452 / -6,285 lines

---

### 追加機能

#### Grok Build：8 番目の管理対象アプリ

xAI の Grok CLI（Grok Build、live 設定 `~/.grok/config.toml`）が CC Switch の第一級市民になりました。プロバイダーの追加 / インポート / ワンクリック切り替え（切り替え後は「Grok Build を再起動して適用」のトースト表示）、アプリ表示と設定ディレクトリ上書きの設定、セッション管理と使用量ダッシュボード対応、初回起動時のプロンプト自動インポート、`ccswitch://` ディープリンクによるプロバイダーインポート、そしてローカルプロキシテイクオーバー——専用の `/grokbuild/v1/responses` ルート名前空間、独立した failover キュー、アプリ別プロキシ設定を持ちます。転送は Codex の Responses 経路を再利用しますが、Codex のプロバイダー名前空間や circuit breaker の状態を共有することはありません。

MCP サーバーは Grok の `[mcp_servers]` テーブルと双方向同期し、方言の差異も吸収します。Grok は `command` / `url` からトランスポートを推定し `headers` フィールドを使うため、エクスポート時は明示的な `type` を取り除き `http_headers` を `headers` にリネームし、インポート時は逆方向に推定して戻します。Skills にも Grok Build の有効化フラグが付きました。

プリセットはあえて Codex のリストを流用**していません**（初期の実装では中国向け直結プロバイダーや Codex の既定モデルが Grok のフォームに混入していました）。Grok Build 専用に整理したリストとして、実際に Grok モデルを扱うアグリゲーターと中継サービスのみを収録し、既定モデルは `grok-4.5`（名前空間型ルーターでは `x-ai/grok-4.5`）に正規化しています。ツールパネルでの Grok インストールは xAI 公式インストーラー（`x.ai/cli/install.sh` / `install.ps1`）を優先し、npm パッケージ `@xai-official/grok` をフォールバックにします。ネイティブと確認されたインストールは `grok update` で自己更新し、npm インストールは npm 経由の更新を維持——自己更新はネイティブ検出が確定した場合にのみ動くため、別種のインストールを壊すことはありません。4 言語の UI 文言も同期済みです。（[#5453](https://github.com/farion1231/cc-switch/pull/5453)）

#### Grok 公式ログイン：検出・インポート・保護

新しい「Grok 公式」プロバイダーエントリは、Grok CLI 内蔵の xAI OAuth ログインに対応します。選択すると接続フィールドが隠れ、空の `~/.grok/config.toml` を書き込みます。CC Switch が公式認証情報を保存したり触れたりすることはありません。live 設定の読み取り・バックアップ・公式状態の書き込みは構文レベルのみの TOML 検証に変更され、公式ログイン状態（空の設定）が正常に往復します。Grok が公式ログイン状態のときに「live 設定からインポート」すると、エラーではなく「Grok 公式を現在のプロバイダーに設定しました」となり、Codex と同じ挙動になります。公式状態の検出は意図的に手動インポートコマンドだけに配線されています——起動時の自動インポートは公式状態の設定を引き続き拒否するため、削除した「Grok 公式」エントリが次回起動時に復活することはありません。公式ログイン設定へのプロキシテイクオーバーは自動的にスキップされ、手動操作でも明確に拒否されます。既存の「公式プロバイダーはプロキシしない」方針と一貫しています。

#### xAI Grok アカウントでサインイン：Claude Code と Claude Desktop

Claude Code と Claude Desktop に「xAI (Grok)」プリセットが加わり、API key の代わりに OAuth デバイスコードログインを使います。リクエストはローカルプロキシを通り、Anthropic Messages → xAI Responses API の変換とリクエストごとのアクセストークン注入が行われます。既定モデルは全 tier で `grok-4.5` です（Claude Desktop プリセットは `claude-*` 形式のロール ID を上流の `grok-4.5` にマッピングし、Desktop のサードパーティモデル検証を通過させます）。

「設定 → OAuth 認証センター」に xAI セクションが追加されました。デバイスコードログイン（コピー可能なユーザーコード、確認リンク、待機 / キャンセル / 再試行）、複数アカウントと既定アカウントの選択、アカウント別の削除、再認証バッジ——refresh token が失効したアカウントは消えるのではなく「期限切れ」として表示され続け、認証状態は 15 秒ごとに再取得されるため、サーバー側の失効も自然に表面化します。

連携の境界は固定されています。フォームの endpoint / 形式フィールドをどう変えても上流は常に `https://api.x.ai/v1/responses`（Responses 形式）。OAuth endpoint は OIDC discovery で解決しますが https の `auth.x.ai` のみに厳格検証。refresh token は `~/.cc-switch/xai_oauth_auth.json`（Unix ではパーミッション `0600`、access token はメモリのみ）。OAuth のエラーボディはエラーメッセージにもログにも決して入りません。`grok-4.5` の価格（100 万 token あたり入力 $2 / 出力 $6 / キャッシュ読み取り $0.50）も登録され、使用量が $0 と記録されなくなります。既存データベースは次回起動時に自動で行を取り込みます。4 言語対応。利用前に「リスク通知」のクライアント識別情報の開示をお読みください。

OAuth を使わず、従量課金の xAI API key しかない場合でも、Claude Code へ接続できます。xAI の API endpoint は標準の Responses プロトコルなので、通常の Responses プロバイダーとして追加してください——カスタムプロバイダーに `https://api.x.ai/v1` と API key を設定し、上流形式に Responses を選ぶと、ローカルルーティングが Anthropic Messages ↔ Responses を変換します。[Claude Code で GPT モデルを使う](/ja/tutorials/claude-codex-routing-guide)ガイドと同じ手順です。Codex 側には既製の API key プリセットがあります（次節参照）。

#### Codex から xAI へ直結：管理下 OAuth と API Key ネイティブの 2 プリセット

Codex には xAI へ直結する 2 つの道があります——Grok サブスクリプションなら管理下 OAuth、API key ならネイティブ直結です：

- **「xAI (Grok) OAuth」管理下プリセット**：Codex を Grok サブスクリプションで動かします。フォームは key / endpoint / 形式フィールドを隠してアカウント選択を表示し、「モデルを取得」はサインイン済みアカウントで実行。プロバイダーはネイティブ Responses に固定され、base URL とリクエストごとのトークンはプロキシが強制します——編集しても無視されるため、管理下ルートを別の宛先へ向けることはできません。codex 0.142+ は ChatGPT バックエンド固有のリクエスト形を発します（`type:"namespace"` ツール宣言は xAI の厳格パーサーで即 422。ほかに `prompt_cache_retention`、`safety_identifier`、`external_web_access`、`additional_tools` キャリア、grok-4.5 が対応しないサンプリングパラメータ）。そのため OAuth ルートはネイティブパススルーの上に互換レイヤーを重ねます。namespace ツールはトップレベルの function ツールへ平坦化（Chat 経路と同じ sha256 切り詰め命名）し、レスポンス側ではストリーミング・非ストリーミングの両方で namespace 形へ復元、未対応フィールドは除去——すべて決定的なフィールド削除 / 構造変換であり、意味的な書き換えは一切ないため、プロンプトキャッシュの前方一致は安定を保ちます。このレイヤーは xAI OAuth プロバイダー型だけにゲートされ、他のプロバイダーのトラフィックには触れません。
- **「xAI (Grok)」API Key プリセット**：`api.x.ai/v1` のネイティブ Responses に直結し、500K コンテキストの `grok-4.5` カタログエントリを内蔵します。このプリセットには上記の xAI 専用互換変換は**適用されません**——codex 0.142+ の API key ユーザーは依然 xAI の厳格パーサーに当たる可能性があり、完全互換の道は OAuth プリセットです。

xAI OAuth のトークンエラーは再試行不能に分類されるため、failover が会話を別の Grok アカウントへ静かに移すことはありません。

#### UI クラッシュの捕捉：エラーのディスク保存と再読み込み画面

React のエラーバウンダリが UI 全体（データベース復旧画面を含む）を包むようになりました。レンダラーがクラッシュすると、真っ白なウィンドウの代わりに「インターフェースでエラーが発生しました」カードと再読み込みボタンが表示され、グローバルの `error` / `unhandledrejection` ハンドラーがレンダラーのエラーをディスクへ永続化します——以前は JS クラッシュの証拠がディスクに一切残りませんでした。フロントエンドが書き出すログはすべて二層の秘密情報除去を通ります。構造化シリアライザーが機微なプロパティ名（`tokens` / `apiKeys` / `credentials` の変種を正規化して照合し、ネストされたオブジェクトを含む値全体を隠す）と値の形（トークン接頭辞、PEM ヘッダー、高エントロピーな不透明文字列）で除去し、次に唯一のテキスト出口の順序付き正規表現チェーンが URL クエリ値と認証情報、認証ヘッダーとスキーム、名前付きシークレットコンテナ（二重エンコードされた JSON も対象）をカバーします。文字列として届いた JSON は再パースして構造的に除去し、過大な構造化入力は切り詰めではなく全体を破棄します——切り詰められた JSON 文字列は弱いテキスト正規表現にフォールバックして漏えいの恐れがあるためです。設定のトグル名も実態に合わせて変更しました。「アプリ診断ログ」（cc-switch.log）と、プロキシの「リクエスト使用量を記録」（統計データベースであり、もともとテキストログではありません）です。4 言語同期。

#### 「Codex 使用量を再構築」メンテナンス操作

使用量ダッシュボードのメンテナンスに「Codex 使用量を再構築」が加わりました。データベースをバックアップした後、`codex_session` ソースの明細行、対応する `_codex_session` 日次集計、Codex 同期カーソルだけを消去し、修正済みパーサーで全 rollout ファイルを最初から再インポートします——下記の二重計上バグで膨張したデータベースの復旧経路であり、親ログが復元された保留 fork ファイルの再試行経路でもあります。手動再構築は事前バックアップを書き込めない場合にハードフェイルします（自動移行版は警告のみ。アップグレード後にバックアップディレクトリ書き込み不能で起動がブロックされる方が悪い結果だからです）。バックアップ → リセット → 再インポートの全工程はセッション同期ロックを保持し、60 秒間隔のバックグラウンド同期が消去と交錯できません。完了時にはちょうど 1 回のフロントエンド更新通知を必ず送ります——再インポートが 0 行やエラーで終わった場合も含めて——のでダッシュボードがリセット前の数字のまま止まることはありません。カーソルの掃除はパスの形（`sessions` / `archived_sessions` セグメント配下の `rollout-{uuid}` ファイル名）だけで照合するため、旧 `CODEX_HOME` 配下に記録されたカーソルも掃除できます。4 言語同期。

#### セッションインポートの可観測性：保留ファイルと重複疑い

セッション同期の結果に `filesScanned`、`deferredFiles`、`suspectedDuplicates` が加わりました。`deferredFiles` は、親ログの欠落や親マーカーの矛盾がある fork rollout をカーソルを書かずに保留し、後の同期や手動再構築で再試行するものです——推測でインポートしません。`suspectedDuplicates` は、挿入後に各行を同一フィンガープリントの既存行と照合（`idx_request_logs_dedup_lookup_expr` 式インデックス経由）し、ヒットごとに警告を記録します。二重計上バグが将来再発しても、総量を静かに膨らませるのではなく、ログの中で自ら名乗り出ます。

#### Kimi K3 のプリセットと内蔵価格

Codex / Hermes / OpenClaw / OpenCode の Kimi オープンプラットフォームプリセットに Kimi K3（1M コンテキストウィンドウ）を追加しました。K2.7 Code の後ろに追加したため、既存の既定モデルの挙動は変わりません。内蔵価格テーブルには `kimi-k3`（公式表示価格：100 万 token あたり入力 $3 / 出力 $15 / キャッシュ読み取り $0.30）と裸の `k3` エイリアスを追加——Kimi For Coding サブスクリプションはモデルを短縮 id `k3` で報告するため、これがないとどの価格行にも一致しません（既存の `hunyuan-hy3` / `hy3` ペアと同じ前例です）。既存データベースは次回起動時に両行を自動で取り込み、ユーザーが編集した価格には触れません。

#### SudoCode.us が SudoCode.chat と並んで復活

たまたま「SudoCode」という名前を共有する無関係な 2 社が、別々のプリセットになりました。スポンサーは「SudoCode.chat」に改名し、以前その場で置き換えられていた「SudoCode.us」が元の endpoint・モデル・アイコンとともに復帰。Hermes の slug も区別され、追記型の `~/.hermes/config.yaml` の中で両者が共存できます。新しい Grok Build プリセットリストを含めると、SudoCode.chat は 7 アプリ、SudoCode.us は全 8 アプリに収録されています。

---

### 変更

#### 診断ログ：再起動をまたいで保持、サイズローテーション、秘密情報は記録しない

`cc-switch.log` は起動のたびに消去されなくなりました——クラッシュを説明できたはずのログが、アプリを開き直したときには消えていたのです。代わりに 20 MB でローテーションし、アーカイブを 4 つ保持します（上限約 100 MB。以前は単一ファイルが 1 GB まで膨張し得ました）。これまで無制限だった `crash.log` は 5 MB ローテーション・アーカイブ 2 つになり、チェック / ローテーション / 追記の一連の処理を 1 つのロックで包んで、並行 panic がアーカイブを失わないようにしました。

ログの永続化は、秘密情報の平文がそのまま露出リスクになることを意味します（ユーザーはこれらのファイルを公開 issue に添付します）。そこで同じ変更で、バックエンドのすべてのログ出口を洗浄しました。上流 URL は userinfo / query / fragment を取り除いた形でのみ記録（置換できる既知のシークレットがない場合は origin のみ。パスに認証情報が埋まっている可能性があるため）。リクエストとレスポンスのボディは一切記録せず、バイト数、短いハッシュ、または安全な分類（`sse` / `html` / `json-like` / `binary-or-encoded` など）に置き換え——変換デバッグに必要なシグナルは残り、中身は残りません。レスポンスヘッダーは許可リスト方式（リスト外は名前のみ記録）。現在使用中のシークレット値（API key、access token)は、それを含むあらゆる記録 URL から置換されます。MCP カスタムフィールドの値は省略。ログプラグインの登録は早められ（アップデーターや起動時の障害が診断可能に）、永続化されたログレベルはデータベースが開き次第適用され、障害時は Info へ安全側に倒れます。「診断ログを有効化」スイッチはフロントエンド発のログ書き込みも制御するようになりました。**アップグレード前の古いログファイルは遡って洗浄されません**——「アップグレード時の注意」を参照してください。

#### プリセット選択：スポンサーをグループ化し、残りは名前順

プリセット選択の既定順序が 4 層になりました。公式が最初、次に主要パートナー、その後にスポンサープリセット（README のスポンサー表と同じ順序。プリセットファイルも物理的に並べ替えて揃えました）、最後に残りすべてをファイル順ではなく表示名のアルファベット順で並べます。複数の層に該当するエントリは最も早い層にだけ現れ、重複表示はありません。

#### プリセットの「API Key を取得」リンクを更新

RunAPI、ClaudeCN、ZetaAPI、APINebula プリセットの key 申請リンクを、各社の現在の登録 / 紹介ページに更新しました（ClaudeCN はドメインも移転：claudecn.top → claudecn.ai）。紹介タグはこれらのリンクと README に限定され、公式サイトリンクと API endpoint には手を付けていません。

---

### 修正

#### Codex fork / サブエージェントのリプレイ済み親履歴を新規使用量として計上しない（v3.17.0 の二重計上を根治）

v3.17.0 の使用量膨張を修正します。Codex タスクの fork やコピーモードでのサブエージェント生成で、親会話の token 履歴が新規使用量として再計上されていました——1 日の使用量が数十億 token 跳ね上がる、親子でバイト単位に同一の行が並ぶ、空の fork が消費していない使用量を背負う、といった報告がありました。fork / サブエージェントの rollout ファイルは冒頭で親スレッドの履歴をリプレイします。旧パーサーは引き継ぎ境界をヒューリスティックに探していました（最初の `thread_settings_applied` イベント、オブジェクト形の `subagent` ソースマーカー）。親自身の設定変更がリプレイに現れると境界が早すぎる位置に落ち、現行の文字列形ソースマーカーはまったく認識されず、リプレイされた親履歴が丸ごとインポートされていました。新パーサーは明示的な親識別子だけを信頼します——子の `session_meta` の `forked_from_id` または `source.subagent.thread_spawn.parent_thread_id`。両者が矛盾する場合はファイルを保留します。スレッドの識別は rollout ファイル名の UUID に固定し、親 rollout 自身の fork 前 token カウント系列を読み込み、トークン署名の照合で子のリプレイ済みプレフィックスを取り除きます。リプレイイベントは累積ベースラインの復元にのみ使われ、行として挿入されることはありません。リプレイ履歴を持たないサブエージェントログは実使用量として計上されるようになり、実際のサブエージェント消費がリプレイ疑いとしてスキップされる逆方向の計上漏れも同時に修正しました。（[#5335](https://github.com/farion1231/cc-switch/issues/5335)、[#5433](https://github.com/farion1231/cc-switch/issues/5433)、[#5381](https://github.com/farion1231/cc-switch/issues/5381)）

#### プロキシ使用量記録を冪等に：レスポンス由来の安定キー

終端の使用量イベントにメッセージ id がない場合（ローカルプロキシ経由の Codex `/responses` トラフィックでは通常）、重複排除キーはランダム UUID にフォールバックしていました——同じ上流レスポンスの再試行 / リプレイのたびに新しいキーが作られ、`INSERT OR REPLACE` が毎回新しい行を積み上げます。ある報告者のデータベースには同じ使用量の組み合わせが 2,078 回入っていました。パーサーはキーをレスポンスのエンベロープ自体から取るようになりました——Codex `response.completed` イベントの `response.id`（`response.created` の id は破棄）、Chat Completions の `chatcmpl` id、Gemini の `responseId`——スコープは `session:{app_type}:{provider_id}:{id}`。failover で同じレスポンスが別プロバイダーに再生された場合もプロバイダーごとに 1 回ずつ課金され、プロバイダー間で衝突しません（Claude は裸の `session:{id}` 形を維持し、プロキシ行はセッションログのインポートと収束し続けます）。エンベロープ id がまったくない場合のフォールバックは、ランダム UUID ではなくレスポンスの使用量セマンティクスに対する決定的 SHA-256 です——同一のリプレイが同じキーに衝突しなければ重複排除は成立しません。最終的なデータベース書き込みも、無条件の REPLACE から重複排除ウィンドウ内の「存在しなければ挿入」に変わりました。（[#5496](https://github.com/farion1231/cc-switch/issues/5496)）

#### 大量セッションインポート中に使用量ページが固まらない

大きなインポートの実行中に使用量ページを開くと、UI 全体が固まることがありました。行を挿入するたびに更新通知が飛び、通知のたびにフロントエンドが約 10 個の使用量クエリをすべて再実行し、それらのクエリが、数十 MB の rollout ファイルを 1 行ずつ解析中のインポーターと唯一のデータベース接続を奪い合う——重複で膨張したデータベースでは三者が互いに増幅し合っていました。セッション同期は 1 パス完了ごとに 1 回だけ通知するようになり、すべてのセッションインポーターはシングルフライトロックの後ろで直列化され（手動の「今すぐ同期」は実行中のパスと競争せず、後ろに並びます）、ブロッキングな解析処理は専用のブロッキングスレッドへ移されて UI コマンドを駆動する非同期ランタイムを飢えさせなくなり、60 秒間隔のバックグラウンド実行は取りこぼし分をまとめて実行せずスキップします。

#### codex 0.144.5+ が CC Switch 生成のモデルカタログで起動不能にならない

codex ≥ 0.144.5 は外部モデルカタログを厳格に解析し、エントリに `supports_reasoning_summaries` がないとファイル全体を拒否します——Codex CLI もデスクトップアプリも起動できず、生成カタログを削除しても、プロバイダーを保存するたびに同じ形で再生成されるため解決しませんでした。根本原因は、CC Switch がカタログのテンプレートをマシン共有の `models_cache.json` から複製していることです。そのフィールド構成は最後に書き込んだ codex プロセス次第で、共存する旧版 codex が新パーサー必須のフィールドを持たない形でキャッシュを書き換え続けていました。生成カタログは、同梱の静的テンプレートからパーサー必須フィールドを補完するようになりました。補完は欠けている場合のみで（動的な値が常に優先）、「欠落 = パーサー既定値」のセマンティクスを保つべきオプションの能力フィールドは意図的に補完しません。

#### Windows：プロバイダー切り替えでコンソールが一瞬表示されず、固まらない

Windows でプロバイダーを切り替えたりテイクオーバーを切り替えたりすると、コンソールウィンドウが一瞬表示され、UI が最大約 2 秒固まっていました。原因は 3 つ、修正も 3 つです。`codex debug models --bundled` プローブは `cmd.exe` 経由で `codex.cmd` を起動しますが、GUI サブシステムのアプリではこれが独自のコンソールを生成します——子プロセスは `CREATE_NO_WINDOW` で作成するようにしました。モデルカタログのテンプレートは切り替えのたびに再生成されていました——初回の成功ロード後にプロセス全体でキャッシュし（失敗は再試行可能のままなので、初回プローブの失敗がキャッシュを汚しません）、Codex CLI の起動はアプリ実行ごとに最大 1 回になりました。`switch_provider` はメインスレッド上の同期コマンドでした——非同期化して実処理をブロッキングスレッドに移し、アプリ別の切り替えロックによる直列化は維持しています。フリーズ修正は全プラットフォームに効き、コンソール表示の修正は Windows 固有です。

#### tool schema が null / 欠落 / union 型でも厳格上流に拒否されない

Codex の組み込みツール（`codex_app__automation_update` など）は `parameters: null`（または `type: null`）を宣言しますが、DeepSeek のような厳格な OpenAI 互換上流はリクエスト全体を 400 で拒否し、プロキシ経由のツール利用セッションが死んでいました。Responses→Chat ブリッジはすべてのツールの parameters を `type:"object"` schema に正規化します。null または欠落（ネスト形の欠落を含む）は `{"type":"object","properties":{}}` に、object 以外の `type`（`type: null` を含む）はその場で `"object"` に修正、トップレベルの `oneOf` union schema にはルートの `type:"object"` を追加して分岐はそのまま保持します。同じ object 型の保証を Codex→Anthropic ツール経路の `input_schema` にも拡張しました。既存の `properties` / `required` を捨てることはありません。（[#4706](https://github.com/farion1231/cc-switch/pull/4706)、[#5315](https://github.com/farion1231/cc-switch/pull/5315)、#4705・#4783 を修正）

#### 推論モデルがマルチターンの Codex Chat 会話で思考を失わない

推論モデル（kimi-k2-thinking など）をプロキシの Responses→Chat ブリッジで使うと、マルチターン履歴が思考を壊していました。各ターンの `reasoning` 項目が**前の**アシスタントメッセージの末尾に貼り付けられ、直後のアシスタントターンに `reasoning_content` がなくなる——モデルが会話の途中で目に見えて壊れていました。Responses のセマンティクスでは reasoning は属するメッセージの**前**に置かれます。ブリッジは reasoning を、その後に続くアシスタントメッセージまたはツール呼び出しへ前方アタッチするようになりました。本物の末尾 reasoning だけが、確定した末尾（入力の終端、またはユーザーメッセージのようなターン境界——以前はここで静かに破棄されていました）で後方アタッチされ、既に埋め込まれた reasoning があれば追記します。保留中の reasoning は境界で必ず消費されるため、ユーザーターンを越えて後のアシスタントメッセージへ漏れることはありません。（[#5508](https://github.com/farion1231/cc-switch/pull/5508)）

#### ストリーミング並列ツール呼び出しの ID と順序を保持

Chat→Responses ストリーミングブリッジの 2 つのバグが、チャンクをまたいで識別子が分割される上流からの並列ツール呼び出しを壊していました。空の `id` を持つ継続デルタが本物の `call_id` を上書きし（Codex クライアントは `call_id:""` を見てツール結果を呼び出しに対応付けられません）、ツール呼び出しは個別に準備でき次第送出されていたため、名前が先に届いた後方インデックスが前方インデックスを追い越し、並列呼び出しの順序が入れ替わっていました。空の id は無視されるようになり、送出は連続インデックスゲートを通って Chat の `index` 順で厳密に解放され、まだ識別されていない前方インデックスを待ちます。ストリーム途中で偽の call id を合成することはありません（ストリーム終端の最終手段としてのみ。そこでも名前のない呼び出しは防御的にスキップし、疎なインデックスはそのまま送出します）。（[#5310](https://github.com/farion1231/cc-switch/pull/5310)）

#### 管理下 OAuth プロバイダーを確実に「ローカルルーティング必要」と表示

「ルーティング必要」バッジと切り替え時の警告は、プロバイダーの API 形式から導出されていました。管理下 OAuth プロバイダー（Copilot、Codex OAuth、xAI）にとってこれは誤ったシグナルです——認証情報は上流形式に関係なくプロキシが注入するため、ネイティブ形式の管理下プロバイダーは警告を受けず、テイクオーバーなしで静かに失敗していました。ルーティングの要否は単一の共有述語で決まるようになりました。公式プロバイダーは決してルーティングを必要とせず、管理下 OAuth プロバイダーは常に必要とし、形式ベースのルールは残りのケースにのみ適用されます。切り替え時のゲートもアプリごとに正しい準備状態を確認します。ほとんどのアプリはアプリ別テイクオーバー状態（旧ゲートはグローバルなプロキシ実行フラグだけを見ており、「プロキシは動いているが当該アプリはテイクオーバーされていない」を見逃していました）、Claude Desktop は引き続きプロキシプロセス自体を監視します——バックエンドのテイクオーバー状態に Claude Desktop のフィールドがないため、一律のアプリ別ゲートでは Desktop が永遠に警告を出し続けます。Claude Desktop のプロバイダーフォームは、xAI だけでなくすべての管理下 OAuth 型でプロキシモードを強制し、モデルマッピングトグルをロックします。4 言語同期。

#### Node が nvm / fnm / mise にある場合でもツール更新が動く

アンカー付き npm の更新・修復コマンドは npm を絶対パスで呼び出しますが、npm のランチャーは `#!/usr/bin/env node` shebang で PATH から `node` を解決します——GUI 起動のアプリはシステム PATH しか継承せず、バージョンマネージャーのディレクトリを含まないため、nvm / fnm / mise でインストールしたツールの更新は静かに失敗していました。すべてのアンカー付き npm 呼び出しは、npm 自身の隣にある `bin` ディレクトリを PATH の先頭に追加するようになり、npm とその shebang が同じ Node インストールを解決します。Codex の自己修復（アンインストール + 再インストール）経路もカバーしています。

#### 削除した既定 Skill リポジトリが復活しない

既定の Skill リポジトリは、起動のたびに「欠けている既定を補充」する処理で再シードされ、削除した既定リポジトリが次回起動時に静かに戻っていました。シードはデータベースごとに 1 回だけになり、設定フラグで記録されます。アップグレード時に既にリポジトリを持つデータベースは再シードなしでフラグが立つため、既存の選択には触れません。（[#5356](https://github.com/farion1231/cc-switch/pull/5356)）

#### トレイの初回言語がシステムロケールに従う

設定でまだ言語を選んでいない場合、トレイメニューは簡体字中国語に固定されていました——英語 / 日本語 / 繁体字中国語のシステムでは、メイン UI は正しく OS ロケールに従うのにトレイだけが食い違い、ユーザーが一度言語を切り替えるまで続いていました。トレイはフロントエンドと同じ優先順位で OS ロケールから初回言語を導出するようになりました（`zh-TW` / `zh-HK` / `zh-Hant` → 繁体字中国語を含む）。明示的に選んだ言語が常に優先され、ロケールを読めない場合は従来どおり中国語へフォールバックします。（[#4355](https://github.com/farion1231/cc-switch/pull/4355)）

#### インポート失敗時に実際のエラーを表示しリストを更新

「live 設定からインポート」が失敗するたびに空のエラートーストが出ていました。Tauri の `invoke` はバックエンドのエラー**文字列**で reject するのに、ハンドラーがその上の `.message` を読んでいたためです。バックエンドの実際のメッセージを表示するようになり（ローカライズされた汎用フォールバック付き）、失敗時にもプロバイダーリストを更新するため、エラー前にコミットされた副作用がすぐ見えます。

#### OpenClaw プリセットのモデルコストを公式表示価格に修正

OpenClaw プリセットの 15 エントリが、誤った単位や未換算の通貨でコスト値を持っていました——`cost` フィールドは 100 万 token あたりの USD ですが、たとえば `glm-5.1` は `0.001/0.001`（約 1000 分の 1 に過小評価され、使用量のコストがほぼ 0 と表示）、`deepseek-v4-pro` は未換算の人民元値（過大評価）でした。全エントリを $/M の公式表示価格に修正。サブスクリプションプランや無料 tier の endpoint も意図的に表示価格を示し、プランユーザーが自分の使用量の標準価値を見られるようにしています。今後プリセットから作成するプロバイダーには修正値が入り、作成済みのプロバイダーは作成時の設定を保持します。

#### UI の小さな修正

- **AiHubMix アイコン**：Codex アプリの AiHubMix プリセットだけがブランドアイコンのフィールドを欠き、汎用アイコンで表示されていました。他のアプリと揃いました。
- **欠落していた 2 つのロケールキーを補完**：Codex の「Anthropic Messages 形式のためルーティングが必要」トーストの理由部分が、ローカライズ済みの文の中で中国語のまま表示されていました（`proxyReasonAnthropicMessages` がどの言語ファイルにも存在しなかったため）。プロバイダーフォームの key 状態読み込みラベルも 4 月からハードコードの既定値のみでした。両方とも zh / en / ja / zh-TW に揃いました。

---

### ドキュメント

#### Codex ↔ Claude 双方向ルーティングガイド

「Codex クライアントで Claude モデルを使う」「Claude Code クライアントで Responses プロバイダーを使う」の両方向が、2 つの新ガイドで揃いました：

- **[Codex で Claude モデルを使う](/ja/tutorials/codex-claude-routing-guide)**（中 / 英 / 日 3 言語、スクリーンショット付き）：v3.17.0 のネイティブ Anthropic Messages 上流と組み合わせ、Claude 系の `/v1/messages` ゲートウェイへ Codex を接続します。v3.17.0 のリリースノートからもリンクされています。
- **[Claude Code で GPT モデルを使う](/ja/tutorials/claude-codex-routing-guide)**（中 / 英 / 日 3 言語、スクリーンショット付き）：Responses を話すプロバイダー（ゲートウェイの API key、または ChatGPT サブスクリプションの Codex サービス）で Claude Code を動かします——Claude Code は常にローカルの `/v1/messages` ルートへ Anthropic Messages を話し、プロキシが各リクエストを上流の Responses プロトコルへ変換します。

#### README のスポンサー欄を更新

SubRouter が 4 言語 README のスポンサー表に加わりました。ピン留めの Kimi スポンサー文言は K3 に更新され、バナーは Moonshot CDN から配信されます。RunAPI の特典文言も更新し、スポンサー行の順序をアプリ内プリセット順に揃えました。

---

### アップグレード時の注意

#### データベース自動移行と Codex 使用量の一回限りの再構築

v3.17.0 からのアップグレードでは、3 つの schema 移行（v13 → v16）が連続実行されます。v14 は Grok Build を受け入れるために `proxy_config` テーブルを再構築（既存のアプリ別プロキシ設定はすべて引き継ぎ、`grokbuild` 行を追加）。v15 は MCP サーバーテーブルと Skills テーブルに Grok Build 有効化列を追加。v16 は一回限りの Codex 使用量自動再構築をトリガーします——データベースをまず `backups/` 配下へバックアップし、`codex_session` データとカーソルをリセットし、その後通常の起動時同期が修正済みパーサーですべてを再インポートします。一般的なデータ量なら数秒。実測で最も重いデータセット（rollout ファイル 1,801 個 / 1.5 GB）は約 65 秒でした。以後の起動は従来どおり増分です。旧バージョンへ戻す可能性がある場合は、先に `~/.cc-switch/cc-switch.db` を自分でバックアップしてください。

**初回起動時の注意**：履歴の修復は**段階的に**完了します——再構築は起動時同期と共にバックグラウンドで進み、その間、使用量ダッシュボードの Codex 履歴の数字はいったんゼロになり、その後少しずつ埋め戻されます。これは想定どおりの動作で、データ損失ではありません。再構築後の合計は通常、アップグレード前より**小さく**なります。二重計上で膨らんでいた分が絞り出され、残ったものが実際の使用量です。

#### 再構築の境界

- 再構築は rollout JSONL ファイルから使用量を再計算するため、**ソースログが既に削除された履歴は復元できません**。
- 親 rollout が欠けている fork ファイルは、推測でインポートせず保留として報告されます。親ログを復元してから「Codex 使用量を再構築」を実行すると取り込めます。
- 過去のプロキシソースの重複行は恒久的に残ります——移行が再構築するのはセッションソースのデータだけで、過去のプロキシ膨張を掃除する処理は存在しません。冪等ロガーが保証するのは、今後新しい重複が生まれないことだけです。

#### 古いログファイルは遡って洗浄されません

本リリースから診断ログは起動時に消去されず、再起動をまたいで保持されます（ローテーション済みランタイムログ最大約 100 MB、クラッシュログ約 15 MB）。**旧バージョンが書き込んだログファイルは遡って洗浄されず**、API key、トークン、認証情報付き URL を含む可能性があります——公開の場で共有する前に、アップグレード前のログを確認してください。

#### Grok Build のインストールは公式インストーラースクリプトを使用

Grok Build のインストール・再インストールは xAI 公式インストーラーを優先し、インストール時に `x.ai/cli/install.sh`（Windows では `install.ps1`）を外部取得します。npm はフォールバックです。既存の npm インストールは引き続き npm 経由で更新されます。

#### 内蔵価格の行を自動追加

新しい価格行（`grok-4.5`、`kimi-k3`、`k3`）は次回起動時に「存在しなければ挿入」で自動追加されます。ユーザーが編集した価格行が上書きされることはありません。

---

### リスク通知

#### xAI Grok OAuth サインイン（本リリース新規——必ずお読みください）

本リリースの xAI Grok OAuth 連携は、**公式 Grok CLI 用に登録された公開 OAuth クライアント識別情報とスコープを再利用します**（`client_id b1a00492-073a-47ea-816f-4c329264a828`、scope に `grok-cli:access` を含む）。CC Switch 自身が登録したアプリケーション識別情報ではありません。xAI がこの利用方法を認めない可能性があり、**アカウントの制限や停止につながる恐れがあります——自己責任でご利用ください**。この機能は完全にオプトインです。xAI プロバイダーを追加しなければ、何も変わりません。初回ログイン時に `~/.cc-switch/xai_oauth_auth.json` を作成し（refresh token のみ保存、Unix ではパーミッション `0600`、access token はメモリのみ）、設定済みのアウトバウンドプロキシ経由で `auth.x.ai` と `api.x.ai` へ接続します。ローカルのコールバックポートはありません。

#### 引き続き適用されるリバースプロキシ系の注意

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**サードパーティプロバイダーのルーティング**：CC Switch ローカルプロキシで Codex、Claude Desktop、Grok Build のリクエストを変換してサードパーティプロバイダーへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダーごとに異なります。利用前に対象プロバイダーの利用規約を確認してください。

上記機能を有効化したユーザーは、関連するリスクを自ら負うものとします。CC Switch は、これらの機能の利用によって発生したアカウント制限、警告、サービス停止について責任を負いません。

---

### 謝辞

v3.18.0 で機能と修正を届けてくださった以下のコントリビューターに感謝します：

- [#5453](https://github.com/farion1231/cc-switch/pull/5453)：Grok Build の第一級サポート（8 番目の管理対象アプリの中核実装）、@YUZHEthefool に感謝。
- [#5508](https://github.com/farion1231/cc-switch/pull/5508)：Responses→Chat ブリッジの reasoning 前方アタッチ、@ka79376046 に感謝。
- [#5310](https://github.com/farion1231/cc-switch/pull/5310)：ストリーミング並列ツール呼び出しの ID と順序の保持、@SaladDay に感謝。
- [#5315](https://github.com/farion1231/cc-switch/pull/5315)：Codex ツール parameters の object schema への正規化、@Komikawayi に感謝。
- [#4706](https://github.com/farion1231/cc-switch/pull/4706)：厳格な OpenAI 互換プロバイダー向けのツール型正規化、@Ryan2128 に感謝。
- [#5356](https://github.com/farion1231/cc-switch/pull/5356)：削除した既定 Skill リポジトリの復活防止、@allenxu09 に感謝。
- [#4355](https://github.com/farion1231/cc-switch/pull/4355)：トレイ初回言語のシステムロケール追従、@LaiYueTing に感謝。
- [#5138](https://github.com/farion1231/cc-switch/pull/5138)：バックエンド CI の Linux / Windows / macOS 3 プラットフォーム展開、@zayokami に感謝。

Codex 使用量の異常、新しい codex の起動失敗、ツール呼び出しの問題を報告してくださったすべてのユーザーにも感謝します。本リリースの最も重要な修正は、こうした実際の利用場面からの再現情報をもとにしています。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードしてください。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                         |
| ---------------------------------------- | -------------------------------------------- |
| `CC-Switch-v3.18.0-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー |
| `CC-Switch-v3.18.0-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます   |

Windows ARM64 デバイスでは、ファイル名に `arm64` が含まれる対応する成果物を選択してください。

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.18.0-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.18.0-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.18.0-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名のアーキテクチャ識別子を、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.18.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.18.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を利用                              |
| その他 / 不明な場合                     | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

## [3.17.0] - 2026-07-13

> 本リリースでは、長らく待ち望まれていた**「プロジェクト」のワンクリック切り替え**を追加しました。現在のプロバイダー、MCP、Skills、メモリファイルを名前付きスナップショットとしてまとめて保存し、タイトルバーやトレイから別の構成へ一括で切り替えられます。切り替え時には、離れる側のプロジェクトの現在状態も自動保存されます。Codex 側も大きく進化しました。**公式 ChatGPT サブスクリプションアカウントもローカルプロキシ経由でルーティング**できるようになり、サードパーティプロバイダーと同じルーティング・使用量統計を利用できます。GPT-5.6 ファミリーのコンテキストウィンドウと Sol / Terra / Luna の 3 段階価格にも対応しました。さらに、ネイティブ Anthropic Messages 上流形式を追加——勤務先で Claude Code クライアントは禁止されていても Claude API は禁止されていませんか？これで **Codex の中から Claude 系モデルを直接利用できます**。このほか、上流エラーが「空の応答」になる問題、キャッシュ書き込み token の二重課金、削除した MCP サーバーの復活、Kimi For Coding の 256K ウィンドウが実際には効いていなかった問題など、多数の正確性の問題を修正しました。

### 利用ガイド

本リリースの新機能は、主にホーム画面上部のプロジェクト切り替え、Codex プロバイダーフォーム、使用量ダッシュボードにあります。以下のドキュメントもあわせてご覧ください：

- **[Codex で Claude を使う（ローカルルーティングガイド）](/ja/tutorials/codex-claude-routing-guide)**：本リリースの「ネイティブ Anthropic Messages 上流」に対応した新しいステップバイステップガイドです。Codex プロバイダーの上流形式を `anthropic` にして、`/v1/messages` のみを提供する Claude 系ゲートウェイへ接続し、Codex の中で Claude 系モデルを使う手順を説明します。
- **[Codex で Kimi を使う（ローカルルーティングガイド）](/ja/tutorials/codex-kimi-routing-guide)**：新しい Codex CLI は OpenAI Responses 形式を使いますが、Kimi Open Platform と Kimi For Coding は Chat Completions endpoint を提供するため、直接接続すると通常は 404 になります。このガイドでは、内蔵の `Kimi` / `Kimi For Coding` プリセットとローカルルーティングを使ったプロトコル変換を説明します。
- **[Codex の公式ログインを保持する](/ja/tutorials/codex-official-auth-preservation-guide)**：サードパーティプロバイダーへ切り替える際に、CC Switch が公式 ChatGPT ログインをどう保持するかを説明します。本リリースではさらに、公式アカウント自体をプロキシ経由でルーティングできるようになりました。
- **[使用量統計](/ja/docs?section=proxy&item=usage)**：使用量ダッシュボードのデータソースと集計方法を確認できます。本リリースではキャッシュ書き込み課金を修正し、Codex サブエージェントの使用量を補完し、GPT-5.6 と Hunyuan Hy3 の価格を追加しました。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

CC Switch v3.17.0 は v3.16.5 に続く大型機能リリースです。中心となるのは**「プロジェクト」**です。Claude Code / Claude Desktop / Codex の現在のプロバイダー、MCP、Skills、メモリファイルを名前付きスナップショットとして保存できます。たとえば、プログラミング用ディレクトリには「開発」、文章作成やイラスト用ディレクトリには「イラスト」という構成を用意し、ホーム上部またはトレイの「プロジェクト」サブメニューからワンクリックで一括切り替えできます。切り替える前には、離れるプロジェクトの現在状態が自動で書き戻されるため、各プロジェクトには最後に離れた時点の構成が常に保持されます。

もう一つの柱は Codex です。**ChatGPT サブスクリプションでログインした公式アカウントもローカルプロキシでルーティング**できるようになりました。API key は不要で、Codex 自身のログイン情報をそのまま転送し、公式ログインを上書きしません。クライアント識別情報も修正され、`gpt-5.6-luna` など最新のサブスクリプションモデルが誤って 404 になる問題を解消しました。GPT-5.6 の 372K コンテキスト注入、Sol / Terra / Luna の 3 段階価格（キャッシュ書き込みは 1.25 倍）、プリセットの既定モデルも同時に対応しています。さらに Codex の上流形式にネイティブ Anthropic Messages を追加しました。これは、**Claude Code クライアントは禁止していても Claude API は禁止していない企業が多い**という現実的な利用場面を想定したものです。Codex を Claude API、または `/v1/messages` のみを提供するゲートウェイへ接続し、Codex の中で Claude 系モデルを使えます。

正確性についても、3 つの領域を集中的に改善しました。**プロキシ変換**では、HTTP 2xx 内の上流エラーを空の応答に変換せず failover へ渡し、Responses↔Anthropic 間で reasoning、ツール結果、system role を保持し、プロンプトキャッシュのブレークポイントを強化しました。**使用量と課金**では、キャッシュ書き込み token が入力料金とキャッシュ作成料金の両方で計上されていた問題を修正し、ネットワークの一時障害で使用量キャッシュが壊れないようにしました。**Codex `config.toml`** では、削除した MCP サーバーの復活を防ぎ、解析不能なファイルを同期時に消去しないよう fail-closed にし、共通設定のマージでコメントやキー順序を維持するようにしました。Kimi For Coding の 256K ウィンドウ、Codex サブエージェントと無料プランの使用量表示、Zhipu チームプランのクォータ照会、OpenCode フォームの強化も含まれます。

**リリース日**: 2026-07-13

**Stats**: 69 commits | 172 files changed | +21,067 / -2,464 lines

---

### ハイライト

- **「プロジェクト」をワンクリック切り替え**：プロバイダー、MCP、Skills、メモリファイルをまとめて名前付きスナップショットとして保存できます（たとえばプログラミング用と、文章作成・イラスト用）。ホーム上部またはトレイから一括切り替えでき、離れるプロジェクトの現在状態は自動保存されます。Claude Code、Claude Desktop、Codex の各スコープは互いに干渉しません。
- **Codex の公式アカウントもプロキシルーティング可能に**：ChatGPT サブスクリプションでログインした Codex セッションをローカルプロキシ経由で扱い、サードパーティプロバイダーと同じルーティング・使用量統計を利用できます。公式ログイン情報は保存も上書きもしません。
- **GPT-5.6 に全面対応**：Claude Code の Codex テイクオーバー時に 372K コンテキストを注入し、Sol / Terra / Luna の価格（キャッシュ書き込みは入力価格の 1.25 倍）を追加。プリセットも GPT-5.6 ファミリーへ更新し、クライアント識別修正で `gpt-5.6-luna` の誤った 404 を解消しました。
- **Codex で Claude 系モデルを使用（ネイティブ Anthropic Messages 上流）**：Claude Code クライアントは禁止されていても Claude API は禁止されていない企業環境で、Codex の上流形式を `anthropic` に設定すれば Claude API または `/v1/messages` ゲートウェイへ接続できます。ローカルプロキシが Responses↔Anthropic を双方向変換します。
- **プロキシ変換の正確性を改善**：上流エラーを空の応答にせず failover へ渡し、reasoning / ツール結果 / system role を保持。キャッシュ書き込みの二重課金も修正しました。
- **Codex `config.toml` を堅牢化**：削除済み MCP サーバーの復活を防ぎ、解析エラー時にファイルを消去せず、共通設定マージでコメントとキー順序を保持します。
- **Kimi For Coding の 256K が実際に有効に**：以前の 262144 設定は Claude Code の 200K 上限に抑えられていました。本リリースでモデル別名とウィンドウ設定を補完します。既存プロバイダーはプリセットを適用し直してください。

---

### 追加機能

#### 「プロジェクト」：構成一式を保存してワンクリック切り替え

本リリースの中心機能です。現在のプロバイダー、MCP、Skills、メモリファイルを名前付き「プロジェクト」として保存し、ホーム上部のプロジェクト切り替えまたはトレイの「プロジェクト」サブメニューから一括で切り替えられます。項目ごとに手作業で切り替える必要はありません。

典型的な例を挙げます。あるディレクトリではプログラミングを行い、別のディレクトリでは文章を書いたりイラストを作ったりするとします。プログラミングには専用のプロバイダー、ファイルシステム / GitHub MCP、コードレビュー Skills、開発ルールを書いたメモリファイルが必要です。一方、文章作成やイラストでは別のプロバイダー、別の MCP、まったく異なるプロンプトを使います。以前は作業を移るたびに、プロバイダーを変え、MCP と Skills を一つずつ切り替え、メモリファイルも変更する必要がありました。今後は 2 つの構成を「開発」と「イラスト」というプロジェクトに保存し、作業ディレクトリを変えるときに **CC Switch で一度クリックするだけ**で構成一式を切り替えられます。ディレクトリに応じて自動切り替えする機能ではなく、ユーザーが明示的に選ぶ仕組みです。

設計上のポイント：

- **プロジェクトは共有、切り替えはスコープ別**：同じプロジェクトでも Claude Code / Claude Desktop / Codex はそれぞれ独立した現在位置とスナップショットを持ちます。Codex タブで切り替えても Claude の設定には触れません。
- **切り替え時に自動保存**：新しいプロジェクトへ移る前に、離れるプロジェクトの現在状態をそのスコープへ自動で書き戻します。このため手動の「現在状態で更新」ボタンは不要です。
- **適用はベストエフォート**：既存の切り替え処理を再利用し、プロバイダー、MCP / Skills の差分、メモリファイルの順に適用します。削除済み項目への参照は警告してスキップし、全体をロールバックしません。
- **プロキシテイクオーバーを自動解除**：スナップショットを適用する前に対象スコープのテイクオーバーを無効化し、ルーティング状態との競合を避けます。

プロジェクトを使わない場合は、「設定 → ホームページ表示」の「プロジェクト切り替えを表示」をオフにできます。ホームの入口だけが非表示になり、トレイのサブメニューやプロジェクトデータはそのまま利用できます。新しい `profiles` テーブルへのデータベース移行は自動です。

#### Codex 公式 ChatGPT アカウントのプロキシルーティング

ChatGPT サブスクリプション（OAuth または API-key ログイン）で使う Codex セッションを、CC Switch のローカルプロキシ経由でルーティングできるようになりました。サードパーティプロバイダーと同じルーティング、形式変換、使用量統計を利用できます。プロバイダーパネルまたはトレイで内蔵の「OpenAI Official」を選択してください。削除済みの場合は、プロバイダー追加時に自動復元されます。

実装では**認証情報を保存しない**ことを重視しています。`auth.json` にダミーの API key を書かず、ローカルプロキシを指す専用 `model_provider` を `config.toml` へ投影します。Codex 自身の ChatGPT Authorization header をプロキシが公式 endpoint へそのまま転送し、`codex-official` 行の認証情報は常に空です。テイクオーバー時も OAuth / API-key 情報をバックアップへ保持します。公式 endpoint の 401 / 403 は再試行不能として扱い、failover が別アカウントへ会話を移したり circuit breaker を汚したりしません。「切り替え時に Codex 公式ログインを保持」設定は、今後、ルーティングを使わないサードパーティへの直接切り替えだけを制御します。

#### GPT-5.6：コンテキスト、プリセット、3 段階価格

- **372K コンテキスト注入**：Claude Code を ChatGPT Codex（Codex OAuth）へルーティングすると、`CLAUDE_CODE_MAX_CONTEXT_TOKENS` と `CLAUDE_CODE_AUTO_COMPACT_WINDOW` を 372000 で注入します。全設定モデルが GPT-5.6 ファミリーの場合だけ適用し、GPT-5.5 や混在マッピングには適用しません。ユーザーの明示設定が常に優先され、切り替え後に既定値が保存設定へ固着しないよう逆変換で除去します。
- **プリセット更新**：Claude Code / Claude Desktop の Codex OAuth プリセットを GPT-5.6 ファミリーへ更新（haiku → `gpt-5.6-luna`、main / sonnet / opus → `gpt-5.6`）。Codex `config.toml` テンプレートも更新しました。
- **Sol / Terra / Luna 価格**：100 万 token あたりの入力 / 出力 / キャッシュ読み取りを、Sol 5 / 30 / 0.50、Terra 2.50 / 15 / 0.25、Luna 1 / 6 / 0.10 USD で登録。GPT-5.6 のキャッシュ書き込みは入力の 1.25 倍（6.25 / 3.125 / 1.25）で、既存データベースの誤ったゼロ値も安全に修復します。

#### Codex で Claude 系モデルを使う：ネイティブ Anthropic Messages 上流

この機能は、**Claude Code クライアントを禁止していても Claude API は禁止していない企業が多い**という現実的な要望から生まれました。モデルは利用できるのに、許可されたクライアントがない——その空白を Codex で埋められます。Codex プロバイダーの上流形式で `anthropic` を選ぶと、Claude API またはネイティブ Anthropic Messages（`/v1/messages`）のみを提供するゲートウェイへ接続できます。ローカルプロキシが Responses↔Anthropic のリクエスト、応答、ストリームを双方向変換するため、Codex の操作感のまま Claude 系モデルとの対話やツール利用が可能です。

フォームには、認証フィールド選択（既定の `ANTHROPIC_AUTH_TOKEN` は `Authorization: Bearer`、`ANTHROPIC_API_KEY` は `x-api-key`）、任意の Claude Code クライアント偽装（既定オフ）、プロバイダー別 `maxOutputTokens` を追加しました。変換ブリッジは system、tools、history に標準 5 分の `cache_control` を注入し、`[1m]` 長コンテキストマーカーと beta header に対応します。途中で切れたストリームは成功として偽装せず、未完了 / 失敗として報告します。（[#5071](https://github.com/farion1231/cc-switch/pull/5071)）

#### Codex プロバイダーフォームに「既定モデル」欄を追加

`config.toml` トップレベルの `model` をフォームから編集できます。新モデル（例：`gpt-5.6`）が公開されたとき、プリセット更新を待たずに既存プロバイダーを切り替えられます。TOML エディターと双方向同期し、モデルマッピングと `/models` endpoint の候補を表示します。明示値はマッピング先頭行より常に優先され、remote の model id を書き込む際は TOML エスケープと制御文字除去を行います。

#### Codex でも切り替え時に共通設定を自動同期

v3.16.5 で Claude に追加した live 設定から共通設定への自動書き戻しを Codex にも拡張しました。共通設定を有効にした Codex プロバイダーから離れるとき、live `config.toml` の共有可能な部分を再抽出し、次のプロバイダーへ渡します。`model` / `model_provider` / `base_url` / `wire_api`、`[model_providers]`、MCP 投影、API key、モデルカタログ、CC Switch が注入した `web_search` は除外されるため、プロバイダー固有情報や秘密情報は共有されません。失敗は警告のみで切り替えを妨げません。

#### Claude サブエージェントモデル設定

Claude プロバイダーフォームに「サブエージェント」モデル行を追加し、`CLAUDE_CODE_SUBAGENT_MODEL` を設定できるようにしました。サブエージェントを安価または高速なモデルへ固定でき、`[1M]` マーカーにも対応します。プロキシテイクオーバーとモデルマッパーもこの設定を認識し、共通設定からは除外されるため他プロバイダーへ漏れません。（[#4830](https://github.com/farion1231/cc-switch/pull/4830)）

#### フォールバックモデルにも 1M チェックボックス

Claude フォームのフォールバックモデル（`ANTHROPIC_MODEL`）に、Sonnet / Opus / Fable と同じ 1M チェックボックスを追加しました。チェックすると model id に `[1M]` が付き、解除すると除去されます。（[#5124](https://github.com/farion1231/cc-switch/pull/5124)、#3679 を修正）

#### Zhipu チームプランのクォータ照会

使用量スクリプトに「Zhipu GLM Team（智谱团队）」テンプレートを追加しました。API Key、組織 ID、プロジェクト ID を入力すると、`?type=2` と必要な request headers を使ってチームプランのクォータを照会します。3 項目のいずれかが欠けている場合は補完を案内します。（[#5128](https://github.com/farion1231/cc-switch/pull/5128)）

#### OpenCode フォーム：Headers とモデル別 Token 上限

OpenCode プロバイダーフォームに、`options.headers`（`HTTP-Referer` / `X-Title` など）と、モデル別の Context / Output token 上限（`model.limit.context` / `model.limit.output`）の編集 UI を追加しました。「Extra Options」は折りたたみ式になり、既存値があれば自動展開します。旧 draft prefix のため正当な `option-` で始まるキーが消える問題も修正しました。（[#2907](https://github.com/farion1231/cc-switch/pull/2907)）

#### Tencent Hunyuan Hy3 の価格

2026-07-06 公開の Hunyuan Hy3（256K context）に価格を追加し、使用量が $0 と表示されないようにしました。`hunyuan-hy3` と `hy3` の両方を登録しています。実際の Hy3 は入力長で段階課金されますが、現在の単一価格テーブルでは最安段階を使用するため、長コンテキストでは費用を過小評価する可能性があります。

---

### 変更

#### Codex Chat に `prompt_cache_key` を供給

Responses→Chat Completions 変換で、プロバイダーを考慮した `prompt_cache_key` を注入します。Kimi Coding と OpenAI 公式 endpoint は自動有効、Kimi プリセットは明示的に有効、未知の互換ゲートウェイは schema 400 を避けるため無効のままです。値はクライアントの明示値または実際の session ID だけを使い、リクエストごとのランダム UUID は生成しません。高度な設定で Auto / Enabled / Disabled を選べます。

#### Codex の画像対応を自動推定

生成した Codex モデルカタログは、CC Switch が確認済みの**完全一致 text-only リスト**にあるモデルだけを `["text"]` として宣言します。GPT、alias、新しい suffix、未知のモデルは `["text", "image"]` へ fail-open します。これにより GPT 系モデルが Codex IDE で「画像非対応」と誤表示される問題を解消しました。整流器の text-only preflight は代理側の本文処理だけを制御し、カタログ宣言には影響しません。

#### コンテキスト値をフォームではなくプリセットへ固定

`Codex`（ChatGPT / GPT-5.6）と `Kimi For Coding` の「Max Context Tokens」「Auto Compact Window」をフォームから外し、プリセット env に固定しました（Codex は 372000 / 372000、Kimi For Coding は 262144 / 262144）。遠隔実験でローカルの圧縮点が引き下げられないよう、2 つの env key 自体は意図的に残しています。必要な場合はプロバイダーの JSON エディターから直接編集できます。

#### プロバイダー接続確認を簡素化

古いプロバイダー別 `testConfig`（timeout、retry、degraded latency）を削除し、軽量 `base_url` probe はグローバル設定だけを使うようにしました。自動 failover は引き続き独立した proxy timeout と circuit breaker 設定で動作します。「model test」関連の UI / API 名も「connectivity check」へ統一しました。

#### Universal Provider を追加後すぐ live 設定へ同期

複数アプリ向け Universal Provider を追加すると、DB 保存後に Claude / Codex / Gemini 等の live 設定へすぐ同期します。同期に失敗しても保存は取り消さず、非ブロッキング警告を表示します。（[#2811](https://github.com/farion1231/cc-switch/pull/2811)）

#### プリセット更新

- **LongCat-2.0**：Claude Code / Claude Desktop / Codex / Hermes / OpenClaw / OpenCode の既定モデルを廃止済みの名称から `LongCat-2.0` へ更新し、実際の 1M context を宣言しました。text-only モデルとして media sanitizer にも追加し、画像は上流で 400 になる前に非対応マーカーへ置換します。（[#4838](https://github.com/farion1231/cc-switch/pull/4838)）
- **SudoCode**：旧 `sudocode.us` プリセットを新しいスポンサー SudoCode（`sudocode.chat`）へ置き換え、6 クライアントをカバーします。Codex / OpenCode / OpenClaw / Hermes の既定は `gpt-5.6-sol` です。
- **火山 / Doubao / BytePlus**：v3.16.5 で製品ページへ変更した `websiteUrl` を、帰属パラメータ付きのキャンペーン / 招待リンクへ戻しました。これは意図された設定です。
- **Code0.ai**：招待リンクを新しい agent 登録 URL へ更新。API endpoint は変更していません。
- **重複した OpenAI Compatible プリセットを削除**：OpenCode / OpenClaw では内蔵 `custom` フローが同じ初期設定を提供するため、重複エントリだけを削除しました。既存プロバイダーには影響しません。

---

### 修正

#### Codex OAuth のクライアント識別を修正し最新モデルの 404 を解消

公式 Codex OAuth をローカルプロキシで使うと、権限がある `gpt-5.6-luna` が `404 Model not found` になることがありました。ChatGPT Codex backend が `originator` + `version` の組み合わせで model cohort を選ぶ一方、CC Switch は `originator: cc-switch` かつ version なしで送っていたことが原因です。現在は実際の Codex CLI と同じ `originator: codex_cli_rs` + `version: 0.144.1` を送り、luna の最低バージョン要件を満たします。実 endpoint への A/B テストでも修正を確認しました。

#### Responses 上流エラーを空の応答にしない

Anthropic クライアントを Responses 上流へつなぐ際、HTTP 2xx body 内の `{status:"failed"}`、error envelope、出力前の `response.failed` SSE event が空の `end_turn` に変換されていました。現在は retry loop 内で実エラーとして検出し、failover が別プロバイダーを選べます。途中終了した stream は不完全または切断エラーとして報告し、`stream:true` を無視して JSON 全体を返す gateway にも対応します。不正なクライアント履歴は再試行不能エラーとして即座に返します。

#### Responses / Anthropic 間で reasoning・ツール結果・system role を保持

暗号化 reasoning を署名付き thinking block として往復し、公式 reasoning stream events、欠落 delta の tool arguments、`is_error`、画像、PDF / `input_file` を保持します。履歴中の `system` / `developer` message は user 発言へ降格せず Anthropic `system` へ移します。上流リクエストが成功した後に変換エラーとなった場合も使用量を記録します。

#### キャッシュ書き込み token の二重課金を修正

Codex / Gemini の `input_tokens` は cache read と cache write を含みますが、以前は read だけを差し引いたため、write token が入力料金と cache creation 料金の両方で計上されていました。現在は両方を差し引き、Chat↔Responses↔Anthropic の変換でも cache write 値を保持します。schema v13 の `input_token_semantics` により、既存行は旧方式、新規行は新方式で安全に計算します。

#### プロンプトキャッシュのブレークポイント注入を強化

ツール末尾、system 末尾、最新の cacheable message に加え、予算があれば古い user message にも anchor を追加します。長い tool-heavy 会話でも安定 prefix が Anthropic の 20-block lookback 内に残ります。呼び出し側が付けた breakpoint は削除・並べ替え・書き換えせず、4 個を超えている場合は警告して自動注入しません。注入 TTL は標準の 5 分です。

#### Kimi For Coding の 256K context を実際に有効化

`CLAUDE_CODE_AUTO_COMPACT_WINDOW=262144` だけでは、未知の非 Claude model を Claude Code が 200K とみなすため 200K に抑えられていました。本リリースは `CLAUDE_CODE_MAX_CONTEXT_TOKENS` を追加し、すべての model tier を `kimi-for-coding` alias へ明示的にルーティングします。既存プロバイダーには window 値を live 設定へ注入しますが、alias は新プリセットにのみ含まれるため、旧プリセット利用者は適用し直す必要があります。

#### 削除した Codex MCP サーバーが復活しないように

Codex live `config.toml` の `[mcp_servers]` は DB の投影ですが、切り替え時にプロバイダースナップショットへ保存されていたため、アプリで削除したサーバーが次回有効化時に復活していました。切り替え時に `[mcp_servers]` と旧 `[mcp.servers]` を保存設定から除去し、汚染済みスナップショットも次回切り替えで自己修復します。手書きの `[mcp_servers.*]` も除去対象になるため、今後は MCP 管理画面を使用してください。

#### MCP 同期：解析エラー時にファイルを消去せず、アプリ別に失敗を報告

Codex `config.toml` が解析不能な状態で MCP を 1 件同期すると、以前は空の TOML へフォールバックしてファイル全体を上書きし、その MCP だけを残していました。現在は検証エラーを返し、元ファイルを変更しません。全アプリからのインポートも失敗を 0 件として隠さず、成功分を取り込んだうえで失敗したアプリ名をまとめて報告します。切り替え・保存時の投影は対象アプリだけに限定し、他アプリの破損に巻き込まれません。

#### Codex 共通設定マージでコメントとキー順序を保持

フロントエンドの TOML parse → merge → stringify は、コメントを削除し、キーを並べ替え、空の table header を作っていました。マージを backend の `toml_edit` ベース処理へ移し、フォームプレビューと live 書き込みで同じ意味論を使うようにしました。非同期化に伴う race も operation sequence と config baseline の 2 段階で防ぎます。

#### 管理下 Claude テイクオーバーでは auth placeholder を 1 つだけ注入

Codex 管理プロバイダーへ切り替えると `ANTHROPIC_API_KEY` と `ANTHROPIC_AUTH_TOKEN` の両方が `PROXY_MANAGED` になり、Claude Code が毎回警告していました。現在は Codex で `ANTHROPIC_AUTH_TOKEN`、Copilot で `ANTHROPIC_API_KEY` の 1 つだけを使います。既存の二重設定は短絡処理で自動書き換えされない場合があるため、Claude ルーティングを一度オフ / オンするか、プロバイダーを切り替えてください。（[#5095](https://github.com/farion1231/cc-switch/pull/5095)、#4919 を修正）

#### 使用量・クォータ照会の一時障害を再試行し、キャッシュを汚さない

通信失敗や body 読み取り timeout が `success:false` の正常結果として扱われ、再試行されず、失敗データが cache に保存されていました。現在は一時的な transport error、HTTP 429、5xx をエラーとして返し、react-query の retry を有効にします。最後の正常値は 10 分の保持期間に従い、失敗時も footer に retry 操作と実エラーを表示します。（[#3820](https://github.com/farion1231/cc-switch/issues/3820)）

#### Codex サブエージェントの使用量をローカル統計へ追加

サブエージェントログは親 thread の `session_id` を持つため、複数サブエージェントの request ID が衝突し重複として破棄されていました。各ファイルの `thread_id` を優先して一意な ID を作り、ログ冒頭の親履歴 replay は累積 baseline の復元だけに使って二重計上を防ぎます。archive 後も元ファイルの cursor を継承します。（[#5187](https://github.com/farion1231/cc-switch/pull/5187)）

#### Codex 無料プランの 30 日クォータを footer とトレイに表示

無料アカウントの `30_day` window が UI whitelist と tray grouping に含まれず、唯一の tier が消えてクォータ表示全体が空になっていました。30 日 tier を単一の定数で backend / tray / frontend に追加し、4 言語のラベルを用意しました。（[#4886](https://github.com/farion1231/cc-switch/pull/4886)、#3651 を修正）

#### 使用量ダッシュボードの更新間隔を永続化

自動更新の off / 5s / 10s / 30s / 60s 選択をアプリ設定へ保存し、再起動後も維持します。変更は即時反映し、保存失敗時は元の値へ戻します。（[#5057](https://github.com/farion1231/cc-switch/pull/5057)）

#### Fable model key を Claude 共通設定から除外

`ANTHROPIC_DEFAULT_FABLE_MODEL` / `_NAME` が除外リストから漏れ、あるプロバイダーの Fable mapping が共通設定経由で他へ流れる可能性がありました。Haiku / Sonnet / Opus と同様に除外し、Fable の proxy takeover role alias も補完しました。（[#5206](https://github.com/farion1231/cc-switch/pull/5206)、#4272 を修正）

#### tool schema の既定 `type` と未分類プロバイダーの API Key 欄

Anthropic tool の root `input_schema` に `type` がない場合、厳格な OpenAI gateway が変換後の schema を拒否していました。root にだけ `type: "object"` を補い、nested schema は変更しません。また、過去にインポートした category なしのカスタムプロバイダーを編集すると API Key 欄が隠れる問題を修正しました。（[#5069](https://github.com/farion1231/cc-switch/pull/5069)）

#### Volcano GLM 5.2 の text-only 画像 400 を回避

GLM 5.2 を完全一致の text-only model として登録し、画像 block を上流送信前に置換します。将来の multimodal `glm-5.2v` を誤判定しないよう prefix match は使いません。`Model only support text input` という image の語を含まないエラーも reactive fallback で認識します。（[#5025](https://github.com/farion1231/cc-switch/issues/5025)）

#### セッションと live 設定の小修正

- **Codex で変更したセッションタイトルを表示**：`session_index.jsonl` / `state_5.sqlite` の保存タイトルを優先し、同時書き込み時は busy timeout を使います。（[#4927](https://github.com/farion1231/cc-switch/pull/4927)）
- **OpenCode / OpenClaw / Hermes の live 編集を起動時に DB へ同期**：base URL や model を直接変更した場合も、毎回の起動で差分を取り込みます。（[#4712](https://github.com/farion1231/cc-switch/pull/4712)、[#5098](https://github.com/farion1231/cc-switch/pull/5098)）
- **OpenCode の再開コマンドを更新**：`opencode session resume <id>` を現在の `opencode -s <id>` へ修正しました。（[#2359](https://github.com/farion1231/cc-switch/pull/2359)）
- **公式プロバイダーの接続 probe をスキップ**：認証情報なしでは必ず失敗する公式 endpoint を batch connectivity check で probe しません。

---

### ドキュメント

#### Codex + Kimi ローカルルーティングガイド

Kimi を Codex CLI で使うための手順を、中国語 / 英語 / 日本語とスクリーンショット付きで追加しました。Codex は Responses、Kimi Open Platform（`kimi-k2.7-code`）と Kimi For Coding（`kimi-for-coding`）は Chat Completions を使うため、内蔵プリセットから追加し、CC Switch のローカルルーティングで双方向変換する流れを説明します。

#### README のスポンサー欄を更新

オープンソース AI インフラプロジェクト `new-api` を 4 言語 README のスポンサー表へ追加しました。

---

### アップグレード時の注意

#### Kimi For Coding プロバイダーはプリセットを適用し直してください

Kimi For Coding を使用している場合は、**新しいプリセットを選び直して保存**してください。256K を有効にする鍵である `kimi-for-coding` alias への各 model tier のルーティングは新プリセットにのみ含まれます。旧プリセットのままでは、アップグレード後も実際のウィンドウは 200K です。

#### 手書きの Codex `[mcp_servers.*]` はスナップショットから除去されます

削除済み MCP サーバーの復活を防ぐため、Codex プロバイダーから切り替えるとき `[mcp_servers]` を保存スナップショットから除去します。手書きした MCP 定義も初回切り替え時に消えるため、今後は MCP 管理画面で定義してください。DB の `mcp_servers` が正本となり、live config へ自動投影されます。

#### auth 二重キー警告は一度手動で書き換えを発火させる必要があります

アップグレード後も Claude Code が「Both ANTHROPIC_AUTH_TOKEN and ANTHROPIC_API_KEY set」と警告する場合は、live config が一致しているとテイクオーバー処理が書き換えを省略するためです。Claude ルーティングを一度オフにしてからオンに戻すか、プロバイダーを一度切り替えると、単一 placeholder に修正されます。

#### データベースは自動移行されます

v3.17.0 の初回起動時に schema v11 から v13（プロジェクトテーブルと input token semantics）へ自動移行します。手動操作は不要です。古いバージョンへ戻す可能性がある場合は、先に `~/.cc-switch/cc-switch.db` をバックアップしてください。

---

### リスク通知

本リリースは、リバースプロキシ系機能に関する以前のリスク通知を引き続き適用します。

**Codex OAuth リバースプロキシ**：ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。本リリースで追加した「公式 ChatGPT アカウントのプロキシルーティング」も同じ種類の利用方法であり、同様のリスクがあります。

**Codex サードパーティプロバイダー Chat ルーティング**：CC Switch ローカルプロキシで Codex リクエストを変換し、サードパーティプロバイダーへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダーごとに異なります。利用前に対象プロバイダーの利用規約を確認してください。

**Claude Desktop サードパーティプロバイダープロキシ切り替え**：CC Switch 内蔵のプロキシゲートウェイで Claude Desktop のリクエストをサードパーティプロバイダーへ転送する場合も、対象プロバイダーの課金・コンプライアンス・データ保持に関する規約に従う必要があります。

上記機能を有効化したユーザーは、関連するリスクを自ら負うものとします。CC Switch は、これらの機能の利用によって発生したアカウント制限、警告、サービス停止について責任を負いません。

---

### 謝辞

v3.17.0 で機能と修正を届けてくださった以下のコントリビューターに感謝します：

- [#5071](https://github.com/farion1231/cc-switch/pull/5071)：Codex の上流としてネイティブ Anthropic Messages protocol を追加、@yeeyzy に感謝。
- [#4830](https://github.com/farion1231/cc-switch/pull/4830)：Claude サブエージェントモデル設定を追加、@AkimioJR に感謝。
- [#5124](https://github.com/farion1231/cc-switch/pull/5124)：フォールバックモデルに 1M チェックボックスを追加、@salarkhannn に感謝。
- [#5128](https://github.com/farion1231/cc-switch/pull/5128)：Zhipu チームプランのクォータ照会を追加、@zhanxin-xu に感謝。
- [#2907](https://github.com/farion1231/cc-switch/pull/2907)：OpenCode フォームに headers と token 上限編集を追加、@git1677967754 に感謝。
- [#2811](https://github.com/farion1231/cc-switch/pull/2811)：Universal Provider の追加後自動同期、@hubutui に感謝。
- [#4838](https://github.com/farion1231/cc-switch/pull/4838)：LongCat プリセットを LongCat-2.0 へ更新、@solthx に感謝。
- [#5095](https://github.com/farion1231/cc-switch/pull/5095)：管理下 Claude テイクオーバーの auth placeholder を 1 つに修正、@fengshao1227 に感謝。
- [#5187](https://github.com/farion1231/cc-switch/pull/5187)：Codex サブエージェントの使用量統計を修正、@starmiaoa に感謝。
- [#4886](https://github.com/farion1231/cc-switch/pull/4886)：Codex 無料プランの 30 日クォータ表示を修正、@SaladDay に感謝。
- [#5057](https://github.com/farion1231/cc-switch/pull/5057)、[#4927](https://github.com/farion1231/cc-switch/pull/4927)、[#2359](https://github.com/farion1231/cc-switch/pull/2359)：更新間隔の永続化、変更済みセッションタイトル表示、OpenCode 再開コマンド修正、@makoMakoGo に感謝。
- [#5206](https://github.com/farion1231/cc-switch/pull/5206)：Fable model key を共通設定から除外、@fzh365 に感謝。
- [#5069](https://github.com/farion1231/cc-switch/pull/5069)：tool schema の既定 type と API Key 欄を修正、@Komikawayi に感謝。
- [#4712](https://github.com/farion1231/cc-switch/pull/4712)、[#5098](https://github.com/farion1231/cc-switch/pull/5098)：OpenCode / OpenClaw / Hermes の live 設定同期、@allenxu09 に感謝。

Codex 公式ルーティング、キャッシュ課金、MCP 同期、クォータ照会について報告してくださったすべてのユーザーにも感謝します。本リリースの多くの修正は、実際の利用場面から得られた再現情報をもとにしています。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードしてください。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                         |
| ---------------------------------------- | -------------------------------------------- |
| `CC-Switch-v3.17.0-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー |
| `CC-Switch-v3.17.0-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます   |

Windows ARM64 デバイスでは、ファイル名に `arm64` が含まれる対応する成果物を選択してください。

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.17.0-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.17.0-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.17.0-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名のアーキテクチャ識別子を、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.17.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.17.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接起動、または AUR を使用                              |
| その他 / 不明                           | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

## [3.16.5] - 2026-07-01

> 本リリースの目玉は、**ネイティブ Responses 形式の国産モデルプロバイダーをきちんと適合させたこと**です——ネイティブ Responses endpoint を備えるプロバイダー（小米 MiMo、火山 Doubao、Qwen3-Coder、美団 LongCat、MiniMax）向けに Codex モデルカタログを生成し、Codex デスクトップがこれらのモデルを表示でき、内蔵ツールも正しく動くようにしました。また、`web_search` を拒否する一部の国産ゲートウェイに対しては、そのツールを自動で無効化し、リクエストがハード拒否されないようにします。ほかに 2 つの重要な改善があります: プロバイダーを切り替えるとき、アプリ内で追加したプラグインや環境変数などが**自動的に共通設定へ書き戻され、次のプロバイダーへ引き継がれます**。そして Linux（Wayland + NVIDIA）で「タイトルバーは押せるのにページが反応しない、リサイズで黒画面」になる問題も、環境変数のスイッチで自力回避できるようになりました。本リリースはさらに Claude Sonnet 5 の価格と既定階層の引き上げ、2 段階グルーピングのセッションビュー、そして一連の認証情報の安全性とプラットフォーム互換性の修正を届けます。

### 利用ガイド

本リリースの新機能は、主に Codex プロバイダーフォーム、セッションパネル、使用量 / 共通設定に収まっています。以下のドキュメントとあわせてご覧ください：

- **[Codex デスクトップでカスタムモデルが見えない？](/ja/tutorials/codex-desktop-custom-model-visibility)**: 本リリースは**ネイティブ直結時のモデルカタログ生成**を作り直しました——Codex プロバイダーがネイティブ Responses（`openai_responses`）で直結するとき、CC Switch が `~/.codex/cc-switch-model-catalog.json` を生成し、Codex デスクトップが設定済みのカスタムモデルを表示でき、ツールも動くようにします。以前にネイティブ Codex プロバイダーを設定していた場合は、新しいカタログを生成するために**一度保存し直して**ください（下記「アップグレード時の注意」を参照）。
- **[使用量統計](/ja/docs?section=proxy&item=usage)**: 使用量ダッシュボードのデータソースと集計の仕組みを確認できます。本リリースでは Claude Sonnet 5 の価格を追加し、使用量スクリプトの認証情報が「明示的なオーバーライド」として永続化される問題を修正しました。
- **[設定](/ja/docs?section=getting-started&item=settings)**: Codex の上流形式セレクタとローカルルーティングのトグル、Claude の共通設定（「共通設定を適用」に改名され、切り替え時に自動同期）は、いずれもプロバイダーフォームの高度なオプションにあります。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

CC Switch v3.16.5 は v3.16.4 に続くメンテナンスアップデートで、その中心は**国産モデルプロバイダーの Codex ネイティブ直結をエンドツーエンドで通すこと**です。v3.16.4 ですでに千問 / DashScope 百炼、小米 MiMo、火山 Doubao、美団 LongCat、MiniMax をネイティブ Responses endpoint へ切り替えていましたが、本リリースはさらに Codex が必要とする**モデルカタログ**（`~/.codex/cc-switch-model-catalog.json`）を生成し、Codex デスクトップがこれらのカスタムモデルを本当に表示でき、内蔵ツールも呼び出せるようにし、モデルマッピングを「ローカルルーティング」トグルから完全に分離しました。第一方モデルが OpenAI 内蔵の `web_search` に対応しない一部の国産ゲートウェイ（MiMo、LongCat、MiniMax、Qwen3-Coder）については、本リリースがそのツールを自動で無効化し、Codex の既定でそれが付いてハード 400 を招くことを避けます。

日々の使い勝手の面では、本リリースは Claude の**共通設定をプロバイダー切り替え時に自動で同期・引き継ぐ**ようにしました——アプリ内で直接追加したプラグイン、環境変数、テーマなどが、まず共通設定へ書き戻され、次のプロバイダーへ渡されるため、切り替え時に失われません。Linux（Wayland + NVIDIA）でクリック無反応 / 黒画面になるユーザー向けに、自力回避できる環境変数を追加し、Claude Sonnet 5 の価格を補って既定の Sonnet 階層をそれへ引き上げ、「プロバイダー → プロジェクトディレクトリ」の 2 段階グルーピングのセッションビューを届け、一連の認証情報の安全性（共通設定スニペットからすべての秘密情報を除去、使用量スクリプトの認証情報は明示的なオーバーライドとしてのみ保持）、プラットフォーム互換性（Hermes の Windows 設定ディレクトリ、Windows の Codex npm シム）、UI（長いドロップダウンのスクロール、狭いウィンドウの日付範囲セレクタ）の問題を修正しました。あわせて、いくつかのプロバイダープリセットも追加し、そのまますぐ選べます。

**リリース日**: 2026-07-01

**Stats**: 36 commits | 93 files changed | +5,678 / -2,804 lines

---

### ハイライト

- **国産モデルプロバイダーの Codex ネイティブ直結が本当に使える**: 小米 MiMo、火山 Doubao、Qwen3-Coder、美団 LongCat、MiniMax などの国産プロバイダー向けに Codex モデルカタログ（`~/.codex/cc-switch-model-catalog.json`）を生成し、Codex デスクトップがこれらのモデルを表示でき、内蔵ツールが動くようにします。あわせて `web_search` を拒否する国産ゲートウェイ（MiMo、LongCat、MiniMax、Qwen3-Coder）に対してはそのツールを自動で無効化し、ハード 400 を避けます。**既存のネイティブプロバイダーは、新しいカタログ生成のために一度保存し直す必要があります。**
- **共通設定を切り替え時に自動同期・引き継ぎ**: 共通設定を有効にした Claude プロバイダーから切り替えるとき、アプリ内で追加したプラグイン、環境変数、テーマ、hooks が、まず共通設定へ書き戻され、次のプロバイダーへ渡されます——切り替え時に上書きで失われることがなくなりました。
- **Linux Wayland のクリック無反応 / 黒画面の回避スイッチ**: Wayland + NVIDIA で「タイトルバーは押せるのにページが反応しない、リサイズで黒画面」に遭遇したら、`CC_SWITCH_GDK_BACKEND=wayland` で起動すればネイティブ Wayland へ切り替えられます（タイリング系コンポジタで逆の問題に遭遇する場合は `x11` に設定）。
- **Claude Sonnet 5**: Sonnet 5 の価格を追加し、各プリセットの既定 Sonnet 階層を `claude-sonnet-5` へ引き上げます。
- **セッションの分類ビューとグルーピング**: セッションパネルに「プロバイダー → プロジェクトディレクトリ」の 2 段階グルーピングビューを新設し、グループヘッダーの 3 状態チェックボックスでワンクリックの一括選択に対応します。
- **新しいプロバイダープリセット**: 七牛云、FennoAI、ZetaAPI、TeamoRouter、NekoCode、Code0.ai、Amux などのプロバイダープリセットを、管理対象アプリ全体に追加し、そのまますぐ選べます。

---

### 追加機能

#### 国産モデルプロバイダーの Codex ネイティブ直結（モデルカタログの生成）

本リリースは、国産プロバイダーの Codex ネイティブ直結を通しました。v3.16.4 で小米 MiMo、火山 Doubao、Qwen3-Coder、美団 LongCat、MiniMax をネイティブ Responses（`apiFormat: "openai_responses"`）へ切り替えたのに続き、本リリースは当時の「ネイティブ直結ならモデルカタログを削除する」やり方を覆しました: これらのプロバイダーがローカルプロキシを経由せず直結するとき、CC Switch が `~/.codex/cc-switch-model-catalog.json` を生成し、Codex デスクトップがこれらのカスタムモデルを本当に表示でき、内蔵ツールも動くようにします——MiMo のようなネイティブゲートウェイが拒否する freeform `apply_patch`（`type=custom`）ツールを発生させません（編集は `shell_command` へフォールバック）。カタログ生成は `apiFormat` で判定され、「ローカルルーティング」トグルから分離されているため、ネイティブプロバイダーはローカルルートマッピングを有効にしなくてもカタログを永続化します。一方 `openai_chat` 形式は、既存の Responses↔Chat プロキシ変換をそのまま保ちます。Codex のパーサーは各項目に `base_instructions` を要求するため、ネイティブテンプレートは中立の既定値を携え、各ベンダーの公式文面がそれを上書きします（MiMo、MiniMax）。**既存のネイティブプロバイダーは、有効なカタログを生成するために一度保存し直す必要があります**（データベース移行は不要）。

あわせて、第一方モデルが OpenAI 内蔵の `web_search` ツールに対応しない一部の国産ゲートウェイ（MiMo、LongCat、MiniMax、Qwen3-Coder）については、本リリースが切り替え時にそのツールを自動で無効化し、Codex の既定でそれが付いてハード 400 で拒否されるのを避けます（下記「修正」を参照）。

#### セッションの分類ビューとグルーピング

セッション管理パネルに、既存のフラットなリストに加えてグルーピングビューを新設し、ツールバーの List / ListTree セレクタで切り替え、ビューモードと展開状態を `localStorage` に永続化します。グルーピングは「プロバイダー → プロジェクトディレクトリ」の 2 段階階層を構築します: プロジェクトディレクトリ名でグループ化し、プロジェクトディレクトリを持たないセッションは「不明なディレクトリ」バケットに入ります。両方の段階が折りたたみ可能な区画で、「すべて折りたたむ」ボタンを備えます。バッチモードでは、各グループヘッダーに 3 状態チェックボックスが現れ、そのグループ内の選択可能なセッションをすべて一括で選択 / 解除でき、選択数 / 選択可能数のバッジも表示します。4 言語（zh / en / ja / zh-TW）の文言は同期済みです。この変更は完全にフロントエンドで、バックエンドのコマンドやデータアクセス層には手を加えていません。（[#4776](https://github.com/farion1231/cc-switch/pull/4776)）

#### Claude Sonnet 5 のモデル価格

`schema.rs` に `claude-sonnet-5` の価格行を Anthropic の定価で追加しました——入力 / 出力が 100 万 token あたり \$3 / \$15、キャッシュ読み書きが \$0.30 / \$3.75 で、Sonnet 4.6 と同一です。導入期の \$2 / \$10 プロモーション（2026-08-31 まで有効）は意図的にシードせず、記帳が一時的な割引ではなく定常の定価を反映するようにしています。この行はアプリの次回起動時に `ensure_model_pricing_seeded` 経由で適用され、`SCHEMA_VERSION` の引き上げは不要です。

#### 新しいプロバイダープリセット

本リリースは一連のプロバイダープリセットを追加しました。選択して自分の API key を入力すればすぐ使えます：

- **七牛云（Qiniu）**: 管理対象の 7 アプリすべて（Gemini を含む）をカバーし、ネイティブ Claude / GPT / Gemini を中継します。
- **FennoAI / ZetaAPI / TeamoRouter / NekoCode**: それぞれ 6 アプリ（Claude、Claude Desktop、Codex、OpenCode、OpenClaw、Hermes）をカバーします。
- **Code0.ai**: 7 アプリすべて（Gemini を含む）をカバーします。
- **Amux**: 6 アプリをカバーします。

各プリセットの endpoint と既定モデルは対応するアプリに合わせて設定済みです——Claude 系は Anthropic 互換ホストへ直結、Codex はネイティブ Responses、その他は OpenAI 互換の `/v1` を使います。

---

### 変更

#### プロバイダー切り替え時に共通設定を自動同期・引き継ぎ

これは本リリースのとても実用的な変更です: 共通設定を有効にした Claude プロバイダーから切り替えるとき、サービスはまずその live の `settings.json` から**共有可能な部分を再抽出して共通設定を更新し**、次のプロバイダーへ渡します。以前のような一方向の書き込みだけではありません。これにより、実行中のアプリで直接追加したプラグイン（`enabledPlugins`）、hooks、環境変数（`env`）、テーマ（`theme`）などの共有設定が、切り替え時に静かに失われることなく、自動的に次のプロバイダーへ引き継がれます。削除も同期されます（削除されたキーは再注入されません）。この同期は共通設定を有効にした Claude プロバイダーに厳密に限定され、明示的にクリアされた場合はスキップされ、すべての失敗は非致命的（警告のみ）で、切り替えを妨げることは決してありません。

#### Codex のモデルマッピングと「ローカルルーティング」トグルの分離

Codex プロバイダーフォームが Claude Code に揃いました——モデルマッピングカタログがルーティングテイクオーバーから独立しました。ネイティブ Responses プロバイダー（MiMo、Doubao、MiniMax）はプロキシなし直結のためにそれを必要とする一方、Chat プロバイダーはいずれにせよプロキシを経由するためです。「ローカルルーティングが必要」トグルは削除されました（バックエンドのフィールドを持たず、カタログ / 推論の永続化を制御していただけで、これはマッピングが記入されているかどうかと等価です）。モデルマッピングは非公式プロバイダーに対して常に表示され、空でなければ永続化されます。一方、推論能力の表示 / 永続化は Chat 形式で制御されるようになりました。4 言語（zh / en / ja / zh-TW）の文言もあわせて書き直しました。副次的な修正として、`useCodexConfigState` が保存済みプロバイダーを読み込むときに `supportsParallelToolCalls` / `inputModalities` / `baseInstructions` を落とす問題（編集時に並列ツール、画像入力、公式の base instructions を静かに失っていた）も修正しました。

#### 既定の Sonnet 階層を Claude Sonnet 5 へ引き上げ

各プロバイダープリセットの既定 Sonnet 階層を `claude-sonnet-4-6` から `claude-sonnet-5` へ引き上げました（claude / claude-desktop / hermes / openclaw / opencode のプリセットとユニバーサルの `NEWAPI_DEFAULT_MODELS` をカバー）。`ANTHROPIC_MODEL` / `ANTHROPIC_DEFAULT_SONNET_MODEL` / `ANTHROPIC_DEFAULT_OPUS_MODEL` などのキーとそのプレフィックス付き変種が対象です。Claude Desktop の既定ルートの sonnet `route_id` もあわせて `claude-sonnet-5` へ移行しました。非 Anthropic の pin（gpt / gemini / glm / sonnet-4-5）はそのままです。

#### Doubao の日付付き model id と価格の正規化

Doubao（DouBaoSeed）プリセットの model id を日付付きの `doubao-seed-2-1-pro-260628` へ切り替えました（各アプリをカバー）。火山方舟が素の `doubao-seed-2-1-pro` を 404 で拒否し、完全な日付付き id のみを受け付けるためです。実際の使用量が日付サフィックスを伴うようになったため、`strip_model_date_suffix` を火山の 6 桁 YYMMDD 形式も剥がせるように拡張し（`-123456` のような非日付のバージョンサフィックスを誤って食わないよう、月 01-12・日 01-31 を検証）、価格表の素の名前のシード行にマッチするよう正規化して、Doubao モデルが \$0 コストで表示される問題を修正しました。

###「共通設定を書き込む」を「共通設定を適用」へ改名

元のラベル「共通設定を書き込む」はデータの流れの方向が曖昧でした（「現在の設定を共通設定へ書き込む」と読めた）。実際の挙動は逆で——保存済みの共通設定スニペットをこのプロバイダーの設定へマージするものです。チェックボックスを 4 言語（zh / en / ja / zh-TW）で「共通設定を適用」へ改名し、すべてのヒント / ガイド / 説明の参照を含め、日本語ユーザーマニュアルと `README_JA.md` もあわせて同期しました。（[#4829](https://github.com/farion1231/cc-switch/pull/4829)）

#### その他のプリセットと素材の調整

- **OpenClaw の Doubao コンテキストを 262144 へ整合**: OpenClaw の DouBaoSeed プリセットは以前 128000 をハードコードしていましたが、Codex 側は同モデルで 262144 を使っており、OpenClaw ユーザーのウィンドウが小さすぎました。両者を整合させ、再びずれないようクロスプリセットの一貫性テストを追加しました。
- **火山 / Doubao / BytePlus の公式サイトリンクを訂正**: これら 3 つのプリセットの「公式サイトを訪問」リンクが、誤ってコンソール / 登録リンクに設定されていたため、クリーンな製品トップページへ戻しました。
- **過大なプロバイダーアイコンを 256px へダウンスケール**: 一連のバンドルアイコンが、実際の描画サイズ（~32px）よりはるかに大きかったため、ダウンスケールで大幅に容量を削減しました（コード / ファイル名 / インポートの変更なし。例: ZetaAPI 940KB→40KB、relaxcode 1.16MB→42KB）。また、一度も参照されていない 1.4MB の `dds.svg` 孤立ファイルを削除しました。

---

### 修正

#### `web_search` を拒否するネイティブ Codex ゲートウェイでは無効化

一部のネイティブ `/responses` ゲートウェイは、第一方モデルが OpenAI のホスト型 `web_search` ツールを備えないため、それを「tool type 'web_search' is not supported」で拒否します。そして Codex は既定でそのツールを送るため、ハード 400 を招きます。CC Switch は現在、これらのベンダーに対して切り替え時にトップレベルの TOML 行 `web_search = "disabled"` を書き込みます。スコープはブラックリスト（既定オン）で、`base_url` ホスト（`xiaomimimo.com`、`longcat.chat`、`minimax.io`、`minimaxi.com`）または model のブランドプレフィックス（`mimo`、`longcat`、`minimax`、`qwen3-coder`）に一致するプロバイダーだけが無効化されるため、本物の GPT、Doubao、一般の Qwen、そして未知のプロバイダーはいずれも Codex の既定を保ちます。`qwen3-coder` プレフィックスはネイティブの `qwen3-coder-plus` だけを抑制し（百炼 / DashScope は coder 系で内蔵ツールを非対応と示します）、同じホストを共有する一般の Qwen は有効のままです。マッチングは model 軸で行われ（アグリゲーターの `vendor/` パスセグメントを剥がす）、SiliconFlow が拒否ベンダーのモデルを前面に立てるようなケースも捕捉します。曖昧な「これは GPT か？」というホワイトリストではなくブラックリストを選んだのは、`web_search` を誤ってオンのままにするとハード 400 で失敗するためです。所有権のセンチネルにより、CC Switch は自らが書いた `disabled` 値だけを削除するため、既存プロバイダーは保存し直す必要がなく、切り替えて戻せば再び有効になります。副次的な修正として、LongCat-2.0-Preview プリセットのコンテキストウィンドウを 131072（128K）から本来の 1048576（1M）へ訂正しました。

#### 共有される Claude 共通設定スニペットからすべての認証情報系キーを除去

`extract_claude_common_config` は以前 `ANTHROPIC_API_KEY` と `ANTHROPIC_AUTH_TOKEN` だけをマスクしていましたが、Claude プロバイダーは正当に他の認証情報（`OPENROUTER_API_KEY`、`GOOGLE_API_KEY`、場合によっては OpenAI / Gemini / AWS Bedrock / Vertex の秘密情報）を携えることがあり、それらが共有スニペットへ漏れ、他のプロバイダーへ注入されるおそれがありました。抽出は現在、認証情報の形をした環境変数キー（`*_API_KEY` / `*_AUTH_TOKEN` / `*secret*` / `*token*` など）をパターンマッチで除去し、`MAX_OUTPUT_TOKENS` のような正当に共有可能な複数形 `*_TOKENS` の値は保持します。手動の「抽出」と一度きりの自動抽出の経路にあった同じ漏れも、あわせて塞ぎました。

#### 使用量スクリプトの認証情報は明示的なオーバーライドとしてのみ永続化

プロバイダーの使用量スクリプトは、クォータ照会時に live の認証情報を上書きする任意の `api_key` / `base_url` フィールドを保持しますが、これらが以前はプロバイダー自身の認証情報を静かにミラーしていました——そのため、プロバイダーを複製したり、メインの API key / base URL を編集したりすると、使用量スクリプトが古い endpoint と key に固定されたまま残り、クォータ照会が古い対象を叩き続けていました。`ProviderService` は現在、永続化の前に正規化します: スクリプトの `api_key` または `base_url` がプロバイダーの解決済み使用量認証情報と一致する（または空の）場合は `None` にクリアして、照会が live 設定へフォールバックするようにします。本当に異なるオーバーライドは保持されます（`token_plan` スクリプトはそのまま）。deeplink インポート経路にも同様の正規化を加え、フロントエンドは更新時に関連するキャッシュキーを無効化して、ホームページが訂正済みの設定で再照会するようにします。（[#4654](https://github.com/farion1231/cc-switch/pull/4654)）

#### Hermes 設定ディレクトリが Windows で正しく解決されるように

CC Switch は Hermes の設定ディレクトリとして `~/.hermes` をハードコードしていましたが、Hermes 自身は `HERMES_HOME` 環境変数、次にプラットフォーム既定（Windows では `%LOCALAPPDATA%\hermes`）で解決します。Windows ではこれにより、CC Switch がプロバイダー設定を Hermes が決して読まないパスへ書いていたため、プロバイダーの切り替えが効きませんでした。`get_hermes_dir()` は現在、Hermes 自身の解決順序——明示的なオーバーライド、次に `HERMES_HOME`（そのまま使用、`~` 展開なし）、次にプラットフォーム既定——をミラーし、#3470 が落としていた `HERMES_HOME` を再び尊重します（Hermes の Windows インストーラーは、再配置されたインストールの第一級の仕組みとしてそれを設定します）。（[#4680](https://github.com/farion1231/cc-switch/pull/4680)、#3178、#3470 を参照）

#### Linux Wayland: AppImage が強制する `GDK_BACKEND=x11` を上書き可能に

AppImage の GTK 起動フックは、歴史的なネイティブ Wayland のクラッシュを避けるために `GDK_BACKEND=x11` を無条件でエクスポートします。新しめの Wayland + NVIDIA 環境では、この強制された XWayland により WebKitGTK のウェブコンテンツがポインタイベントを受け取れなくなり（タイトルバーは押せてもページは反応しない）、リサイズで黒画面になります。既存の `WEBKIT_DISABLE_*` の緩和策は効きません。根本原因が描画ではなく、強制されたウィンドウバックエンドだからです。`main.rs` は現在、GTK の初期化前に任意の `CC_SWITCH_GDK_BACKEND` 回避スイッチを読みます（AppImage の起動フックはそれに触れません）: 未設定なら現状のまま（回帰ゼロ）。上記の問題に遭遇したら、これを設定してネイティブ Wayland へ切り替えて起動できます:

```bash
CC_SWITCH_GDK_BACKEND=wayland ./CC-Switch-*.AppImage
```

この上書きは汎用です——タイリング系 Wayland コンポジタで逆の入力問題に遭遇する場合は、代わりに `CC_SWITCH_GDK_BACKEND=x11` に設定してください。（[#4351](https://github.com/farion1231/cc-switch/pull/4351)、#4350 を修正）

###「API Key を取得」リンクが Claude Desktop / OpenClaw / Hermes フォームでも表示されるように

API key 入力欄の下の「API Key を取得」リンクとパートナー宣伝ブロックは、以前 claude / codex / gemini / opencode にしか配線されていませんでした。Claude Desktop はそれを表示しない素の入力欄を描画し、OpenClaw / Hermes は 2 つの欠落（ホワイトリストがその 4 つの appId しか列挙しておらず、カテゴリ解析もその 4 つのプリセット id パターンしか認識しなかった）にブロックされていました。Claude Desktop は現在、共有の `ApiKeySection` を使い、ホワイトリストとカテゴリ解析の両方を claude-desktop / openclaw / hermes へ拡張しました。さらに、Hermes / OpenClaw のフォームは「公式」カテゴリで key 入力欄を無効化しなくなりました（これらのアプリには OAuth 専用の公式プロバイダーが存在しません——例えば Hermes の Nous Research は公式ですが、それでもユーザー入力の key が必要です）。

#### Windows の Codex npm シムの重複排除

Windows では、npm がツールを 3 つの兄弟ファイル——`codex.cmd`、`codex.exe`、拡張子なしの Unix シム `codex`——としてインストールし、CC Switch は以前この 3 つすべてを候補に列挙していたため、実行できない拡張子なしシムが冗長 / 失敗する候補としてプローブされていました。現在は、隣接する実行可能な `.cmd` / `.exe` の兄弟が見つからない場合にのみ拡張子なしパスを追加し、パス解決も実行可能な `.cmd` / `.exe` を優先して、バージョン検出と起動を実際に実行可能な Windows シムに固定します。（[#4782](https://github.com/farion1231/cc-switch/pull/4782)）

#### 長い Select ドロップダウンのスクロール境界

`SelectContent` は以前、高さの上限なしで `overflow-hidden` を使っていたため、選択肢の多いドロップダウン（長いモデル / プロバイダーのリストなど）がビューポートより高く描画され、あふれた項目が切り取られて届かなくなっていました。現在は `max-h-[min(24rem,var(--radix-select-content-available-height))]` と `overflow-y-auto` を設定し、内容を 24rem または Radix が計算した利用可能高さに収め、縦方向のスクロールを許可します。（[#4798](https://github.com/farion1231/cc-switch/pull/4798)）

#### 日付範囲セレクタのカレンダーが狭いポップオーバーでも画面内に収まるように

カスタム日付範囲セレクタは以前、2 列レイアウト（日付フィールド | カレンダー）への切り替えを**ビューポート**幅（Tailwind の `sm:` 640px ブレークポイント）で判定していましたが、ポップオーバーは `100vw - 2rem` に制限され、トリガーにアンカーされているため、実際に使える幅はビューポートより狭くなります。狭いウィンドウでは、ポップオーバーに 1 列分しか収まらないのに 2 列レイアウトが有効化されることがあり、カレンダー列が右端の外へ押し出されて切り取られていました（月ヘッダーと 7 列中 4 列の曜日が切れて届かない）。レイアウトは現在、CSS コンテナクエリでポップオーバー自身のインラインサイズに基づいて切り替わるため、ポップオーバー自体が狭いときにちょうど 1 列へ折りたたまれ、どのウィンドウ幅でもカレンダーが完全に見えるようになりました。（[#4860](https://github.com/farion1231/cc-switch/pull/4860)）

---

### ドキュメント

#### `CC_SWITCH_GDK_BACKEND` 回避スイッチのドキュメント化

任意の `CC_SWITCH_GDK_BACKEND` 環境変数について、4 言語すべての README と zh / en / ja のユーザーマニュアルのトラブルシューティングページに FAQ 項目を追加し、Wayland + NVIDIA ユーザーがウェブコンテンツの「クリック無反応 + リサイズで黒画面」時にネイティブ Wayland へ切り替える方法、そしてタイリング系 Wayland ユーザーが逆の入力問題で `x11` に設定する方法を解説しました。

#### 海外向け Kimi README が platform.kimi.ai を指すように

英語・ドイツ語・日本語の README の Kimi K2.7 Code パートナー段落で、バナーとインラインの行動喚起を `https://platform.kimi.ai?aff=cc-switch` へ向け（紹介タグは維持）、4 言語すべての README に `https://www.kimi.com/code/?aff=cc-switch` へリンクした Kimi For Coding サブスクリプションの宣伝行を追加しました。

---

### アップグレード時の注意

#### 既存のネイティブ Codex プロバイダーは一度保存し直しが必要

本リリースは、ネイティブ Responses 直結のモデルカタログ生成を作り直しました。以前にネイティブ Responses（`openai_responses`）を使う Codex プロバイダーを設定していた場合は、新しい `~/.codex/cc-switch-model-catalog.json` を生成するために、**プリセットから選び直すか、プロバイダーを開いて一度保存し直して**ください——それが、Codex デスクトップにカスタムモデルを表示させ、ツールを動かすための鍵です。これはデータベース移行を必要とせず、`openai_chat` 形式のプロバイダーには影響しません。

#### `web_search` ブラックリストは既定の挙動

`web_search` を拒否することが分かっている国産ネイティブゲートウェイ（小米 MiMo、美団 LongCat、MiniMax、Qwen3-Coder）に対しては、本リリースが切り替え時に自動で `web_search = "disabled"` を書き込みます。本物の GPT、Doubao、一般の Qwen、そして未知のプロバイダーは影響を受けず、Codex の既定を保ちます。このスイッチは CC Switch が所有権のセンチネルで管理するため、ブラックリストにないプロバイダーへ切り替えて戻せば自動的に復元され、手動の介入は不要です。

#### 既定の Sonnet 階層の変化

プリセットから新規作成した Claude 系プロバイダーは、既定の Sonnet 階層が `claude-sonnet-5` を指すようになりました。設定済みの既存プロバイダーは影響を受けず、設定はそのまま保たれます。Sonnet 5 へ切り替えたい場合は、プリセットから選び直して保存してください。

---

### リスク通知

本リリースは、リバースプロキシ系機能に関する以前のリスク通知を引き続き適用します。

**Codex OAuth リバースプロキシ**: ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**Codex サードパーティプロバイダー Chat ルーティング**: CC Switch ローカルプロキシで Codex リクエストを変換し、サードパーティプロバイダーへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダーごとに異なります。利用前に対象プロバイダーの利用規約を確認してください。

**Claude Desktop サードパーティプロバイダープロキシ切り替え**: CC Switch 内蔵のプロキシゲートウェイで Claude Desktop のリクエストをサードパーティプロバイダーへ転送する場合も、対象プロバイダーの課金・コンプライアンス・データ保持に関する規約に従う必要があります。

上記機能を有効化したユーザーは、関連するリスクを自ら負うものとします。CC Switch は、これらの機能の利用によって発生したアカウント制限、警告、サービス停止について責任を負いません。

---

### 謝辞

v3.16.5 で機能と修正を届けてくださった以下のコントリビューターに感謝します：

- [#4776](https://github.com/farion1231/cc-switch/pull/4776): セッションの分類ビューとグループ管理を追加、@alkaid616 に感謝。
- [#4829](https://github.com/farion1231/cc-switch/pull/4829):「共通設定を書き込む」を「共通設定を適用」へ改名、@arichyx に感謝。
- [#4654](https://github.com/farion1231/cc-switch/pull/4654): 使用量スクリプトの認証情報を明示的なオーバーライドとしてのみ永続化、@yyhhyyyyyy に感謝。
- [#4680](https://github.com/farion1231/cc-switch/pull/4680): Windows で Hermes プロバイダー設定が効かない問題を修正、@thisTom に感謝。
- [#4782](https://github.com/farion1231/cc-switch/pull/4782): Windows の Codex npm シムを重複排除、@justjavac に感謝。
- [#4798](https://github.com/farion1231/cc-switch/pull/4798): 長いドロップダウンリストがスクロールできない問題を修正、@xwil1 に感謝。
- [#4351](https://github.com/farion1231/cc-switch/pull/4351): AppImage が強制する `GDK_BACKEND=x11` を `CC_SWITCH_GDK_BACKEND` で上書き可能に、@BoneLiu に感謝。
- [#4860](https://github.com/farion1231/cc-switch/pull/4860): 日付範囲セレクタのカレンダーが狭いポップオーバーでも画面内に収まるように、@SaladDay に感謝。

v3.16.4 リリース後に Codex ネイティブ直結、共通設定、認証情報の再利用、プラットフォーム互換性の問題を報告してくださったすべてのユーザーにも感謝します。今回の多くのパッチは、こうした実際の利用シーンから得られた再現の手がかりに基づいています。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードしてください。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                         |
| ---------------------------------------- | -------------------------------------------- |
| `CC-Switch-v3.16.5-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー |
| `CC-Switch-v3.16.5-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます   |

Windows ARM64 デバイスをお使いの場合は、ファイル名に `arm64` 識別子が含まれる対応する制品を選択してください。

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.16.5-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.16.5-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary      |
| `CC-Switch-v3.16.5-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名にアーキテクチャ識別子が含まれているため、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.16.5-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.5-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                          |
| --------------------------------------- | ----------- | ------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                   |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接起動、または AUR を使用                             |
| その他 / 不明                           | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                 |

## [3.16.4] - 2026-06-27

> 🎉 **CC Switch が GitHub の全世界 Star ランキングでトップ 100 入り！**
> ここまで支えてくださったすべてのユーザー、コントリビューター、そして Star に感謝します。🙏

> v3.16.3 で「使用量の課金を正確にする」ことに取り組んだのに続き、本リリースは Codex プロキシ経路の磨き込みと、使用量 / 価格ツールの拡充に重きを置いています——国産プロバイダーのネイティブ Responses への移行、上流の形式セレクタとモデルマッピングの分離、zstd リクエスト / エラーボディの展開、そしてツール呼び出しと OAuth がプロキシを経由するようにする一連の修正です。あわせて、ローカルプロキシのリクエストオーバーライド、データベースのバージョンが新しすぎる場合のアプリ内リカバリ画面、ネイティブ Windows ARM64 ビルドを新設し、一連のプリセットとブランドの更新（SubRouter、OpenCode Go、CTok→ETok の改名、Kimi のブランド刷新と prime-partner バッジ）を届けます。

### 利用ガイド

本リリースは磨き込みと拡張が中心で、新しい機能の多くは使用量パネルとプロバイダーフォームの高度なオプションに収まっています。以下のドキュメントとあわせてご覧ください：

- **[Codex デスクトップでカスタムモデルが見えない？](/ja/tutorials/codex-desktop-custom-model-visibility)**: Codex デスクトップアプリで、設定したサードパーティ / カスタムモデルが見えないというフィードバックが少なくありません。これは Codex デスクトップアプリ**上流自身のゲーティング挙動**（公式ログイン状態に応じてモデルセレクタを通す）であり、CC Switch のローカル設定の問題ではありません。**本リリース（v3.16.4）でこの点に変更はありません**。ドキュメントでは原因と、使える緩和策（公式ログインの保持 + ルーティングテイクオーバー）を解説しています。
- **[使用量統計](/ja/docs?section=proxy&item=usage)**: 使用量ダッシュボードのデータソースと集計の仕組みを確認できます。本リリースでは models.dev からのモデル価格一括インポート、火山方舟 Coding / Agent Plan の AK/SK 使用量照会、カスタム日付範囲の「リアルタイム終了時刻」を追加しました。
- **[設定](/ja/docs?section=getting-started&item=settings)**: ローカルプロキシのリクエストオーバーライド（カスタムリクエストヘッダー / リクエストボディ）、Codex の上流形式セレクタやローカルルーティングのトグルは、いずれもプロバイダーフォームの高度なオプションにあります。

---

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

---

### 概要

CC Switch v3.16.4 は v3.16.3 に続くメンテナンスアップデートです。本リリースは Codex プロキシ経路まわりを一通り締め直しました——ネイティブの OpenAI Responses endpoint を備える複数の国産プロバイダーをネイティブ形式へ切り替え（Responses→Chat のルーティングテイクオーバー変換を省く）、「上流形式」を「ローカルルーティング」トグルから独立させ、zstd のリクエストとエラーレスポンスボディの展開を補い、ツール呼び出しと「OAuth モジュールがグローバルプロキシをバイパスする」一連の問題を修正しました。

あわせて本リリースでは使用量と価格のツールを拡充し（models.dev からの価格インポート、火山方舟 Coding / Agent Plan の AK/SK 使用量照会、カスタム日付範囲のリアルタイム終了時刻、GLM-5.2 と Doubao Seed 2.1 の価格）、一連のプロキシと堅牢性の機能を新設し（カスタムリクエストヘッダー / リクエストボディのオーバーライド、データベースのバージョンが新しすぎる場合のアプリ内リカバリ画面、ネイティブ Windows ARM64 ビルド）、一連のプリセットとブランドの更新（SubRouter と OpenCode Go のサブスクリプション、CTok→ETok の改名、Kimi のブランド刷新と prime-partner バッジ、Kimi K2.7 Code スポンサーバナー）を届けます。

**リリース日**: 2026-06-27

**Stats**: 53 commits | 126 files changed | +8,149 / -1,016 lines

---

### ハイライト

- **国産 Codex プロバイダーがネイティブ Responses を使用**: 千問 / 百炼、小米 MiMo、火山 Doubao、美団 LongCat、MiniMax（国内 / 国際）が、それぞれのネイティブ Responses endpoint に直結するようになり、Responses→Chat の形式変換テイクオーバーを経由しなくなりました。経路が短く、より安定します。
- **ローカルプロキシのリクエストオーバーライド**: プロバイダーにカスタムリクエストヘッダーとリクエストボディのオーバーライドを設定でき、ローカルプロキシが転送時に適用します。保護対象のセキュリティ関連リクエストヘッダーにはブロック検証を行います。
- **データベースのバージョンが新しすぎる場合のアプリ内リカバリ画面**: SQLite のバージョンが現在のアプリのサポート範囲より新しいとき、「再試行しても再び失敗するだけ」のネイティブダイアログで詰まらず、ワンクリックでアプリを更新できるリカバリ画面へ案内します。
- **より充実した使用量 / 価格ツール**: models.dev からのモデル価格一括インポート、火山方舟 Coding / Agent Plan の AK/SK 使用量照会、カスタム日付範囲の「リアルタイム終了時刻」、そして GLM-5.2 と Doubao Seed 2.1 の価格。
- **新しいプリセットとブランド更新**: SubRouter と OpenCode Go のサブスクリプションプリセットを追加し、CTok を ETok へ改名し、Kimi のブランドアイコンを刷新し、公式 Kimi プリセットに prime-partner のハートバッジを付けました。
- **ネイティブ Windows ARM64 ビルド**: 配布物にネイティブ ARM64 版を追加し、ARM アーキテクチャの Windows デバイスは x64 エミュレーションに頼る必要がなくなりました。

---

### 追加機能

#### データベースのバージョンが新しすぎる場合のアプリ内リカバリ画面

SQLite の `user_version` が現在のアプリのサポートする `SCHEMA_VERSION` より新しいとき（旧版へダウングレードした、あるいはサードパーティクライアントがこのファイルを書いた場合など）、これまでは起動時にネイティブの「再試行 / 終了」ダイアログで詰まっていました——しかし「再試行」は再び失敗するだけです。現在はアプリが専用のリカバリ画面へ案内します: 利用可能な更新があればワンクリックの「アプリを更新」ボタン（ダウンロード + インストール + 再起動、プログレスバー付き）を提供し、利用可能な更新がない場合は最新版であってもこのデータベースを読めない旨を案内します。この「バージョンが新しすぎる」チェックは、あらゆる書き込み動作の前に行われるため、アプリが読めないデータベースに対して DDL を実行することは決してありません。リカバリモードでのネイティブな終了はクリーンに終了します（この時点ではトレイがまだ作成されていません）。（[#4575](https://github.com/farion1231/cc-switch/pull/4575)）

#### ローカルプロキシのリクエストオーバーライド（カスタムリクエストヘッダーとリクエストボディ）

プロバイダー設定で、カスタムリクエストヘッダーとリクエストボディのオーバーライドを定義できるようになり、ローカルプロキシが転送時に適用します。Claude と Codex のプロバイダーフォームの新しいフィールドから公開します。入力は検証を経て、その中にセキュリティに敏感なリクエストヘッダーの上書きを防ぐ保護対象リクエストヘッダーのリストを含みます。（[#4589](https://github.com/farion1231/cc-switch/pull/4589)）

#### 火山方舟 Coding / Agent Plan 使用量照会

使用量パネルから火山方舟（Volcengine Ark）の Coding Plan と Agent Plan のクォータを照会できるようになりました。方舟のコントロールプレーン OpenAPI（`open.volcengineapi.com`）が要求するのは推論 API key ではなくアカウント単位の AccessKey 署名であるため、使用量スクリプトに独立した AK/SK 入力欄を新設し、火山 IAM のキー管理コンソール（`https://console.volcengine.com/iam/keymanage`）へ直接飛べるクリック可能なリンクを添えました。プロキシは火山署名 V4（AWS SigV4 の変種: 固定された canonical header 順、`HMAC-SHA256` アルゴリズム、`ark` サービス scope）を実装しています。まず `GetAFPUsage`（Agent Plan の 5 時間 / 週 / 月クォータ）をプローブしてプランを自動判定し、失敗した場合は `GetCodingPlanUsage` へフォールバックして `Level` フィールドからウィンドウラベルを解析し（`ResetTimestamp <= 0` にはガードを設けます）、あわせて使用量フッター、トレイメニュー、4 言語に `monthly` 階層のラベルを補いました。

#### models.dev からのモデル価格インポート

「価格を追加」パネルに「models.dev からインポート」ボタンを新設しました: `https://models.dev/api.json` を取得し、カタログ全体の全文検索に対応し、選択した項目を手入力と同じ `update_model_pricing` 経路でインポートします。インポートされた model id は、バックエンドの `clean_model_id_for_pricing` ルール（プロバイダープレフィックスの除去、小文字化、`:` サフィックスの切り捨て、`@` を `-` へマッピング、`[1m]` マーカーの除去）で正規化されるため、保存される行がコスト帰属クエリと本当にマッチするようになります。あわせて、「範囲ごとのゼロコストバックフィル」を、精密な SQL 文字列マッチではなく Rust 側で元の model エイリアス（ルーティングプレフィックス、`:free` 変種、日付サフィックス）でマッチするように修正したため、新しい価格のエイリアス行が次回起動時のバックフィルを待たず即座に課金されるようになりました（[#4017](https://github.com/farion1231/cc-switch/issues/4017) を修正）。（[#4079](https://github.com/farion1231/cc-switch/pull/4079)）

#### ネイティブ Windows ARM64 ビルド

配布物にネイティブの Windows ARM64 制品が含まれるようになり、ARM アーキテクチャの Windows デバイスは対応するネイティブビルドを入手でき、x64 エミュレーションに頼る必要がなくなりました。リリースマトリクスも各プラットフォームが独立して走るように変更し（fail-fast を無効化）、あるジョブがキー欠如で失敗しても（fork での macOS 署名など）、まだ完了していない同列のジョブをまとめてキャンセルしないようにしました。（[#3950](https://github.com/farion1231/cc-switch/pull/3950)）

#### カスタム日付範囲のリアルタイム終了時刻

カスタム日付範囲セレクタに「終了時刻を現在時刻に追従」チェックボックスを新設しました。有効にすると終了時刻は読み取り専用になり、今この瞬間に自動追従するため、使用量データは選択した起点から現在までのリアルタイムの消費を常に反映します。これは Coding Plan の 5 時間クォータウィンドウで特に有用です。`liveEndTime` は React Query のキャッシュキーに取り込んだため、リアルタイム範囲と終点が同じ固定範囲が同一の古いキャッシュ項目を共有することはなくなりました。（[#4438](https://github.com/farion1231/cc-switch/pull/4438)）

#### セッション詳細ヘッダーにソースファイル名を表示

セッション詳細ヘッダーが、プロジェクトディレクトリの隣にセッションログのファイル名を表示するようになりました（ホバーで完全パスを確認、クリックでコピー）。これにより、画面から直接、基礎となる JSONL ファイルを特定して開けます。~70 文字の Codex rollout のような空白を含まない長いファイル名は `max-w-[200px]` で切り詰め、狭いウィンドウで操作ボタン領域へあふれ出るのを防ぎます。（[#4113](https://github.com/farion1231/cc-switch/pull/4113)）

#### インポートボタンの未管理 Skill ヒント

トップバーの Skills インポートボタンが、ローカルにインポート可能な未管理の Skill が存在するとき、緑のドットとヒントを表示するようになり、ディスク上の Skill がまだ管理対象になっていないことが一目で分かります。このスキャンはマウント時に一度実行され、複数のナビゲーションをまたいで共有され（30s の `staleTime` + `keepPreviousData`）、ディスク IO の重複を避けます。

#### OpenCode Go サブスクリプションプリセット

OpenCode Go（`opencode.ai/zen/go`）プリセットを追加し、Claude、Codex、OpenCode をカバーし、そのまま貼り付けられる素の API key（OAuth なし）を使用します。Codex プリセットは `openai_chat` 変換を使い、GLM / Kimi / DeepSeek / MiMo のモデルカタログを備え（静的な `codexChatReasoning` は付けず、モデルごとに能力を推論します）、OpenCode は `@ai-sdk/openai-compatible` 経由で `/zen/go/v1` を指します。4 つの OpenCode Go プリセット——Claude、Claude Desktop、Codex、OpenCode——にはいずれも紹介リンクとアプリ内宣伝文を付けました。宣伝バナーは `partnerPromotionKey` だけで表示できるようになり（`isPartner` への紐付けを解除）、あるプリセットが金色の有料パートナースターを得ずに紹介宣伝を表示できるようになりました（これにより既存の MiniMax 宣伝も再表示されます）。

#### Prime-Partner プリセットバッジとソート

第一方 Moonshot Kimi プリセット（Kimi / Kimi For Coding / Kimi K2.7 Code）が prime partner としてマークされるようになりました: 金色のスターは表示せず、塗りつぶしの金色ハート（バッジ枠なし）を描画し、既定（Original）ソートでは公式カテゴリプリセットの後、その他より前に浮かびます。グルーピングは 3 方向の partition で実装し、各グループは内部順序を保ち、prime-partner としてもマークされた公式プリセットは公式グループにのみ残ります。

#### GLM-5.2 と Doubao Seed 2.1 の価格

シードモデル価格に GLM-5.2（[#4385](https://github.com/farion1231/cc-switch/pull/4385)）と Doubao Seed 2.1 Pro / Turbo を追加し、これらのモデルの使用量がゼロコストではなく正しく課金されるようにしました。Doubao の価格は火山公式の定価を採用し（約 7.14 のレートで換算）、`cache_creation` は 0 のままです。Doubao はキャッシュストレージを token 書き込みではなく時間で課金するためで、既存の 2.0 行も過去の記帳のために残します。

#### Kimi For Coding 自動圧縮ウィンドウ

Kimi For Coding プリセットが `CLAUDE_CODE_AUTO_COMPACT_WINDOW` を既定で 262144 に設定するようになり、Kimi 公式ドキュメントと一致させ、`templateValues` 経由で公開して、将来のモデルや性能チューニングのためにユーザーがこの値をカスタマイズできるようにしました。（[#4401](https://github.com/farion1231/cc-switch/pull/4401)）

#### SubRouter パートナープロバイダー

SubRouter（`subrouter.ai`、1 つの key で複数モデル・複数プロバイダーにアクセスできる AI 中継アグリゲーター）をプリセットとして追加し、管理対象の 7 アプリすべてをカバーしました——Claude Code / Claude Desktop / OpenClaw / Hermes 向けには Anthropic 形式 endpoint、Codex と OpenCode 向けには OpenAI 互換の `/v1` endpoint（`gpt-5.5`）、Gemini CLI 向けには Gemini 互換の `/v1beta` endpoint（`gemini-3.5-flash`）——自前のブランドアイコン、金色のパートナースター、4 言語の宣伝文、そして API key の登録ページへ事前入力された紹介登録リンク（`?aff=l3ri`）を備えます。（[#4522](https://github.com/farion1231/cc-switch/pull/4522)）

---

### 変更

#### 国産 Codex プロバイダーがネイティブ Responses API を使用

複数の国産プロバイダー（千問 / DashScope 百炼、小米 MiMo、火山 Doubao、美団 LongCat、MiniMax 国内 / 国際）がネイティブの OpenAI Responses endpoint を公開したため、それらの Codex プリセットを `apiFormat: "openai_responses"` へ切り替え、Responses→Chat のルーティングテイクオーバー変換を経由せず上流に直結するようにしました。不要になった `codexChatReasoning` と `modelCatalog` を外したことで、「ローカルルーティングマッピング」トグルも既定で未選択のままになります。SiliconFlow がホストする MiniMax は `openai_chat` のままです。これは MiniMax 自身の base_url ではなくサードパーティの endpoint だからです。引き続き chat を使う他のプロバイダーも、古くなった model id を更新しました（GLM 5.1→5.2、StepFun 3.5-flash-2603→3.7-flash、Ling 2.5-1T→2.6-1T）。

#### 上流形式セレクタとモデルマッピングトグルの分離

Codex プロバイダーフォームは以前、Chat 形式変換とルーティングテイクオーバー（モデルマッピング）を同じトグルに束ねていたため、ネイティブ Responses API を提供するプロバイダーが Chat Completions 変換を強制せずにモデルマッピングを使うことができませんでした。現在は「上流形式」（Chat Completions / Responses）が独立して常に見えるセレクタになり、ローカルルーティングトグルは高度なサブ領域（モデルマッピングカタログ、および形式が Chat のときの推論能力）の制御だけを担います。その初期状態は保存済みカタログの有無から導かれ、永続化フィールドは増やしません。`codexConfig` の 4 言語（zh / en / ja / zh-TW）の文言もあわせて書き直しました。

#### Doubao Seed 2.1 Pro プリセット

DouBaoSeed プリセットが、6 つのクライアントすべて（claude、claude-desktop、codex、opencode、openclaw、hermes）で `doubao-seed-2-1-pro` を指すようになり（`doubao-seed-2-0-code-preview-latest` を置き換え）、表示名を「Doubao Seed 2.1 Pro」に更新し、OpenClaw のコストフィールドを新モデルに合わせて 0.002 / 0.006 から 0.84 / 4.2 ドル毎 100 万 token へ訂正しました。

#### CTok を ETok へ改名

ベンダーによるドメイン・endpoint・商標の改名に合わせ、ユーザーに見えるブランドをすべて CTok から ETok へ移行しました（`ctok.ai`→`etok.ai`、`api.ctok.ai`→`api.etok.ai`、および内部 id、表示名、アイコン、README パートナーバナー）。各クライアントプリセットを網羅します。Codex 履歴移行のホワイトリストでは、改名後も既存ユーザーのローカルセッション履歴が正しく分類されるよう、旧 id の `ctok` を新しい `etok` と並存させたまま残します。

#### Kimi プリセットの命名統一

OpenCode と OpenClaw で以前「Kimi K2.7 Code」とマークされていた Kimi プリセットを、他のアプリと一致する「Kimi」へ改名しました（OpenCode のプロバイダー表示名もあわせて改名）。モデルラベルは引き続き「Kimi K2.7 Code」のままです。これは実際のモデルを表しているためです。

#### JSON エディタのダークモード

使用量スクリプトのダイアログ、プロバイダーフォーム、ユニバーサルプロバイダーフォーム内の CodeMirror `JsonEditor` が、`useDarkMode()` を通じてアプリのテーマに追従し、`oneDark` エディタテーマへ切り替わるようになり、アプリの他の部分がすでにダークなのにライトのままになることがなくなりました。（[#4556](https://github.com/farion1231/cc-switch/pull/4556)）

#### よりコンパクトな「プロバイダーを追加」のタイトルとフッターヒント

「プロバイダーを追加」ダイアログで、タイトルからタブ、タブからカードへの縦方向の間隔を 24px から 12px へ詰め、プリセットを選んだ後に下のフィールドを記入するよう案内する、常に見える固定フッターヒントを新設しました。`FullScreenPanel` には任意の `contentClassName` プロパティを追加し、パディングの上書きをこのパネルだけに作用させ、これを共有する他のパネルに影響しないようにしました。

#### テーマ追従の Kimi アイコン

インラインの Kimi プレースホルダーマーカーを、ベンダーが刷新したアイコンへ置き換えました。K 字形は `currentColor` を使うため、テーマのテキスト色に追従し（ライトモードは濃く、ダークモードは白く）、ブランドのアクセント色は新しい `#1783FF` に固定し、メタデータのフォールバック色もそれに合わせました。

#### Fable 5 Verified 記念バナーの削除

設定の「バージョン情報」ページが、3.16.3 で特別ビルドを示すためにアプリ名の隣に付けていた Fable 5 Verified 記念バナーを表示しなくなりました。バナー画像とそのマーカーを削除し、「バージョン情報」パネルは標準のバージョンバッジレイアウトに戻りました。

---

### 修正

#### Copilot / Codex OAuth リクエストがグローバルプロキシに従うように

`CopilotAuthManager` と `CodexOAuthManager` は構築時に `Client::new()` をハードコードしていたため、それらの認証フロー（token の交換、`/models` リストの取得、model vendor の判定、device-code と OAuth のリフレッシュリクエスト）が設定済みのグローバルプロキシを無視し、対象サービスへ直結していました。Copilot では、直結により `/models` が Claude モデルを 0 個返し、live のモデル解決が失効し、上流が `400 model_not_supported` でリクエストを拒否していました。現在は両 manager が、リクエストのたびに共有クライアント（`crate::proxy::http_client::get()`）からその場で取得するように変更され、グローバルプロキシ URL に従い、ランタイムのホット更新にも対応します。[#2016](https://github.com/farion1231/cc-switch/issues/2016)、[#2931](https://github.com/farion1231/cc-switch/issues/2931) を修正。（[#4583](https://github.com/farion1231/cc-switch/pull/4583)）

#### 圧縮されたリクエストボディとエラーボディの展開

Codex Desktop は Codex バックエンドへ認証するとき zstd 圧縮のリクエストボディを送ります。これがローカルプロキシのルーティングを壊していました。ハンドラーが生の圧縮バイトをそのまま `serde_json` で解析していたためです。プロキシは現在、JSON 解析の前にリクエストボディを展開し（gzip / br / deflate に加え、新たに zstd に対応、`gzip, zstd` のような積み重ねエンコーディングを含む）、3 つの Codex ハンドラーをカバーし、古くなった `content-encoding` / `content-length` / `transfer-encoding` リクエストヘッダーを剥がして転送器に再生成させます。上流の非 2xx のエラーボディも同様に展開されるため、圧縮されたレート制限や認証の詳細がクライアントに対して破棄・隠蔽されることがなくなりました。[#3764](https://github.com/farion1231/cc-switch/issues/3764)、[#3696](https://github.com/farion1231/cc-switch/issues/3696) を修正。（[#3817](https://github.com/farion1231/cc-switch/pull/3817)）

#### DeepSeek endpoint で `thinking: disabled` のときの 400 エラー

DeepSeek の Anthropic 互換 endpoint は、`thinking.type=disabled` と effort パラメータが共存するリクエストを HTTP 400 で拒否します。これは Claude Code 2.1.166+ で `thinking: disabled` をハードコードするサブ agent（Workflow / Dynamic Workflow）を壊していました。プロキシは現在、クライアントの意図を上書きするのではなく、公式 DeepSeek endpoint に対しては競合する `output_config.effort` / `reasoning_effort` パラメータを剥がします。サブ agent はそもそも推論の表示を必要としないためです。（[#4239](https://github.com/farion1231/cc-switch/pull/4239)）

#### Anthropic system メッセージの引き上げをロールバック

Anthropic 互換プロバイダーの `role=system` メッセージを `messages[]` からトップレベルの `system` フィールドへ引き上げる [#3775](https://github.com/farion1231/cc-switch/pull/3775) の変更をロールバックしました。DeepSeek endpoint はそもそもインラインの system メッセージをネイティブに受け付けますが、この書き換えはリクエストのプレフィックスを変えてしまいました。メッセージを元の位置に保つことで prompt プレフィックスを保持し、一見キャッシュヒット率の後退と思われる現象を回避します（[#4297](https://github.com/farion1231/cc-switch/issues/4297) を参照）。#3775 由来の、無関係な Windows テスト修正と tool-thinking-history の正規化は残します。

#### Chat ツール呼び出しの関数名欠落

一部の上流は、ストリーミングのツール呼び出し増分で空の、または欠落した関数名を送ります。これは以前、無効な Codex Chat の出力項（または `unknown_tool` フォールバック）を生んでいました。現在は累積したツール呼び出し状態が空の増分で上書きされることがなくなり、最後まで `call_id` と有効な名前を得られなかったツール呼び出しは最終化フェーズでスキップされます。ストリーミング、非ストリーミング、旧版 `function_call` の 3 経路をカバーします。（[#4159](https://github.com/farion1231/cc-switch/pull/4159)）

#### Codex のキャッシュされたツール呼び出しフィールドの復元

Codex が `previous_response_id` を参照する後続の Chat リクエストを発行するとき、その `function_call` 項が `call_id` だけを携える場合があります。履歴拡張は以前 `reasoning` / `reasoning_content` だけをバックフィルし、関数の `name`、`arguments`、`status` などのフィールドを空のまま残していました。現在は履歴からキャッシュされたツール呼び出しフィールドをすべて復元し、その呼び出しを Chat 上流向けに正しく再構築できるようにします。（[#4160](https://github.com/farion1231/cc-switch/pull/4160)）

#### config.toml 内の重複した Codex base_url 項

Codex の `base_url` を `config.toml` へ書き込むとき、以前は各セクションで一致する代入を 1 つだけ置換または削除していたため、すでに複数行の `base_url` を含むセクションでは余分な項が残り、重複が累積していました。`setCodexBaseUrl` は現在、対象セクションまたはトップレベルの一致をすべて折りたたみ（最初の 1 つを置換し、残りを削除）、TOML の `base_url` 正規表現もエスケープされた引用符を処理します。（[#4316](https://github.com/farion1231/cc-switch/pull/4316)）

#### 履歴移行が CODEX_SQLITE_HOME の状態 DB をプローブ

Codex セッション履歴の移行は、以前 `~/.codex/state_5.sqlite` と `config.toml` の `sqlite_home` の場所だけをスキャンしていたため、Codex の SQLite 状態が `CODEX_SQLITE_HOME` 環境変数で再配置されたとき、状態 DB は一度もスキャンされず、その threads は古いプロバイダーバケットに残ったままでした。サードパーティ移行と統一セッション移行の両方が共有する `codex_state_db_paths` ヘルパーが、現在は `CODEX_SQLITE_HOME` へフォールバックします（`config` 内の `sqlite_home` は引き続き優先）。

#### プロバイダーターミナルがユーザーの shell を尊重

macOS / Linux でプロバイダーターミナルを起動するとき、以前は `bash` をハードコードしていたため、zsh / fish ユーザーの rc ファイルが読み込まれませんでした。ランチャーは現在、`$SHELL` からユーザーの既定 shell を検出し（macOS は `/bin/zsh`、Linux は `/bin/bash` へフォールバック）、クリーンスタートのフラグ付きで exec します。一方、起動スクリプト自体は移植性のために POSIX `sh` を使うようにしました（fish や、`/bin/sh` が存在しないことのある NixOS など）。（[#4140](https://github.com/farion1231/cc-switch/pull/4140)、[#1546](https://github.com/farion1231/cc-switch/issues/1546) を修正）

#### Claude MCP のパスがカスタム設定ディレクトリを尊重

カスタムの Claude 設定ディレクトリが設定されているとき、MCP server の読み書きが、既定の場所ではなくそのディレクトリ配下の MCP ファイルへ解決されるようになり、MCP の状態が profile ごとに分離されます。旧ファイルに対する以前の「アクセス時コピー」移行は削除し、オーバーライドパスへ直接解決するようにしました。（[#3431](https://github.com/farion1231/cc-switch/pull/3431)）

#### 検索後にプリセット結果をクリック可能に

「プロバイダーを追加」のプリセットセレクタで検索した後、結果がクリックも選択もできなくなることがありました。入力と競合して先頭文字を飲み込んでいた（「gateway」→「ateway」など）`requestAnimationFrame` の `select()` を削除し、すぐクリックできる経路の入力オートフォーカスを復元し、検索ボックスが開いているときに Ctrl/Cmd+F を押せば再フォーカスするようにもしました。プロバイダーリストのタイピングガードも Ctrl/Cmd+F 分岐に絞り込み、Escape で引き続き検索パネルを閉じられるようにしました。（[#4315](https://github.com/farion1231/cc-switch/pull/4315)）

#### Skills ブラウズとプロバイダーカードの表示修正

いくつかの表示とインタラクションの問題を修正しました: skills.sh をブラウズ中もリポジトリ管理操作が引き続き使え、リポジトリが空の結果を返したときも更新が引き続き使え、プロバイダーカード上の長すぎるプロバイダー名やウェブサイト URL があふれずに切り詰められ、OMO のモデル変種ドロップダウンが選択ラベルを切り詰めて完全な内容をツールチップで示し、Select のメニュー項目が現在選択中の項目にチェックマークを表示します。（[#4323](https://github.com/farion1231/cc-switch/pull/4323)）

#### 設定タブ切り替え時のスクロールリセット

設定ダイアログ内でタブを切り替えると前のタブのスクロール位置が引き継がれ、新しいタブの途中で止まることがありました。現在はアクティブなタブが変わるたびに、スクロールコンテナがトップへリセットされます。（[#4165](https://github.com/farion1231/cc-switch/pull/4165)）

---

### ドキュメント

#### Kimi ピン留めスポンサーバナー

4 言語すべての README（en / zh / ja / de）の冒頭のピン留めスポンサーバナーが、これまでの MiniMax M2.7 バナーに代わって Kimi K2.7 Code になりました。文言は K2.7 Code のリリース（コーディング向けの agentic モデルで、思考 token の使用量が K2.6 比で約 30% 低減）を反映し、バナーは Moonshot CDN ではなくリポジトリ内のリソース（`assets/partners/banners/kimi-banner-en.png` / `kimi-banner-zh.png`）から提供し、`aff=cc-switch` の Moonshot コンソールを指すクリック可能な行動喚起を添えました。

#### Codex 統一セッション履歴ガイド

3 言語（zh / en / ja）のガイドを新設し、Codex 統一セッション履歴トグルの有効化時の移行（有効化時）と台帳に基づく復元（無効化時）が実際に何をするのか、なぜセッションデータが本当に削除されないのか（マーカーの変更 + 自動バックアップのみ）、そしてファイルが本当にディスク上にあるのか、それとも別のプロバイダードロワーに分類されただけなのかを照合する方法を解説しました。「セッションが消えた」という、よくある誤解に対する症状の対照表と、macOS / Linux / Windows のディスク照合コマンドを含み、v3.16.3 の「利用ガイド」release notes の冒頭項としてリンクしました。

#### Homebrew インストール手順の簡素化

インストールガイドが、`brew install --cask cc-switch` の前に `brew tap farion1231/ccswitch` を実行するようユーザーに求めなくなりました。この廃止された tap 手順を en / ja / zh のユーザーマニュアルから削除し、cask を直接インストールできるようにしました。（[#4319](https://github.com/farion1231/cc-switch/pull/4319)）

#### Star-History 世界ランキングバッジ

4 言語すべての README で、既存の Trendshift バッジの隣に star-history の世界ランキングバッジを新設し、ライト / ダークテーマの変種を付けました。

#### 火山方舟 Coding Plan キャンペーンリンク

ByteDance / 火山方舟スポンサー項目内の「中国本土の開発者はこちらをクリック」リンクが、これまでの `codingplan` 紹介 URL に代わって火山の `ai618` キャンペーンページを指すようになり、4 言語すべての README をカバーします。

#### CCSub スポンサーバナーのベクター素材

低解像度の `ccsub.jpg` スポンサーロゴをベクターの `ccsub.svg` へ置き換え、2046x648 のレターボックスから 2046x850（約 2.406:1）へ拡げ、他のスポンサー表バナーと揃えて同じ 62px の高さで描画されるようにしました。4 言語すべての README が新しい素材を指します。

---

### アップグレード時の注意

#### 国産 Codex プロバイダーのネイティブ Responses 移行

本リリースは、ネイティブ Responses endpoint を備える複数の国産プロバイダー（千問 / 百炼、小米 MiMo、火山 Doubao、美団 LongCat、MiniMax 国内 / 国際）の Codex プリセットを `openai_responses` へ切り替え、`modelCatalog` を削除しました。すでにこれらのプリセットをもとに設定済みの既存プロバイダーは影響を受けず、設定はそのまま保たれます。ネイティブ Responses（形式変換テイクオーバーを省く）へ切り替えたい場合は、プリセットからもう一度選び直して保存してください。SiliconFlow がホストする MiniMax は引き続き `openai_chat` を使い、今回の移行の対象外です。

#### データベースのバージョンが新しすぎる場合の復旧

より高いバージョンの CC Switch でデータベースを開いた後、旧版へ戻した場合、旧版は起動時に新しい「データベースのバージョンが新しすぎる」リカバリ画面に入り、そのデータベースを読めるバージョンへのアップグレードへ案内します。これは期待される動作です——最新版へアップグレードすれば正常に戻ります。

---

### リスク通知

本リリースは、リバースプロキシ系機能に関する以前のリスク通知を引き続き適用します。

**Codex OAuth リバースプロキシ**: ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**Codex サードパーティプロバイダー Chat ルーティング**: CC Switch ローカルプロキシで Codex リクエストを変換し、サードパーティプロバイダーへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダーごとに異なります。利用前に対象プロバイダーの利用規約を確認してください。

**Claude Desktop サードパーティプロバイダープロキシ切り替え**: CC Switch 内蔵のプロキシゲートウェイで Claude Desktop のリクエストをサードパーティプロバイダーへ転送する場合も、対象プロバイダーの課金・コンプライアンス・データ保持に関する規約に従う必要があります。

上記機能を有効化したユーザーは、関連するリスクを自ら負うものとします。CC Switch は、これらの機能の利用によって発生したアカウント制限、警告、サービス停止について責任を負いません。

---

### 謝辞

v3.16.4 で機能と修正を届けてくださった以下のコントリビューターに感謝します：

- [#3817](https://github.com/farion1231/cc-switch/pull/3817): 転送前にリクエストボディを展開し zstd に対応、@chenx-dust に感謝。
- [#4583](https://github.com/farion1231/cc-switch/pull/4583): Copilot / Codex OAuth モジュールがグローバルプロキシをバイパスし Claude モデルが 400 になる問題を修正、@zymouse に感謝。
- [#4589](https://github.com/farion1231/cc-switch/pull/4589): ローカルプロキシのリクエストオーバーライド（カスタムリクエストヘッダーとリクエストボディ）を追加、@mfzzf に感謝。
- [#4575](https://github.com/farion1231/cc-switch/pull/4575): データベースのバージョンが新しすぎる場合のアプリ内リカバリ画面を追加、@SaladDay に感謝。
- [#4556](https://github.com/farion1231/cc-switch/pull/4556): 複数箇所の JsonEditor にダークモードを導入、@TanKimzeg に感謝。
- [#4438](https://github.com/farion1231/cc-switch/pull/4438): カスタム日付範囲のリアルタイム終了時刻を追加、@arichyx に感謝。
- [#3950](https://github.com/farion1231/cc-switch/pull/3950): Windows ARM64 リリースのサポートを追加、@MOON-DREAM-STARS に感謝。
- [#4401](https://github.com/farion1231/cc-switch/pull/4401): Kimi For Coding プリセットに CLAUDE_CODE_AUTO_COMPACT_WINDOW を追加、@cyijun に感謝。
- [#4323](https://github.com/farion1231/cc-switch/pull/4323): Skills 管理とモデル設定のインタラクション表示を修正、@thisTom に感謝。
- [#3431](https://github.com/farion1231/cc-switch/pull/3431): カスタム設定ディレクトリの Claude MCP パスを揃える、@makoMakoGo に感謝。
- [#4159](https://github.com/farion1231/cc-switch/pull/4159): 関数名を欠く Chat ツール呼び出しをスキップ、@hueifeng に感謝。
- [#4385](https://github.com/farion1231/cc-switch/pull/4385): glm-5.2 の価格を追加、@arichyx に感謝。
- [#4079](https://github.com/farion1231/cc-switch/pull/4079): models.dev からのモデル価格インポートに対応、@kingcanfish に感謝。
- [#4315](https://github.com/farion1231/cc-switch/pull/4315): プリセット検索後に結果をクリック選択できない問題を修正、@RuixeWolf に感謝。
- [#4316](https://github.com/farion1231/cc-switch/pull/4316): 重複した Codex base_url 項を防止、@jeffwcx に感謝。
- [#4140](https://github.com/farion1231/cc-switch/pull/4140): プロバイダーターミナルがユーザーの shell を尊重するように、@zkforge に感謝。
- [#4113](https://github.com/farion1231/cc-switch/pull/4113): セッション詳細ヘッダーにソースファイル名を表示、@xu-song に感謝。
- [#4160](https://github.com/farion1231/cc-switch/pull/4160): Codex のキャッシュされたツール呼び出しフィールドを復元、@chen-985211 に感謝。
- [#4239](https://github.com/farion1231/cc-switch/pull/4239): DeepSeek endpoint で thinking:disabled のとき effort パラメータを剥がす、@maskshell に感謝。
- [#4165](https://github.com/farion1231/cc-switch/pull/4165): 設定タブ切り替え時にスクロールをリセット、@Muleizhang に感謝。
- [#4319](https://github.com/farion1231/cc-switch/pull/4319): 廃止された Homebrew tap 手順を削除、@tianpeng-dev に感謝。
- [#4522](https://github.com/farion1231/cc-switch/pull/4522): SubRouter プロバイダープリセットを追加、@abingyyds に感謝。

v3.16.3 リリース後に Codex プロキシ経路、使用量の課金、ローカルプロキシの堅牢性、プラットフォーム互換性の問題を報告してくださったすべてのユーザーにも感謝します。今回の多くのパッチは、こうした実際の利用シーンから得られた再現の手がかりに基づいています。

---

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードしてください。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64 / ARM64                         |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                         |
| ---------------------------------------- | -------------------------------------------- |
| `CC-Switch-v3.16.4-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー |
| `CC-Switch-v3.16.4-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます   |

Windows ARM64 デバイスをお使いの場合は、ファイル名に `arm64` 識別子が含まれる対応する制品を選択してください。

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.16.4-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.16.4-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary      |
| `CC-Switch-v3.16.4-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名にアーキテクチャ識別子が含まれているため、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.16.4-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.4-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                          |
| --------------------------------------- | ----------- | ------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                   |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接起動、または AUR を使用                             |
| その他 / 不明                           | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                 |
</content>
</invoke>

## [3.16.3] - 2026-06-14

> 🎉 **CC Switch が 100,000 Star を突破しました！**
> すべてのユーザー・コントリビューター・Star をくださった方々に感謝します —— 皆さんのおかげでここまで来ました。🙏

> 💎 **本リリースは Claude Fable 5 モデルの協力のもとで開発されました**——重要かつ間違えやすいロジックの整理を手伝ってくれました: ルーティングテイクオーバー時に本物の上流モデルで課金する帰属チェーン、形式変換経路でのキャッシュ token の計上と重複排除、アプリ内更新の再起動デッドロック、そして Codex 統一セッション履歴の移行 / 復元の不変条件です。本リリースの「バージョン情報」ページに **Fable 5 Verified** バッジを新設したのもこのためです。

> v3.16.2 でデータの可搬性と使用量の可観測性を広げたのに続き、本リリースは「使用量の課金を本当に正確にする」ことに重きを置いています——本物の上流モデルで課金し、形式変換経路でのキャッシュの二重計上を修正し、Claude Code Workflow のサブ agent の使用量を統計に取り込み（schema v11）、使用量ダッシュボードを一通り刷新しました（全体に効くプロバイダー / モデルフィルタ、ブランドアイコンのツールバー、より安定した残量照会）。あわせて一連のローカルプロキシとプラットフォームの問題を補強し、カスタム User-Agent オーバーライド、Codex 統一セッション履歴のトグル、Claude Fable 5 階層を新設しました。

### 利用ガイド

本リリースでは **Codex 統一セッション履歴** のトグルを新設しました——セッションの移行 / 復元を伴い、操作を誤ると「セッションが消えた」と誤解しやすいため、まずこのガイドを読むことを強くおすすめします。また使用量統計の数え方とダッシュボードにも多くの調整を加えたので、あわせて以下をご覧ください：

- **[Codex セッション履歴の統一: 機能紹介と利用ガイド](/ja/tutorials/codex-unified-session-history-guide)**: 「統一 / 移行 / 復元」が実際に何を変えるのか、なぜデータが本当に失われないのか、そしてセッションが見えないときの自己点検と正確な復元の方法を解説します。**このトグルを使った、またはセッションが消えたと心配な方は、まずこちらをお読みください。**
- **[使用量統計](/ja/docs?section=proxy&item=usage)**: 使用量ダッシュボードのデータソース（プロキシログ、セッション同期）と集計の仕組みを確認できます。本リリースで全体に効くプロバイダー / モデルフィルタを追加し、ルーティングテイクオーバー時の本物の課金モデルを表示するようにしました。
- **[設定](/ja/docs?section=getting-started&item=settings)**: カスタム User-Agent オーバーライド、Codex 統一セッション履歴などのトグルは、プロバイダーフォームの高度なオプションと設定ページにあります。

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

### 概要

CC Switch v3.16.3 は v3.16.2 に続くメンテナンスアップデートです。前リリースではデータの可搬性と使用量の可観測性の拡張に集中しましたが、本リリースは「使用量の課金を本当に正確にする」ことに重きを置いています——上流が返すエイリアスではなく本物の上流モデルで課金し、形式変換（Chat / Responses / Gemini を Anthropic へ）経路でのキャッシュ token の二重計上を修正し、Claude Code Workflow のサブ agent の使用量をローカル統計に取り込み、schema v11 で各レコードが実際に使用した課金根拠を永続化しました。使用量ダッシュボードもこれにあわせて一通り刷新し、全体に効くプロバイダー / モデルフィルタ、ブランドアイコンのツールバー、より安定した残量照会（失敗時の再試行 + 前回成功した結果の保持）を追加しました。

さらに本リリースでは、一連のローカルプロキシの堅牢性に関する問題（Content-Type が誤ってラベル付けされた SSE レスポンスの集約、Codex `/responses` のテキスト専用モデル向け画像整流、Codex OAuth 認証情報とテイクオーバー残留の復元、Hermes 設定の重複 YAML キー）を補強し、プロバイダー設定まわりを作り直し（カスタム User-Agent オーバーライド、Codex フォームの高度なオプションへの統合、プリセット検索とソート、Claude Fable 5 階層）、Codex 統一セッション履歴のトグルを新設し、アプリ内更新のハング、Codex のアップグレードによるインストール破損、macOS の重複ターミナルウィンドウなどの問題を修正しました。

### ハイライト

- **使用量の課金がより正確に**: ルーティングテイクオーバーのトラフィックを本物の上流モデルで課金するようになり（上流が返すエイリアスではなく）、形式変換経路でキャッシュ token を input に二重計上しなくなり、Claude Code Workflow のサブ agent の使用量も統計に取り込みました——schema v11 で課金根拠を永続化します。
- **使用量ダッシュボードの刷新**: プロバイダー / モデルフィルタをリクエストログテーブルから全体フィルタへ引き上げ、アプリフィルタをブランドアイコンに変更し、残量照会に失敗時の再試行と「前回成功した結果の保持」を追加して、一度のネットワークのゆらぎでカードが赤くならないようにしました。
- **カスタム User-Agent オーバーライド**: プロバイダーにカスタム UA を設定でき、転送・接続性チェック・モデル一覧の 3 か所で一貫して有効になり、UA ホワイトリストで制限する Coding Plan 上流を通過できます（これにより Codex「Kimi For Coding」プリセットを復活させました）。
- **Codex 統一セッション履歴**: 公式 Codex セッションとサードパーティセッションが同じ resume 履歴バケットを共有できる任意のトグルを新設し、既存セッションの任意移行と台帳に基づく精密な復元を備えます。
- **プロキシとプラットフォームの補強**: 誤ラベルの SSE レスポンスの集約、Codex 画像整流、テイクオーバー残留の復元、Hermes YAML 重複排除。アプリ内更新が「再起動中」でハングしなくなり、Codex のアップグレードでインストールを壊さなくなりました。

### 追加機能

#### カスタム User-Agent オーバーライド

プロバイダー設定でカスタム User-Agent を設定できるようになり、プロキシがリクエスト転送、接続性チェック、モデル一覧（`GET /v1/models`）の 3 つの経路で一貫して適用します。これにより、UA ホワイトリストで制限する Coding Plan 上流で「検出は失敗 / モデル一覧は 403 なのにプロキシ本体は正常に動く」という不整合が起きなくなります。Claude と Codex のフォームはいずれも高度なオプションでこのフィールドを公開し、厳選した UA プリセットのドロップダウン（Claude Code / Kilo Code など UA ホワイトリストを通過できるファミリー）とリアルタイムで非ブロッキングな形式検証を備えます。公式プリセットへ切り替えると残っていたカスタム UA は破棄され、リクエストヘッダーを密かに変更しないようにします（[#3671](https://github.com/farion1231/cc-switch/pull/3671)）。

#### Codex 統一セッション履歴

任意のトグル（設定 → Codex アプリ拡張）を新設し、公式 Codex セッションと CC Switch のサードパーティセッションが同じ resume 履歴バケットを共有できるようにしました。resume セレクタが両者を互いに隠さなくなります。有効化すると、live の `config.toml` は公式の実行を、内蔵 OpenAI プロバイダーをミラーした共有 `custom` model_provider へルーティングします（`auth.json` は変更しません）。デフォルトでは今後のセッションにのみ有効です。有効化ダイアログには既存の公式セッションを共有バケットへ移行できるチェックボックスがあり（世代ごとのバックアップ付き）、無効化ダイアログにはバックアップ台帳に基づく精密な復元が用意されています——バックアップ内で `openai` として記録されたセッションのみを巻き戻し、有効化中に新規作成されたセッションは決して変更しません。

#### 使用量ダッシュボードの全体プロバイダー / モデルフィルタ

プロバイダーフィルタとモデルフィルタを、リクエストログテーブルの内部からトップバーへ引き上げ、Hero サマリー、トレンドグラフ、リクエストログ、2 つの統計タブ全体に効くようにしました。ダッシュボード全体を特定のソースとモデルで絞り込めます。ソースは表示名で厳密に一致するため「Claude (Session)」のようなセッションのプレースホルダー行も選択でき、モデルは有効な課金モデルで一致し、モデルのドロップダウンは選択したソースに応じてカスケードし、どちらの一覧も現在の期間にデータがある選択肢のみを表示します。

#### モデル価格シードの刷新

`seed_model_pricing` の全件価格点検を実施しました: 9 個のモデルの価格を新規追加し（Claude Fable 5、Grok 4.3、Mistral Medium 3.5 / Small 4、Qwen 3.7 Max/Plus などを含む）、各ベンダー公式の定価に合わせて既存価格 28 か所を訂正し（GLM、Grok、MiMo、Doubao、Kimi、MiniMax、Mistral、Qwen）、使用量コストの見積りをより正確にしました。各変更はシード（新規インストールに影響）を更新すると同時に、`repair_current_model_pricing` に旧→新のガードを 1 件追加します（既存データベースを修復し、ユーザーが手動で編集した行は上書きしません）。

#### Claude Fable 5 モデル階層

プロバイダーフォームは、Claude Code と Claude Desktop の両プロキシ経路で `claude-fable-5` を 4 つ目のモデルマッピング階層として公開するようになりました。フォールバックチェーンは fable → opus → default で、公式の降格と一致し、Claude Desktop 1.12603.1+ の検証器で `fable-` プレフィックスを許可しました。4 言語のフォールバックヒントも明確化しました: サードパーティの endpoint である階層を空のままにすると、その階層のモデル名がそのまま透過されて 404 になります（[#3980](https://github.com/farion1231/cc-switch/issues/3980)、[#4026](https://github.com/farion1231/cc-switch/issues/4026)、[#4049](https://github.com/farion1231/cc-switch/issues/4049)）。

#### Unity2.ai パートナープロバイダー

Unity2.ai（AI API 中継のパートナー）をプリセットとして追加し、管理対象の 7 アプリすべて（Claude Code、Codex、Gemini、OpenCode、OpenClaw、Claude Desktop、Hermes）をカバーしました。各プリセットには紹介登録リンクを付け、4 言語でパートナー宣伝文を補いました。Codex は素の base URL を使用し（このゲートウェイはルートパスに `/responses` を公開）、OpenCode / OpenClaw / Hermes は `/v1` chat-completions の endpoint を使用し、`gpt-5.5` を既定モデルとします。

#### Kimi K2.7 Code モデル

`kimi-k2.7-code` モデル（入力 $0.95 / 出力 $4.00 / キャッシュ読み取り $0.19、100 万 token あたり、256K コンテキスト）を新規追加し、6 つの公式 Moonshot Kimi プリセットすべて（Claude Code、Codex、Claude Desktop、Hermes、OpenCode、OpenClaw）をこれに向けました。OpenCode / OpenClaw のプリセットは「Kimi K2.7 Code」へ改名しました。価格シードは起動時の冪等な挿入経路で有効になるため、既存ユーザーは移行なしで新価格を取得できます。

#### Codex「Kimi For Coding」プリセットの復活

Codex「Kimi For Coding」プリセット（`openai_chat`、`kimi-for-coding`、256K コンテキスト）を再追加し、思考モードをデフォルトで有効にしました。以前これを削除したのは、このコーディング endpoint が Codex 既定の `codex-cli` User-Agent を 403 で拒否するためでしたが、現在はプロキシテイクオーバー + カスタム User-Agent オーバーライド（ホワイトリストの UA、例 `claude-cli/*` に設定）を使えば正常に使えます。

#### リクエスト詳細での課金モデル監査

リクエスト詳細パネルは、「リクエストされたモデル」「課金モデル」がレスポンスのモデルと一致しないときにそれらをすべて表示するようになり、ルーティングテイクオーバーが生む請求を使用量画面から直接照合できます。

#### プリセットプロバイダーの検索とソート

プリセットプロバイダーのセレクタが、検索・ソート可能な一覧になり、インライン検索ボックスを備えました（虫眼鏡アイコンで切り替え、ESC または外側クリックで畳む）。ボタンはレスポンシブグリッドに変わってサイズが統一され、既定アイコンを表示します。検索はプロバイダーの表示名 / 生の名前のみに一致するため、URL の断片や共有のカテゴリラベルがノイズ一致を生まなくなります（[#3975](https://github.com/farion1231/cc-switch/pull/3975)、[#4183](https://github.com/farion1231/cc-switch/pull/4183)）。

#### Claude Mythos 5 の価格

内蔵のモデル / 価格表に `claude-mythos-5` モデル（入力 $10 / 出力 $50、100 万 token あたり；キャッシュ読み取り $1.00、キャッシュ書き込み $12.50）を登録し、使用量統計が正しく課金・表示できるようにしました（[#4077](https://github.com/farion1231/cc-switch/pull/4077)）。

#### Fable 5 Verified バッジ

設定の「バージョン情報」ページが、アプリ名とバージョンの隣に Fable 5 Verified バッジを表示し、これが特別ビルドであることを示すようになりました。バージョンバッジもアプリ名の下に中央揃えしました。

### 変更

#### Claude Desktop の使用量を Claude に折りたたみ

ダッシュボードは独立した「Claude Desktop」バケットを表示しなくなりました——これは常に不完全な数字しか表示できませんでした（Desktop のチャット使用量はそもそもプロキシを経由せず、その Code タブのセッションは内蔵の Claude Code ランタイムが共有の `~/.claude/projects` ディレクトリへ書き込んでいるだけです）。Desktop のプロキシトラフィックは表示上 `claude` に折りたたまれますが、記帳層はルーティングテイクオーバー課金の監査のために引き続き自身の `app_type` で記録し、本物の値はリクエスト詳細パネルで確認できます。

#### 軽量化したプロバイダーヘルスチェック

プロバイダーヘルスチェックは、本物のストリーミングモデルリクエストを送らなくなりました（多くのサードパーティプロバイダーが 401/403/WAF でブロックし、利用不可の誤検知を生むため）。代わりにプロバイダーの `base_url` へ軽量な HTTP 到達性プローブを 1 回行います: あらゆる HTTP レスポンスを到達可能とみなし、DNS / 接続 / TLS / タイムアウトのみを失敗とします。公式プロバイダー（OAuth を使用し、base_url が意図的に空で、信頼できる到達性ターゲットがない）は接続性チェックのボタンを隠します。従来の「本物のリクエストを送る」確認ダイアログ、テストモデル / プロンプトのフィールドは削除し、劣化レイテンシのしきい値を 6s、タイムアウトを 8s としました。この到達性チェックは決してサーキットブレーカーをリセットしません——到達可能 ≠ 利用可能（403 を返す host は到達可能でも、本物のトラフィックには壊れています）。フェイルオーバーの判定は引き続き本物のプロキシトラフィックのみで駆動されます。

#### Codex の高度なオプション領域の統合

Codex プロバイダーフォームは、ローカルルーティング、モデルマッピング、推論オーバーライド、カスタム User-Agent を展開可能な高度なオプション領域に折りたたみ、Claude フォームと揃えました（UA が設定されているか、ローカルルーティングが有効なときは自動展開）。カスタム User-Agent はネイティブ Responses プロバイダーでも設定できるようになりました。以前は `openai_chat` ルーティングを有効にしたときにしか触れられませんでした。

#### 使用量ツールバーとレイアウトの刷新

アプリフィルタはブランドアイコン（ProviderIcon 経由、「すべて」はグリッドアイコン）で描画するように変更し、狭いウィンドウで折り返すと見栄えの悪かったテキストタブを置き換えました。使用量 Hero も選択したアプリのブランドアイコンを表示し、Codex のテーマ色をエメラルドからニュートラルグレーへ変更して、OpenAI のモノクロブランドに合わせました。クリックで循環切り替えしていた更新ボタンは、ローカライズした「オフ」ラベルを持つドロップダウン選択に変更し、トップバーのコントロールも圧縮して幅のグループを揃え、長すぎる日付範囲のラベルは省略表示するようにしました。

#### バージョン情報パネルの読み込みを高速化

設定の「バージョン情報」パネルが段階的に読み込むようになりました: アプリのバージョンバッジは解決した瞬間に表示され、ツールのプローブを待たなくなります。各ツールカードは自身のバージョン検出が完了した時点で即座に更新されます（プローブは直列ではなく並行に実行）。プローブ結果はアプリのセッション中、10 分の TTL 付きでキャッシュされるため、「バージョン情報」タブを再度開くとキャッシュ値を再利用し、期限切れの項目だけをバックグラウンドで再検証します。毎回 6 つのツールすべてを再プローブすることはなくなりました。

#### 火山方舟 Coding Plan の宣伝更新

火山方舟（Volcengine Ark）プリセットを 6 アプリすべてで新しい Coding Plan 招待リンクへ更新し（旧 Agent Plan / キャンペーンリンクを置き換え）、4 言語でパートナー宣伝文を刷新しました（2 か月 75% 割引 + 招待コード 6J6FV5N2）。製品名も Agent Plan から Coding Plan へ訂正しました。

#### MiniMax を通常プロバイダーへ降格

MiniMax の金色のパートナースター印と API key 宣伝バナーを削除し（全プリセットから `isPartner` フラグを除去）、引き続き通常の `cn_official` プロバイダーとしてアイコンとテーマを保持します。宣伝文は休眠状態のまま残し、必要であれば 1 行で提携関係を再有効化できます。

#### LemonData を削除、SudoCode を降格

LemonData プロバイダープリセットを完全に削除し（宣伝文、アイコン、スポンサー項目もあわせて）、SudoCode をパートナーから通常の `third_party` プロバイダーへ降格しました（`isPartner` フラグと宣伝文を外し、アイコンは保持）。

#### AtlasCloud Codex GLM 5.1 のコンテキストウィンドウ

AtlasCloud Codex プリセットの `zai-org/glm-5.1` モデルに 200,000 token のコンテキストウィンドウを宣言し、ほかの GLM 5.1 プリセット項目に揃えました。

### 修正

#### ルーティングテイクオーバーのトラフィックを本物の上流モデルで課金

リクエストが別の上流へルーティングされた場合（env モデルマッピング、Claude Desktop ルーティング、Copilot 正規化、Codex chat オーバーライド）、プロキシは以前、上流が返したモデルで帰属・課金していたため、kimi / glm の token を `claude-*` として記録・課金し、コストが約 5〜25 倍に過大評価されていました。現在は転送器が本物のアウトバウンドモデルを捕捉し、「上流が返した値 → アウトバウンドモデル → クライアントのエイリアス」の順で帰属し、各行に実際に使用した課金根拠を永続化します（schema v11）。この根拠はコストのバックフィルと 30 日 rollup のプルーニングまで一貫して使われます。Claude Desktop のトラフィックも自身の `app_type` で記録されるようになり、その価格オーバーライドが正しく効くようになりました。

#### 形式変換経路での使用量計上

プロキシの各形式変換経路（Chat、Responses、Gemini を Anthropic へ）での token / キャッシュの計上を監査・修正しました。プロキシは実際に返ったモデルを記録し、`stream_options.include_usage` を注入して OpenAI 互換の上流がストリーミング時に usage を吐くようにし、Claude←OpenAI 経路では `cache_read` と `cache_creation` を input から除外してキャッシュ token の二重計上を防ぎ、Gemini のキャッシュ済みプロンプト token を差し引き、完全にキャッシュヒットしたリクエストも引き続き記録し、過去にリクエスト数を水増ししていた合成の全ゼロ usage をスキップするようになりました（[#2774](https://github.com/farion1231/cc-switch/pull/2774)）。

#### アプリ内更新がハングしなくなった

アプリ内から更新をインストールするとき、「再起動中」の画面でハングしなくなりました——以前は新版がインストール済みなのに、手動で強制終了せざるを得ない状況が起きていました。ダウンロード—インストール—再起動の一連の流れは、完全にバックエンドで実行するようになり（`install_update_and_restart` コマンドを新設）、プラットフォームごとにインストール順序を決め、再実行の前にまず単一インスタンスロックを破棄します。アプリパッケージがすでに置き換えられた後に古い WebView が JS を走らせ続けることに依存しなくなりました。終了リクエストも分類して、再起動リクエストが Tauri の既定フローに落ちるようにし、ウィンドウ状態プラグインのミューテックスでデッドロックしないようにしました（[#4069](https://github.com/farion1231/cc-switch/pull/4069)、[#4074](https://github.com/farion1231/cc-switch/pull/4074)）。

#### Codex のアップグレードがインストールを壊さなくなった

設定の「バージョン情報」ページから Codex をアップグレードしても、「Missing optional dependency @openai/codex-…」エラーを投げなくなりました。アップグレードのチェーンは以前まず `codex update` を実行しますが、これは npm インストール下では実質的に素の再インストールであり、対応するプラットフォームのバイナリがインストールされていなくても成功を報告していました。現在は Codex を「self-update 優先」経路から除外し、runnable 検出が「アンインストール + 再インストール」の自己修復を駆動するようにしました（npm 管理のインストールに限定）。これが、欠けたプラットフォームバイナリを本当に補える唯一の修正です。

#### テイクオーバー時に Codex OAuth 認証情報を保持

Codex プロバイダーでプロキシテイクオーバーを有効にするとき、`ANTHROPIC_AUTH_TOKEN` プレースホルダーを剥がさなくなりました——以前これはホットスイッチ、新規インストール、そして旧バージョンがすでに剥がしてしまった live 設定で、Claude Code のログインを壊していました。現在は管理対象（非 Copilot）の Codex プロバイダーに対して、URL のみのプロバイダーを含め無条件にこのプレースホルダーを注入します。GitHub Copilot の挙動（API_KEY のみ）は変わりません（[#3789](https://github.com/farion1231/cc-switch/pull/3789)、[#3784](https://github.com/farion1231/cc-switch/issues/3784)）。

#### 設定ディレクトリをまたぐ切り替えでのテイクオーバー残留の復元

プロキシテイクオーバーが有効なときに設定ディレクトリを変更してアプリを再起動しても、Claude / Codex / Gemini を失効したローカルプロキシに向けたままにしなくなりました。現在は旧インスタンスが再起動の前にテイクオーバーされた live ファイルを先に復元し、初回実行のインポートはテイクオーバープレースホルダーをプロバイダーとして永続化することを拒否し、SSOT の復元も書き戻す前に、現在のプロバイダーの設定にプレースホルダーが含まれないことを検証します（[#4076](https://github.com/farion1231/cc-switch/pull/4076)）。

#### 形式変換フォールバックでの誤ラベル SSE レスポンスの集約

Claude / Codex の形式変換を経たリクエストで、MaaS ゲートウェイが `stream:false` のリクエストを強制的にストリーミングし、非 SSE の Content-Type で SSE レスポンスボディを返したとき、難解な 422「Failed to parse upstream response」で失敗しなくなりました。プロキシは解析失敗時に SSE かどうかを検出し、チャンクを単一の JSON に集約してから既存の変換器を走らせ、クライアントが引き続き有効な非ストリーミングレスポンスを受け取れるようにします。残った解析失敗には content-type、エンコーディング、レスポンスボディの抜粋などの診断情報を付け、deflate のデコードも先に zlib を、次に素のストリームを試すように変更しました（[#2234](https://github.com/farion1231/cc-switch/pull/2234)）。

#### Hermes 設定の重複 YAML キー

Hermes 設定の書き込みは、重複したトップレベルキー（`mcp_servers` など）を累積しなくなりました。これは「Failed to parse Hermes config as YAML: duplicate entry with key」エラーを引き起こしていました。セクションの置換は、追加へ退化する代わりに、残りのテキストから古いコピーをすべて取り除くようになりました。重複排除のセーフティネットは LF と CRLF の行末を両方処理します。修復時には最後（最新）のコピーを保持し、Hermes 自身の PyYAML ベースの「後勝ち」セマンティクスに揃えます（[#3267](https://github.com/farion1231/cc-switch/pull/3267)、[#3633](https://github.com/farion1231/cc-switch/issues/3633)、[#2973](https://github.com/farion1231/cc-switch/issues/2973)、[#2529](https://github.com/farion1231/cc-switch/issues/2529)、[#3310](https://github.com/farion1231/cc-switch/issues/3310)、[#3762](https://github.com/farion1231/cc-switch/issues/3762)）。

#### 使用量照会の堅牢性とエラーの明確さ

使用量カードは、一度の瞬間的なゆらぎだけで赤くならなくなりました: 照会は一度再試行し、ネットワーク / タイムアウト / 5xx のような一時的な失敗下では前回成功した結果を最大 10 分間表示し続けます。一方、確定的な失敗（認証、空の key、未知のプロバイダー、4xx）は即座に表面化してスナップショットをクリアし、認証情報の変更後に古い残量が再び現れるのを防ぎます。ネイティブ残量 / Coding Plan / サブスクリプション照会のタイムアウトは、応答の遅い国際 endpoint に合わせて 10s から 15s へ引き上げました。Coding Plan も空白の失敗ではなく、明確な「API key is empty」/「Unknown coding plan provider」エラーを返すようになりました。

#### 使用量スクリプトのプロバイダー認証情報の解決

カスタム JS スクリプトの使用量照会は、以前 env フィールドを推測して `{{apiKey}}` / `{{baseUrl}}` を解決していたため、認証情報を別の場所に置くアプリ（Codex の `auth.OPENAI_API_KEY` に加え `config.toml` の base_url など）は、プロバイダーが完全に設定されていても常に空の値となり失敗していました。スクリプト照会とそのテスト / プレビューは、ネイティブ残量経路と同じアプリごとの認証情報リゾルバを再利用するようになり、スクリプト内で明示的に記入した非空の値は引き続き優先されます（[#1479](https://github.com/farion1231/cc-switch/pull/1479)）。

#### Claude Code Workflow サブ agent の使用量集計

ローカル（プロキシなし）のセッションログ使用量集計は、以前 Claude Code Workflow のサブ agent のトラフィックを取りこぼしており、全体の使用量が約 4.1% 過小評価されていました（workflow / subagent のセッションレコードに集中）。スキャナーはさらに一段深い `subagents/workflows/wf_*/` のレコードディレクトリまで掘り下げるようになり、パーサーも `stop_reason` を欠いているがすでに input / キャッシュ token のコストを生んだ assistant メッセージを捨てなくなりました。重複排除のロジックは変わらないため、重複計上はしません。

#### Codex `/responses` のテキスト専用モデル向け画像整流

画像を伴い、テキストのみ対応の OpenAI-chat モデル（DeepSeek `deepseek-v4-flash` など）へルーティングされた Codex `/responses` リクエストが、HTTP 400「unknown variant `image_url`」で失敗しなくなりました。メディア整流器が Codex アダプターもカバーするようになり、responses の `input` 内の `input_image` ブロックをスキャンします。これにより、既知のテキスト専用モデルに対しては画像をプロアクティブに剥がし、上流が「画像非対応」を報告したときにも画像を置き換えて再試行できます。

#### 智譜 Coding Plan のクォータウィンドウの誤ラベル

智譜 Coding Plan ビューは、各週周期の最後の数時間で 5 時間ウィンドウと週ウィンドウを取り違えてラベル付けしなくなりました。両ウィンドウは今や明示的な `unit` フィールドで分類され（3 = 5 時間、6 = 週）、リセット時刻の昇順ソートに頼らなくなりました——後者はユーザーが週クォータを最も照会するタイミングで、ちょうど両者を取り違えてラベル付けしていました。フィールドが欠けているときは引き続き従来のリセット時刻ヒューリスティックへフォールバックします（[#3036](https://github.com/farion1231/cc-switch/pull/3036)）。

#### macOS の重複プロバイダーターミナルウィンドウ

macOS でプロバイダーターミナルを起動するとき、コマンドセッションの隣に空のウィンドウをもう 1 つ開かなくなりました。Terminal.app はコールドスタート時に `activate` ではなく `launch` を使い、Ghostty は初期コマンドを使うことで、単一のセッションだけを開きます。AppleScript 経路が失敗したときのフォールバックも残してあります（[#4156](https://github.com/farion1231/cc-switch/pull/4156)）。

#### Claude Desktop モデルマッピングのプレースホルダー

Claude Desktop モデルマッピングフォームは、以前「メニュー表示名」と「リクエストモデル」の 2 列で一貫しないブランド例（DeepSeek vs Kimi）を使い、ある表示名が無関係なモデルへマッピングされるかのように見せていました。現在は両方のプレースホルダーが各行のロールから導かれ、ブランドの一貫性を保ち、軽量な Haiku 階層は flash の例を使います。

#### ポップオーバーが全画面パネルに隠れる

プロバイダープリセット検索のようなポップオーバーやツールチップが、全画面パネルの後ろに描画されてクリックが効かないように見える問題がなくなりました。これらの z-index を全画面オーバーレイの上に引き上げつつ、モーダルダイアログよりは低く保ちました。

#### ToggleRow アイコンの縮み

トグル行のアイコンは、長い説明と並んでも縮んだり歪んだりしなくなり、複数行のテキストの隣でアイコンが固定サイズを保ちます。

### ドキュメント

#### Release Notes の貢献者謝辞の復元

v3.16.1 と v3.16.2 の release notes の貢献者謝辞を 3 言語で復元しました。

### アップグレード時の注意

#### 価格ライブラリ schema v11 の自動移行

本リリースは `proxy_request_logs` に `pricing_model` 列を新設し、`request_model` + `pricing_model` で rollup を再構築しました。起動時に自動移行し、手動操作は不要です。過去の行のコストは書き込み時に確定済みで再計算されません（`app_type="claude"` の行はネイティブと変換の 2 種類のソースが混在しています）。本物だが当時課金されなかったテイクオーバー行のみがゼロコストのまま残り、価格が補われた後にバックフィルされます。

#### モデルマッピングに 4 つ目の階層（Fable 5）を追加

Claude Code と Claude Desktop のモデルマッピングは 4 階層（Sonnet / Opus / Fable / Haiku）になりました。従来の 3 階層プロバイダーは、再度開いて保存すると `claude-fable-5` 階層が補われます。この階層を空のままにすると Sonnet を継承します。注意: サードパーティの endpoint でいずれかの階層を空のままにすると、その階層のモデル名がそのまま透過されて 404 になる可能性があるため、必要に応じて記入してください。

#### 「Kimi For Coding」プリセットはプロキシテイクオーバー + ホワイトリスト UA が必要

復活した Codex「Kimi For Coding」プリセットは、既定の `codex-cli` User-Agent をそのまま使うと依然 403 になります。利用するには、プロキシテイクオーバーを有効にし、プロバイダーの高度なオプションでカスタム User-Agent をホワイトリストの UA（`claude-cli/*` など）に設定してください。

#### プロバイダーヘルスチェックのセマンティクス変更

ヘルスチェックは「本物のモデルリクエストを送る」から「HTTP 到達性プローブ」へ変わりました。到達可能 ≠ 利用可能であることにご注意ください: 403 を返す host は到達可能でも、本物のトラフィックには壊れている可能性があります。フェイルオーバーの判定は引き続き本物のプロキシトラフィックのみで駆動され、ヘルスチェックの影響を受けません。

### リスク通知

本リリースは、リバースプロキシ系機能に関する以前のリスク通知を引き続き適用します。

**Codex OAuth リバースプロキシ**: ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**Codex サードパーティプロバイダー Chat ルーティング**: CC Switch ローカルプロキシで Codex リクエストを変換し、サードパーティプロバイダーへ転送する場合、課金・コンプライアンス・データ保持に関する制約はプロバイダーごとに異なります。利用前に対象プロバイダーの利用規約を確認してください。

**Claude Desktop サードパーティプロバイダープロキシ切り替え**: CC Switch 内蔵のプロキシゲートウェイで Claude Desktop のリクエストをサードパーティプロバイダーへ転送する場合も、対象プロバイダーの課金・コンプライアンス・データ保持に関する規約に従う必要があります。

上記機能を有効化したユーザーは、関連するリスクを自ら負うものとします。CC Switch は、これらの機能の利用によって発生したアカウント制限、警告、サービス停止について責任を負いません。

### 謝辞

v3.16.3 で機能と修正を届けてくださった以下のコントリビューターに感謝します：

- [#3789](https://github.com/farion1231/cc-switch/pull/3789): テイクオーバー時に Codex OAuth 認証情報を保持、@codeasier に感謝。
- [#2774](https://github.com/farion1231/cc-switch/pull/2774): Completions を Anthropic へ変換する際に実際に返ったモデルを記録せず input token の計算が誤っていた問題を修正、@LaoYueHanNi に感謝。
- [#4069](https://github.com/farion1231/cc-switch/pull/4069): アプリ内更新後の再起動デッドロックを修正、@thisTom に感謝。
- [#4156](https://github.com/farion1231/cc-switch/pull/4156): macOS の重複プロバイダーターミナルウィンドウを修正、@thisTom に感謝。
- [#3267](https://github.com/farion1231/cc-switch/pull/3267): Hermes 設定の重複 YAML キーを修正、@que3sui に感謝。
- [#1479](https://github.com/farion1231/cc-switch/pull/1479): 使用量スクリプトのプロバイダー認証情報の解決を修正、@pa001024 に感謝。
- [#3975](https://github.com/farion1231/cc-switch/pull/3975): プリセットプロバイダーの検索とソートを追加、@Nastem に感謝。
- [#4183](https://github.com/farion1231/cc-switch/pull/4183): プリセットプロバイダーボタンの外観と検索ボックスの位置を調整、@WangJiati に感謝。
- [#4077](https://github.com/farion1231/cc-switch/pull/4077): claude-mythos-5 モデルの価格を追加、@osscv に感謝。

v3.16.2 リリース後に使用量の課金、ローカルプロキシの堅牢性、Codex のアップグレード、プラットフォーム互換性の問題を報告してくださったすべてのユーザーにも感謝します。今回の多くの修正は、実際の利用シーンから得られた再現情報に基づいています。

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードしてください。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64                                 |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                         |
| ---------------------------------------- | -------------------------------------------- |
| `CC-Switch-v3.16.3-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー |
| `CC-Switch-v3.16.3-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます   |

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.16.3-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.16.3-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary      |
| `CC-Switch-v3.16.3-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名にアーキテクチャ識別子が含まれているため、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.16.3-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.3-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                          |
| --------------------------------------- | ----------- | ------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                   |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接起動、または AUR を使用                             |
| その他 / 不明                           | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                 |

## [3.16.2] - 2026-06-07

> v3.16.1 の Codex 安定性パッチに続き、本リリースはデータの可搬性と用量の可観測性の拡張を主眼としています。S3 互換クラウド同期、OpenCode セッション用量同期、公式サブスクリプション残量テンプレートを追加し、Codex がサードパーティプロバイダーを Chat Completions ルーティングする際の堅牢性を引き続き強化しました。あわせて Windows / macOS のプラットフォーム問題を一括修正し、CherryIN・ZenMux プロバイダーを追加し、3 言語のユーザーマニュアルを全面的に刷新しました。

### 利用ガイド

本リリースではクラウド同期の S3 バックエンドと、より多くの用量統計ソースを追加しました。利用したい場合は、まず以下のドキュメントをご覧ください：

- **[設定](/ja/docs?section=getting-started&item=settings)**: 設定ページでクラウド同期（WebDAV / S3 互換ストレージ）を構成し、プロバイダー、MCP、プロンプト、スキルなどの設定を複数デバイス間でバックアップ・復元します。
- **[用量統計](/ja/docs?section=proxy&item=usage)**: 用量ダッシュボードのデータソース（プロキシログ、Codex / Gemini / OpenCode セッション同期）と統計の数え方を確認できます。

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

### 概要

CC Switch v3.16.2 は v3.16.1 に続くメンテナンスアップデートです。前リリースでは Codex 公式認証とローカルルーティングのテイクオーバーのセキュリティ問題に集中しましたが、本リリースは 2 点に重きを置いています。1 つ目はデータの可搬性と用量の可観測性の拡張で、S3 互換クラウド同期（WebDAV に並ぶ 2 つ目のクラウドバックアップバックエンド）、OpenCode セッション用量同期、公式サブスクリプション向けの残量統計テンプレートを追加しました。2 つ目は、Codex がサードパーティプロバイダーを Chat Completions ルーティングする際に露呈したエッジケースの継続的な改善で、ストリーム切断の判定、tools が空のときの `tool_choice`、カスタムツールのメタデータ、推論トークン統計、ファイル / 音声添付の変換などです。

本リリースではローカルプロキシの堅牢性に関する問題（一時ポートの解決、テイクオーバーのプレースホルダー復元ループ、Anthropic `system` メッセージの正規化、上流 413 の文言、Claude Desktop の `[1m]` モデルルーティング）を一括修正し、いくつかの Windows / macOS のプラットフォーム体験の問題に対処し、CherryIN・ZenMux の 2 プロバイダーを追加し、3 言語のユーザーマニュアルを全面的に刷新しました。

### ハイライト

- **S3 互換クラウド同期**: WebDAV に並ぶ 2 つ目のクラウドバックアップバックエンドとして S3 互換オブジェクトストレージを追加。AWS S3、MinIO、Cloudflare R2、Alibaba Cloud OSS、Tencent Cloud COS、Huawei OBS などのワンクリックプリセットを内蔵します。
- **より多くの用量データソース**: OpenCode セッション用量同期と、Claude / Codex / Gemini 公式プロバイダー向けの公式サブスクリプション残量テンプレート（明示的なトグル、デフォルトでオフ）を追加しました。
- **Codex Chat Completions ルーティングの継続的な強化**: ストリーム切断の誤判定、tools が空のときの `tool_choice` 拒否、カスタムツールメタデータの欠落、推論トークン統計の欠落を修正し、ファイル / 音声添付の変換と `/v1/models` 到達性エンドポイントを追加しました。
- **より堅牢なローカルプロキシ**: 一時ポート（port 0）の解決、テイクオーバーのプレースホルダー復元ループ、Anthropic `system` メッセージの正規化、上流 413 の文言、Claude Desktop の 1M コンテキストモデルルーティングを修正しました。
- **プラットフォームとプロバイダー**: Windows のトレイ / タスクバーアイコン、サブディレクトリスキルの更新、macOS の入力自動大文字化を修正し、CherryIN・ZenMux プロバイダーを追加しました。

### 追加機能

#### S3 互換クラウド同期

クラウド同期は WebDAV に並ぶ 2 つ目のバックエンドとして S3 互換オブジェクトストレージに対応しました。署名は自前実装の AWS Signature V4 を用い、できるだけ多くのサービスと互換性を持たせています。設定ページでは AWS S3、MinIO、Cloudflare R2、Alibaba Cloud OSS、Tencent Cloud COS、Huawei OBS、およびカスタム endpoint のワンクリックプリセットを提供し、接続テスト、手動アップロード / ダウンロード、設定変更時の自動同期（providers、endpoint、MCP、プロンプト、スキル、設定、プロキシなどの設定テーブル。用量ログのような高頻度書き込みデータは**含みません**）に対応します。S3 同期を有効化すると、実行中の WebDAV 同期は停止し、その逆も同様です（#1351）。

#### OpenCode セッション用量同期

OpenCode を用量統計のソースとして追加しました。OpenCode のローカル SQLite データベースからメッセージごとの token、コスト、モデルのデータを読み取り、用量レコードへインポートします。専用の「OpenCode」アプリフィルタタブと「OpenCode Session」データソースラベルを備えます。データベースパスは `OPENCODE_DB` と `XDG_DATA_HOME` を尊重し（全プラットフォームで既定は `~/.local/share/opencode`）、完了済みのメッセージのみをインポートし、新鮮度判定で WAL ファイルも含めるため、書き込み直後のセッションがスキップされません（#3215）。

#### 公式サブスクリプション残量テンプレート

用量照会を発行する IP とアプリ内リクエストを発行する IP が異なるとアカウント停止のリスクがある、という一部ユーザーの懸念を受けて、Claude / Codex / Gemini 公式プロバイダー向けに、CLI / OAuth 認証情報でプラン残量を照会する明示的・任意の「公式サブスクリプション」用量テンプレートを追加し、これまでの公式プロバイダーに対する暗黙の自動照会を置き換えました。このテンプレートはデフォルトでオフで、用量スクリプトのモーダルから有効化でき、更新間隔を設定できます。本機能を利用する際は、プロキシの TUN モードを有効化することを推奨します。

#### テキスト専用モデルの画像フォールバック整流器

ルーティング先のモデルがテキスト専用（明示的な宣言、または内蔵のモデル名ヒューリスティックで判定）の場合、または上流が画像入力を拒否する場合に、Anthropic の画像ブロックを `[Unsupported Image]` プレースホルダーへ置き換えるプロキシ整流器を追加し、会話の中断を防ぎます。設定ページにこのフォールバックのトグルを用意し、さらにヒューリスティック検出を制御する別のトグル（マルチモーダルモデルの誤判定を避けるためオフにできます）を用意しました。

#### ZenMux Token Plan プロバイダー

ZenMux を Token Plan 系の Coding Plan プロバイダーとして追加しました。用量スクリプトのモーダルで API key と base URL を手動入力でき、使用量 / 残量を米ドル建てでリッチに表示します（#2709）。

#### CherryIN プリセット

CherryIN アグリゲーターゲートウェイをクイック設定プリセットとして、受管 7 アプリすべてに追加しました。Claude Code / Claude Desktop / OpenClaw / Hermes は Anthropic 形式の endpoint（open.cherryin.net）、OpenCode は `@ai-sdk/anthropic`（`/v1`）、Codex は OpenAI 互換 endpoint、Gemini CLI は Gemini 互換 endpoint を使用します。公式ブランドアイコン付きで、AiHubMix の隣に配置されます（#3643）。

#### Codex CLI 到達性エンドポイント `/v1/models`

ローカルプロキシは、Codex CLI が起動時にプローブする `GET /v1/models` に応答し、CC Switch が管理する Codex モデルカタログを返すようになりました。あわせて古いカタログのガードを追加: live の `config.toml` を解析し、`model_catalog_json` が CC Switch 所有のカタログファイルを指している場合のみ提供することで、前のプロバイダーが残したカタログを Codex に見せてしまうことを防ぎます（#3818）。

#### Codex Chat のファイル・音声添付

Codex の Responses→Chat 変換は、`input_file`（`file_id` またはインライン `file_data` を持つ）と `input_audio` のコンテンツ部分を Chat Completions の対応形態へマッピングし、これまで破棄されていたトップレベルの `input_*` 項目も出力するようになりました。これにより、ファイルと音声の添付が Chat のみ対応の Codex 上流へ届きます。

### 変更

#### 用量ダッシュボードのヒーロー再設計

用量ダッシュボードのヒーロー領域とサマリーカードをよりコンパクトなレイアウトに再構成し、実トークン総量、リクエスト数、コストを最上部の 1 行にまとめました（#3426）。

#### SSSAiCode エンドポイント刷新

SSSAiCode プリセットの公式サイト、登録、API base URL を `sssaicodeapi.com` ドメインへ更新し、endpoint 候補ノード（既定 `node-hk.sssaicodeapi.com`、ほかに `node-hk.sssaiapi.com` と `node-cf.sssaicodeapi.com`）を全 7 アプリのプリセットで刷新しました。

### 修正

#### Codex Chat ストリーム切断の判定

Chat Completions 上流が `finish_reason` も `[DONE]` もなくストリームを終了した場合、CC Switch はこれを正常完了として扱わなくなりました: 本当に終了したときのみ正常に締め、部分的な出力があった場合は incomplete（`max_output_tokens`）レスポンスを、何も出力されなかった場合は失敗 `stream_truncated` イベントを発行します。遅れて届いた推論も、まだアクティブなストリーミングのツール呼び出しへバックフィルされます。

#### tools が空のときの Codex Chat `tool_choice`

Responses→Chat 変換は、最終的な tools 配列が欠落または空（すべてのツールがフィルタで除外された場合を含む）のときに `tool_choice` と `parallel_tool_calls` を破棄するようになりました。これにより、厳格な OpenAI 互換上流（vLLM、エンタープライズゲートウェイ）が「When using `tool_choice`, `tools` must be set.」で 503/400 を返すことを避けます（#3640）。

#### Codex カスタムツールメタデータの保持

カスタム Codex ツール（自由形式の `apply_patch` ツールなど）は、汎用プレースホルダーへ置き換えられる代わりに、format と grammar のメタデータを含む完全な元定義を、生成される Chat 関数の説明にコンパクトで順序の安定した JSON ブロックとして埋め込むようになりました。これにより Chat Completions 上流でも引き続き利用できます（#3644）。

#### Codex Chat 用量の `reasoning_tokens` 欠落

Chat→Responses の用量変換は、プロバイダーが `completion_tokens_details` を省略したり非オブジェクトを返したりしても、常に `output_tokens_details.reasoning_tokens`（既定 0）を含めるようになりました。これにより Codex CLI の厳格な要件を満たし、レスポンス解析の失敗と再試行の繰り返しを避けます（#3514）。

#### Codex カスタム / 検索ツールのターン跨ぎ推論

Codex Chat 履歴のターン跨ぎ推論キャッシュが、通常の関数呼び出しだけでなく、ツール呼び出しの全集合（`function_call`、`custom_tool_call`、`tool_search_call`）とその出力をカバーするようになりました。これにより `apply_patch` とツール検索の呼び出しは、`previous_response_id` で復元されるときにそれぞれの `reasoning_content` を保持します。

#### 一時ポート（port 0）の解決

プロキシが port 0（OS 割り当て）でリッスンするよう構成されている場合、テイクオーバーはまずプロキシを起動して実際のポートを取得してから live 設定とデータベースへ書き込むようになり、クライアント URL が無効な `:0` アドレスを指すことを避けます。具体的なポートがまだ解決されていない場合、Claude Desktop のゲートウェイ URL は拒否されます。

#### プロキシプレースホルダーのバックアップ / 復元ループ

前回プロキシ停止時に元の live 設定の復元に失敗し、プロキシプレースホルダーが live に残ってしまった場合でも、再度テイクオーバーする際に正常なバックアップをプロキシ設定で上書きすることはなくなり、復元時にプレースホルダーを live へ書き戻すこともなくなりました: いずれの経路もプレースホルダー状態を検知し、現在のプロバイダーを信頼できる情報源として live を再構築します。これにより、プロキシのトグルが何もしない状態になり、クライアントがローカルプロキシアドレスに固定されてしまう問題を修正しました（#3689）。

#### プロキシテイクオーバー中のプロバイダー切り替え誤ブロック

ローカルルーティングのテイクオーバー中、明示的に official と分類されたプロバイダーのみが切り替えをブロックされるようになり、endpoint が meta に存在する、またはフィールドが未入力なだけのカスタムプロバイダーまで無効化することはなくなりました。無効化された「有効化」ボタンは、以前の赤い「ブロック済み」バッジの代わりに、より軽いヒントのツールチップを表示します。

#### localhost リッスンアドレスの正規化

プロキシのリッスンアドレスを `localhost` で保存した場合、永続化前に `127.0.0.1` へ正規化されるようになり、バインドの不整合を避けます（#3016）。

#### Anthropic `system` メッセージの正規化

Anthropic 形式のプロバイダーでは、`messages` 配列内の system ロールのエントリを折りたたんでトップレベルの `system` フィールドへマージするようになり（元の順序と既存のトップレベル system を保持）、厳格な上流が先頭以外の system メッセージを拒否することを避けます。OpenAI Chat ルーティングは影響を受けません（#3775）。

#### Claude Desktop 1M コンテキストモデルルーティング

Claude Desktop は 1M コンテキスト beta が有効なとき、モデル名に `[1m]` マーカーを付加します（例: `claude-opus-4-8[1m]`）。プロキシはルーティング照合の前にこの接尾辞を除去するようになり、完全一致・エイリアス・旧名・ロールキーワードの照合がすべて正しく解決されます。これにより、会話の途中で 1M モデルへ切り替えたときの `route_unknown`（HTTP 400）の失敗を修正しました。診断用に、`route_unknown` エラーには元のモデル名を引き続き保持します。

#### Codex 413 エラーの文言

Codex 上流ゲートウェイが過大なリクエストボディを HTTP 413 で拒否したとき、プロキシはこれが CC Switch のローカル制限ではなくプロバイダーのサーバー側ボディサイズ制限であることを説明する専用メッセージを返し、実行可能な回復手順（`/compact` の実行、大きなログやインライン画像の削除、プロバイダーへの上限引き上げ依頼）を提示するようになりました。上流の生の HTML エラーページをそのまま返すことはなくなりました。

#### プロキシパネルのエラー詳細

プロキシのテイクオーバー切り替えに失敗したとき、プロキシパネルのトーストは、汎用の失敗メッセージだけでなく、バックエンドが返す具体的なエラー詳細を含めるようになりました（#3656）。

#### Copilot 無限空白検出のしきい値

ストリーミングの無限空白の中断しきい値を、連続する空白文字 20 から 500 へ引き上げました。これにより、引数に深くインデントされたコード（Python、YAML、Rust、Markdown）を含む正当なツール呼び出しが誤って中断されることを避けつつ、本物の Copilot 無限空白バグは引き続き捕捉します（#2647）。

#### サブスクリプション階層のトレイ表示

統一された階層→ラベルのマッピングにより、トレイと残量表示における公式サブスクリプション階層の表示を修正しました: Claude / Codex は 7 日ウィンドウを取りこぼさなくなり、Gemini Pro / Flash / Flash-Lite の階層は生のマシン名を漏らさなくなり、複数ウィンドウのプラン（Opus + Sonnet など）は最初の一致ではなく最悪の利用率を表示するようになりました。

#### Claude ストリームの input_tokens 過大計上

一部の Anthropic 互換ストリーミングプロバイダー（Qwen、MiniMax など）は `message_start` で完全なコンテキストを `input_tokens` として報告し、別途報告済みのキャッシュ分を二重計上して、表示上のキャッシュヒット率を不当に低下させていました。パーサーは `message_delta` のより小さい正の `input_tokens` を優先し、同じ usage ブロックのキャッシュカウントを採用するようになりました。ネイティブ Claude と OpenRouter 変換の経路は変更ありません。

#### 智譜（Zhipu）残量照会の endpoint ルーティング

智譜 Coding Plan の残量照会は `api.z.ai` にハードコードされていたため、本土プリセット（`open.bigmodel.cn`）のユーザーは国際 endpoint が到達不能なときに用量を取得できませんでした。残量リクエストは、ユーザーが構成した base URL に一致するホストへルーティングされるようになりました（#3702）。

#### MiniMax 残量 API と価格

MiniMax Coding Plan の残量を新しい残量 API に対応させました（新 API は、旧パーサーが依存していた用量カウント（階層が空になりトレイに用量が表示されなくなる）の代わりに、残り割合のフィールドを返します）。非コーディングモデル（動画など）を除外し、週次上限のないプランに対応し、MiniMax M3 モデルの既定価格を追加しました（#3518）。

#### GLM Coding Plan の endpoint とモデル取得

智譜 / Z.AI の GLM Coding Plan プリセットを `/api/coding/paas/v4` endpoint に修正し（Codex、OpenCode、OpenClaw、Hermes をカバー）、すでに `/v{N}` のバージョンセグメントで終わる base URL については、モデル一覧プローブが `{base}/models` を先に照会するようにしました（`/v1/models` はフォールバックとして保持）。これにより「モデル取得」ボタンがバージョン付き endpoint で 404 にならなくなりました（#3524）。

#### Codex モデルカタログパスの可搬性

Codex は `config.toml` に絶対パスではなく相対ファイル名 `cc-switch-model-catalog.json` のみを書き込むようになりました（Codex CLI は設定ディレクトリから解決します）。これにより、絶対パスを変換できない WSL やシンボリックリンク環境でモデルカタログが壊れる問題を修正しました（#3614）。

#### APINebula の OpenCode SDK

APINebula の OpenCode プリセットは `@ai-sdk/openai` ではなく `@ai-sdk/openai-compatible` を読み込むようになり、chat-completions のみ対応の上流で失敗する Responses API ではなく、このリレーが期待する OpenAI Chat Completions 形式でリクエストを行います。

#### Windows 終了後のトレイアイコン残留

Windows では CC Switch を終了すると、マウスを重ねるまで無効なトレイアイコンが残ることがありました。アプリは終了前にトレイアイコンを明示的に削除するようになり、プロセス終了とともにきれいに消えます（#3797）。

#### Windows タスクバーアイコン

実行時に Windows AppUserModelID を明示的に設定し、インストーラーが生成するデスクトップとスタートメニューのショートカットに同じ ID と製品アイコンを書き込みます。これにより CC Switch がタスクバーで正しいアイコンを表示し、正しくグループ化されます（#3457）。

#### Windows サブディレクトリスキルの更新チェック

Windows でインストール済みスキルをスキャンする際、バックスラッシュのパス区切りをスラッシュへ正規化するようになり、サブディレクトリにネストされたスキル（`skills/my-skill` など）が静かにスキップされず、更新チェックで一致するようになりました（#3430）。

#### macOS の入力自動大文字化

共有のテキスト Input コンポーネントで autocomplete、autocorrect、autocapitalize、spellcheck を無効化し、macOS が設定フィールドに入力された最初の文字を自動で大文字化・自動修正しないようにしました（#3626）。

#### Codex VS Code セッションプレビュー

VS Code から送信された Codex リクエストでは、注入されたリクエストの前に markdown 見出しがあると、セッションプレビューが本当のプロンプトではなく選択範囲や開いているファイルの内容を表示することがありました。バックエンドのタイトルとフロントエンドのプレビューはいずれも、最後の「## My request for Codex:」見出しに一致するようになり（IDE は本当のリクエストを最後のセクションとして注入します）、プレビューがユーザーのプロンプトを反映します（#3593）。

#### 中国語 UI の VS Code 表記

簡体字・繁体字中国語の「Claude Code プラグインに適用」の説明を、「Vscode」ではなく正しく「VS Code」と表記するよう修正し、英語・日本語の文言と揃えました（#3228）。

### ドキュメント

#### ユーザーマニュアル刷新

README の各言語版と en / zh / ja のユーザーマニュアルを刷新し、受管 7 アプリすべてを反映（紹介と概要の文面に Claude Desktop と Hermes を追加）、OpenCode の設定パスを `~/.config/opencode/`（`opencode.json`）に修正、Hermes の設定ファイルの説明を追加、言語ドキュメントを 4 言語に更新、アプリごとの MCP / プロンプト / スキルの対応状況を訂正、エクスポートがタイムスタンプ付きで用量ログを含む SQL バックアップを生成することを記載、価格モデル ID のマッチングルールを追記しました（#3411）。

#### Codex 公式認証保持ガイド

モデル通信をサードパーティ API へ切り替えつつ、Codex の公式リモート操作と公式プラグインを動作させ続ける方法を説明する中国語 / 英語 / 日本語のガイドを追加し、v3.16.1 のリリースノートからリンクしました。

#### README リンクとスポンサー表記

各言語の README のリリースノートリンクを v3.16.1 に更新し、README_ZH のスポンサーブロックで壊れていた曲線引用符文字を修正して、HTML 属性が正しくレンダリングされるようにしました（#3772）。

### アップグレード時の注意

#### S3 と WebDAV のクラウド同期は排他

クラウド同期は同時に 1 つのバックエンドのみを実行します。S3 自動同期を有効化すると、実行中の WebDAV 自動同期は停止し、その逆も同様です。以前 WebDAV を使っていた場合は、S3 へ切り替える前に両端のデータが揃っていることを確認し、旧バックエンドがまだバックアップしていると誤解しないようにしてください。

#### モデルマッピング変更後は Codex の再起動が必要

Codex は起動時に `model_catalog_json` を読み込みます。本リリースでモデルカタログを相対パスへ書き換え、`/v1/models` 到達性エンドポイントを追加しましたが、モデルマッピングテーブルを変更した後は、`/model` メニューを更新するために Codex の再起動が必要です。

### リスク通知

本リリースは、リバースプロキシ系機能に関する以前のリスク通知を引き続き適用します。

**Codex OAuth リバースプロキシ**: ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**Codex サードパーティプロバイダー Chat ルーティング**: CC Switch ローカルプロキシで Codex リクエストを変換し、サードパーティプロバイダーへ転送する場合、課金、コンプライアンス、データ保持に関する制約はプロバイダーごとに異なります。利用前に対象プロバイダーの利用規約を確認してください。

**Claude Desktop サードパーティプロバイダープロキシ切り替え**: CC Switch 内蔵のプロキシゲートウェイで Claude Desktop のリクエストをサードパーティプロバイダーへ転送する場合も、対象プロバイダーの課金、コンプライアンス、データ保持に関する規約に従う必要があります。

上記機能を有効化したユーザーは、関連するリスクを自ら負うものとします。CC Switch は、これらの機能の利用によって発生したアカウント制限、警告、サービス停止について責任を負いません。

### 謝辞

v3.16.2 で機能と修正を届けてくださった以下のコントリビューターに感謝します：

- [#1351](https://github.com/farion1231/cc-switch/pull/1351): S3 互換クラウドストレージ同期を追加、@keithyt06 に感謝。
- [#3215](https://github.com/farion1231/cc-switch/pull/3215): OpenCode セッション用量同期を追加、@nothingness0db に感謝。
- [#2709](https://github.com/farion1231/cc-switch/pull/2709): ZenMux Token Plan プロバイダーを追加、@Eter365 に感謝。
- [#3643](https://github.com/farion1231/cc-switch/pull/3643): CherryIN プリセットプロバイダーを追加、@zhibisora に感謝。
- [#3818](https://github.com/farion1231/cc-switch/pull/3818): Codex CLI 到達性確認用の `GET /v1/models` エンドポイントを追加、@CSberlin に感謝。
- [#3426](https://github.com/farion1231/cc-switch/pull/3426): 用量ダッシュボードのヒーロー再設計、@allenxu09 に感謝。
- [#3640](https://github.com/farion1231/cc-switch/pull/3640): tools が空のとき `tool_choice` を破棄、@Postroggy に感謝。
- [#3644](https://github.com/farion1231/cc-switch/pull/3644): Chat ルーティングで Codex カスタムツールメタデータを保持、@LanternCX に感謝。
- [#3514](https://github.com/farion1231/cc-switch/pull/3514): Chat→Responses で常に `reasoning_tokens` を含める、@yeeyzy に感謝。
- [#3689](https://github.com/farion1231/cc-switch/pull/3689): live がすでにプロキシプレースホルダーのときバックアップ / 復元をスキップ、@YongmaoLuo に感謝。
- [#3016](https://github.com/farion1231/cc-switch/pull/3016): localhost リッスンアドレスを正規化、@Alexlangl に感謝。
- [#3775](https://github.com/farion1231/cc-switch/pull/3775): Anthropic `system` メッセージを正規化、@Dearli666 に感謝。
- [#3656](https://github.com/farion1231/cc-switch/pull/3656): プロキシパネルのエラー表示を改善、@lzcndm に感謝。
- [#2647](https://github.com/farion1231/cc-switch/pull/2647): 無限空白検出のしきい値を 20 → 500 へ引き上げ、@NiuBlibing に感謝。
- [#3702](https://github.com/farion1231/cc-switch/pull/3702): 智譜の残量照会を構成済み base URL へルーティング、@YongmaoLuo に感謝。
- [#3518](https://github.com/farion1231/cc-switch/pull/3518): MiniMax の新残量 API と既定価格に対応、@LaoYueHanNi に感謝。
- [#3524](https://github.com/farion1231/cc-switch/pull/3524): 智譜 Coding Plan プリセットとバージョン付き endpoint のモデル探索を修正、@makoMakoGo に感謝。
- [#3614](https://github.com/farion1231/cc-switch/pull/3614): モデルカタログを相対ファイル名に変更、@steponeerror に感謝。
- [#3797](https://github.com/farion1231/cc-switch/pull/3797): Windows 終了後のトレイアイコン残留を修正、@iAJue に感謝。
- [#3457](https://github.com/farion1231/cc-switch/pull/3457): Windows タスクバーアイコンを修正、@ZhangNanNan1018 に感謝。
- [#3430](https://github.com/farion1231/cc-switch/pull/3430): Windows のパス区切りを正規化してサブディレクトリスキルの更新に対応、@Ninthless に感謝。
- [#3626](https://github.com/farion1231/cc-switch/pull/3626): macOS の入力自動大文字化を無効化、@ZHLHZHU に感謝。
- [#3593](https://github.com/farion1231/cc-switch/pull/3593): Codex VS Code セッションプレビューを修正、@xwil1 に感謝。
- [#3228](https://github.com/farion1231/cc-switch/pull/3228): 中国語 UI の VS Code 表記を揃える、@Games55k に感謝。
- [#3411](https://github.com/farion1231/cc-switch/pull/3411): 現行のアプリ対応を反映してユーザーマニュアルを刷新、@makoMakoGo に感謝。
- [#3772](https://github.com/farion1231/cc-switch/pull/3772): README のリリースノートリンクとスポンサー表記を修正、@null-easy に感謝。

v3.16.1 リリース後に Codex Chat ルーティング、ローカルプロキシのテイクオーバー、用量統計、プラットフォーム互換性の問題を報告してくださったすべてのユーザーにも感謝します。今回の多くの修正は、実際の利用シーンから得られた再現情報に基づいています。

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードしてください。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                      |
| -------- | ------------------------ | ----------------------------------- |
| Windows  | Windows 10 以降          | x64                                 |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                       |
| ---------------------------------------- | ------------------------------------------ |
| `CC-Switch-v3.16.2-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー |
| `CC-Switch-v3.16.2-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます |

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.16.2-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.16.2-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary      |
| `CC-Switch-v3.16.2-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名にアーキテクチャ識別子が含まれているため、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.16.2-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.2-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                          |
| --------------------------------------- | ----------- | ------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                   |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接起動、または AUR を使用                             |
| その他 / 不明                           | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                 |

## [3.16.1] - 2026-06-01

> Codex 安定性パッチ: 一部のユーザーから「設定ファイルの書き込み方式を変えたくない」というフィードバックがあったため、Codex アプリ拡張にスイッチを追加し、デフォルトではオフにしました。有効化すると、サードパーティ API を使いながら Codex のモバイルリモート操作、公式プラグインなどの公式アプリ機能を引き続き利用できます。本リリースには一連の安定性修正も含まれます。

### 利用ガイド

サードパーティ API 利用中に、公式サブスクリプションでのみ使える Codex のリモート操作や公式プラグインを有効化したい場合、または DeepSeek / Kimi / GLM / MiniMax などの Chat Completions 上流を Codex で使いたい場合は、まず以下のドキュメントをご覧ください：

- **[サードパーティ API 利用時に Codex のリモート操作と公式プラグインを保持する](https://github.com/farion1231/cc-switch/blob/main/docs/guides/codex-official-auth-preservation-guide-ja.md)**: 先に公式ログインを完了し、Codex アプリ拡張を有効化して、公式ログイン状態を `auth.json` に残したままモデル通信をサードパーティ API へ切り替える手順を説明します。
- **[Codex で DeepSeek を使う: ローカルルーティング実践ガイド](https://github.com/farion1231/cc-switch/blob/main/docs/guides/codex-deepseek-routing-guide-ja.md)**: Codex プロバイダーの追加、ローカルルーティングの有効化、リクエスト転送の確認までを説明します。
- **[Codex プロバイダーの追加: Chat Completions ルーティングとモデルマッピング](/ja/docs?section=providers&item=add)**: 「ローカルルーティングが必要」設定、モデルマッピングテーブル、思考能力の設定を説明します。
- **[ローカルプロキシサービス](/ja/docs?section=proxy&item=service)** と **[ローカルルーティング](/ja/docs?section=proxy&item=routing)**: プロキシサービス、live 設定のテイクオーバー、関連するリスク注意事項を説明します。

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は直ちに操作を中止し、GitHub Issues からご報告ください。

### 概要

CC Switch v3.16.1 は v3.16.0 に続く Codex 安定性パッチです。v3.16.0 では Chat Completions ルーティングによってサードパーティ Codex プロバイダーを一等市民にしました。本リリースでは、実際の利用で見つかったいくつかの高リスクなエッジケースを中心に修正しています。具体的には、サードパーティプロバイダーの切り替えやローカルルーティングのテイクオーバー中に公式 ChatGPT / Codex OAuth ログイン状態が上書きされる問題、live バックフィル・ホットスイッチ・テイクオーバー解除時の復元・現在のプロバイダー編集で Codex モデルカタログが空になる問題、そして Chat Completions 上流パスで Codex の `tool_search`、プラグイン / コネクタの namespace ツール、カスタムツールが Responses イベントへ完全には復元されない問題です。

本リリースではローカルルーティングのテイクオーバー所有権判定も強化しました。プロバイダー切り替えとテイクオーバートグルはアプリごとに直列実行されます。live ファイルがプロキシ管理下にあるかを判定するとき、遅延しがちな `enabled` 状態やプロキシサービスの起動状態だけに頼らず、バックアップと live 内のプロキシプレースホルダーも確認します。これにより、テイクオーバー直後、プロキシの一時停止中、ホットスイッチ中に、通常の live 書き込みがプロキシ管理設定を上書きしてしまうことを防ぎます。

### ハイライト

- **Codex OAuth とサードパーティプロバイダー切り替えをより安全に**: 公式認証を保持する任意設定を追加しました。有効化すると、サードパーティプロバイダーの token は `config.toml` に書き込まれ、公式 ChatGPT / Codex OAuth ログインは `auth.json` に残ります。
- **Codex モデルカタログが静かに消えないように**: `modelCatalog` はデータベースを信頼できる情報源として扱い、live バックフィル、プロバイダー切り替え、テイクオーバー解除時の復元、プロバイダー編集で、カタログ投影を失った live 設定によりデータベースが上書きされることを避けます。
- **Codex Chat ツール / プラグインルーティングを復元**: Chat Completions 上流から返る `tool_search`、読み込み済み namespace ツール、カスタムツールを Codex Responses 形態へ再マッピングします。ストリーミングのカスタムツールはネイティブの `response.custom_tool_call_input.*` イベントを出力します。
- **ローカルルーティングのテイクオーバーとホットスイッチがより安定**: プロバイダー切り替えとテイクオーバートグルはアプリごとに直列化されます。ホットスイッチ時は Codex live 内のプロバイダー表示情報を更新しつつ、endpoint は引き続きローカルプロキシを指します。
- **診断とプラットフォーム互換性の修正**: Codex プロキシエラーがより豊富な文脈を返すようになりました。Codex CLI のモデルテンプレート探索はより多くのプラットフォームに対応し、静的な GPT-5.5 テンプレートのフォールバックを備えます。Windows のツールバージョン検出では、ローカライズ出力とコマンド引用符の問題を修正しました。

### 追加機能

#### Codex 公式認証保持設定

サードパーティ Codex プロバイダーへ切り替えるときに、公式 ChatGPT / Codex OAuth ログイン状態を保持する任意設定を追加しました。有効化すると、CC Switch はサードパーティプロバイダーの API key を Codex `config.toml` の provider-scoped `experimental_bearer_token` に保存し、`auth.json` 内の公式ログインキャッシュを上書きしません。

一部のユーザーはこの機能によって設定ファイルの書き込み方式が変わることを望んでいないため、この設定はデフォルトでオフです。v3.16.0 以前の互換動作を維持します。公式 Codex ログインとサードパーティプロバイダーを同時に使いたい場合は、「設定 → Codex アプリ拡張」で手動で有効化できます。

#### Codex DeepSeek ルーティングガイド

Codex DeepSeek ルーティングガイドを中国語 / 英語 / 日本語で追加しました。プロバイダーのルーティング要件、DeepSeek Codex プロバイダーフォームの設定、ローカルルーティングのテイクオーバー手順をスクリーンショット付きで説明します。

### 変更

#### Codex 認証保持は opt-in に変更

公式認証保持設定はデフォルトでオフです。これにより、サードパーティ Codex プロバイダーの切り替えは従来の動作を維持し、ユーザーが気づかないうちに `auth.json` / `config.toml` の書き込み方式が変わることを避けます。

#### Codex プロバイダー切り替え後に再起動を案内

Codex はモデルカタログと一部の設定をクライアント起動時に読み込みます。Codex プロバイダーの切り替えに成功した後、UI は Codex の再起動を案内し、モデルカタログと設定変更が実際に反映されるようにします。

#### プロバイダー切り替えとテイクオーバートグルを直列化

Codex / Claude / Gemini のプロバイダー切り替えとローカルルーティングのテイクオーバートグルは、アプリごとのロックを共有するようになりました。これにより、2 つの処理が同時に live 設定とバックアップを書き換えることを避けます。live がプロキシ管理下にあるかの判定も、プロキシサービスが起動しているかだけでなく、live バックアップと `PROXY_MANAGED` プレースホルダーを優先して確認します。

#### Codex ホットスイッチで表示情報を更新

ローカルルーティングのテイクオーバー中に Codex プロバイダーをホットスイッチすると、CC Switch は live 設定内の provider id、モデル、表示名を更新し、Codex クライアントのメニューが現在のプロバイダーに追従するようにします。同時に base URL はローカルプロキシアドレスのまま維持し、実際の上流 endpoint が live ファイルへ戻ってしまうことを防ぎます。

### 修正

#### Codex テイクオーバー中の編集ダイアログが live OAuth を表示する問題

Codex がローカルルーティングのテイクオーバー状態にあるとき、live の `auth.json` / `config.toml` はプロキシによって一時的に書き換えられています。この live を読み続けると、現在のプロバイダー編集時にプロキシプレースホルダーや公式 OAuth ログインをプロバイダー設定として誤表示してしまいます。現在の編集ダイアログは、ここに表示されるのがプロキシ管理下の live ファイルではなく、データベースに保存されたプロバイダー設定であることを明示します。プロキシサービスが一時停止していても、そのアプリがテイクオーバー状態であればテイクオーバーとして扱います。

#### Codex OAuth がテイクオーバー中に消去または上書きされる問題

公式 ChatGPT / Codex OAuth `auth.json` を消去または上書きする可能性があった複数の preserve-mode テイクオーバーパスを修正しました。テイクオーバー判定は `config.toml` 内の `PROXY_MANAGED` を認識し、クリーンアップはプロキシプレースホルダー token だけを削除します。サードパーティプロバイダーが official と誤分類されても、公式 auth の上書きパスには入りません。プロバイダー同期と切り替えでは、live バックアップとプレースホルダーをテイクオーバー所有権のシグナルとして扱い、テイクオーバー直後やプロキシ一時停止中に通常の live 書き込みがプロキシ設定を上書きすることを防ぎます。

#### Codex モデルカタログのデータ消失

live バックフィル、現在のプロバイダー編集、プロバイダー切り替え、テイクオーバー解除時の復元などで `modelCatalog` が空になる問題を修正しました。スナップショットバックアップは既存の `model_catalog_json` ポインターを保持します。プロバイダーから再構築されるバックアップは、データベースの信頼できる情報源からカタログ投影を再生成します。現在のプロバイダー編集時は、投影を失っている可能性のある live の逆解析結果ではなく、データベース内のモデルカタログを優先します。

また、プロバイダー切り替え時には生成済みの Codex モデルカタログ JSON を常に更新するようになりました（[#3360](https://github.com/farion1231/cc-switch/pull/3360)、[@Postroggy](https://github.com/Postroggy) に感謝）。

#### Codex Chat ツール、プラグイン、カスタムツールの復元

サードパーティ Codex プロバイダーが Chat Completions ルーティングを通るとき、`tool_search`、読み込み済みの MCP / connector namespace ツール、カスタムツールを Codex Responses 形態へ完全に復元できない問題を修正しました。非ストリーミングとストリーミングの Chat レスポンスは、元の Responses リクエストに基づいて正しいツール種別、namespace、call id、引数を復元します。カスタムツールのストリーミング出力は、ネイティブの `response.custom_tool_call_input.delta` と `response.custom_tool_call_input.done` イベントを発行します。

#### Codex プロキシエラー診断の拡充

Codex の転送に失敗したとき、provider、model、endpoint、上流 HTTP ステータス、安定した `cc_switch_*` エラーコード、正規化された HTTP ステータスを含む JSON エラーを返すようになりました。これにより、どのプロバイダー、どの endpoint、どの上流エラーが原因なのかを追いやすくなります。

#### Codex ネイティブ残高 / Coding Plan の認証情報検索

ネイティブ残高と Coding Plan の照会時に、別アプリの認証情報を誤って使う問題を修正しました。各 app は自分自身のプロバイダー認証情報を解析し、別のアプリ面の認証前提を照会フローへ持ち込まなくなりました（[#3355](https://github.com/farion1231/cc-switch/pull/3355)、[@SiskonEmilia](https://github.com/SiskonEmilia) に感謝）。

#### Codex CLI 探索とモデルカタログテンプレートのフォールバック

サードパーティ Codex モデルカタログ投影における Codex CLI の探索パスが狭すぎる問題を修正しました。バックエンドは複数プラットフォームの一般的な Codex CLI インストール場所を探し、それでもテンプレートが見つからない場合は内蔵の GPT-5.5 モデルカタログテンプレートへフォールバックします（[#3382](https://github.com/farion1231/cc-switch/pull/3382)、[@chofuhoyu](https://github.com/chofuhoyu) に感謝）。

#### Claude Desktop Official プロバイダー追加失敗

Claude Desktop Official プロバイダー追加時のエラーを修正しました（[#3405](https://github.com/farion1231/cc-switch/pull/3405)、[@Eunknight](https://github.com/Eunknight) に感謝）。

#### Kimi / Moonshot ツール思考履歴の正規化

Kimi / Moonshot を Anthropic 互換ツール思考履歴 normalizer に追加しました。後続ターンで reasoning と tool-call コンテキストを正しく再生できるようになり、履歴メッセージの形が上流要件に合わず失敗する問題を避けます（[#3377](https://github.com/farion1231/cc-switch/pull/3377)、[@Neon-Wang](https://github.com/Neon-Wang) に感謝）。

#### Windows ツールバージョン検出

Windows で `.cmd` / `.bat` のバージョンコマンドに誤って引用符が付く問題と、ローカライズされたコマンド出力が文字化けしてデコードされる問題を修正しました。以前は、実行可能なツールが「インストール済みだが実行できない」と表示されることがありました。

### アップグレード時の注意

#### 公式 OAuth 保持は手動で有効化が必要

公式 ChatGPT / Codex OAuth ログインを `auth.json` に長期保持しつつ、サードパーティ Codex プロバイダーを頻繁に切り替える場合は、設定で Codex 公式認証保持を有効化してください。既存ユーザーの互換動作を維持するため、デフォルトではオフです。

#### モデルマッピング変更後は Codex の再起動が必要

Codex は起動時に `model_catalog_json` を読み込みます。v3.16.1 でモデルカタログが空になる問題は修正されていますが、モデルマッピングテーブルを変更した後は、`/model` メニューを更新するために Codex の再起動が必要です。

#### テイクオーバー中に編集するのは保存済み設定であり live ファイルではありません

ローカルルーティングのテイクオーバーを有効化すると、live の `auth.json` / `config.toml` は一時的に CC Switch プロキシを指します。このときプロバイダー編集で表示されるのは、データベースに保存されたプロバイダー設定です。これは期待される動作です。テイクオーバーを無効化すると、CC Switch はバックアップまたはデータベースの信頼できる情報源から live 設定を復元します。

### リスク通知

本リリースは、リバースプロキシ系機能に関する以前のリスク通知を引き続き適用します。

**Codex OAuth リバースプロキシ**: ChatGPT サブスクリプションの Codex OAuth をリバースプロキシ経由で使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 release notes](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**Codex サードパーティプロバイダー Chat ルーティング**: CC Switch ローカルプロキシで Codex リクエストを変換し、サードパーティプロバイダーへ転送する場合、課金、コンプライアンス、データ保持に関する制約はプロバイダーごとに異なります。利用前に対象プロバイダーの利用規約を確認してください。

**Claude Desktop サードパーティプロバイダープロキシ切り替え**: CC Switch 内蔵のプロキシゲートウェイで Claude Desktop のリクエストをサードパーティプロバイダーへ転送する場合も、対象プロバイダーの課金、コンプライアンス、データ保持に関する規約に従う必要があります。

上記機能を有効化したユーザーは、関連するリスクを自ら負うものとします。CC Switch は、これらの機能の利用によって発生したアカウント制限、警告、サービス停止について責任を負いません。

### 謝辞

v3.16.1 で修正を届けてくださった以下のコントリビューターに感謝します：

- [#3360](https://github.com/farion1231/cc-switch/pull/3360): Codex プロバイダー切り替え時にモデルカタログ JSON を常に更新、[@Postroggy](https://github.com/Postroggy) に感謝。
- [#3355](https://github.com/farion1231/cc-switch/pull/3355): ネイティブ残高 / Coding Plan 照会の認証情報を app ごとに解析、[@SiskonEmilia](https://github.com/SiskonEmilia) に感謝。
- [#3405](https://github.com/farion1231/cc-switch/pull/3405): Claude Desktop Official プロバイダー追加エラーを修正、[@Eunknight](https://github.com/Eunknight) に感謝。
- [#3382](https://github.com/farion1231/cc-switch/pull/3382): Codex CLI の複数プラットフォーム探索と GPT-5.5 モデルテンプレートフォールバック、[@chofuhoyu](https://github.com/chofuhoyu) に感謝。
- [#3377](https://github.com/farion1231/cc-switch/pull/3377): Kimi / Moonshot ツール思考履歴の正規化、[@Neon-Wang](https://github.com/Neon-Wang) に感謝。

v3.16.0 リリース後に Codex OAuth、モデルカタログ、ローカルルーティングのテイクオーバー、Chat Completions ツール呼び出しの問題を報告してくださったすべてのユーザーにも感謝します。今回の多くの修正は、実際の利用シーンから得られた再現情報に基づいています。

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から、お使いのシステムに対応するビルドをダウンロードしてください。

#### システム要件

| システム | 最低バージョン           | アーキテクチャ                    |
| -------- | ------------------------ | --------------------------------- |
| Windows  | Windows 10 以降          | x64                               |
| macOS    | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表を参照               | x64 / ARM64                       |

#### Windows

| ファイル                                 | 説明                                                |
| ---------------------------------------- | --------------------------------------------------- |
| `CC-Switch-v3.16.1-Windows.msi`          | **推奨** - 自動更新対応の MSI インストーラー        |
| `CC-Switch-v3.16.1-Windows-Portable.zip` | ポータブル版、展開してそのまま実行できます          |

#### macOS

| ファイル                         | 説明                                                    |
| -------------------------------- | ------------------------------------------------------- |
| `CC-Switch-v3.16.1-macOS.dmg`    | **推奨** - DMG インストーラー、Applications へドラッグ |
| `CC-Switch-v3.16.1-macOS.zip`    | 展開して Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.16.1-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

Homebrew インストール：

```bash
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

Linux アセットは **x86_64** と **ARM64**（`aarch64`）の両方を提供します。ファイル名にアーキテクチャ識別子が含まれているため、マシンの `uname -m` 出力に合わせて選択してください：

- `CC-Switch-v3.16.1-Linux-x86_64.AppImage` / `.deb` / `.rpm`
- `CC-Switch-v3.16.1-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接起動、または AUR を使用                          |
| その他 / 不明                           | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

## [3.16.0] - 2026-05-29

> Codex 向けに Chat Completions → Responses フォーマット変換を追加（Codex で DeepSeek・Kimi・GLM が使えるようになりました！）、Codex プロバイダーの身元と履歴を統一、アプリ管理パネルの全方位強化、パートナープリセットの拡張、デフォルトモデル / 価格マトリクスを GPT-5.5 と Claude Opus 4.8 にアップグレード、プロキシ / フォーマット変換のロバスト性強化

### 利用ガイド

本リリースの主役となる 2 つの機能は、**Codex サードパーティプロバイダーの Chat Completions ルーティング**と**アプリ内の管理対象 CLI ツール管理**です。OpenAI Chat プロトコルにしか対応していないプロバイダー（DeepSeek、Kimi、MiniMax など）を Codex で直接使いたい場合、またはアプリ内で CLI ツールの一括インストール / アップグレードをしたい場合は、まずこちらをご覧ください：

- **[Codex で DeepSeek を使う: ローカルルーティング実践ガイド](https://github.com/farion1231/cc-switch/blob/main/docs/guides/codex-deepseek-routing-guide-ja.md)** —— DeepSeek 内蔵プリセットを例に、Codex プロバイダーの追加、ローカルルーティングの有効化、リクエスト転送の確認までを説明します。
- **[Codex プロバイダーの追加: Chat Completions ルーティングとモデルマッピング](/ja/docs?section=providers&item=add)** —— 「ローカルルーティングが必要」トグル、モデルマッピングテーブル、思考能力（reasoning）の自動判別までの一連の流れを説明しています。
- **[設定 → バージョン情報: 管理対象 CLI ツール管理](/ja/docs?section=getting-started&item=settings)** —— バージョン検出、個別アップグレード / 全体アップグレード、競合診断、インストール元にアンカーされたアップグレードコマンドを説明しています。

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。最近、CC Switch の名を騙って課金を要求したり認証情報を収集する偽サイトが複数確認されており、一部のユーザーには既に金銭的被害が発生しています。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は、直ちに取引を中止し、偽サイトを速やかに削除できるよう GitHub Issues からご報告ください。

### 概要

CC Switch v3.16.0 の v3.15.0 以降の開発のコアは、**サードパーティ Codex プロバイダーを Chat Completions ルーティングによって一等市民へ昇格させること**です。Codex はネイティブには OpenAI Responses API と GPT 系モデルしか認識しませんが、本リリースでは CC Switch のローカルプロキシが Codex の送出する Responses リクエストを Chat Completions に変換し、JSON と SSE のストリーミングレスポンスを Responses 形態へ再構築します。その道中で `reasoning_content` / インライン `<think>` ブロック / ストリーミング推論サマリー / ツール呼び出し / `previous_response_id` の継続を保持し、エラーエンベロープを正規化し、Stream Check で Chat 形式プロバイダーを正しくプローブします。あわせて明示的なモデルカタログ付きの 22 個の Chat ルーティングプリセット（DeepSeek、Zhipu GLM、Kimi、MiniMax、StepFun、Baidu Qianfan、Bailian、ModelScope、Longcat、BaiLing、Xiaomi MiMo、Volcengine Agentplan、BytePlus、DouBao Seed、SiliconFlow、Novita AI、Nvidia など）を出荷します。

Codex サードパーティプロバイダーの**身元と履歴**は、本リリースで統一・堅牢化されました: すべてのサードパーティプロバイダーが安定した `custom` model-provider バケットに正規化され、過去の JSONL セッションと `state_5.sqlite` のスレッドテーブルを書き換える一回限りのデバイスマイグレーション（オリジナルは `~/.cc-switch/backups/` 配下にバックアップ）を提供することで、プロバイダー id の変更によって過去のセッションが消えたように見える問題を防ぎます。あわせて、live 読み取り / 切り替えの際に OAuth ログイン状態、ユーザーが選択したカタログモデル、ユーザー定義のプロバイダー id が上書きされる問題も修正しました。

本リリースではさらに、**アプリ内蔵の受託 CLI ツールライフサイクル**を追加しました: 設定の「バージョン情報」タブが Claude / Codex / Gemini / OpenCode / OpenClaw / Hermes のツール管理パネルに昇格し、サイレントインストール / 更新、全体アップグレード、競合診断、インストール元を考慮したアンカー型アップグレード、WSL の取り扱い、「インストール済みだが実行できない」状態の可視化に対応します。

プロバイダーエコシステムとモデルマトリクスも並行してリフレッシュされました: APIKEY.FUN、APINebula、AtlasCloud、SudoCode、Xiaomi MiMo Token Plan、Claude Desktop 公式プリセットを追加; 各アプリのパートナーリンクとデフォルトモデル / 価格をリフレッシュ; デフォルトの Claude Opus ラインを **4.8** に、該当箇所の GPT デフォルトを **5.5** にアップグレード。さらに、Usage の可観測性、繁体字中国語ローカライズ、ドキュメント、プロキシ / フォーマット変換のロバスト性についても多くの改善と修正を行いました。

### ハイライト

- **Codex Chat Completions ルーティング**: Codex プロバイダーを OpenAI 互換の Chat Completions 上流で提供できるようになりました。CC Switch は Codex の Responses リクエストを Chat Completions に変換し、JSON と SSE レスポンスを Responses 形態へ再構築し、reasoning / `<think>` / ツール呼び出し状態を保持し、エラーエンベロープを正規化し、Stream Check で Chat 形式プロバイダーを正しくプローブします
- **Codex サードパーティプロバイダーの状態を統一しより安全に**: サードパーティ Codex プロバイダーは安定した `custom` model-provider バケットを共有するようになり、過去の JSONL セッションと `state_5.sqlite` スレッドの一回限りのマイグレーションに加え、live 読み取り / 切り替え時に OAuth ログイン状態、ユーザー選択のカタログモデル、ユーザー定義のプロバイダー id を保持する修正を実施
- **受託 CLI ツール管理**: 「バージョン情報」ページが Claude / Codex / Gemini / OpenCode / OpenClaw / Hermes のツール管理パネルに昇格し、インストール / 更新アクション、全体アップグレード、競合診断、インストール元にアンカーしたアップグレード、WSL の取り扱い、「インストール済みだが実行できない」状態の可視化を搭載
- **プロバイダーエコシステムとモデルマトリクスのリフレッシュ**: APIKEY.FUN、APINebula、AtlasCloud、SudoCode、Xiaomi MiMo Token Plan、Claude Desktop 公式プリセットを追加; 各アプリのパートナーリンクとデフォルトモデル / 価格をリフレッシュ; デフォルトの Claude Opus を 4.8 に、該当箇所の GPT デフォルトを 5.5 にアップグレード
- **Usage とドキュメントの磨き込み**: Usage ダッシュボードがログ書き込み時に即座に反応して更新、カスタム usage スクリプトのサマリーと subagent セッションログの計上を修正、繁体字中国語 UI ローカライズが着地、ドイツ語 README と拡充された Claude Desktop / Codex Chat / ツール管理マニュアルを追加
- **プロキシと変換のハードニング**: Codex Chat の推論 / キャッシュ / usage のエッジケース、DeepSeek Anthropic ツール思考履歴、Claude 互換の空 `tool_calls` ストリーム、受託アカウントのテイクオーバー認証、MiMo 推論出力、Gemini Native ツール呼び出しの再生、いくつかのパニックしやすいプロキシパスを修正

### 追加機能

#### Codex Chat Completions ルーティング

Codex プロバイダーを、OpenAI Chat Completions API しか話せない上流で提供できるようになりました。CC Switch のローカルプロキシは Codex の送出する Responses リクエストを Chat Completions に変換し、Chat レスポンス（JSON と SSE の両方）を Responses 形態へ再構築します。その際、`reasoning_content`、インライン `<think>` ブロック、ストリーミング推論サマリー、ツール呼び出し、`previous_response_id` の継続を保持します。有界の Codex Chat 履歴キャッシュが、ツール出力の前に対応するツール呼び出しを復元します。

> 💡 [@EldenPdx](https://github.com/EldenPdx) の PR [#2804](https://github.com/farion1231/cc-switch/pull/2804) に特別な感謝を: 本機能の Chat ↔ Responses フォーマット変換の実装は、彼の PR の実装を参考にしています。

#### Chat ルーティング対応の 22 個の Codex サードパーティプロバイダープリセット

主要な中国 / アジア系プロバイダー向けに、明示的なモデルカタログ付きで Chat Completions ルーティングを有効化しました —— DeepSeek、Zhipu GLM（+ 英語版）、Kimi、MiniMax（+ 英語版）、StepFun（+ 英語版）、Baidu Qianfan Coding Plan、Bailian、ModelScope、Longcat、BaiLing、Xiaomi MiMo（+ Token Plan）、Volcengine Agentplan、BytePlus、DouBao Seed、SiliconFlow（+ 英語版）、Novita AI、Nvidia。各プリセットは自身のコンテキストウィンドウを宣言するため、UI がモデルマッピング行のサイズを決定できます。

#### Codex モデルマッピングテーブル

Codex プロバイダーフォームがモデルカタログ（行ごとに モデル + 表示名 + コンテキストウィンドウ）を公開するようになりました。これは上流モデルリストの唯一の信頼できる情報源であり、`~/.codex/cc-switch-model-catalog.json` に投影されます。

#### Stream Check の Codex Chat プロバイダー対応

Stream Check は Chat 形式の Codex プロバイダーに対して、`/v1/responses` ではなく Chat 形態のボディで `/chat/completions` をプローブするようになりました。また URL のフォールバック順序を本番の `CodexAdapter` と揃え（origin のみの base URL はまず `/v1/<endpoint>` を叩く）、裸のパスでの 404 以外のエラーが、正常に動作しているプロバイダーをダウンと誤判定しなくなりました。

#### Codex Chat 思考能力（Reasoning）の自動判別

Codex プロバイダーが Chat Completions ルーティング経由で提供される場合、CC Switch は上流の推論インターフェースを名前、base URL、モデル名から**自動判別**し、正しい思考パラメータ（`thinking:{type}`、`enable_thinking`、`reasoning_split`、トップレベルの `reasoning_effort`、または OpenRouter のネイティブ `reasoning:{effort}` オブジェクト）を手動設定なしで注入します。アグリゲーター / ホスティングプラットフォーム（OpenRouter、SiliconFlow）は**プラットフォーム優先**でマッチします。同じモデルでもプラットフォームによって異なる推論コントロールを公開する場合があるためです。思考の オン / オフ スイッチしか公開しないプロバイダー（Kimi、GLM、Qwen、MiniMax、MiMo、SiliconFlow）は、未対応のフィールドを転送する代わりに effort の*レベル*を破棄します —— そのため Codex の推論 effort を変更してもこれらには効果がありません —— 一方、本物の effort 階層を持つプロバイダー（DeepSeek、OpenRouter、および StepFun の `step-3.5-flash-2603` のみ）はレベルを透過させます。OpenRouter は特にネイティブ `reasoning:{effort}` オブジェクトを使用し、`max` を `xhigh` にクランプし（その enum に `max` はない）、推論をオフにできるよう明示的に `effort:"none"` を転送します。

#### Codex Goal Mode とリモートコンパクション制御

Codex の設定編集で、サードパーティプロバイダー向けに Goal Mode トグルとリモートコンパクション（Remote Compaction）トグルを公開するようになりました; 新規 Codex テンプレートはデフォルトで `disable_response_storage = true` としつつ、明示的な goal サポートも許可します。

#### Xiaomi MiMo Token Plan プリセット

公式ドキュメントに準拠した仕様で Xiaomi MiMo Token Plan プリセットを追加しました (#2803, 感謝 @BlueOcean223)。

#### Claude Desktop 公式プリセット

ネイティブの Claude Desktop ログインを復元する Claude Desktop 公式プリセットと、ローカライズされた Claude Desktop ユーザーガイド（en / zh / ja）を追加しました。

#### 受託 CLI ツールライフサイクル

受託 CLI ツール向けに、サイレントインストール / 更新コマンド、最新バージョンチェック、ツール単位およびバッチアクション、全体アップグレード、そして PATH、Homebrew、npm、pnpm、bun、volta、fnm、nvm、scoop、WinGet、Windows ネイティブパス、WSL をまたいだ複数インストールの診断を追加しました。

#### インストール元を考慮したツール診断

設定 / バージョン情報の画面で、競合するツールインストールを診断し、各パスの具体的なインストール元とバージョンを表示し、実際のインストール元にアンカーされたバックエンド計画のアップグレードコマンドを生成できるようになりました。

#### リアルタイム Usage 更新

バックエンドは、プロキシログ、セッションログ同期、ロールアップが usage データを書き込んだ際に `usage-log-recorded` を発行するようになりました; Usage ダッシュボードはそのイベントを購読し、次のポーリング間隔を待たずに即座にクエリを無効化します (#3027, 感謝 @in30mn1a)。

#### 繁体字中国語ローカライズ

`zh-TW` の UI ローカライズと設定の言語オプションを追加しました (#3093, 感謝 @LaiYueTing)。

#### ドイツ語 README

`README_DE.md` を追加し、既存の README 言語スイッチャーからリンクしました (#2994, 感謝 @flitzrrr)。

#### 新しいパートナープリセット

対応する各アプリ面に APIKEY.FUN、APINebula、AtlasCloud、SudoCode のパートナープリセットを、パートナー文面、アイコン、README エントリとともに追加しました。

### 変更

#### Codex サードパーティプロバイダーを "custom" 履歴バケットに統一

Codex は復元履歴を `model_provider` でフィルタリングするため、プロバイダー固有の id 間を切り替えると過去のセッションが消えたように見えていました。すべてのサードパーティプロバイダーは単一の安定した `custom` バケットに正規化されるようになり（`openai` / `ollama` のような予約済みの組み込み id は保持）、過去の JSONL セッションと `state_5.sqlite` のスレッドテーブルを書き換え、オリジナルを `~/.cc-switch/backups/codex-history-provider-migration-v1/` 配下にバックアップする一回限りのデバイスマイグレーションを伴います。

#### Codex プロバイダーフォームの簡素化

Codex フォームから API Format セレクターを削除しました（`wire_api` は常に `responses` であり、セレクターはプロトコルを変更できるかのように誤解を招くため）; モデルマッピングテーブルが唯一の信頼できる情報源となり、隠れたデフォルトエントリはなくなりました。`model_catalog_json` は起動時に読み込まれるため、カタログ変更後は Codex の再起動が必要である旨をフォームに明記しています。残るのは「ローカルルーティングが必要」トグルのみです。

#### Codex ローカルルーティングトグルのヒント書き直し

OFF / ON のヒントを、シナリオの説明ではなくアクションのガイダンス（いつ有効化すべきか）として再構成し、zh / en / ja で同期しました。

#### Codex Live 設定の保持

Codex の live 設定読み取りがユーザーの `model_provider` フィールドを強制的に書き換えなくなり、プロバイダースコープの `experimental_bearer_token` 処理がサードパーティプロバイダー間の切り替え時に OAuth ログイン状態を保持するようになりました。

#### ツールのインストール / アップグレード戦略

受託ツールのインストールは、可能な場合は公式のネイティブインストーラーを優先し、適切な場合はパッケージマネージャーにフォールバックし、互換性のあるツールではまず self-update を実行し、アップグレードを検出されたインストール元にアンカーし、作業中は重複するバッチアクションをロックするようになりました。

#### 「バージョン情報」ページがツール管理に

「バージョン情報」設定ページが、インストール済み / 最新バージョン、インストールおよび更新アクション、競合診断、WSL シェル設定、壊れている / 実行できないツールのより明確なステータスを表示するようになりました。

#### デフォルトモデルと価格のリフレッシュ

デフォルトの Claude Opus モデルを 4.8 にアップグレードし、該当箇所の GPT ベースのプリセットとテンプレートを GPT-5.5 に移行し、価格シードをリフレッシュし、Claude Desktop のモデルマッピングを Claude Code の三ロール階層に揃え、OpenCode の Go プリセットを古いモデルサフィックスを落とすようリネームしました。

#### パートナーリンクのリフレッシュ

ShengSuanYun の紹介リンク、Atlas Cloud の UTM リンク、各 README ロケールおよびプロバイダーメタデータのパートナー文面を更新しました。

#### Homebrew 公式 Cask インストール

CC Switch が公式 Homebrew リポジトリに収録されたため、インストールを `brew install --cask cc-switch` に簡素化しました; 個人 tap の要件はすべての README から削除しました。

#### 共有フロントエンドユーティリティ

JSON stringify / parse によるディープコピーのパターンを共有の `deepClone` ヘルパーに置き換え、共有の `useTauriEvent` フックを抽出しました (#3140, 感謝 @ChongBiaoZhang)。

### 修正

#### Codex Chat エラーレスポンスを Responses エンベロープに変換

Codex Chat → Responses ブリッジは以前、上流のエラーボディをそのまま透過させていたため、Codex クライアントが MiniMax の `base_resp`、生の OpenAI Chat エラー、プレーンテキスト / HTML のエラーページを認識できませんでした。エラーは標準の `{error: {message, type, code, param}}` エンベロープに整形され、元の HTTP ステータスが保持されるようになりました; 非 JSON ボディはラップされ、UTF-8 文字境界で 1KB に切り詰められます。また、書き換え後の JSON ボディに重複する `Content-Type` ヘッダーを出力していた既存の append-vs-insert バグも修正しました。

#### Codex のストリーム中間の system メッセージを折りたたみ

MiniMax の OpenAI 互換エンドポイントは、先頭以外の `system` メッセージを厳格に拒否します（エラー 2013）。すべての `system` 断片は単一の先頭メッセージに折りたたまれるようになりました（元の順序で結合）。寛容なバックエンドに対しても損失なく行われます。

#### 再起動後に Codex モデルカタログが消える問題

アクティブな Codex プロバイダーを編集すると `modelCatalog` を省略した live 読み取りがトリガーされ、その後の保存がユーザー設定のモデルマッピングを無言で破壊していました。live 読み取りはディスク上のカタログ投影を逆解析し、保存パスが書き込むのと同じ形態をラウンドトリップするようになりました。

#### Codex モデルカタログの無限レンダリングループ

カタログテーブルとその親 state の間の双方向同期サイクルを断ち切りました。これはエントリの追加や編集時に深刻な UI のジッターを引き起こしていました。

#### Codex Chat がユーザー選択のカタログモデルを保持

クライアントがカタログから選択したモデル（例: `/model` 経由）が、`config.toml` のデフォルトモデルによって上書きされなくなりました。

#### Codex Chat の推論とキャッシュの安定性

Codex が `previous_response_id` を省略または書き換える際の一意な call-id フォールバックを復元し、`previous_response_id` からキャッシュの同一性を導出するのをやめ、ツール変換でパース可能な JSON 文字列ペイロードを正規化して安定したプレフィックスキャッシュ再利用を実現しました。

#### Codex Chat のストリーミング usage を復旧

Responses → Chat 変換が、リクエストがストリーミングの場合に `stream_options.include_usage` を注入する（クライアント提供の `stream_options` にマージ）ようになり、Kimi や MiniMax のような OpenAI 互換上流が末尾の usage チャンクを再び発行するようになりました。以前は、これらのストリーミングのトークン / コスト / キャッシュ統計が Codex Chat パスでゼロとして記録されていました。

#### Codex Chat ツール呼び出しの推論バックフィル

Kimi/Moonshot や DeepSeek のような思考モデルは、空でない `reasoning_content` を伴わない `tool_calls` を持つ assistant メッセージを拒否します。ターンをまたいだ履歴復元が失敗した場合（プロキシ再起動、曖昧な `call_id`、または上流の推論がないターン）、最終パスでプレースホルダーの `reasoning_content` をバックフィルするようになりました —— 本物の末尾推論が先に付加されます —— そのためリクエストが `reasoning_content is missing in assistant tool call message` で失敗しなくなりました。

#### 受託アカウントの Claude テイクオーバー認証

受託アカウントのプロバイダー（GitHub Copilot / Codex OAuth）は、Claude Live 設定をテイクオーバーする際にトークン環境変数キーを破棄し、`ANTHROPIC_API_KEY` プレースホルダーのみを書き込むようになりました。さらに、`PROXY_MANAGED` プレースホルダーを上流に送信するのを拒否するアウトバウンドガードを備えます。

#### テイクオーバー中の Claude Desktop プロファイル同期

プロキシテイクオーバー中に Claude Desktop プロファイルデータが同期されるようになり、モデルルートが Claude Code の三ロール階層に揃い、Cowork egress プロファイルが修正されました (#3157, #3172, 感謝 @MelorTang, @JGSphaela)。

#### 受託アカウントのテイクオーバーモデルフィールド

ローカルルーティングは、受託アカウントにおいて、古いモデル値を持ち回るのではなく、ターゲットプロバイダーからテイクオーバーモデルフィールドを取得するようになりました。

#### DeepSeek Anthropic ツール思考履歴

DeepSeek Anthropic 互換のツール思考履歴を正規化し、後続のターンが不正なメッセージなしで推論 / ツール呼び出しコンテキストを再生できるようにしました (#3203, 感謝 @Q3yp)。

#### Claude 互換のストリーム内の空ツール呼び出し

空の `tool_calls` 配列がブロック状態をリセットしてストリーミングレスポンスを壊す、Claude 互換のストリーミングエッジケースを修正しました (#2915, 感謝 @zhizhuowq)。

#### Claude Code プロキシ向けの MiMo 推論

Claude Code プロキシパスで MiMo の `reasoning_content` サポートを追加しました (#2990, 感謝 @zhangyapu1)。

#### Gemini Native ツール呼び出しのロバスト性

長いマルチターンセッションにおける合成ツール呼び出し ID の `functionResponse.name` 解決（422）と `thought_signature` 再生（400）を修正しました (#2814, 感謝 @Tiancrimson)。

#### セッションログの subagent トークン計上

`collect_jsonl_files()` がこれまで見落とされていた subagent の JSONL ログをスキャンするようになり、subagent のトークン使用量がセッションコストに計上されるようになりました（セッションログモードのみ）(#2821, 感謝 @LaoYueHanNi)。

#### Usage ダッシュボード / 同期の安定性

非 ASCII モデル名による Codex usage 同期パニック、カスタム usage スクリプトのサマリー、usage ロールアップ後のリアルタイム更新の欠落を修正しました (#3027, #3129, 感謝 @in30mn1a, @hanhan3344)。

#### ZhiPu Coding-Plan のクォータ階層の並び順

5 時間バケットの使用率が 0% の場合、ZhiPu の API は `nextResetTime` を省略します; 古い `i64::MAX` センチネルはこれらのエントリを最後にソートしていたため、週次バケットが五時間スロットを誤って占有していました。階層は、`nextResetTime` の欠落が五時間バケットにマップされるようにソートされるようになり、ZhiPu の coding plan でトレイと usage クォータの表示が正しく保たれます。

#### スキルを key でインストール

skills.sh の検索結果からインストールする際に、ディレクトリ名ではなく一意の key を使用するようになり、ディレクトリ名を共有するスキルでも正しいものがインストールされます (#2784, 感謝 @zhaomoran); スキル同期のコピーフォールバックも修正しました (#2791, 感謝 @rogerdigital)。

#### Usage 価格入力の精度

価格入力のステップを 0.0001 に下げ、DeepSeek のキャッシュ読み取りのような 1 セント未満のコストも入力できるようにしました (#2793, #2503 をクローズ, 感謝 @rogerdigital)。

#### Ghostty のクリーンウィンドウ起動

Ghostty は既存タブを複製する代わりに単一のクリーンウィンドウを開くようになり、他のターミナルは `open -na` 経由で新しいウィンドウを開きます (#2801, #2798 をクローズ, 感謝 @luw2007)。

#### ツールバージョンと更新の信頼性

バージョンプローブが実行できないインストールを覆い隠さなくなり、プレリリースツールがバージョンチェックで正しく扱われ、バッチ更新がツール単位で実行され、インストール / 更新ボタンがプリフライト中ロックされ続け、アンカー型アップグレードブランチが絶対パスを強制し、WSL のインストーラーパスが必要に応じてネイティブ Unix インストーラーを使用するようになりました。

#### Codex の mise 検出

Codex の mise 環境検出を修正しました (#2822, 感謝 @iambinlin)。

#### Codex のアーカイブ済みセッション

Codex のアーカイブ済みセッションがセッション検出に含まれるようになりました (#2861, 感謝 @nanmen2)。

#### Codex Chat の空ツール引数

空のツール呼び出し引数ペイロードが Codex Chat 変換時に `{}` に強制変換され、上流とクライアントが有効な JSON を受け取るようになりました。

#### Claude プロバイダーの deeplink インポート

deeplink 経由で Claude プロバイダーをインポートする際に、カスタム環境フィールドが保持されるようになりました (#2928, 感謝 @doutuifei)。

#### OMO 推奨モデル

OMO の推奨モデルを上流のデフォルトと同期し、「推奨を入力」のフィードバックを改善しました。

#### ShengSuanYun のモデル ID にルーティング用プレフィックスを付与

ShengSuanYun（胜算云）プリセットが、上流ゲートウェイが要求するベンダープレフィックス —— `anthropic/…`、`google/…`、`openai/…`（例: `anthropic/claude-sonnet-4.6`、`google/gemini-3.1-pro-preview`）—— を、Claude Code、Claude Desktop、Codex、Gemini、OpenCode、OpenClaw の各プリセットにわたって持つようになりました。Claude Code のルーティング環境変数（`ANTHROPIC_MODEL` / `ANTHROPIC_DEFAULT_{HAIKU,SONNET,OPUS}_MODEL`）も含まれるため、ルーティングに失敗するのではなく有効な上流モデルに解決されます。

#### ClaudeAPI モデルテストの再有効化

ClaudeAPI プリセット（Claude Code と Claude Desktop）を `third_party` から `aggregator` に再分類し、サードパーティ Claude ゲートによってモデルテストボタンが無効化されないようにしました; パートナースターは `isPartner` によって駆動され、category には依存しないため影響を受けません。

#### バージョン情報のバージョンチェック

バージョンチェックがプレリリースのツールバージョンを、更新状態を誤分類することなく扱えるようになりました。

#### App スイッチャーのテキスト切れ

App スイッチャーのテキストを切り取っていた固定幅の制約を削除しました (#3161, 感謝 @loocor)。

#### useEffect の競合状態

App.tsx の effects に active フラグのパターンを追加してアンマウント時のリスナーリークを防止し、localStorage に `undefined` の言語を保存しないようガードしました (#2827, 感謝 @Zylo206)。

### 削除

#### LionCC スポンサーとプリセット

LionCC スポンサーエントリと LionCCAPI プリセットを、各 README、プロバイダー設定、ロケールにわたって削除しました（アイコンアセットは保持）。

#### AICoding パートナーエントリ

AICoding パートナーを README スポンサー一覧、プロバイダープリセット、i18n メタデータから削除しました。

#### Kimi For Coding の Codex プリセット

Kimi For Coding プリセットを Codex プリセットカタログから削除しました。

#### CLI アンインストールコマンドのヒント

ツール管理 UI から生成された CLI アンインストールコマンドのヒントを削除しつつ、競合診断は引き続き表示します。

### ドキュメント

#### Codex Chat プロバイダーサポート

Chat Completions ルーティング、プロバイダーサポート、推論の自動判別、ローカルルーティングのガイダンスを changelog とユーザーマニュアルにドキュメント化しました。

#### 設定マニュアルのリフレッシュ

新しい受託ツールライフサイクルと Hermes インストーラーの挙動について、設定ドキュメントを更新しました。

#### Claude Desktop ガイド

プロバイダー設定、インポート、モデルマッピング、ローカルルーティングのコンテキストについて、ローカライズされた Claude Desktop ガイドページとスクリーンショットを追加しました。

#### インストールドキュメント

公式 Homebrew cask を推奨するようインストールドキュメントと README を更新し、v3.15.0 リリースノートの偽サイト警告の文言を各ロケールでリフレッシュしました。

### ⚠️ アップグレード時の注意

#### Codex 履歴の一回限りのマイグレーション

アップグレード後の初回起動で、Codex 履歴の一回限りのマイグレーションが実行されます: サードパーティプロバイダーが `custom` バケットに正規化され、過去の JSONL セッションと `state_5.sqlite` スレッドテーブルが書き換えられます。オリジナルは `~/.cc-switch/backups/codex-history-provider-migration-v1/` 配下にバックアップされます。このステップは「プロバイダー切り替え後に過去のセッションが消える」問題を修正するもので、マイグレーション後は履歴が正しく復元されます。

#### Codex のカタログ変更には再起動が必要

Codex は `model_catalog_json` を起動時に読み込むため、CC Switch でモデルマッピングテーブルを編集した後は、新しいカタログを反映させるために **Codex を再起動**する必要があります。

#### Chat ルーティングのプロバイダーでは推論 effort が効かない場合がある

思考の オン / オフ スイッチしか公開しないプロバイダー（Kimi、GLM、Qwen、MiniMax、MiMo、SiliconFlow）では、Codex で推論 effort（`model_reasoning_effort`: low / medium / high）を変更しても**効果がありません** —— CC Switch は未対応の effort フィールドをこれらに転送しません。本物の effort 階層を持つプロバイダー（DeepSeek、OpenRouter、および StepFun の `step-3.5-flash-2603` のみ）でのみ、レベルが実際に反映されます。

#### デフォルトモデルが Opus 4.8 / GPT-5.5 にアップグレード

デフォルトの Claude Opus モデルラインが 4.8 に、該当箇所の GPT デフォルトが 5.5 にアップグレードされました。固定した古いデフォルトモデルに依存している場合は、アップグレード後に該当プリセット / テンプレートのモデルフィールドを確認してください。

### ⚠️ リスク通知

本リリースは、リバースプロキシ系機能について v3.12.3 / v3.13.0 / v3.15.0 で提起されたリスク通知を継承します。

**GitHub Copilot リバースプロキシ**: Copilot のリバースプロキシパスを使用すると、GitHub / Microsoft の利用規約に違反する可能性があります。詳細は [v3.12.3 リリースノート](/ja/changelog/3.12.3#リスクに関する注意事項) を参照してください。

**Codex OAuth リバースプロキシ**: ChatGPT サブスクリプションを使用した Codex OAuth リバースプロキシは、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 リリースノート](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**Codex サードパーティプロバイダー Chat ルーティング**: CC Switch のローカルプロキシ経由で Codex のリクエストを変換し、サードパーティプロバイダーに転送する際、各プロバイダーの課金、コンプライアンス、データ保持に関する制約はそれぞれ異なります。利用前にターゲットプロバイダーの利用規約をお読みください。

**Claude Desktop サードパーティプロバイダーのプロキシ切り替え**: CC Switch 内蔵プロキシゲートウェイ経由で Claude Desktop のリクエストをサードパーティプロバイダーに転送する際、サードパーティプロバイダーの課金、コンプライアンス、データ保持に関する制約はそれぞれ異なります。利用前にターゲットプロバイダーの利用規約をお読みください。

ユーザーが上記機能を有効化することで、**すべてのリスクを自己責任で**受諾したものとみなされます。CC Switch は、これらの機能の使用に起因するアカウントの制限、警告、サービス停止について一切の責任を負いません。

### ダウンロード・インストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から対応バージョンをダウンロードしてください。

#### システム要件

| OS      | 最小バージョン           | アーキテクチャ                      |
| ------- | ------------------------ | ----------------------------------- |
| Windows | Windows 10 以降          | x64                                 |
| macOS   | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 下表参照                 | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                        |
| ---------------------------------------- | ------------------------------------------- |
| `CC-Switch-v3.16.0-Windows.msi`          | **推奨** - MSI インストーラー、自動更新対応 |
| `CC-Switch-v3.16.0-Windows-Portable.zip` | ポータブル版、解凍して実行、レジストリ不要  |

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.16.0-macOS.dmg`    | **推奨** - DMG インストーラー、Applications にドラッグ |
| `CC-Switch-v3.16.0-macOS.zip`    | 解凍して Applications にドラッグ、Universal Binary     |
| `CC-Switch-v3.16.0-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

> macOS 版は Apple のコード署名および公証済みで、直接インストールして使用できます。

#### Homebrew（macOS）

> 🎉 CC Switch は Homebrew 公式 cask リポジトリに収録されました。カスタム tap の追加は不要です！

```bash
brew install --cask cc-switch
```

更新:

```bash
brew upgrade --cask cc-switch
```

#### Linux

> Linux 向けの成果物は **x86_64** と **ARM64**（`aarch64`）の両方が提供されます。ファイル名にアーキテクチャ識別子が含まれているため、`uname -m` の出力に応じて選択してください：
>
> - `CC-Switch-v3.16.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
> - `CC-Switch-v3.16.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して実行、または AUR を使用                                  |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

## [3.15.0] - 2026-05-16

> Claude Desktop が一等管理パネルに昇格（プロキシゲートウェイ経由のサードパーティプロバイダー切り替えを含む）、ロールベースのモデルマッピング、リバースプロキシの大幅強化、Codex OAuth ライブモデル検出、Usage ダッシュボードのフィルター駆動 Hero カード

> [!WARNING]
>
> ## 唯一の公式チャネル（必ずお読みください）
>
> CC Switch は**完全に無料・オープンソース**のデスクトップアプリで、**ユーザーから料金を徴収することはありません**。最近、CC Switch の名を騙って課金を要求したり認証情報を収集する偽サイトが複数確認されており、一部のユーザーには既に金銭的被害が発生しています。本ソフトウェアは下記の公式チャネルからのみ入手してください：
>
> | チャネル     | 唯一の公式                                                                     |
> | ------------ | ------------------------------------------------------------------------------ |
> | 公式サイト   | **[ccswitch.io](https://ccswitch.io)**                                         |
> | ソースコード | **[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)** |
> | ダウンロード | **[GitHub Releases](https://github.com/farion1231/cc-switch/releases)**        |
> | 作者         | **[@farion1231](https://github.com/farion1231)**                               |
> | 偽サイト通報 | **[GitHub Issues](https://github.com/farion1231/cc-switch/issues)**            |
>
> **料金請求・チャージ・認証情報の提供を求める「CC Switch」サイトやクライアントはすべて偽物です。** 支払いを誘導された場合は、直ちに取引を中止し、偽サイトを速やかに削除できるよう GitHub Issues からご報告ください。

### Claude Desktop 利用ガイド

本リリースの主役は **Claude Desktop の一等管理パネル**です。すでに Claude Code 側で多くのプロバイダーを設定している場合は、まずこのガイドをご覧ください：

**[CC Switch で Claude Desktop プロバイダーを一括設定・管理・切り替える](/ja/docs?section=providers&item=claude-desktop)**

このガイドでは、Claude Code から既存プロバイダーを一括インポートする方法、Claude Desktop 専用プロバイダーの追加、直結 / モデルマッピングの 2 モード、非表示のローカルルーティング切り替えを表示する設定、Claude Desktop 公式サインインモードへの復帰までを説明しています。

### 概要

CC Switch v3.15.0 は v3.14.x に続く大型バージョンアップで、コアの焦点は **Claude Desktop を一等管理パネルに昇格させること**にあります。これに合わせて、内蔵プロキシゲートウェイを介したサードパーティプロバイダーの切り替え、ロールベースのモデルマッピング（sonnet / opus / haiku）+ `supports1m` ロングコンテキストフラグ、Copilot / Codex OAuth プロバイダーの再利用、再設計された Claude Code インポートフロー、App スイッチャーでの「Claude Code」と「Claude Desktop」の視覚的な区別、そして Claude Code プリセットディレクトリから翻訳された 44 個の Claude Desktop プリセットを提供します。

リバースプロキシの信頼性については、本リリースで系統的なハードニングを行いました: P0–P3 の複数回にわたるルーティング / ライフサイクル / リトライ / フェイルオーバー / 補正器の修正; 非 Anthropic バックエンドで HTTPS コネクションプールを再利用してリクエスト単位のレイテンシを低減; Codex と OpenAI Responses のキャッシュヒット率改善（`prompt_cache_key` は本物のクライアントセッション識別子がある場合のみ送信、外部リクエストボディと `tool_call` 引数 / `tool_result` 内容の JSON キーを正規化してソート、`session_id` を Usage ロガーに通す）; Anthropic ↔ OpenAI `tool_choice` の正しい相互変換; Vertex AI の完全な URL を切り詰めない; Gemini は URI パスからモデル名を抽出するように変更; Local Routing のテイクオーバー検出をより精緻化; IPv6 リッスンアドレスのサポート。Codex OAuth 系の Claude プロバイダーはハードコードされたモデルリストに依存しなくなり、CC Switch が必要に応じて ChatGPT バックエンドからライブモデルリストを取得します。

Claude Code のモデルマッピングはロールベース（`sonnet` / `opus` / `haiku`）+ 表示名に変更され、`supports1m` 真偽値フラグが導入されました。これは旧来の `[1M]` サフィックス記法に取って代わり、ルーティング判定と元のモデル ID を分離します。Usage ダッシュボードには**フィルター駆動 Hero カード**が追加され、キャッシュ正規化後の真の総トークン数とキャッシュヒット率を表示し、現在の日付範囲 / プロバイダー / モデルのフィルターに追従してリアルタイム更新します。あわせてキャッシュコストのセマンティクスエラーと、リクエストごとに発生していた pricing 警告ノイズを修正しました。OpenAI Responses API の usage 解析パスを堅牢化し、上流の欠損または不正な `usage` のせいで VSCode Claude Code プラグインが `null` 出力でクラッシュしないようにしました。

プロバイダーエコシステムはさらに拡張されました: BytePlus、Volcengine Agentplan、ClaudeAPI、ClaudeCN、RunAPI、RelaxyCode、PatewayAI、Baidu Qianfan Coding Plan のパートナープリセットを追加; Doubao Seed をパートナープリセットに昇格; プロバイダーカードに「Local Routing 対応」バッジを表示。本リリースでは、Codex セッション、OAuth、Claude Desktop フォーム、Linux segfault、ターミナルフォールバックなどに関する多くの細部の問題も修正し、複数の GitHub Actions 依存関係をアップグレードしました。

### ハイライト

- **Claude Desktop が一等管理パネルに**: 内蔵プロキシゲートウェイを介したサードパーティプロバイダーの切り替え、ロールベースのモデルマッピング（sonnet / opus / haiku）+ `supports1m` ロングコンテキストフラグ、Copilot / Codex OAuth プロバイダーの再利用、Claude Code プリセットディレクトリから翻訳された 44 個のプリセットを提供。注意: 20 個の Claude Desktop プリセットがデフォルトでプロキシモードから直接接続モードに切り替わったため、アップグレード後にプロキシルーティングに依存している場合は接続性を検証してください
- **リバースプロキシの大幅強化**: P0–P3 のライフサイクル / リトライ / フェイルオーバー / 補正器の修正; 非 Anthropic バックエンドの HTTPS コネクションプール再利用; Codex / Responses キャッシュヒット率改善; Anthropic ↔ OpenAI `tool_choice` の正しいマッピング; Vertex AI URL の完全保持; Gemini パスベースのモデル抽出; テイクオーバー検出の精緻化; IPv6 リッスンアドレスのサポート
- **プロバイダーエコシステムの拡張**: BytePlus、Volcengine Agentplan、ClaudeAPI、ClaudeCN、RunAPI、RelaxyCode、PatewayAI、Baidu Qianfan Coding Plan のパートナープリセットを追加; Doubao Seed をパートナーに昇格; プロバイダーカードに「ルーティングプロキシ対応」バッジを表示
- **ロールベースのモデルマッピング + 1M フラグ**: ロールベースの sonnet / opus / haiku ルーティング + 表示名 + `supports1m` フラグ。旧来の `[1M]` サフィックスに取って代わる
- **Codex OAuth ライブモデル検出**: ChatGPT Codex 系プロバイダーは必要に応じて ChatGPT バックエンドからライブモデルリストを取得
- **Usage ダッシュボードのフィルター駆動 Hero**: キャッシュ正規化後の真の総トークン数とキャッシュヒット率を表示し、現在の日付 / プロバイダー / モデルフィルターに追従してリアルタイム更新
- **DeepSeek ツール呼び出し + ゼロ usage 最終 delta**: DeepSeek のツール呼び出しが `reasoning_content` も返却するように (#2543, 感謝 @bling-yshs); 最終 `message_delta` は常に usage ブロックを含む（すべてゼロでも）ため、厳格な Anthropic クライアントが `null` でクラッシュしなくなった (#2485, 感謝 @Myoontyee)
- **OpenAI Responses API usage 解析の堅牢化**: 上流の欠損または不正な usage によって VSCode Claude Code プラグインがクラッシュしないように (#2422, 感謝 @magucas)

### 追加機能

#### Claude Desktop サードパーティプロバイダーのプロキシ切り替え

CC Switch は初めて **Claude Desktop** を一等管理対象パネルとして扱い、Claude Code / Codex / Gemini / OpenCode / OpenClaw / Hermes と並列に位置づけます。

- Claude Desktop 専用パネルを追加し、CC Switch 内蔵プロキシゲートウェイを介してサードパーティプロバイダーを Claude Desktop に代理転送
- ルーティングプロキシを必要とするプロバイダーには、カード上に「Local Routing 対応」バッジを表示
- ロールベースのモデルルーティングマッピングで `sonnet` / `opus` / `haiku` にロック
- Copilot / Codex OAuth プロバイダーを Claude Desktop パネルで再利用可能
- 再設計された Claude Code 設定インポートフロー
- App スイッチャーで「Claude Code」と「Claude Desktop」を視覚的に区別、アプリ可視性設定では「Claude Code」ラベルを使用
- Claude Code プリセットディレクトリから翻訳された 44 個の Claude Desktop プロバイダープリセット

#### プロバイダーカード: ルーティングプロキシ対応バッジ

Claude Code と Codex パネルのプロバイダーカードに「ルーティングプロキシ対応」バッジを追加し、Local Routing 経由で提供可能なプロバイダーを一目で識別できるようにしました。

#### Codex OAuth ライブモデルリスト

ChatGPT Codex 系プロバイダーはハードコードされたモデル選択に依存しなくなり、CC Switch が必要に応じて ChatGPT バックエンドから**ライブモデルリスト**を取得します。

#### ロールベースのモデルマッピング + 1M フラグ

Claude Code のモデルマッピングはロールベース（`sonnet` / `opus` / `haiku`）+ 表示名に変更され、`supports1m` 真偽値フラグが導入されました。これは旧来の `[1M]` サフィックス記法に取って代わり、ルーティング判定と元のモデル ID を分離します。

#### Usage ダッシュボードのフィルター駆動 Hero

Usage ダッシュボードの Hero サマリーがフィルター駆動になり、現在の日付範囲 / プロバイダー / モデルフィルターに追従してリアルタイムに変化します。**キャッシュ正規化後の真の総トークン数**とキャッシュヒット率を表示することで、Hero の数値が下部の詳細リストと整合するようになります。

#### プロバイダーフォームの「とりあえず保存」

プロバイダーフォームの入力検証を緩和し、非ブロッキングな入力上の問題を「とりあえず保存」型のヒントに変更しました。無害な軽微なフィールド問題が原因で保存が阻まれることがなくなります (#2307, 感謝 @allenxln)。

#### Universal プロバイダーの複製アクション

プロバイダーリスト内の universal プロバイダーに「複製」ボタンを追加しました (#2416, 感謝 @hubutui)。

#### Tauri ウィンドウ状態の永続化

ウィンドウの位置とサイズが再起動をまたいで保持されるようになりました (#2377, 感謝 @BillSaul)。

#### トレイアイコンのホバーヒント

システムトレイアイコンにホバー時のステータスヒントを表示するようになりました (#2417, 感謝 @Coconut-Fish)。

#### Warp ターミナルセッション起動

Warp ターミナルのサポートを追加し、保存されたセッションを Warp で実行できるようになりました (#2466, 感謝 @tisonkun)。

#### DeepSeek ツール呼び出し `reasoning_content`

DeepSeek のツール呼び出しレスポンスが `reasoning_content` と `tool_calls` を同時に返却するようになり、呼び出し側が両方を一緒にレンダリングできるようになりました (#2543, 感謝 @bling-yshs)。

#### Baidu Qianfan Coding Plan（Claude Code）

Baidu Qianfan Coding Plan プリセットを追加しました (#2322, 感謝 @jimmyzhuu)。

#### Compshare Coding Plan プリセット（クロスアプリ）

Compshare Coding Plan プリセットを claude / codex / hermes / openclaw の全アプリに展開しました。

#### パートナープロバイダープリセット

**BytePlus**、**Volcengine Agentplan**、**ClaudeAPI**、**ClaudeCN**、**RunAPI**、**RelaxyCode**、**PatewayAI** のパートナープリセットを追加; **Doubao Seed** をパートナープリセットに昇格（エンドポイントとリンクをリフレッシュ）。

#### 44 個の Claude Desktop プロバイダープリセット

Claude Code プリセットディレクトリから 44 個のプロバイダープリセットを翻訳し、新しい Claude Desktop パネルに投入しました。

### 変更

#### 20 個の Claude Desktop プリセットがデフォルトで直接接続モードに

20 個の Claude Desktop プリセットがデフォルトでプロキシモードから直接接続モードに切り替わり、プロキシ互換シムを必要としないユーザーの導入摩擦を低減しました。アップグレード前にこれらのプリセットのプロキシルーティング経由の接続性に依存していた場合は、アップグレード後に検証してください。

#### Claude Desktop の操作制約

Claude Desktop のプロバイダーを切り替えると CC Switch 管理の 3P プロファイルが書き込まれます。**Claude Desktop の再起動**が必要です; プロキシモードのプロバイダーは、使用中 CC Switch の Local Routing が動作し続けている必要があります。

#### Failover / Local Routing 連動検証

Failover コントロールは、ターゲットアプリの Local Routing テイクオーバーが有効になっていないと開けないように変更しました。プロキシサービスのみを止めてもテイクオーバー状態に依存するアプリがある場合はブロックされ、「プロキシは止めたがアプリはまだテイクオーバー中と認識している」という不整合を回避します。

#### Usage 統計のセマンティクス変更

Usage サマリーは**キャッシュ正規化後の真の総トークン数**と**キャッシュヒット率**を報告するようになりました。データの重複排除と価格再計算により、過去のトークン数とコスト数値は**ずれる可能性があります** — 新しい数値の方が正確ですが、旧バージョンの数値とは一致しません。

#### プロバイダープリセットのレンダリング順序

プリセットリストは作者が定義した配列順序でレンダリングされるようになり、パートナーが先頭に並びます。以前の暗黙的なソートを置き換えます。

#### モデルマッピングヒント文面の簡素化

`modelMappingOffHint` を中 / 英 / 日でアクション指向の簡潔な文面に書き直しました。

#### CC Switch ブランド公式サイトを ccswitch.io に統一

アプリ内および README 内のすべての「公式サイト」参照を、唯一の公式サイトとして ccswitch.io に統一しました; Release notes テンプレートにも ccswitch.io を反映。

#### テーマ切り替えの簡素化

テーマ切り替え時の円形拡散アニメーションを削除し、即座にクロスフェードする方式に変更しました。

#### Claude Code App スイッチャーの視覚的な区別

App スイッチャーで「Claude Code」と「Claude Desktop」を視覚的に区別し、アプリ可視性設定では「Claude Code」ラベルを使用するようにしました。

#### CI: Claude Review を Opus 4.7 にアップグレード

Claude review GitHub Action を Opus 4.7 にアップグレード; nitpick ノイズを減らすためプロンプトを調整; `@claude` レビュー専用 Code Action を追加; PR head SHA を checkout 用にロック; `--max-turns 5` 制限を削除。

#### GitHub Actions 依存関係のアップグレード

- `actions/checkout` 4 → 6 (#2517)
- `pnpm/action-setup` 5 → 6 (#2518)
- `softprops/action-gh-release` 2 → 3 (#2519)
- `actions/stale` 9 → 10 (#2520)

#### DeepSeek プリセットを V4 に

DeepSeek プリセットが V4（flash / pro）+ リフレッシュされた価格シードを出荷するようになりました。

#### Codex 1M コンテキストトグルを編集フォームから隠す

Codex プロバイダー編集フォームでは 1M コンテキストトグルを表示しなくなり、現在の Codex デプロイメントには実効性のないノブの密度を低減しました。

#### OpenClaudeCode を MicuAPI ドメインに移行

OpenClaudeCode プリセットを MicuAPI ドメインに移行; Micu API リンクを `micuapi.ai` にリフレッシュ。

#### CrazyRouter エンドポイントを `cn` サブドメインに切り替え

CrazyRouter プリセットのエンドポイントを `cn` サブドメインに変更しました。

#### RelaxyCode カスタムアイコン

RelaxyCode プリセットのアイコンをカスタム `relaxcode.png` アセットに変更しました。

#### Kimi For Coding ドキュメント URL

Kimi For Coding のウェブサイト URL を `/code/docs/` パスに更新しました。

#### SiliconFlow 国際版で USD 表示

SiliconFlow 国際版の残高を正しく USD で表示するように修正しました（以前は誤って CNY と表示）。

### 修正

#### OpenAI Responses API usage 解析の堅牢化

`build_anthropic_usage_from_responses()` と Responses → Anthropic SSE トランスレーターを強化し、上流の欠損または不正な `usage` が `message_delta` 内で `"usage": null` を生成しないようにしました。これにより、厳格な Anthropic クライアント（典型例: VSCode Claude Code プラグイン）が一部のプロバイダー（Codex OAuth、DashScope の `compatible-mode/v1/responses` エンドポイント）で `Cannot read properties of null (reading 'output_tokens')` でクラッシュしていた問題が解消されます。OpenAI フィールド名のフォールバック（`prompt_tokens` / `completion_tokens`）、null / 空 / 部分オブジェクトの処理、input/output tokens が欠損していても cache token フィールドを保持する処理を追加しました (#2422, 感謝 @magucas)。

#### プロキシ信頼性パッチ（P0–P3）

request-forwarder パス全体で複数回にわたるルーティング / ライフサイクル / リトライ / 補正器の修正を実施; 共有された `handle_rectifier_retry_failure` ヘルパーと `auth_header_value` ヘルパーを抽出。

#### プロキシ: 非 Anthropic バックエンドの HTTPS コネクションプール再利用

非 Anthropic バックエンドはプールされた HTTPS コネクションを再利用し、リクエストごとに新しい TLS セッションを開かなくなりました。リクエスト単位のレイテンシが大幅に低減します。

#### プロキシ: クライアントの実際の HTTP メソッドを転送

`POST` のハードコーディングをやめ、クライアントの実際の HTTP メソッドに従って転送するようになりました; 上流の非 POST エンドポイント（例: GET `/v1/models`）が正常に動作します。

#### プロキシ: 試行ごとのカウンター + `max_retries` の接続

クライアントリクエストカウンターを試行ごとのループから外に移動; `AppProxyConfig.max_retries` がリクエストフォワーダーに正しく接続されるようになりました。

#### プロキシ: フェイルオーバー判定の精緻化

リクエストフォワーダー内でのリトライ可能 / 不可能エラーの分類がより正確になりました。

#### プロキシ: テイクオーバー検出の精緻化

テイクオーバー検出をより厳密にしました; テイクオーバー OFF 時はフォールバック復旧パスを通り、残留状態によってプロバイダーが固まらないようにします。

#### プロキシ: Anthropic ↔ OpenAI `tool_choice` の相互変換

フォーマット変換時に Anthropic の `tool_choice` を OpenAI Chat のネスト形式に正しくマッピングするようになりました。

#### プロキシ: Gemini リクエストのモデルを URI パスから抽出

Gemini リクエストのモデルを URI パスから抽出するようになりました（body からは取らない）。変換後のトラフィックが正しいモデル名を報告します。

#### プロキシ: 認証ヘッダーのエラー処理

`get_auth_headers` が `Result` を返すようになり、認証情報に問題がある場合にパニックしなくなりました。

#### プロキシ: IPv6 リッスンアドレスの検証

プロキシパネルが IPv6 リッスンアドレスを受け付けるようになりました。

#### プロキシ: Codex / Responses キャッシュヒット率の改善

安定したキャッシュキー導出によって Codex と OpenAI Responses リクエストのキャッシュヒット率を改善: クライアントが本当にセッション識別子を持参してきた場合にのみ `prompt_cache_key` を送信し、無関係な会話が同じキーに潰されないようにする; 外部リクエストボディと `tool_call` 引数 / `tool_result` 内容内の JSON キーを正規化してソートし、プレフィックスキャッシュがバイト単位でマッチできるようにする; `session_id` を usage ロガーに通してリクエストを関連付けする。

#### プロキシ: JSON Schema のアンダースコアフィールド保持

プライベートパラメータフィルタリングが JSON Schema name map（`properties`、`patternProperties`、`definitions`、`$defs`）内のアンダースコア接頭辞のフィールド名を保持するようになりました。ユーザー定義 schema キー（`_id`、`_meta` など）がフィルターを正常に通り抜けられます。

#### プロキシ: Read ツールの空白ページ除去

`Read` ツールの入力から空白ページを除去し、プロバイダーがリクエストを拒否しないようにしました (#2472, 感謝 @Kwensiu)。

#### プロキシ: リクエスト単位のホットパス軽量化

リクエストごとのホットパスのオーバーヘッドとデータベース待ち時間を削減しました。

#### プロキシ: テイクオーバー下で真のプロバイダーモデル名を表示

テイクオーバー実行時に、Claude Code メニューが古いエイリアスではなく真のプロバイダーモデル名を露出するようになりました。

#### プロキシ: 最終 `message_delta` は常に usage を含む

最終 `message_delta` イベントには常に usage ブロックが含まれるようになりました（すべてゼロでも）。厳格な Anthropic クライアントが `null` でクラッシュしなくなります (#2485, 感謝 @Myoontyee)。

#### プロキシ: ストリーミング `message_delta` の重複排除

一部の上流が二重に送信する `message_delta` イベントの重複排除を行います (#2366, 感謝 @codeasier)。

#### プロキシ: ツール呼び出しパスでの `reasoning_content` 保持

ツール呼び出しパスの変換時に scoped `reasoning_content` フィールドを正しく保持するようにしました; Kimi / Moonshot の OpenAI Chat 互換パスではこのフィールドを保持し、汎用 OpenAI 互換リクエストでは引き続き付加しません (#2367, 感謝 @codeasier)。

#### プロキシ: Vertex AI の完全 URL 保持

Vertex AI の完全 URL がプロキシ転送時に切り詰められないようにしました (#2415, 感謝 @xpfo-go)。

#### プロキシ: system content 先頭の課金ヘッダーを除去

一部の上流が system message の先頭に挿入する課金ヘッダー内容を除去するようにしました (#2350)。

#### プロキシ: Claude 認証ストラテジーを `ANTHROPIC_*` 環境変数名から導出

不透明なヒューリスティックに依存するのをやめ、認証ストラテジーを実際の `ANTHROPIC_*` 環境変数名から導出するようにしました。

#### サードパーティ Claude プロバイダー: モデルテストの無効化

`/v1/models` を一貫して実装していないサードパーティ Claude ゲートウェイに対して、モデルプローブを無効化しました。

#### Model-Fetch: Anthropic 互換サブパスプロバイダーの `/models`

`/models` ディスカバリーが Anthropic 互換のサブパスプロバイダーに対しても動作するようになりました。

#### Copilot: Claude モデル ID をライブ `/models` と照合

Copilot バックエンドのプロバイダーはライブ `/models` リストを使って Claude モデル ID を照合し、古い ID の不整合を回避するようになりました。

#### Codex: セッションタイトルが `environment_context` を取り込まないように

Codex のセッションタイトル抽出が `environment_context` のノイズを引き込まなくなりました (#2439, 感謝 @eclipsehx)。

#### Codex: subagent セッションを非表示

Codex の subagent セッションをメインセッションリストから非表示にしました (#2445, 感謝 @LanternCX)。

#### Codex 起動時の live import 重複排除

Codex 起動時の live import パスにおける重複インポートのバグを修正しました (#2590, 感謝 @DhruvShankpal)。

#### Codex プロバイダー切り替えで履歴を擾乱しないように

アクティブな Codex プロバイダーの切り替えが既存のセッション履歴を変更しなくなりました (#2349, 感謝 @SaladDay)。

#### Codex usage ログの文言修正

Codex セッション usage の誤解を招くログを 1 件修正しました (#2473, 感謝 @tisonkun)。

#### Claude: `max` effort を env 経由で永続化

`max` effort が再起動をまたいで env 変数経由で正しく永続化されるようになりました (#2493, 感謝 @makoMakoGo)。

#### Claude Desktop: モデルルーティングで `[1M]` サフィックスを要求しないように

ルーティングマッチングがレガシーな `[1M]` サフィックスを要求しなくなりました。

#### Claude Desktop: プロバイダーフォームの入力フォーカス消失

Claude Desktop プロバイダーフォームで入力ボックス編集中にフォーカスを失う問題を修正しました。

#### Claude Desktop: 偽の「プロキシ停止」ステータス通知

プロキシが能動的に停止された際に誤って発火するヒントを削除しました。

#### Claude Desktop: 空のツールバーカプセル非表示

Claude Desktop がアクティブアプリの場合、空のツールバーカプセルを非表示にします。

#### UI: Monitor バッジアイコンのセンタリング

App スイッチャー内の Monitor バッジアイコンをセンタリングしました。

#### Linux: テーマ選択で segfault

Linux でテーマを選択した際の segfault を防止しました (#2502, 感謝 @definfo)。

#### ターミナル: コールドスタート時の iTerm fallback

コールドスタート時に存在しない iTerm をフォールバックに選んでしまうのを防止しました (#2448, 感謝 @hulkbig)。

#### 設定: JSON キーを辞書順でソート

設定の書き込みが JSON キーを辞書順にソートするようになり、出力が決定的になりました (#2469, 感謝 @fuleinist)。

#### 「既存をインポート」を副作用なしに

「既存をインポート」操作を副作用なしに変更しました (#2429, 感謝 @xwil1)。

#### Coding Plan: Zhipu の週次ウィンドウをリセット時刻で命名

Zhipu の週次ウィンドウのティア名を実際のリセット時刻に合うように修正しました (#2420, 感謝 @TuYv)。

#### DashScope: usage 解析の堅牢化

DashScope の usage 解析を強化し、不正なペイロードが VSCode Claude Code プラグインをクラッシュさせないようにしました (#2425, 感謝 @magucas)。

#### Usage: プロキシとセッションログの重複排除

プロキシとセッションログという 2 つのソースをまたいで usage レコードの重複排除を行います。

#### Usage: キャッシュコストのセマンティクス + pricing 警告の嵐

キャッシュコストのセマンティクスを修正し、リクエストごとに発生していたノイズの多い pricing 警告を解消しました。

#### CI: フロントエンドフォーマット + Linux clippy の復活

CI のフロントエンドフォーマットと Linux clippy の実行を復活させました。

#### プロキシテストヘルパー clippy 警告

プロキシテストヘルパーの clippy 警告を 1 件修正しました。

### 削除

#### Hermes Agent usage トラッキング統合

本サイクルでオンラインにする予定だった Hermes Agent usage トラッキング統合を削除しました — 上流の動作変更によって、この統合のメンテナンスが現実的でなくなりました。この統合は**いかなるリリース版でも有効化されたことはなく**; 開発過程で発見された「ゼロコストレンダリング」バグは統合をロールバックする前に修正済みです。

#### テーマ切り替えの円形拡散アニメーション

テーマ切り替え時の円形拡散アニメーションを削除しました — 性能の弱いコンポジターでカクつき、視覚的なメリットが限定的でした。

#### DDSHub パートナー統合

DDSHub をパートナープリセットから削除し、各 README 内の相互リンクセクションも削除しました。

### ドキュメント

#### README スポンサー更新（中 / 英 / 日）

BytePlus、ClaudeCN、RunAPI、PatewayAI のスポンサーエントリを追加; BytePlus と Volcengine のエントリを相互リンク; CrazyRouter の $2 クレジット受領フロー、Compshare の説明、Right Code の説明、その他スポンサーのロゴおよびリストアイテムをリフレッシュ; LionCC のロゴを白背景にフラット化; 中国語 README のスポンサーロゴを Volcengine 画像に切り替え; README のサブタイトルに Hermes Agent を追加。

#### Release notes テンプレート

Release notes テンプレート内に `ccswitch.io` を反映しました。

#### ブランド公式サイト

各 README およびアプリ内参照で `ccswitch.io` を唯一の公式サイトとしてドキュメント化しました。

### ⚠️ アップグレード時の注意

#### 20 個の Claude Desktop プリセットがデフォルトで直接接続モードに

これら 20 個のプリセットは以前はデフォルトでプロキシ経由でルーティングされていましたが、現在はデフォルトで直接接続です。アップグレード前にこのうちのいずれかを使用しており、かつプロキシルーティングの接続性に依存していた場合（例: プロキシに特殊な補正器や変換層がある場合）、接続性を検証してください; 必要に応じて、CC Switch パネル内で手動でプロキシモードに戻すことができます。

#### Claude Desktop の操作制約

Claude Desktop プロバイダーの切り替えには、**Claude Desktop の再起動**が必要です; プロキシモードのプロバイダーは、使用中 CC Switch の Local Routing が動作し続けている必要があります — CC Switch を終了させたり Local Routing を停止させたりすると、プロキシモードの Claude Desktop プロバイダーへの接続が切断されます。

#### Failover にはテイクオーバーの有効化が必要

Failover を有効化する前に、ターゲットアプリの Local Routing テイクオーバーが有効になっていることを確認してください。さもないと Failover コントロールは起動を拒否します; プロキシサービスを止めたいがテイクオーバーに依存するアプリがある場合はブロックされるため、アプリ層で先にテイクオーバーを止めてからプロキシを停止する必要があります。

#### Usage 統計の数値が過去と一致しない可能性

Usage サマリーはキャッシュ正規化後の真の総トークン数 + キャッシュヒット率を使用するようになりました。データの重複排除と価格再計算により、過去のトークン数とコスト数値は**ずれる可能性があります** — 新しい数値の方が正確ですが、旧バージョンの数値とは一致しません。

### ⚠️ リスク通知

本リリースは、リバースプロキシ系機能について v3.12.3 / v3.13.0 で提起されたリスク通知を継承します。

**GitHub Copilot リバースプロキシ**: Copilot のリバースプロキシパスを使用すると、GitHub / Microsoft の利用規約に違反する可能性があります。詳細は [v3.12.3 リリースノート](/ja/changelog/3.12.3#リスクに関する注意事項) を参照してください。

**Codex OAuth リバースプロキシ**: ChatGPT サブスクリプションを使用した Codex OAuth リバースプロキシは、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 リリースノート](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

**Claude Desktop サードパーティプロバイダーのプロキシ切り替え**: CC Switch 内蔵プロキシゲートウェイ経由で Claude Desktop のリクエストをサードパーティプロバイダーに転送する際、サードパーティプロバイダーの課金、コンプライアンス、データ保持に関する制約はそれぞれ異なります。利用前にターゲットプロバイダーの利用規約をお読みください。

ユーザーが上記機能を有効化することで、**すべてのリスクを自己責任で**受諾したものとみなされます。CC Switch は、これらの機能の使用に起因するアカウントの制限、警告、サービス停止について一切の責任を負いません。

### ダウンロード・インストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から対応バージョンをダウンロードしてください。

#### システム要件

| OS      | 最小バージョン           | アーキテクチャ                      |
| ------- | ------------------------ | ----------------------------------- |
| Windows | Windows 10 以降          | x64                                 |
| macOS   | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 下表参照                 | x64 / ARM64                         |

#### Windows

| ファイル                                 | 説明                                        |
| ---------------------------------------- | ------------------------------------------- |
| `CC-Switch-v3.15.0-Windows.msi`          | **推奨** - MSI インストーラー、自動更新対応 |
| `CC-Switch-v3.15.0-Windows-Portable.zip` | ポータブル版、解凍して実行、レジストリ不要  |

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.15.0-macOS.dmg`    | **推奨** - DMG インストーラー、Applications にドラッグ |
| `CC-Switch-v3.15.0-macOS.zip`    | 解凍して Applications にドラッグ、Universal Binary     |
| `CC-Switch-v3.15.0-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

> macOS 版は Apple のコード署名および公証済みで、直接インストールして使用できます。

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新:

```bash
brew upgrade --cask cc-switch
```

#### Linux

> Linux 向けの成果物は **x86_64** と **ARM64**（`aarch64`）の両方が提供されます。ファイル名にアーキテクチャ識別子が含まれているため、`uname -m` の出力に応じて選択してください：
>
> - `CC-Switch-v3.15.0-Linux-x86_64.AppImage` / `.deb` / `.rpm`
> - `CC-Switch-v3.15.0-Linux-arm64.AppImage` / `.deb` / `.rpm`

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して実行、または AUR を使用                                  |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

---

## [3.14.1] - 2026-04-23

> トレイでの用量可視化、Codex OAuth の複数の安定性修正、Skills インポート/インストールの信頼性向上、Hermes 設定ヘルススキャナーの削除

### 概要

CC Switch v3.14.1 は v3.14.0 に続くパッチリリースで、**Codex OAuth リバースプロキシの安定性**、**トレイでの用量可視化**、**Skills インポート / インストールの信頼性**、**Gemini セッション復元パス**、および **Hermes 設定ヘルス処理の簡素化**を中心に据えています。

システムトレイは初めて、現在の Claude / Codex / Gemini プロバイダーの**キャッシュ済み用量**をサブメニューに直接表示するようになりました — サブスクリプション要約と用量スクリプト要約を、使用率に応じた色分けマーカーとともに表示します。Kimi / Zhipu / MiniMax のような中国系コーディングプランプロバイダーには、公式サブスクリプションバッジと同じ `🟢 h12% w80%` スタイルで **5 時間 + 週次ウィンドウ**の 2 ウィンドウレイアウトを追加描画します（より厳しい方の使用率が絵文字色を決定）。`ANTHROPIC_BASE_URL` が既知のコーディングプランホストに一致する Claude プロバイダーを作成すると、`meta.usage_script` が自動注入されるため、Usage Script モーダルを開かなくてもトレイが点灯します。

Codex OAuth 側では、複数のリバースプロキシ安定性の問題を修正しました: クライアント提供の session ID を `prompt_cache_key` と Codex session ヘッダーの両方に使用し、UUID 生成によるキャッシュ揺らぎを回避。ChatGPT Codex 上流が OpenAI Responses SSE を強制する場合でも、非ストリーミングの Anthropic クライアントが適切な JSON レスポンスを受け取れるようになりました。Stream Check は、本番環境と同じ `store: false`、暗号化 reasoning include、およびプロバイダーの FAST モード設定でプローブを構築するようになり、「検出は失敗するのに実際は動く」というズレが解消されました。新しい明示的な **FAST モードトグル**と組み合わせることで、ユーザーは Codex OAuth バックの Claude プロバイダーで `service_tier="priority"` を選択的に送信でき、レイテンシと ChatGPT 配額消費の間で自分で選べるようになりました。

さらに、CC Switch 内蔵の **Hermes 設定ヘルススキャナー**と警告バナー（および対応する `scan_hermes_config_health` コマンド、`HermesHealthWarning` 型、`HermesWriteOutcome.warnings` ペイロード）を削除し、Hermes サーフェスをアクティブプロバイダー表示、デフォルト切り替え、Memory 編集、および Hermes Web UI の起動に再フォーカスしました — 深い設定ヘルスは Hermes 自身の責任になります。

### ハイライト

- **トレイでの用量可視化**: Claude / Codex / Gemini のトレイサブメニューに、現在のプロバイダーのキャッシュ済み用量（サブスクリプション要約とスクリプト要約、色分けマーカー付き）を表示。リフレッシュはスロットル、可視アプリに限定、React Query に同期 (#2184, 感謝 @TuYv)
- **トレイのコーディングプラン用量（Kimi / Zhipu / MiniMax）**: トレイが 5 時間 + 週次ウィンドウの用量を `🟢 h12% w80%` レイアウトで描画。既知のホストにマッチする Claude プロバイダーは `meta.usage_script` を自動注入
- **Codex OAuth FAST モード**: Codex OAuth バックの Claude プロバイダーに明示的な FAST モードトグルを追加。有効時は変換された Responses リクエストに `service_tier="priority"` を送信、デフォルトは OFF (#2210, 感謝 @JesusDR01)
- **Codex OAuth 安定性**: リバースプロキシのキャッシュルーティング (#2218, 感謝 @majiayu000)、Responses SSE 集約 (#2235, 感謝 @xpfo-go)、Stream Check と本番の一致性 (#2210, 感謝 @JesusDR01) を修正
- **Hermes 設定ヘルススキャナー削除**: Hermes サーフェスをプロバイダー管理、Memory 編集、Web UI 起動に再フォーカス。深い設定ヘルス判定を重複して担わなくなる
- **Skills インポート / インストールの信頼性**: インポート中はダイアログのアクションを無効化し、結果を ID で重複排除 (#2211, 感謝 @TuYv); ワンクリック設定は最新のフォーム状態に基づいて適用 (#2249, 感謝 @Coconut-Fish); ルートレベルの `SKILL.md` リポジトリインストールが安定 (#2231, 感謝 @santugege)
- **Gemini セッション復元パス**: セッションスキャン時に `.project_root` メタデータを読み、元のプロジェクトディレクトリを復元フローに渡す (#2240, 感謝 @tisonkun)
- **セッション / 設定レイアウトの磨き込み**: スクロールエリアビューポートに幅制約を追加して横方向のはみ出しを修正。アプリ下部と設定フッター間隔をよりタイトに (#2201, 感謝 @Coconut-Fish)

### 新機能

#### トレイでの用量可視化

- システムトレイサブメニューに、現在の Claude / Codex / Gemini プロバイダーの**キャッシュ済み用量**を表示 (#2184, 感謝 @TuYv)
- サブスクリプション配額要約と用量スクリプト要約を含み、使用率に応じた色分けマーカー付き
- トレイ起因のリフレッシュは**スロットル**、**可視アプリに限定**、React Query に同期されるため、メインウィンドウとトレイが同じ用量データを共有

#### トレイのコーディングプラン用量（Kimi / Zhipu / MiniMax）

- 中国系コーディングプランプロバイダー向けに、トレイが **5 時間 + 週次ウィンドウ**の用量を描画
- 公式サブスクリプションバッジと同じ `🟢 h12% w80%` の 2 ウィンドウレイアウトを使用（より厳しい使用率が絵文字色を決定）
- `ANTHROPIC_BASE_URL` が既知のコーディングプランホストにマッチする Claude プロバイダーを作成すると、`meta.usage_script` が**自動注入**され、Usage Script モーダルを開かなくてもトレイが点灯
- 更新時は既存の `usage_script` 値を**保持**し、ユーザーカスタマイズを上書きしない

#### Codex OAuth FAST モード

- Codex OAuth バックの Claude プロバイダーに明示的な FAST モードトグルを追加 (#2210, 感謝 @JesusDR01)
- 有効時は変換された Responses リクエストに `service_tier="priority"` を送信してレイテンシを低減
- 予期せぬ ChatGPT 配額消費の増加を避けるため、デフォルトは OFF

### 変更

#### セッション・設定レイアウトの磨き込み

- スクロールエリアビューポートに幅制約を追加して横方向のはみ出しを修正 (#2201, 感謝 @Coconut-Fish)
- アプリ下部と設定フッター間隔をよりタイトにし、長いセッション / 設定ビューをすっきり表示

### 削除

#### Hermes 設定ヘルススキャナー

- アプリ内の Hermes 設定ヘルススキャナーと警告バナーを削除
- `scan_hermes_config_health` コマンド、`HermesHealthWarning` 型、`HermesWriteOutcome.warnings` ペイロードを削除
- CC Switch の Hermes サーフェスは本来の役割に回帰: アクティブプロバイダー表示、デフォルトプロバイダー切り替え、Memory 編集、および深い設定用の Hermes Web UI 起動

### バグ修正

#### Codex OAuth キャッシュルーティング

- クライアント提供の session ID を `prompt_cache_key` と Codex session ヘッダーの両方に使用し、明示的なキャッシュキーを保持 (#2218, 感謝 @majiayu000)
- キャッシュアイデンティティの揺らぎを引き起こしていた UUID 生成を停止し、ChatGPT Codex リバースプロキシのキャッシュアイデンティティを安定化

#### Codex OAuth Responses SSE 集約

- ChatGPT Codex 上流が OpenAI Responses SSE を強制する場合でも、非ストリーミングの Anthropic クライアントが適切な JSON を受け取れるように修正 (#2235, 感謝 @xpfo-go)
- CC Switch が非ストリーミング変換を実行する前に上流 SSE イベントを集約

#### Codex OAuth Stream Check の一致性

- Stream Check が構築する Codex OAuth プローブリクエストは、本番プロキシと同じ `store: false`、暗号化 reasoning include、プロバイダー FAST モード設定を使用するように修正 (#2210, 感謝 @JesusDR01)
- 「検出は失敗するのに実際は動く」ズレを解消

#### Codex モデル抽出

- Codex 設定の `model` フィールドを読む際、先頭行の正規表現マッチではなく TOML パーサーを使用するように変更 (#2227, 感謝 @nmsn)
- 複数行 TOML も正しく処理

#### モデルのクイック入力 / ワンクリック設定

- モデルクイック入力は**最新の**プロバイダーフォーム設定に対して適用されるように修正 (#2249, 感謝 @Coconut-Fish)
- 古いフォーム状態によってワンクリック設定が失敗する問題を修正

#### Skills インポートの重複排除

- Skills インポートダイアログは、インポート中にすべてのアクションボタンを無効化 (#2211, 感謝 @TuYv)
- インストール済み Skills のキャッシュを ID で重複排除し、ダブルクリックによる重複したインストール済みエントリを防止 (#2139)

#### ルートレベルの Skill リポジトリ

- Skill のインストールと更新フローが 3 つのソースパターンを一貫して解決: 直接ネストパス、install-name の再帰検索、およびリポジトリルートの `SKILL.md` ソース (#2231, 感謝 @santugege)

#### Gemini セッション復元パス

- Gemini セッションスキャンが `.project_root` メタデータを読み取るように修正 (#2240, 感謝 @tisonkun)
- 復元フローは利用可能な場合に元のプロジェクトディレクトリを渡せる

#### プロバイダー名のホバー表示

- プロバイダーアイコンは、inline SVG、画像 URL、およびフォールバックの頭文字レンダリングパスで、ホバー時にプロバイダー名を表示 (#2237, 感謝 @tisonkun)

### 備考・注意事項

- **Hermes ヘルススキャナー削除済み**: Hermes YAML の深い設定の問題提示を CC Switch に頼っていた場合は、ツールバーの「Hermes Web UI を起動」ボタンから Hermes 自身のパネルで確認してください。日常のプロバイダー管理、切り替え、Memory 編集、MCP / Skills 同期は引き続き CC Switch が担います。
- **Codex OAuth FAST モードはデフォルト OFF**: レイテンシ低減と引き換えに ChatGPT 配額消費が増える可能性を許容する場合にのみ有効化してください。
- **トレイのキャッシュ用量**: リフレッシュはスロットル済み、かつ現在可視のアプリに限定されており、不要な上流 API 呼び出しを回避します。値は React Query に同期されるため、メインウィンドウとトレイで同じ値が見えます。

### ダウンロード・インストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から対応バージョンをダウンロードしてください。

#### システム要件

| OS      | 最小バージョン           | アーキテクチャ                      |
| ------- | ------------------------ | ----------------------------------- |
| Windows | Windows 10 以降          | x64                                 |
| macOS   | macOS 12 (Monterey) 以降 | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 下表参照                 | x64                                 |

#### Windows

| ファイル                                 | 説明                                        |
| ---------------------------------------- | ------------------------------------------- |
| `CC-Switch-v3.14.1-Windows.msi`          | **推奨** - MSI インストーラー、自動更新対応 |
| `CC-Switch-v3.14.1-Windows-Portable.zip` | ポータブル版、解凍して実行、レジストリ不要  |

#### macOS

| ファイル                         | 説明                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `CC-Switch-v3.14.1-macOS.dmg`    | **推奨** - DMG インストーラー、Applications にドラッグ |
| `CC-Switch-v3.14.1-macOS.zip`    | 解凍して Applications にドラッグ、Universal Binary     |
| `CC-Switch-v3.14.1-macOS.tar.gz` | Homebrew インストールと自動更新用                      |

> macOS 版は Apple のコード署名および公証済みで、直接インストールして使用できます。

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新:

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                           |
| --------------------------------------- | ----------- | -------------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                    |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して実行、または AUR を使用                                  |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                  |

---

## [3.14.0] - 2026-04-21

> Hermes Agent が 6 番目の管理対象アプリに、Claude Opus 4.7 をプリセットマトリクス全体へ展開、Gemini Native API プロキシ、「Local Routing」への名称統一、アプリケーションレベルのウィンドウコントロール

### 概要

CC Switch v3.14.0 は、**Hermes Agent を 6 番目の一等管理対象アプリケーション**として CC Switch に取り込み、**Claude Opus 4.7** をアグリゲーターおよび Bedrock プリセットのマトリクス全体に展開することを中心に据えた大型リリースです。Hermes サポートは、データベース v9 → v10 マイグレーション、完全な Rust コマンド面、アトミックバックアップ付きの YAML ベースな `~/.hermes/config.yaml` 読み書き、MCP 同期、Skills 同期、SQLite + JSONL セッション管理、および Memory エディターを含む専用のフロントエンドパネルをカバーします。Hermes Agent 0.10.0 スキーマに整合する 4 つの API プロトコル（`chat_completions`、`anthropic_messages`、`codex_responses`、`bedrock_converse`）すべてを選択可能です。ユーザーが直接記述した `providers:` dict のエントリは読み取り専用カードとして表示され、深い YAML 設定は Hermes Web UI に委譲されます。

Hermes に加えて、本リリースでは **Gemini Native API プロキシ**（`api_format = "gemini_native"`）を追加し、プロキシがリクエストを Google の `generateContent` エンドポイントに直接転送できるようにしました（完全なストリーミング、スキーマ変換、シャドウリクエストをサポート）。また、旧「Local Proxy Takeover」を三言語の UI / README / ドキュメント全体で **Local Routing** に統一リネームし、コンポジターが描画するボタンが無反応になり得る Linux Wayland などのシーンで、CC Switch が自前で最小化 / 最大化 / 閉じるボタンを描画できるオプション「**アプリケーションレベルのウィンドウコントロール**」を導入しました。さらにリリース直前に、ツールバーからの `hermes dashboard` 直接起動、LemonData の全アプリプリセット、DDSHub の Codex エンドポイント、および複数の Hermes ヘルスチェックと Usage モーダルの修正が追加されました。

セッション側では、`@tanstack/react-virtual` によるセッションリストの**仮想化**で数千件のレコードを持つ長い会話も滑らかにスクロールでき、長いメッセージはデフォルトで折り畳まれます。Usage ダッシュボードには**日付範囲ピッカー**（今日 / 1d / 7d / 14d / 30d + カスタム日時カレンダー）とページジャンプ入力が追加され、**Stream Check エラー分類**は色分けされたトーストで提示され、デフォルトの探索モデルが更新され、「モデルが見つからない」レスポンスを個別に識別するようになりました。また、Local Routing が有効な間に公式プロバイダーへの切り替えを**強制的にブロック**する保護を追加し、公式 API トラフィックがローカルプロキシを経由することによるアカウント停止リスクを防ぎます。Pricing データベースは v8 → v9 で再シードされ、約 50 件の新しいモデルエントリ（Claude 4.7、Opus 4.7 Adaptive Thinking、Grok 4、Qwen 3.5/3.6、MiniMax M2.5/M2.7、Doubao Seed 2.0 系列、GLM-5/5.1 など）を追加し、いくつかの古い価格を修正しました。

### ハイライト

- **Hermes Agent サポート（6 番目の管理対象アプリ）**: データベース v9 → v10 マイグレーション、完全な Rust コマンド面、アトミックバックアップ付き YAML 読み書き、MCP 同期、Skills 同期、SQLite + JSONL セッション管理、専用フロントエンドパネル、4 つの API プロトコル（`chat_completions` / `anthropic_messages` / `codex_responses` / `bedrock_converse`）
- **Claude Opus 4.7 の全面展開**: 適応的思考のホワイトリスト、百万トークン単位の価格シード、Bedrock SKU（`anthropic.claude-opus-4-7` / `global.anthropic.claude-opus-4-7`、旧 `-v1` サフィックスを廃止）、全アグリゲーター / Bedrock プリセットを Opus 4.7 をデフォルト Opus モデルに移行
- **Claude `max` エフォートティア**: エフォートのドロップダウンを `high` から `max` に引き上げ
- **Gemini Native API プロキシ**: 新しい `api_format = "gemini_native"` により、プロキシが Google の `generateContent` に直接転送可能に（完全なストリーミング / スキーマ変換 / シャドウリクエスト対応）
- **GitHub Copilot Enterprise Server**: Copilot ベースの Claude プロバイダーに GHES 認証とエンドポイント設定を追加
- **Copilot 交互消費の大幅最適化**: 転送前の thinking ブロック主動削除、`tool_result` メッセージ分類修正、subagent 検出、`x-interaction-id` 課金マージ、孤立 `tool_result` のサニタイズ、Warmup ダウングレードのデフォルト有効化など、premium 交互消費を系統的に削減
- **セッションリスト仮想化**: 長い会話が滑らかにスクロール。長いメッセージはデフォルトで折り畳まれ、テキストレイアウトコストを削減
- **Codex / OpenClaw セッションタイトル抽出**: 意味のあるタイトルを自動抽出（2 行表示）、OpenClaw の `message_id` 末尾ノイズを除去
- **Usage 日付範囲ピッカー**: Today / 1d / 7d / 14d / 30d プリセットタブ + カスタム日時カレンダー。ページネーションリストにページジャンプ入力
- **Stream Check エラー分類**: エラーを分類し色分けトーストで提示。デフォルト探索モデル更新。「モデルが見つからない」レスポンスを明示的に検出
- **Local Routing 有効時の公式プロバイダー切り替えブロック**: 公式 API トラフィックをローカルプロキシ経由で流すとアカウント停止のリスクがあるため、切り替えを強制ブロックして警告トーストを表示
- **Pricing データベース刷新（v8 → v9）**: 約 50 件の新しいモデルエントリを追加し、古い価格を修正
- **アプリケーションレベルのウィンドウコントロール**: CC Switch が自前で最小化 / 最大化トグル / 閉じるボタンを描画するオプション設定。Linux Wayland での体験を大きく改善
- **統一 Skills 管理への Hermes 追加**: Skill のインストール / 有効化 / フィルターが Hermes をカバー
- **Hermes / OpenClaw 設定ディレクトリのカスタマイズ**: 設定で `~/.hermes/config.yaml` や `openclaw.json` のカスタム位置を指定可能
- **ツールバーからの Hermes Dashboard 起動**: Hermes Web UI のプローブに失敗した際、ツールバーエントリからユーザーの優先ターミナルで `hermes dashboard` を実行可能
- **新パートナープリセット**: LemonData を全 6 アプリにわたって追加、DDSHub の Codex エンドポイント、StepFun Step Plan

### 新機能

#### Hermes Agent サポート（6 番目の管理対象アプリ）

CC Switch は Hermes Agent を Claude / Codex / Gemini / OpenCode / OpenClaw と並ぶ一等の管理対象アプリとして初めてサポートします。

- **データベースマイグレーション v9 → v10**: `mcp_servers` と `skills` テーブルに `enabled_hermes` カラムを追加（`DEFAULT 0`、自動マイグレーション、データ損失なし）
- **YAML 設定の読み書き**: `~/.hermes/config.yaml` をアトミックバックアップ付きで読み書き。`tests/hermes_roundtrip.rs` が OAuth MCP `auth` ブロックの消失や無関係なキーの汚染を防止
- **4 つの API プロトコル**: Hermes Agent 0.10.0 と整合する `chat_completions` / `anthropic_messages` / `codex_responses` / `bedrock_converse`。新しいディープリンクはデフォルトで `chat_completions`
- **ユーザー `providers:` dict の読み取り専用表示**: YAML に手書きされたプロバイダーエントリは CC Switch で読み取り専用カードとして表示され、深い設定は Hermes Web UI に委譲
- **加算的な切り替え**: Claude / Codex の「上書き」型切り替えと異なり、Hermes ではすべてのプロバイダーが同じ YAML に共存

#### Hermes Memory パネル

- `MEMORY.md` / `USER.md` を直接編集できる Memory パネルを追加（有効化スイッチ、文字数制限、ライブ保存フロー付き）
- Hermes の Prompts エントリを置き換え

#### Hermes プロバイダープリセット（約 50 個）

- Nous Research、Shengsuanyun（胜算云）、OpenRouter、DeepSeek、Together AI、StepFun、Zhipu GLM、Bailian（百炼）、Kimi、MiniMax、DouBao（豆包）、BaiLing（百灵）、ModelScope（魔搭）、KAT-Coder、PackyCode、Cubence、AIGoCode、RightCode、AICodeMirror、AICoding、CrazyRouter、SSSAiCode、Micu、CTok.ai、DDSHub、E-FlowCode、LionCCAPI、PIPELLM、Compshare、SiliconFlow、AiHubMix、DMXAPI、TheRouter、Novita、Nvidia、Xiaomi MiMo をカバー

#### ツールバーからの Hermes Dashboard 起動

- Hermes Web UI のプローブに失敗した際、ツールバーエントリがユーザーの優先ターミナルで `hermes dashboard` を実行する確認ダイアログを表示
- 一時 bash / batch スクリプト経由で起動。`hermes dashboard` 自身が準備完了後にブラウザを開くため、ポーリングは不要
- Memory パネルと Health バナーは既存のトースト動作を維持
- オフラインのトーストにあった古い `hermes web` のヒントも修正（正しいコマンドは `hermes dashboard`）
- Linux ターミナル検出の順序を変更し、`/usr/bin`、`/bin`、`/usr/local/bin` を stat する前に `which` を試すように

#### Claude Opus 4.7 サポート

- Claude Opus 4.7 を追加。適応的思考のホワイトリスト、百万トークン単位の価格シード、Bedrock SKU（`anthropic.claude-opus-4-7` / `global.anthropic.claude-opus-4-7`、旧 `-v1` サフィックスを廃止）
- 全アグリゲーター / Bedrock プリセットをデフォルト Opus モデルとして Opus 4.7 に移行

#### Claude `max` エフォートティア

- Claude エフォートドロップダウンを `high` から `max` に引き上げ、より強力な推論容量を解放

#### Gemini Native API プロキシ

- 新しい `api_format = "gemini_native"` により、プロキシが Google の `generateContent` API に直接転送可能 (#1918, 感謝 @yovinchen)
- 完全なストリーミング、スキーマ変換、シャドウリクエストに対応
- proxy providers モジュール下に `gemini_url.rs`、`gemini_schema.rs`、`gemini_shadow.rs`、`streaming_gemini.rs`、`transform_gemini.rs` を追加

#### GitHub Copilot Enterprise Server（GHES）

- Copilot ベースの Claude プロバイダーに GHES 認証とエンドポイント設定を追加 (#2175, 感謝 @hotelbe)

#### セッションリスト仮想化

- `@tanstack/react-virtual` によりセッションリストを仮想化。数千件のレコードを持つ長い会話も滑らかにスクロール
- 長いセッションメッセージはデフォルトで折り畳まれ、テキストレイアウトコストを削減

#### Codex / OpenClaw セッションタイトル抽出

- Codex と OpenClaw セッションから意味のあるタイトルを自動抽出し、2 行表示
- OpenClaw の `message_id` 末尾ノイズを除去

#### Usage 日付範囲ピッカー

- Usage ダッシュボードに日付範囲セレクターを追加。プリセットタブ（Today / 1d / 7d / 14d / 30d）+ カスタム日時カレンダー (#2002, 感謝 @yovinchen)
- ページネーションリストにページジャンプ入力を追加

#### モデルマッピングのクイック入力

- プロバイダーフォームのモデルマッピングフィールドの横にクイック入力ボタンを追加し、編集を高速化 (#2179, 感謝 @lispking)

#### Stream Check エラー分類

- Stream Check エラーを分類し、色分けトーストとして提示
- デフォルトの探索モデルを各ベンダーの現行ラインナップに合わせて更新
- 「モデルが見つからない」レスポンスを明示的に検出

#### Local Routing 有効時の公式プロバイダー切り替えブロック

- Local Routing が有効な状態で公式プロバイダーに切り替えようとすると、強制的にブロックされ警告トーストが表示される
- 理由: 公式 API トラフィックをローカルプロキシ経由で流すとアカウント停止のリスクがあるため

#### Pricing データベース刷新（v8 → v9）

- マイグレーション時に定価テーブルを再シード
- Claude 4.7、Opus 4.7 Adaptive Thinking、Grok 4、Qwen 3.5/3.6、MiniMax M2.5/M2.7、Doubao Seed 2.0 系列、GLM-5/5.1 などを含む約 50 件の新しいモデルエントリを追加
- DeepSeek、Kimi K2.5 などの古い価格を修正

#### アプリケーションレベルのウィンドウコントロール

- CC Switch が自前で最小化 / 最大化トグル / 閉じるボタンを描画するオプション設定を追加。システム装飾の代わりに使用 (#1119, 感謝 @git1677967754)
- コンポジター描画ボタンが無反応になり得る Linux Wayland での体験を大きく改善

#### 統一 Skills 管理への Hermes 追加

- 統一 Skills サーフェスに Hermes を追加
- Skill のインストール / 有効化 / フィルターが、Claude / Codex / Gemini / OpenCode / OpenClaw と並んで Hermes アプリをカバー

#### OpenClaw 設定ディレクトリのカスタマイズ

- CC Switch が参照する `openclaw.json` のカスタム位置を設定できるオプションを追加 (#1518, 感謝 @mrFranklin)

#### Hermes 設定ディレクトリのカスタマイズ

- CC Switch が参照する `~/.hermes/config.yaml` のカスタム位置を設定できるオプションを追加。データ駆動 dispatch でサポート

#### StepFun Step Plan プリセット

- StepFun Step Plan（EN / ZH）プロバイダープリセットを追加 (#2155, 感謝 @hengm3467)

#### New API 用量スクリプトテンプレート

- New API の用量スクリプトテンプレートに User-Agent ヘッダーを追加し、上流互換性を向上

#### LemonData プロバイダープリセット（全 6 アプリ）

- LemonData をサードパーティパートナープリセットとして Claude、Codex、Gemini、OpenCode、OpenClaw、Hermes の全 6 アプリに登録
- アイコンアセットと zh / en / ja 三言語のパートナー推奨文面を追加
- Claude プリセットは `ANTHROPIC_API_KEY` 認証を使用。OpenAI 互換アプリは `gpt-5.4` をターゲット

#### DDSHub Codex プリセット

- DDSHub の Codex 互換エンドポイントを追加（Claude サービスと同じホスト）
- ベース URL は `/v1` サフィックスを省略（ゲートウェイが OpenAI SDK パスを自動ルーティング）

### 変更

#### 「Local Proxy Takeover」→「Local Routing」

- 三言語の UI 文言、README、ドキュメント全体で用語を統一リネーム
- 機能的な動作は変更なし

#### Hermes `Auto` api_mode の削除

- ユーザーは明示的にプロトコルを選択する必要あり。新しいディープリンクはデフォルトで `chat_completions`
- URL ベースのヒューリスティックによる意外な挙動を排除

#### Hermes プロバイダーフォーム

- API モードドロップダウンとプロバイダー単位のモデルエディターを追加
- アクティブなプロバイダーを切り替える際、プロバイダー単位のモデルをトップレベルの `model:` にバインド

#### Hermes 深い設定の委譲

- 深い YAML 設定は CC Switch フォームで重複させず、「Hermes Web UI を起動」ボタン経由で Web UI に直接委譲

#### Hermes ツールバーレイアウト

- Hermes Web UI ボタンのアイコンを `ExternalLink` から `LayoutDashboard` に変更（クリック時に単に URL を開くのではなく `hermes dashboard` を起動する場合があるため、パネル型アイコンのほうが意味的に正確）
- MCP をツールバーの末尾に移動し、Hermes のレイアウトを Claude / Codex / Gemini / OpenCode と揃える

#### Claude Quick-Set から `ANTHROPIC_REASONING_MODEL` を削除

- 推論能力とモデル選択を分離。レガシーフィールドは Quick-Set フォームから除外

#### プロバイダー単位のプロキシ設定を削除

- グローバルな Local Routing に統合
- プロバイダー単位のプロキシトグルと関連ストレージは削除済み

#### ツールバーアイコンボタン幅の統一

- Claude / Codex / Gemini / OpenCode / OpenClaw / Hermes パネルの間でアイコンボタン幅を正規化し、ヘッダーの見た目を統一

#### Rust Toolchain を 1.95 にピン留め

- ワークスペース全体で clippy 1.95 の提案を採用し、nightly ドリフトを防ぐためツールチェーンをピン留め

#### トレイメニュー ID 定数

- トレイ識別子をハードコーディング文字列 `"main"` から `TRAY_ID` 定数（`"cc-switch"`）に移行。すべての呼び出し箇所で同期 (#1978, 感謝 @lidaxian121)

#### Copilot 交互消費の大幅最適化

Copilot リバースプロキシの premium 交互消費を削減するための系統的な最適化。以下の複数の改善をカバー:

- **転送前に thinking ブロックを主動削除**: Anthropic の `thinking` / `redacted_thinking` ブロックは OpenAI 互換エンドポイントに拒否される。従来は上流でリクエストが失敗して premium 交互を 1 回消費した後、`thinking_rectifier` によってリトライされていた。新しい主動削除ステップ（Copilot 最適化パイプラインの 3.5 ステップ目、`tool_result` マージ後）により、この無駄な premium 消費を直接解消
- **リクエスト分類の修正**: `tool_result` を含むメッセージをユーザー発起の新規リクエストではなく、エージェント継続として分類。ツール呼び出しが毎回 premium 交互としてカウントされる問題を防止
- **subagent 検出**: `__SUBAGENT_MARKER__` と `metadata._agent_` フォールバックで subagent を識別し、`x-interaction-type=conversation-subagent` を設定
- **決定論的 `x-interaction-id` による課金マージ**: セッション ID から `x-interaction-id` を導出し、同一セッション内の複数リクエストを 1 回の課金交互に統合
- **孤立 `tool_result` のサニタイズ**: 孤立した `tool_result` を整理し、上流エラーによるリトライおよび重複課金を防止
- **Warmup ダウングレードをデフォルトで有効化**: `gpt-5-mini` をデフォルトのダウングレードモデルとして使用
- **最適化パイプラインの並び替え**: classify → sanitize → merge → warmup の順序で、分類が生の `tool_result` セマンティクスを参照可能に
- `CopilotOptimizerConfig` のデフォルト値の不一致を修正（`gpt-5-mini` に統一）

#### 用量スクリプトのイントラネットサポート

- 用量スクリプトからプライベート IP / 不審なホスト名のブロッキングを削除し、エンタープライズイントラネット、Docker、自己ホスト API エンドポイントを解放
- ビルトインテンプレートは引き続き HTTPS（localhost を除く）と同一オリジンチェックを強制。カスタムテンプレートはユーザー制御のまま、リクエスト URL のチェックをスキップ

#### Failover キューの備考表示

- プロバイダーの備考が failover キューセレクターとキュー行に表示され、マルチプロバイダーキューでの識別が容易に (#2138, 感謝 @Coconut-Fish)

### バグ修正

#### 最大化後のツールバー自動折り畳みラッチ

- ウィンドウの最大化 / 復元後、ツールバーが折り畳まれたままになる問題を修正。折り畳み判定はサイズ変更時に再評価される

#### Hermes YAML 汚染と OAuth MCP `auth` 消失

- CC Switch 経由でラウンドトリップしても OAuth MCP `auth` ブロックが消失したり、無関係な YAML キーが汚染されたりしなくなった
- `tests/hermes_roundtrip.rs` をガードテストとして追加

#### Hermes アクティブプロバイダー表示

- Hermes UI がアクティブプロバイダーを正しく表示するようになり、追加 / 有効化 / 削除アクションが正しく動作

#### Hermes プロバイダーの永続化

- プロバイダーは `custom_providers:` の下に永続化され、`api_mode` と `model` が再起動 / 設定再読み込みを生き延びる

#### Hermes ヘルスチェックが OpenClaw のスキーマを流用していた問題

- 以前 Hermes プロバイダーは `check_additive_app_stream`（OpenClaw のディスパッチャー）にルーティングされており、これは camelCase の `baseUrl` / `apiKey` / `api` を読むため、Hermes フィールドをすべて記入しても "OpenClaw provider is missing baseUrl" と表示されていた
- `check_hermes_stream` を導入し、Hermes 専用のエクストラクターで `api_mode`（`chat_completions` / `anthropic_messages` / `codex_responses`）を対応する `check_claude_stream` の `api_format` にマッピング。`bedrock_converse` は非対応として返す
- URL / API キーの抽出前に `api_mode` を解決することで、`bedrock_converse` を選んだユーザーには「missing base_url」という誤解を招くメッセージではなく実際の原因が表示される

#### Hermes / OpenClaw 向け Usage クエリモーダル

- `getProviderCredentials` が Hermes（snake_case の `base_url` / `api_key`）と OpenClaw（camelCase の `baseUrl` / `apiKey`）のフラットな `settingsConfig` フィールドを読むようになり、SiliconFlow などマッチするプロバイダーで「official balance」テンプレートが自動選択される
- BALANCE と TOKEN_PLAN テストパスをリファクタリングし、`env.ANTHROPIC_*` を直接再読するのではなく、事前計算された `providerCredentials` を再利用するように変更。これにより非 Claude アプリでキーが設定されていても「empty key」エラーが出ていた問題を修正

#### Codex `cache_control` 保持

- Codex フォーマット変換中に system prompt をマージする際の `cache_control` を保持 (#1946, 感謝 @yovinchen)

#### Claude プロンプトキャッシュキーのリーク

- Claude chat 変換時にプロンプトキャッシュキーを送信しないように修正 (#2003, 感謝 @yovinchen)

#### プロキシ Hop-by-Hop レスポンスヘッダーの削除

- RFC 7230 に従ってプロキシレスポンスの hop-by-hop ヘッダー（Connection、Keep-Alive、Transfer-Encoding など）を削除 (#2060, 感謝 @yovinchen)

#### プロキシの寛容な CORS レイヤー削除

- プロキシの寛容な CORS レイヤーを削除 (#1915, 感謝 @zerone0x)

#### プロキシトーストでのバックエンドエラー詳細表示

- プロキシ関連のトーストメッセージで、汎用的な失敗文字列ではなくバックエンドのエラーペイロードの詳細を表示

#### Usage ログの重複排除

- プロキシとセッションログの用量レコードを重複排除し、同じリクエストが二重にカウントされないように修正
- リクエストログの時間範囲をダッシュボードの 1d / 7d / 30d セレクターと同期

#### Common Config チェックボックスの永続化

- Claude / Codex / Gemini の common-config トグルのチェック状態が再オープンをまたいで正しく保持されるように修正 (#2191, 感謝 @zxZeng)

#### Claude プラグイン `settings.json` 同期

- 現在のプロバイダーを編集すると、Claude プラグインパスの `settings.json` に同期されるように修正 (#1905, 感謝 @chengww5217)

#### Google Official Gemini の env 保持

- Google Official Gemini プロバイダーを保存しても `env` ブロックが消えないように修正

#### OpenCode の JSON5 による末尾カンマ解析

- OpenCode 設定読み取りが JSON5 パーサーにより末尾カンマを許容するように修正 (#2023, 感謝 @wwminger)

#### プリセットの刷新

- DeepSeek と Claude 1M の古いコンテキストウィンドウを刷新
- 古いモデル ID を刷新。Hermes のモデルリストをバックフィル
- Nous エンドポイントを修正し、Hermes のプレースホルダーアイコンを Nous ブランドのアートワークに置き換え
- 未使用の公式 Hermes プリセットを整理

#### 検索ヒット時の折り畳みメッセージの自動展開

- 隠されたコンテンツ内部で検索マッチが発生した場合、折り畳みメッセージを自動展開してマッチを示す

#### 不明なサブスクリプション配額ティアの非表示

- プロバイダーカードは不明なサブスクリプション配額ティアを表示しないように変更

#### weekly_limit ラベルの統一

- `weekly_limit` ティアラベルを公式の「7 日」命名にロケール間で揃えた

#### ルートレベルの Skill リポジトリインストール

- リポジトリのルート自体が skill の場合のインストール失敗を修正

#### Session ID 解析の clippy 警告

- session ID 解析内の冗長なクロージャを削除（clippy 警告）

#### Stream Check デフォルトモデルの刷新

- Stream Check のデフォルト探索モデルを各ベンダーの現行ラインナップに合わせて更新

#### Skills インポートの同期

- インポートされた Skills はデータベースに記録されるだけでなく、有効化されたアプリディレクトリにも即座に同期されるように変更 (#2101, 感謝 @yaoguohh)
- UI が「インストール済み」と表示しているのに対象アプリディレクトリに skill が存在しない状態を解消

#### Ghostty セッション復元

- Ghostty セッション復元の起動を `--working-directory` 付きのシェル実行に変更 (#1976, 感謝 @Suda202)
- パスにスペースや特殊文字が含まれる場合の `cwd` エスケープ問題を回避

### ドキュメント

#### README スポンサー更新

- SiliconFlow のサインアップボーナスを ¥16 に更新
- SSSAiCode のスポンサー文面を簡潔化
- パートナーロゴを更新
- 新しいスポンサーとして LemonData を追加

#### グローバルプロキシヒントの明確化

- 三言語でグローバルプロキシと Local Routing の関係を明確化

#### Takeover → Routing ドキュメントのリネーム

- テイクオーバー関連ドキュメントを三言語で routing にリネームし、アンカーを同期更新

#### PIPELLM ウェブサイト URL

- PIPELLM スポンサーのウェブサイト URL を `code.pipellm.ai` に更新

### ⚠️ 重要な変更（Breaking）

#### Hermes は明示的な `api_mode` が必須

- `Auto` モードは廃止。インポートまたはディープリンクで取得したプロバイダーはデフォルトで `chat_completions`
- 既存の `Auto` 設定のユーザーはプロトコルを選択するよう促される

#### Claude Quick-Set から `ANTHROPIC_REASONING_MODEL` を削除

- レガシーフィールドは公開されなくなった。既存の設定は自動的にクリーンアップされる

#### プロバイダー単位のプロキシ設定を削除

- グローバル Local Routing 設定に移行
- 既存のプロバイダー単位のプロキシ値は無視される

#### データベーススキーマ v9 → v10

- `mcp_servers` と `skills` に `enabled_hermes` カラムを追加
- `DEFAULT 0` で自動マイグレーション、データ損失なし

#### Pricing テーブルの再シード（v8 → v9）

- 新しいモデルと修正済み価格を取り込むため、初回起動時に `model_pricing` テーブルがクリアされ再シードされる

#### XCodeAPI プリセットの削除

- XCodeAPI プリセットを使用していたユーザーは別のプロバイダーに切り替える必要がある

### ⚠️ リスクに関する注意事項

本リリースは、リバースプロキシ型機能について v3.12.3 / v3.13.0 で提起された既存のリスク注意事項を継承します。

**GitHub Copilot リバースプロキシ**: Copilot のリバースプロキシパスを使用すると、GitHub / Microsoft の利用規約に違反する可能性があります。詳細は [v3.12.3 リリースノート](/ja/changelog/3.12.3#リスクに関する注意事項) を参照してください。

**Codex OAuth リバースプロキシ**: ChatGPT サブスクリプションで Codex OAuth リバースプロキシを使用すると、OpenAI の利用規約に違反する可能性があります。詳細は [v3.13.0 リリースノート](/ja/changelog/3.13.0#リスクに関する注意事項) を参照してください。

これらの機能を有効にすることで、ユーザーは**すべての関連リスクを自己責任で受諾**したものとみなされます。CC Switch はこれらの機能の使用に起因するアカウントの制限、警告、サービス停止について一切の責任を負いません。

### ダウンロード・インストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から対応バージョンをダウンロードしてください。

#### システム要件

| OS      | 最小バージョン               | アーキテクチャ                      |
| ------- | ---------------------------- | ----------------------------------- |
| Windows | Windows 10 以降              | x64                                 |
| macOS   | macOS 12 (Monterey) 以降     | Intel (x64) / Apple Silicon (arm64) |
| Linux   | 下表参照                     | x64                                 |

#### Windows

| ファイル                                 | 説明                                        |
| ---------------------------------------- | ------------------------------------------- |
| `CC-Switch-v3.14.0-Windows.msi`          | **推奨** - MSI インストーラー、自動更新対応 |
| `CC-Switch-v3.14.0-Windows-Portable.zip` | ポータブル版、解凍して実行、レジストリ不要  |

#### macOS

| ファイル                         | 説明                                                     |
| -------------------------------- | -------------------------------------------------------- |
| `CC-Switch-v3.14.0-macOS.dmg`    | **推奨** - DMG インストーラー、Applications にドラッグ   |
| `CC-Switch-v3.14.0-macOS.zip`    | 解凍して Applications にドラッグ、Universal Binary       |
| `CC-Switch-v3.14.0-macOS.tar.gz` | Homebrew インストールと自動更新用                        |

> macOS 版は Apple のコード署名および公証済みで、直接インストールして使用できます。

#### Homebrew（macOS）

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新:

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して実行、または AUR を使用                              |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.13.0] - 2026-04-10

> 軽量モード、クォータ・残高の可視化、プロバイダーモデル自動取得、Codex OAuth リバースプロキシ、トレイのアプリ別サブメニュー

### 概要

CC Switch v3.13.0 は、可観測性、プロバイダーワークフローの使いやすさ、プロキシ互換性を中心とした大型機能リリースです。Claude / Codex / Gemini の公式プロバイダー、Token Plan、Copilot、サードパーティ残高 API にわたる**クォータと残高のインライン表示**を追加し、メインウィンドウなしでシステムトレイから CC Switch を動作させる**軽量モード**を導入しました。OpenAI 互換の `/v1/models` による**自動モデル発見**を 5 つのサポート対象アプリケーションすべてに提供し、ChatGPT サブスクライバー向けの **Codex OAuth リバースプロキシ**を同梱しています。トレイメニューを**アプリ別サブメニュー**に再編成し、プロキシ転送スタックを **Hyper ベースのクライアント**に再構築し、**Skills ワークフロー**を発見、バッチ更新、ストレージ位置切り替え、および組み込みの skills.sh 検索・インストールで刷新しました。さらに、フル URL エンドポイントモード、強化されたトークン用量追跡、Copilot インタラクション最適化、マルチバイト UTF-8 ストリームチャンク境界修正、Linux 起動時の UI 応答性修正、およびよりフレンドリーな新規ユーザーオンボーディングなども含まれます。

### ハイライト

- **軽量モード**: トレイ専用の動作モード。トレイへの終了時にメインウィンドウを破棄し、必要時に再作成することで、アイドル時の CC Switch のデスクトップフットプリントを最小化
- **クォータと残高の可視化**: プロバイダーカードでのインラインクォータ/残高表示 — Claude / Codex / Gemini 公式サブスクリプション、GitHub Copilot premium interactions、Codex OAuth、Token Plan プロバイダー（Kimi / Zhipu GLM / MiniMax）、および DeepSeek / StepFun / SiliconFlow / OpenRouter / Novita AI の公式残高クエリをカバー
- **プロバイダーモデル自動取得**: Claude / Codex / Gemini / OpenCode / OpenClaw のプロバイダーフォームに OpenAI 互換の `/v1/models` 発見機能を追加。グループ化ドロップダウンと失敗時の具体的なエラーメッセージ付き
- **Codex OAuth リバースプロキシ**: ChatGPT の Codex リバースプロキシを新しい Claude プロバイダーカードタイプとして追加。ユーザーは ChatGPT サブスクリプションを Claude Code で利用可能に。マネージド OAuth ログインとサブスクリプションクォータのインライン表示を提供（[⚠️ リスクに関する注意事項](#リスクに関する注意事項)）
- **トレイのアプリ別サブメニュー**: トレイメニューをアプリ別サブメニューに再編成し、プロバイダー数が多くてもメニューがオーバーフローせず、バックグラウンドのプロバイダー切り替えが長いリストでもスケール
- **Skills 発見とバッチ更新**: SHA-256 ベースの skill 更新検出、各 skill および「すべて更新」のバッチ更新、`skills.sh` 検索統合、CC Switch ストレージと `~/.agents/skills` の間のストレージ位置切り替え
- **セッションワークフローの改善**: Session Manager でのバッチ削除、Claude ターミナル復元前のディレクトリピッカー、プロキシ傍受なしでの Claude / Codex / Gemini セッションログからの用量インポート、正確な Codex JSONL 解析、アプリ別の用量フィルタリング
- **OpenCode / OpenClaw Stream Check カバレッジ**: OpenCode の npm パッケージマッピング検出、OpenClaw `openai-completions` サポート、および残りの OpenClaw プロトコルバリアント
- **フル URL エンドポイントモード**: `base_url` を完全な上流エンドポイントとして扱うプロバイダーオプションを追加し、非標準 URL レイアウトを要求するベンダーに対応
- **Hyper ベースのプロキシ転送スタック**: プロキシ転送層を Hyper ベースのクライアントに再構築し、透過的なヘッダー転送、改善されたエンドポイントリライト、および動的上流エンドポイントのサポートを強化
- **Copilot インタラクション最適化**: GitHub Copilot premium interaction の不要な消費を削減するリクエスト分類とルーティングロジックを追加
- **UTF-8 ストリームチャンク境界修正**: マルチバイト UTF-8 シーケンスが TCP チャンクを跨いで分割された際の Copilot リバースプロキシ経由での文字化け（U+FFFD 置換文字）を解消するため、すべての 4 つの SSE ストリーミングパスを修正
- **Linux 起動時 UI 修正**: ユーザーが手動でウィンドウを最大化・復元するまでウィンドウ UI がクリックを受け付けない長年の問題を修正
- **初回起動オンボーディング**: 新規インストール時のワンタイムウェルカムダイアログ、Claude / OpenAI / Google 公式プリセットの自動シード、起動時の OpenCode / OpenClaw ライブ設定の自動インポート
- **Claude セッションタイトルと検索ハイライト**: カスタムタイトルメタデータ → 最初のユーザーメッセージ → ディレクトリベースネームの優先チェーンによる Claude セッションの意味のあるタイトル抽出、Session Manager 検索でのキーワードハイライト
- **URL ベースのプロバイダーアイコン**: 大きな SVG とラスター画像（PNG / JPG / WebP）を Vite URL import でロードし、小さな SVG はインライン保持するデュアルレンダリングモード
- **新プロバイダープリセット**: TheRouter、DDSHub、LionCCAPI、Shengsuanyun（胜算云）、PIPELLM、E-FlowCode を対応アプリケーションに追加

### 新機能

#### 軽量モード

CC Switch のアイドル時のデスクトップフットプリントを大幅に削減するトレイ専用動作モード。

- トレイへの終了時にメインウィンドウを隠すのではなく破棄し、UI リソースとメモリを解放
- トレイ、ディープリンク、またはシングルインスタンスアクティベーションからユーザーが CC Switch を再オープンしたときにウィンドウを再作成
- 通常起動、ディープリンク、シングルインスタンス、トレイ `show_main`、軽量モード終了など、すべてのウィンドウ再表示パスに統合

#### クォータと残高の可視化

プロバイダーカードにクォータと残高の表示を追加し、カードから離れずに残容量を確認できるようにしました。

- **公式サブスクリプション**: Claude / Codex / Gemini 公式プロバイダーのサブスクリプションクォータ表示
- **GitHub Copilot**: Copilot プロバイダーカードに premium interactions 残量を表示
- **Codex OAuth**: Codex OAuth カードに ChatGPT サブスクリプションクォータをインライン表示
- **Token Plan プロバイダー**: Kimi、Zhipu GLM、MiniMax の使用量進行表示（混乱を避けるため手動で有効化が必要）
- **サードパーティ残高**: DeepSeek、StepFun、SiliconFlow、OpenRouter、Novita AI に公式残高クエリを追加（混乱を避けるため手動で有効化が必要）
- 公式プロバイダーではヘルスチェックと用量設定ボタンを非表示にし、カードをクリーンに保つ

#### プロバイダーモデル自動取得

すべてのプロバイダーフォームに OpenAI 互換のモデル発見機能を追加し、モデル ID の手動コピー＆ペーストを不要に。

- 設定された API キーを使ってプロバイダーの `/v1/models` エンドポイントをクエリ
- ドロップダウンでモデルをカテゴリ別にグループ化
- ネットワーク / 認証 / エンドポイント未検出 / パース失敗を区別する具体的なエラーメッセージを提供
- 5 つのアプリケーション（Claude / Codex / Gemini / OpenCode / OpenClaw）すべてをサポート

#### Codex OAuth リバースプロキシ

ChatGPT サブスクライバーが ChatGPT サブスクリプションを Claude Code で利用できるリバースプロキシパスを追加。

- ChatGPT 認証を使ったマネージド OAuth ログインフロー
- API キー型プロバイダーと並ぶ新しい Claude プロバイダーカードタイプとして表示
- サブスクリプションクォータのインライン表示
- Auth Center との統合によるトークンの一元管理
- 有効化前に下記の [⚠️ リスクに関する注意事項](#リスクに関する注意事項) をご確認ください

#### トレイのアプリ別サブメニュー

トレイメニューを、フラットリストの代わりにアプリケーション別にプロバイダーをグループ化する構造に再編成しました。

- Claude / Codex / Gemini / OpenCode / OpenClaw のアプリ別サブメニュー
- プロバイダーが多い場合にトレイメニューが画面からはみ出すことを防止
- バックグラウンドのプロバイダー切り替えが長いリストでもクリーンにスケール

#### Skills 発見とバッチ更新

Skills 管理パネルを、発見と保守を備えた完全なワークフローにアップグレード。

- **SHA-256 更新検出**: Skill をコンテンツハッシュ化することで、どれが上流で変更されたかを UI が正確に把握
- **各 skill およびバッチ更新**: 個別の「更新」ボタンと、スライドインアニメーション付きの「すべて更新」バッチアクション
- **ストレージ位置切り替え**: CC Switch ストレージと `~/.agents/skills` の間を skill 状態を失わずに切り替え
- **公開レジストリ検索**: `skills.sh` 検索をダイアログに直接統合し、コミュニティ skill を発見しやすく

#### セッションワークフローの改善

Claude / Codex / Gemini セッションでの作業を効率化する複数のセッション管理改善。

- **セッションのバッチ削除**: Session Manager で複数のセッションを選択し、1 つのアクションで削除 (#1693, @Alexlangl に感謝)
- **復元前のディレクトリピッカー**: Claude ターミナルの復元時、事前に作業ディレクトリを選択 (#1752, @yovinchen に感謝)
- **プロキシなしのセッションログ用量**: Claude / Codex / Gemini セッションログから直接用量データをインポート — プロキシ傍受は不要
- **正確な Codex JSONL 解析**: Codex の推定用量を、JSONL セッションログの正確な解析に置き換え。Codex モデル名の正規化により料金ルックアップが一貫
- **Gemini CLI セッションログ統合**: Gemini 用量が Gemini CLI セッションログから正確に同期
- **アプリ別の用量フィルタリング**: 用量ダッシュボードを Claude / Codex / Gemini ごとに独立してフィルタリング可能

#### OpenCode / OpenClaw Stream Check カバレッジ

Stream Check パネルのカバレッジを OpenCode と OpenClaw のサーフェス全体に拡張。

- npm パッケージマッピングによる OpenCode 検出
- OpenClaw `openai-completions` プロトコルのサポート
- 残りの 3 つの OpenClaw プロトコルバリアントのサポート
- カスタムヘッダー透過、OpenClaw カスタム auth-header 検出、Bedrock エラーメッセージ、OpenCode デフォルト `baseURL` フォールバックのエッジケース処理

#### フル URL エンドポイントモード

`base_url` をパス付加を伴わない完全な上流エンドポイントとして扱うプロバイダーオプションを追加 (#1561, @yovinchen に感謝)。

- プロキシ転送と Stream Check の両方がフル URL モードに対応
- 非標準 URL レイアウトを要求するベンダーをアンブロック
- プロバイダーフォームでプロバイダー単位で設定可能

#### OpenCode StepFun Step Plan プリセット

- OpenCode 向けに StepFun Step Plan プロバイダープリセットと適切なデフォルト値を追加 (#1668, @sky-wang-salvation に感謝)

#### Copilot インタラクション最適化

GitHub Copilot premium interaction の不要な消費を削減するリクエスト分類とルーティングロジックを追加。

- 受信リクエストを意図と重要度で分類
- 価値の低いリクエストを premium interaction 消費パスから迂回
- Copilot サブスクリプションの使用可能期間を延長することを目的
- 注意: 消費を最適化しても、Copilot 外で Copilot API を使用する場合、Copilot 内で使用するよりも消費量は多くなります。

#### 初回起動ウェルカムダイアログ

新規インストールのユーザーに CC Switch のワークフローを案内するワンタイムウェルカムダイアログを追加。

- 既存のライブ設定がデフォルトプロバイダーとして保持される仕組みを説明
- 内蔵の公式プリセットによるワンクリックでの公式エンドポイント復帰を紹介
- アップグレードユーザーは空プロバイダーチェックにより自動的にスキップ

#### 公式プロバイダーの自動シード

- 起動時に Claude Official / OpenAI Official / Google Official プロバイダーエントリを自動シードし、すべてのユーザーにワンクリックで公式エンドポイントに戻るパスを提供

#### OpenCode / OpenClaw 自動インポート

- 起動時に OpenCode と OpenClaw のライブプロバイダー設定を自動インポート。Claude / Codex / Gemini で既にある自動インポート動作と同等に

#### Common Config エディタガイダンス

- Claude / Codex / Gemini の Common Config スニペットエディタモーダルに情報ガイドと空状態プロンプトを追加
- ユーザーがプロバイダー追加/編集フォームを初めて開く際、Common Config Snippets を説明するワンタイムダイアログを追加

#### Claude セッションタイトルと検索ハイライト

- Claude セッションの意味のあるタイトル抽出を追加。優先チェーン: カスタムタイトルメタデータ → 最初の実ユーザーメッセージ → ディレクトリベースネームフォールバック
- Session Manager 検索時にセッションタイトルとメッセージ内のキーワードをハイライト

#### URL ベースのプロバイダーアイコン

- アイコンシステムにデュアルレンダリングモードを追加: 小さな SVG は React コンポーネントとしてインライン、大きな SVG とラスター画像（PNG / JPG / WebP）は Vite URL import で `<img>` タグとしてロード

#### Kaku ターミナルサポート

- macOS でセッション起動用の選択可能なターミナルとして Kaku を追加。WezTerm 互換の起動パスを再利用 (#1983, @yovinchen に感謝)

#### OMO Slim Council サポート

- 内蔵 oh-my-opencode-slim エージェントとしての council のファーストクラスサポートを復元。メタデータと UI コピーを更新 (#1982, @yovinchen に感謝)

#### 新プロバイダープリセット

- **TheRouter**: Claude / Codex / Gemini / OpenCode / OpenClaw の 5 アプリに追加 (#1891, #1892, @cmzz に感謝)
- **DDSHub**: Claude のサードパーティパートナープロバイダーとして追加。アイコンとパートナープロモーションテキスト付き
- **LionCCAPI**: 5 アプリすべてに追加。OpenCode / OpenClaw は anthropic-messages プロトコルを使用
- **Shengsuanyun（胜算云）**: アグリゲーターパートナープロバイダーとして 5 アプリすべてに追加。URL ベースのアイコンとローカライズ名をサポート
- **PIPELLM**: Claude / Codex / OpenCode / OpenClaw に追加。完全なモデル定義とアイコン付き
- **E-FlowCode**: 5 アプリすべてに追加。アプリごとに異なるプロトコル設定

### 変更

#### トレイメニュー構成

- トレイメニューをアプリ別サブメニュー（Claude / Codex / Gemini / OpenCode / OpenClaw）に再編成
- オーバーフローを防ぎ、長いプロバイダーリストでもスケール

#### プロキシ転送スタック

プロキシ転送層を Hyper ベースの HTTP クライアント上に再構築 (#1714, @yovinchen に感謝)。

- 透過的なヘッダー転送: ヘッダーをアグレッシブにフィルタせずに転送
- 改善されたエンドポイントリライトロジック
- 動的上流エンドポイントへのより良いサポート
- 新しいフル URL エンドポイントモードと組み合わせ、非標準 URL レイアウトのベンダーをアンブロック

#### OAuth Auth Center UI 調整

- Auth Center のコピー、レイアウト、アイコンの表現を調整し、Codex OAuth ログインフローをよりクリーンに

#### プロバイダーキーライフサイクルと Live 同期

アディティブプロバイダーの作成/名前変更/複製フローを再構築し、OpenCode / OpenClaw およびテイクオーバーシナリオで Live 設定の書き込み、クリーンアップ、ロールバックが一貫するように (#1724, @yovinchen に感謝)。

- アディティブモードのハイライト動作がリフレッシュ後も保持 (#1747, @yovinchen に感謝)
- OpenCode / OpenClaw 全体で Live 設定の書き込みが一貫
- 操作失敗時のロールバック動作を保持

#### Codex OAuth デフォルト

- Codex OAuth プリセットを GPT-5.4 モデルファミリーに更新

### バグ修正

#### Copilot 認証とプロキシ互換性

- GitHub Copilot 認証の回帰を修正 (#1854, @Mason-mengze に感謝)
- エンタープライズおよび動的エンドポイントの処理を修正
- macOS と Linux でのクリップボード検証コードコピーを修復
- Copilot バックの Claude プロバイダーが OpenAI モデルをターゲットとする場合の Responses ルーティングを修正 (#1735, @Mason-mengze に感謝)

#### UTF-8 ストリームチャンク境界

Claude Code で Copilot リバースプロキシ経由時、中国語文字や絵文字などのマルチバイト UTF-8 シーケンスが TCP ストリームチャンクを跨いで分割される際の文字化け（U+FFFD 置換文字）を修正 (#1923, @Cod1ng に感謝)。

- すべての 4 つの SSE ストリーミングパスで `String::from_utf8_lossy` を新しい `append_utf8_safe` ヘルパーに置き換え
- 不完全な末尾バイトを残余バッファで保持し、次のチャンクとマージしてからデコード
- 直接の Copilot 接続では再現しない（フォーマット変換なしで生バイトを通すため）

#### フラグメント System Prompt の正規化

厳格な OpenAI 互換 chat バックエンド（Nvidia、Qwen 系）が変換後の Claude ペイロードに複数の system メッセージを含む場合にリクエストを拒否する問題を修正 (#1942, @yovinchen に感謝)。

- Anthropic → OpenAI chat 変換時に、system コンテンツを単一の先頭 system メッセージに正規化
- メッセージストリームの残りは変更なし

#### ストリーミングパーサー互換性

- オプションのスペースを含むフィールドを受け入れるよう SSE パースを修正し、非厳格なストリーミング実装との互換性を向上 (#1664, @Alexlangl に感謝)

#### プロバイダー切り替え状態の破損

- アプリごとのプロバイダー切り替えを直列化し、並行フェイルオーバーやホットスイッチ操作が `is_current`、設定状態、Live バックアップ状態を不整合状態のままにすることを防止

#### Claude テイクオーバー Live 設定のドリフト

- Claude テイクオーバーが有効な間のプロバイダー編集で、Live 設定が最新のプロバイダー状態と整合を保つようにし、テイクオーバー復元動作を壊さない (#1828, @geekdada に感謝)

#### WebDAV パスワード保持と検証

- 保存済みの WebDAV パスワードがリフレッシュ後も表示されるように修正
- 接続検証時に `MKCOL 405` レスポンスを正しく処理 (#1685, @Alexlangl に感謝)

#### プロバイダーカードのアクション状態

- アディティブモードのハイライト動作を修正 (#1747, @yovinchen に感謝)
- アクションボタンを常にレンダリングすることでプロバイダーカード全体の用量表示レイアウトを整列
- ハードなプロキシ切り替えブロッキングを警告パスに置き換え
- Copilot および Codex OAuth カードでサポートされていないテスト/用量アクションを無効化
- 公式プロバイダーでは用量設定とヘルスチェックのボタンを非表示
- プロバイダーカードのホバープッシュアニメーションを削除

#### 用量精度と料金

- MiniMax クォータの計算と 0% → 100% 進行を修正
- CNY → USD の料金を修正し、不足モデルを追加
- Gemini セッションログ同期の精度を改善
- セッションベースの用量エントリが「不明なプロバイダー」として表示される問題を解決

#### 用量エディタと Skills UI の回帰

- エクストラクタコード編集時に用量クエリフィールドがリセットされる問題を修正 (#1771, @if-nil に感謝)
- 壊れた `skills.sh` リンクと空の説明を修正
- 用量設定の auto-query デフォルト間隔（5 分）と数値入力のクリア問題を修正

#### 中国語 Skills 用語

- zh ロケールの設定パネルで Skills 関連ラベルを統一し、ストレージと同期オプションで一貫した表現を使用

#### 環境とプリセット互換性

- CLI スキャンで Bun グローバル bin 検出を追加 (#1742, @makoMakoGo に感謝)
- oh-my-openagent のリネームに後方互換性を持って対応 (#1746, @yovinchen に感謝)
- OpenCode `kimi-for-coding` プリセットを修正 (#1738, @makoMakoGo に感謝)
- Gemini キーチェーン解析を macOS のみに制限
- 空コレクションで発生する OpenClaw シリアライザのパニックを修正 (#1724, @yovinchen に感謝)

#### Linux 起動時の UI 応答性

ユーザーが手動でウィンドウを最大化・復元するまで、ウィンドウ UI（ネイティブタイトルバーボタンを含む）がクリックを受け付けないという長年の Linux 固有のバグを修正。

- **根本原因**: (1) Tauri webview が Linux の `show()` 後にキーボードフォーカスを取得せず、最初のクリックが X11/Wayland の click-to-activate によって消費される（Tauri #10746、wry #637）; (2) GTK surface の入力領域が、一部の WebKitGTK/コンポジター組み合わせで `visible:false → show()` パスの再交渉に失敗し、ウィンドウ全体が応答しなくなる
- **緩和策**: 起動時に `WEBKIT_DISABLE_COMPOSITING_MODE=1` を設定し、新しい `linux_fix::nudge_main_window` ヘルパーを追加。show から ~200ms 後に `set_focus` + ±1px のノーオペレーションリサイズを実行し、視覚的に見えない「最大化と復元」と同等の動作を実現
- **カバレッジ**: すべてのウィンドウ再表示パス（通常起動、ディープリンク、シングルインスタンス、トレイ `show_main`、軽量モード終了）に統合

#### Linux ヘッダーのドラッグ領域

- Wayland 下で Tauri #13440 の影響を受ける `gtk_window_begin_move_drag` パスのトリガーを回避するため、Linux ではトップヘッダーバーから `data-tauri-drag-region` を削除
- macOS のドラッグ動作は保持

#### OpenCode / OpenClaw Stream Check のエッジケース

- カスタムヘッダー透過を修正
- OpenClaw カスタム auth-header 検出を修正
- Bedrock エラーメッセージを修正
- OpenCode デフォルト `baseURL` のフォールバック処理を修正

#### プロバイダー切り替え時の重複 Toast

- プロキシ未実行時に Copilot / ChatGPT / OpenAI フォーマットプロバイダーに切り替えた際の二重 toast 通知（プロキシ必要警告 + 切り替え成功）を修正

#### セッション検索精度と中国語サポート

- プロバイダーをまたぐセッション検索結果の切り詰めを修正
- FlexSearch トークナイザーを full モードに切り替え、中国語サブストリングマッチングを正しく動作させる

#### 適応的思考の推論エフォート

- `resolve_reasoning_effort()` が適応的思考を `high` ではなく正しく `xhigh` にマッピングするよう修正（OpenAI フォーマット変換時）

#### Thinking モデルフォールバック表示

- Claude プロバイダーフォームでメインモデルのみ保存後に Thinking モデルフィールドが空で表示される問題を修正。ANTHROPIC_MODEL への読み取り専用フォールバックを適用 (#1984, @yovinchen に感謝)

#### Auth タブのローカライゼーション

- 設定の auth タブラベルに不足していた i18n 翻訳キーをすべてのロケールバンドルで修正 (#1985, @yovinchen に感謝)

#### スキーマ移行ガード

- skills または model_pricing テーブルが存在しない場合にデータベース移行が失敗する問題を修正。ALTER および UPDATE 操作の前にテーブル存在チェックを追加

### ドキュメント

#### ユーザーマニュアルの刷新

- EN / ZH / JA ユーザーマニュアルで、トレイサブメニュー、軽量モード、プロバイダーモデル取得、セッション管理、ワークスペースファイル、WebDAV v2 の動作、OpenCode / OpenClaw の有効化、その他のプロバイダーワークフロー改善を更新

#### コミュニティと貢献ドキュメント

- `CONTRIBUTING.md`、`SECURITY.md`、`CODE_OF_CONDUCT.md` を追加
- バイリンガル GitHub issue および PR テンプレートを追加
- Dependabot 設定 (#1829, @bengbengbalabalabeng に感謝) と、非アクティブな issue を自動クローズする stale-bot ワークフローを追加
- PR / push 品質チェック CI ワークフローを追加

#### Release Notes のリスク通知バックポート

- v3.12.3 の release notes に Copilot リバースプロキシのリスク通知とハイライトリンクのアンカーを 3 言語すべてに追加

#### スポンサーパートナー

- README の 3 言語すべてに Shengsuanyun、LionCC、DDS をスポンサーパートナーとして追加

### ⚠️ リスクに関する注意事項

**Codex OAuth リバースプロキシに関する免責事項**

本リリースで追加された Codex OAuth リバースプロキシ機能は、リバースエンジニアリングによる OAuth フローを通じて ChatGPT の Codex サービスにアクセスします。この機能を有効にする前に、以下のリスクをご確認ください：

1. **利用規約違反の可能性**: リバースエンジニアリングされた OAuth フローを使用して OpenAI サービスにアクセスすることは、OpenAI の利用規約に違反する可能性があります。これらの規約では、未承認の自動アクセス、サービス複製、および意図されたアクセスパスの回避が禁止されています。
2. **アカウントリスク**: OpenAI は異常な使用パターンを疑わしい自動化活動としてフラグ付けし、ChatGPT へのアクセスに一時的または永久的な制限を科す可能性があります。
3. **将来の利用保証なし**: OpenAI は認証および検出メカニズムをいつでも更新する可能性があり、現在動作する使用パターンが将来的にフラグ付けされる可能性があります。

v3.12.3 で導入された **GitHub Copilot リバースプロキシ**も、既存のリスク通知の対象となります — 詳細は [v3.12.3 リリースノート](/ja/changelog/3.12.3#リスクに関する注意事項) を参照してください。

これらの機能を有効にすることで、ユーザーは**すべてのリスクを自己責任で負う**ものとします。CC Switch は、これらの機能の使用に起因するアカウント制限、警告、またはサービス停止について一切の責任を負いません。

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から適切なバージョンをダウンロードしてください。

#### システム要件

| システム | 最小バージョン                   | アーキテクチャ                      |
| -------- | -------------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降                  | x64                                 |
| macOS    | macOS 12 (Monterey) 以降         | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                         | x64                                 |

#### Windows

| ファイル                                   | 説明                                                 |
| ------------------------------------------ | ---------------------------------------------------- |
| `CC-Switch-v3.13.0-Windows.msi`            | **推奨** - MSI インストーラー、自動更新対応          |
| `CC-Switch-v3.13.0-Windows-Portable.zip`   | ポータブル版、解凍して実行、レジストリ書き込みなし   |

#### macOS

| ファイル                           | 説明                                                              |
| ---------------------------------- | ----------------------------------------------------------------- |
| `CC-Switch-v3.13.0-macOS.dmg`     | **推奨** - DMG インストーラー、ドラッグ＆ドロップでインストール   |
| `CC-Switch-v3.13.0-macOS.zip`     | 解凍して Applications にドラッグ、Universal Binary                |
| `CC-Switch-v3.13.0-macOS.tar.gz`  | Homebrew インストールと自動更新用                                 |

> macOS 版は Apple のコード署名と公証済みで、そのままインストールしてご利用いただけます。

#### Homebrew (macOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を追加して直接実行、または AUR を使用                          |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.12.3] - 2026-03-24

> GitHub Copilot リバースプロキシ、macOS コード署名と公証、Reasoning Effort マッピング、Tool Search 環境変数トグル、Skill バックアップ/リストア、OpenCode SQLite バックエンド

### 概要

CC Switch v3.12.3 は、GitHub Copilot リバースプロキシと Copilot Auth Center を追加し、Copilot トークンを使用した Claude/OpenAI API へのアクセスを実現しました。macOS ビルドに Apple コード署名と公証を導入し、「開発元を確認できません」の警告を解消しました。Reasoning Effort マッピングにより、Claude の thinking budget を OpenAI 互換の reasoning_effort パラメータに自動変換します。Tool Search は従来のバイナリパッチ方式から Claude 2.1.76+ ネイティブの `ENABLE_TOOL_SEARCH` 環境変数トグルに移行し、共通設定エディタから切り替え可能になりました。OpenCode バックエンドを JSON から SQLite に移行し、Skill バックアップ/リストアライフサイクル、プロキシ gzip 圧縮、o シリーズモデル互換性の改善も含まれます。

### ハイライト

- **GitHub Copilot リバースプロキシ**: Copilot トークンを使用して Claude/OpenAI API にアクセスするリバースプロキシを追加。Copilot Auth Center でトークンの取得と管理が可能（[⚠️ リスクに関する注意事項](#リスクに関する注意事項)）
- **macOS コード署名と公証**: macOS ビルドが Apple のコード署名と公証に対応し、初回起動時の警告なしでインストール可能に。DMG インストーラーを新たに提供
- **Reasoning Effort マッピング**: プロキシ層での自動マッピング — 明示的な `output_config.effort` を優先し、`budget_tokens` 閾値（<4000→low, 4000–16000→medium, ≥16000→high）にフォールバック。o シリーズおよび GPT-5+ モデルに対応
- **Tool Search 環境変数トグル**: バイナリパッチ方式を廃止し、Claude 2.1.76+ ネイティブの `ENABLE_TOOL_SEARCH` 環境変数による切り替えに移行。共通設定エディタから設定可能
- **Skill バックアップ/リストアライフサイクル**: アンインストール前に Skill ファイルを自動バックアップ。バックアップリスト、リストア、削除の管理機能を追加
- **OpenCode SQLite バックエンド**: OpenCode に SQLite セッションストレージを追加（既存の JSON バックエンドと併存）。ID 競合時は SQLite を優先するデュアルバックエンドスキャン
- **Codex 1M コンテキストウィンドウトグル**: 設定エディタでワンクリックで `model_context_window = 1000000` を設定可能。`model_auto_compact_token_limit` も自動設定
- **自動アップグレード無効化トグル**: Claude 共通設定エディタに `DISABLE_AUTOUPDATER` 環境変数のチェックボックスを追加し、Claude Code の自動アップグレードを防止
- **プロキシ Gzip 圧縮**: 非ストリーミングプロキシリクエストが gzip 圧縮を自動ネゴシエーションし、帯域幅消費を削減
- **o シリーズモデル互換性**: Chat Completions プロキシが o1/o3/o4-mini モデルに `max_completion_tokens` を正しく使用。Responses API は正しい `max_output_tokens` フィールドを維持
- **Skills インポートの刷新**: ファイルシステムベースの暗黙的なアプリ推論を明示的な `ImportSkillSelection` に置き換え、複数アプリの誤った有効化を防止
- **Ghostty ターミナルサポート**: Ghostty ターミナルでの Claude セッション復元を修正

### 新機能

#### GitHub Copilot リバースプロキシ

GitHub Copilot トークンを使用して Claude API および OpenAI API にアクセスするリバースプロキシ機能を追加しました。

- Copilot のアクセストークンを利用し、Claude Code や Codex などのクライアントからプロキシ経由で API リクエストを転送
- Copilot 固有のリクエストフィンガープリントとヘッダー処理に対応
- プロバイダープリセットに Copilot 用テンプレートを追加

#### Copilot Auth Center

Copilot トークンの取得と管理を行う認証センターを追加しました。

- GitHub デバイスフローによるトークン取得をサポート
- トークンの有効期限管理と自動リフレッシュ
- フロントエンドから直接トークンステータスの確認と再認証が可能

#### Reasoning Effort マッピング

OpenAI o シリーズおよび GPT-5+ モデル向けのプロキシ層自動マッピング機能を追加しました。

- 二段階の解決ロジック：明示的な `output_config.effort` を優先し、thinking `budget_tokens` 閾値（<4000→low, 4000–16000→medium, ≥16000→high）にフォールバック
- Chat Completions と Responses API の両パスをカバー、17 個のユニットテスト付き

#### Tool Search 環境変数トグル

Claude CLI Tool Search の有効化/無効化を環境変数で制御する設定を追加しました。

- Claude 2.1.76+ で導入されたネイティブの `ENABLE_TOOL_SEARCH` 環境変数を使用
- 共通設定（Common Config）エディタから直接トグル可能
- 従来のバイナリパッチ方式は不要になり、CLI アップデート時の再適用も不要

#### Skill アンインストール時の自動バックアップ

アンインストール前に Skill ファイルを自動バックアップし、意図しないデータ損失を防止します。

- バックアップは `~/.cc-switch/skill-backups/` に保存され、すべての skill ファイルと元のメタデータを含む `meta.json` が含まれます
- 古いバックアップは自動的にプルーニングされ、最大 20 個を保持
- バックアップパスはフロントエンドに返され、成功トーストに表示

#### Skill バックアップのリストアと削除

アンインストール時に作成された Skill バックアップの管理コマンドを追加しました。

- すべての利用可能な skill バックアップをメタデータ付きで一覧表示
- リストアはファイルを SSOT にコピーし、DB レコードを保存し、現在のアプリに同期。失敗時は自動ロールバック
- 削除は確認ダイアログの後にバックアップディレクトリを削除
- ConfirmDialog にネストされたダイアログスタッキングをサポートする設定可能な zIndex プロパティを追加

#### OpenCode SQLite バックエンド

OpenCode に SQLite セッションストレージサポートを追加しました（既存の JSON バックエンドと併存）。

- デュアルバックエンドスキャン、ID 競合時は SQLite を優先
- アトミックなセッション削除とパス検証
- JSON バックエンドは後方互換性のため引き続き機能

#### Codex 1M コンテキストウィンドウトグル

設定エディタに Codex 1M コンテキストウィンドウのワンクリックトグルを追加しました。

- チェックボックスで `config.toml` に `model_context_window = 1000000` を設定
- 有効化時に `model_auto_compact_token_limit = 900000` を自動設定
- 無効化時は両フィールドをクリーンに削除

#### 自動アップグレード無効化トグル

Claude 共通設定エディタに自動アップグレードを無効化するチェックボックスを追加しました。

- 有効化時に `DISABLE_AUTOUPDATER=1` 環境変数を設定し、Claude Code の自動アップグレードを防止
- Teammates モード、Tool Search、高強度思考トグルと同じ行に表示

#### macOS コード署名と公証

macOS ビルドに Apple のコード署名と公証を導入しました。

- Apple Developer ID による署名と Apple 公証サービスによる公証を実施
- 初回起動時の「開発元を確認できません」警告が不要に
- DMG インストーラーを新たに提供し、ドラッグ＆ドロップでのインストールに対応
- CI/CD パイプラインに署名・公証ステップを統合

### 変更

#### Skills キャッシュ戦略の最適化

Skills のキャッシュ戦略を最適化し、パフォーマンスと信頼性を向上しました。

- キャッシュの有効期限管理とインバリデーション戦略を改善
- 不要なキャッシュ再構築を削減し、起動時間を短縮

#### Claude 4.6 コンテキストウィンドウ更新

Claude 4.6 モデルのコンテキストウィンドウサイズを更新しました。

- Claude 4.6 の最新コンテキストウィンドウサイズをプリセットに反映

#### MiniMax M2.7 アップグレード

MiniMax モデルプリセットを M2.7 にアップグレードしました。

- MiniMax プロバイダープリセットのモデル ID とパラメータを M2.7 に更新

#### Xiaomi MiMo アップグレード

Xiaomi MiMo モデルプリセットをアップグレードしました。

- MiMo プロバイダープリセットのモデル ID とパラメータを最新版に更新

#### AddProviderDialog の簡素化

- 冗長な OAuth タブを削除し、ダイアログを 3 タブから 2 タブ（アプリ固有 + ユニバーサル）に簡素化

#### プロバイダーフォームの高度なオプション折りたたみ

- Claude プロバイダーフォームのモデルマッピング、API フォーマットなどの高度なフィールドが未入力時にデフォルトで折りたたまれるように変更
- プリセットが値を入力すると自動展開。手動クリア時は自動折りたたみしない

#### プロキシ Gzip 圧縮

非ストリーミングプロキシリクエストが gzip 圧縮をサポートし、帯域幅消費を削減しました。

- 非ストリーミングリクエストは reqwest が gzip を自動ネゴシエーションし、レスポンスを透過的に解凍
- ストリーミングリクエストは中断された SSE ストリームの解凍エラーを避けるため、保守的に `Accept-Encoding: identity` を維持

#### o1/o3 モデル互換性

プロキシ転送が OpenAI o シリーズモデルのトークンパラメータを正しく処理するようになりました。

- Chat Completions パスが o1/o3/o4-mini モデルに `max_tokens` の代わりに `max_completion_tokens` を使用 (#1451、@Hemilt0n に感謝)
- Responses API パスが正しい `max_output_tokens` フィールドを維持し、`max_completion_tokens` の誤った注入を防止

#### OpenCode モデルバリアント

- OpenCode のモデルバリアントを options 内部ではなくプリセットのトップレベルに配置し、発見しやすさを向上 (#1317)

#### Skills インポートフロー

Skills インポートフローが正確性とクリーンアップのためにリワークされました。

- ファイルシステムベースの暗黙的なアプリ推論を明示的な `ImportSkillSelection` に置き換え、同じ skill ディレクトリが複数アプリパスに存在する場合の複数アプリ誤有効化を防止
- `sync_to_app` に調整ロジックを追加し、無効化/孤立したシンボリックリンクを削除
- MCP `sync_all_enabled` がライブ設定から無効化されたサーバーを削除するように改善
- スキーママイグレーションがレガシーアプリマッピングのスナップショットを保持し、損失のある再構築を回避

### バグ修正

#### WebDAV パスワードの消失

- 無関係な設定保存時に WebDAV パスワードがサイレントにクリアされる問題を修正

#### ツールメッセージのパース

- プロキシのツールメッセージパース処理の不具合を修正し、特定のツール呼び出しパターンでのエラーを解消

#### ダークモードの表示

- ダークモードでの一部 UI コンポーネントの表示不具合を修正

#### Copilot リクエストフィンガープリント

- Copilot リバースプロキシのリクエストフィンガープリント生成の不具合を修正し、認証エラーを解消

#### プロバイダーフォームの二重送信

- プロバイダー追加/編集フォームでの高速連続クリックによる重複送信を防止 (#1352、@Hexi1997 に感謝)

#### Ghostty ターミナルセッション復元

- Ghostty ターミナルでの Claude セッション復元の失敗を修正 (#1506、@canyonsehun に感謝)

#### Skill ZIP インポート拡張子

- ZIP インポートダイアログが `.skill` ファイル拡張子をサポートするように修正 (#1240, #1455、@yovinchen に感謝)

#### Skill ZIP インストール対象アプリ

- ZIP 方式でインストールされた skill が常に Claude をデフォルトにするのではなく、現在アクティブなアプリを使用するように修正

#### OpenClaw アクティブカードのハイライト

- OpenClaw の現在アクティブなプロバイダーカードがハイライト表示されない問題を修正 (#1419、@funnytime75 に感謝)

#### TOC 付きレスポンシブレイアウト

- TOC タイトルが存在する場合のレスポンシブデザインを改善 (#1491、@West-Pavilion に感謝)

#### Skills インポートダイアログの白い画面

- ImportSkillsDialog に不足していた TooltipProvider を追加し、ダイアログを開く際のランタイムクラッシュを防止

#### パネル下部の空白エリア

- すべてのコンテンツパネルのハードコードされた `h-[calc(100vh-8rem)]` を `flex-1 min-h-0` に置き換え、異なるプラットフォーム間のオフセット値の不一致による下部のギャップを解消

### ドキュメント

#### 料金モデル ID の正規化

- 中英日三言語のユーザーマニュアルにモデル ID 正規化ルール（プレフィックス除去、サフィックストリミング、`@`→`-` 置換）の説明セクションを追加 (#1591、@makoMakoGo に感謝)

#### macOS 署名済みメッセージの更新

- README、README_ZH、インストールガイド（EN/ZH/JA）、FAQ ページ（EN/ZH/JA）からすべての `xattr` 回避策と「開発元を確認できません」警告を削除し、「Apple のコード署名と公証済み」メッセージに置換

### ⚠️ リスクに関する注意事項

**GitHub Copilot リバースプロキシに関する免責事項**

本リリースで追加された Copilot リバースプロキシ機能は、リバースエンジニアリングによる非公式 API を通じて GitHub Copilot サービスにアクセスします。この機能を有効にする前に、以下のリスクをご確認ください：

1. **利用規約違反の可能性**：この機能は [GitHub 利用規約](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies)および[追加製品の利用条件](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features)に違反する可能性があります。これらの規約では、過度な自動一括操作、サービスの無断複製、自動化手段によるサーバーへの過度な負荷が禁止されています。
2. **アカウントリスク**：類似ツールの利用者が GitHub から「スクリプト化されたインタラクション、または意図的に異常もしくは過度な使用」を指摘する警告メールを受け取った事例が報告されています。警告後も使用を継続した場合、Copilot へのアクセスが一時的または永久的に停止される可能性があります。
3. **将来の利用保証なし**：GitHub は検出メカニズムをいつでも更新する可能性があり、現在利用可能な使用パターンが将来的にフラグ付けされる可能性があります。

この機能を有効にすることで、ユーザーは**すべてのリスクを自己責任で負う**ものとします。CC Switch は、この機能の使用に起因するアカウント制限、警告、またはサービス停止について一切の責任を負いません。

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から適切なバージョンをダウンロードしてください。

#### システム要件

| システム | 最小バージョン                   | アーキテクチャ                      |
| -------- | -------------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降                  | x64                                 |
| macOS    | macOS 12 (Monterey) 以降         | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                         | x64                                 |

#### Windows

| ファイル                                   | 説明                                                 |
| ------------------------------------------ | ---------------------------------------------------- |
| `CC-Switch-v3.12.3-Windows.msi`            | **推奨** - MSI インストーラー、自動更新対応          |
| `CC-Switch-v3.12.3-Windows-Portable.zip`   | ポータブル版、解凍して実行、レジストリ書き込みなし   |

#### macOS

| ファイル                           | 説明                                                              |
| ---------------------------------- | ----------------------------------------------------------------- |
| `CC-Switch-v3.12.3-macOS.dmg`     | **推奨** - DMG インストーラー、ドラッグ＆ドロップでインストール   |
| `CC-Switch-v3.12.3-macOS.zip`     | 解凍して Applications にドラッグ、Universal Binary                |
| `CC-Switch-v3.12.3-macOS.tar.gz`  | Homebrew インストールと自動更新用                                 |

> macOS 版は Apple のコード署名と公証済みで、そのままインストールしてご利用いただけます。

#### Homebrew (macOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を追加して直接実行、または AUR を使用                          |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.12.2] - 2026-03-12

> プロキシテイクオーバー中の共通設定保護、Snippet ライフサイクルの安定化、Codex TOML セクション対応編集

### 概要

CC Switch v3.12.2 は、信頼性を重視したパッチリリースです。プロキシテイクオーバーモードでの共通設定（Common Config）の消失問題を解決し、Codex TOML 設定の編集精度を改善しました。テイクオーバーのホットスイッチとプロバイダー同期は、ライブ設定ファイルを上書きする代わりにリストアバックアップを更新するようになりました。起動シーケンスを再整理し、テイクオーバー状態を復元する前にクリーンなライブファイルから Snippet を抽出するようにしました。また Codex の `base_url` 編集をセクション対応モデルにリファクタリングし、ファイル末尾への誤追加を防止しました。

### ハイライト

- **空状態ガイダンスの改善**: プロバイダーリストが空の場合に詳細なインポート手順を表示し、Claude/Codex/Gemini には共通設定 Snippet のヒントを条件付きで表示

- **プロキシテイクオーバーリストアフロー刷新**: ホットスイッチとプロバイダー同期がライブ設定ファイルの上書きではなくリストアバックアップの更新を行うようになり、ロールバック時に完全なユーザー設定を保持
- **Snippet ライフサイクルの安定化**: `cleared` フラグを導入し、クリア済み Snippet の自動再抽出を防止。起動順序を調整してクリーンな状態から抽出
- **Codex TOML セクション対応編集**: `base_url` と `model` フィールドの読み書きが正しい `[model_providers.<name>]` セクションを対象にするように改善
- **Codex MCP 設定の保護**: プロバイダーホットスイッチ時にリストアスナップショット内の既存 `mcp_servers` ブロックが保持されるように修正。テーブル全体の置換からサーバー ID ごとのマージに変更し、プロバイダー/共通設定の MCP 定義が競合時に優先

### 新機能

#### 空状態ガイダンスの改善

プロバイダーリストが空の場合の初回利用体験を改善しました。

- 空状態ページにプロバイダーインポートの操作ガイドを表示
- Claude/Codex/Gemini アプリケーションに共通設定 Snippet のヒントを条件付きで表示（OpenCode/OpenClaw には非表示）

### 変更

#### プロキシテイクオーバーリストアフロー

テイクオーバーのホットスイッチとプロバイダー同期ロジックをリファクタリングし、テイクオーバーライフサイクル全体で共通設定を保護します。

- テイクオーバーがアクティブな場合、プロバイダー同期がライブ設定ファイルへの直接書き込みではなくリストアバックアップを更新
- リストアスナップショットの保存前に共通設定を適用した実効プロバイダー設定を再構築し、ロールバックで実際のユーザー設定を復元
- 共通設定の使用が推測されるレガシープロバイダーに `commonConfigEnabled=true` を自動マーク

#### Codex TOML 編集エンジン

Codex `config.toml` の更新ロジックを共有のセクション対応 TOML ヘルパーにリファクタリングしました。

- Rust 側に新モジュール `codex_config.rs` を追加（`update_codex_toml_field` と `remove_codex_toml_base_url_if`）
- フロントエンドにセクション対応ユーティリティ `getTomlSectionRange` / `getCodexProviderSectionName` を追加
- `proxy.rs` に散在していたインライン TOML 編集ロジックを新モジュールに委譲

#### 共通設定初期化ライフサイクル

Snippet の抽出とマイグレーションをより堅牢にするため、起動シーケンスを再整理しました。

- 起動時にプロキシテイクオーバー状態を復元する前に、クリーンなライブファイルから共通設定 Snippet を自動抽出
- Snippet の `cleared` フラグを導入し、ユーザーが意図的にクリアしたかどうかを追跡
- 一回限りのレガシーマイグレーションフラグを永続化し、`commonConfigEnabled` のバックフィルの繰り返しを防止

### バグ修正

#### 共通設定の消失

- プロキシテイクオーバー中に共通設定が消失する複数のシナリオを修正：同期によるライブファイルの上書き、ホットスイッチによる不完全なリストアスナップショット、プロバイダー切り替え時の設定変更の消失

#### Codex リストアスナップショットの保護

- プロバイダーホットスイッチ時に Codex テイクオーバーリストアバックアップが既存の `mcp_servers` ブロックを破棄する問題を修正。MCP バックアップ保持をテーブル全体の置換からサーバー ID ごとのマージに変更し、プロバイダー/共通設定の MCP 更新が競合時に優先され、バックアップのみのサーバーも保持

#### クリア済み Snippet の復活

- 起動時の自動抽出が、ユーザーが意図的にクリアした共通設定 Snippet を再作成する問題を修正

#### Codex `base_url` の配置エラー

- Codex `base_url` の抽出と編集が正しい `[model_providers.<name>]` セクションを対象にせず、ファイル末尾に追加されたり `mcp_servers.*.base_url` をプロバイダーエンドポイントと誤認する問題を修正

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から適切なバージョンをダウンロードしてください。

#### システム要件

| システム | 最小バージョン                   | アーキテクチャ                      |
| -------- | -------------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降                  | x64                                 |
| macOS    | macOS 10.15 (Catalina) 以降      | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                         | x64                                 |

#### Windows

| ファイル                                   | 説明                                                 |
| ------------------------------------------ | ---------------------------------------------------- |
| `CC-Switch-v3.12.2-Windows.msi`            | **推奨** - MSI インストーラー、自動更新対応          |
| `CC-Switch-v3.12.2-Windows-Portable.zip`   | ポータブル版、解凍して実行、レジストリ書き込みなし   |

#### macOS

| ファイル                           | 説明                                                              |
| ---------------------------------- | ----------------------------------------------------------------- |
| `CC-Switch-v3.12.2-macOS.zip`      | **推奨** - 解凍して Applications にドラッグ、Universal Binary     |
| `CC-Switch-v3.12.2-macOS.tar.gz`   | Homebrew インストールと自動更新用                                 |

> **注意**: 作者が Apple Developer アカウントを持っていないため、初回起動時に「開発元を確認できません」という警告が表示される場合があります。一度閉じてから、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」をクリックすると、その後は正常に開けます。

#### Homebrew (macOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を追加して直接実行、または AUR を使用                          |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.12.1] - 2026-03-12

> 安定性修正、StepFun プリセット、OpenClaw authHeader 対応、新スポンサーパートナー

### 概要

CC Switch v3.12.1 は、安定性の改善とバグ修正に焦点を当てたパッチリリースです。共通設定モーダルの無限再オープンループ、WebDAV 同期時の外部キー制約エラー、複数の i18n 補間問題を修正しました。また、**StepFun（阶跃星辰）** プロバイダープリセットの追加、OpenClaw の**入力タイプ選択**と **authHeader** サポート、デフォルト Gemini モデルの **3.1-pro** へのアップグレード、4 つの新スポンサーパートナーの追加が含まれます。

### ハイライト

- **共通設定モーダル修正**: 共通設定モーダルの無限再オープンループを解決し、下書き編集サポートを追加
- **WebDAV 同期の信頼性向上**: WebDAV 同期で `provider_health` 復元時の外部キー制約エラーを修正
- **StepFun プリセット**: StepFun（阶跃星辰）プロバイダープリセットを追加、step-3.5-flash モデルを含む
- **OpenClaw 強化**: モデル詳細設定に入力タイプ選択を追加、ベンダー固有の認証ヘッダーサポート用 `authHeader` フィールドを追加
- **Gemini モデルアップグレード**: プロバイダープリセットのデフォルト Gemini モデルを 3.1-pro にアップグレード
- **新スポンサー**: Micu API、XCodeAPI、SiliconFlow、CTok をスポンサーパートナーとして追加

### 新機能

#### StepFun プロバイダープリセット

中国の主要 AI モデルプロバイダーである StepFun（阶跃星辰）のプロバイダープリセットを追加しました。

- サポート対象アプリケーション全体に StepFun プリセットエントリーを追加
- step-3.5-flash モデルを含む（#1369、@hengm3467 に感謝）

#### OpenClaw 強化

OpenClaw 設定をより細かく制御でき、ベンダー互換性を向上させました。

- モデル詳細設定に入力タイプ（input type）選択ドロップダウンを追加（#1368、@liuxxxu に感謝）
- `OpenClawProviderConfig` にオプションの `authHeader` ブール値を追加し、ベンダー固有の認証ヘッダー（例: Longcat）をサポート。フォーム状態を共有型の再利用にリファクタリング

#### スポンサーパートナー

- **Micu API**: Micu API をスポンサーパートナーとして追加、アフィリエイトリンク付き
- **XCodeAPI**: XCodeAPI をスポンサーパートナーとして追加
- **SiliconFlow**: SiliconFlow（硅基流动）をスポンサーパートナーとして追加、アフィリエイトリンク付き
- **CTok**: CTok をスポンサーパートナーとして追加

### 変更

- **UCloud → Compshare**: UCloud プロバイダーを Compshare（优云智算）にリネームし、3 言語（EN/ZH/JA）の完全な i18n サポートを追加
- **Compshare リンク**: Compshare スポンサー登録リンクを coding-plan ページに更新
- **Gemini モデルアップグレード**: プロバイダープリセットのデフォルト Gemini モデルを 2.5-pro から 3.1-pro にアップグレード

### バグ修正

#### 共通設定と UI

- 共通設定モーダルの無限再オープンループを修正し、編集中のデータ損失を防ぐための下書き編集サポートを追加
- Windows でツールバーコンパクトモードが左側のオーバーフローにより機能しない問題を修正（#1375、@zuoliangyu に感謝）
- セッション削除後にクエリデータと検索インデックスが同期されず、リストが更新されない問題を修正

#### 同期とデータ

- WebDAV 同期で `provider_health` テーブルを復元する際の外部キー制約エラーを修正

#### プロバイダーとプリセット

- Longcat プロバイダープリセットに欠落していた `authHeader: true` を追加（#1377、@wavever に感謝）
- OpenClaw のツール権限プロファイルをアップストリームスキーマに合わせて修正（#1355、@bigsongeth に感謝）
- X-Code API の URL を `www.x-code.cn` から `x-code.cc` に修正

#### i18n とローカリゼーション

- Stream Check トーストの i18n 補間キーが翻訳プレースホルダーと一致しない問題を修正
- プロキシ起動トーストでアドレスとポート値が補間されない問題を修正（#1399、@Mason-mengze に感謝）
- OpenCode の API フォーマットラベルを「OpenAI」から「OpenAI Responses」にリネームし、正確性を向上

### 謝辞

以下のコントリビューターの皆様、このリリースへの貢献に感謝します！

@hengm3467 @liuxxxu @bigsongeth @zuoliangyu @wavever @Mason-mengze

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から適切なバージョンをダウンロードしてください。

#### システム要件

| システム | 最小バージョン                   | アーキテクチャ                      |
| -------- | -------------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降                  | x64                                 |
| macOS    | macOS 10.15 (Catalina) 以降      | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                         | x64                                 |

#### Windows

| ファイル                                   | 説明                                                 |
| ------------------------------------------ | ---------------------------------------------------- |
| `CC-Switch-v3.12.1-Windows.msi`            | **推奨** - MSI インストーラー、自動更新対応          |
| `CC-Switch-v3.12.1-Windows-Portable.zip`   | ポータブル版、解凍して実行、レジストリ書き込みなし   |

#### macOS

| ファイル                           | 説明                                                              |
| ---------------------------------- | ----------------------------------------------------------------- |
| `CC-Switch-v3.12.1-macOS.zip`      | **推奨** - 解凍して Applications にドラッグ、Universal Binary     |
| `CC-Switch-v3.12.1-macOS.tar.gz`   | Homebrew インストールと自動更新用                                 |

> **注意**: 作者が Apple Developer アカウントを持っていないため、初回起動時に「開発元を確認できません」という警告が表示される場合があります。一度閉じてから、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」をクリックすると、その後は正常に開けます。

#### Homebrew (macOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を追加して直接実行、または AUR を使用                          |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.12.0] - 2026-03-09

> Stream Check が復活し、OpenAI Responses API に対応、OpenClaw と WebDAV も大幅強化

### 概要

CC Switch v3.12.0 は、プロバイダー互換性、OpenClaw の設定編集、共通設定の使い勝手、同期とデータ保守性を強化する機能リリースです。安定性を強化した **Model Health Check (Stream Check)** UI を復元し、**OpenAI Responses API** 形式変換を追加、**Ucloud**、**Micu**、**X-Code API**、**Novita**、**Bailian For Coding** などのプリセットを拡張し、**WebDAV 同期** に二層バージョニングを導入しました。

### ハイライト

- **Stream Check 復活**: モデルヘルスチェック UI を復元し、初回確認ダイアログを追加、`openai_chat` プロバイダー対応も修正
- **OpenAI Responses API**: `api_format = "openai_responses"` を追加し、双方向変換と共有変換ロジックの整理を実施 — プロバイダー追加時に Responses API フォーマットを選択してプロキシテイクオーバーを有効にするだけで、Claude Code で GPT シリーズモデルが使えます！
- **OpenClaw パネル強化**: JSON5 round-trip 編集、設定ヘルスバナー、改良された Agent Model 選択、User-Agent トグルを導入
- **プリセット拡張**: Ucloud、Micu、X-Code API、Novita、Bailian For Coding を追加・更新し、SiliconFlow partner badge とモデルロールバッジも追加
- **同期と保守の改善**: WebDAV protocol v2 + db-v6、daily rollups、incremental auto-vacuum、sync-aware backup を追加
- **共通設定の使い勝手向上**: 共通設定スニペットを更新すると、プロバイダー切り替え時に自動的に反映されるようになりました。手動でチェックを入れ直す必要はありません

### 主な機能

#### モデルヘルスチェック (Stream Check)

Stream Check パネルを復元し、プロバイダーの可用性をリアルタイムで検証できるようにしました。

- Stream Check UI パネルを復元し、単一またはバッチでのプロバイダー可用性検出をサポート
- 初回使用確認ダイアログを追加、ヘルスチェック非対応プロバイダーの誤検出によるユーザー混乱を防止
- `openai_chat` API フォーマットプロバイダーの検出互換性を修正

#### OpenAI Responses API

新しい `openai_responses` API フォーマットを追加し、OpenAI Responses API を使用するプロバイダーのネイティブサポートを提供します。

- `api_format = "openai_responses"` プロバイダーフォーマットオプションを追加
- Anthropic Messages <-> OpenAI Responses API の双方向フォーマット変換をサポート
- 共有変換ロジックを整理し、重複コードを削減

#### Bedrock リクエストオプティマイザー

AWS Bedrock プロバイダー向けに PRE-SEND フェーズのリクエスト最適化を追加し、互換性とパフォーマンスを向上させました。

- PRE-SEND thinking + cache injection オプティマイザー（#1301、@keithyt06 に感謝）

#### OpenClaw 設定強化

OpenClaw の設定編集体験を全面的にアップグレードし、より豊富な設定管理をサポートします。

- JSON5 round-trip 書き戻し: 編集時にコメントとフォーマットを保持
- EnvPanel の JSON 編集モードと `tools.profile` 選択をサポート
- 設定検証バナーと設定ヘルスステータスチェックを追加
- Agent モデルのドロップダウン改善、プロバイダープリセットから推奨モデルを自動入力
- User-Agent トグル: リクエストに OpenClaw 識別子を付加する機能（デフォルトオフ）
- Legacy timeout 設定の自動マイグレーション

#### プロバイダープリセット

新規および既存のプロバイダープリセットを拡張し、より多くのプロバイダーとユースケースをカバーします。

- **Ucloud**: `endpointCandidates` および OpenClaw デフォルト値を追加、`templateValues` / `suggestedDefaults` を更新
- **Micu**: プリセットデフォルト値および OpenClaw 推奨モデルを追加
- **X-Code API**: Claude プリセットおよび `endpointCandidates` を追加
- **Novita**: プロバイダープリセットを追加（#1192、@Alex-wuhu に感謝）
- **Bailian For Coding**: プロバイダープリセットを追加（#1263、@suki135246 に感謝）
- **SiliconFlow**: partner badge 識別を追加
- **モデルロールバッジ**: プロバイダープリセットでモデルロール badge 表示をサポート

#### WebDAV 同期強化

WebDAV 同期に二層バージョン管理を導入し、同期の信頼性とデータ安全性を向上させました。

- WebDAV protocol v2 + db-v6 二層バージョン管理を追加
- WebDAV auto-sync の切り替え時に確認ダイアログを表示し、誤操作を防止
- sync-aware backup: 同期時にローカル専用テーブルを除外した sync バリアントバックアップを使用

#### 使用量とデータ

使用量統計とデータ保守機能を強化し、より精密なデータ管理を実現、データベースの増加速度を大幅に抑制します。

- Daily rollups: 日次で使用量データを集計し、ストレージ使用量を削減
- Auto-vacuum: インクリメンタルなデータベースクリーンアップ、データベースの健全性を維持
- UsageFooter に追加統計フィールドを追加（#1137、@bugparty に感謝）

#### その他の新機能

- **セッション削除**: プロバイダー単位のクリーンアップとパス安全性検証付きのセッション削除
- **Claude auth field selector 復元**: 認証フィールドセレクターを復元
- **Failover トグルをメインページへ移動**: failover toggle を設定パネルからメインページに独立表示し、初回確認ダイアログを追加
- **共通設定の自動抽出**: 初回起動時に live config から共通設定スニペットを自動抽出
- **新規プロバイダーページの改善**: 新規プロバイダーページの体験を最適化（#1155、@wugeer に感謝）

### アーキテクチャ改善

#### Common Config ランタイムオーバーレイ

共通設定スニペット（Common Config Snippet）をランタイムオーバーレイ方式に変更し、保存済みプロバイダー設定への物理マージを廃止しました。

**変更前**: Common Config の内容は保存時または切り替え時に各プロバイダーの `settings_config` に直接マージされていました。これにより共通設定が各プロバイダーエントリーにコピーされ、変更時には一つずつ同期する必要がありました。

**変更後**: Common Config はプロバイダー切り替え時に live ファイルへ書き込む際のみ runtime overlay として注入され、プロバイダーエントリー自体には共通設定を含みません。つまり Common Config の変更は即座に反映され、各プロバイダーを個別に更新する必要はありません。

#### Common Config 初回自動抽出

初回起動時にデータベースに Common Config Snippet がまだ存在しない場合、現在の live config から自動抽出します。これにより旧バージョンからアップグレードしたユーザーの既存の共通設定が失われないことを保証します。

#### 定期メンテナンスタイマー統合

daily rollups と auto-vacuum を統一の定期メンテナンスタイマーに統合し、複数の独立タイマーによるリソース競合と複雑さを回避しました。

### バグ修正

#### プロキシとストリーミング

- OpenAI ChatCompletion -> Anthropic Messages のストリーミング変換問題を修正
- Codex `/responses/compact` ルーティングをサポート（#1194、@Tsukumi233 に感謝）
- TOML 設定マージロジックを改善し、キー値の欠落を回避
- proxy forwarder の失敗ログを改善し、診断情報を追加

#### プロバイダーとプリセットの修正

- X-Code を X-Code API にリネームし、ブランド名称を統一
- SSSAiCode の `/v1` パス問題を修正
- AICoding URL の誤った `www` プレフィックスを削除
- 新規プロバイダーページの改行削除問題を修正（#1155、@wugeer に感謝）

#### プラットフォーム修正

- cache hit token の統計欠落を修正（#1244、@a1398394385 に感謝）
- 最小化後しばらくすると自動終了する問題を修正（#1245、@YewFence に感謝）

#### i18n 修正

- 69 個の欠落翻訳キーを補完し、残りのハードコード中国語を除去
- model test panel の i18n 問題を修正
- JSON5 slash escaping を正規化し、国際化文字列の解析異常を回避

#### UI 修正

- Skills カウント表示の問題を修正（#1295、@fzzv に感謝）
- endpoint speed test から HTTP ステータスコード表示を削除し、視覚的ノイズを軽減
- outline button のスタイル問題を修正（#1222、@Sube-py に感謝）

### パフォーマンス

- OpenClaw 設定が未変更の場合に不要な書き込みをスキップし、ディスク I/O を削減

### ドキュメント

- ユーザーマニュアルを i18n 対応で再構成し、EN/JA の内容を拡充
- OpenClaw の説明を追加し、設定ドキュメントを補完
- UCloud スポンサー情報を追加
- docs ディレクトリを再編成し、EN/ZH/JA の README 機能説明を同期

### 注意事項

- **Common Config はランタイムオーバーレイに変更**: 共通設定スニペットは各プロバイダー設定への物理マージではなく、切り替え時に動的にオーバーレイされます。Common Config の変更は即座に反映され、各プロバイダーを個別に更新する必要はありません。
- **Stream Check は初回使用時に確認が必要**: 初回使用時にモデルヘルスチェックの確認ダイアログが表示され、確認後に使用可能になります。
- **OpenClaw の User-Agent トグルはデフォルトオフ**: OpenClaw 設定で User-Agent 識別子の付加機能を手動で有効にする必要があります。

### 謝辞

以下のコントリビューターの皆様、このリリースへの貢献に感謝します！

@keithyt06 @bugparty @Alex-wuhu @suki135246 @Tsukumi233 @wugeer @fzzv @Sube-py @a1398394385 @YewFence

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から適切なバージョンをダウンロードしてください。

#### システム要件

| システム | 最小バージョン                   | アーキテクチャ                      |
| -------- | -------------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降                  | x64                                 |
| macOS    | macOS 10.15 (Catalina) 以降      | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                         | x64                                 |

#### Windows

| ファイル                                 | 説明                                                 |
| ---------------------------------------- | ---------------------------------------------------- |
| `CC-Switch-v3.12.0-Windows.msi`          | **推奨** - MSI インストーラー、自動更新対応          |
| `CC-Switch-v3.12.0-Windows-Portable.zip` | ポータブル版、解凍して実行、レジストリ書き込みなし   |

#### macOS

| ファイル                         | 説明                                                              |
| -------------------------------- | ----------------------------------------------------------------- |
| `CC-Switch-v3.12.0-macOS.zip`    | **推奨** - 解凍して Applications にドラッグ、Universal Binary     |
| `CC-Switch-v3.12.0-macOS.tar.gz` | Homebrew インストールと自動更新用                                 |

> **注意**: 作者が Apple Developer アカウントを持っていないため、初回起動時に「開発元を確認できません」という警告が表示される場合があります。一度閉じてから、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」をクリックすると、その後は正常に開けます。

#### Homebrew (macOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を追加して直接実行、または AUR を使用                          |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.11.1] - 2026-02-28

> 部分キーフィールドマージの撤回、共通設定スニペットの復元とバグ修正

### 概要

CC Switch v3.11.1 は修正リリースです。v3.11.0 で導入された**部分キーフィールドマージ**アーキテクチャを撤回し、実績のある「**完全設定上書き + 共通設定スニペット**」メカニズムを復元しました。また、複数の UI とプラットフォーム互換性の問題を修正しています。

### ハイライト

- **完全設定上書き + 共通設定スニペットの復元**: 重大なデータ損失問題のため部分キーフィールドマージを撤回、完全設定スナップショット書き込みと共通設定スニペット UI を復元
- **プロキシパネルの改善**: プロキシトグルをパネル本体に移動し、テイクオーバーオプションの発見性を向上
- **テーマとコンパクトモードの修正**: 「システムに従う」テーマが正しく自動更新、コンパクトモードの終了が正常に動作
- **Windows 互換性**: プロトコルハンドラーの副作用を防ぐため、環境チェックとワンクリックインストールを無効化

### 撤回

#### 完全設定上書き + 共通設定スニペットの復元

v3.11.0 で導入された部分キーフィールドマージリファクタリングを撤回しました（revert 992dda5c）。

**撤回理由**: 部分キーフィールドマージのアプローチには3つの重大な問題がありました：
1. **切り替え時のデータ損失**: ホワイトリストにないカスタムフィールドがプロバイダー切り替え時にサイレントに破棄された
2. **バックフィルによる永続的な剥離**: バックフィル操作がデータベースから非キーフィールドを永続的に削除し、不可逆なデータ損失を引き起こした
3. **メンテナンス負担**: 「キーフィールド」のホワイトリストは新しい設定キーが追加されるたびに継続的なメンテナンスが必要

**復元された内容**:
- プロバイダー切り替え時の完全設定スナップショット書き込み（予測可能な完全上書き）
- 共通設定スニペット UI およびバックエンドコマンド
- 6つのフロントエンドファイル（コンポーネント 3つ + hooks 3つ）

**移行ガイド**:
- v3.11.0 にアップグレードしてプロバイダーのカスタムフィールドが失われた場合は、設定を再インポートするか、欠落したフィールドを手動で追加してください
- 共通設定スニペット機能が再び利用可能です — プロバイダー切り替え時に保持すべき共有設定を定義するために使用してください

### 変更

- **プロキシパネルレイアウト**: プロキシのオン/オフトグルをアコーディオンヘッダーからパネルのコンテンツエリアに移動し、アプリテイクオーバーオプションの直上に配置。プロキシを有効にした後すぐにテイクオーバー設定が見えるようになり、「プロキシだけ有効にしてテイクオーバーを設定しない」というよくある誤操作を防止
- **OpenCode/OpenClaw の手動インポート**: 起動時の自動インポートを削除。空の状態ページに「現在の設定をインポート」ボタンを表示し、Claude/Codex/Gemini と同じ動作に統一

### 修正

- **「システムに従う」テーマが自動更新されない**: Tauri のネイティブテーマ追跡（`set_window_theme(None)`）に委譲し、WebView の `prefers-color-scheme` メディアクエリが OS テーマの変更に同期するように修正
- **コンパクトモードを終了できない**: `toolbarRef` の `flex-1` を復元し、`useAutoCompact` の終了条件がコンテンツ幅ではなく利用可能な幅に基づいて正しくトリガーされるように修正
- **プロキシテイクオーバー Toast に {{app}} が表示される**: プロキシテイクオーバーの有効/無効メッセージの i18next `t()` 呼び出しに欠落していた `app` 補間パラメータを追加
- **Windows プロトコルハンドラーの副作用**: 意図しないプロトコルハンドラー登録を防ぐため、Windows で環境チェックとワンクリックインストールを無効化

### 注意事項

- **共通設定スニペットが復活しました**: v3.10.x 以前でこの機能を使用していた場合、同じ方法で動作します。プロバイダー切り替え時に保持すべき共有設定を定義するために使用してください。
- **v3.11.0 部分キーフィールドマージユーザーの方へ**: v3.11.0 でプロバイダー切り替え後に設定フィールドが欠落していた場合は、設定を再インポートして復元してください。

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から適切なバージョンをダウンロードしてください。

#### システム要件

| システム | 最小バージョン                   | アーキテクチャ                      |
| -------- | -------------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降                  | x64                                 |
| macOS    | macOS 10.15 (Catalina) 以降      | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                         | x64                                 |

#### Windows

| ファイル                                 | 説明                                                 |
| ---------------------------------------- | ---------------------------------------------------- |
| `CC-Switch-v3.11.1-Windows.msi`          | **推奨** - MSI インストーラー、自動更新対応          |
| `CC-Switch-v3.11.1-Windows-Portable.zip` | ポータブル版、解凍して実行、レジストリ書き込みなし   |

#### macOS

| ファイル                         | 説明                                                              |
| -------------------------------- | ----------------------------------------------------------------- |
| `CC-Switch-v3.11.1-macOS.zip`    | **推奨** - 解凍して Applications にドラッグ、Universal Binary     |
| `CC-Switch-v3.11.1-macOS.tar.gz` | Homebrew インストールと自動更新用                                 |

> **注意**: 作者が Apple Developer アカウントを持っていないため、初回起動時に「開発元を確認できません」という警告が表示される場合があります。一度閉じてから、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」をクリックすると、その後は正常に開けます。

#### Homebrew (macOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を追加して直接実行、または AUR を使用                          |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.11.0] - 2026-02-26

> OpenClaw サポート、セッションマネージャー、バックアップ管理と 50 以上の改善

### 概要

CC Switch v3.11.0 は大規模なアップデートです。5番目のアプリケーション **OpenClaw** の完全管理サポートを追加し、新しい**セッションマネージャー**と**バックアップ管理**機能を導入しました。さらに、**Oh My OpenCode (OMO) 統合**、プロバイダー切り替えの**部分キーフィールドマージ**アーキテクチャアップグレード、**設定ページのリファクタリング**など、多数の改善により全体的な体験がさらに向上しました。

### ハイライト

- **OpenClaw サポート**: 5番目の管理対象アプリ、13 のプロバイダープリセット、Env/Tools/AgentsDefaults 設定エディター、Workspace ファイル管理
- **セッションマネージャー**: 5つのアプリの会話履歴を閲覧、目次ナビゲーションとセッション内検索
- **バックアップ管理**: 独立バックアップパネル、設定可能なポリシー、定期バックアップ、マイグレーション前自動バックアップ
- **Oh My OpenCode 統合**: 完全な OMO 設定管理、OMO Slim 軽量モードサポート
- **部分キーフィールドマージ（⚠️ 破壊的変更）**: プロバイダー切り替え時にプロバイダー関連フィールドのみ置換し、その他の設定を保持；「共通設定スニペット」機能は削除されました
- **設定ページリファクタリング**: 5タブレイアウト、コード量約 40% 削減
- **6つの新プロバイダープリセット**: AWS Bedrock、SSAI Code、CrazyRouter、AICoding など
- **Thinking Budget Rectifier**: より精密な thinking budget 制御
- **テーマ切り替えアニメーション**: 円形リビール遷移アニメーション
- **WebDAV 自動同期**: 自動同期と大容量ファイル保護

### 主な機能

#### OpenClaw サポート（新しい5番目のアプリ）

Claude Code、Codex、Gemini CLI、OpenCode に続く5番目の管理対象アプリケーションとして OpenClaw の完全管理サポートを追加しました。

- **プロバイダー管理**: OpenClaw プロバイダーの追加、編集、切り替え、削除、13 の内蔵プリセット
- **設定エディター**: Env（環境変数）、Tools（ツール）、AgentsDefaults（エージェントデフォルト）の3つの専用パネル
- **Workspace パネル**: HEARTBEAT/BOOTSTRAP/BOOT ファイル管理とデイリーメモリ
- **Additive オーバーレイモード**: 上書きではなく設定の重ね合わせをサポート
- **デフォルトモデルボタン**: ワンクリックで推奨モデルを入力、プロバイダー追加時に候補モデルを allowlist に自動登録
- **ブランドとインタラクション**: 専用ブランドアイコン、アプリ切り替えフェード遷移アニメーション
- **ディープリンクサポート**: URL 経由で OpenClaw プロバイダー設定をインポート
- **完全な国際化**: 中/英/日 三言語完全対応

#### セッションマネージャー

会話履歴を閲覧・検索できる新しいセッションマネージャーです。

- Claude Code、Codex、Gemini CLI、OpenCode、OpenClaw の5つのアプリの会話履歴を閲覧（#867、@TinsFox に感謝）
- 目次ナビゲーションとセッション内検索
- セッションページに入ると現在のアプリで自動フィルター
- 並列ディレクトリスキャン + ヘッドテール JSONL 読み取りで読み込みパフォーマンスを最適化

#### バックアップ管理

データの安全性を高める独立バックアップ管理パネルです。

- 設定可能なバックアップポリシー: 最大バックアップ数、自動クリーンアップルール
- ランタイム中の1時間ごとの定期自動バックアップ
- データベースマイグレーション前の自動バックアップ、バックフィル警告プロンプト
- バックアップのリネームと削除をサポート（確認ダイアログ付き）
- バックアップファイル名にローカルタイムを使用、より直感的に

#### Oh My OpenCode (OMO) 統合

完全な Oh My OpenCode 設定ファイル管理です。

- エージェントモデル選択、カテゴリ設定、推奨モデル入力（#972、@yovinchen に感謝）
- エージェントモデル選択 UX の改善、lowercase key 問題の修正（#1004、@yovinchen に感謝）
- OMO Slim 軽量モードサポート
- OMO と OMO Slim の相互排他（データベースレベルで一貫性を保証）

#### ワークスペース

- デイリーメモリファイルの全文検索、日付順ソート
- ディレクトリパスがクリック可能に、ファイル位置をすばやく開く

#### ツールバー

- AppSwitcher がウィンドウ幅に応じて自動的にコンパクトモードに折りたたみ
- コンパクトモード切り替えのスムーズ遷移アニメーション

#### 設定

- プロキシと使用量機能に初回使用確認ダイアログを追加、誤操作を防止
- `enableLocalProxy` スイッチを追加、ホーム画面のプロキシ UI 表示を制御
- より詳細なローカル環境チェック: CLI ツールバージョン検出（#870、@kv-chiu に感謝）、Volta パス検出（#969、@myjustify に感謝）

#### プロバイダープリセット

- **AWS Bedrock**: AKSK と API Key の2種類の認証方式をサポート（#1047、@keithyt06 に感謝）
- **SSAI Code**: パートナープリセット、5アプリ対応
- **CrazyRouter**: パートナープリセットと専用アイコン
- **AICoding**: パートナープリセットとプロモーションテキスト
- 国内モデルプロバイダープリセットを最新版に更新
- Qwen Coder を百炼 (Bailian) にリネーム（#965、@zhu-jl18 に感謝）

#### その他の新機能

- **Thinking Budget Rectifier**: より精密な thinking budget 制御（#1005、@yovinchen に感謝）
- **WebDAV 自動同期**: 自動同期設定と大容量ファイル保護（#923、@clx20000410 に感謝；#1043、@SaladDay に感謝）
- **テーマ切り替えアニメーション**: 円形リビール遷移アニメーション（#905、@funnytime75 に感謝）
- **Claude 設定エディタークイックトグル**: よく使う設定項目のクイック切り替え（#1012、@JIA-ss に感謝）
- **動的エンドポイントヒント**: API フォーマット選択に基づく動的ヒントテキスト（#860、@zhu-jl18 に感謝）
- **使用量ダッシュボード強化**: 自動更新、堅牢なフォーマット（#942、@yovinchen に感謝）
- **新しい価格データ**: claude-opus-4-6 と gpt-5.3-codex（#943、@yovinchen に感謝）
- **サイレント起動の最適化**: サイレント起動オプションは自動起動が有効な場合のみ表示

### アーキテクチャ改善

#### 部分キーフィールドマージ（⚠️ 破壊的変更）

プロバイダー切り替えを完全な設定上書きから部分キーフィールドマージ戦略に変更しました（#1098）。

**変更前**: プロバイダーを切り替えると、`settings_config` 全体がライブ設定ファイルに上書きされていました。つまり、ユーザーがライブファイルに手動で追加した非プロバイダー設定（プラグイン設定、MCP 設定、権限設定など）は、切り替えのたびに失われていました。この問題を補うため、以前のバージョンでは「共通設定スニペット」機能を提供し、毎回の切り替え時にマージされる共通設定を定義できました。

**変更後**: プロバイダー切り替え時に、プロバイダー関連のキー値（API キー、エンドポイント、モデルなど）のみが置換され、その他の設定はそのまま保持されます。そのため「共通設定スニペット」機能は不要となり、削除されました。

**影響と移行**:
- 共通設定スニペットを**使用していなかった**場合、この変更は完全に透過的で、切り替え体験が向上するだけです
- カスタム設定（MCP 設定、権限など）を保持するために共通設定スニペットを**使用していた**場合、それらの設定は切り替え時に自動的に保持されるようになり、追加の操作は不要です
- 共通設定スニペットを他の目的（切り替え時に追加設定を注入するなど）で使用していた場合は、アップグレード後にライブ設定ファイルに手動で設定を追加してください

このリファクタリングにより、フロントエンドファイル 6 つ（コンポーネント 3 つ + hooks 3 つ）と約 150 行のバックエンドデッドコードを削除しました。

#### 手動インポートに変更

起動時の自動インポートを廃止し、手動の「現在の設定をインポート」ボタンに変更。意図しないユーザーデータの上書きを防止します。

#### OmoVariant パラメータ化

`OmoVariant` 構造体によるパラメータ化で、OMO モジュールの約250行の重複コードを削除しました。

#### OMO 共通設定の削除

2層マージシステムを削除し、約1,733行のコードを削減、アーキテクチャを簡素化しました。

#### ProviderForm 分割

ProviderForm コンポーネントを2,227行から1,526行に削減し、5つの独立モジュール（opencodeFormUtils、useOmoModelSource、useOpencodeFormState、useOmoDraftState、useOpenclawFormState）に分離。保守性が大幅に向上しました。

#### MCP/Skills 共有コンポーネント

AppCountBar、AppToggleGroup、ListItemRow などの共有コンポーネントを抽出し、MCP と Skills パネルの重複コードを削減（#897、@PeanutSplash に感謝）。

#### 設定ページリファクタリング

設定ページを5タブレイアウト（一般 | プロキシ | 詳細 | 使用量 | 情報）にリファクタリング。SettingsPage のコードを約716行から約426行に削減しました。

#### その他の改善

- ターミナル統一: グローバル設定でターミナル選択を統一、WezTerm サポートを追加
- Claude モデル参照を 4.5 から 4.6 に更新

### バグ修正

#### 重大な修正

- **Windows ホームディレクトリ回帰**: デフォルトのホームディレクトリ解決を復元し、Git/MSYS 環境でのデータベースパス変更によるデータ「消失」を防止
- **Linux 白画面**: AMD GPU の WebKitGTK ハードウェアアクセラレーションを無効化し、一部の Linux システムの起動白画面問題を解決（#986、@ThendCN に感謝）
- **OpenAI Beta パラメータ**: `/v1/chat/completions` に `?beta=true` を追加しないように修正、Nvidia など OpenAI Chat 形式を使用するプロバイダーのリクエスト失敗を修正（#1052、@jnorthrup に感謝）
- **ヘルスチェック認証**: プロバイダーの `auth_mode` 設定を尊重し、Bearer 認証のみをサポートするプロキシサービスのヘルスチェック失敗を回避（#824、@Jassy930 に感謝）

#### プロバイダープリセット修正

- OpenClaw `/v1` プレフィックスの二重パス問題を修正
- Opus 価格修正（$15/$75 → $5/$25）と 4.6 へのアップグレード
- AIGoCode URL を `https://api.aigocode.com` に統一
- Zhipu GLM の古いパートナーステータスを削除
- 新規 Claude プロバイダー作成時の API Key 入力フィールドの表示を復元
- 非アクティブプロバイダーのクイックトグルを非表示、コンテキスト対応の JSON エディターヒントを表示

#### OMO 修正

- omo-slim カテゴリチェックの補完（add/form/mutation パス）
- OMO Slim プロバイダー変更後のクエリキャッシュ無効化を修正
- OMO agent/category 推奨モデルをアップストリームソースと同期
- 「推奨を入力」ボタン失敗時の toast フィードバックを追加
- OMO/OMO Slim の最後のプロバイダー削除制限を撤廃
- OpenCode でモデル未設定時の保存を拒否（#932、@yovinchen に感謝）

#### OpenClaw 修正

- 25個の欠落 i18n キー、key={index} を安定 ID に置換、ディープリンク additive マージなどのコードレビュー問題を修正
- EnvPanel 堅牢性強化（NaN ガード、配列インデックスではなくエントリーキー名を使用）
- i18n 重複キーのマージ、プロバイダーフォーム翻訳を復元

#### プラットフォーム修正

- Windows サイレント起動時のウィンドウフラッシュ（#901、@funnytime75 に感謝）
- タイトルバーのダークモード追従（#903、@funnytime75 に感謝）
- Windows の Skills パスセパレーターマッチング（#868、@stmoonar に感謝）
- WSL ヘルパー関数の条件付きコンパイル

#### UI 修正

- ツールバーの高さクリッピングによる AppSwitcher の遮蔽を修正
- 新バージョンがある場合、緑のチェックマークではなく更新バッジを表示
- セッションマネージャーボタンを Claude/Codex アプリでのみ表示
- SQL インポート/エクスポートカードのダークモードスタイルを統一（#1067、@SaladDay に感謝）

#### その他の修正

- セッションマネージャーのハードコードされた中国語文字列を i18n キーに置換
- Skill ドキュメント URL のブランチとパスを修正（#977、@yovinchen に感謝）
- OpenCode install.sh インストールパス検出の補完（#988、@zhu-jl18 に感謝）
- Skill ZIP シンボリックリンク解決の修正（#1040、@yovinchen に感謝）
- MCP フォームに OpenCode チェックボックスを追加（#1026、@yovinchen に感謝）
- useProvidersQuery の自動インポート副作用を削除

### パフォーマンス最適化

- セッションパネルの並列ディレクトリスキャン + ヘッドテール JSONL 読み取りで、セッションリスト読み込み速度を大幅向上
- Tauri ローカル IPC の不要な query cache を削除し、メモリ使用量を削減

### ドキュメント

- スポンサー更新: SSSAiCode、Crazyrouter、AICoding、Right Code、MiniMax
- ユーザーマニュアルを追加（#979、@yovinchen に感謝）

### 注意事項

- **OpenClaw は新しくサポートされたアプリです**: 関連機能を使用するには、先に OpenClaw CLI をインストールする必要があります。
- **⚠️ 共通設定スニペット機能は削除されました**: プロバイダー切り替えが部分キーフィールドマージ（API キー、エンドポイント、モデルなどのみ置換）に変更されたため、ユーザーのその他の設定は自動的に保持され、共通設定スニペットは不要になりました。移行の詳細は上記「アーキテクチャ改善」セクションを参照してください。
- **自動インポートは手動に変更されました**: 起動時に外部設定を自動インポートしなくなりました。必要に応じて「現在の設定をインポート」を手動でクリックしてください。
- **OMO と OMO Slim は相互排他**: 同時に一つだけ有効にできます。切り替え時にもう一方は自動的に無効になります。
- **バックアップ機能はデフォルトで有効**: ランタイム中に1時間ごとに自動バックアップします。バックアップパネルでポリシーを調整できます。

### 特別な感謝

以下のコントリビューターの皆様、このリリースへの貢献に感謝します！

@TinsFox @keithyt06 @kv-chiu @SaladDay @jnorthrup @JIA-ss @clx20000410 @ThendCN @yovinchen @zhu-jl18 @myjustify @funnytime75 @PeanutSplash @Jassy930 @stmoonar

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から適切なバージョンをダウンロードしてください。

#### システム要件

| システム | 最小バージョン                   | アーキテクチャ                      |
| -------- | -------------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降                  | x64                                 |
| macOS    | macOS 10.15 (Catalina) 以降      | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                         | x64                                 |

#### Windows

| ファイル                                 | 説明                                                 |
| ---------------------------------------- | ---------------------------------------------------- |
| `CC-Switch-v3.11.0-Windows.msi`          | **推奨** - MSI インストーラー、自動更新対応          |
| `CC-Switch-v3.11.0-Windows-Portable.zip` | ポータブル版、解凍して実行、レジストリ書き込みなし   |

#### macOS

| ファイル                         | 説明                                                              |
| -------------------------------- | ----------------------------------------------------------------- |
| `CC-Switch-v3.11.0-macOS.zip`    | **推奨** - 解凍して Applications にドラッグ、Universal Binary     |
| `CC-Switch-v3.11.0-macOS.tar.gz` | Homebrew インストールと自動更新用                                 |

> **注意**: 作者が Apple Developer アカウントを持っていないため、初回起動時に「開発元を確認できません」という警告が表示される場合があります。一度閉じてから、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」をクリックすると、その後は正常に開けます。

#### Homebrew (macOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を追加して直接実行、または AUR を使用                          |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.10.0] - 2026-01-21

> OpenCode サポート、グローバルプロキシ、Claude Rectifier とマルチアプリ体験の強化

### 概要

CC Switch v3.10.0 では OpenCode サポートが追加され、4番目の管理対象 CLI アプリケーションとなりました。
また、グローバルプロキシ設定、Claude Rectifier（thinking 署名修正機能）、ヘルスチェックの強化、プロバイダー別設定など、多くの重要な機能が追加され、マルチアプリワークフローとターミナル体験が全面的に改善されました。

### ハイライト

- OpenCode サポート：プロバイダー、MCP サーバー、Skills の完全管理、初回起動時の自動インポート
- グローバルプロキシ：すべての送信ネットワークリクエストに統一プロキシを設定
- Claude Rectifier：thinking 署名修正機能、サードパーティ API との互換性向上
- ヘルスチェック強化：カスタムプロンプト設定、CLI 互換リクエスト形式
- プロバイダー別設定：プロバイダー固有の設定の永続化をサポート
- アプリ表示制御：アプリの表示/非表示を自由に設定、トレイメニューと同期
- ターミナル改善：プロバイダー専用ターミナルボタン、fnm パスサポート、クロスプラットフォーム安全起動
- WSL ツール検出：WSL 環境でのツールバージョン検出とセキュリティ強化

### 主な機能

#### OpenCode サポート（新しい4番目のアプリ）

- 完全な OpenCode プロバイダー管理：追加、編集、切り替え、削除
- MCP サーバー管理：Claude/Codex/Gemini と統一されたアーキテクチャ
- Skills サポート：OpenCode でも Skills 機能を使用可能
- 初回起動時の自動インポート：既存の OpenCode 設定を検出すると自動的にインポート
- 完全な国際化：中国語/英語/日本語サポート (#695)

#### グローバルプロキシ

- すべての送信ネットワークリクエストに統一プロキシを設定 (#596、@yovinchen に感謝)
- HTTP/HTTPS プロキシプロトコルをサポート
- 外部 API へのプロキシアクセスが必要なネットワーク環境に適用

#### Claude Rectifier（Thinking 署名修正機能）

- Claude API の thinking 署名を自動修正 (#595、@yovinchen に感謝)
- 一部のサードパーティ API ゲートウェイが返す互換性のない thinking ブロック形式を解決
- 詳細設定で有効/無効を切り替え可能

#### ヘルスチェック強化

- ストリーミングヘルスチェック用のカスタムプロンプトを設定可能 (#623、@yovinchen に感謝)
- CLI 互換リクエスト形式をサポートし、実際の使用シナリオをより良くシミュレート
- 障害検出の精度を向上

#### プロバイダー別設定

- 各プロバイダーごとに設定を個別に保存可能 (#663、@yovinchen に感謝)
- 設定の永続化：再起動後もプロバイダー固有の設定を保持
- 異なるプロバイダーに異なる設定が必要なシナリオに適用

#### アプリ表示制御

- 任意のアプリを自由に表示/非表示（Gemini はデフォルトで非表示）
- トレイメニューは表示設定と自動的に同期
- 非表示のアプリはメインインターフェースとトレイメニューに表示されない

#### Takeover コンパクトモード

- 3つ以上の表示アプリがある場合、自動的にコンパクトレイアウトを使用
- マルチアプリシナリオでのスペース利用を最適化

#### ターミナル改善

- プロバイダー専用ターミナルボタン：ワンクリックでターミナルで現在のプロバイダーを使用 (#564、@kkkman22 に感謝)
- `fnm` パスサポート：fnm で管理された Node.js パスを自動認識
- クロスプラットフォーム安全起動：Windows/macOS/Linux のターミナル起動ロジックを改善

#### WSL ツール検出

- WSL 環境でツールバージョンを検出 (#627、@yovinchen に感謝)
- コマンドインジェクションリスクを防ぐためのセキュリティ強化を追加

#### Skills プリセット強化

- `baoyu-skills` プリセットリポジトリを追加
- 不足しているデフォルトリポジトリを自動補完し、すぐに使える状態を確保

### 体験の改善

- キーボードショートカット：`ESC` を押してパネルをすばやく戻る/閉じる (#670、@xxk8 に感謝)
- プロキシログの簡素化：より明確で読みやすい出力 (#585、@yovinchen に感謝)
- 価格エディター UX：統一された `FullScreenPanel` スタイル
- 詳細設定レイアウト：Rectifier セクションを Failover の下に移動し、論理的な流れを改善
- OpenRouter 互換モード：デフォルトで無効、UI トグルを非表示（煩雑さを軽減）

### バグ修正

#### プロキシとフェイルオーバー

- 自動フェイルオーバーが有効な場合、すぐに P1 に切り替え（次のリクエストを待たずに）

#### プロバイダー管理

- 保存後にプロバイダー編集ダイアログを再度開いたときにデータが古い問題を修正 (#654、@YangYongAn に感謝)
- プリセット切り替え時に baseUrl と apiKey の状態がリセットされない問題を修正
- エンドポイント自動選択状態が永続化されない問題を修正 (#611、@yovinchen に感謝)
- アイコンカラーが設定されていない場合、デフォルトカラーを自動適用

#### ディープリンク

- マルチエンドポイントインポートをサポート (#597、@yovinchen に感謝)
- `GEMINI_BASE_URL` より `GOOGLE_GEMINI_BASE_URL` を優先

#### MCP

- WSL ターゲットパスの `cmd /c` ラッパーをスキップ (#592、@cxyfer に感謝)

#### 使用量テンプレート

- 変数ヒントを追加、検証の問題を修正 (#628、@YangYongAn に感謝)
- プロバイダー間での設定漏洩を防止
- 使用量ブロックのオフセットがアクションボタンの幅に自動適応 (#613、@yovinchen に感謝)

#### Gemini

- タイムアウトパラメータを Gemini CLI 形式に変換 (#580、@cxyfer に感謝)

#### UI

- `FullScreenPanel` での Select ドロップダウンのレンダリング問題を修正

### 注意事項

- **OpenCode は新しくサポートされたアプリです**：関連機能を使用するには、まず OpenCode CLI をインストールする必要があります。
- **グローバルプロキシはすべての送信リクエストに影響します**：使用量クエリ、ヘルスチェックなどのネットワーク操作を含みます。
- **Rectifier は実験的機能です**：問題が発生した場合は、詳細設定で無効にできます。

### 特別な感謝

@yovinchen @YangYongAn @cxyfer @xxk8 @kkkman22 @Shuimo03 の皆様、このリリースへの貢献に感謝します！
@libukai 様、エレガントなフェイルオーバー関連 UI のデザインに感謝します！

### ダウンロードとインストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から適切なバージョンをダウンロードしてください。

#### システム要件

| システム | 最小バージョン                   | アーキテクチャ                      |
| -------- | -------------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降                  | x64                                 |
| macOS    | macOS 10.15 (Catalina) 以降      | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                         | x64                                 |

#### Windows

| ファイル                                 | 説明                                                 |
| ---------------------------------------- | ---------------------------------------------------- |
| `CC-Switch-v3.10.0-Windows.msi`          | **推奨** - MSI インストーラー、自動更新対応          |
| `CC-Switch-v3.10.0-Windows-Portable.zip` | ポータブル版、解凍して実行、レジストリ書き込みなし   |

#### macOS

| ファイル                         | 説明                                                              |
| -------------------------------- | ----------------------------------------------------------------- |
| `CC-Switch-v3.10.0-macOS.zip`    | **推奨** - 解凍して Applications にドラッグ、Universal Binary     |
| `CC-Switch-v3.10.0-macOS.tar.gz` | Homebrew インストールと自動更新用                                 |

> **注意**：作者が Apple Developer アカウントを持っていないため、初回起動時に「開発元を確認できません」という警告が表示される場合があります。一度閉じてから、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」をクリックすると、その後は正常に開けます。

#### Homebrew (macOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

更新：

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                       |
| --------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb` |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`  |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を追加して直接実行、または AUR を使用                          |
| その他のディストリビューション / 不明   | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`              |

---

## [3.9.0] - 2026-01-07

> ローカル API プロキシ、自動フェイルオーバー、Universal Provider、多アプリ対応の強化

### 概要

CC Switch v3.9.0 は v3.9 ベータ（`3.9.0-1`、`3.9.0-2`、`3.9.0-3`）の安定版です。
ローカル API プロキシ（アプリ別テイクオーバー対応）、自動フェイルオーバー、Universal Provider を追加し、Claude Code / Codex / Gemini CLI の安定性と操作性を大きく改善しました。

### ハイライト

- ローカル API プロキシ：Claude Code / Codex / Gemini CLI を統一的にプロキシ
- 自動フェイルオーバー：サーキットブレーカーとアプリ別のフェイルオーバーキュー
- Universal Provider：1つの設定を複数アプリへ同期（NewAPI などのゲートウェイ向け）
- Skills の改善：マルチアプリ対応、SSOT + React Query による管理の統一
- 共通設定スニペット：エディタ内容または現在のプロバイダから抽出
- MCP インポート：インストール済みアプリから MCP servers を取り込み
- 使用量の改善：自動更新、キャッシュ指標、タイムゾーン修正
- Linux パッケージ：RPM / Flatpak の成果物を追加

### 主要機能

#### ローカル API プロキシ（Local API Proxy）

- ローカルで高性能な HTTP プロキシサーバーを起動（Axum ベース）
- Claude Code / Codex / Gemini CLI の API リクエストを統一的に扱う
- アプリ別テイクオーバー：アプリごとにプロキシ経由にするかを個別に切り替え可能
- Live 設定テイクオーバー：有効化時に CLI の live 設定をバックアップし、ローカルプロキシへリダイレクト
- 監視：リクエストログと使用量統計でデバッグとコスト把握を支援
- エラーリクエストのログ：失敗したプロキシリクエストも詳細に記録してデバッグを容易に（#401、@yovinchen に感謝）

#### 自動フェイルオーバー（Auto Failover / サーキットブレーカー）

- 障害を検知して保護（サーキットブレーカー）を自動で発動
- 現在のプロバイダが不調な場合、バックアッププロバイダへ自動切り替え
- アプリごとに独立したフェイルオーバーキューとヘルス状態を管理
- フェイルオーバーを無効化している場合、タイムアウト/リトライ関連の設定は通常フローに影響しません

#### Skills 管理

- Claude Code と Codex の Skills をマルチアプリで利用可能にし、旧レイアウトからの移行もよりスムーズに（#365、#378、@yovinchen に感謝）
- SSOT + React Query による Skills 管理の統一で、状態の一貫性と更新挙動を改善
- Discovery の体験と性能を改善：
  - スキャン時に隠しディレクトリをスキップ
  - Discoverable skills に長寿命キャッシュを適用して高速化
  - ローディング表示の改善と、インポート/更新などの操作導線を整理
  - Skills リポジトリのブランチ設定を修正（#505、@kjasn に感謝）

#### Universal Provider

- 複数アプリで共有できるプロバイダ設定を追加（Claude/Codex/Gemini へ同期）（#348、@Calcium-Ion に感謝）
- NewAPI のような複数プロトコル対応の API ゲートウェイを想定
- 1つのプロバイダ内でアプリ別にデフォルトモデルを割り当て可能

#### 共通設定スニペット（Claude/Codex/Gemini）

- 「共通設定スニペット」を保持し、有効化したプロバイダへマージ/追記
- 新しい抽出フロー：
  - エディタの現在内容から抽出（編集している内容）
  - エディタ内容がない場合は、現在アクティブなプロバイダから抽出
- Codex の抽出はより安全：
  - `model_provider`、`model`、および `model_providers` テーブル全体など、プロバイダ固有の設定を除去
  - `[mcp_servers.*]` 配下の `base_url` は保持し、MCP 設定を壊しにくくしています

#### MCP 管理

- インストール済みアプリから MCP servers をインポート
- 安定性向上：対象 CLI が未インストールなら同期をスキップし、無効な Codex `config.toml` も適切に扱います（#461、@majiayu000 に感謝）
- Windows 互換性：MCP エクスポート時の npx/npm 呼び出しを `cmd /c` でラップ

#### 使用量と価格データ

- 使用量/価格の改善：自動更新、キャッシュ指標、タイムゾーン修正、内蔵価格テーブル更新（#508、@yovinchen に感謝）
- DeepLink 対応：deeplink から使用量クエリ設定をインポート（#400、@qyinter に感謝）
- 使用量統計からモデル情報を抽出（#455、@yovinchen に感謝）
- 使用量クエリ資格情報はプロバイダ設定へフォールバック可能（#360、@Sirhexs に感謝）

### 使い勝手の改善

- プロバイダ検索フィルター（名前で素早く検索）（#435、@TinsFox に感謝）
- プロバイダのアイコン色：アイコンに任意の色を設定して見分けやすく（#385、@yovinchen に感謝）
- ショートカット：`Cmd/Ctrl + ,` で設定を開く（#436、@TinsFox に感謝）
- Claude Code の初回確認ダイアログをスキップ可能（任意）
- トースト通知のクローズボタン：切り替え通知と成功通知を閉じられるように（#350、@ForteScarlet に感謝）
- 更新バッジをクリックすると About タブへ移動
- 設定ページのタブスタイル改善（#342、@wenyuanw に感謝）
- アプリ/ビュー切り替えのフェードとパネル終了アニメーション
- プロキシテイクオーバー中はエメラルド系テーマを適用して状態を分かりやすく
- ダークモードの視認性改善
- FullScreenPanel のウィンドウドラッグ領域を改善（#525、@zerob13 に感謝）

### プラットフォーム別メモ

#### Windows

- バージョンチェック時にターミナルが表示されないよう改善
- ウィンドウ最小サイズのデフォルトを調整
- 起動時の黒画面を避けるため、システムタイトルバー方式を採用
- 古い WebView 向けに `crypto.randomUUID()` のフォールバックを追加

#### macOS

- 自動起動で `.app` バンドルパスを使用し、ターミナル表示を回避（#462、@majiayu000 に感謝）
- トレイとヘッダー周りの体験を改善

### パッケージ

- Linux：RPM と Flatpak のパッケージングを追加し、リリース成果物の生成に対応

### 注意事項

- セキュリティ強化：JavaScript 実行器と使用量スクリプト実行に関するセキュリティ問題を修正（#151、@luojiyin1987 に感謝）。
- SQL インポートは CC Switch がエクスポートしたバックアップのみに制限されます（安全性のため）。
- プロキシのテイクオーバーは CLI の live 設定を変更します。CC Switch はリダイレクト前に live 設定をバックアップします。元に戻す場合はテイクオーバー無効化/プロキシ停止を行い、必要に応じてバックアップから復元してください。

### 特別な謝辞

@xunyu @deijing @su-fen の皆様のサポートと貢献に特別な感謝を申し上げます。皆様なしではこのリリースは実現しませんでした！

### ダウンロード & インストール

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から該当するバージョンをダウンロードしてください。

#### システム要件

| システム | 最低バージョン                | アーキテクチャ                      |
| -------- | ----------------------------- | ----------------------------------- |
| Windows  | Windows 10 以降               | x64                                 |
| macOS    | macOS 10.15 (Catalina) 以降   | Intel (x64) / Apple Silicon (arm64) |
| Linux    | 下表参照                      | x64                                 |

#### Windows

| ファイル                                | 説明                                         |
| --------------------------------------- | -------------------------------------------- |
| `CC-Switch-v3.9.0-Windows.msi`          | **推奨** - MSI インストーラー、自動更新対応  |
| `CC-Switch-v3.9.0-Windows-Portable.zip` | ポータブル版、インストール不要               |

#### macOS

| ファイル                        | 説明                                                              |
| ------------------------------- | ----------------------------------------------------------------- |
| `CC-Switch-v3.9.0-macOS.zip`    | **推奨** - 解凍して Applications へドラッグ、Universal Binary     |
| `CC-Switch-v3.9.0-macOS.tar.gz` | Homebrew インストールおよび自動更新用                             |

> **注意**: 作者が Apple Developer アカウントを持っていないため、初回起動時に「開発元が未確認」という警告が表示される場合があります。アプリを閉じてから、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」をクリックすると、正常に開けるようになります。

#### Homebrew (MacOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

アップデート:

```bash
brew upgrade --cask cc-switch
```

#### Linux

| ディストリビューション                  | 推奨形式    | インストール方法                                                               |
| --------------------------------------- | ----------- | ------------------------------------------------------------------------------ |
| Ubuntu / Debian / Linux Mint / Pop!\_OS | `.deb`      | `sudo dpkg -i CC-Switch-*.deb` または `sudo apt install ./CC-Switch-*.deb`     |
| Fedora / RHEL / CentOS / Rocky Linux    | `.rpm`      | `sudo rpm -i CC-Switch-*.rpm` または `sudo dnf install ./CC-Switch-*.rpm`      |
| openSUSE                                | `.rpm`      | `sudo zypper install ./CC-Switch-*.rpm`                                        |
| Arch Linux / Manjaro                    | `.AppImage` | 実行権限を付与して直接実行、または AUR を使用                                  |
| その他 / 不明                           | `.AppImage` | `chmod +x CC-Switch-*.AppImage && ./CC-Switch-*.AppImage`                      |
| サンドボックスで実行したい場合          | `.flatpak`  | `flatpak install CC-Switch-*.flatpak`                                          |

---

## [3.8.0] - 2025-11-28

> 永続化アーキテクチャを刷新し、クラウド同期の土台を構築

### 概要

CC Switch v3.8.0 はデータ永続化レイヤーと UI を大幅に作り替え、今後のクラウド同期やローカルプロキシ機能に向けた基盤を整えたメジャーアップデートです。

### 主要アップデート

#### 永続化アーキテクチャの刷新

単一の JSON 保存から、階層化された SQLite + JSON の二層構造へ移行。

**アーキテクチャ変更**:

```
v3.7.x (旧)                       v3.8.0 (新)
┌─────────────────┐              ┌─────────────────────────────────┐
│  config.json    │              │  SQLite (同期対象データ)         │
│  ┌───────────┐  │              │  ├─ providers     プロバイダ設定 │
│  │ providers │  │              │  ├─ mcp_servers   MCP サーバー   │
│  │ mcp       │  │     ──>      │  ├─ prompts       プロンプト     │
│  │ prompts   │  │              │  ├─ skills        Skills         │
│  │ settings  │  │              │  └─ settings      汎用設定       │
│  └───────────┘  │              ├─────────────────────────────────┤
└─────────────────┘              │  JSON (デバイス固有データ)        │
                                 │  └─ settings.json ローカル設定    │
                                 │     ├─ ウィンドウ位置            │
                                 │     ├─ パスの上書き              │
                                 │     └─ 現在のプロバイダ ID        │
                                 └─────────────────────────────────┘
```

**二層構造の設計**:

| レイヤー | ストレージ | データ種別                          | 同期戦略         |
| -------- | ---------- | ----------------------------------- | ---------------- |
| クラウド | SQLite     | Providers, MCP, Prompts, Skills     | 将来同期対象     |
| デバイス | JSON       | ウィンドウ状態、ローカルパス         | ローカル保持     |

**実装ポイント**:

- **スキーマバージョン管理**: DB 構造のマイグレーションに対応
- **SQL インポート/エクスポート**: `backup.rs` が SQL ダンプをサポート
- **トランザクション対応**: SQLite ネイティブで整合性を確保
- **自動マイグレーション**: 初回起動で `config.json` から自動移行

**モジュール分割**:

```
database/
├── mod.rs              Database 構造体と初期化
├── schema.rs           テーブル定義とスキーマ移行
├── backup.rs           SQL インポート/エクスポートとスナップショット
├── migration.rs        JSON → SQLite 変換エンジン
└── dao/                DAO レイヤー
    ├── providers.rs    プロバイダ CRUD
    ├── mcp.rs          MCP CRUD
    ├── prompts.rs      プロンプト CRUD
    ├── skills.rs       Skills CRUD
    └── settings.rs     設定 Key-Value 保存
```

#### 新しいユーザーインターフェース

よりモダンな見た目と操作感に再設計。

- レイアウト全面刷新、コンポーネントスタイルを統一
- トランジションを滑らかにし、視覚的階層を最適化
- メインビューのオーバースクロールバウンスを無効化
- ブラウザ互換性向上のため Tailwind CSS を v4→v3.4 にダウングレード

#### 日語化

UI が日本語に対応し、国際化が 3 言語（中/英/日）へ拡大。

### 新機能

#### Skills 递帰スキャン

Skills 管理がリポジトリを再帰的に走査し、ネストされた `SKILL.md` を自動検出。

- 複数階層のディレクトリに対応
- すべての `SKILL.md` を自動発見
- パスをキーにした重複排除で同名スキルを許容

#### プロバイダアイコン設定

プリセットがデフォルトアイコンを持ち、複製してもアイコンを保持。カスタム色も設定可能。

#### フォームバリデーション強化

必須項目にリアルタイム検証と分かりやすいエラーメッセージを追加し、トースト通知を統一。

#### 自動起動

Windows/macOS/Linux で自動起動をサポート。

- 設定画面からワンクリックで ON/OFF
- Registry / LaunchAgent / XDG autostart を使用

#### 新プロバイダプリセット

- **MiniMax** - 公式パートナー

### バグ修正

#### 重要修正

**カスタムエンドポイント消失**

- 原因: SQLite の `INSERT OR REPLACE` が内部で `DELETE + INSERT` を実行し、外部キーのカスケード削除が発生
- 対応: 既存プロバイダ更新を `UPDATE` に変更

**Gemini 設定**

- カスタム環境変数が `.env` に正しく書き込まれない問題を修正
- 認証設定が他ファイルに誤って書き込まれる問題を修正

**プロバイダ検証**

- 現在プロバイダ ID が欠落している場合のバリデーションエラーを修正
- 複製時にアイコンフィールドが失われる問題を修正

#### プラットフォーム互換性

**Linux**

- WebKitGTK の DMA-BUF 描画問題を解消
- ユーザーの `.desktop` カスタマイズを保持

#### その他修正

- アプリ切り替え時の不要な使用量クエリを削減
- DMXAPI プリセットの誤ったトークンフィールドを修正
- Deeplink コンポーネントの欠損翻訳キーを補完
- 使用量スクリプトテンプレート初期化を修正

### 技術的改善

#### アーキテクチャ再編

**Provider Service のモジュール化**:

```
services/provider/
├── mod.rs          追加/更新/削除/切替/検証の中核
├── live.rs         ライブ設定ファイル操作
├── gemini_auth.rs  Gemini 認証タイプ検出
├── endpoints.rs    カスタムエンドポイント管理
└── usage.rs        使用量スクリプト実行
```

**Deeplink のモジュール化**:

```
deeplink/
├── mod.rs       エクスポート
├── parser.rs    URL パース
├── provider.rs  プロバイダ取り込み
├── mcp.rs       MCP 取り込み
├── prompt.rs    プロンプト取り込み
├── skill.rs     Skills 取り込み
└── utils.rs     ユーティリティ
```

#### コード品質

- レガシーな JSON 時代のインポート/エクスポート死蔵コードを削除
- 使われていない MCP 型を削除し、エラーハンドリングを統一
- テストを SQLite バックエンドに移行し、MSW ハンドラを最新 API に合わせて更新

### 技術統計

```
全体変更:
- コミット: 51
- 変更ファイル: 207
- 追加: +17,297 行
- 削除: -6,870 行
- 純増: +10,427 行

コミット種別:
- fix: 25
- refactor: 11
- feat: 9
- test: 1
- other: 5

変更箇所:
- フロントエンド: 112 files
- Rust バックエンド: 63 files
- テスト: 20 files
- i18n: 3 files
```

### マイグレーションガイド

#### v3.7.x からのアップグレード

**自動マイグレーション**（初回起動時）:

1. `config.json` の存在を検出
2. 全データをトランザクションで SQLite に移行
3. デバイス設定を `settings.json` へ移行
4. 移行成功の通知を表示

**データ保護**:

- 元の `config.json` は保持（削除しない）
- 失敗時はエラーダイアログを表示し、`config.json` を温存
- Dry-run モードで検証可能

### ダウンロード & インストール

#### システム要件

- **Windows**: Windows 10+
- **macOS**: macOS 10.15 (Catalina)+
- **Linux**: Ubuntu 22.04+ / Debian 11+ / Fedora 34+

#### ダウンロード

[Releases](https://github.com/farion1231/cc-switch/releases/latest) から入手:

- **Windows**: `CC-Switch-v3.8.0-Windows.msi` または `-Portable.zip`
- **macOS**: `CC-Switch-v3.8.0-macOS.tar.gz` または `.zip`
- **Linux**: `CC-Switch-v3.8.0-Linux.AppImage` または `.deb`

#### Homebrew (macOS)

```bash
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

アップデート:

```bash
brew upgrade --cask cc-switch
```

### 謝辞

#### コントリビューター

- [@YoVinchen](https://github.com/YoVinchen) - UI とデータベースリファクタ
- [@farion1231](https://github.com/farion1231) - バグ修正と機能拡張
- コミュニティの皆さん - テストとフィードバック

#### スポンサー

**Zhipu AI** - GLM CODING PLAN スポンサー  
[10% オフリンク](https://z.ai/subscribe?ic=8JVLJQFSKB)

**PackyCode** - API リレーサービスパートナー  
[登録時に「cc-switch」で 10% オフ](https://www.packyapi.com/register?aff=cc-switch)

**ShandianShuo** - ローカルファースト音声入力  
[Mac/Windows 無料ダウンロード](https://shandianshuo.cn)

**MiniMax** - MiniMax M2 CODING PLAN スポンサー  
[ブラックフライデーセール中、$2 から](https://platform.minimax.io/subscribe/coding-plan)

### フィードバック & サポート

- **Issue**: [GitHub Issues](https://github.com/farion1231/cc-switch/issues)
- **Discussions**: [GitHub Discussions](https://github.com/farion1231/cc-switch/discussions)
- **ドキュメント**: [README](https://github.com/farion1231/cc-switch/blob/main/README_JA.md)
- **更新履歴**: [CHANGELOG.md](https://github.com/farion1231/cc-switch/blob/main/CHANGELOG.md)

### 今後のロードマップ

**v3.9.0 予告（予定）**:

- ローカルプロキシ機能

続報にご期待ください！

**Happy Coding!**
