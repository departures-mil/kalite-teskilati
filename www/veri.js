/* Kalite Teşkilatı — makam verisi (tr / en / ar aynı sırada).
   MAKAMLAR: id, ust (bağlı olduğu makam), kol (yonetim|kalite|uretim|muhendislik|tedarik), tur (makam|kurul), ana (odak makam),
             ad, alt (kısa tanım), diger (öteki adı), ornek (örnek görevli adı), gorev[], yetki[], sinir[], iliski[{kim, m}],
             yapar[] / yapmaz[] (yalnız odak makamda), uyeler / sekreter (yalnız kurulda).
   AKIS: sevk onay akışının adımları (kim: ilgili makamlar).  ILKELER: düzenin dayandığı sekiz ilke.
   Terimler belgedeki Arapça karşılıklarla aynıdır: مستودع الموقوفات (karantina deposu), المستودع التبادلي (değişim deposu),
   فحص الجودة الأخير (son kalite kontrolü), وحدة الاختبار النهائي (nihai test birimi), مطابق / غير مطابق. */
(function (g) {
  'use strict';
  function L(tr, en, ar) { return { tr: tr, en: en, ar: ar }; }

  var MAKAMLAR = [
    {
      id: 'gm', ust: null, kol: 'yonetim', tur: 'makam', ornek: 'Kemal Aydın',
      ad: L('Genel Müdür', 'General Manager', 'المدير العام'),
      alt: L('Sorumlu müdür', 'Accountable manager', 'المدير المسؤول'),
      gorev: [
        L('Kalite politikasını belirler ve her kola gereken insanı, aleti ve zamanı sağlar.', 'Sets the quality policy and provides each function with the people, tools and time it needs.', 'يحدد سياسة الجودة ويوفر لكل قسم ما يلزمه من أفراد وأدوات ووقت.'),
        L('Dağıtım planını onaylar: hangi ürün, kime, hangi sırayla.', 'Approves the distribution plan: which product goes to whom, in what order.', 'يعتمد خطة التوزيع: أي منتج، ولمن، وبأي ترتيب.'),
        L('Kollar arasındaki anlaşmazlıkları karara bağlar.', 'Settles disputes between functions.', 'يفصل في الخلافات بين الأقسام.'),
        L('İç denetim sonuçlarını ve kalite göstergelerini düzenli olarak gözden geçirir.', 'Reviews internal audit results and quality indicators at regular intervals.', 'يراجع نتائج التدقيق الداخلي ومؤشرات الجودة بصورة دورية.')
      ],
      yetki: [
        L('Kol yöneticilerini atar ve görevden alır.', 'Appoints and removes the function managers.', 'يعيّن مديري الأقسام ويعفيهم.'),
        L('Üretimi durdurma ya da önceliği değiştirme kararını verir.', 'Decides to stop production or change priorities.', 'يقرر إيقاف الإنتاج أو تغيير الأولويات.'),
        L('Kaynak ve bütçe dağılımını belirler.', 'Allocates resources and budget.', 'يحدد توزيع الموارد والميزانية.')
      ],
      sinir: [
        L('Reddedilmiş ürünün serbest bırakılmasını emredemez; konu Uygunsuzluk Değerlendirme Kuruluna gider.', 'Cannot order the release of a rejected product; the matter goes to the Material Review Board.', 'لا يجوز له أن يأمر بالإفراج عن منتج مرفوض؛ يُحال الأمر إلى لجنة مراجعة عدم المطابقة.'),
        L('Kalite personeline, Kalite Müdürünü aşarak talimat vermez.', 'Does not instruct quality staff over the Quality Manager\'s head.', 'لا يوجّه تعليمات إلى موظفي الجودة متجاوزًا مدير الجودة.'),
        L('Kabul ölçütünü sözlü olarak değiştiremez; değişiklik Mühendislikten yazılı çıkar.', 'Cannot change acceptance criteria verbally; changes are issued in writing by Engineering.', 'لا يجوز له تغيير معايير القبول شفهيًا؛ يصدر التغيير كتابيًا عن الهندسة.')
      ],
      iliski: [
        { kim: 'km', m: L('Kalite Müdürünü doğrudan dinler; iç denetim bulguları ona aracısız ulaşır.', 'Hears the Quality Manager directly; internal audit findings reach him without intermediaries.', 'يستمع مباشرة إلى مدير الجودة؛ وتصله نتائج التدقيق الداخلي دون وسيط.') },
        { kim: 'uoy', m: L('Onay yetkilisini üretim baskısına karşı korur; yazılı itirazını kabul eder.', 'Protects the release authority from production pressure and accepts his written objections.', 'يحمي مسؤول الاعتماد من ضغط الإنتاج ويقبل اعتراضاته الكتابية.') },
        { kim: 'td', m: L('Onayladığı dağıtım planını, sevk emrine dönüştürmesi için Tedarik ve Depo Müdürüne verir.', 'Passes the approved distribution plan to the Supply and Warehouse Manager to be turned into delivery orders.', 'يسلّم خطة التوزيع المعتمدة إلى مدير التوريد والمستودعات لتحويلها إلى أوامر تسليم.') }
      ]
    },
    {
      id: 'km', ust: 'gm', kol: 'kalite', tur: 'makam', ornek: 'Selim Karaca',
      ad: L('Kalite Müdürü', 'Quality Manager', 'مدير الجودة'),
      alt: L('Bağımsız kalite kolu', 'Independent quality function', 'وظيفة الجودة المستقلة'),
      gorev: [
        L('Kalite kolunu yönetir: girdi kontrol, hat kontrolü, ürün onayı ve kalite güvence.', 'Manages the quality function: incoming inspection, in-line inspection, product release and quality assurance.', 'يدير وظيفة الجودة: فحص المواد الواردة، والفحص على الخطوط، واعتماد المنتج، وضمان الجودة.'),
        L('Ürün onay yetkisini yazılı olarak verir, kapsamını belirler ve yılda bir gözden geçirir.', 'Grants the release authorisation in writing, defines its scope and reviews it once a year.', 'يمنح صلاحية الاعتماد كتابيًا ويحدد نطاقها ويراجعها مرة كل سنة.'),
        L('Uygunsuzluk Değerlendirme Kuruluna başkanlık eder.', 'Chairs the Material Review Board.', 'يرأس لجنة مراجعة عدم المطابقة.'),
        L('Kalite göstergelerini ve denetim bulgularını Genel Müdüre raporlar.', 'Reports quality indicators and audit findings to the General Manager.', 'يرفع مؤشرات الجودة ونتائج التدقيق إلى المدير العام.'),
        L('Kalite personelinin eğitimini ve yeterliliğini sağlar.', 'Ensures the training and competence of quality staff.', 'يضمن تدريب موظفي الجودة وكفاءتهم.')
      ],
      yetki: [
        L('Onay yetkisini verir, askıya alır ve geri alır.', 'Grants, suspends and withdraws release authorisations.', 'يمنح صلاحية الاعتماد ويعلّقها ويسحبها.'),
        L('Kalite riski gördüğünde Genel Müdüre doğrudan başvurur.', 'Goes directly to the General Manager when he sees a quality risk.', 'يتوجه مباشرة إلى المدير العام عند وجود خطر على الجودة.'),
        L('Tedarikçinin onaylı listeden çıkarılmasını ister.', 'Requests the removal of a supplier from the approved list.', 'يطلب شطب مورّد من قائمة المورّدين المعتمدين.')
      ],
      sinir: [
        L('Üretim hedefinden sorumlu tutulamaz ve üretim görevi üstlenemez.', 'Cannot be held responsible for production targets and takes no production duties.', 'لا يُحمَّل مسؤولية أهداف الإنتاج ولا يتولى مهام إنتاجية.'),
        L('Onay yetkilisinin yerine sözlü onay veremez.', 'Cannot give a verbal release in place of the release authority.', 'لا يجوز له منح اعتماد شفهي بدلًا من مسؤول الاعتماد.'),
        L('Kabul ölçütünü tek başına değiştiremez; ölçüt Mühendisliğindir.', 'Cannot change acceptance criteria alone; the criteria belong to Engineering.', 'لا يغيّر معايير القبول منفردًا؛ فالمعايير من اختصاص الهندسة.')
      ],
      iliski: [
        { kim: 'um', m: L('Üretim Müdürüyle eşit düzeydedir; anlaşmazlığı aynı gün görüşür, çözülmezse Genel Müdüre götürür.', 'Is the Production Manager\'s peer; they meet the same day on a dispute and take it to the General Manager if unresolved.', 'في مستوى مدير الإنتاج نفسه؛ يبحثان الخلاف في اليوم نفسه، وإن لم يُحسم يُرفع إلى المدير العام.') },
        { kim: 'mt', m: L('Kabul ölçütleri ve şartlı kabul için Mühendislikten yazılı görüş alır.', 'Obtains Engineering\'s written opinion on acceptance criteria and concessions.', 'يحصل على رأي الهندسة الكتابي في معايير القبول والقبول المشروط.') },
        { kim: 'td', m: L('Tedarikçi değerlendirmesini Tedarik ve Depo Müdürüyle birlikte yapar.', 'Evaluates suppliers jointly with the Supply and Warehouse Manager.', 'يقيّم المورّدين بالاشتراك مع مدير التوريد والمستودعات.') }
      ]
    },
    {
      id: 'kg', ust: 'km', kol: 'kalite', tur: 'makam', ornek: 'Yusuf Demir',
      ad: L('Kalite Güvence Sorumlusu', 'Quality Assurance Officer', 'مسؤول ضمان الجودة'),
      alt: L('Denetim, kalibrasyon, kayıt', 'Audit, calibration, records', 'التدقيق والمعايرة والسجلات'),
      gorev: [
        L('İç denetim planını hazırlar ve uygular; bulguları Kalite Müdürüne ve Genel Müdüre iletir.', 'Prepares and carries out the internal audit plan; passes findings to the Quality Manager and the General Manager.', 'يعدّ خطة التدقيق الداخلي وينفذها، ويرفع النتائج إلى مدير الجودة والمدير العام.'),
        L('Prosedürleri, talimatları ve formları güncel tutar.', 'Keeps procedures, instructions and forms up to date.', 'يحافظ على تحديث الإجراءات والتعليمات والنماذج.'),
        L('Ölçü aletlerinin kalibrasyonunu takip eder; süresi geçen alet kullanılmaz.', 'Tracks the calibration of measuring equipment; overdue equipment is not used.', 'يتابع معايرة أدوات القياس؛ ولا تُستعمل أداة انتهت صلاحية معايرتها.'),
        L('Uygunsuzluk ve düzeltici faaliyet kayıtlarını tutar; karantina deposunun kaydı ve anahtarı ondadır.', 'Keeps nonconformance and corrective action records; holds the register and the key of the quarantine store.', 'يمسك سجلات عدم المطابقة والإجراءات التصحيحية؛ وبحوزته سجل مستودع الموقوفات ومفتاحه.'),
        L('Sahadan gelen şikâyet ve arıza bildirimlerini toplar, ilgili birime yönlendirir.', 'Collects complaints and failure reports from the field and routes them to the unit concerned.', 'يجمع الشكاوى وبلاغات الأعطال الواردة من الميدان ويحيلها إلى الجهة المعنية.')
      ],
      yetki: [
        L('Bütün birimlerin kayıtlarını ve çalışma alanlarını denetler.', 'Audits the records and work areas of every unit.', 'يدقق سجلات جميع الوحدات وأماكن عملها.'),
        L('Her bulgu için düzeltici faaliyet ve süre ister.', 'Requires corrective action and a deadline for each finding.', 'يطلب إجراءً تصحيحيًا ومهلة زمنية لكل ملاحظة.'),
        L('Kalibrasyonu geçmiş aleti kullanımdan çeker.', 'Withdraws equipment with overdue calibration from use.', 'يسحب من الاستعمال الأدوات المنتهية معايرتها.')
      ],
      sinir: [
        L('Denetlediği işi kendisi yürütmez; ürün onayı imzalamaz.', 'Does not perform the work he audits; does not sign product releases.', 'لا ينفذ العمل الذي يدققه ولا يوقّع اعتماد المنتجات.'),
        L('Karantinadaki parçanın akıbetine karar vermez; yalnız kaydını tutar.', 'Does not decide the disposition of quarantined parts; only keeps the record.', 'لا يقرر مصير القطع الموقوفة؛ بل يمسك سجلها فقط.'),
        L('Bulguyu pazarlıkla kapatmaz; kanıt ister.', 'Does not close a finding by negotiation; requires evidence.', 'لا يغلق الملاحظة بالتفاوض؛ بل يطلب الدليل.')
      ],
      iliski: [
        { kim: 'uoy', m: L('Onay kayıtlarını örneklemeyle denetler; onay yetkilisi ona bütün kayıtları açar.', 'Audits release records by sampling; the release authority gives him full access to the records.', 'يدقق سجلات الاعتماد بالعينات؛ ويتيح له مسؤول الاعتماد جميع السجلات.') },
        { kim: 'udk', m: L('Kurulun sekreterliğini yapar: gündemi hazırlar, kararı kayda geçirir.', 'Acts as secretary of the Board: prepares the agenda and records the decisions.', 'يتولى أمانة اللجنة: يعدّ جدول الأعمال ويدوّن القرارات.') },
        { kim: 'gm', m: L('Denetim bulgularını Kalite Müdürüyle birlikte doğrudan Genel Müdüre sunar.', 'Presents audit findings directly to the General Manager together with the Quality Manager.', 'يعرض نتائج التدقيق مباشرة على المدير العام مع مدير الجودة.') }
      ]
    },
    {
      id: 'gk', ust: 'km', kol: 'kalite', tur: 'makam', ornek: 'Ömer Şahin',
      ad: L('Girdi Kontrol Sorumlusu', 'Incoming Inspection Officer', 'مسؤول فحص المواد الواردة'),
      alt: L('Malzeme kabulü', 'Material acceptance', 'قبول المواد'),
      gorev: [
        L('Gelen malzemeyi sipariş, belge ve teknik şartnameye göre muayene eder.', 'Inspects incoming material against the order, the documents and the specification.', 'يفحص المواد الواردة وفق أمر الشراء والمستندات والمواصفة الفنية.'),
        L('Malzemeye kabul, ret ya da karantina etiketi verir.', 'Tags material as accepted, rejected or quarantined.', 'يضع على المادة بطاقة قبول أو رفض أو إيقاف.'),
        L('Parti numarasını ve son kullanma tarihini kayda geçirir.', 'Records the batch number and the expiry date.', 'يسجّل رقم التشغيلة وتاريخ انتهاء الصلاحية.'),
        L('Reddedilen malzeme için uygunsuzluk raporu açar ve tedarikçiye iade sürecini başlatır.', 'Raises a nonconformance report for rejected material and starts its return to the supplier.', 'يفتح تقرير عدم مطابقة للمواد المرفوضة ويبدأ إجراءات إعادتها إلى المورّد.')
      ],
      yetki: [
        L('Malzemeyi kabul eder ya da reddeder.', 'Accepts or rejects material.', 'يقبل المادة أو يرفضها.'),
        L('Belgesi eksik malzemeyi muayene bekleyen bölgede tutar.', 'Holds material with missing documents in the awaiting-inspection area.', 'يُبقي المادة ناقصة المستندات في منطقة انتظار الفحص.'),
        L('Tedarikçiden ek belge ya da numune ister.', 'Requests additional documents or samples from the supplier.', 'يطلب من المورّد مستندات إضافية أو عينات.')
      ],
      sinir: [
        L('Kabul ölçütünü değiştiremez; kuşkuda Mühendisliğe sorar.', 'Cannot change acceptance criteria; asks Engineering when in doubt.', 'لا يغيّر معايير القبول؛ وعند الشك يرجع إلى الهندسة.'),
        L('Reddettiği malzemeyi "bu seferlik" diyerek hatta gönderemez.', 'Cannot send rejected material to the line "just this once".', 'لا يجوز له إرسال مادة مرفوضة إلى الخط «لهذه المرة فقط».'),
        L('Satın alma kararı vermez, tedarikçi seçmez.', 'Makes no purchasing decisions and does not select suppliers.', 'لا يتخذ قرارات الشراء ولا يختار المورّدين.')
      ],
      iliski: [
        { kim: 'md', m: L('Malzeme Deposu, yalnız onun kabul etiketi verdiği malzemeyi stoğa alır.', 'The Materials Store takes into stock only material bearing his acceptance tag.', 'لا يُدخل مستودع المواد إلى المخزون إلا المادة التي تحمل بطاقة القبول الصادرة عنه.') },
        { kim: 'uoy', m: L('Hatta ortaya çıkan malzeme kusurlarının bildirimini Ürün Onay Yetkilisinden alır.', 'Receives from the Product Release Authority the reports of material defects found on the line.', 'يتلقى من مسؤول اعتماد المنتج بلاغات عيوب المواد المكتشفة على الخط.') },
        { kim: 'td', m: L('Ret ve iade bilgisini Tedarik ve Depo Müdürüne iletir.', 'Passes rejection and return information to the Supply and Warehouse Manager.', 'يبلّغ مدير التوريد والمستودعات بمعلومات الرفض والإعادة.') }
      ]
    },
    {
      id: 'uoy', ust: 'km', kol: 'kalite', tur: 'makam', ana: true, ornek: 'Halil Öztürk',
      ad: L('Ürün Onay Yetkilisi', 'Product Release Authority', 'مسؤول اعتماد المنتج'),
      alt: L('Sevke uygunluk onayı', 'Release for delivery', 'الإفراج عن المنتج للتسليم'),
      diger: L('Onaylayıcı personel', 'Certifying staff', 'موظف التصديق'),
      ozet: L('Kalitenin fabrikadaki son kapısıdır: bitmiş her ürün ondan geçer ve onun imzaladığı Uygunluk Belgesi olmadan depoya ya da kullanıcıya verilmez. Yetkisi uygunluk kararıyla sınırlıdır; ölçütü, istisnayı ve dağıtımı o belirlemez.',
        'The last gate of quality in the factory: every finished product passes through him and is not handed to the store or the user without the Certificate of Conformity he signs. His authority is limited to the conformity decision; he does not set the criteria, the exceptions or the distribution.',
        'هو البوابة الأخيرة للجودة في المصنع: يمرّ به كل منتج نهائي ولا يُسلَّم إلى المستودع أو المستخدم دون شهادة المطابقة التي يوقّعها. تقتصر صلاحيته على قرار المطابقة؛ فلا يحدد المعايير ولا الاستثناءات ولا التوزيع.'),
      gorev: [
        L('Hat kontrolcülerini yönetir ve kontrol noktalarının talimata göre uygulandığını izler.', 'Manages the line inspectors and monitors that inspection points are applied as instructed.', 'يدير مراقبي الجودة على الخطوط ويتابع تطبيق نقاط الفحص وفق التعليمات.'),
        L('Bitmiş ürünün dosyasını inceler: seri numarası, iş takip kartındaki bütün kontrol imzaları, malzeme parti kayıtları, yazılım sürümü, nihai test raporu.', 'Reviews the file of the finished product: serial number, all inspection signatures on the route card, material batch records, software version, final test report.', 'يراجع ملف المنتج النهائي: الرقم التسلسلي، وجميع توقيعات الفحص في بطاقة متابعة العمل، وسجلات تشغيلات المواد، وإصدار البرمجيات، وتقرير الاختبار النهائي.'),
        L('Ürün üzerinde açık uygunsuzluk kaydı kalmadığını doğrular.', 'Verifies that no nonconformance record remains open against the product.', 'يتحقق من عدم بقاء أي تقرير عدم مطابقة مفتوح على المنتج.'),
        L('Son kalite kontrolünü yaptırır; ambalajın içeriğini ve etiketini doğrular.', 'Has the final quality inspection carried out; verifies the contents and labelling of the package.', 'يكلّف فريقه بإجراء فحص الجودة الأخير؛ ويتحقق من محتويات العبوة وبطاقتها.'),
        L('Uygunluk Belgesini imzalar ve ürünü Değişim Deposuna teslim eder.', 'Signs the Certificate of Conformity and hands the product over to the Finished Goods Store.', 'يوقّع شهادة المطابقة ويسلّم المنتج إلى المستودع التبادلي.'),
        L('Onay defterini tutar: hangi seri numarası, hangi tarih, hangi belge.', 'Keeps the release register: which serial number, which date, which certificate.', 'يمسك سجل الاعتماد: الرقم التسلسلي والتاريخ ورقم الشهادة.'),
        L('Reddettiği ürün için uygunsuzluk raporu açar ve ürünü karantinaya gönderir.', 'Raises a nonconformance report for any product he rejects and sends it to quarantine.', 'يفتح تقرير عدم مطابقة لكل منتج يرفضه ويرسله إلى مستودع الموقوفات.'),
        L('Tekrarlayan hataları ve sahadan dönen arızaları Kalite Müdürüne raporlar.', 'Reports recurring defects and field failures to the Quality Manager.', 'يرفع إلى مدير الجودة تقارير العيوب المتكررة والأعطال الواردة من الميدان.')
      ],
      yetki: [
        L('Bitmiş ürünü kabul ya da reddeder; reddini yalnız Uygunsuzluk Değerlendirme Kurulu kararı değiştirir.', 'Accepts or rejects finished products; only a Material Review Board decision can overturn his rejection.', 'يقبل المنتج النهائي أو يرفضه؛ ولا يُنقض رفضه إلا بقرار من لجنة مراجعة عدم المطابقة.'),
        L('Sevki durdurur: onayı olmayan ya da onayını geri çektiği ürün depodan çıkamaz.', 'Stops delivery: a product without his release, or whose release he has withdrawn, cannot leave the store.', 'يوقف التسليم: لا يخرج من المستودع منتج بلا اعتماده أو منتج سحب اعتماده.'),
        L('Ürünü bekletir: kontrol noktasını geçemeyen ürün bir sonraki adıma ilerleyemez.', 'Places products on hold: a product that fails an inspection point cannot move to the next step.', 'يوقف المنتج: المنتج الذي لا يجتاز نقطة الفحص لا ينتقل إلى الخطوة التالية.'),
        L('Bütün üretim, test ve depo kayıtlarını görür; testlere tanıklık eder, ek kontrol ister.', 'Has access to all production, test and store records; witnesses tests and requests additional inspections.', 'يطّلع على جميع سجلات الإنتاج والاختبار والمستودعات؛ ويشهد الاختبارات ويطلب فحوصًا إضافية.'),
        L('Baskı altında imzalamaz; anlaşmazlığı Kalite Müdürü üzerinden Genel Müdüre taşır.', 'Does not sign under pressure; escalates the dispute to the General Manager through the Quality Manager.', 'لا يوقّع تحت الضغط؛ ويرفع الخلاف إلى المدير العام عن طريق مدير الجودة.'),
        L('Kalite Müdürüne her zaman, Genel Müdüre yazılı olarak ulaşır.', 'Has access to the Quality Manager at any time and to the General Manager in writing.', 'يتصل بمدير الجودة في أي وقت، وبالمدير العام كتابيًا.')
      ],
      sinir: [
        L('Kabul ölçütünü, çizimi ya da toleransı değiştiremez; karar Mühendisliğindir.', 'Cannot change acceptance criteria, drawings or tolerances; that decision belongs to Engineering.', 'لا يغيّر معايير القبول أو الرسومات أو التفاوتات؛ فالقرار للهندسة.'),
        L('Uygun olmayan ürünü "idare eder" diyerek serbest bırakamaz; şartlı kabul Kurul kararı ve Mühendislik onayı ister.', 'Cannot release a nonconforming product as "good enough"; a concession requires a Board decision and Engineering approval.', 'لا يُفرج عن منتج غير مطابق بحجة أنه «مقبول»؛ فالقبول المشروط يستلزم قرار اللجنة وموافقة الهندسة.'),
        L('Üretim ya da onarım yapamaz; kendi düzelttiği işi onaylayamaz.', 'Cannot perform production or repair; cannot release work he has corrected himself.', 'لا يقوم بالإنتاج أو الإصلاح؛ ولا يعتمد عملًا صحّحه بنفسه.'),
        L('Kime, kaç adet, hangi sırayla verileceğine karar veremez; bu Genel Müdürün dağıtım planıdır.', 'Cannot decide who receives what, how many or in what order; that is the General Manager\'s distribution plan.', 'لا يقرر الجهة المستلمة ولا الكمية ولا الترتيب؛ فذلك من خطة التوزيع التي يعتمدها المدير العام.'),
        L('Ürünü kendi zimmetinde tutamaz, depodan veremez; stok Değişim Deposundadır.', 'Cannot hold products in his own custody or issue them from the store; stock stays with the Finished Goods Store.', 'لا يحتفظ بالمنتج في عهدته ولا يصرفه من المستودع؛ فالمخزون في عهدة المستودع التبادلي.'),
        L('İmza yetkisini sözlü olarak devredemez; yetkiyi Kalite Müdürü yazılı verir.', 'Cannot delegate his signature verbally; the Quality Manager grants authorisation in writing.', 'لا يفوّض توقيعه شفهيًا؛ فالصلاحية يمنحها مدير الجودة كتابيًا.'),
        L('Eksik kayıtla ya da "sonra tamamlanır" sözüyle onay veremez.', 'Cannot release on incomplete records or on a promise that they "will be completed later".', 'لا يعتمد المنتج بسجلات ناقصة أو بوعد «استكمالها لاحقًا».'),
        L('Hat personeline doğrudan emir veremez; isteğini hat şefi üzerinden iletir.', 'Cannot give direct orders to line personnel; he passes requests through the line supervisor.', 'لا يصدر أوامر مباشرة إلى عمال الخط؛ بل يبلّغ طلبه عن طريق رئيس الخط.'),
        L('Tedarikçi seçemez, satın alma yapamaz.', 'Cannot select suppliers or make purchases.', 'لا يختار المورّدين ولا يجري عمليات الشراء.')
      ],
      iliski: [
        { kim: 'km', m: L('Amiridir: yazılı onay yetkisini ondan alır, günlük onay ve ret özetini ona verir.', 'His superior: receives his written authorisation from him and gives him the daily summary of releases and rejections.', 'رئيسه المباشر: يتلقى منه صلاحية الاعتماد الكتابية ويقدّم له الملخص اليومي لحالات الاعتماد والرفض.') },
        { kim: 'gm', m: L('İstisnai doğrudan erişim: bağımsızlığını zedeleyen durumu yazılı bildirir. Ret kararı emirle kalkmaz.', 'Exceptional direct access: reports in writing any situation that undermines his independence. A rejection is not lifted by order.', 'اتصال مباشر استثنائي: يبلّغ كتابيًا عن أي حالة تمسّ استقلاليته. ولا يُلغى قرار الرفض بأمر.') },
        { kim: 'um', m: L('Eşit düzey, emir alışverişi yok: eksiksiz dosyasıyla bitmiş ürünü alır, kabul ya da gerekçeli ret verir.', 'Peer level, no orders either way: receives the finished product with a complete file and returns an acceptance or a reasoned rejection.', 'مستوى متكافئ دون أوامر متبادلة: يستلم المنتج النهائي بملف كامل ويصدر قبولًا أو رفضًا مسبّبًا.') },
        { kim: 'mt', m: L('Ölçütün sahibi Mühendisliktir: güncel çizimi, toleransı ve test prosedürünü ondan alır; yazılı yanıt gelene kadar ürün bekler.', 'Engineering owns the criteria: he receives current drawings, tolerances and test procedures from it; the product waits until a written answer arrives.', 'الهندسة صاحبة المعايير: يتلقى منها الرسومات والتفاوتات وإجراءات الاختبار السارية؛ ويبقى المنتج موقوفًا إلى أن يصله ردّ كتابي.') },
        { kim: 'ntb', m: L('Testi yapan birimdir, ona bağlı değildir: imzalı test raporunu alır, testlere tanıklık eder, tekrar test isteyebilir.', 'The unit that performs the test and does not report to him: he receives the signed test report, witnesses tests and may request a retest.', 'الوحدة التي تنفذ الاختبار وليست تابعة له: يتلقى تقرير الاختبار الموقّع، ويشهد الاختبارات، وله أن يطلب إعادة الاختبار.') },
        { kim: 'kg', m: L('Onu denetleyen birimdir: onay defterine ve kayıtlara tam erişim verir; bulguya itirazı Kalite Müdürü karara bağlar.', 'The unit that audits him: he gives full access to the release register and records; the Quality Manager rules on any objection to a finding.', 'الوحدة التي تدقق أعماله: يتيح لها سجل الاعتماد والسجلات كاملة؛ ويفصل مدير الجودة في أي اعتراض على ملاحظة.') },
        { kim: 'dd', m: L('İki anahtarın öbür yarısıdır: depo, Uygunluk Belgesi ile sevk emri birlikte yoksa ürün vermez.', 'The other half of the two-key rule: the store issues no product unless the Certificate of Conformity and the delivery order are both present.', 'النصف الآخر من قاعدة المفتاحين: لا يصرف المستودع أي منتج ما لم تتوافر شهادة المطابقة وأمر التسليم معًا.') },
        { kim: 'udk', m: L('Kurulun üyesidir: ret gerekçesini ve kayıtları sunar; tek başına karar veremez, karşı görüşü tutanağa yazılır.', 'A member of the Board: presents the grounds for rejection and the records; cannot decide alone, and his dissent is entered in the minutes.', 'عضو في اللجنة: يعرض أسباب الرفض والسجلات؛ لا يقرر منفردًا، ويُثبت رأيه المخالف في المحضر.') }
      ],
      yapar: [
        L('Her ürünü seri numarası ve dosyasıyla tek tek onaylar.', 'Releases each product individually, by serial number and file.', 'يعتمد كل منتج على حدة برقمه التسلسلي وملفه.'),
        L('Ret kararını gerekçesiyle aynı gün yazıya döker.', 'Puts each rejection in writing, with reasons, the same day.', 'يدوّن قرار الرفض مع أسبابه في اليوم نفسه.'),
        L('Kuşkuda ürünü bekletir ve Mühendisliğe sorar.', 'When in doubt, holds the product and asks Engineering.', 'عند الشك يوقف المنتج ويستفسر من الهندسة.'),
        L('Kontrolcülerini yaptıkları kontrolün doğruluğuna göre değerlendirir.', 'Assesses his inspectors on the accuracy of their inspections.', 'يقيّم مراقبيه بحسب دقة فحوصهم.'),
        L('Onay defterini kendisi tutar.', 'Keeps the release register himself.', 'يمسك سجل الاعتماد بنفسه.'),
        L('İzne çıkarken yetkiyi yazılı devreder.', 'Hands over authority in writing before going on leave.', 'يسلّم الصلاحية كتابيًا قبل الإجازة.'),
        L('Üretim hedefini bilir, kararını kanıta göre verir.', 'Knows the production target but decides on the evidence.', 'يعلم هدف الإنتاج لكنه يقرر بناءً على الدليل.'),
        L('Sahadan dönen ürünü karantinaya alır.', 'Places products returned from the field in quarantine.', 'يضع المنتجات المرتجعة من الميدان في مستودع الموقوفات.'),
        L('Hediye, ikram ve kişisel ricayı Kalite Müdürüne bildirir.', 'Reports gifts, hospitality and personal requests to the Quality Manager.', 'يبلّغ مدير الجودة بالهدايا والضيافة والطلبات الشخصية.')
      ],
      yapmaz: [
        L('Toplu, görmeden ya da telefonla onay vermez.', 'Does not release in bulk, unseen or by telephone.', 'لا يعتمد بالجملة ولا دون معاينة ولا عبر الهاتف.'),
        L('Reddi sözlü bırakmaz.', 'Does not leave a rejection verbal.', 'لا يترك الرفض شفهيًا.'),
        L('Ölçütü kendi yorumuyla esnetmez.', 'Does not stretch the criteria by his own interpretation.', 'لا يتوسع في المعايير باجتهاده الشخصي.'),
        L('Kontrolcüleri üretim adedine göre değerlendirmez.', 'Does not assess inspectors by production output.', 'لا يقيّم المراقبين بحسب كمية الإنتاج.'),
        L('İmzasını, kaşesini ya da şifresini kimseye bırakmaz.', 'Does not leave his signature, stamp or password with anyone.', 'لا يترك توقيعه أو ختمه أو كلمة مروره لدى أحد.'),
        L('Boş belge imzalayıp bırakmaz.', 'Does not sign blank certificates.', 'لا يوقّع شهادات فارغة.'),
        L('Teslim tarihine yetişsin diye onay vermez.', 'Does not release in order to meet a delivery date.', 'لا يعتمد المنتج لمجرد اللحاق بموعد التسليم.'),
        L('Dönen ürünü yeni ürünle aynı rafa koymaz.', 'Does not put returned products on the same shelf as new ones.', 'لا يضع المنتج المرتجع على الرف نفسه مع المنتج الجديد.'),
        L('Onayladığı ürünün alıcısıyla çıkar ilişkisine girmez.', 'Does not enter into any relationship of interest with the recipient of products he releases.', 'لا يدخل في علاقة مصلحة مع مستلم المنتجات التي يعتمدها.')
      ]
    },
    {
      id: 'h1k', ust: 'uoy', kol: 'kalite', tur: 'makam', ornek: 'Emre Kaya',
      ad: L('Hat 1 Kontrolcüsü', 'Line 1 Inspector', 'مراقب جودة الخط 1'),
      alt: L('Gövde hattı', 'Airframe line', 'خط إنتاج الهياكل'),
      gorev: [
        L('Gövde hattındaki yedi kontrol noktasını talimata göre uygular.', 'Applies the seven inspection points of the airframe line as instructed.', 'يطبّق نقاط الفحص السبع في خط إنتاج الهياكل وفق التعليمات.'),
        L('Ölçü ve ağırlık sonuçlarını iş takip kartına yazar ve imzalar.', 'Records dimension and weight results on the route card and signs them.', 'يدوّن نتائج الأبعاد والأوزان في بطاقة متابعة العمل ويوقّعها.'),
        L('Malzemenin kabul etiketini ve parti numarasını hatta girişte doğrular.', 'Verifies the acceptance tag and batch number of material entering the line.', 'يتحقق من بطاقة القبول ورقم التشغيلة للمواد عند دخولها الخط.'),
        L('Kullandığı ölçü aletinin kalibrasyonunun geçerli olduğunu kontrol eder.', 'Checks that the measuring equipment he uses is within calibration.', 'يتأكد من سريان معايرة أدوات القياس التي يستعملها.')
      ],
      yetki: [
        L('Uygun olmayan parçayı bekletir; parça bir sonraki adıma geçemez.', 'Holds nonconforming parts; the part cannot move to the next step.', 'يوقف القطعة غير المطابقة؛ فلا تنتقل إلى الخطوة التالية.'),
        L('Yazılı talimatta tanımlı küçük sapmayı hat içi düzeltmeye gönderir.', 'Sends minor deviations defined in the written instruction for in-line rework.', 'يحيل الانحرافات البسيطة المحددة في التعليمات المكتوبة إلى إعادة العمل على الخط.'),
        L('Diğer bütün uygunsuzluklarda parçayı karantinaya ayırır ve rapor açar.', 'For all other nonconformances, segregates the part to quarantine and raises a report.', 'في سائر حالات عدم المطابقة يعزل القطعة في مستودع الموقوفات ويفتح تقريرًا.')
      ],
      sinir: [
        L('Hat şefinden emir almaz; kontrol noktasını atlamaz, sırasını değiştirmez.', 'Takes no orders from the line supervisor; does not skip or reorder inspection points.', 'لا يتلقى أوامر من رئيس الخط؛ ولا يتجاوز نقاط الفحص ولا يغيّر ترتيبها.'),
        L('Üretim ya da düzeltme işi yapmaz.', 'Does no production or rework.', 'لا يقوم بأعمال الإنتاج أو إعادة العمل.'),
        L('Ölçütü yorumlayamaz; belirsizlikte Ürün Onay Yetkilisine sorar.', 'Cannot interpret the criteria; asks the Product Release Authority when unclear.', 'لا يفسّر المعايير؛ وعند الغموض يرجع إلى مسؤول اعتماد المنتج.')
      ],
      iliski: [
        { kim: 'h1s', m: L('Hat 1 Şefiyle aynı hatta çalışır ama ona bağlı değildir; bulduğu hatayı ona yazılı bildirir.', 'Works on the same line as the Line 1 Supervisor but does not report to him; notifies him in writing of defects found.', 'يعمل على الخط نفسه مع رئيس الخط 1 لكنه غير تابع له؛ ويبلّغه كتابيًا بالعيوب المكتشفة.') },
        { kim: 'kg', m: L('Karantinaya ayırdığı parçayı kayıt için Kalite Güvenceye teslim eder.', 'Hands parts segregated to quarantine over to Quality Assurance for registration.', 'يسلّم القطع المعزولة إلى ضمان الجودة لتسجيلها في مستودع الموقوفات.') },
        { kim: 'h2k', m: L('Gövdeyi Hat 2\'ye imzalı kartıyla devreder.', 'Hands the airframe over to Line 2 with its signed route card.', 'يسلّم الهيكل إلى الخط 2 مع بطاقة متابعة العمل الموقّعة.') }
      ]
    },
    {
      id: 'h2k', ust: 'uoy', kol: 'kalite', tur: 'makam', ornek: 'Burak Çelik',
      ad: L('Hat 2 Kontrolcüsü', 'Line 2 Inspector', 'مراقب جودة الخط 2'),
      alt: L('Sistem entegrasyon hattı', 'Systems integration line', 'خط تكامل الأنظمة'),
      gorev: [
        L('Otopilot, kablo demeti, batarya ve motor alt montajlarının kontrollerini uygular.', 'Applies the inspections of the autopilot, wiring harness, battery and motor sub-assemblies.', 'يطبّق فحوص التجميعات الفرعية للطيار الآلي والضفيرة الكهربائية والبطارية والمحرك.'),
        L('Gövde içi montajı ve ağırlık merkezi (C.G.) ölçümünü kabul sınırına göre doğrular.', 'Verifies the in-airframe assembly and the centre of gravity (C.G.) measurement against the acceptance limits.', 'يتحقق من التجميع داخل الهيكل ومن قياس مركز الثقل (C.G.) وفق حدود القبول.'),
        L('Kurulu yazılım sürümünü iş takip kartına işler.', 'Enters the installed software version on the route card.', 'يدوّن إصدار البرمجيات المثبّت في بطاقة متابعة العمل.'),
        L('Gövdeyi Hat 1\'den imzalı kartıyla teslim alır; kartı eksik gövdeyi kabul etmez.', 'Receives the airframe from Line 1 with its signed route card; does not accept an airframe with an incomplete card.', 'يستلم الهيكل من الخط 1 مع بطاقته الموقّعة؛ ولا يقبل هيكلًا بطاقته ناقصة.')
      ],
      yetki: [
        L('Uygun olmayan alt montajı bekletir.', 'Holds nonconforming sub-assemblies.', 'يوقف التجميع الفرعي غير المطابق.'),
        L('İkinci kez kontrolden kalan parçayı karantinaya ayırır.', 'Segregates to quarantine any part that fails inspection a second time.', 'يعزل في مستودع الموقوفات القطعة التي تفشل في الفحص للمرة الثانية.'),
        L('Ürünü nihai teste hazır olarak işaretler.', 'Marks the product as ready for final test.', 'يؤشّر على جاهزية المنتج للاختبار النهائي.')
      ],
      sinir: [
        L('Hat şefinden emir almaz; kontrol noktasını atlamaz.', 'Takes no orders from the line supervisor; does not skip inspection points.', 'لا يتلقى أوامر من رئيس الخط؛ ولا يتجاوز نقاط الفحص.'),
        L('Montaj, lehim ya da ayar işi yapmaz.', 'Does no assembly, soldering or adjustment work.', 'لا يقوم بأعمال التجميع أو اللحام أو الضبط.'),
        L('Nihai testi yapmaz ve test sonucunu değiştirmez.', 'Does not perform the final test and does not alter test results.', 'لا ينفذ الاختبار النهائي ولا يغيّر نتائجه.')
      ],
      iliski: [
        { kim: 'h2s', m: L('Hat 2 Şefiyle aynı hatta çalışır ama ona bağlı değildir; bulduğu hatayı ona yazılı bildirir.', 'Works on the same line as the Line 2 Supervisor but does not report to him; notifies him in writing of defects found.', 'يعمل على الخط نفسه مع رئيس الخط 2 لكنه غير تابع له؛ ويبلّغه كتابيًا بالعيوب المكتشفة.') },
        { kim: 'ntb', m: L('Ürünü, kontrolleri tamamlanmış kartıyla Nihai Test Birimine devreder.', 'Hands the product over to the Final Test Unit with its completed route card.', 'يسلّم المنتج إلى وحدة الاختبار النهائي مع بطاقته المستوفاة.') },
        { kim: 'mt', m: L('Yazılım sürümü ve C.G. sınırı için güncel veriyi Mühendislikten alır.', 'Obtains current data on the software version and C.G. limits from Engineering.', 'يحصل من الهندسة على البيانات السارية لإصدار البرمجيات وحدود مركز الثقل.') }
      ]
    },
    {
      id: 'nm', ust: 'uoy', kol: 'kalite', tur: 'makam', ornek: 'Tarık Arslan',
      ad: L('Nihai Muayene Sorumlusu', 'Final Inspection Officer', 'مسؤول الفحص النهائي'),
      alt: L('Son kontrol ve yedek onay', 'Final check and deputy release', 'فحص الجودة الأخير ونائب الاعتماد'),
      gorev: [
        L('Nihai testten geçen ürünün son kalite kontrolünü yapar.', 'Carries out the final quality inspection of products that have passed the final test.', 'يُجري فحص الجودة الأخير للمنتجات التي اجتازت الاختبار النهائي.'),
        L('Ürünün seri numarasını, etiketini ve dosyasının eksiksiz olduğunu doğrular.', 'Verifies the serial number, the labelling and the completeness of the product file.', 'يتحقق من الرقم التسلسلي والبطاقة التعريفية واكتمال ملف المنتج.'),
        L('Ambalaj ve sandıklamayı denetler; sandığı mühürler.', 'Checks packaging and crating; seals the crate.', 'يراقب التغليف والصندقة ويختم الصندوق.'),
        L('Yazılı yetkiyle, Ürün Onay Yetkilisinin yokluğunda onay verir.', 'With written authorisation, releases products in the absence of the Product Release Authority.', 'يعتمد المنتجات، بتفويض كتابي، في غياب مسؤول اعتماد المنتج.')
      ],
      yetki: [
        L('Son kontrolde kalan ürünü bekletir ve hatanın doğduğu adıma geri gönderir.', 'Holds products that fail final inspection and returns them to the step where the defect arose.', 'يوقف المنتج الذي لا يجتاز الفحص الأخير ويعيده إلى الخطوة التي نشأ فيها العيب.'),
        L('Mühürlü sandığın açılmasına yalnız o izin verir.', 'Only he may authorise the opening of a sealed crate.', 'لا يُفتح الصندوق المختوم إلا بإذنه.'),
        L('Yedek onay yetkisini yalnız yazılı kapsamı içinde kullanır.', 'Uses the deputy release authorisation only within its written scope.', 'يستعمل صلاحية الاعتماد بالنيابة ضمن نطاقها الكتابي فقط.')
      ],
      sinir: [
        L('Yazılı yetkisi yokken Uygunluk Belgesi imzalayamaz.', 'Cannot sign a Certificate of Conformity without written authorisation.', 'لا يوقّع شهادة المطابقة دون تفويض كتابي.'),
        L('Kontrol ettiği üründeki hatayı kendisi düzeltemez.', 'Cannot himself correct a defect on a product he is inspecting.', 'لا يصحّح بنفسه عيبًا في منتج يتولى فحصه.'),
        L('Nihai testi tekrar ettiremez; isteği Ürün Onay Yetkilisi iletir.', 'Cannot order a retest; the request is made by the Product Release Authority.', 'لا يأمر بإعادة الاختبار؛ فالطلب يصدر عن مسؤول اعتماد المنتج.')
      ],
      iliski: [
        { kim: 'ntb', m: L('İmzalı test raporunu Nihai Test Biriminden alır; raporsuz ürünü kontrole almaz.', 'Receives the signed test report from the Final Test Unit; does not inspect a product without it.', 'يتلقى تقرير الاختبار الموقّع من وحدة الاختبار النهائي؛ ولا يفحص منتجًا بلا تقرير.') },
        { kim: 'h2s', m: L('Ambalaj işini Hat 2 Şefinin ekibi yapar; o denetler ve mühürler.', 'Packaging is done by the Line 2 Supervisor\'s team; he checks and seals.', 'ينفذ فريق رئيس الخط 2 أعمال التغليف؛ وهو يراقب ويختم.') },
        { kim: 'dd', m: L('Mühürlü sandığı, onaydan sonra Değişim Deposuna teslim eder.', 'Delivers the sealed crate to the Finished Goods Store after release.', 'يسلّم الصندوق المختوم إلى المستودع التبادلي بعد الاعتماد.') }
      ]
    },
    {
      id: 'um', ust: 'gm', kol: 'uretim', tur: 'makam', ornek: 'Murat Yıldız',
      ad: L('Üretim Müdürü', 'Production Manager', 'مدير الإنتاج'),
      alt: L('Hatlar ve ambalaj', 'Lines and packaging', 'الخطوط والتغليف'),
      gorev: [
        L('Üretim planını yapar; hatların iş gücünü, malzemesini ve takvimini yönetir.', 'Plans production; manages the lines\' workforce, materials and schedule.', 'يخطط الإنتاج ويدير القوى العاملة والمواد والجدول الزمني للخطوط.'),
        L('İşin yazılı talimata göre yapılmasını sağlar.', 'Ensures work is done according to written instructions.', 'يضمن تنفيذ العمل وفق التعليمات المكتوبة.'),
        L('Hat şeflerini ve üretim personelini eğitir, yetkinliğini izler.', 'Trains line supervisors and production staff and monitors their competence.', 'يدرّب رؤساء الخطوط وعمال الإنتاج ويتابع كفاءتهم.'),
        L('Kalitenin bildirdiği hataların kök nedenini giderir.', 'Eliminates the root causes of defects reported by Quality.', 'يعالج الأسباب الجذرية للعيوب التي تبلّغ عنها الجودة.')
      ],
      yetki: [
        L('Hatlar arasında iş gücü ve öncelik dağıtır.', 'Allocates workforce and priorities between lines.', 'يوزّع القوى العاملة والأولويات بين الخطوط.'),
        L('Hattı durdurur ve yeniden başlatır.', 'Stops and restarts a line.', 'يوقف الخط ويعيد تشغيله.'),
        L('Tezgâh, kalıp ve takım ihtiyacını Genel Müdüre bildirir.', 'Reports equipment, mould and tooling needs to the General Manager.', 'يرفع إلى المدير العام احتياجات المعدات والقوالب والعُدد.')
      ],
      sinir: [
        L('Kalite personeline emir veremez.', 'Cannot give orders to quality staff.', 'لا يصدر أوامر إلى موظفي الجودة.'),
        L('Bekletilen ya da karantinadaki parçayı hatta geri alamaz.', 'Cannot take a held or quarantined part back onto the line.', 'لا يعيد إلى الخط قطعة موقوفة أو محجوزة في مستودع الموقوفات.'),
        L('Çizimi, toleransı ya da işlem sırasını kendisi değiştiremez.', 'Cannot himself change drawings, tolerances or the process sequence.', 'لا يغيّر بنفسه الرسومات أو التفاوتات أو تسلسل العمليات.')
      ],
      iliski: [
        { kim: 'km', m: L('Kalite Müdürüyle eşit düzeydedir; anlaşmazlığı aynı gün görüşür, çözülmezse Genel Müdüre götürür.', 'Is the Quality Manager\'s peer; they meet the same day on a dispute and take it to the General Manager if unresolved.', 'في مستوى مدير الجودة نفسه؛ يبحثان الخلاف في اليوم نفسه، وإن لم يُحسم يُرفع إلى المدير العام.') },
        { kim: 'uoy', m: L('Bitmiş ürünü eksiksiz dosyasıyla Ürün Onay Yetkilisine sunar; ret gerekçesini yazılı alır.', 'Presents finished products with complete files to the Product Release Authority; receives the grounds for rejection in writing.', 'يقدّم المنتج النهائي بملف كامل إلى مسؤول اعتماد المنتج؛ ويتلقى أسباب الرفض كتابيًا.') },
        { kim: 'mt', m: L('Üretilebilirlik sorunlarını Mühendisliğe bildirir; değişikliği yazılı alır.', 'Reports manufacturability problems to Engineering; receives changes in writing.', 'يبلّغ الهندسة بمشكلات قابلية التصنيع؛ ويتلقى التغييرات كتابيًا.') }
      ]
    },
    {
      id: 'h1s', ust: 'um', kol: 'uretim', tur: 'makam', ornek: 'Hasan Koç',
      ad: L('Hat 1 Şefi', 'Line 1 Supervisor', 'رئيس الخط 1'),
      alt: L('Gövde üretimi', 'Airframe production', 'إنتاج الهياكل'),
      gorev: [
        L('Elyaf kesimi, gövde hazırlama, boyama, köpük şekillendirme, kaplama ve gövde montajını yürütür.', 'Runs fibre cutting, body preparation, painting, foam shaping, wrapping and airframe assembly.', 'يدير قصّ الألياف وتجهيز الجسم والطلاء وتشكيل الفلّين والتغليف بالألياف وتجميع الهيكل.'),
        L('Her gövdeye seri numarası verir ve iş takip kartını başlatır.', 'Assigns a serial number to each airframe and opens its route card.', 'يعطي كل هيكل رقمًا تسلسليًا ويفتح له بطاقة متابعة العمل.'),
        L('İşlem kayıtlarını tutar: malzeme parti numarası ve işlem koşulları.', 'Keeps process records: material batch number and process conditions.', 'يمسك سجلات العمليات: رقم تشغيلة المادة وظروف التنفيذ.'),
        L('Kontrolcünün bildirdiği küçük sapmayı yazılı talimata göre düzeltir.', 'Corrects minor deviations reported by the inspector according to the written instruction.', 'يصحّح الانحرافات البسيطة التي يبلّغ عنها المراقب وفق التعليمات المكتوبة.')
      ],
      yetki: [
        L('Hat içinde görev dağıtır.', 'Assigns tasks within the line.', 'يوزّع المهام داخل الخط.'),
        L('Güvenlik ya da kalite riski gördüğünde işi durdurur.', 'Stops work on seeing a safety or quality risk.', 'يوقف العمل عند وجود خطر على السلامة أو الجودة.'),
        L('Malzeme Deposundan kabul etiketli malzeme ister.', 'Requests acceptance-tagged material from the Materials Store.', 'يطلب من مستودع المواد مواد تحمل بطاقة القبول.')
      ],
      sinir: [
        L('Kontrol noktasından geçmemiş parçayı sonraki adıma alamaz.', 'Cannot move a part that has not passed its inspection point to the next step.', 'لا ينقل إلى الخطوة التالية قطعة لم تجتز نقطة الفحص.'),
        L('Kontrolcüye emir veremez; kontrol sonucuna itirazını Üretim Müdürüne iletir.', 'Cannot give orders to the inspector; takes objections to inspection results to the Production Manager.', 'لا يصدر أوامر إلى المراقب؛ ويرفع اعتراضه على نتيجة الفحص إلى مدير الإنتاج.'),
        L('Karantinadaki parçayı kullanamaz.', 'Cannot use quarantined parts.', 'لا يستعمل القطع المحجوزة في مستودع الموقوفات.')
      ],
      iliski: [
        { kim: 'h1k', m: L('Hat 1 Kontrolcüsü aynı hatta çalışır ama Kaliteye bağlıdır; her adımın sonunda parçayı ona sunar.', 'The Line 1 Inspector works on the same line but reports to Quality; he presents the part to him at the end of each step.', 'يعمل مراقب جودة الخط 1 على الخط نفسه لكنه تابع للجودة؛ ويعرض عليه القطعة في نهاية كل خطوة.') },
        { kim: 'md', m: L('Malzemeyi Malzeme Deposundan iş emriyle çeker.', 'Draws material from the Materials Store against a work order.', 'يسحب المواد من مستودع المواد بموجب أمر عمل.') },
        { kim: 'h2s', m: L('Kontrolü tamamlanmış gövdeyi Hat 2\'ye devreder.', 'Hands inspected airframes over to Line 2.', 'يسلّم الهياكل المفحوصة إلى الخط 2.') }
      ]
    },
    {
      id: 'h2s', ust: 'um', kol: 'uretim', tur: 'makam', ornek: 'İsmail Kurt',
      ad: L('Hat 2 Şefi', 'Line 2 Supervisor', 'رئيس الخط 2'),
      alt: L('Sistem entegrasyonu ve ambalaj', 'Systems integration and packaging', 'تكامل الأنظمة والتغليف'),
      gorev: [
        L('Otopilot, kablo demeti, batarya ve motor alt montajlarını yürütür.', 'Runs the autopilot, wiring harness, battery and motor sub-assemblies.', 'يدير التجميعات الفرعية للطيار الآلي والضفيرة الكهربائية والبطارية والمحرك.'),
        L('Alt montajları gövdeye yerleştirir ve ağırlık merkezini ayarlar.', 'Installs the sub-assemblies in the airframe and sets the centre of gravity.', 'يركّب التجميعات الفرعية داخل الهيكل ويضبط مركز الثقل.'),
        L('Onaylı yazılım sürümünü yükler ve karta işler.', 'Loads the approved software version and records it on the route card.', 'يحمّل إصدار البرمجيات المعتمد ويدوّنه في البطاقة.'),
        L('Son kalite kontrolünden geçen ürünün ambalaj ve sandıklamasını yapar.', 'Packs and crates products that have passed final quality inspection.', 'ينفذ تغليف المنتجات التي اجتازت فحص الجودة الأخير وصندقتها.')
      ],
      yetki: [
        L('Hat içinde görev dağıtır.', 'Assigns tasks within the line.', 'يوزّع المهام داخل الخط.'),
        L('Güvenlik ya da kalite riski gördüğünde işi durdurur.', 'Stops work on seeing a safety or quality risk.', 'يوقف العمل عند وجود خطر على السلامة أو الجودة.'),
        L('Hatalı alt montajı söker ve yeniden yapar.', 'Dismantles and rebuilds a defective sub-assembly.', 'يفكّ التجميع الفرعي المعيب ويعيد تنفيذه.')
      ],
      sinir: [
        L('Kontrolden geçmemiş alt montajı gövdeye takamaz.', 'Cannot install a sub-assembly that has not passed inspection.', 'لا يركّب في الهيكل تجميعًا فرعيًا لم يجتز الفحص.'),
        L('Onaylı olmayan yazılım sürümü yükleyemez.', 'Cannot load a software version that is not approved.', 'لا يحمّل إصدار برمجيات غير معتمد.'),
        L('Son kalite kontrolünden geçmemiş ürünü ambalajlayamaz.', 'Cannot pack a product that has not passed final quality inspection.', 'لا يغلّف منتجًا لم يجتز فحص الجودة الأخير.')
      ],
      iliski: [
        { kim: 'h2k', m: L('Hat 2 Kontrolcüsü aynı hatta çalışır ama Kaliteye bağlıdır; her alt montajı ona sunar.', 'The Line 2 Inspector works on the same line but reports to Quality; he presents every sub-assembly to him.', 'يعمل مراقب جودة الخط 2 على الخط نفسه لكنه تابع للجودة؛ ويعرض عليه كل تجميع فرعي.') },
        { kim: 'ntb', m: L('Montajı biten ürünü Nihai Test Birimine teslim eder; testte çıkan hatayı düzeltir.', 'Delivers assembled products to the Final Test Unit; corrects defects found in test.', 'يسلّم المنتج المجمّع إلى وحدة الاختبار النهائي؛ ويصحّح العيوب التي يكشفها الاختبار.') },
        { kim: 'nm', m: L('Ambalajı Nihai Muayene Sorumlusunun gözetiminde yapar.', 'Packs under the supervision of the Final Inspection Officer.', 'ينفذ التغليف تحت إشراف مسؤول الفحص النهائي.') }
      ]
    },
    {
      id: 'mt', ust: 'gm', kol: 'muhendislik', tur: 'makam', ornek: 'Cem Aksoy',
      ad: L('Mühendislik ve Test Sorumlusu', 'Engineering and Test Lead', 'مسؤول الهندسة والاختبار'),
      alt: L('Tasarım, ölçüt, test', 'Design, criteria, test', 'التصميم والمعايير والاختبار'),
      gorev: [
        L('Çizimi, toleransı, malzeme listesini ve kabul ölçütünü hazırlar ve güncel tutar.', 'Prepares and maintains drawings, tolerances, the bill of materials and acceptance criteria.', 'يعدّ الرسومات والتفاوتات وقائمة المواد ومعايير القبول ويحافظ على تحديثها.'),
        L('Onaylı yazılım sürümünü ve ayar dosyasını belirler; değişikliği kayıt altında yapar.', 'Defines the approved software version and configuration file; makes changes under record.', 'يحدد إصدار البرمجيات المعتمد وملف الإعدادات؛ ويُجري التغييرات بسجلات موثّقة.'),
        L('Kabul testi prosedürünü yazar.', 'Writes the acceptance test procedure.', 'يكتب إجراء اختبار القبول.'),
        L('Uygunsuzluk Değerlendirme Kurulunda teknik görüş verir.', 'Gives the technical opinion at the Material Review Board.', 'يقدّم الرأي الفني في لجنة مراجعة عدم المطابقة.'),
        L('Sahadan dönen arızaları inceler ve tasarıma yansıtır.', 'Investigates field failures and feeds them back into the design.', 'يحلل الأعطال الواردة من الميدان ويعكسها على التصميم.')
      ],
      yetki: [
        L('Çizim ve ölçüt değişikliğini onaylar.', 'Approves changes to drawings and criteria.', 'يعتمد تغييرات الرسومات والمعايير.'),
        L('Şartlı kabule ve onarım yöntemine teknik onay verir ya da reddeder.', 'Gives or refuses technical approval for concessions and repair methods.', 'يمنح الموافقة الفنية على القبول المشروط وطرق الإصلاح أو يرفضها.'),
        L('Ek test ister.', 'Requests additional tests.', 'يطلب اختبارات إضافية.')
      ],
      sinir: [
        L('Ürün onayı imzalayamaz.', 'Cannot sign product releases.', 'لا يوقّع اعتماد المنتجات.'),
        L('Onaylı ürüne belgesiz değişiklik yapamaz.', 'Cannot make undocumented changes to a released product.', 'لا يُجري تغييرات غير موثّقة على منتج معتمد.'),
        L('Ölçütü sözlü olarak esnetemez; her değişiklik yazılı ve tarihli olur.', 'Cannot relax criteria verbally; every change is written and dated.', 'لا يخفف المعايير شفهيًا؛ فكل تغيير يكون مكتوبًا ومؤرخًا.')
      ],
      iliski: [
        { kim: 'uoy', m: L('Ürün Onay Yetkilisinin ölçüt sorularına yazılı yanıt verir.', 'Answers the Product Release Authority\'s questions on criteria in writing.', 'يجيب كتابيًا عن استفسارات مسؤول اعتماد المنتج بشأن المعايير.') },
        { kim: 'um', m: L('Değişiklikleri Üretim Müdürüne yazılı bildirir; üretilebilirlik geri bildirimini ondan alır.', 'Notifies the Production Manager of changes in writing; receives manufacturability feedback from him.', 'يبلّغ مدير الإنتاج بالتغييرات كتابيًا؛ ويتلقى منه الملاحظات على قابلية التصنيع.') },
        { kim: 'td', m: L('Malzeme şartnamesini Tedarik ve Depo Müdürüne verir.', 'Provides the material specification to the Supply and Warehouse Manager.', 'يزوّد مدير التوريد والمستودعات بمواصفات المواد.') }
      ]
    },
    {
      id: 'ntb', ust: 'mt', kol: 'muhendislik', tur: 'makam', ornek: 'Onur Polat',
      ad: L('Nihai Test Birimi Sorumlusu', 'Final Test Unit Lead', 'مسؤول وحدة الاختبار النهائي'),
      alt: L('Kabul testi', 'Acceptance test', 'اختبار القبول'),
      gorev: [
        L('Her ürüne kabul testini yazılı prosedüre göre uygular.', 'Applies the acceptance test to every product according to the written procedure.', 'يطبّق اختبار القبول على كل منتج وفق الإجراء المكتوب.'),
        L('Test sonucunu seri numarasıyla kaydeder ve raporu imzalar.', 'Records the test result against the serial number and signs the report.', 'يسجّل نتيجة الاختبار مقابل الرقم التسلسلي ويوقّع التقرير.'),
        L('Test cihazlarının kalibrasyonunu ve yazılımını güncel tutar.', 'Keeps test equipment calibration and software current.', 'يحافظ على سريان معايرة أجهزة الاختبار وتحديث برمجياتها.'),
        L('Testte kalan ürünü, bulgusuyla birlikte hatanın doğduğu adıma geri gönderir.', 'Returns a failed product, with the finding, to the step where the defect arose.', 'يعيد المنتج الذي أخفق في الاختبار، مع الملاحظة، إلى الخطوة التي نشأ فيها العيب.')
      ],
      yetki: [
        L('Testi geçti ya da kaldı olarak sonuçlandırır.', 'Concludes the test as pass or fail.', 'يحسم نتيجة الاختبار: ناجح أو غير ناجح.'),
        L('Dosyası eksik ürünü teste almaz.', 'Refuses to test a product with an incomplete file.', 'لا يُدخل إلى الاختبار منتجًا ملفه ناقص.'),
        L('Güvenli olmayan testi durdurur.', 'Stops an unsafe test.', 'يوقف الاختبار غير الآمن.')
      ],
      sinir: [
        L('Test sınırını ya da prosedürü değiştiremez.', 'Cannot change test limits or the procedure.', 'لا يغيّر حدود الاختبار ولا الإجراء.'),
        L('Testte kalan üründe onarım yapamaz.', 'Cannot repair a product that failed test.', 'لا يُجري إصلاحًا على منتج أخفق في الاختبار.'),
        L('Ürün onayı veremez; raporu, onay kararının kanıtıdır.', 'Cannot release products; his report is the evidence for the release decision.', 'لا يعتمد المنتجات؛ فتقريره دليل يستند إليه قرار الاعتماد.')
      ],
      iliski: [
        { kim: 'h2s', m: L('Ürünü Hat 2 Şefinden teslim alır; kalan ürünü ona geri verir.', 'Receives products from the Line 2 Supervisor; returns failed products to him.', 'يستلم المنتج من رئيس الخط 2؛ ويعيد إليه المنتج غير الناجح.') },
        { kim: 'uoy', m: L('Ürün Onay Yetkilisi testlere tanıklık edebilir ve tekrar test isteyebilir.', 'The Product Release Authority may witness tests and request a retest.', 'يحق لمسؤول اعتماد المنتج أن يشهد الاختبارات وأن يطلب إعادة الاختبار.') },
        { kim: 'nm', m: L('İmzalı test raporunu Nihai Muayene Sorumlusuna verir.', 'Gives the signed test report to the Final Inspection Officer.', 'يسلّم تقرير الاختبار الموقّع إلى مسؤول الفحص النهائي.') }
      ]
    },
    {
      id: 'td', ust: 'gm', kol: 'tedarik', tur: 'makam', ornek: 'Kadir Güneş',
      ad: L('Tedarik ve Depo Müdürü', 'Supply and Warehouse Manager', 'مدير التوريد والمستودعات'),
      alt: L('Satın alma ve depolar', 'Purchasing and stores', 'المشتريات والمستودعات'),
      gorev: [
        L('Malzemeyi yalnız onaylı tedarikçiden, teknik şartnameye göre satın alır.', 'Purchases material only from approved suppliers, to the specification.', 'يشتري المواد من المورّدين المعتمدين فقط ووفق المواصفة الفنية.'),
        L('Malzeme ve Değişim depolarını yönetir; stok kaydını tutar.', 'Manages the Materials and Finished Goods stores; keeps stock records.', 'يدير مستودع المواد والمستودع التبادلي ويمسك سجلات المخزون.'),
        L('Genel Müdürün onayladığı dağıtım planına göre sevk emri düzenler.', 'Issues delivery orders according to the distribution plan approved by the General Manager.', 'يصدر أوامر التسليم وفق خطة التوزيع التي يعتمدها المدير العام.'),
        L('Reddedilen malzemenin tedarikçiye iadesini yürütür.', 'Handles the return of rejected material to the supplier.', 'يتولى إعادة المواد المرفوضة إلى المورّد.')
      ],
      yetki: [
        L('Sipariş verir ve sevk emrini imzalar.', 'Places orders and signs delivery orders.', 'يصدر أوامر الشراء ويوقّع أوامر التسليم.'),
        L('Depo yerleşimini ve erişim yetkisini belirler.', 'Determines store layout and access rights.', 'يحدد تنظيم المستودعات وصلاحيات الدخول إليها.'),
        L('Tedarikçi performansını izler ve Kaliteyle birlikte değerlendirir.', 'Monitors supplier performance and evaluates it together with Quality.', 'يتابع أداء المورّدين ويقيّمه بالاشتراك مع الجودة.')
      ],
      sinir: [
        L('Uygunluk Belgesi olmayan ürün için sevk emri uygulatamaz.', 'Cannot have a delivery order executed for a product without a Certificate of Conformity.', 'لا يُنفَّذ أمر التسليم الصادر عنه لمنتج لا يحمل شهادة مطابقة.'),
        L('Muayene edilmemiş malzemeyi hatta veremez.', 'Cannot issue uninspected material to the line.', 'لا يصرف إلى الخط مادة لم تُفحص.'),
        L('Onaylı listede olmayan tedarikçiden alım yapamaz.', 'Cannot buy from a supplier not on the approved list.', 'لا يشتري من مورّد غير مدرج في القائمة المعتمدة.')
      ],
      iliski: [
        { kim: 'gm', m: L('Dağıtım planını Genel Müdürden alır; planın dışına çıkamaz.', 'Receives the distribution plan from the General Manager; cannot depart from it.', 'يتلقى خطة التوزيع من المدير العام؛ ولا يخرج عنها.') },
        { kim: 'uoy', m: L('İki anahtar kuralı: onun sevk emri ile Ürün Onay Yetkilisinin Uygunluk Belgesi birlikte aranır.', 'Two-key rule: his delivery order and the Product Release Authority\'s Certificate of Conformity are both required.', 'قاعدة المفتاحين: يُشترط أمر التسليم الصادر عنه وشهادة المطابقة الصادرة عن مسؤول اعتماد المنتج معًا.') },
        { kim: 'gk', m: L('Gelen malzemeyi Girdi Kontrole sunar; ret bilgisini ondan alır.', 'Presents incoming material to Incoming Inspection; receives rejection information from it.', 'يعرض المواد الواردة على فحص المواد الواردة؛ ويتلقى منه معلومات الرفض.') }
      ]
    },
    {
      id: 'md', ust: 'td', kol: 'tedarik', tur: 'makam', ornek: 'Sinan Bulut',
      ad: L('Malzeme Deposu Sorumlusu', 'Materials Storekeeper', 'أمين مستودع المواد'),
      alt: L('Kabul edilmiş stok', 'Accepted stock', 'المخزون المقبول'),
      gorev: [
        L('Malzemeyi üç ayrı bölgede tutar: muayene bekleyen, kabul edilmiş, reddedilmiş.', 'Keeps material in three separate areas: awaiting inspection, accepted, rejected.', 'يحفظ المواد في ثلاث مناطق منفصلة: بانتظار الفحص، ومقبولة، ومرفوضة.'),
        L('Hatta yalnız kabul etiketli malzemeyi, iş emriyle verir.', 'Issues only acceptance-tagged material to the line, against a work order.', 'لا يصرف إلى الخط إلا المواد الحاملة لبطاقة القبول وبموجب أمر عمل.'),
        L('Parti numarası ve son kullanma tarihine göre "ilk giren ilk çıkar" kuralını uygular.', 'Applies first-in first-out by batch number and expiry date.', 'يطبّق قاعدة «الوارد أولًا يُصرف أولًا» بحسب رقم التشغيلة وتاريخ الصلاحية.'),
        L('Saklama koşullarını izler ve kaydeder.', 'Monitors and records storage conditions.', 'يراقب ظروف التخزين ويسجّلها.')
      ],
      yetki: [
        L('Etiketsiz ya da süresi geçmiş malzemeyi vermeyi reddeder.', 'Refuses to issue untagged or expired material.', 'يرفض صرف مادة بلا بطاقة أو منتهية الصلاحية.'),
        L('Depoya girişi yetkili kişilerle sınırlar.', 'Restricts store access to authorised persons.', 'يقصر دخول المستودع على المخوّلين.'),
        L('Sayım farkını Tedarik ve Depo Müdürüne bildirir.', 'Reports stock count discrepancies to the Supply and Warehouse Manager.', 'يبلّغ مدير التوريد والمستودعات بفروق الجرد.')
      ],
      sinir: [
        L('Malzemenin kabulüne ya da reddine karar veremez.', 'Cannot decide to accept or reject material.', 'لا يقرر قبول المادة أو رفضها.'),
        L('Bölgeler arasında etiket olmadan malzeme taşıyamaz.', 'Cannot move material between areas without a tag.', 'لا ينقل المواد بين المناطق دون بطاقة.'),
        L('Reddedilmiş malzemeyi hatta veremez.', 'Cannot issue rejected material to the line.', 'لا يصرف إلى الخط مادة مرفوضة.')
      ],
      iliski: [
        { kim: 'gk', m: L('Etiket kararını Girdi Kontrol Sorumlusu verir; o yalnız etikete göre yerleştirir.', 'The Incoming Inspection Officer decides the tag; he only stores according to it.', 'قرار البطاقة يعود إلى مسؤول فحص المواد الواردة؛ وهو يخزّن بحسبها فقط.') },
        { kim: 'h1s', m: L('Hat şeflerine malzemeyi iş emriyle verir.', 'Issues material to the line supervisors against work orders.', 'يصرف المواد لرؤساء الخطوط بموجب أوامر العمل.') },
        { kim: 'kg', m: L('Kalite Güvence, deponun düzenini ve kayıtlarını denetler.', 'Quality Assurance audits the store\'s arrangement and records.', 'يدقق ضمان الجودة تنظيم المستودع وسجلاته.') }
      ]
    },
    {
      id: 'dd', ust: 'td', kol: 'tedarik', tur: 'makam', ornek: 'Faruk Eren',
      ad: L('Değişim Deposu Sorumlusu', 'Finished Goods Storekeeper', 'أمين المستودع التبادلي'),
      alt: L('Bitmiş ürün ve sevk', 'Finished product and dispatch', 'المنتج النهائي والتسليم'),
      gorev: [
        L('Onaylı ürünü mühürlü sandığı ve Uygunluk Belgesiyle teslim alır ve saklar.', 'Receives and stores released products in their sealed crates with the Certificate of Conformity.', 'يستلم المنتج المعتمد في صندوقه المختوم مع شهادة المطابقة ويخزّنه.'),
        L('Ürünü yalnız iki belgeyle verir: Uygunluk Belgesi ve sevk emri.', 'Issues products only against two documents: the Certificate of Conformity and the delivery order.', 'لا يصرف المنتج إلا بمستندين: شهادة المطابقة وأمر التسليم.'),
        L('Giriş ve çıkışı seri numarasıyla kaydeder; teslim alanın imzasını alır.', 'Records receipts and issues by serial number; obtains the recipient\'s signature.', 'يسجّل الإدخال والصرف بالرقم التسلسلي ويحصل على توقيع المستلم.'),
        L('Sahadan dönen ürünü ayrı tutar ve Kaliteye haber verir.', 'Keeps products returned from the field separate and informs Quality.', 'يعزل المنتجات المرتجعة من الميدان ويبلّغ الجودة.')
      ],
      yetki: [
        L('Belgesi eksik teslimatı reddeder.', 'Refuses delivery where a document is missing.', 'يرفض التسليم عند نقص أحد المستندين.'),
        L('Mührü bozuk sandığı teslim almaz.', 'Does not accept a crate with a broken seal.', 'لا يستلم صندوقًا مكسور الختم.'),
        L('Depoya girişi yetkili kişilerle sınırlar.', 'Restricts store access to authorised persons.', 'يقصر دخول المستودع على المخوّلين.')
      ],
      sinir: [
        L('Kime ürün verileceğine karar veremez.', 'Cannot decide who receives products.', 'لا يقرر الجهة التي تستلم المنتج.'),
        L('Sandığı açamaz, içeriğini değiştiremez.', 'Cannot open a crate or change its contents.', 'لا يفتح الصندوق ولا يغيّر محتوياته.'),
        L('"Belge arkadan gelecek" sözüyle ürün çıkaramaz.', 'Cannot issue products on a promise that "the document will follow".', 'لا يصرف منتجًا بوعد أن «المستند سيلحق به».')
      ],
      iliski: [
        { kim: 'uoy', m: L('Uygunluk Belgesini ve onaylı ürünü Ürün Onay Yetkilisinin ekibinden alır.', 'Receives the Certificate of Conformity and the released product from the Product Release Authority\'s team.', 'يتلقى شهادة المطابقة والمنتج المعتمد من فريق مسؤول اعتماد المنتج.') },
        { kim: 'td', m: L('Sevk emrini Tedarik ve Depo Müdüründen alır.', 'Receives the delivery order from the Supply and Warehouse Manager.', 'يتلقى أمر التسليم من مدير التوريد والمستودعات.') },
        { kim: 'kg', m: L('Dönen ürünü ve şikâyeti Kalite Güvenceye bildirir.', 'Reports returned products and complaints to Quality Assurance.', 'يبلّغ ضمان الجودة بالمنتجات المرتجعة وبالشكاوى.') }
      ]
    },
    {
      id: 'udk', ust: 'km', kol: 'kalite', tur: 'kurul', uyeler: ['km', 'mt', 'um', 'uoy'], sekreter: 'kg',
      ad: L('Uygunsuzluk Değerlendirme Kurulu', 'Material Review Board', 'لجنة مراجعة عدم المطابقة'),
      alt: L('Karantina kararları', 'Quarantine dispositions', 'قرارات مستودع الموقوفات'),
      gorev: [
        L('Karantinadaki her parça için karar verir: onarım, yeniden işleme, hurda, tedarikçiye iade ya da şartlı kabul.', 'Decides for each quarantined part: repair, rework, scrap, return to supplier or concession.', 'تقرر مصير كل قطعة موقوفة: إصلاح، أو إعادة عمل، أو إتلاف، أو إعادة إلى المورّد، أو قبول مشروط.'),
        L('Kararı gerekçesiyle ve imzalarla kayda geçirir.', 'Records each decision with its reasons and signatures.', 'تدوّن القرار مع أسبابه والتوقيعات.'),
        L('Tekrarlayan uygunsuzluk için kök neden ve düzeltici faaliyet ister.', 'Requires root cause and corrective action for recurring nonconformances.', 'تطلب تحديد السبب الجذري والإجراء التصحيحي لحالات عدم المطابقة المتكررة.'),
        L('Karantinadaki parçaları belirlenen sürede karara bağlar; parça süresiz bekletilmez.', 'Disposes of quarantined parts within the set time limit; no part waits indefinitely.', 'تبتّ في القطع الموقوفة ضمن المهلة المحددة؛ ولا تبقى قطعة موقوفة إلى أجل غير مسمى.')
      ],
      yetki: [
        L('Şartlı kabule yalnız Kurul karar verir; Mühendisliğin teknik onayı şarttır.', 'Only the Board may grant a concession; Engineering\'s technical approval is mandatory.', 'لا يمنح القبول المشروط إلا اللجنة؛ وموافقة الهندسة الفنية شرط لازم.'),
        L('Hurda kararı verilen parçanın kullanılamaz hale getirilmesini ister.', 'Requires scrapped parts to be rendered unusable.', 'تطلب جعل القطع المقرر إتلافها غير صالحة للاستعمال.'),
        L('Ürün Onay Yetkilisinin ret kararını yalnız Kurul değiştirebilir.', 'Only the Board can overturn a rejection by the Product Release Authority.', 'لا ينقض قرار الرفض الصادر عن مسؤول اعتماد المنتج إلا اللجنة.')
      ],
      sinir: [
        L('Tek üye karar veremez; karar toplantıda ve yazılı alınır.', 'No single member may decide; decisions are taken in session and in writing.', 'لا يقرر عضو منفردًا؛ فالقرارات تُتخذ في جلسة وكتابيًا.'),
        L('Güvenliği etkileyen kusurda şartlı kabul veremez.', 'Cannot grant a concession for a defect that affects safety.', 'لا تمنح قبولًا مشروطًا لعيب يمسّ السلامة.'),
        L('Kabul ölçütünü kalıcı olarak değiştiremez; kalıcı değişiklik Mühendisliğindir.', 'Cannot change acceptance criteria permanently; permanent changes belong to Engineering.', 'لا تغيّر معايير القبول بصفة دائمة؛ فالتغيير الدائم من اختصاص الهندسة.')
      ],
      iliski: [
        { kim: 'km', m: L('Kalite Müdürü başkanlık eder.', 'Chaired by the Quality Manager.', 'يرأسها مدير الجودة.') },
        { kim: 'kg', m: L('Kalite Güvence Sorumlusu sekreterliği yapar ve karantina kaydını tutar.', 'The Quality Assurance Officer acts as secretary and keeps the quarantine register.', 'يتولى مسؤول ضمان الجودة أمانة اللجنة ويمسك سجل مستودع الموقوفات.') },
        { kim: 'gm', m: L('Üyeler anlaşamazsa konu Genel Müdüre gider; o da güvenlik kusurunda şartlı kabul veremez.', 'If members cannot agree, the matter goes to the General Manager, who likewise cannot grant a concession on a safety defect.', 'إذا لم يتفق الأعضاء يُرفع الأمر إلى المدير العام، وهو كذلك لا يملك منح قبول مشروط لعيب يمسّ السلامة.') }
      ]
    }
  ];

  var AKIS = [
    { id: 'a1', kim: ['h2s', 'h2k'], ad: L('Montaj biter', 'Assembly is completed', 'اكتمال التجميع'),
      m: L('Hat 2 Şefi ürünü, Hat 2 Kontrolcüsünün imzaladığı kartla Nihai Test Birimine teslim eder.', 'The Line 2 Supervisor delivers the product to the Final Test Unit with the route card signed by the Line 2 Inspector.', 'يسلّم رئيس الخط 2 المنتج إلى وحدة الاختبار النهائي مع البطاقة التي وقّعها مراقب جودة الخط 2.') },
    { id: 'a2', kim: ['ntb'], ad: L('Kabul testi', 'Acceptance test', 'اختبار القبول'),
      m: L('Test yazılı prosedüre göre yapılır; sonuç seri numarasıyla kaydedilir ve rapor imzalanır.', 'The test follows the written procedure; the result is recorded against the serial number and the report is signed.', 'يُجرى الاختبار وفق الإجراء المكتوب؛ وتُسجَّل النتيجة مقابل الرقم التسلسلي ويُوقَّع التقرير.') },
    { id: 'a3', kim: ['nm'], ad: L('Son kalite kontrolü', 'Final quality inspection', 'فحص الجودة الأخير'),
      m: L('Nihai Muayene Sorumlusu ürünü, etiketi ve dosyanın eksiksiz olduğunu kontrol eder.', 'The Final Inspection Officer checks the product, the labelling and the completeness of the file.', 'يفحص مسؤول الفحص النهائي المنتج وبطاقته واكتمال ملفه.') },
    { id: 'a4', kim: ['h2s', 'nm'], ad: L('Ambalaj ve mühür', 'Packaging and seal', 'التغليف والختم'),
      m: L('Hat 2 ekibi ürünü sandıklar; Nihai Muayene Sorumlusu sandığı mühürler.', 'The Line 2 team crates the product; the Final Inspection Officer seals the crate.', 'يضع فريق الخط 2 المنتج في صندوقه؛ ويختم مسؤول الفحص النهائي الصندوق.') },
    { id: 'a5', kim: ['uoy'], ad: L('Uygunluk Belgesi', 'Certificate of Conformity', 'شهادة المطابقة'), anahtar: 1,
      m: L('Ürün Onay Yetkilisi dosyayı inceler, açık uygunsuzluk kalmadığını doğrular ve belgeyi imzalar.', 'The Product Release Authority reviews the file, verifies that no nonconformance remains open and signs the certificate.', 'يراجع مسؤول اعتماد المنتج الملف، ويتحقق من عدم بقاء أي عدم مطابقة مفتوح، ويوقّع الشهادة.') },
    { id: 'a6', kim: ['dd'], ad: L('Depoya giriş', 'Receipt into store', 'الإدخال إلى المستودع'),
      m: L('Mühürlü sandık, belgesiyle birlikte Değişim Deposuna girer ve seri numarasıyla kaydedilir.', 'The sealed crate enters the Finished Goods Store with its certificate and is recorded by serial number.', 'يدخل الصندوق المختوم مع شهادته إلى المستودع التبادلي ويُسجَّل بالرقم التسلسلي.') },
    { id: 'a7', kim: ['td', 'gm'], ad: L('Sevk emri', 'Delivery order', 'أمر التسليم'), anahtar: 2,
      m: L('Tedarik ve Depo Müdürü, Genel Müdürün onayladığı dağıtım planına göre sevk emrini düzenler.', 'The Supply and Warehouse Manager issues the delivery order according to the distribution plan approved by the General Manager.', 'يصدر مدير التوريد والمستودعات أمر التسليم وفق خطة التوزيع التي اعتمدها المدير العام.') },
    { id: 'a8', kim: ['dd'], ad: L('Teslim', 'Delivery', 'التسليم'),
      m: L('Depo iki belgeyi birlikte görür, ürünü verir ve teslim alanın imzasını alır.', 'The store sees both documents together, issues the product and obtains the recipient\'s signature.', 'يتحقق المستودع من وجود المستندين معًا، ثم يصرف المنتج ويحصل على توقيع المستلم.') }
  ];

  var AKIS_RET = L('Herhangi bir adımda uygun bulunmayan ürün bekletilir. Yazılı talimatta tanımlı küçük sapma hatta düzeltilir; diğerleri karantina deposuna ayrılır ve akıbetine Uygunsuzluk Değerlendirme Kurulu karar verir.',
    'A product found nonconforming at any step is placed on hold. Minor deviations defined in the written instruction are corrected on the line; all others are segregated to the quarantine store and the Material Review Board decides their disposition.',
    'يوقَف المنتج الذي يتبيّن عدم مطابقته في أي خطوة. تُصحَّح على الخط الانحرافات البسيطة المحددة في التعليمات المكتوبة؛ وما عداها يُعزل في مستودع الموقوفات وتقرر لجنة مراجعة عدم المطابقة مصيره.');

  var ILKELER = [
    { ad: L('Tek sorumlu müdür', 'One accountable manager', 'مدير مسؤول واحد'), m: L('Kaynağı veren ve son hesabı veren tek kişi vardır; kalite de üretim de ona bağlanır.', 'One person provides the resources and answers in the end; both quality and production report to him.', 'شخص واحد يوفر الموارد ويتحمل المسؤولية النهائية؛ وترتبط به الجودة والإنتاج معًا.') },
    { ad: L('Kalite üretimden bağımsızdır', 'Quality is independent of production', 'الجودة مستقلة عن الإنتاج'), m: L('Kontrolcü hattın içinde çalışır ama hat şefinden emir almaz; Kalite Müdürü Genel Müdüre doğrudan ulaşır.', 'The inspector works on the line but takes no orders from the line supervisor; the Quality Manager has direct access to the General Manager.', 'يعمل المراقب على الخط لكنه لا يتلقى أوامر من رئيس الخط؛ ولمدير الجودة اتصال مباشر بالمدير العام.') },
    { ad: L('Ürünü yalnız yazılı yetkisi olan serbest bırakır', 'Only a person authorised in writing releases the product', 'لا يُفرج عن المنتج إلا مخوَّل كتابيًا'), m: L('Yetkinin kapsamı yazılıdır ve geri alınabilir.', 'The scope of the authorisation is written and can be withdrawn.', 'نطاق الصلاحية مكتوب ويمكن سحبه.') },
    { ad: L('Kimse kendi işini onaylamaz', 'Nobody releases his own work', 'لا أحد يعتمد عمله بنفسه'), m: L('Yapan, kontrol eden ve serbest bırakan ayrı kişilerdir.', 'The person who does the work, the one who inspects it and the one who releases it are different people.', 'المنفّذ والفاحص والمعتمِد أشخاص مختلفون.') },
    { ad: L('Uygun olmayan ürün ayrılır, kararı kurul verir', 'Nonconforming product is segregated and a board decides', 'يُعزل المنتج غير المطابق وتقرر اللجنة مصيره'), m: L('Onarım, hurda, iade ya da şartlı kabul tek kişinin kararı olamaz.', 'Repair, scrap, return or concession cannot be one person\'s decision.', 'لا يكون الإصلاح أو الإتلاف أو الإعادة أو القبول المشروط قرار شخص واحد.') },
    { ad: L('Kayıt yoksa onay yok', 'No records, no release', 'لا اعتماد بلا سجلات'), m: L('Her ürünün seri numarası, kontrol imzaları ve test sonucu tek dosyada toplanır.', 'Each product\'s serial number, inspection signatures and test result are gathered in one file.', 'يُجمع في ملف واحد الرقم التسلسلي لكل منتج وتوقيعات فحصه ونتيجة اختباره.') },
    { ad: L('Denetim bulguları doğrudan en üste gider', 'Audit findings go straight to the top', 'نتائج التدقيق تُرفع مباشرة إلى القمة'), m: L('Denetleyen birim, denetlediği işi yürütmez.', 'The auditing unit does not perform the work it audits.', 'الجهة المدقِّقة لا تنفذ العمل الذي تدققه.') },
    { ad: L('Uygunluk kararı ile dağıtım kararı ayrıdır', 'The conformity decision and the distribution decision are separate', 'قرار المطابقة منفصل عن قرار التوزيع'), m: L('Ürünün uygun olduğuna kalite, kime ve ne kadar verileceğine yönetim karar verir.', 'Quality decides that the product conforms; management decides who receives it and how many.', 'الجودة تقرر مطابقة المنتج؛ والإدارة تقرر الجهة المستلمة والكمية.') }
  ];

  var KOLLAR = {
    yonetim: L('Yönetim', 'Management', 'الإدارة'),
    kalite: L('Kalite', 'Quality', 'الجودة'),
    uretim: L('Üretim', 'Production', 'الإنتاج'),
    muhendislik: L('Mühendislik ve Test', 'Engineering and Test', 'الهندسة والاختبار'),
    tedarik: L('Tedarik ve Depo', 'Supply and Warehouse', 'التوريد والمستودعات')
  };

  var api = { MAKAMLAR: MAKAMLAR, AKIS: AKIS, AKIS_RET: AKIS_RET, ILKELER: ILKELER, KOLLAR: KOLLAR };
  g.KT_VERI = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
