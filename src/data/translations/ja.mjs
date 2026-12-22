export default {
  meta: {
    sitePrivacy: {
      title: "ウェブサイトのプライバシーポリシー | iRana Labs",
      description:
        "iranalabs.comが訪問者のデータをどのように扱うか、任意のGoogle Analytics Cookieと、選択を変更する方法について説明します。",
    },
    privacy: {
      title: "プライバシーポリシー - iRana Cams | iRana Labs",
      description:
        "iRana Camsがカメラの情報、パスワード、スナップショット、録画、iCloud同期をどのように扱うか、そして選べる設定について説明します。",
    },
    support: {
      title: "サポート - iRana Cams | iRana Labs",
      description:
        "iRana Camsのヘルプ：接続、ONVIF、RTSP再生、設定の問題を解決する方法と、サポートへの連絡先。",
    },
    lens: {
      title: "iRana Lens - iRana Cams用のローカルカメラ | iRana Labs",
      description:
        "iRana LensでiPhoneやiPadをローカルネットワーク上のカメラに。6桁のコードでiRana Camsに追加して、すぐに映像を見られます。",
    },
    lensPrivacy: {
      title: "プライバシーポリシー - iRana Lens | iRana Labs",
      description:
        "iRana Lensがカメラ映像、任意の音声、配信パスワード、ローカルネットワークをどのように扱うかを説明します。",
    },
    lensSupport: {
      title: "サポート - iRana Lens | iRana Labs",
      description:
        "iRana Lensの設定とよくある問題の解決：iRana Camsへの追加、ほかのONVIF・RTSPアプリとの接続、サポートへの連絡先。",
    },
    desk: {
      title: "iRana Desk - リモートデスクトップ | iRana Labs",
      description:
        "iRana DeskでiPhoneやiPadからMacを操作。自宅でも、Tailscaleを使って外出先でも。LinuxやWindowsのVNCサーバにも対応。アカウント不要。",
    },
    deskPrivacy: {
      title: "プライバシーポリシー - iRana Desk | iRana Labs",
      description:
        "iRana Deskが保存したコンピュータ、パスワード、画面の画像、クリップボード、ローカルネットワーク、任意の利用状況データをどう扱うかを説明します。",
    },
    deskSupport: {
      title: "サポート - iRana Desk | iRana Labs",
      description:
        "iRana Deskの設定：Macで画面共有をオンにする、Tailscaleでどこからでも接続する、Linuxやほかのコンピュータで使う方法。",
    },
    quotePrivacy: {
      title: "プライバシーポリシー - iRana Quote | iRana Labs",
      description:
        "iRana Quoteが顧客、請求書と見積書、連絡先、写真、バックアップ、任意の利用状況データをどのように扱うかを説明します。",
    },
    quoteSupport: {
      title: "サポート - iRana Quote | iRana Labs",
      description:
        "iRana Quoteのヘルプ：最初の請求書、見積書、支払い、署名、バックアップ、新しいiPhoneへの移行。",
    },
    idphotoPrivacy: {
      title: "プライバシーポリシー - iRana ID Photo | iRana Labs",
      description:
        "iRana ID Photoのデータの扱い：デバイスに残る写真、カメラ、Google ML Kit、匿名の利用状況データについて説明します。",
    },
    idphotoSupport: {
      title: "サポート - iRana ID Photo | iRana Labs",
      description:
        "iRana ID Photoのヘルプ：最初のパスポート・ビザ・証明写真の作り方、チェック、補正、正しいサイズでの印刷。",
    },
  },
  lens: {
    catalog: {
      kicker: "iPhoneとiPad用のカメラコンパニオン",
      title: "iRana Lens",
      description:
        "iPhoneやiPadを、iRana Cams用のローカルネットワーク上のライブカメラにできます。6桁のコードで追加するだけ。入力するものはありません。",
      meta: "ローカルネットワークカメラ",
      camsLink: "使っていないiPhoneやiPadはありませんか？{lens}でカメラにできます。",
    },
    page: {
      eyebrow: "iPhoneとiPad用のカメラコンパニオン",
      title: ["配信の前に、", "映像を確認。"],
      lead:
        "iPhoneやiPadを、iRana Cams用のローカルネットワーク上のライブカメラにできます。iRana Camsで追加し、6桁のコードを見比べてAllowをタップすると、配信が始まります。",
      downloadBadgeAlt: "App StoreでiRana Lensをダウンロード",
      socialImageAlt: "iRana Lens：iPhoneやiPadをiRana Cams用のライブカメラに。",
      appIconAlt: "iRana Lensのアプリアイコン",
      supportLink: "ヘルプを見る",
      privacyLink: "プライバシーポリシーを読む",
      appDetailsLabel: "アプリの詳細",
      pills: ["iOS/iPadOS 17以降", "iPhoneとiPad", "iRana Camsに対応"],
      exploreProduct: "iRana Lensを見る",
      platformTabsLabel: "スクリーンショットのプラットフォームを選択",
      featuresEyebrow: "アプリでできること",
      featuresHeading: "準備ができたら、すぐ使えるカメラコンパニオン。",
      featuresLead:
        "LensはWi-Fi経由でiRana Camsと連携します。アカウントも、開発者が運用するクラウド中継も必要ありません。",
      features: [
        {
          title: "コードで追加",
          text: "同じWi-Fiネットワーク上のiRana CamsにLensが表示されます。両方の画面に同じ6桁のコードが出ていることを確認して、Allowをタップします。アドレスやパスワードの入力は不要です。",
        },
        {
          title: "標準のONVIFとRTSP",
          text: "簡単な設定をすれば、対応するカメラアプリ、NVR、VLCでもLensを使えます。",
        },
        {
          title: "配信の設定を選べる",
          text: "メインとサブのプロファイルで、H.264またはH.265、解像度、フレームレートを設定できます。変更はすぐに反映されます。モノラルAAC音声は任意で、初期設定ではオフです。",
        },
        {
          title: "自動で再開",
          text: "Wi-Fiが切れても、復帰するとLensは配信を再開します。カメラとマイクも中断のあとに復旧します。",
        },
        {
          title: "自分好みに",
          text: "Lensにはデバイスの名前が付き、変更もできます。ライトまたはダークの外観とアクセントカラーを選んだり、Lensを開いたらすぐ配信を始めたりできます。",
        },
        {
          title: "管理はデバイスの中で",
          text: "アカウントは不要です。配信パスワードはデバイスのキーチェーンに保存され、映像はローカルネットワーク上の視聴者に送られます。",
        },
      ],
      platforms: [
        {
          eyebrow: "iPhoneで",
          heading: "ポケットの中のライブカメラ。",
          lead: "iPhoneでカメラのライブ映像を確認できます。iRana Camsを一度許可すれば、ローカルネットワークで配信が始まります。",
        },
        {
          eyebrow: "iPadで",
          heading: "カメラをもっと大きな画面で。",
          lead: "iPadを専用カメラとして使い、ローカルのWi-Fi経由でiRana Camsに配信できます。",
        },
      ],
      artNote: "これらのスクリーンショットのカメラ映像はサンプルです。",
      connectEyebrow: "2つの見方",
      connectHeading: "標準的なIPカメラとして使えます。",
      connectLead:
        "LensはONVIFとRTSPで配信するので、ほかのIPカメラと並べて使えます。視聴中は、カメラ側のデバイスでLensを開いたままにしてください。",
      connectCams: {
        title: "iRana Cams：手間なし",
        text: "同じWi-Fiネットワーク上のiRana CamsにLensが表示されます。6桁のコードを見比べてAllowをタップすると、配信が始まります。入力するものはありません。",
      },
      connectOther: {
        title: "ほかのアプリやNVR：少しだけ設定",
        text: "Lensで配信を始めてから、対応するアプリやNVRに、Lensに表示されるONVIFまたはRTSPのアドレス、ユーザ名、パスワードでカメラを追加します。",
        linkText: "設定方法を見る",
      },
      privacyHeading: "映像はあなたのネットワークの中に",
      privacyText:
        "映像と任意の音声は、ローカルネットワーク上の対応する視聴者に直接配信されます。Lensは開発者が運用するクラウド中継を使いません。",
      privacyCalloutLink: "iRana Lensのデータの扱いを読む",
      worksWithCams: "Lensは{cams}と連携します。",
    },
    shots: [
      ["{device}のLensが、LIVEバッジと視聴者1人の表示とともに庭の映像を配信している画面", "Wi-Fi経由でライブ映像を配信。"],
      ["{device}のLensが、6桁のコードを見比べたあとに視聴者を許可するか尋ねている画面", "数秒で追加：コードを見比べてAllowをタップ。"],
      ["{device}のLensが、カメラが追加され配信が始まったことを知らせている画面", "一度許可すれば、すぐに見られます。"],
      ["配信中の{device}のLens（ダーク外観）", "ONVIFとRTSPでほかのカメラアプリにも対応。"],
      ["{device}のLensの設定（カメラ名、配信、セキュリティ）", "シンプルな設定が、すぐに反映されます。"],
      ["{device}のLensのビデオ設定（メインとサブのストリーム）", "H.264またはH.265、最大1080p・30fps。"],
    ],
  },
  desk: {
    catalog: {
      kicker: "iPhoneとiPad用のリモートデスクトップ",
      title: "iRana Desk",
      description:
        "iPhoneやiPadからMacの画面を見て操作できます。自宅でも、Tailscaleを使ってどこからでも。アカウントなし、中継サーバなし、広告なし。Linux、Windows、そのほかのVNC対応コンピュータにも接続できます。",
      meta: "Mac用のリモートデスクトップ",
    },
    page: {
      eyebrow: "iPhoneとiPad用のリモートデスクトップ",
      title: ["あなたのMacを、", "ポケットに。"],
      lead:
        "iRana DeskはmacOSに内蔵された画面共有に接続します。iPhoneやiPadからMacの画面を見て、クリックし、入力し、テキストを双方向にコピーできます。Linux、Windows、そのほかのVNCサーバを備えたコンピュータにも接続できます。",
      downloadBadgeAlt: "App StoreでiRana Deskをダウンロード",
      socialImageAlt: "iRana Desk：あなたのMacを、ポケットに。保存したMacと近くのMacの一覧をiPhoneに表示。",
      appIconAlt: "iRana Deskのアプリアイコン",
      exploreProduct: "iRana Deskを見る",
      supportLink: "ヘルプを見る",
      privacyLink: "プライバシーポリシーを読む",
      appDetailsLabel: "アプリの詳細",
      pills: ["iOS/iPadOS 17以降", "iPhoneとiPad", "MacとVNCサーバ"],
      platformTabsLabel: "スクリーンショットのプラットフォームを選択",
      platforms: [
        {
          eyebrow: "iPhoneで",
          heading: "あなたのMacを、手のひらに。",
          lead: "iPhoneを横向きにすると画面全体を表示でき、トラックパッド、Macのキーを備えたキーボード、クリップボードが使えます。",
        },
        {
          eyebrow: "iPadで",
          heading: "Macを大きな画面で。",
          lead: "タッチ操作でも、iPadのキーボード、マウス、トラックパッドでも。ソファや外出先からMacで作業できます。",
        },
      ],
      artNote: "これらのスクリーンショットのデスクトップとコンピュータはサンプルです。",
      featuresEyebrow: "アプリでできること",
      featuresHeading: "タッチのために考え、Macのために作りました。",
      featuresLead:
        "Deskはあなたのコンピュータに直接接続します。アカウントの作成は不要で、当社のサーバを経由することもありません。",
      features: [
        {
          title: "Macのアカウントでサインイン",
          text: "Macの画面共有と同じように、Macのアカウントのユーザ名とパスワードを使います。VNCパスワードも使えます。",
        },
        {
          title: "近くのMacを見つける",
          text: "画面共有がオンのMacは、同じネットワーク上でNearbyに表示されます。そのほかのコンピュータは名前またはアドレスで追加できます。",
        },
        {
          title: "トラックパッドまたは直接タッチ",
          text: "ノートブックのトラックパッドのようにポインタを動かすことも、触れた場所をクリックすることもできます。ピンチでズーム、2本指のドラッグでスクロール、長押しで右クリック。",
        },
        {
          title: "Macのキーを備えたキーボード",
          text: "Control、Option、Shift、Commandは次のキーまで押したままになり、Esc、Tab、矢印キー、ファンクションキーもワンタップで使えます。3本指のタップでキーボードが表示されます。",
        },
        {
          title: "クリップボードを双方向で",
          text: "Macでコピーしたテキストをデバイスにペーストでき、その逆もできます。ほかのコンピュータでは、Type the clipboardが代わりに入力します。",
        },
        {
          title: "iPadのキーボードとトラックパッド",
          text: "iPadで物理キーボード、マウス、トラックパッドを使えます。ホバー、ボタン、なめらかなスクロールに対応しています。",
        },
      ],
      connectEyebrow: "2つの接続方法",
      connectHeading: "自宅でも、どこからでも。",
      connectLead:
        "Deskはあなたのコンピュータと直接通信します。画面が当社のサーバを通ることはありません。",
      connectHome: {
        title: "自宅のネットワークで",
        text: "Macで画面共有をオンにします。DeskのNearbyにMacが表示されるので、Macのアカウントでサインインします。",
      },
      connectAway: {
        title: "外出先から、Tailscaleで",
        text: "自分のデバイス用の無料のプライベートネットワーク「Tailscale」を、MacとiPhoneまたはiPadにインストールします。あとはTailscaleでの名前でMacを追加します。",
        linkText: "設定方法を見る",
      },
      privacyHeading: "画面はあなたのデバイスの間だけに",
      privacyText:
        "Deskにはアカウントも、広告も、中継サーバもありません。パスワードはデバイスのキーチェーンに保存されます。利用状況データは、オンにした場合にのみ共有されます。",
      privacyCalloutLink: "iRana Deskのデータの扱いを読む",
    },
    shots: [
      ["{device}のiRana Deskが、書類とグラフのあるMacのデスクトップを表示している画面", "画面全体を見て、操作できます。"],
      ["{device}のiRana Deskが、保存したコンピュータをそれぞれの画面のプレビュー付きで一覧表示している画面", "すべてのMacに、ワンタップで。"],
      ["{device}のiRana Deskで、Macのデスクトップ上にフローティングのセッションメニューが開いている画面", "すべての操作を1つのメニューに。"],
      ["{device}のiRana Deskが、ローカルネットワークで見つかったMacを一覧表示している画面", "Wi-Fi上のMacを見つけます。"],
      ["{device}のiRana Deskが、アカウントも中継も広告も不要だと説明している画面", "アカウントなし。中継なし。広告なし。"],
    ],
  },
};
