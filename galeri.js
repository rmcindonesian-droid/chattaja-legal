/* Galeri tampilan + rincian aplikasi Kenzozara.
   Gambar contoh fiktif umum per bahasa (bukan data pribadi), layout aplikasi asli.
   Ketuk gambar = besar, geser/panah = pindah, tombol Rincian = keterangan APK. */
(function(){
var LANGS=["id","en","es","pt","de","fr","ar","hi","ja","ko","zh","ru"];
function lang(){
  var q=new URLSearchParams(location.search).get("lang");
  if(q&&LANGS.indexOf(q)>-1)return q;
  var ls=navigator.languages||[navigator.language||"en"];
  for(var i=0;i<ls.length;i++){var c=(ls[i]||"").slice(0,2).toLowerCase();if(LANGS.indexOf(c)>-1)return c;}
  return "en";
}
var L=lang(), rtl=L==="ar";
var UI={
 view:["Lihat tampilan","View screenshots","Ver pantallas","Ver telas","Screenshots ansehen","Voir les écrans","عرض اللقطات","स्क्रीनशॉट देखो","スクリーンショット","스크린샷 보기","查看截图","Смотреть скриншоты"],
 detail:["Rincian","Details","Detalles","Detalhes","Details","Détails","التفاصيل","विवरण","詳細","상세 정보","详情","Подробнее"],
 close:["Tutup","Close","Cerrar","Fechar","Schließen","Fermer","إغلاق","बंद करो","閉じる","닫기","关闭","Закрыть"],
 prev:["Sebelumnya","Previous","Anterior","Anterior","Zurück","Précédent","السابق","पिछला","前へ","이전","上一张","Назад"],
 next:["Berikutnya","Next","Siguiente","Seguinte","Weiter","Suivant","التالي","अगला","次へ","다음","下一张","Вперёд"],
 tap:["Ketuk gambar untuk memperbesar, geser untuk pindah","Tap an image to enlarge, swipe to move","Toca para ampliar, desliza para moverte","Toque para ampliar, deslize para mover","Tippen zum Vergrößern, wischen zum Blättern","Touche pour agrandir, glisse pour naviguer","اضغط للتكبير واسحب للتنقل","बड़ा करने के लिए दबाओ, सरकाओ","タップで拡大、スワイプで移動","눌러서 확대, 밀어서 이동","点按放大，滑动切换","Нажми, чтобы увеличить, листай свайпом"],
 features:["Fitur","Features","Funciones","Recursos","Funktionen","Fonctionnalités","المزايا","विशेषताएँ","機能","기능","功能","Возможности"],
 size:["Ukuran APK","APK size","Tamaño APK","Tamanho do APK","APK-Größe","Taille de l'APK","حجم APK","APK आकार","APKサイズ","APK 크기","APK 大小","Размер APK"],
 android:["Android minimum","Minimum Android","Android mínimo","Android mínimo","Mindest-Android","Android minimum","الحد الأدنى لأندرويد","न्यूनतम Android","対応Android","최소 Android","最低安卓版本","Минимальный Android"],
 version:["Versi","Version","Versión","Versão","Version","Version","الإصدار","संस्करण","バージョン","버전","版本","Версия"],
 languages:["Bahasa","Languages","Idiomas","Idiomas","Sprachen","Langues","اللغات","भाषाएँ","言語","언어","语言","Языки"],
 ads:["Iklan / Premium","Ads / Premium","Anuncios / Premium","Anúncios / Premium","Werbung / Premium","Publicité / Premium","الإعلانات / Premium","विज्ञापन / Premium","広告 / Premium","광고 / Premium","广告 / Premium","Реклама / Premium"],
 perms:["Izin","Permissions","Permisos","Permissões","Berechtigungen","Autorisations","الأذونات","अनुमतियाँ","権限","권한","权限","Разрешения"],
 offline:["Offline","Offline","Sin conexión","Offline","Offline","Hors ligne","بدون إنترنت","ऑफ़लाइन","オフライン","오프라인","离线","Офлайн"],
 update:["Update","Updates","Actualizaciones","Atualizações","Updates","Mises à jour","التحديثات","अपडेट","アップデート","업데이트","更新","Обновления"],
 compare:["Perbandingan jujur","Honest comparison","Comparación honesta","Comparação honesta","Ehrlicher Vergleich","Comparaison honnête","مقارنة صادقة","ईमानदार तुलना","正直な比較","솔직한 비교","如实对比","Честное сравнение"],
 lang12:["12 bahasa mengikuti bahasa HP","12 languages following your phone","12 idiomas según tu teléfono","12 idiomas conforme o telemóvel","12 Sprachen wie dein Handy","12 langues selon ton téléphone","12 لغة تتبع هاتفك","फ़ोन के अनुसार 12 भाषाएँ","スマホに合わせた12言語","휴대폰 언어에 맞춘 12개 언어","跟随手机的 12 种语言","12 языков по языку телефона"],
 upd:["1 ketuk di dalam aplikasi, data tetap utuh","One tap inside the app, data stays intact","Un toque dentro de la app, datos intactos","Um toque dentro do app, dados intactos","Ein Tipp in der App, Daten bleiben erhalten","Un toucher dans l'appli, données intactes","ضغطة واحدة داخل التطبيق والبيانات سليمة","ऐप में एक टैप, डेटा सुरक्षित","アプリ内でワンタップ、データそのまま","앱 안에서 한 번 눌러 업데이트, 데이터 유지","应用内一键更新，数据保留","Одно касание в приложении, данные целы"]
};
function t(k){return UI[k][LANGS.indexOf(L)];}
var APPS={
 chattaja:{name:"Chattaja",ver:"2.19",size:"22,5 MB",shots:["chattaja-pembaruan","chattaja-panggilan"],
  feat:["Chat pribadi & grup, pesan suara 2 menit, telepon & video call, status, saluran, komunitas, Tanya AI","Private & group chat, 2-minute voice notes, voice & video calls, status, channels, communities, Ask AI","Chat privado y grupal, notas de voz de 2 min, llamadas y videollamadas, estados, canales, comunidades, IA","Chat privado e em grupo, áudios de 2 min, chamadas e videochamadas, status, canais, comunidades, IA","Privat- & Gruppenchat, 2-Min-Sprachnachrichten, Anrufe & Video, Status, Kanäle, Communitys, KI","Discussions privées et de groupe, vocaux de 2 min, appels audio/vidéo, statuts, chaînes, communautés, IA","محادثات خاصة وجماعية، رسائل صوتية دقيقتين، مكالمات صوت وفيديو، حالة، قنوات، مجتمعات، ذكاء اصطناعي","निजी व ग्रुप चैट, 2 मिनट वॉइस नोट, कॉल व वीडियो कॉल, स्टेटस, चैनल, समुदाय, AI","個人・グループチャット、2分ボイス、音声・ビデオ通話、ステータス、チャンネル、コミュニティ、AI","개인·그룹 채팅, 2분 음성메시지, 음성·영상통화, 상태, 채널, 커뮤니티, AI","私聊与群聊、2分钟语音、语音与视频通话、状态、频道、社区、AI","Личные и групповые чаты, голосовые на 2 мин, звонки и видео, статусы, каналы, сообщества, ИИ"],
  ads:["Gratis. Premium Pengguna Rp9.900/bulan (promo pertama Rp4.900)","Free. User Premium Rp9,900/month (first promo Rp4,900)","Gratis. Premium Rp9.900/mes (primera promo Rp4.900)","Grátis. Premium Rp9.900/mês (primeira promo Rp4.900)","Kostenlos. Premium Rp9.900/Monat (erste Promo Rp4.900)","Gratuit. Premium 9 900 Rp/mois (1re promo 4 900 Rp)","مجاني. Premium ‏9,900 روبية/شهر (أول عرض 4,900)","मुफ़्त। Premium Rp9.900/माह (पहला ऑफ़र Rp4.900)","無料。Premium月額Rp9,900（初回Rp4,900）","무료. Premium 월 Rp9,900(첫 프로모션 Rp4,900)","免费。Premium 每月 Rp9,900（首月 Rp4,900）","Бесплатно. Premium Rp9.900/мес (первая акция Rp4.900)"],
  perms:["Internet, kontak, mikrofon, kamera, lokasi, notifikasi, media — hanya saat dipakai","Internet, contacts, microphone, camera, location, notifications, media — only when used","Internet, contactos, micrófono, cámara, ubicación, notificaciones, multimedia — solo al usarlos","Internet, contatos, microfone, câmera, localização, notificações, mídia — só ao usar","Internet, Kontakte, Mikrofon, Kamera, Standort, Benachrichtigungen, Medien — nur bei Nutzung","Internet, contacts, micro, caméra, localisation, notifications, médias — uniquement à l'usage","الإنترنت وجهات الاتصال والميكروفون والكاميرا والموقع والإشعارات والوسائط — عند الاستخدام فقط","इंटरनेट, संपर्क, माइक, कैमरा, लोकेशन, नोटिफ़िकेशन, मीडिया — सिर्फ़ उपयोग पर","インターネット、連絡先、マイク、カメラ、位置、通知、メディア（使用時のみ）","인터넷, 연락처, 마이크, 카메라, 위치, 알림, 미디어 — 사용 시에만","网络、联系人、麦克风、相机、位置、通知、媒体——仅在使用时","Интернет, контакты, микрофон, камера, геолокация, уведомления, медиа — только при использовании"],
  off:["Chat & panggilan butuh internet","Chat & calls need internet","Chat y llamadas necesitan internet","Chat e chamadas precisam de internet","Chat & Anrufe brauchen Internet","Discussions et appels : internet requis","المحادثة والمكالمات تحتاج إنترنت","चैट व कॉल के लिए इंटरनेट चाहिए","チャットと通話はネット必須","채팅·통화는 인터넷 필요","聊天与通话需要网络","Чату и звонкам нужен интернет"],
  cmp:["Lebih ringan dari aplikasi chat besar dan username-nya permanen, tapi jaringan penggunanya masih jauh lebih kecil — temanmu mungkin belum di sini","Lighter than big chat apps with a permanent username, but its user network is still much smaller — your friends may not be here yet","Más ligera que las grandes apps de chat, con usuario permanente, pero su red aún es mucho menor","Mais leve que os grandes apps de chat, com usuário permanente, mas a rede ainda é bem menor","Leichter als große Chat-Apps, mit festem Nutzernamen, aber das Netzwerk ist noch viel kleiner","Plus légère que les grandes applis de discussion, pseudo permanent, mais réseau encore bien plus petit","أخف من تطبيقات المحادثة الكبيرة واسم مستخدم دائم، لكن شبكة المستخدمين ما زالت أصغر بكثير","बड़े चैट ऐप्स से हल्का और स्थायी यूज़रनेम, पर उपयोगकर्ता नेटवर्क अभी बहुत छोटा है","大手チャットより軽くユーザー名は固定。ただし利用者ネットワークはまだずっと小さい","대형 채팅 앱보다 가볍고 아이디가 고정되지만, 사용자 네트워크는 아직 훨씬 작음","比大型聊天应用更轻，用户名固定，但用户网络还小得多","Легче больших мессенджеров, имя пользователя постоянное, но сеть пользователей пока намного меньше"]},
 chatvara:{name:"Chatvara",ver:"0.1.25",size:"29,5 MB",shots:["chat-contoh","chatvara-toko","chatvara-peta"],
  feat:["Chat + toko + peta sekitar: katalog, pesanan, statistik toko, toko terdekat, telepon & video call","Chat + shop + nearby map: catalog, orders, shop stats, nearest shops, voice & video calls","Chat + tienda + mapa cercano: catálogo, pedidos, estadísticas, tiendas cercanas, llamadas","Chat + loja + mapa próximo: catálogo, pedidos, estatísticas, lojas próximas, chamadas","Chat + Shop + Umgebungskarte: Katalog, Bestellungen, Shop-Statistik, nächste Shops, Anrufe","Discussion + boutique + carte à proximité : catalogue, commandes, stats, boutiques proches, appels","محادثة + متجر + خريطة قريبة: كتالوج وطلبات وإحصاءات وأقرب المتاجر ومكالمات","चैट + दुकान + आस-पास का नक्शा: कैटलॉग, ऑर्डर, दुकान आँकड़े, नज़दीकी दुकानें, कॉल","チャット＋お店＋近くの地図：カタログ、注文、お店統計、最寄り店舗、通話","채팅+상점+주변 지도: 카탈로그, 주문, 상점 통계, 가까운 상점, 통화","聊天+商店+附近地图：目录、订单、商店统计、附近商店、通话","Чат + магазин + карта рядом: каталог, заказы, статистика, ближайшие магазины, звонки"],
  ads:["Gratis. Premium Pengguna Rp9.900/bulan, Penjual Rp19.900/bulan (promo pertama separuh harga)","Free. User Premium Rp9,900/month, Seller Rp19,900/month (first promo half price)","Gratis. Premium usuario Rp9.900/mes, vendedor Rp19.900/mes (primera promo mitad)","Grátis. Premium usuário Rp9.900/mês, vendedor Rp19.900/mês (primeira promo metade)","Kostenlos. Nutzer-Premium Rp9.900/Monat, Verkäufer Rp19.900/Monat (erste Promo halber Preis)","Gratuit. Premium utilisateur 9 900 Rp/mois, vendeur 19 900 Rp/mois (1re promo moitié prix)","مجاني. Premium للمستخدم 9,900/شهر وللبائع 19,900/شهر (أول عرض نصف السعر)","मुफ़्त। उपयोगकर्ता Premium Rp9.900/माह, विक्रेता Rp19.900/माह (पहला ऑफ़र आधा)","無料。ユーザーPremium月額Rp9,900、販売者Rp19,900（初回半額）","무료. 사용자 Premium 월 Rp9,900, 판매자 Rp19,900(첫 프로모션 반값)","免费。用户 Premium 每月 Rp9,900，卖家 Rp19,900（首月半价）","Бесплатно. Premium пользователя Rp9.900/мес, продавца Rp19.900/мес (первая акция −50%)"],
  perms:["Internet, kontak, mikrofon, kamera, lokasi, notifikasi, media — hanya saat dipakai","Internet, contacts, microphone, camera, location, notifications, media — only when used","Internet, contactos, micrófono, cámara, ubicación, notificaciones, multimedia — solo al usarlos","Internet, contatos, microfone, câmera, localização, notificações, mídia — só ao usar","Internet, Kontakte, Mikrofon, Kamera, Standort, Benachrichtigungen, Medien — nur bei Nutzung","Internet, contacts, micro, caméra, localisation, notifications, médias — uniquement à l'usage","الإنترنت وجهات الاتصال والميكروفون والكاميرا والموقع والإشعارات والوسائط — عند الاستخدام فقط","इंटरनेट, संपर्क, माइक, कैमरा, लोकेशन, नोटिफ़िकेशन, मीडिया — सिर्फ़ उपयोग पर","インターネット、連絡先、マイク、カメラ、位置、通知、メディア（使用時のみ）","인터넷, 연락처, 마이크, 카메라, 위치, 알림, 미디어 — 사용 시에만","网络、联系人、麦克风、相机、位置、通知、媒体——仅在使用时","Интернет, контакты, микрофон, камера, геолокация, уведомления, медиа — только при использовании"],
  off:["Chat, toko & peta butuh internet","Chat, shop & map need internet","Chat, tienda y mapa necesitan internet","Chat, loja e mapa precisam de internet","Chat, Shop & Karte brauchen Internet","Discussion, boutique et carte : internet requis","المحادثة والمتجر والخريطة تحتاج إنترنت","चैट, दुकान व नक्शे के लिए इंटरनेट चाहिए","チャット・お店・地図はネット必須","채팅·상점·지도는 인터넷 필요","聊天、商店与地图需要网络","Чату, магазину и карте нужен интернет"],
  cmp:["Chat dan jualan satu aplikasi, toko tampil per negara. Jujur: pembayaran toko saat ini langsung ke penjual, belum dilindungi penahanan dana — periksa tokonya dulu","Chat and selling in one app, shops shown per country. Honestly: shop payment currently goes straight to the seller, not yet escrow-protected — check the shop first","Chat y ventas en una app, tiendas por país. Honestamente: el pago va directo al vendedor, aún sin protección de fondos","Chat e vendas num app, lojas por país. Honestamente: o pagamento vai direto ao vendedor, ainda sem proteção","Chat und Verkaufen in einer App, Shops je Land. Ehrlich: Zahlung geht aktuell direkt an den Verkäufer, noch kein Treuhandschutz","Discussion et vente dans une appli, boutiques par pays. Honnêtement : le paiement va directement au vendeur, pas encore protégé","محادثة وبيع في تطبيق واحد ومتاجر حسب البلد. بصراحة: الدفع حاليًا مباشرة للبائع دون حماية حجز الأموال بعد","चैट और बिक्री एक ऐप में, दुकानें देश अनुसार। ईमानदारी से: भुगतान अभी सीधे विक्रेता को जाता है, एस्क्रो सुरक्षा अभी नहीं","チャットと販売がひとつ、お店は国別。正直に言うと支払いは現在販売者へ直接で、資金保護はまだ","채팅과 판매가 한 앱에, 상점은 국가별. 솔직히 결제는 현재 판매자에게 직접 가며 에스크로 보호는 아직 없음","聊天与销售一体，商店按国家展示。如实说：目前付款直达卖家，尚无资金托管保护","Чат и продажи в одном приложении, магазины по странам. Честно: оплата пока напрямую продавцу, без эскроу-защиты"]},
 qr:{name:"QR Barcode",ver:"1.13",size:"370 KB",shots:["qr-pindai","qr-buat"],
  feat:["Pindai QR & barcode, buat QR tautan/WiFi/kontak/katalog toko, hasil pindai tidak dibuka otomatis","Scan QR & barcodes, create link/WiFi/contact/shop-catalog QR, results never open automatically","Escanea QR y códigos, crea QR de enlaces/WiFi/contactos/catálogo, nada se abre solo","Leia QR e códigos, crie QR de links/WiFi/contatos/catálogo, nada abre sozinho","QR & Barcodes scannen, QR für Links/WLAN/Kontakte/Shop-Katalog erstellen, nichts öffnet automatisch","Scanner QR et codes-barres, créer des QR liens/WiFi/contacts/catalogue, rien ne s'ouvre tout seul","مسح QR والباركود وإنشاء QR للروابط والواي فاي وجهات الاتصال وكتالوج المتجر، لا شيء يفتح تلقائيًا","QR व बारकोड स्कैन, लिंक/WiFi/संपर्क/दुकान कैटलॉग QR बनाओ, कुछ भी अपने आप नहीं खुलता","QR・バーコードスキャン、リンク/WiFi/連絡先/お店カタログQR作成、自動で開かない","QR·바코드 스캔, 링크/WiFi/연락처/상점 카탈로그 QR 만들기, 자동 실행 없음","扫描二维码与条码，创建链接/WiFi/联系人/商店目录二维码，不会自动打开","Сканирование QR и штрихкодов, создание QR ссылок/WiFi/контактов/каталога, ничего не открывается само"],
  ads:["Gratis dengan iklan sesudah simpan. Premium hilangkan iklan Rp9.900/bulan","Free with an ad after saving. Premium removes ads, Rp9,900/month","Gratis con anuncio al guardar. Premium quita anuncios, Rp9.900/mes","Grátis com anúncio ao guardar. Premium remove anúncios, Rp9.900/mês","Kostenlos mit Werbung nach dem Speichern. Premium ohne Werbung Rp9.900/Monat","Gratuit avec pub après enregistrement. Premium sans pub 9 900 Rp/mois","مجاني مع إعلان بعد الحفظ. Premium يزيل الإعلانات 9,900/شهر","सहेजने पर विज्ञापन के साथ मुफ़्त। Premium विज्ञापन हटाता है Rp9.900/माह","保存後の広告付きで無料。Premiumで広告なし月額Rp9,900","저장 후 광고와 함께 무료. Premium 광고 제거 월 Rp9,900","免费，保存后有广告。Premium 去广告每月 Rp9,900","Бесплатно с рекламой после сохранения. Premium убирает рекламу Rp9.900/мес"],
  perms:["Kamera untuk pindai, internet untuk iklan/update","Camera to scan, internet for ads/updates","Cámara para escanear, internet para anuncios/actualizaciones","Câmera para ler, internet para anúncios/atualizações","Kamera zum Scannen, Internet für Werbung/Updates","Caméra pour scanner, internet pour pub/mises à jour","الكاميرا للمسح والإنترنت للإعلانات والتحديثات","स्कैन के लिए कैमरा, विज्ञापन/अपडेट के लिए इंटरनेट","スキャン用カメラ、広告・更新用ネット","스캔용 카메라, 광고·업데이트용 인터넷","扫描用相机，广告/更新用网络","Камера для сканирования, интернет для рекламы/обновлений"],
  off:["Pindai & buat QR jalan offline","Scanning & creating QR work offline","Escanear y crear QR funciona sin conexión","Ler e criar QR funciona offline","Scannen & Erstellen geht offline","Scanner et créer fonctionnent hors ligne","المسح والإنشاء يعملان دون إنترنت","स्कैन व बनाना ऑफ़लाइन चलता है","スキャンと作成はオフラインOK","스캔·만들기 오프라인 가능","扫描与创建可离线","Сканирование и создание работают офлайн"],
  cmp:["Jauh lebih kecil dari aplikasi QR umum (370 KB) dan tidak membuka hasil pindai otomatis, tapi fiturnya fokus — bukan pemindai dokumen lengkap","Far smaller than typical QR apps (370 KB) and never auto-opens scan results, but focused — not a full document scanner","Mucho más pequeña que las apps QR típicas (370 KB) y no abre resultados sola, pero es enfocada","Muito menor que apps QR típicos (370 KB) e não abre resultados sozinho, mas é focado","Weit kleiner als übliche QR-Apps (370 KB), öffnet Ergebnisse nie automatisch, aber fokussiert","Bien plus petite que les applis QR habituelles (370 Ko), n'ouvre jamais les résultats seule, mais ciblée","أصغر بكثير من تطبيقات QR المعتادة (370 كيلوبايت) ولا يفتح النتائج تلقائيًا، لكنه مركّز","आम QR ऐप्स से बहुत छोटा (370 KB), परिणाम अपने आप नहीं खोलता, पर केंद्रित है","一般的なQRアプリよりずっと小さく（370KB）結果を自動で開かない。ただし機能は絞られている","일반 QR 앱보다 훨씬 작고(370KB) 결과를 자동 실행하지 않지만 기능은 집중형","比常见二维码应用小得多（370KB），不会自动打开结果，但功能专注","Намного меньше обычных QR-приложений (370 КБ) и не открывает результаты сам, но функционал узкий"]},
 stiker:{name:"Pembuat Stiker",ver:"1.9",size:"77 KB",shots:["stiker-editor","stiker-paket"],
  feat:["Bikin stiker teks/foto/lucu/toko, paket siap dibagikan, tanpa watermark","Make text/photo/funny/shop stickers, share-ready packs, no watermark","Crea stickers de texto/foto/divertidos/tienda, paquetes listos, sin marca de agua","Crie stickers de texto/foto/engraçados/loja, pacotes prontos, sem marca de água","Text-/Foto-/Spaß-/Shop-Sticker erstellen, teilbare Pakete, kein Wasserzeichen","Créer des stickers texte/photo/drôles/boutique, packs prêts à partager, sans filigrane","اصنع ملصقات نص وصورة ومرحة ومتجر، حزم جاهزة للمشاركة دون علامة مائية","टेक्स्ट/फ़ोटो/मज़ेदार/दुकान स्टिकर बनाओ, साझा-योग्य पैक, बिना वॉटरमार्क","文字・写真・おもしろ・お店ステッカー作成、共有パック、透かしなし","텍스트·사진·재미·상점 스티커 만들기, 공유 팩, 워터마크 없음","制作文字/照片/搞笑/商店贴纸，可分享贴纸包，无水印","Стикеры из текста/фото/смешные/для магазина, готовые наборы, без водяного знака"],
  ads:["Gratis dengan iklan sesudah simpan. Premium hilangkan iklan Rp9.900/bulan","Free with an ad after saving. Premium removes ads, Rp9,900/month","Gratis con anuncio al guardar. Premium quita anuncios, Rp9.900/mes","Grátis com anúncio ao guardar. Premium remove anúncios, Rp9.900/mês","Kostenlos mit Werbung nach dem Speichern. Premium ohne Werbung Rp9.900/Monat","Gratuit avec pub après enregistrement. Premium sans pub 9 900 Rp/mois","مجاني مع إعلان بعد الحفظ. Premium يزيل الإعلانات 9,900/شهر","सहेजने पर विज्ञापन के साथ मुफ़्त। Premium विज्ञापन हटाता है Rp9.900/माह","保存後の広告付きで無料。Premiumで広告なし月額Rp9,900","저장 후 광고와 함께 무료. Premium 광고 제거 월 Rp9,900","免费，保存后有广告。Premium 去广告每月 Rp9,900","Бесплатно с рекламой после сохранения. Premium убирает рекламу Rp9.900/мес"],
  perms:["Foto/galeri untuk bahan stiker, internet untuk iklan/update","Photos/gallery for sticker material, internet for ads/updates","Fotos/galería para stickers, internet para anuncios","Fotos/galeria para stickers, internet para anúncios","Fotos/Galerie für Sticker, Internet für Werbung/Updates","Photos/galerie pour les stickers, internet pour la pub","الصور والمعرض لمواد الملصقات والإنترنت للإعلانات","स्टिकर सामग्री के लिए फ़ोटो/गैलरी, विज्ञापन के लिए इंटरनेट","ステッカー素材の写真、広告・更新用ネット","스티커 재료용 사진, 광고·업데이트용 인터넷","贴纸素材照片，广告/更新网络","Фото для стикеров, интернет для рекламы/обновлений"],
  off:["Bikin stiker jalan offline","Making stickers works offline","Crear stickers funciona sin conexión","Criar stickers funciona offline","Sticker erstellen geht offline","Créer des stickers hors ligne","صنع الملصقات يعمل دون إنترنت","स्टिकर बनाना ऑफ़लाइन चलता है","ステッカー作成はオフラインOK","스티커 만들기 오프라인 가능","制作贴纸可离线","Создание стикеров работает офлайн"],
  cmp:["Sangat kecil (77 KB) dan tanpa watermark, tapi template-nya belum sebanyak aplikasi stiker besar","Tiny (77 KB) with no watermark, but fewer templates than big sticker apps","Muy pequeña (77 KB) y sin marca de agua, pero con menos plantillas que las grandes","Muito pequena (77 KB) e sem marca de água, mas com menos modelos que os grandes","Winzig (77 KB), kein Wasserzeichen, aber weniger Vorlagen als große Sticker-Apps","Minuscule (77 Ko), sans filigrane, mais moins de modèles que les grandes applis","صغير جدًا (77 كيلوبايت) دون علامة مائية، لكن قوالبه أقل من التطبيقات الكبيرة","बहुत छोटा (77 KB), बिना वॉटरमार्क, पर बड़े ऐप्स से कम टेम्पलेट","とても小さく（77KB）透かしなし。ただしテンプレは大手より少ない","아주 작고(77KB) 워터마크 없지만 템플릿은 대형 앱보다 적음","非常小（77KB）且无水印，但模板比大型贴纸应用少","Очень маленькое (77 КБ) и без водяного знака, но шаблонов меньше, чем у больших приложений"]},
 editor:{name:"Editor Foto",ver:"1.8",size:"253 KB",shots:["editor-foto"],
  feat:["Filter, atur warna, potong, teks, stiker, bingkai","Filters, color adjustment, crop, text, stickers, frames","Filtros, color, recorte, texto, stickers, marcos","Filtros, cor, corte, texto, stickers, molduras","Filter, Farbe, Zuschnitt, Text, Sticker, Rahmen","Filtres, couleur, recadrage, texte, stickers, cadres","فلاتر وتعديل ألوان وقص ونص وملصقات وإطارات","फ़िल्टर, रंग, क्रॉप, टेक्स्ट, स्टिकर, फ़्रेम","フィルター、色調整、切り抜き、文字、ステッカー、フレーム","필터, 색상 조정, 자르기, 텍스트, 스티커, 프레임","滤镜、调色、裁剪、文字、贴纸、边框","Фильтры, цвет, обрезка, текст, стикеры, рамки"],
  ads:["Gratis dengan iklan sesudah simpan. Premium hilangkan iklan Rp9.900/bulan","Free with an ad after saving. Premium removes ads, Rp9,900/month","Gratis con anuncio al guardar. Premium quita anuncios, Rp9.900/mes","Grátis com anúncio ao guardar. Premium remove anúncios, Rp9.900/mês","Kostenlos mit Werbung nach dem Speichern. Premium ohne Werbung Rp9.900/Monat","Gratuit avec pub après enregistrement. Premium sans pub 9 900 Rp/mois","مجاني مع إعلان بعد الحفظ. Premium يزيل الإعلانات 9,900/شهر","सहेजने पर विज्ञापन के साथ मुफ़्त। Premium विज्ञापन हटाता है Rp9.900/माह","保存後の広告付きで無料。Premiumで広告なし月額Rp9,900","저장 후 광고와 함께 무료. Premium 광고 제거 월 Rp9,900","免费，保存后有广告。Premium 去广告每月 Rp9,900","Бесплатно с рекламой после сохранения. Premium убирает рекламу Rp9.900/мес"],
  perms:["Foto/galeri untuk diedit, internet untuk iklan/update","Photos/gallery to edit, internet for ads/updates","Fotos/galería para editar, internet para anuncios","Fotos/galeria para editar, internet para anúncios","Fotos/Galerie zum Bearbeiten, Internet für Werbung/Updates","Photos/galerie à éditer, internet pour la pub","الصور والمعرض للتحرير والإنترنت للإعلانات","संपादन के लिए फ़ोटो/गैलरी, विज्ञापन के लिए इंटरनेट","編集用写真、広告・更新用ネット","편집용 사진, 광고·업데이트용 인터넷","待编辑照片，广告/更新网络","Фото для редактирования, интернет для рекламы/обновлений"],
  off:["Edit foto jalan offline","Photo editing works offline","Editar fotos funciona sin conexión","Editar fotos funciona offline","Foto bearbeiten geht offline","Éditer des photos hors ligne","تحرير الصور يعمل دون إنترنت","फ़ोटो संपादन ऑफ़लाइन चलता है","写真編集はオフラインOK","사진 편집 오프라인 가능","编辑照片可离线","Редактирование фото работает офлайн"],
  cmp:["Ringan (253 KB) buat edit cepat di HP lama, tapi bukan editor profesional berlapis-lapis","Light (253 KB) for quick edits on old phones, but not a layered pro editor","Ligera (253 KB) para editar rápido en móviles viejos, pero no es un editor profesional por capas","Leve (253 KB) para editar rápido em telemóveis antigos, mas não é editor profissional em camadas","Leicht (253 KB) für schnelle Edits auf alten Handys, aber kein Profi-Editor mit Ebenen","Légère (253 Ko) pour retoucher vite sur vieux téléphones, mais pas un éditeur pro à calques","خفيف (253 كيلوبايت) لتحرير سريع على الهواتف القديمة، لكنه ليس محررًا احترافيًا بالطبقات","हल्का (253 KB) पुराने फ़ोन पर तेज़ संपादन के लिए, पर लेयर वाला प्रो एडिटर नहीं","軽量（253KB）で古いスマホでも速い。ただしレイヤー式プロ編集ではない","가벼워서(253KB) 구형폰에서도 빠르지만 레이어 전문 편집기는 아님","轻量（253KB），旧手机也能快速编辑，但不是专业图层编辑器","Лёгкое (253 КБ) для быстрой правки на старых телефонах, но не профессиональный редактор со слоями"]}
};
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function shotSrc(app,i){return "img/galeri/"+APPS[app].shots[i]+"-"+L+".webp";}
var css=document.createElement("style");
css.textContent=
".galeri-strip{display:flex;gap:12px;overflow-x:auto;max-width:100%;padding:10px 2px 6px;scrollbar-width:none;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}"+
".galeri-strip figure{margin:0;flex:0 0 auto;scroll-snap-align:start;text-align:center}"+
".galeri-strip img{width:132px;height:auto;aspect-ratio:9/16;object-fit:cover;object-position:top;border-radius:18px;box-shadow:0 10px 26px rgba(8,83,164,.22);cursor:zoom-in;display:block}"+
".galeri-aksi{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}.galeri-aksi .btn{flex:1 1 140px;text-align:center;padding:12px 14px;border:0;cursor:pointer;font:inherit;font-weight:700}"+
".galeri-catatan{color:#5b7186;font-size:.92rem;margin:6px 2px 0}"+
".lb{position:fixed;inset:0;z-index:99;background:rgba(6,18,36,.94);display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:18px}"+
".lb.buka{display:flex}.lb img{max-width:min(94vw,520px);max-height:76vh;border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.5);touch-action:pan-y}"+
".lb-bar{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;align-items:center;color:#fff;font-weight:700;max-width:100%}"+
".lb button{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:10px 18px;font-weight:700;cursor:pointer;font-size:15px}"+
".lb button:hover{background:rgba(255,255,255,.28)}"+
".rincian{position:fixed;inset:0;z-index:98;background:rgba(6,18,36,.72);display:none;align-items:flex-end;justify-content:center}"+
".rincian.buka{display:flex}.rincian-kotak{background:#fff;max-width:680px;width:100%;max-height:88vh;overflow:auto;border-radius:26px 26px 0 0;padding:26px 24px 34px}"+
"@media(min-width:760px){.rincian{align-items:center}.rincian-kotak{border-radius:26px}}"+
".rincian-kotak h2{margin:0 0 4px;font-size:26px}.rincian-kotak table{width:100%;border-collapse:collapse;margin-top:14px}"+
".rincian-kotak th{text-align:start;color:#0853a4;padding:10px 12px 10px 0;vertical-align:top;width:34%;border-bottom:1px solid #e6eef7}"+
".rincian-kotak td{padding:10px 0;color:#33475c;line-height:1.55;border-bottom:1px solid #e6eef7}"+
".rincian-tutup{float:inline-end}";
document.head.appendChild(css);
var lb=document.createElement("div");lb.className="lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");
lb.innerHTML='<img alt=""><div class="lb-bar"><button type="button" data-lb="prev"></button><span data-lb="pos"></span><button type="button" data-lb="next"></button><button type="button" data-lb="close"></button></div>';
document.body.appendChild(lb);
var rin=document.createElement("div");rin.className="rincian";rin.setAttribute("role","dialog");rin.setAttribute("aria-modal","true");
rin.innerHTML='<div class="rincian-kotak"></div>';document.body.appendChild(rin);
var curApp=null,curIdx=0;
function showLb(app,i){
  curApp=app;curIdx=(i+APPS[app].shots.length)%APPS[app].shots.length;
  var img=lb.querySelector("img");img.src=shotSrc(app,curIdx);img.alt=APPS[app].name;
  lb.querySelector('[data-lb="pos"]').textContent=APPS[app].name+" · "+(curIdx+1)+"/"+APPS[app].shots.length;
  lb.querySelector('[data-lb="prev"]').textContent="‹ "+t("prev");
  lb.querySelector('[data-lb="next"]').textContent=t("next")+" ›";
  lb.querySelector('[data-lb="close"]').textContent="✕ "+t("close");
  lb.classList.add("buka");document.body.style.overflow="hidden";
}
function hideLb(){lb.classList.remove("buka");document.body.style.overflow="";}
lb.addEventListener("click",function(e){
  var b=e.target.closest("button");
  if(b){var a=b.getAttribute("data-lb");if(a==="close")hideLb();else showLb(curApp,curIdx+(a==="next"?1:-1));}
  else if(e.target===lb)hideLb();
});
var tx=null;
lb.addEventListener("touchstart",function(e){tx=e.touches[0].clientX;},{passive:true});
lb.addEventListener("touchend",function(e){
  if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;
  if(Math.abs(dx)>45)showLb(curApp,curIdx+(dx<0?1:-1));
},{passive:true});
function showDetail(app){
  var a=APPS[app],i=LANGS.indexOf(L);
  var rows=[
    [t("features"),a.feat[i]],[t("version"),a.ver],[t("size"),a.size],
    [t("android"),"Android 8+"],[t("languages"),t("lang12")],
    [t("ads"),a.ads[i]],[t("perms"),a.perms[i]],[t("offline"),a.off[i]],
    [t("update"),t("upd")],[t("compare"),a.cmp[i]]
  ];
  rin.querySelector(".rincian-kotak").innerHTML=
    '<button type="button" class="btn alt rincian-tutup" data-rin="close">✕ '+esc(t("close"))+'</button>'+
    "<h2>"+esc(a.name)+" "+esc(a.ver)+"</h2>"+
    "<table>"+rows.map(function(r){return "<tr><th>"+esc(r[0])+"</th><td>"+esc(r[1])+"</td></tr>";}).join("")+"</table>";
  rin.classList.add("buka");document.body.style.overflow="hidden";
}
function hideDetail(){rin.classList.remove("buka");document.body.style.overflow="";}
rin.addEventListener("click",function(e){
  if(e.target===rin||e.target.closest('[data-rin="close"]'))hideDetail();
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){hideLb();hideDetail();}
  if(lb.classList.contains("buka")){
    if(e.key==="ArrowRight")showLb(curApp,curIdx+1);
    if(e.key==="ArrowLeft")showLb(curApp,curIdx-1);
  }
});
document.querySelectorAll("[data-galeri]").forEach(function(el){
  var app=el.getAttribute("data-galeri");if(!APPS[app])return;
  var strip=document.createElement("div");strip.className="galeri-strip";
  APPS[app].shots.forEach(function(_,i){
    var fig=document.createElement("figure");
    var img=document.createElement("img");
    img.src=shotSrc(app,i);img.alt=APPS[app].name+" — "+t("view")+" "+(i+1);
    img.loading="lazy";img.width=720;img.height=1280;
    img.addEventListener("click",function(){showLb(app,i);});
    fig.appendChild(img);strip.appendChild(fig);
  });
  var note=document.createElement("p");note.className="galeri-catatan";note.textContent=t("tap");
  var aksi=document.createElement("div");aksi.className="galeri-aksi";
  var b1=document.createElement("button");b1.type="button";b1.className="btn alt";b1.textContent=t("view");
  b1.addEventListener("click",function(){showLb(app,0);});
  var b2=document.createElement("button");b2.type="button";b2.className="btn";b2.textContent=t("detail")+" "+APPS[app].name;
  b2.addEventListener("click",function(){showDetail(app);});
  aksi.appendChild(b1);aksi.appendChild(b2);
  el.appendChild(strip);el.appendChild(note);el.appendChild(aksi);
});
/* gambar kartu/hero lama -> contoh fiktif bahasa pengunjung, bisa diketuk */
document.querySelectorAll("img[data-shot]").forEach(function(img){
  var parts=img.getAttribute("data-shot").split(":");
  var app=parts[0],i=parseInt(parts[1]||"0",10);
  if(!APPS[app])return;
  img.src=shotSrc(app,i);img.style.cursor="zoom-in";
  img.addEventListener("click",function(){showLb(app,i);});
});
})();
