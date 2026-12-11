import { archiveOwners } from "./archiveOwners";
import { batchFocus } from "./batchFocus";
import { productQualityWorkspace } from "./productQualityWorkspace";
import { productQualityInline } from "./productQualityInline";
import { terminalQualityActions } from "./terminalQualityActions";
import { qualityActionReasons } from "./qualityActionReasons";
import { suppliers } from "./suppliers";
import { dispatchRouteLoad } from "./dispatchRouteLoad";
import { dispatchAdjustLoad } from "./dispatchAdjustLoad";
import { dispatchRouteSafety } from "./dispatchRouteSafety";
import { dispatchProductSearch } from "./dispatchProductSearch";

export const supportedLanguages = [
  "ar",
  "en",
] as const;

export type SupportedLanguage =
  (typeof supportedLanguages)[number];

export const resources = {
  ar: {
    translation: {
      archiveOwners: archiveOwners.ar,
      batchFocus: batchFocus.ar,
      productQualityWorkspace: productQualityWorkspace.ar,
      productQualityInline: productQualityInline.ar,
      terminalQualityActions: terminalQualityActions.ar,
      qualityActionReasons: qualityActionReasons.ar,
      suppliers: suppliers.ar,
      dispatchRouteLoad: dispatchRouteLoad.ar,
      dispatchAdjustLoad: dispatchAdjustLoad.ar,
      dispatchRouteSafety: dispatchRouteSafety.ar,
      dispatchProductSearch: dispatchProductSearch.ar,
      common: {
        save: "حفظ",
        cancel: "إلغاء",
        confirm: "تأكيد",
        close: "إغلاق",
        refresh: "تحديث",
        edit: "تعديل",
        retry: "إعادة المحاولة",
        back: "رجوع",
        optional: "اختياري",
        loading: "جاري التحميل...",
        saving: "جاري الحفظ...",
        comingSoon: "قريباً",
      },
      nav: {
        home: "الصفحة الرئيسية",
        dispatch: "التوزيع والمناطق",
        inventory: "المخزون والمستودع",
        products: "المنتجات",
        commercialRules: "العروض والضرائب",
        salesReturns: "مرتجعات البيع",
        reports: "الأرشيف والتقارير",
        settings: "الإعدادات",
        accountSettings: "إعدادات الحساب",
        logout: "تسجيل خروج",
        mainNavigation: "التنقل الرئيسي",
        systemAdmin: "مدير النظام",
        inventoryUser: "مستخدم مخزون",
        companyPanel: "لوحة الشركة",
        operationsCenter: "مركز إدارة العمليات",
        locationUnknown: "الموقع غير محدد",
        administrator: "المدير",
        pageInDevelopment: "صفحة «{{page}}» قيد التطوير",
        openNavigation: "فتح قائمة التنقل",
        collapseNavigation: "تصغير القائمة الجانبية",
        expandNavigation: "توسيع القائمة الجانبية",
      },
      access: {
        loading: "جاري تحميل صلاحيات الحساب...",
        failed: "تعذر التحقق من صلاحيات الحساب",
      },
      network: {
        offlineBanner:
          "لا يوجد اتصال بالإنترنت. لن ننفذ أي أمر في الخلفية، ومدخلاتك المحفوظة لن تضيع.",
        offline:
          "لا يوجد اتصال بالإنترنت. أعد المحاولة بعد عودة الشبكة.",
        timeout:
          "لم يصل رد من السيرفر ضمن المهلة. أعد المحاولة؛ النظام سيستخدم نفس رقم العملية لمنع التكرار.",
        invalidResponse:
          "وصلت استجابة غير صالحة من السيرفر.",
        sessionExpired: "انتهت الجلسة.",
        refreshFailed: "تعذر تجديد الجلسة.",
        serverError: "تعذر إكمال الطلب.",
      },
      products: {
        title: "المنتجات",
        subtitle:
          "أضف المنتج وسعره في عملية واحدة، والنظام يتكفل بالتفاصيل الداخلية.",
        searchPlaceholder:
          "ابحث بالمنتج أو العائلة أو SKU أو الباركود...",
        filters: {
          show: "الفلاتر والفرز",
          button: "الفلاتر",
          hide: "إخفاء الفلاتر",
          clear: "مسح الفلاتر",
          active: "الفلاتر النشطة",
          remove: "إزالة {{filter}}",
          all: "الكل",
          family: "العائلة",
          familySearch:
            "ابحث عن عائلة للفلترة...",
          familyLoadFailed:
            "تعذر تحميل خيارات العائلات. اضغط لإعادة المحاولة.",
          warehouses: "التواجد في المستودعات",
          warehousesAll: "كل المستودعات",
          warehousesSelected: "{{count}} مستودعات محددة",
          warehouseSearch: "ابحث باسم أو كود المستودع...",
          warehouseIntersectionHint:
            "يعرض المنتجات الموجودة فعليًا في جميع المستودعات المحددة.",
          warehouseLoadFailed: "تعذر تحميل المستودعات. اضغط لإعادة المحاولة.",
          warehouseEmpty: "لا توجد مستودعات مطابقة.",
          warehouseSearchMore: "ابحث للوصول إلى مستودعات أخرى.",
          warehouseSelectionLimit: "يمكن اختيار حتى 20 مستودعًا.",
          clearWarehouses: "مسح المستودعات",
          lifecycle: "حالة المنتج",
          trackingType: "نوع التتبع",
          compatibility: "بنية المنتج",
          barcode: "الباركود",
          price: "السعر",
          lot: "تتبع التشغيلات",
          expiry: "تتبع الصلاحية",
          sort: "الترتيب",
          more: "فلاتر إضافية",
          hideMore: "إخفاء الفلاتر الإضافية",
          sortBy: "الترتيب حسب",
          sortDirection: "اتجاه الترتيب",
          simple: "بنية قياسية",
          advanced: "متقدمة أو غير قياسية",
          present: "موجود",
          missing: "غير موجود",
          barcodePresent: "لديه باركود",
          barcodeMissing: "بدون باركود",
          pricePresent: "لديه سعر",
          priceMissing: "بدون سعر",
          tracked: "مُتتبّع",
          notTracked: "غير مُتتبّع",
          ascending: "تصاعدي",
          descending: "تنازلي",
          sortOptions: {
            activeFirst: "الحالة: النشطة أولاً",
            retiringFirst: "الحالة: قيد الإيقاف أولاً",
            newest: "الأحدث إضافة",
            oldest: "الأقدم إضافة",
            nameAsc: "اسم المنتج: أ إلى ي",
            nameDesc: "اسم المنتج: ي إلى أ",
            familyAsc: "العائلة: أ إلى ي",
            familyDesc: "العائلة: ي إلى أ",
            skuAsc: "SKU: A إلى Z / 0 إلى 9",
            skuDesc: "SKU: Z إلى A / 9 إلى 0",
          },
          trackingTypes: {
            NONE: "بدون تتبع",
            LOT: "تشغيلات فقط",
            EXPIRY: "صلاحية فقط",
            LOT_EXPIRY: "تشغيلات وصلاحية",
          },
          sortFields: {
            id: "الأقدم / رقم السجل",
            name: "اسم المنتج",
            family: "العائلة",
            sku: "SKU",
            lifecycle: "حالة المنتج",
          },
        },
        addProduct: "إضافة منتج",
        catalogTools: "أدوات الكتالوج",
        importFile: "استيراد ملف",
        families: "العائلات",
        advancedPricing: "التسعير المتقدم",
        advancedPricingHint:
          "مؤجل للنسخة الثانية (V2).",
        advancedUom: {
          action: "إدارة وحدات القياس المتقدمة",
          deferredHint:
            "مؤجل للنسخة الثانية (V2) حتى يكتمل مسار المسودة والإعداد والنشر.",
          productAction: "إدارة وحدات القياس",
          title: "إدارة وحدات القياس المتقدمة",
          description:
            "استخدم هذه الصفحة فقط للمنتجات التي تحتاج تحويلات UOM تتجاوز المسار المبسط. بنية الوحدات تصبح للقراءة فقط بعد نشر الصنف.",
          back: "العودة إلى المنتجات",
          searchPlaceholder: "ابحث باسم SKU أو رمزه...",
          noAccess: "لا تملك صلاحية قراءة كتالوج المنتجات.",
          variantsLoadFailed: "تعذر تحميل أصناف الكتالوج.",
          noVariants: "لا توجد أصناف مطابقة.",
          selectVariant: "اختر SKU لعرض تحويلات وحدات القياس.",
          variantLoadFailed: "تعذر تحميل الصنف المطلوب.",
          variantNotFound: "الصنف المطلوب غير موجود أو لم يعد متاحاً.",
          baseUom: "وحدة الأساس",
          lockedAfterPublish:
            "تم نشر هذا الصنف، لذلك أصبحت بنية وحدات القياس غير قابلة للتعديل حفاظاً على السجل التشغيلي. يمكنك مراجعة التحويلات فقط.",
          draftEditable:
            "هذا الصنف ما زال مسودة، ويمكن تعديل تحويلات وحدات القياس قبل النشر.",
          readOnly:
            "يمكنك مراجعة التحويلات، لكن تعديلها يتطلب صلاحية إدارة الكتالوج.",
          conversions: "تحويلات وحدات القياس",
          conversionsLoadFailed: "تعذر تحميل تحويلات وحدات القياس.",
          noConversions: "لا توجد تحويلات مسجلة لهذا الصنف.",
          addConversion: "إضافة تحويل",
          editConversion: "تعديل التحويل",
          from: "من وحدة",
          to: "إلى وحدة",
          chooseUom: "اختر وحدة...",
          uomRequired: "اختر وحدة قياس.",
          invalidValue: "أدخل قيمة صالحة.",
          numerator: "البسط",
          denominator: "المقام",
          scale: "دقة الكمية",
          uomsLoadFailed: "تعذر تحميل دليل وحدات القياس.",
          saved: "تم حفظ تحويل وحدة القياس.",
          saveFailed: "تعذر حفظ تحويل وحدة القياس.",
          pendingRetry:
            "نتيجة المحاولة السابقة غير مؤكدة. يجب إعادة إرسال نفس الأمر قبل السماح بتغيير القيم.",
          pendingBlocked:
            "تعذر التحقق من الأمر المعلّق المحفوظ. أوقفت التعديلات لحماية البيانات من التكرار.",
        },
        quickCreate: {
          advancedTitle: "إعدادات متقدمة",
          advancedHint:
            "غيّر إعدادات رقم التشغيلة والصلاحية لهذا المنتج فقط عند الحاجة.",
          clearFamilySearch:
            "مسح بحث العائلة",
          packageTypeLabel:
            "نوع التجميع الخارجي",
          unitsPerPackage:
            "عدد الوحدات الأساسية داخل {{package}}",
          packagePrice:
            "سعر بيع {{package}}",
          packageBarcode:
            "باركود {{package}}",
          showAdvanced: "عرض الإعدادات",
          hideAdvanced: "إخفاء الإعدادات",
          trackingAdvancedHint:
            "يستخدم المنتج افتراضيات الشركة. افتح الإعدادات المتقدمة فقط إذا احتجت استثناءً لهذا المنتج.",
          systemManagedHint:
            "في الإنشاء السريع يولّد النظام SKU ويطبق دورة النشر المعتمدة تلقائياً. يمكنك مراجعة الهوية والحالة بعد الحفظ من تفاصيل المنتج.",
        },
        emptyTitle: "لا توجد منتجات بعد",
        emptyDescription:
          "أضف منتجاً أو استورد ملفاً.",
        states: {
          loadingTitle: "جاري تحميل المنتجات",
          loadingDescription:
            "نجهّز قائمة المنتجات الحالية.",
          filteredEmptyTitle:
            "لا توجد منتجات تطابق هذا العرض",
          filteredEmptyDescription:
            "عدّل البحث أو أزل بعض الفلاتر لعرض نتائج أخرى.",
          clearCriteria:
            "مسح البحث والفلاتر",
          offlineTitle:
            "لا يوجد اتصال بالإنترنت",
          offlineDescription:
            "تعذر تحميل المنتجات الآن. أعد المحاولة بعد عودة الاتصال.",
          offlineCachedDescription:
            "أنت غير متصل الآن. نعرض آخر بيانات متاحة ولن يتم تحميل صفحات جديدة حتى يعود الاتصال.",
          permissionTitle:
            "لم تعد لديك صلاحية لعرض المنتجات",
          permissionDescription:
            "تم تحديث صلاحيات حسابك. سيتم تطبيق صلاحية الوصول المعتمدة من النظام.",
          refreshFailedDescription:
            "تعذر تحديث قائمة المنتجات. نعرض آخر بيانات ناجحة ويمكنك إعادة المحاولة.",
        },
        tableStatus: {
          column: "الحالة",
          productLabel: "المنتج",
          salesLabel: "البيع",
          lifecycle: { ACTIVE: "نشط", RETIRING: "موقوف", ARCHIVED: "مؤرشف" },
          sales: { NONE: "متاح للبيع", SALES_HOLD: "موقوف مؤقتًا", RECALL: "موقوف بسبب مشكلة" },
        },
        commercialStatus: {
          label: "الحالة",
          available: "متاح للبيع",
          stopped: "موقوف",
          outOfUse: "خارج الاستخدام",
          archived: "مؤرشف",
          reasonLabel: "سبب الإيقاف",
          reasons: {
            draft: "غير مفعّل بعد",
            temporary: "إيقاف مؤقت",
            requiresAction: "يتطلب معالجة",
            pendingArchive: "خارج الاستخدام",
          },
          hints: {
            available: "المنتج يعمل بشكل طبيعي ويمكن بيعه.",
            stopped: "المنتج غير متاح للبيع حاليًا. السبب أدناه يوضح نوع الإيقاف وما يمكن فعله.",
            outOfUse: "تم إيقاف هذا المنتج دائمًا. لا يُسمح ببيع أو تحميل أو توريد جديد، بينما يبقى السجل والآثار التشغيلية محفوظة ويمكن إعادة المنتج للاستخدام إذا تغير القرار.",
            archived: "المنتج خارج التشغيل اليومي ومحفوظ بكامل تاريخه.",
          },
          reasonHints: {
            draft: "لم يتم تفعيل المنتج بعد.",
            temporary: "إيقاف قصير يمكن الرجوع عنه مباشرة.",
            requiresAction: "الإيقاف مرتبط بمشكلة يجب معالجتها قبل إعادة البيع.",
            pendingArchive: "المنتج خارج الاستخدام، وسجله ما زال محفوظًا داخل الكتالوج.",
          },
          secondary: {
            pendingArchive: "بعد إنهاء سبب الإيقاف الحالي سيبقى المنتج موقوفًا دائمًا حتى تختار إعادته للاستخدام؛ الأرشفة مؤجلة لنسخة V2.",
          },
          batchRestrictionWarning: "المنتج نشط، لكن {{count}} تشغيلة غير متاحة للبيع.",
          batchRestrictionReason: "السبب: {{reason}}",
          batchRestrictionOpen: "فتح التشغيلة المتأثرة",
          batchRestrictionOpenList: "فتح التشغيلات",
          batchRestrictionStates: {
            QUARANTINED: "معزولة للفحص",
            BLOCKED: "محظورة",
            RECALLED: "مستبعدة نهائيًا من البيع",
          },
          stopOptionsTitle: "خيارات الإيقاف",
          availableActionsTitle: "ماذا تريد أن تفعل؟",
        },
        summary: {
          title: "ملخص الكتالوج",
          scope: "إجماليات الشركة",
          total: "كل المنتجات",
          available: "متاح للبيع",
          stopped: "موقوف",
          retiring: "منتجات موقوفة",
          archived: "مؤرشف",
          sales_restricted: "البيع الموقوف",
          families: "العائلات",
          error: "تعذر تحميل ملخص الكتالوج.",
        },
        columns: {
          product: "المنتج",
          family: "العائلة",
          package: "العبوة",
          unitsPerPackage: "الوحدات / العبوة",
          tracking: "التتبع",
          lifecycle: "حالة المنتج",
          unitBarcode: "باركود الحبة",
          packageBarcode: "باركود العبوة",
          packagePrice: "سعر بيع العبوة",
          unitPrice: "سعر بيع الحبة",
          action: "الإجراء",
        },
        displayPreferences: {
          action: "تخصيص العرض",
          title: "تفضيلات عرض المنتجات",
          userScopedHint:
            "هذه التفضيلات تخص حسابك داخل هذه الشركة فقط، ولا تغيّر بيانات المنتج أو إعدادات الشركة.",
          visibleColumns: "الأعمدة الظاهرة",
          fixedColumnsHint:
            "هوية المنتج وحالته والإجراءات الأساسية تبقى ظاهرة دائماً.",
          density: "كثافة الجدول",
          densities: {
            comfortable: "مريح",
            compact: "مضغوط",
          },
          defaultSort: "الفرز الافتراضي",
          detailSections: "أقسام تفاصيل المنتج",
          restoreDefaults: "استعادة الافتراضي",
          saved: "تم حفظ تفضيلات العرض.",
          saveFailed: "تعذر حفظ تفضيلات العرض.",
          columns: {
            package: "العبوة",
            unitsPerPackage: "الوحدات / العبوة",
            tracking: "ملخص التتبع",
            lifecycle: "حالة المنتج",
            unitBarcode: "باركود الحبة",
            packageBarcode: "باركود العبوة",
            packagePrice: "سعر بيع العبوة",
            unitPrice: "سعر بيع الحبة"
          },
          detailSectionsOptions: {
            package: "العبوة ووحدات القياس",
            tracking: "التتبع",
            barcodes: "الباركود",
            pricing: "التسعير",
            compatibility: "التوافق",
          },
        },
        editPrice: "تعديل سعر البيع",
        productLocationsV1Disabled: "تحكم متقدم غير مفعل في V1 — يحدد السماح بتوريد هذا الصنف أو صرفه حسب المستودع.",
        purchaseReference: {
          action: "تعديل تكلفة الشراء المرجعية",
          title: "تكلفة الشراء المرجعية",
          amount: "تكلفة الشراء",
          purchaseUnit: "وحدة الشراء",
          revision: "رقم المراجعة",
          help: "هذه قيمة مرجعية للتوريد القادم فقط. لن تتغير الفواتير القديمة أو تكلفة المخزون المحاسبية أو أسعار البيع.",
          pending: "طلب الحفظ السابق لم تُحسم نتيجته. أعد نفس الطلب دون تغيير المبلغ أو الوحدة.",
          retry: "إعادة نفس الطلب",
          save: "حفظ التكلفة المرجعية",
          saved: "تم تحديث تكلفة الشراء المرجعية.",
          loadFailed: "تعذر تحميل التكلفة المرجعية. أعد فتح النافذة.",
          saveFailed: "تعذر حفظ التكلفة المرجعية. أعد نفس الطلب.",
          conflict: "عدّل مستخدم آخر هذه التكلفة. أغلق النافذة ثم راجع القيمة الأحدث قبل التعديل.",
        },
        rename: {
          action: "تعديل اسم المنتج",
          title: "تعديل اسم المنتج",
          description:
            "سيتم تغيير الاسم الظاهر للمنتج فقط. لن تتغير العائلة أو الكود أو السعر أو التغليف أو إعدادات التتبع.",
          label: "اسم المنتج الجديد",
          save: "حفظ الاسم",
          retry: "إعادة إرسال نفس التعديل",
          saved: "تم تحديث اسم المنتج.",
          pendingRetry:
            "نتيجة المحاولة السابقة غير مؤكدة. تم قفل الاسم لحماية العملية؛ أعد إرسال نفس التعديل.",
          pendingBlocked:
            "تعذر التحقق من عملية تغيير الاسم المحفوظة. أوقفت التعديل لحماية البيانات من التكرار.",
          errors: {
            required: "أدخل اسم المنتج.",
            unchanged: "الاسم الجديد مطابق للاسم الحالي.",
            saveFailed: "تعذر تحديث اسم المنتج.",
          },
        },
        familyReassign: {
          action: "نقل إلى عائلة أخرى",
          title: "تغيير عائلة المنتج",
          description:
            "اختر العائلة الجديدة من القائمة، أو ابحث باسمها داخل نفس القائمة.",
          current: "العائلة الحالية",
          search: "البحث عن عائلة",
          searchPlaceholder:
            "اكتب اسم العائلة للعثور عليها",
          target: "العائلة الجديدة",
          targetPlaceholder: "اختر عائلة",
          pendingTarget: "العائلة رقم {{id}}",
          save: "حفظ العائلة",
          retry: "إعادة إرسال نفس النقل",
          saved: "تم تحديث عائلة المنتج.",
          historyHint:
            "يمكن تغيير العائلة للمنتج النشط أو المنتج الموقوف فقط، بشرط ألا يكون قد تم تسجيل أي تشغيلة مخزون له.",
          pendingRetry:
            "نتيجة المحاولة السابقة غير مؤكدة. تم قفل الاختيار لحماية العملية؛ أعد إرسال نفس النقل.",
          pendingBlocked:
            "تعذر التحقق من عملية نقل العائلة المحفوظة. أوقفت التعديل لحماية البيانات من التكرار.",
          errors: {
            targetRequired: "اختر عائلة جديدة.",
            unchanged: "العائلة المختارة هي العائلة الحالية.",
            historyLocked:
              "لا يمكن تغيير العائلة بعد وجود سجل تشغيلات لهذا المنتج.",
            lifecycleLocked:
              "حالة المنتج الحالية لا تسمح بتغيير العائلة.",
            saveFailed: "تعذر تحديث عائلة المنتج.",
          },
        },
        details: {
          open: "عرض التفاصيل",
          title: "تفاصيل المنتج",
          actions: "إجراءات المنتج",
          expand: "توسيع التفاصيل",
          compact: "تصغير التفاصيل",
          tabs: {
            label: "أقسام تفاصيل المنتج",
            overview: "نظرة عامة",
            tracking: "التتبع والباركود",
          },
          identity: "هوية المنتج",
          skuLockedPublished:
            "رمز SKU مقفل بعد النشر. يمكن تعديله فقط عندما يكون المتغير بحالة مسودة (DRAFT) من إدارة الكتالوج المتقدمة.",
          lifecycle: "حالة المنتج",
          operationalHold:
            "حالة البيع",
          lifecycleModes: {
            DRAFT: "مسودة",
            ACTIVE: "نشط",
            RETIRING: "موقوف",
            ARCHIVED: "مؤرشف",
          },
          holdModes: {
            NONE: "متاح للبيع",
            SALES_HOLD: "موقوف مؤقتًا",
            RECALL: "موقوف لحين المعالجة",
          },
          package: "العبوة",
          structure: "بنية المنتج",
          baseUnit: "وحدة المخزون الأساسية",
          packageConversion:
            "1 {{package}} = {{units}} {{base}}",
          unitOnlyStructure:
            "هذا المنتج يُخزّن ويباع مباشرة بوحدة {{base}} بدون عبوة خارجية.",
          packageStructureLockedPublished:
            "بنية الوحدة/العبوة مقفلة بعد النشر. راجع إدارة الوحدات المتقدمة للتفاصيل؛ التعديلات البنيوية متاحة فقط ضمن الحالات التي يسمح بها الكتالوج.",
          advancedUomManaged:
            "يُدار عبر الوحدات المتقدمة",
          tracking: "التتبع",
          barcodes: "الباركود",
          pricing: "التسعير",
          packageBarcodeRelation: "علاقة باركود العبوة",
          packageBarcodeShared: "تستخدم العبوة باركود الوحدة نفسه.",
          packageBarcodeSeparate: "للعبوة باركود مستقل.",
          packageBarcodeMissing: "لا يوجد باركود مسجل للعبوة.",
          compatibility: "التوافق",
          simpleCompatible:
            "هذا المنتج متوافق مع مسار المنتجات المبسط ويمكن إدارته من هذه الصفحة.",
          advancedOnly:
            "هذا المنتج يحتوي إعدادات متقدمة؛ اعرض تفاصيله هنا واستخدم الإدارة المتقدمة عند الحاجة للتعديل.",
          notSet: "غير محدد",
        },
        lifecycleManager: {
          action: "حالة المنتج",
          title:
            "حالة المنتج — {{name}}",
          loadFailed:
            "تعذر تحميل حالة المنتج الحالية.",
        },
        barcodeManager: {
          action: "إدارة الباركود",
          title: "إدارة الباركود — {{name}}",
          change: "تغيير",
          set: "تعيين باركود",
          active: "فعال",
          noActive: "لا يوجد باركود فعال حالياً.",
          restorePrevious: "استخدام {{barcode}} مجددًا",
          unitBarcode: "باركود الحبة",
          unitBarcodeHint: "الباركود الرئيسي الذي يُستخدم عند مسح الوحدة الأساسية.",
          packageBarcode: "باركود الكرتونة",
          packageBarcodeHint: "الباركود الرئيسي الخاص بالكرتونة.",
          packageSharedHint: "هذه الكرتونة مضبوطة لاستخدام باركود الحبة نفسه.",
          packageSharesUnit: "تستخدم نفس باركود الحبة.",
          makePackageIndependent: "تعيين باركود مستقل",
          packageIndependentHint: "أدخل باركود الكرتونة فقط. النظام يفصلها عن باركود الحبة ويحفظ التغيير بأمان.",
          packageIndependentSuccess: "تم تعيين باركود مستقل للكرتونة.",
          packageIndependentPending: "هناك محاولة سابقة لتعيين باركود مستقل لم تُحسم نتيجتها. أعد إرسال نفس القيمة بأمان.",
          history: "تاريخ الباركود",
          historyDescription: "السجل السابق محفوظ للتدقيق فقط ولا يظهر في العمل اليومي.",
          historyEmpty: "لا يوجد تاريخ باركود لهذا المنتج بعد.",
          currentStatus: "يستخدم الآن",
          additionalActive: "إضافي فعال",
          previousStatus: "سابق",
          historyPeriod: "من {{from}} إلى {{to}}",
          now: "الآن",
          useAgain: "استخدام مجددًا",
          removeFromProduct: "إزالة من المنتج",
          removeConfirm: "بعد الإزالة لن يتعرف النظام على هذا الباركود لهذا المنتج. لن نحذف تاريخه ويمكن استخدامه مجددًا لاحقًا.",
          confirmRemove: "نعم، أزله",
          removed: "تمت إزالة الباركود من المنتج مع الاحتفاظ بتاريخه.",
          newValue: "الباركود الجديد",
          replaceHint: "احفظ فقط. النظام يؤرشف الباركود السابق ويجعل الجديد فعالاً تلقائياً.",
          replaced: "تم تغيير الباركود مع الاحتفاظ بالتاريخ.",
          replacePending: "هناك تغيير باركود سابق لم تُحسم نتيجته. أعد إرسال نفس القيمة لتأكيد النتيجة بأمان.",
          advanced: "خيارات الباركود المتقدمة",
          advancedHint: "للحالات الخاصة فقط: باركودات إضافية لنفس الوحدة، نوع المعيار، والسجل التاريخي. إذا استُخدم نفس الرقم مجددًا لاحقًا، يظهر كسجل فعالية جديد حتى يبقى التاريخ القديم محفوظًا.",
          current: "الباركودات الحالية",
          none: "لا توجد باركودات مسجلة.",
          add: "إضافة باركود",
          scope: "الوحدة المرتبطة",
          unit: "وحدة الأساس",
          package: "العبوة",
          type: "نوع الباركود",
          types: {
            INTERNAL: "داخلي — رمز خاص بالشركة",
            EAN8: "EAN-8 — باركود قياسي من 8 أرقام",
            EAN13: "EAN-13 — باركود تجزئة من 13 رقماً",
            UPC_A: "UPC-A — باركود تجزئة من 12 رقماً",
            GTIN14: "GTIN-14 — باركود عبوات من 14 رقماً",
            GS1_128: "GS1-128 — باركود لوجستي للتشغيلة والصلاحية",
          },
          value: "قيمة الباركود",
          makePrimary: "تعيينه باركوداً أساسياً لهذه الوحدة",
          primary: "أساسي",
          inactive: "غير فعال",
          deactivate: "تعطيل",
          save: "إضافة الباركود",
          added: "تمت إضافة الباركود.",
          deactivated: "تم تعطيل الباركود مع الاحتفاظ بسجله.",
          loadMore: "تحميل المزيد",
          pendingRetry:
            "هناك محاولة سابقة نتيجتها غير مؤكدة. الحقول مقفلة حتى تعيد نفس الطلب بأمان.",
          pendingBlocked:
            "تعذر التحقق من الطلب المعلّق المحفوظ. تم إيقاف إنشاء باركود جديد حتى تتم تسوية الطلب بدون مخاطرة التكرار.",
          retryPending: "إعادة إرسال الطلب المعلّق",
          sharedPackageHint:
            "باركود العبوة مرتبط حالياً بباركود وحدة الأساس. إضافة باركود عبوة مستقل تتطلب أولاً تغيير سياسة الباركود من الإدارة المتقدمة.",
          historyHint:
            "هذا سجل متقدم. المسار العادي يغيّر الباركود بخطوة واحدة ويحفظ التاريخ تلقائياً.",
          loadFailed: "تعذر تحميل باركودات المنتج.",
          saveFailed: "تعذر حفظ تغيير الباركود.",
        },
        addTitle: "إضافة منتج",
        productName: "اسم المنتج",
        productNamePlaceholder:
          "مثال: شيبس لولو جبنة 20غ",
        family: "العائلة",
        familyPlaceholder:
          "اختر عائلة أو اكتب اسماً جديداً",
        familyModeLabel:
          "طريقة ربط العائلة",
        familyMode: {
          none: "بدون عائلة",
          existing: "عائلة موجودة",
          new: "عائلة جديدة",
        },
        familyExistingPlaceholder:
          "ابدأ بكتابة اسم العائلة ثم اخترها من القائمة",
        familyNewPlaceholder:
          "اكتب اسم العائلة الجديدة",
        familyExistingHint:
          "لن يتم إنشاء عائلة جديدة من هذا الخيار؛ يجب اختيار عائلة موجودة مطابقة.",
        familyNewHint:
          "سيتم إنشاء عائلة جديدة بهذا الاسم وربط المنتج بها.",
        familyNoneHint:
          "سيتم إنشاء المنتج بدون ربطه بعائلة.",
        noOuterPackage: "يباع بالحبة فقط",
        hasOuterPackage: "له عبوة أكبر",
        packagingModeLabel:
          "طريقة البيع والتعبئة",
        packagingMode: {
          withPackage: "{{package}} + وحدة أساسية",
          unitOnly: "وحدة أساسية فقط",
        },
        packageType: "نوع العبوة",
        unitsPerPackage:
          "عدد الحبات داخل العبوة",
        packagePrice: "سعر بيع العبوة",
        unitPrice: "سعر بيع الحبة",
        packagePricePlaceholder:
          "اتركه فارغاً إذا أدخلت سعر الحبة",
        unitPricePlaceholder:
          "إذا تركته فارغاً سيتم حسابه تلقائياً",
        derivedPrice:
          "النظام سيحسب السعر الناقص تلقائياً.",
        independentPrices:
          "سيتم اعتماد السعرين كما أدخلتهما حتى لو لم يتطابقا حسابياً.",
        barcodeSection: "الباركود",
        unitBarcode: "باركود الحبة",
        packageBarcode: "باركود العبوة",
        copyBarcode:
          "نسخ باركود الحبة",
        copiedBarcode: "تم نسخ الباركود",
        saveProduct: "حفظ المنتج",
        savePrice: "حفظ سعر البيع",
        priceHelp:
          "أدخل سعراً واحداً ليحسب النظام الآخر، أو أدخل السعرين ليتم اعتمادهما كما هما.",
        draftRestored:
          "استعدنا المنتج الذي كنت تعمل عليه.",
        pendingCreateRestored:
          "استعدنا طلب إنشاء لم تُحسم نتيجته بعد. النموذج يعرض نفس القيم الأصلية ويجب إعادة نفس الطلب قبل تغييرها.",
        offlineSaveHint:
          "مدخلات المنتج محفوظة على هذا الجهاز حتى ينجح الحفظ أو تلغي العملية.",
        familiesTitle: "إدارة العائلات",
        familiesDescription:
          "العائلة تجمع أحجام أو نكهات أو نسخ المنتج تحت اسم واحد، بينما يبقى كل صنف مستقلاً بالسعر والمخزون والباركود.",
        newFamilyTitle: "عائلة جديدة",
        newFamilyPlaceholder: "اسم العائلة",
        addFamily: "إضافة العائلة",
        familySearchPlaceholder: "ابحث عن عائلة...",
        familyPrevious: "السابق",
        familyNext: "التالي",
        variantCount: "{{count}} صنف",
        noFamilies: "لا توجد عائلات بعد.",
        noMatchingFamilies: "لا توجد عائلات مطابقة للبحث.",
        familyPendingRetry:
          "يوجد طلب عائلة سابق لم تُحسم نتيجته. أعد إرسال نفس الطلب لتسويته بأمان.",
        familyPendingBlocked:
          "تعذر التحقق من طلب العائلة المعلّق. تم إيقاف إرسال طلب جديد حتى تتم تسويته بدون مخاطرة التكرار.",
        clearFamilyName: "مسح اسم العائلة",
        deleteFamily: "حذف العائلة",
        familyDeleteConfirm: "حذف نهائي",
        retryFamilyDelete: "إعادة محاولة الحذف",
        familyDeleteQuestion: "حذف هذه العائلة نهائياً؟",
        familyDeleteQuestionNamed:
          "حذف العائلة «{{name}}» نهائياً؟",
        familyDeleteBlocked:
          "لا يمكن حذف العائلة ما دام فيها منتجات. انقل المنتجات إلى عائلة أخرى أولاً.",
        familyDeletePending:
          "نتيجة حذف العائلة غير محسومة. أعد محاولة نفس الحذف بأمان.",
        familyDeletePendingNamed:
          "نتيجة حذف العائلة «{{name}}» غير محسومة. أعد محاولة نفس الحذف بأمان.",
        familyDeletePendingBlocked:
          "تعذر التحقق من طلب حذف العائلة المعلّق. تم إيقاف الحذف حتى تتم تسويته بدون مخاطرة.",
        familyDeleted: "تم حذف العائلة نهائياً.",
        importTitle: "استيراد المنتجات",
        importStages: {
          label: "مراحل الاستيراد",
          upload: "الملف",
          mapping: "المطابقة",
          processing: "التنفيذ",
          result: "النتيجة",
        },
        importIntro:
          "يدعم CSV وExcel. ترتيب الأعمدة لا يهم، وإذا لم نتعرف على عمود لن نخمن؛ سنطلب منك ربطه قبل الاستيراد.",
        importTrackingTitle:
          "الإعداد الافتراضي للخانات الفارغة",
        importTrackingHint:
          "يستخدم الاستيراد إعدادات الشركة تلقائياً للخانات الفارغة. افتح الخيارات المتقدمة فقط إذا كان هذا الملف يحتاج استثناءً.",
        importTrackingSummary:
          "التشغيلة: {{lot}} — الصلاحية: {{expiry}}",
        importTrackingCompanyScope:
          "مأخوذ تلقائياً من إعدادات الشركة.",
        importTrackingCustomScope:
          "مخصص لهذا الملف فقط.",
        importTrackingChange:
          "خيارات متقدمة لهذا الاستيراد",
        importTrackingReset:
          "العودة لإعدادات الشركة",
        importTrackingOnlyThisImport:
          "هذا يغيّر فقط قيمة الخانات الفارغة في هذا الاستيراد. أي قيمة صريحة داخل صف المنتج تبقى هي المعتمدة.",
        importTrackingOverrideHint:
          "القيمة المكتوبة داخل صف المنتج لها الأولوية، والخانة الفارغة تستخدم هذا الافتراضي.",
        importTrackingValueHint:
          "داخل Excel: {{defaultValue}} / {{none}} / {{optional}} / {{required}}. ترك الخلية فارغة = {{defaultValue}}.",
        importTrackingInspectingFile:
          "جاري فحص خانات رقم التشغيلة وتاريخ الصلاحية داخل الملف...",
        importTrackingNoFallback:
          "كل صفوف المنتجات تحدد إعداد رقم التشغيلة وتاريخ الصلاحية. لا تحتاج لاختيار إعداد افتراضي إضافي.",
        importTrackingFallbackNeededTitle:
          "حدد فقط طريقة التعامل مع الخانات الفارغة",
        importTrackingFallbackNeededBody:
          "هذه الخيارات تطبق فقط على الخلايا الفارغة أو «استخدام الافتراضي». أي قيمة مكتوبة داخل الملف تبقى كما هي.",
        importTrackingFallbackCounts:
          "خانات التشغيلة الفارغة: {{lot}} — خانات الصلاحية الفارغة: {{expiry}}",
        importTrackingFallbackUnknownTitle:
          "تعذر تحديد كل أعمدة التتبع قبل بدء الاستيراد",
        importTrackingFallbackUnknownBody:
          "اختر طريقة التعامل مع أي خانات تتبع فارغة. المطابقة والتحقق النهائيان سيبقيان من مسؤولية النظام.",
        importTrackingFallbackUsingCompany:
          "الخانات الفارغة فقط ستستخدم إعدادات الشركة الحالية.",
        trackingDefaultsLoading:
          "جاري تحميل الإعدادات الافتراضية للتشغيلة والصلاحية...",
        tracking: {
          createTitle: "رقم التشغيلة وتاريخ الصلاحية",
          createHint:
            "يستخدم هذا المنتج إعدادات الشركة الافتراضية تلقائياً. غيّرها فقط إذا كان يحتاج إعداداً مختلفاً.",
          createSummary:
            "رقم التشغيلة: {{lot}} — تاريخ الصلاحية: {{expiry}}",
          createCompanyScope:
            "يتم الآن استخدام إعدادات الشركة الافتراضية.",
          createCustomScope:
            "تم تخصيص الإعداد لهذا المنتج فقط.",
          createChange:
            "تخصيص لهذا المنتج",
          createReset:
            "استخدام افتراضيات الشركة",
          createOnlyThisProduct:
            "أي تغيير هنا يخص هذا المنتج فقط ولا يغيّر الإعداد الافتراضي للشركة أو المنتجات الأخرى.",
          createDefaultHint:
            "هذا الاختيار يخص المنتج الجديد فقط ولا يغيّر الإعداد الافتراضي لباقي منتجات الشركة.",
          simple: {
            lotRequired: "رقم التشغيلة إلزامي",
            expiryRequired: "تاريخ الصلاحية إلزامي",
            required: "سيطلبه النظام عند كل توريد.",
            optional: "غير إلزامي؛ يُسجّل إذا كان موجوداً.",
            notUsed: "غير مستخدم حالياً. يمكن تغييره من الخيارات المتقدمة.",
            advanced: "خيارات متقدمة",
            advancedHint:
              "استخدمها فقط للحالات الخاصة: اختياري، إلزامي، أو غير مستخدم. هذه القيم نفسها محفوظة في النظام ولا تتغير.",
          },
          lotLabel: "رقم التشغيلة",
          lotHelp:
            "هو الرقم المطبوع من المصنع لتمييز مجموعة إنتاج واحدة. عند استلام المنتج، هل تريد أن يطلب النظام تسجيل هذا الرقم؟ إذا اخترت «إلزامي» فلن يكتمل التوريد بدون رقم التشغيلة.",
          lotModes: {
            NONE: "بدون — لا يُطلب رقم تشغيلة",
            OPTIONAL: "اختياري — يُسجّل إذا كان موجوداً",
            REQUIRED: "إلزامي — يجب تسجيله عند كل توريد",
          },
          importValues: {
            NONE: "لا",
            OPTIONAL: "اختياري",
            REQUIRED: "إلزامي",
          },
          shortLot: "رقم التشغيلة",
          shortExpiry: "تاريخ الصلاحية",
          shortModes: {
            NONE: "بدون",
            OPTIONAL: "اختياري",
            REQUIRED: "إلزامي",
          },
          lotExample:
            "مثال: A123 وB456 رقما دفعتين مختلفتين من نفس المنتج.",
          expiryLabel: "تاريخ الصلاحية",
          expiryHelp:
            "عند استلام المنتج، هل تريد أن يطلب النظام تسجيل تاريخ انتهاء الصلاحية حتى يتابع تنبيهات الصلاحية وقرب الانتهاء؟",
          expiryModes: {
            NONE: "بدون — لا يُطلب تاريخ صلاحية",
            OPTIONAL: "اختياري — يُسجّل إذا كان موجوداً",
            REQUIRED: "إلزامي — يجب تسجيله عند كل توريد",
          },
          expiryExample:
            "مثال: الأغذية غالباً لها تاريخ صلاحية، بينما الأدوات وقطع الغيار قد لا يكون لها تاريخ صلاحية.",
          foodExpiryRecommendation:
            "إذا كان المنتج غذائياً أو دوائياً، أو كانت صلاحيته جزءاً أساسياً من سلامة البيع، يُنصح بجعل تاريخ الصلاحية إلزامياً.",
        },
        trackingSettings: {
          action: "إعدادات التشغيلة والصلاحية",
          title: "الإعدادات الافتراضية للمنتجات الجديدة",
          descriptionTitle: "إعداد افتراضي على مستوى الشركة",
          description:
            "فعّل الإلزام فقط لما يجب على الموظف إدخال القيمة عند كل توريد. عند إيقافه تبقى القيمة اختيارية عند توفرها. إضافة المنتج والاستيراد يرثان هذا الإعداد تلقائياً.",
          save: "حفظ الإعدادات الافتراضية",
          saved: "تم حفظ الإعدادات الافتراضية للشركة.",
          companySource: "إعداد الشركة",
          platformSource: "إعداد النظام",
          sourceSummary:
            "مصدر الإعداد الحالي — رقم التشغيلة: {{lot}}، تاريخ الصلاحية: {{expiry}}.",
        },
        trackingEditor: {
          action: "تعديل التشغيلة والصلاحية",
          title: "إعدادات التشغيلة والصلاحية للمنتج",
          save: "حفظ إعدادات المنتج",
          saved: "تم تحديث إعدادات التشغيلة والصلاحية للمنتج.",
          warning:
            "هذه الإعدادات تخص هذا المنتج فقط وتحدد ما سيطلبه النظام عند توريده مستقبلاً.",
          lockHint:
            "إذا كان للمنتج سجل تشغيلات سابق، يمنع النظام التغيير العادي حفاظاً على تاريخ المخزون وسلامة التتبع.",
        },
        downloadTemplate: "تحميل نموذج Excel فارغ",
        importTemplateProductsSheet: "المنتجات",
        importGuideTitle: "ارفع ملفك بدون تعقيد",
        importGuideSubtitle:
          "نزّل نموذج Excel الجاهز أو استخدم CSV. النظام يتولى الافتراضيات تلقائياً، وأنت تحدد الاستثناءات فقط.",
        importGuideRowTitle: "1. كل صف = منتج واحد",
        importGuideRowRule:
          "ضع كل منتج في صف مستقل. يمكن أن تختلف العائلة والتغليف والسعر من صف لآخر.",
        importGuideTrackingTitle: "2. التتبع: حدّد الاستثناءات فقط",
        importGuideTrackingRule:
          "اترك خانتي التشغيلة والصلاحية فارغتين لاستخدام إعداد الشركة. حدّد قيمة مختلفة فقط للمنتجات التي تحتاج استثناءً.",
        importGuideUseDefault: "استخدام الافتراضي",
        importGuideBlankTitle: "3. اتركها فارغة إذا ما عندك استثناء",
        importGuideFallbackCompany:
          "الفراغ أو «استخدام الافتراضي» يعني الآن: التشغيلة {{lot}}، الصلاحية {{expiry}}.",
        importGuideFallbackImport:
          "الفراغ أو «استخدام الافتراضي» يعني لهذا الملف: التشغيلة {{lot}}، الصلاحية {{expiry}}.",
        importGuideFallbackUnavailable:
          "بعد تحميل إعدادات الشركة سيعرض النظام هنا بالضبط ما سيستخدمه للفراغات.",
        importGuidePackagingRule:
          "اختر التعبئة الخارجية صراحة لكل منتج؛ الفراغ ليس اختياراً. حدد «بدون عبوة خارجية»، أو اختر نوع التجميع وأدخل عدد الوحدات الأساسية داخله.",
        packageGlossary: {
          title: "ما المقصود بالتعبئة الخارجية؟",
          base: "الوحدة الأساسية = وحدة واحدة نحسب عليها رصيد المنتج: حبة، قطعة، قنينة، أو باكيت كامل إذا كان هو المنتج الذي تبيعه وتعدّه كوحدة واحدة.",
          outer: "التعبئة الخارجية = تجميع أكبر من وحدات المنتج نفسه. مثال: تبيع القنينة منفردة وبالكرتونة؛ اختَر «كرتونة» واكتب 12 إذا كانت تحتوي 12 قنينة.",
          none: "«بدون عبوة خارجية» تعني أنك تبيع أو تدير هذا الصنف كوحدة واحدة فقط، حتى لو كانت هذه الوحدة علبة أو باكيتًا مغلقًا. اكتب سعر الوحدة، واترك سعر وباركود التجميع الخارجي فارغين.",
          limits: "حاليًا نسمح بمستوى تجميع إضافي واحد بعدد ثابت. الكرتونة داخل طبلية، والكرتونة المختلطة، والبيع بوزن متغير تحتاج مسارات متقدمة منفصلة.",
          examplesTitle: "أمثلة سريعة",
          caseHeading: "كيف تبيع الصنف؟",
          setupHeading: "كيف تسجله؟",
          examples: {
            single: {
              case: "قنينة ماء منفردة",
              setup: "الوحدة الأساسية: قنينة. بدون تعبئة خارجية.",
            },
            carton: {
              case: "كرتونة 12 قنينة",
              setup: "الوحدة الأساسية: قنينة. التعبئة الخارجية: كرتونة × 12.",
            },
            pack: {
              case: "باكيت مناديل يباع كاملًا",
              setup: "الوحدة الأساسية: باكيت كامل. بدون تعبئة خارجية.",
            },
          },
        },
        importGuideBulkTip:
          "عندك 1,000 أو 50,000 منتج؟ لا تعبّي عمودي التتبع إذا أغلب المنتجات على الافتراضي؛ اتركهما فارغين وحدد فقط الصفوف المختلفة.",
        dropFile:
          "اسحب الملف هنا أو اضغط للاختيار",
        importLimit:
          "حتى 50,000 صف — المعالجة تتم في الخلفية",
        uploadAndStart: "رفع وبدء الاستيراد",
        queued:
          "تم إدراج العملية في الطابور...",
        mappingIntro:
          "لم نخمن الأعمدة غير الواضحة. اربط المطلوب فقط ثم تابع.",
        unmapped: "غير مربوط",
        continueImport: "متابعة الاستيراد",
        preparingImport:
          "جاري تجهيز وفحص الملف",
        importingProducts:
          "جاري إضافة المنتجات",
        backgroundHint:
          "يمكنك إغلاق النافذة؛ العملية مستمرة في الخلفية.",
        validationFailed:
          "لم يتم استيراد أي منتج. يوجد {{count}} صف بحاجة تصحيح.",
        downloadErrors: "تحميل تقرير الأخطاء",
        inlineCorrection: {
          title: "تصحيح الأخطاء مباشرة",
          hint: "افتح الصف، عدّل الخلايا الخاطئة، ثم احفظ. يتم فحصها مجددًا لنفس العملية، وقد تظهر أخطاء أخرى بعد إصلاح الخطأ الأول.",
          smallLimit: "حتى 25 صفًا",
          bulkOnly: "يوجد {{count}} صف مرفوض. لتصحيح عدد كبير بسرعة استخدم ملف Excel الرسمي أعلاه، ثم ارفعه لنفس العملية. لن نعرض جميع الصفوف داخل لوحة التحكم.",
          viewRow: "عرض / تعديل",
          genericError: "راجع بيانات هذا الصف؛ يوجد خطأ لم تُحدّد خانته بعد.",
          errorFor: "سبب الخطأ في خانة {{field}}",
          emptyValue: "بدون قيمة",
          changedRows: "{{count}} صف معدّل",
          submit: "حفظ التصحيحات وإعادة التحقق",
          loadFailed: "تعذر قراءة بيانات الصفوف المرفوضة.",
          saveFailed: "لم يتأكد حفظ التصحيح. راجع حالة العملية وأعد المحاولة باستخدام نفس الطلب.",
          unknownOutcome: "نتيجة الحفظ غير مؤكدة. لا تنشئ طلبًا جديدًا؛ أعد إرسال نفس التصحيح بهويته الأصلية.",
          retrySame: "إعادة محاولة نفس الحفظ",
          staleDraft: "تغيّرت نسخة العملية أو بعض الصفوف منذ تحريرها. احتفظ بالقيم التي أدخلتها للمراجعة ثم ابدأ من نسخة حديثة.",
          unreadableDraft: "تعذّر قراءة مسودة التصحيح المحفوظة بهذا المتصفح. لن نرسل بيانات غير موثوقة؛ يمكنك تجاهل المسودة بعد التأكيد وإعادة تحميل صفوف الاستيراد.",
          draftNeedsReload: "تعذّر جلب الصفوف المرفوضة حاليًا. احتفظنا بمسودتك المحفوظة؛ أعد محاولة التحميل، أو أكّد تجاهل المسودة إذا أردت بدء استيراد جديد.",
          keepJob: "لديك تصحيحات لم تُحسم أو مسودة لم تُحفظ. أنهِ الحفظ أو تجاهل المسودة قبل بدء عملية أخرى.",
          discardConfirm: "هل تريد تجاهل التعديلات التي لم تُحفظ لهذا الاستيراد؟",
          discardChanges: "تجاهل التعديلات",
          discardDraft: "تجاهل المسودة القديمة وتحديث البيانات",
          storageWarning: "تعذر حفظ المسودة في المتصفح. لا تغلق النافذة قبل الانتهاء.",
          offline: "الاتصال غير متاح؛ لا تُرسل تعديلات الآن. المسودة محفوظة داخل هذه الجلسة إن كانت مساحة المتصفح متاحة.",
          unavailable: {
            ROW_DETAILS_EXPIRED: "انتهت مدة الاحتفاظ بتفاصيل هذا الصف ولا يمكن تحريره مباشرة.",
            JOB_NOT_CORRECTABLE: "حالة الاستيراد الحالية لا تسمح بتعديل الصفوف.",
            MAPPING_UNAVAILABLE: "ربط الأعمدة غير متاح لهذا الصف.",
            ROW_VALUES_TOO_LARGE: "بيانات الصف أكبر من الحد الآمن للعرض المباشر؛ استخدم ملف التصحيح.",
          },
        },
        rejectedRows: {
          title: "الصفوف المرفوضة",
          show: "عرض التفاصيل",
          button: "Filters",
          hide: "إخفاء",
          hint: "اعرض أسباب رفض الصفوف مع أرقامها الأصلية في Excel. هذه قائمة مراجعة فقط؛ لتعديل البيانات استخدم ملف التصحيح الرسمي.",
          loading: "جاري تحميل الصفوف المرفوضة...",
          empty: "لا توجد صفوف مرفوضة في هذه الصفحة.",
          loadFailed: "تعذر جلب الصفوف المرفوضة. أعد المحاولة.",
          genericError: "راجع بيانات هذا الصف في ملف التصحيح.",
          pagination: "صفحات الصفوف المرفوضة",
          previous: "السابق",
          next: "التالي",
          page: "الصفحة {{page}}",
        },
        correction: {
          title: "تصحيح الصفوف المرفوضة",
          hint: "نزّل ملف التصحيح الخاص بهذه العملية، عدّل الصفوف المرفوضة فقط، ثم ارفعه هنا. لا ترفع الملف الأصلي كعملية جديدة.",
          download: "تنزيل ملف التصحيح Excel",
          downloaded: "تم تنزيل ملف التصحيح الرسمي.",
          downloadFailed: "تعذر تنزيل ملف التصحيح. تأكد من الصلاحيات وحالة العملية.",
          select: "اختيار ملف التصحيح بعد تعديله",
          upload: "رفع التصحيح لنفس عملية الاستيراد",
          uploadFailed: "تعذر قبول التصحيح. احتفظ بنفس الملف وأعد المحاولة بعد التحقق من حالة العملية. لا تعِد رفع المنتجات الناجحة.",
          accepted: "تم استلام تصحيح {{count}} صف. جاري إعادة التحقق من نفس العملية.",
          keepSuccess: "المنتجات التي حُفظت بنجاح ستبقى كما هي. بعد الرفع يمكنك متابعة حالة هذه العملية.",
        },
        errorReportRow: "رقم الصف",
        errorReportCode: "رمز الخطأ",
        errorReportMessage: "الخطأ",
        newImport: "استيراد ملف جديد",
        rowNumber: "الصف {{row}}",
        importFailed:
          "فشلت عملية الاستيراد بأمان. لم يترك النظام منتجاً نصف مكتمل.",
        importFailedAfterRetries:
          "فشلت العملية بعد محاولات الإعادة. لم يترك النظام منتجاً نصف مكتمل.",
        importCancelled:
          "تم إلغاء الاستيراد بأمان. احتُفظ فقط بالصفوف التي اكتملت معاملاتها قبل الإلغاء.",
        cancelImport: "إلغاء الاستيراد",
        importCancelConfirm:
          "هل تريد طلب إيقاف الاستيراد؟ المنتجات التي اكتمل حفظها لن تُحذف، وقد يستغرق إيقاف المعاملة الحالية بعض الوقت.",
        importCancelRequested:
          "تم إرسال طلب الإلغاء. ستظهر الحالة المؤكدة عند تحديث الاستيراد.",
        importCompleted:
          "تم استيراد {{count}} منتج بنجاح",
        importCompletedWithErrors:
          "تم حفظ {{imported}} منتج بنجاح. لم تتم إضافة {{errors}} صف وتحتاج للمراجعة.",
        importReceipt: {
          label: "نتيجة آخر عملية استيراد",
          saved: "تم حفظ {{count}} منتج بنجاح في النظام.",
          needsReview: "{{count}} صف لم تتم إضافتها وتحتاج إلى تصحيح.",
          listHint: "قائمة المنتجات تتأثر بالبحث والفلاتر والترتيب الحالي. إذا لم تجد المنتجات الجديدة، ألغِ البحث والفلاتر.",
          clearFilters: "إلغاء البحث والفلاتر",
          dismiss: "إخفاء ملخص الاستيراد",
          returnToProducts: "العودة إلى قائمة المنتجات",
        },
        importAccepted:
          "تم استلام الملف. المعالجة تعمل في الخلفية.",
        importResumed:
          "تم استعادة عملية الاستيراد الجارية.",
        mappingAccepted:
          "تم اعتماد ربط الأعمدة.",
        retryQueued:
          "تمت إعادة العملية إلى الطابور.",
        created:
          "تم حفظ المنتج والسعر.",
        priceUpdated:
          "تم تحديث الأسعار.",
        familyCreated:
          "تم إنشاء العائلة.",
        familyUpdated:
          "تم تعديل العائلة.",
        fields: {
          name: "اسم المنتج",
          family: "العائلة",
          sku: "SKU",
          packageUom: "نوع التجميع الخارجي",
          unitsPerPackage:
            "عدد الوحدات الأساسية داخله",
          packagePrice: "سعر التجميع الخارجي",
          unitPrice: "سعر الوحدة الأساسية",
          purchaseUnitCost: "تكلفة شراء الوحدة الأساسية (اختياري)",
          unitBarcode: "باركود الوحدة الأساسية",
          packageBarcode: "باركود التجميع الخارجي",
          lotControlMode: "تتبع التشغيلات",
          expiryControlMode: "تتبع الصلاحية",
        },
        errors: {
          listLoadTitle: "تعذر تحميل المنتجات",
          listLoadDescription:
            "فشل طلب المنتجات، لذلك لن نعرض حالة فارغة مضللة. تحقق من الاتصال ثم أعد المحاولة.",
          familiesLoad:
            "تعذر تحميل العائلات. أعد المحاولة.",
          packageUomsLoad:
            "تعذر تحميل أنواع العبوات. أعد المحاولة قبل حفظ المنتج.",
          importStatusLoad:
            "تعذر تحديث حالة الاستيراد. سنواصل المحاولة ويمكنك إعادة المحاولة الآن.",
          cancelImportFailed:
            "تعذر إرسال طلب إلغاء الاستيراد. تحقق من الحالة قبل إعادة المحاولة.",
          nameRequired: "اسم المنتج مطلوب.",
          existingFamilyRequired:
            "اختر عائلة موجودة من القائمة. لن ننشئ عائلة جديدة تلقائياً.",
          newFamilyRequired:
            "اكتب اسم العائلة الجديدة.",
          packageUnitsInvalid:
            "عدد الحبات داخل العبوة يجب أن يكون رقماً صحيحاً أكبر من 1.",
          priceRequired:
            "أدخل سعر العبوة أو سعر الحبة على الأقل.",
          unitPriceRequired:
            "أدخل سعر الحبة.",
          fileRequired:
            "اختر ملفاً أولاً.",
          unsupportedFile:
            "الملفات المدعومة CSV وXLSX.",
          importNoRows:
            "الملف لا يحتوي أي صف منتج. أضف منتجاً واحداً على الأقل ثم أعد الرفع.",
          importProcessingDelayed:
            "تأخرت خدمة معالجة الاستيراد بشكل غير طبيعي. لم نكرر العملية؛ أعد فحص الحالة أو حاول لاحقاً.",
          createFailed:
            "تعذر حفظ المنتج.",
          priceFailed:
            "تعذر تحديث الأسعار.",
          familyFailed:
            "تعذر حفظ العائلة.",
          familyDeleteFailed:
            "تعذر حذف العائلة.",
          importFailed:
            "تعذر رفع ملف الاستيراد.",
          trackingDefaultsLoad:
            "تعذر تحميل إعدادات التتبع الافتراضية للشركة.",
          trackingDefaultsRequired:
            "تعذر تحديد إعدادات التتبع.",
          trackingDefaultsSave:
            "تعذر حفظ إعدادات التتبع الافتراضية.",
          trackingProductRequired:
            "حدد إعدادات تتبع المنتج قبل الحفظ.",
          trackingProductSave:
            "تعذر حفظ إعدادات تتبع المنتج.",
          mappingFailed:
            "تعذر اعتماد ربط الأعمدة.",
          retryFailed:
            "تعذر إعادة عملية الاستيراد.",
        },
      },
      catalogLifecycle: {
        title: "إدارة حالة المنتج",
        summary:
          "الحالة الداخلية: {{lifecycle}} · القيد التشغيلي: {{hold}}",
        reason: "سبب التغيير",
        reasonPlaceholder:
          "اكتب سببًا مختصرًا وواضحًا",
        preflightPassed:
          "المنتج جاهز للأرشفة ولا توجد موانع حالية.",
        deletePreflightPassed:
          "فحص الحذف ناجح: هذه مسودة غير منشورة ولا تحمل مراجع أعمال. الحذف النهائي متاح الآن.",
        deleteBlockersTitle:
          "الحذف النهائي غير متاح لأن هذه المسودة تحمل مراجع أو تاريخاً يجب الحفاظ عليه:",
        blockersTitle:
          "لا يمكن أرشفة المنتج قبل معالجة التالي:",
        pendingRetry:
          "هناك أمر سابق ({{action}}) نتيجته غير مؤكدة. يجب إعادة نفس الأمر قبل تنفيذ أمر مختلف.",
        retryPending:
          "إعادة إرسال الأمر المعلّق",
        pendingBlocked:
          "تعذر التحقق من الأمر المعلّق المحفوظ. تم إيقاف أوامر دورة الحياة حتى تتم تسويته بأمان.",
        actions: {
          publish: "تفعيل المنتج",
          checkDeleteDraft:
            "فحص إمكانية حذف المسودة",
          deleteDraft: "حذف المسودة نهائياً",
          retire: "إيقاف دائم للمنتج",
          restore: "إعادة المنتج للاستخدام",
          checkArchive: "التحقق من إمكانية الأرشفة",
          archive: "أرشفة السجل",
          salesHold: "إيقاف البيع مؤقتًا",
          releaseSalesHold: "إعادة البيع",
          recall: "إيقاف المنتج بسبب مشكلة الجودة أو السلامة",
          cancelRecall: "تبين أن المنتج سليم",
          closeRecall: "إغلاق المشكلة وإعادة البيع",
        },
        success: {
          publish: "تم تفعيل المنتج.",
          deleteDraft:
            "تم حذف مسودة المنتج.",
          retire:
            "تم إيقاف المنتج دائمًا. لن يُسمح ببيع أو تحميل أو توريد جديد، مع بقاء سجله وآثاره التشغيلية محفوظة للمعالجة والتسوية.",
          restore:
            "تمت إعادة المنتج للاستخدام.",
          archive:
            "تمت أرشفة سجل المنتج.",
          salesHold:
            "تم إيقاف بيع المنتج مؤقتًا.",
          releaseSalesHold:
            "تم استئناف بيع المنتج.",
          recall:
            "تم إيقاف بيع المنتج بالكامل بسبب المشكلة، وتبقى الكميات الحالية تحت الحماية حتى يتم التعامل معها.",
          cancelRecall:
            "تمت إزالة الإيقاف وإعادة المنتج للبيع بعد التأكد أن المشكلة لا تشمل المنتج بالكامل.",
          closeRecall:
            "أصبح المنتج متاحًا للبيع من جديد بعد اكتمال التعامل مع الكميات وإغلاق العمليات المرتبطة.",
        },
        simple: {
          productStatusTitle: "حالة المنتج",
          productStatusHint:
            "تحكم في بقاء المنتج ضمن الكتالوج التشغيلي بدون حذف تاريخه.",
          salesStatusTitle: "حالة البيع",
          confirm: "تنفيذ الإجراء",
          continueToHandling: "متابعة",
          reasonChoose: "اختر سببًا...",
          reasonOther: "سبب آخر...",
          reasonPresets: {
            initialActivation: "بدء استخدام المنتج",
            productDiscontinued: "قررت الشركة التوقف عن هذا المنتج",
            productReplaced: "تم استبدال المنتج بمنتج آخر",
            supplierStopped: "المورد أوقف المنتج",
            noLongerUsed: "لم يعد المنتج مستخدمًا",
            resumeUse: "إعادة المنتج للاستخدام",
            decisionReversed: "تم التراجع عن قرار الإيقاف",
            supplyRestored: "عاد توفر المنتج أو التوريد",
            recordCleanup: "تنظيم الكتالوج بعد انتهاء استخدام المنتج",
            endOfUse: "انتهى استخدام المنتج نهائيًا",
            temporarySupplyPause: "توقف مؤقت في التوريد",
            temporaryReview: "مراجعة مؤقتة للمنتج",
            pricingReview: "مراجعة السعر أو شروط البيع",
            administrativePause: "إيقاف إداري مؤقت",
            temporaryIssueResolved: "انتهى سبب الإيقاف المؤقت",
            reviewCompleted: "اكتملت المراجعة ويمكن استئناف البيع",
            qualityIssue: "مشكلة جودة تشمل المنتج",
            safetyIssue: "مشكلة سلامة تشمل المنتج",
            labelingIssue: "مشكلة في الملصق أو بيانات المنتج",
            supplierRequest: "طلب المورد إيقاف بيع المنتج",
            regulatoryRequest: "طلب جهة رقابية إيقاف بيع المنتج",
            issueNotConfirmed: "لم تتأكد المشكلة بعد الفحص",
            falseAlarm: "كان إنذارًا خاطئًا",
            scopeLimitedToBatch: "تبين أن المشكلة تخص تشغيلة محددة فقط",
            inspectionPassed: "تم الفحص وتأكدت سلامة المنتج",
            recallCompleted: "اكتمل التعامل مع المشكلة",
            stockRecovered: "تم إرجاع الكميات المتأثرة",
            recallOperationsClosed: "تم إغلاق العمليات المرتبطة بالمشكلة",
          },
          qualityIssueTitle: "مشكلة جودة أو سلامة",
          qualityIssueHint: "حدد هل المشكلة تشمل المنتج بالكامل أم تشغيلة محددة.",
          qualityIssueNoStock: "رصيد المنتج الحالي صفر؛ لا توجد كمية يمكن تطبيق مشكلة جودة أو سلامة عليها.",
          issueScopeQuestion: "النطاق",
          issueScopeHint: "اختر النطاق.",
          issueScopes: {
            batch: {
              label: "تشغيلة محددة",
              hint: "يفتح صفحة التشغيلات والصلاحية مباشرة.",
              unavailableHint: "هذا المنتج لا يستخدم تتبع التشغيلات.",
            },
            product: {
              label: "المنتج بالكامل",
              hint: "يوقف بيع المنتج بالكامل.",
            },
          },
          salesHints: {
            NONE: "المنتج متاح للبيع.",
            SALES_HOLD: "المنتج متوقف مؤقتًا.",
            RECALL: "المنتج متوقف بسبب مشكلة جودة أو سلامة.",
          },
          salesHoldDifference: "إيقاف مؤقت.",
          recallDifference: "لمشكلة جودة أو سلامة تشمل المنتج بالكامل.",
          problemSaleStopTitle: "مشكلة السلامة",
          problemSaleStopHint: "إذا كان البلاغ خاطئًا أعد المنتج للبيع، وإلا عالج الكمية.",
          manageConfirmedIssue: "معالجة",
          manageConfirmedIssueHint: "اختر الإتلاف أو الإرجاع للمورد.",
          recallCompletionTitle:
            "ما زالت معالجة المشكلة غير مكتملة",
          recallCompletionHint:
            "أكمل الكميات والعمليات الظاهرة قبل إعادة البيع. إذا تبين أن البلاغ غير صحيح ولم تبدأ معالجة فعلية للكميات، استخدم «تبين أن المنتج سليم».",
          recallInventorySummaryTitle: "تفاصيل الكمية الحالية",
          recallInventorySummary:
            "الإجمالي {{onHand}} {{unit}} موزع على {{sources}} موقع/عهدة ضمن {{batches}} تشغيلة · المرتبط بعملية تشغيلية {{reserved}} {{unit}}.",
          recallInventoryLocation:
            "{{name}}: {{onHand}} {{unit}} · مرتبط بعملية {{reserved}} {{unit}}",
          recallInventoryMoreLocations:
            "هناك مواقع إضافية؛ افتح «معالجة الكميات المتأثرة» لعرضها كلها.",
          recallReservationMeaning:
            "الكمية «المرتبطة بعملية» ليست حجز زبون؛ هي ارتباط تشغيلي داخل المخزون. عندما يقدر النظام ينسبها لعملية محددة، يعرض نوع العملية ومرجعها داخل معالجة الكميات.",
          recallCurrentTitle: "المنتج موقوف بسبب مشكلة جودة أو سلامة",
          recallCurrentHint:
            "إذا كان البلاغ غير صحيح يمكنك إزالة الإيقاف بسبب واضح. وإلا عالج الكميات المتأثرة ثم أغلق المشكلة بعد اكتمال جميع المتطلبات.",
          recallRecoveryTitle: "ماذا أفعل الآن؟",
          recallRecoverySteps: {
            first: "إذا كان البلاغ غير صحيح اختر «تبين أن المنتج سليم».",
            second: "إذا كانت المشكلة حقيقية افتح «معالجة الكميات المتأثرة» واختر القرار المناسب لكل كمية.",
            third: "بعد اكتمال جميع المتطلبات اختر «إغلاق المشكلة وإعادة البيع».",
          },
          recallBlockerActions: {
            INVENTORY_BALANCE: "التفصيل الدقيق للكميات ومواقعها ظاهر أعلاه. افتح «معالجة الكميات المتأثرة» لتنفيذ القرار المناسب على كل موقع أو فتح العملية المرتبطة بالكمية.",
            OPEN_TRANSFER: "هناك حوالة مفتوحة تحتوي المنتج. أكمل الحوالة أو ألغها قبل السماح ببيع المنتج من جديد.",
            ACTIVE_ROUTE_LOAD: "المنتج موجود ضمن حمولة مسار نشطة. أعد الكمية من الحمولة أو أغلق المسار حسب حالته.",
            OPEN_CUSTODY: "المنتج ما زال ضمن عهدة مندوب مفتوحة. أرجع الكمية من المندوب ثم سوِّ العهدة.",
            OPEN_SHORTAGE: "يوجد طلب نقص مفتوح لهذا المنتج. أغلق الطلب أو أكمل قراره قبل السماح ببيع المنتج من جديد.",
          },
          openRequiredAction: "فتح الإجراء",
          archiveBlockersHint:
            "المنتج خارج الاستخدام بالفعل. هذه البنود فقط تمنع أرشفة سجله؛ افتح الإجراء المطلوب لكل بند بدل البحث عنه يدويًا في النظام.",
          blockerActionLabels: {
            INVENTORY_BALANCE: "عرض الرصيد",
            PRODUCT_LOCATION: "عرض ربط المستودعات",
            STOCK_POLICY: "فتح إعدادات المخزون",
            OPEN_TRANSFER: "فتح الحوالات",
            ACTIVE_ROUTE_LOAD: "فتح التوزيع",
            OPEN_STOCKTAKE: "فتح الجرد",
            ACTIVE_INVENTORY_LOCK: "فتح الجرد",
            OPEN_CUSTODY: "فتح التوزيع",
            OPEN_SHORTAGE: "فتح التوزيع",
            ACTIVE_OFFER: "فتح العروض",
          },
          archiveBlockerActions: {
            INVENTORY_BALANCE: "ما زالت هناك كمية أو حجز. افتح الرصيد وحدد أين توجد الكمية قبل أرشفة السجل.",
            PRODUCT_LOCATION: "المنتج ما زال مهيأً في موقع تشغيلي. راجع ربطه بالمستودعات وأزل الربط الذي لم يعد مطلوبًا.",
            STOCK_POLICY: "توجد سياسة مخزون فعالة للمنتج. راجع إعدادات المخزون وعطّل السياسة التي لم تعد مطلوبة.",
            OPEN_TRANSFER: "هناك حوالة مفتوحة تحتوي المنتج. أكملها أو ألغها.",
            ACTIVE_ROUTE_LOAD: "المنتج موجود ضمن حمولة توزيع نشطة. أعد الكمية أو أغلق الحمولة حسب حالتها.",
            OPEN_STOCKTAKE: "المنتج داخل جرد مفتوح. أكمل الجرد أو أغلقه قبل الأرشفة.",
            ACTIVE_INVENTORY_LOCK: "يوجد قفل مخزون فعال على المنتج. افتح الجرد أو العملية التي أنشأت القفل وأكملها.",
            OPEN_CUSTODY: "المنتج موجود في عهدة مندوب غير مسواة. أرجع الكمية وسوِّ العهدة.",
            OPEN_SHORTAGE: "هناك طلب نقص مفتوح. أغلق الطلب أو أكمل قراره.",
            ACTIVE_OFFER: "يوجد عرض فعال مرتبط بالمنتج. أوقف العرض أو أزل المنتج منه قبل الأرشفة.",
          },
          lifecycleStatusHints: {
            DRAFT: "المنتج ما زال مسودة ولم يدخل التشغيل بعد.",
            ACTIVE: "المنتج ضمن الكتالوج التشغيلي ومتاح حسب حالة البيع.",
            RETIRING: "المنتج موقوف دائمًا عن البيع والتحميل والتوريد الجديد. يبقى سجله وآثاره التشغيلية محفوظة، ويمكن إعادته للاستخدام إذا تغير القرار.",
            ARCHIVED: "المنتج محفوظ في الأرشيف ولا يعمل تشغيليًا حاليًا.",
          },
          actionHints: {
            publish:
              "يجعل المنتج متاحًا للاستخدام التشغيلي.",
            retire:
              "استخدمه عندما انتهت الشركة من هذا المنتج نهائيًا. من لحظة الإيقاف لا يُسمح ببيع أو تحميل أو توريد جديد، لكن قد يبقى مخزون أو حوالات أو عهدة مندوب أو تاريخ مبيعات أو مرتجعات تحتاج إلى المعالجة أو الإرجاع أو التسوية.",
            restore:
              "يعيد المنتج للاستخدام التشغيلي إذا كانت بياناته وشروطه سليمة.",
            archive:
              "يؤرشف سجل منتج أصبح خارج الاستخدام. الأرشفة خطوة مستقلة وليست شرطًا حتى يكون المنتج متوقفًا عن الاستخدام.",
            archiveDeferred:
              "الأرشفة محفوظة لنسخة V2 حتى يكتمل مسار واضح لمعالجة الموانع والروابط التاريخية بدون إرسال المستخدم إلى إجراءات غير مرتبطة.",
            salesHold:
              "يوقف البيع مؤقتًا ويمكن الرجوع عنه مباشرة؛ مناسب لقرار إداري أو توقف قصير.",
            releaseSalesHold:
              "يعيد المنتج للبيع مباشرة بعد الإيقاف المؤقت.",
            recall:
              "يوقف بيع المنتج بالكامل عندما ثبت أن المشكلة تشمل المنتج كله، مع إبقاء قواعد الحماية الصارمة في الخلفية.",
            cancelRecall:
              "استخدمه فقط إذا تحققتم أن المشكلة لا تشمل المنتج بالكامل. يعيد البيع فورًا ولا يغيّر أي تشغيلة مقيدة بشكل مستقل.",
            closeRecall:
              "للمشكلة المؤكدة فقط: لا يسمح النظام بإعادة البيع حتى يتم التعامل مع الكميات المتأثرة وتُغلق العمليات المفتوحة المرتبطة بالمنتج.",
          },
        },
        assignments: {
          title:
            "تهيئة الصنف للمستودعات",
          description:
            "الربط لا ينشئ رصيداً أو سياسة مخزون.",
          removeReason:
            "سبب إزالة الربط",
          removeReasonPlaceholder:
            "مطلوب فقط عند إزالة ربط قائم",
          loading:
            "جارٍ تحميل الروابط...",
          empty:
            "الصنف غير مهيأ لأي مستودع.",
          inbound: "استلام",
          outbound: "صرف",
          chooseLocation:
            "اختر مستودعاً...",
          link: "ربط",
          remove:
            "حذف ربط الصنف بالمستودع",
          pendingRetry:
            "هناك أمر ربط سابق ({{action}}) نتيجته غير مؤكدة. أعد نفس الأمر قبل تنفيذ تغيير مختلف.",
          retryPending:
            "إعادة إرسال أمر الربط المعلّق",
          pendingBlocked:
            "تعذر التحقق من أمر الربط المعلّق المحفوظ. تم إيقاف تغييرات الربط حتى تتم تسويته بأمان.",
          actions: {
            create: "إنشاء الربط",
            update: "تحديث الربط",
            delete: "حذف الربط",
          },
          success: {
            create:
              "تم ربط الصنف بالمستودع.",
            update:
              "تم تحديث تشغيل الصنف في المستودع.",
            delete:
              "تم حذف ربط الصنف بالمستودع.",
          },
          errors: {
            load:
              "تعذر جلب روابط الصنف بالمواقع.",
            locationRequired:
              "اختر مستودعاً صالحاً.",
            create:
              "تعذر ربط الصنف بالمستودع.",
            update:
              "تعذر تحديث تشغيل الصنف في المستودع.",
            delete:
              "تعذر حذف ربط الصنف بالمستودع.",
            reason:
              "سبب إزالة الربط مطلوب وبحد أدنى 3 أحرف.",
            pending:
              "تعذر التحقق من أمر الربط المعلّق.",
          },
        },
        errors: {
          action:
            "تعذر تنفيذ أمر دورة الحياة.",
          preflight:
            "تعذر فحص موانع الأرشفة.",
          preflightRequired:
            "نفّذ فحص الأرشفة الحالي قبل الأرشفة النهائية.",
          deletePreflight:
            "تعذر فحص إمكانية حذف المسودة.",
          deletePreflightRequired:
            "نفّذ فحص حذف المسودة الحالي أولاً. الحذف النهائي لا يظهر إلا لمسودة غير مستخدمة وآمنة للحذف.",
          reason:
            "سبب الإجراء مطلوب وبحد أدنى 3 أحرف.",
        },
        deleteBlockers: {
          DELETE_REQUIRES_DRAFT:
            "المنتج لم يعد مسودة",
          OPERATIONAL_HOLD:
            "يوجد إيقاف تشغيلي مفتوح",
          PUBLISHED_HISTORY:
            "للمنتج تاريخ تفعيل أو إيقاف أو أرشفة",
          WAREHOUSE_OR_STOCK_REFERENCE:
            "مرجع مخزون أو مستودع أو حركة تشغيلية",
          SALES_REFERENCE:
            "مرجع مبيعات أو مرتجع أو زيارة",
          IMPORT_REFERENCE:
            "مرجع استيراد محفوظ",
          PRICING_REFERENCE:
            "مرجع تسعير محفوظ",
          OFFER_REFERENCE:
            "مرجع عرض أو إصدار عرض",
          TAX_REFERENCE:
            "مرجع ضريبي محفوظ",
        },
        blockers: {
          INVENTORY_BALANCE: "كميات موجودة أو مرتبطة بعملية",
          PRODUCT_LOCATION: "ربط تشغيلي بموقع",
          STOCK_POLICY: "سياسة مخزون فعالة",
          OPEN_TRANSFER: "حوالة مفتوحة",
          ACTIVE_ROUTE_LOAD: "حمولة مسار فعالة",
          OPEN_STOCKTAKE: "جرد مفتوح",
          ACTIVE_INVENTORY_LOCK: "قفل مخزون فعال",
          OPEN_CUSTODY: "عهدة مندوب مفتوحة",
          OPEN_SHORTAGE: "طلب نقص مفتوح",
          ACTIVE_OFFER: "عرض فعال",
        },
      },
      inventoryInbound: {
        title: "توريد بضاعة",
        editPurchaseCost: "تعديل تكلفة الشراء الفعلية",
        product: "المنتج",
        search: "بحث...",
        searchLabel: "بحث المنتجات",
        batchAndDates: "التشغيلة والتواريخ",
        quantityAndUnit: "الكمية ووحدة الشراء",
        purchaseCost: "تكلفة الشراء",
        useReferenceSuggestion: "استخدام آخر تكلفة شراء معتمدة: {{cost}} {{currency}}",
        useReferenceShort: "المرجع",
        referenceSelectionRequired: "نفس المنتج وارد بأكثر من تكلفة أو وحدة. اختر تكلفة الشراء المرجعية القادمة؛ بنود الفاتورة تبقى كما هي.",
        referenceSelectionFor: "اختيار تكلفة الشراء المرجعية للمنتج {{id}}",
        referenceSelectPlaceholder: "اختر التكلفة المرجعية",
        draftIssuesTitle: "مشاكل تمنع توثيق التوريد ({{count}})",
        draftIssuesBody: "تحتوي المسودة على منتجات لم تعد متاحة في الكتالوج الحالي. لم يحذف النظام أي بيانات تلقائياً.",
        draftIssueNamed: "{{product}} — هذا المنتج لم يعد متاحاً للتوريد.",
        draftIssueMissing: "سطر قديم رقم {{number}} محفوظ في المسودة لمنتج لم يعد موجوداً في الكتالوج.",
        retryDraftIssues: "إعادة التحقق",
        removeDraftIssues: "إزالة المنتجات غير المتاحة من المسودة",
        draftIssuesRemoved: "تمت إزالة {{count}} من المنتجات غير المتاحة من مسودة التوريد.",
        recallStatus: "موقوف بسبب مشكلة جودة أو سلامة",
        removeRecallDraft: "إزالة هذا المنتج من مسودة التوريد",
        clearDraft: "تصفير المسودة",
        actions: "الإجراءات",
        noProducts: "لا توجد أصناف فعالة",
        batchNumber: "رقم التشغيلة (LOT)",
        productionDate: "تاريخ الإنتاج",
        expiryDate: "تاريخ الانتهاء",
        expiryNotTracked: "هذا المنتج لا يتتبع تاريخ انتهاء.",
        required: "مطلوب",
        optional: "اختياري",
        quantity: "الكمية",
        purchaseUnit: "وحدة الشراء",
        optionalLotPlaceholder: "اختياري — أدخله فقط إذا كان LOT موجودًا",
        rowBatchRequiredHint:
          "أدخل رقم التشغيلة الحقيقي الموجود على البضاعة أو مستند التتبع. لا تستخدم رقم الفاتورة كبديل.",
        rowBatchOptionalHint:
          "اختياري. أدخله فقط إذا كان رقم التشغيلة الحقيقي متاحًا؛ غير ذلك اتركه فارغًا.",
        noTrackingFields: "لا يحتاج معلومات تتبع — النظام يتولى ذلك تلقائيًا.",
        datePickerHint: "اكتب التاريخ يوم/شهر/سنة، مثل 25082026، أو استخدم زر التقويم داخل الحقل.",
        dateQuickPlaceholder: "25082026",
        factorToBase: "= {{factor}} {{unit}}",
        unitCostPlaceholder: "التكلفة الفعلية",
        addBatch: "إضافة تشغيلة أخرى",
        removeBatch: "حذف السطر",
        previousPage: "الصفحة السابقة",
        nextPage: "الصفحة التالية",
        reference: "رقم الفاتورة / المرجع",
        notes: "ملاحظات",
        costMethod: "احتساب التكلفة",
        chooseCostMethod: "اختر طريقة التكلفة — لا يوجد اختيار افتراضي",
        costMethodRequired: "قبل أول توريد، اختر طريقة التكلفة واحفظها. ستُثبّت بعد أول توريد.",
        costMethodNoPermission: "يجب أن يختار مسؤول مخوّل طريقة التكلفة قبل أول توريد.",
        costSetupTitle: "إعداد احتساب تكلفة المخزون",
        costSetupSubtitle: "إعداد مالي للشركة يُختار مرة واحدة قبل أول استلام، وليس جزءًا من بيانات الفاتورة.",
        costSetupMovingAverage: "يجمع تكاليف الشراء في متوسط تكلفة محدث. أبسط لمعظم الشركات التجارية.",
        costSetupFifo: "يحتفظ بطبقات تكلفة منفصلة ويحمّل الأقدم محاسبيًا أولًا.",
        costSetupSettingsNote: "هذا الإعداد مؤقتًا هنا فقط لأن صفحة الإعدادات لم تُبنَ بعد، وسيُنقل إليها لاحقًا.",
        methods: {
          MOVING_AVERAGE: "متوسط متحرك",
          FIFO: "الوارد أولاً يخرج أولاً",
        },
        costMethodLocked: "مثبتة بعد أول توريد",
        preparing: "جاري تجهيز التوريد...",
        submitting: "جاري التوثيق...",
        submit: "توثيق الاستلام",
        clearTitle: "تأكيد تصفير المسودة",
        clearConfirm: "تصفير",
        clearBody: "سيتم مسح مسودة التوريد المحلية الحالية فقط.",
        addReceiptLine: "إضافة كمية/وحدة أخرى لنفس المنتج",
        policySaved: "تم حفظ طريقة احتساب التكلفة.",
        received: "تم توثيق التوريد والتكلفة بنجاح.",
        productError: "{{product}}: {{message}}",
        openingValuation: {
          title: "تقييم المخزون الافتتاحي",
          subtitle: "خطوة مالية لمرة واحدة لتحديد تكلفة المخزون الموجود قبل تشغيل محرك التكلفة.",
          whyTitle: "ليش مطلوب هذا الإجراء؟",
          whyBody: "لديك مخزون موجود قبل بدء نظام التكلفة. وناسة تعرف الكميات الفعلية من المخزون، لكنها لا تخمّن كم كلفتك هذه البضاعة. أدخل تكلفة وحدة الأساس فقط، مرة واحدة، حتى يبدأ احتساب FIFO أو المتوسط المتحرك بشكل صحيح.",
          step1Title: "1. نزّل قالب المخزون الحالي",
          step1Body: "القالب يحتوي المنتجات والكميات الحالية للعرض فقط. لا تعدّل الكميات أو أسماء المنتجات؛ عبّئ عمود تكلفة الوحدة الافتتاحية فقط.",
          download: "تنزيل قالب التقييم",
          templateDownloaded: "تم تنزيل قالب التقييم ويحتوي {{count}} منتجًا.",
          downloadFailed: "تعذر تنزيل قالب تقييم المخزون الافتتاحي.",
          step2Title: "2. ارفع القالب بعد تعبئة التكاليف",
          step2Body: "ارفع نفس ملف XLSX بعد تعبئة تكلفة وحدة الأساس لكل منتج. إذا تغير المخزون منذ تنزيل القالب، سيطلب النظام قالبًا جديدًا بدل استخدام أرقام قديمة.",
          fileRequired: "اختر ملف التقييم أولًا.",
          fileInvalid: "اختر ملف XLSX صالحًا لا يتجاوز 5 MB.",
          preview: "معاينة التقييم",
          previewReady: "تمت معاينة التقييم بدون أي كتابة مالية.",
          previewFailed: "تعذر معاينة ملف التقييم.",
          step3Title: "3. راجع الملخص وثبّت الافتتاحية",
          products: "المنتجات",
          quantity: "إجمالي الكمية",
          value: "القيمة الافتتاحية",
          zeroCosts: "تكاليف صفرية",
          zeroConfirm: "أؤكد أن {{count}} منتجًا تكلفته الافتتاحية صفر فعلًا، وليس بسبب نقص في البيانات.",
          zeroConfirmRequired: "أكد التكاليف الصفرية صراحةً قبل التثبيت.",
          serverAuthorityNote: "الكميات والقيمة النهائية يعيد السيرفر احتسابها من المخزون الحقيقي عند التثبيت؛ ملف Excel ليس مصدر الكمية.",
          finalize: "تثبيت التقييم وتشغيل التكلفة",
          finalized: "تم تثبيت قيمة المخزون الافتتاحي وتشغيل محرك التكلفة.",
          finalizeFailed: "تعذر تثبيت تقييم المخزون الافتتاحي.",
          recoveryTitle: "يوجد تثبيت سابق لم تُحسم نتيجته",
          recoveryBody: "لا تبدأ تثبيتًا جديدًا. أعد نفس العملية المحفوظة حتى نعرف نتيجتها بدون خطر التكرار.",
          retrySame: "إعادة نفس التثبيت",
          recoveryLoadFailed: "تعذر التحقق من عملية التثبيت السابقة.",
          afterFinalized: "تم تجهيز محرك التكلفة. بيانات التوريد بقيت كما هي؛ اضغط «توثيق الاستلام» مرة أخرى لإكمال الفاتورة.",
        },
        errors: {
          catalogLoad: "تعذر جلب المنتجات.",
          policyLoad: "تعذر جلب إعداد التكلفة.",
          policySave: "تعذر حفظ طريقة احتساب التكلفة.",
          policyRequired: "اختر طريقة التكلفة واحفظها أولاً قبل توثيق التوريد.",
          auditLocked: "المستودع مقفل بسبب جلسة جرد مفتوحة.",
          auditLockTooltip:
            "المستودع مقفل بسبب جلسة جرد مفتوحة{{reference}}. أنهِ جلسة الجرد أو ألغِها أولًا، ثم أعد توثيق الاستلام.",
          quantityRequired: "أضف كمية لصنف واحد على الأقل.",
          referenceRequired: "رقم الفاتورة أو المرجع إجباري.",
          unavailableDraft: "راجع «مشاكل تمنع توثيق التوريد» أعلى الجدول وأزل المنتجات غير المتاحة أو أعد التحقق منها.",
          prepare: "تعذر تجهيز بيانات التوريد. تحقق من الاتصال وحاول توثيق الاستلام مرة أخرى.",
          submit: "فشل توثيق التوريد.",
        },
      },
      inventoryCommon: {
        unit: "وحدة",
      },
      inventoryShell: {
        navigationLabel: "أقسام إدارة المخزون",
        title: "إدارة المخزون",
        subtitle: "الأرصدة والحركات والعمليات المخزنية",
        warehouseSelectLabel: "المستودع المحدد",
        chooseWarehouse: "اختر المستودع",
        liveStockCount: "أصناف ملخص الرصيد",
        summaryVariantCountHint: "عدد الأصناف المميزة في نطاق الملخص: الأصناف النشطة بالشركة، وغير النشطة الظاهرة ضمن المستودع والصلاحيات. ليس مجموع الكميات ولا عدد نتائج البحث.",
        countNotVerified: "العدد غير متحقق منه حالياً",
        fetchTimeUnknown: "وقت آخر جلب ناجح غير معروف",
        locked: "مقفل",
        lastUpdated: "آخر جلب ناجح لقائمة الأصناف",
        refreshNow: "تحديث الآن",
        loadingWarehouses: "جارٍ جلب مستودعات الشركة...",
        locationsLoadTitle: "تعذر جلب مستودعات الشركة",
        locationsLoadGuard:
          "تم إيقاف واجهة المخزون احترازياً حتى نتأكد من المواقع التابعة للشركة الحالية.",
        retry: "إعادة المحاولة",
        locationsTruncated:
          "توجد مستودعات أخرى؛ استخدم البحث أو استعراض الصفحات للوصول إليها.",
        warehouseSearch: "بحث المستودعات",
        previousWarehouses: "السابق",
        nextWarehouses: "المزيد",
        accessChanged: "الموقع غير متاح أو تغيرت صلاحياتك.",
        refreshAccess: "تحديث المواقع والصلاحيات",
        loadingVerification: "جارٍ التحقق من صلاحيات الوصول إلى الرصيد الحي. البيانات السابقة غير معروضة.",
        accessRefreshFailed: "تعذر إعادة التحقق من صلاحيات الوصول. بيانات المخزون السابقة محجوبة حتى تنجح المحاولة من جديد.",
        warmUnverified: "هذه بيانات محفوظة من تحديث سابق وليست رصيداً مؤكداً الآن. يجري التحقق والتحديث.",
        verifiedFresh: "تم قبول أحدث قراءتي القائمة والملخص بعد التحقق من الصلاحيات؛ هما قراءتان مستقلتان وليستا لقطة مخزون ذرية واحدة.",
        refreshFailed: "تعذر تحديث الرصيد. الأرقام الظاهرة من آخر تحميل ناجح وقد تكون قديمة؛ أعد المحاولة.",
        noWarehouseCreated:
          "لم تُنشئ الشركة مستودعاً فعالاً بعد. أنشئ المستودع من شاشة إدارة المستودعات أولاً.",
        createWarehouseFirstNotice:
          "أنشئ المستودع الأول قبل فتح بقية عمليات المخزون.",
        noAccessibleWarehouse:
          "توجد مستودعات فعالة للشركة، لكن حسابك لا يملك وصولاً إلى أي منها.",
        noWarehouseSelected:
          "لا يوجد مستودع محدد لهذه العملية. اختر مستودعاً فعالاً.",
        openWarehouseManagement: "فتح إدارة المستودعات",
        errors: {
          locationsLoadFailed: "تعذر تحميل مستودعات الشركة.",
          statusCheckFailed:
            "تعذر التحقق من حالة قفل المستودع. تم إبقاء الواجهة في الوضع الآمن.",
        },
        tabsLabel: "شاشات المخزون",
        tabs: {
          live: "الرصيد الحي",
          batches: "التشغيلات والصلاحية",
          inbound: "توريد بضاعة",
          transfers: "الحوالات",
          ledger: "سجل الحركات",
          stocktake: "جرد وتسوية",
          warehouses: "إدارة المستودعات",
          permissions: "الصلاحيات",
        },
      },
      inventoryQualityIssue: {
        title: "التعامل مع كميات {{name}}",
        companyHoldTitle: "المنتج موقوف عن البيع والتحميل والتوريد الجديد",
        companyHoldHint:
          "يبقى الإيقاف فعالًا أثناء معالجة الكميات. كل مستودع أو مركبة يُعالج بشكل مستقل، وهذه الشاشة لا تعيد المنتج للبيع.",
        readiness: {
          readyTitle: "اكتملت متطلبات المخزون والعمليات",
          readyHint:
            "بحسب فحص الخادم لم يعد هناك ما يمنع السماح ببيع المنتج من جديد. قرار إعادة البيع يبقى من صفحة المنتجات.",
          pendingTitle: "ما زالت هناك كميات أو عمليات يجب إنهاؤها",
          pendingHint:
            "تعامل مع الكميات والعمليات الظاهرة. إذا بقيت متطلبات لا تظهر لك، فقد تكون في موقع أو عملية خارج صلاحيتك وتبقى الحماية فعالة.",
        },
        loading: "جارٍ جمع الكميات من المواقع المسموح لك بها...",
        noVisibleQuantityTitle: "لا توجد كمية مرئية لك في المستودعات أو المركبات الحالية",
        noVisibleQuantityReady:
          "بحسب فحص الخادم لا توجد متطلبات أخرى تمنع إعادة البيع.",
        noVisibleQuantityPending:
          "ما زالت لدى الشركة متطلبات مفتوحة، لكنها ليست ضمن كمية يمكنك التعامل معها من هذه الشاشة.",
        batchTitle: "التشغيلة {{batch}}",
        expiry: "الصلاحية: {{date}}",
        dispositions: {
          RELEASED: "لا يوجد قيد مستقل على هذه التشغيلة؛ منع البيع الحالي سببه إيقاف المنتج بالكامل",
          QUARANTINED: "التشغيلة معزولة للفحص",
          BLOCKED: "بيع التشغيلة ممنوع",
          RECALLED: "التشغيلة مستبعدة من البيع نهائيًا",
        },
        loadMore: "عرض تشغيلات أخرى",
        errors: {
          load: "تعذر جمع الكميات المرتبطة بهذه المشكلة.",
        },
      },
      inventoryBatches: {
        searchPlaceholder: "ابحث عن منتج أو SKU...",
        noProducts: "لا توجد منتجات مطابقة.",
        chooseProduct: "اختر منتجاً لعرض تشغيلاته وصلاحيته.",
        loadMoreProducts: "تحميل منتجات إضافية",
        loadMoreBatches: "تحميل تشغيلات إضافية",
        batchCount: "{{count}} تشغيلة",
        loadedBatchCount: "تم تحميل {{count}} تشغيلة",
        status: "الحالة",
        restrictions: "القيود والحالات",
        issueFocusHint: "تم فتح التشغيلات للمنتج «{{product}}». اختر التشغيلة المتأثرة فقط ثم اضغط «إدارة حالة التشغيلة».",
        action: "الإجراء",
        manageStatus: "إدارة حالة التشغيلة",
        disposition: {
          title: "إدارة التشغيلة {{batch}}",
          scopeHint: "هذا الإجراء يخص هذه التشغيلة على مستوى الشركة، ولا يوقف بقية تشغيلات المنتج.",
          current: "حالة التشغيلة الحالية",
          choose: "ماذا تريد أن تفعل بهذه التشغيلة؟",
          reason: "سبب القرار",
          reasonChoose: "اختر سببًا...",
          reasonOther: "سبب آخر...",
          reasonPlaceholder: "اكتب السبب باختصار",
          reasonDisplay: "السبب: {{reason}}",
          reasonPresets: {
            inspectionPassed: "تم الفحص وتأكدت سلامة التشغيلة",
            issueNotConfirmed: "لم تتأكد المشكلة بعد الفحص",
            dataCorrected: "تم تصحيح بيانات التشغيلة",
            expiryConcern: "اشتباه في تاريخ الصلاحية",
            qualityConcern: "اشتباه في جودة المنتج",
            packagingDamage: "تلف أو مشكلة في العبوة",
            verificationRequired: "تحتاج فحصًا أو مراجعة إضافية",
            confirmedQualityIssue: "مشكلة جودة مؤكدة",
            supplierInstruction: "تعليمات من المورد",
            regulatoryHold: "إيقاف بطلب جهة رقابية",
            operationalBlock: "قرار تشغيلي بمنع استخدام التشغيلة",
            confirmedSafetyIssue: "مشكلة سلامة مؤكدة",
            supplierRecall: "طلب المورد استبعاد التشغيلة من البيع",
            regulatoryRecall: "طلب جهة رقابية استبعاد التشغيلة من البيع",
          },
          restrictionLabels: {
            RELEASED: "غير متاح للبيع حسب سياسة المخزون",
            QUARANTINED: "معزولة للفحص",
            BLOCKED: "محظورة من البيع والاستخدام",
            RECALLED: "مستبعدة نهائيًا من البيع",
          },
          apply: "تنفيذ الإجراء",
          retry: "إعادة إرسال نفس الإجراء",
          pending: "نتيجة المحاولة السابقة غير مؤكدة. تم قفل البيانات؛ أعد إرسال نفس الإجراء بدل إنشاء إجراء جديد.",
          pendingBlocked: "تعذر قراءة الإجراء المحفوظ بأمان. تم إيقاف التعديل لحماية التشغيلة من تنفيذ مكرر.",
          noPermission: "لا يملك حسابك صلاحية تغيير حالة التشغيلات.",
          recalledTerminal: "تم استبعاد هذه التشغيلة نهائيًا من البيع. هذا القرار يحدد أنها لا تعود للبيع؛ أما الكميات الموجودة فتُعالج بشكل منفصل عبر إجراءات الكمية المناسبة.",
          success: "تم تحديث حالة التشغيلة.",
          targets: {
            RELEASED: {
              label: "إعادة التشغيلة للبيع",
              hint: "متاح فقط للتشغيلة المعزولة للفحص بعد التأكد من سلامتها.",
            },
            QUARANTINED: {
              label: "عزل التشغيلة للفحص",
              hint: "يوقف بيع هذه التشغيلة مؤقتًا ويمكن إعادتها للبيع بعد الفحص إذا كانت سليمة.",
            },
            BLOCKED: {
              label: "منع بيع التشغيلة",
              hint: "يمنع بيع التشغيلة واستخدامها تشغيليًا. استخدمه عندما يكون قرار المنع مؤكدًا؛ لا يمكن إعادتها للبيع مباشرة من هذه الحالة.",
            },
            RECALLED: {
              label: "استبعاد التشغيلة من البيع نهائيًا",
              hint: "استخدمه عندما تأكدت أن التشغيلة يجب ألا تباع مرة أخرى. هذا القرار يخص قابلية البيع نهائيًا؛ أما الكميات الموجودة فتُعالج بشكل منفصل من إجراءات الكمية أدناه.",
            },
          },
          errors: {
            required: "اختر الإجراء واكتب سبب التغيير.",
            save: "تعذر تحديث حالة التشغيلة.",
          },
        },
        quantityActions: {
          title: "التعامل مع الكمية الموجودة",
          hint: "هذه الإجراءات تنفّذ مسارات المخزون المحمية الموجودة في النظام. الوجهة يحددها النظام من سياسة الشركة ولا يختارها المستخدم يدويًا.",
          loading: "جارٍ تحديد أماكن الكمية وحالتها...",
          noMovable: "لا توجد كمية حرة يمكن نقلها لهذه التشغيلة حاليًا.",
          onHand: "الموجود: {{quantity}} {{unit}}",
          movable: "القابل للنقل: {{quantity}} {{unit}}",
          reserved: "مرتبط بعملية: {{quantity}} {{unit}}",
          reservationEvidence: {
            title: "العملية المرتبطة بهذه الكمية",
            hint: "هذا ارتباط تشغيلي داخل المخزون، وليس حجزًا لزبون. عندما يعرف النظام العملية المالكة يعرض نوعها ومرجعها هنا.",
            purposes: {
              ROUTE_LOAD: "تحميل مندوب · {{reference}}",
              ROUTE_RETURN: "إرجاع عهدة مندوب · {{reference}}",
            },
            ownerQuantity: "مرتبط بهذه العملية: {{quantity}} {{unit}}.",
            openOwner: "فتح العملية",
            openAndRelease: "فتح العملية ومعالجة الارتباط",
            unattributed: "{{quantity}} {{unit}} مرتبطة تشغيليًا لكن لا يمكن نسبها بأمان إلى عملية ظاهرة لك حاليًا.",
            previewLimited: "هناك عمليات مرتبطة إضافية غير معروضة في هذه القائمة المختصرة.",
          },
          fullyReserved: "هذه الكمية مرتبطة بالكامل بعملية تشغيلية ولا يمكن نقلها الآن. افتح العملية المالكة أدناه لمعالجة الارتباط من مصدره الصحيح.",
          noSendPermission: "لديك صلاحية رؤية الكمية، لكن لا تملك صلاحية إرسال حوالة من هذا الموقع.",
          noActionForStatus: "لا يوجد إجراء كمية مناسب لهذه الحالة من هذا الموقع.",
          openTransfers: "فتح الحوالات ومتابعة العمليات",
          createdReference: "تم إنشاء العملية {{reference}}.",
          followCreatedTransfer: "متابعة هذه العملية",
          defaultReason: "تنفيذ إجراء على كمية تشغيلة مقيّدة",
          notes: {
            QUARANTINE: "نقل كمية التشغيلة {{batch}} للعزل. السبب: {{reason}}",
            RECALL_RETURN: "نقل كمية التشغيلة {{batch}} إلى الموقع المخصص للكميات المتأثرة. السبب: {{reason}}",
            RETURN_TO_VENDOR: "نقل كمية التشغيلة {{batch}} إلى تجهيز مرتجعات المورد. السبب: {{reason}}",
            DISPOSAL: "نقل كمية التشغيلة {{batch}} إلى منطقة الإتلاف. السبب: {{reason}}",
          },
          confirm: "تأكيد ونقل الكمية",
          success: "تم إنشاء عملية المخزون {{reference}}.",
          pending: "نتيجة الإرسال غير مؤكدة. لا تنشئ عملية جديدة قبل التحقق من العملية السابقة.",
          locationTypes: {
            WAREHOUSE: "مستودع",
            VEHICLE: "عهدة / مركبة",
          },
          stockStatuses: {
            AVAILABLE: "متاح",
            QUARANTINED: "معزول",
            BLOCKED: "محظور",
            RECALLED: "مستبعد من البيع",
            DAMAGED: "تالف",
            DISPOSAL_PENDING: "بانتظار الإتلاف",
          },
          purposes: {
            QUARANTINE: {
              label: "نقل الكمية للعزل",
              confirmTitle: "نقل هذه الكمية إلى موقع العزل؟",
              confirmHint: "سيُنقل {{quantity}} {{unit}} من {{source}} إلى موقع العزل المعتمد في سياسة الشركة.",
            },
            RECALL_RETURN: {
              label: "نقل الكمية المتأثرة",
              confirmTitle: "نقل هذه الكمية إلى الموقع المخصص للمشكلة؟",
              confirmHint: "سيُنقل {{quantity}} {{unit}} من {{source}} إلى الموقع المعتمد للكميات المتأثرة بهذه المشكلة.",
            },
            RETURN_TO_VENDOR: {
              label: "تجهيز الكمية للإرجاع للمورد",
              confirmTitle: "نقل هذه الكمية إلى تجهيز مرتجعات المورد؟",
              confirmHint: "سيُنقل {{quantity}} {{unit}} من {{source}} إلى موقع تجهيز المرتجعات المعتمد. هذا لا يعني أن المورد استلمها نهائيًا.",
            },
            DISPOSAL: {
              label: "نقل الكمية إلى منطقة الإتلاف",
              confirmTitle: "نقل هذه الكمية إلى منطقة الإتلاف؟",
              confirmHint: "سيُنقل {{quantity}} {{unit}} من {{source}} إلى موقع الإتلاف المعتمد. هذه خطوة تجهيز ولا تثبت أن الإتلاف النهائي تم.",
            },
          },
          errors: {
            load: "تعذر تحديد أماكن كمية هذه التشغيلة.",
            dispatch: "تعذر إنشاء عملية المخزون المطلوبة.",
            followUnavailable: "تم إنشاء العملية {{reference}}، لكن لا يوجد مستودع مرتبط بها متاح لحسابك لفتح تفاصيلها من هنا.",
          },
        },
        errors: {
          products: "تعذر تحميل منتجات المستودع.",
          details: "تعذر تحميل تفاصيل التشغيلات.",
          focus: "تعذر تحديد موقع التشغيلة المطلوبة تلقائيًا. يمكنك اختيار المستودع ومتابعة البحث يدويًا.",
        },
      },
      inventoryMinimum: {
        button: "الحد الأدنى للمخزون",
        title: "إدارة الحد الأدنى للمخزون",
        description:
          "حدد الحد الأدنى للمنتجات النشطة في كتالوج الشركة لهذا المستودع، كلها أو العائلات والأصناف التي تختارها.",
        scopeAll: "كل المنتجات النشطة",
        scopeAllHint:
          "يشمل كل أصناف كتالوج الشركة النشطة، حتى غير المربوطة بهذا المستودع أو التي رصيدها صفر. لا ينشئ ربطاً ولا يغير الرصيد.",
        scopeFamily: "عائلات محددة",
        scopeProduct: "منتجات محددة",
        searchFamily: "ابحث عن عائلة...",
        searchProduct: "ابحث عن منتج أو SKU...",
        targetTitle: "النطاق المستهدف",
        settingsTitle: "الحد الأدنى",
        currentMinimum: "الحد الحالي",
        zeroHint: "أدخل 0 لإيقاف تنبيه النقص للمنتجات ضمن النطاق المختار.",
        selectionLimit: "يمكن تحديد حتى {{count}} عنصر في العملية الواحدة.",
        familyMoreHint: "هناك عائلات إضافية. استخدم البحث للوصول إليها بسرعة.",
        searchMoreHint: "اكتب حرفين على الأقل للبحث.",
        loadingMore: "جارٍ تحميل المزيد...",
        noResults: "لا توجد نتائج مطابقة.",
        conflictInactive: "سياسة غير فعالة",
        conflictTarget: "أعلى من الحد المستهدف",
        conflictQuantity: "كمية غير صالحة",
        valueLabel: "الحد الأدنى للمخزون",
        unitHint:
          "يُطبّق الرقم بوحدة العرض الخاصة بكل منتج؛ كرتونة للمنتجات المعروضة بالكرتونة وحبة للمنتجات المعروضة بالحبة.",
        preview: "معاينة",
        previewOptional: "معاينة (اختياري)",
        apply: "تطبيق",
        selectedCount: "{{count}} محدد",
        clearSelection: "مسح التحديد",
        selectedFamilies: "{{count}} عائلة محددة",
        selectedProducts: "{{count}} منتج محدد",
        previewMatched: "{{count}} منتج ضمن النطاق",
        previewAffected: "سيتم تعديلها",
        previewSkipped: "محفوظة كما هي",
        previewConflict:
          "{{count}} منتج لديه تعارض يمنع التطبيق الآمن. عدّل الإعداد قبل التنفيذ.",
        applied: "تم تحديث الحد الأدنى لـ {{count}} منتج.",
        noChangesSame:
          "لا يوجد تغيير: القيمة المدخلة مطابقة للحد الحالي للمنتجات المشمولة.",
        noActiveProducts:
          "لم يتم ضبط حد أدنى: لا توجد منتجات نشطة في كتالوج الشركة ضمن النطاق المحدد.",
        errors: {
          preview: "تعذر معاينة تطبيق الحد الأدنى.",
          apply: "تعذر تطبيق الحد الأدنى للمخزون.",
          products: "تعذر تحميل المزيد من المنتجات.",
        },
      },
      inventoryLive: {
        viewScopeLabel: "عرض المنتجات",
        viewWarehouse: "الموجود فعلياً في المستودع",
        viewCatalog: "جميع منتجات الشركة",
        viewZeroFilterHint: "فلاتر النواقص والنفاد والحد الأدنى غير المحدد تشمل أصناف كتالوج الشركة الصفرية أيضاً.",
        sortLabel: "الترتيب",
        sortStockFirst: "الموجود أولاً",
        sortLowFirst: "الناقص أولاً",
        sortName: "الاسم أبجدياً",
        product: "المنتج",
        searchPlaceholder: "ابحث عن منتج أو SKU...",
        warehouseBalance: "داخل المستودع",
        warehouseBalanceHint:
          "هذا التقسيم يخص البضاعة الموجودة داخل المستودع المحدد فقط. إجمالي الموجود = محجوز لعملية + متاح للبيع + غير متاح للبيع. عهدة المركبات منفصلة، ومخزون النقل الجاري والإتلاف ليس ضمن إجمالي المستودع ولا يعني عدم عرضه هنا أنه صفر.",
        onHand: "إجمالي الموجود",
        onHandHint:
          "كل البضاعة الموجودة فعليًا داخل المستودع المحدد بجميع حالاتها. تشمل المحجوز لعملية وغير المتاح للبيع، ولا تشمل بضاعة المركبات.",
        reserved: "محجوز لعملية",
        reservedHint:
          "كمية موجودة داخل المستودع حجزها النظام مؤقتًا لعملية جارية. تبقى ضمن إجمالي الموجود، لكنها لا تدخل في المتاح للبيع حتى تُحرر أو تُنفذ العملية.",
        availableForSale: "المتاح للبيع",
        availableForSaleHint:
          "الكمية الموجودة داخل المستودع التي يسمح النظام بصرفها أو بيعها الآن بعد استبعاد الحجز والحالات غير القابلة للبيع.",
        withVehicles: "عهدة المركبات",
        withVehiclesHint:
          "بضاعة المركبات على مستوى الشركة أو ضمن صلاحياتك، وليست جزءاً من مخزون المستودع المختار.",
        vehicleScopes: {
          COMPANY_WIDE: "كل مركبات الشركة",
          AUTHORIZED_LOCATIONS: "المركبات المصرح بقراءتها فقط",
          NO_ACCESS: "رصيد المركبات غير مفصح عنه",
        },
        companyCosts: "التكاليف",
        resultCount: "{{total}} منتج",
        costs: "التكلفة",
        costsHint:
          "بيانات التكلفة مالية على مستوى الشركة وليست تكلفة مستقلة لهذا المستودع. لا تظهر في هذه الشاشة عندما لا توجد لهذا المنتج بضاعة مرتبطة بالمستودع المحدد.",
        lastCompanyPurchase: "تكلفة آخر شراء",
        lastCompanyPurchaseHint:
          "آخر تكلفة شراء فعلية مسجلة لهذا المنتج على مستوى الشركة، بالوحدة التي تم الشراء بها.",
        companyAverage: "متوسط التكلفة",
        companyAverageHint:
          "متوسط تكلفة رصيد الصنف المتبقي في الشركة، محسوب من قيمته وكميته. يساعد في تقييم المخزون؛ أما تكلفة البيع بنظام الوارد أولاً يصرف أولاً (FIFO) فتحسب من دفعات الشراء الفعلية، وليس بالضرورة من هذا المتوسط.",
        unavailable: "غير متاح للبيع",
        unavailableHint:
          "بضاعة موجودة داخل المستودع لكنها غير متاحة للبيع الآن بسبب الصلاحية أو العزل أو منع البيع أو الاستبعاد النهائي من البيع أو التلف أو انتظار الإتلاف.",
        perUnit: "لكل {{unit}}",
        results: "النتائج: {{count}}",
        loadedVariants: "الأصناف المحمّلة من القائمة: {{count}}",
        loadedMoreAvailable: "توجد نتائج إضافية؛ العدد الكلي للمطابقات غير معروف.",
        exactMatchingVariants: "إجمالي الأصناف المطابقة المؤكد: {{count}}",
        loadedCountUnverified: "عدد الأصناف في القائمة لم يتم التحقق منه بعد.",
        page: "صفحة {{page}}",
        noMatches: "لا توجد بيانات مطابقة",
        atMinimum: "وصل للحد الأدنى للمخزون",
        minimumStockLabel: "الحد الأدنى",
        minimumStockUnset: "غير محدد",
        editMinimumStock: "تعديل",
        minimumStockDialogTitle: "تحديد الحد الأدنى للمخزون",
        minimumStockDialogDescription:
          "حدد الحد الأدنى للمنتج {{product}} في المستودع الحالي. عند وصول المتاح للبيع إلى هذا الحد أو أقل سيظهر المنتج كتنبيه أحمر للمسؤول.",
        minimumStockInputLabel: "الحد الأدنى ({{unit}})",
        minimumStockZeroHint:
          "أدخل 0 لإيقاف تنبيه النقص لهذا المنتج في هذا المستودع. الإعداد تابع لشركتك ولا يؤثر على الشركات الأخرى.",
        minimumStockSave: "حفظ الحد الأدنى",
        minimumStockSaved: "تم تحديث الحد الأدنى للمخزون.",
        minimumStockInvalid: "أدخل كمية صحيحة غير سالبة حتى 6 منازل عشرية.",
        minimumStockSaveFailed: "تعذر تحديث الحد الأدنى للمخزون.",
        alertFilterTitle: "عرض الأصناف التي وصلت للحد الأدنى",
        filterButton: "فلترة",
        filterTitle: "فلترة الرصيد الحي",
        filterSubtitle: "طبّق الفلاتر على كامل المخزون، وليس على الصفحة الحالية فقط.",
        stockStateTitle: "حالة الرصيد",
        filterAll: "كل المنتجات",
        filterAllHint: "عرض كل المنتجات الظاهرة لهذا المستودع.",
        filterOnHand: "فيه رصيد بالمستودع",
        filterOnHandHint: "يوجد رصيد مادي داخل المستودع حتى لو كان محجوزاً أو غير متاح للبيع.",
        filterSellable: "متاح للبيع",
        filterSellableHint: "يوجد رصيد متاح للبيع بعد الحجوزات والقيود.",
        filterOutOfStock: "غير متاح للبيع",
        filterOutOfStockHint: "لا يوجد رصيد متاح للبيع حالياً.",
        filterLowStock: "وصل للحد الأدنى",
        filterLowStockHint: "المنتجات عند الحد الأدنى أو أقل.",
        filterLowStockCount: "{{count}} منتج يحتاج انتباه",
        indicatorsTitle: "مؤشرات المخزون",
        indicatorReserved: "عليه حجز",
        indicatorUnavailable: "فيه غير متاح للبيع",
        indicatorDamaged: "فيه تالف",
        indicatorRecalled: "فيه كمية مستبعدة من البيع",
        indicatorVehicle: "رصيد في مركبات مصرح بقراءتها (مستقل عن المستودع)",
        indicatorMinimumUnset: "الحد الأدنى غير محدد",
        familyTitle: "عائلة المنتج",
        selectedFamilyLabel: "العائلة المختارة: {{name}}",
        familySearch: "ابحث باسم العائلة أو الكود...",
        familyNoMatches: "لا توجد عائلات مطابقة.",
        familySearchMinLength: "اكتب حرفين على الأقل للبحث.",
        familyLoadMore: "عرض عائلات إضافية",
        familyRetryMore: "إعادة محاولة تحميل المزيد من العائلات",
        familyLoadedCount: "العائلات المحمّلة: {{count}}",
        allFamilies: "كل العائلات",
        clearFamily: "إلغاء فلتر العائلة",
        family: "العائلة",
        sortTitle: "الترتيب",
        sortNameAsc: "الاسم: أ ← ي",
        sortNameDesc: "الاسم: ي ← أ",
        filterReset: "إلغاء الفلترة",
        rowNumber: "المنتج رقم {{number}}",
        alertTitle: "{{count}} صنف وصل للحد الأدنى",
        alertFiltered: "الجدول يعرض هذه الأصناف فقط",
        alertPreview: "منها: {{items}}{{more}}",
        previousPage: "الصفحة السابقة",
        nextPage: "الصفحة التالية",
        openBatchDetails: "فتح تفاصيل التشغيلات والصلاحية",
        closeBatchDetails: "إغلاق تفاصيل التشغيلات والصلاحية",
        batchDetailsHint: "التشغيلات والصلاحية والحالات",
        batchPanelTitle: "التشغيلات والصلاحية",
        batchPanelHint:
          "الكميات أدناه تخص المستودع المحدد فقط. تكاليف الشراء هي أدلة مالية للمنتج داخل الشركة ولا تغيّر رصيد أي مستودع.",
        loadingBatches: "جاري تحميل تفاصيل التشغيلات...",
        noBatchesInWarehouse: "لا توجد تشغيلات برصيد حالي داخل هذا المستودع.",
        batchNumber: "رقم التشغيلة",
        noLotSupplied: "بدون رقم تشغيلة",
        productionDate: "الإنتاج",
        expiryDate: "الصلاحية",
        expiresToday: "تنتهي اليوم",
        daysRemaining: "متبقي {{count}} يوم",
        expiredSince: "منتهية منذ {{count}} يوم",
        latestBatchPurchase: "آخر شراء لهذه التشغيلة",
        batchPurchaseEvents: "{{count}} عملية توريد مسجلة لهذه التشغيلة",
        noBatchPurchaseEvidence: "لا يوجد دليل شراء مباشر مسجل لهذه التشغيلة",
        noRestrictedStock: "لا توجد كميات مقيدة",
        restricted: "غير متاح للبيع لسبب آخر",
        expiryUnavailable: "غير متاح للبيع بسبب الصلاحية",
        quarantined: "محجور",
        blocked: "موقوف",
        recalled: "مستبعد من البيع",
        damaged: "تالف",
        disposalPending: "بانتظار الإتلاف",
        recalledShort: "مستبعد",
        damagedShort: "تالف",
        batchDisposition: {
          RELEASED: "مفرج عنها",
          QUARANTINED: "محجورة",
          BLOCKED: "موقوفة",
          RECALLED: "مستبعدة نهائيًا من البيع",
        },
        errors: {
          loadFailed: "تعذر تحميل الرصيد الحي.",
          updateTitle: "تعذر تحديث الرصيد الحي",
          noData:
            "تعذر تحميل بيانات الرصيد الحي لهذا المستودع. لم نعرض أرقامًا قديمة أو غير مؤكدة.",
          staleData:
            "تعذر جلب أحدث نسخة. البيانات الظاهرة هي آخر قراءة ناجحة وقد لا تتضمن أحدث الحركات.",
          summaryTitle: "تعذر تحديث ملخص الرصيد",
          summaryUnavailable:
            "جدول المنتجات ما زال متاحًا؛ تعذر فقط تحديث أرقام الملخص.",
          batchLoadFailed: "تعذر تحميل تفاصيل التشغيلات.",
          familyLoadFailed: "تعذر تحميل عائلات المنتجات. أعد المحاولة.",
        },
      },
      inventoryLedger: {
        batch: "التشغيلة",
        balanceBefore: "الرصيد قبل",
        quantity: "الكمية",
        balanceAfter: "الرصيد بعد",
        purchaseCost: "تكلفة الشراء",
        averageAfter: "متوسط التكلفة بعد الحركة",
        supervisor: "المشرف",
        totalCost: "إجمالي التكلفة",
        loadingReference: "جارٍ تحميل جميع حركات المرجع...",
        confirmAdjustment: "تأكيد التعديل",
        errors: {
          loadFailed: "تعذر جلب سجل الحركات.",
          referenceDetailsFailed: "تعذر جلب تفاصيل المرجع.",
          receiptNetFailed: "تعذر حساب صافي فاتورة التوريد.",
          adjustmentFailed: "حدث خطأ أثناء التصحيح.",
          adjustmentPermission: "لا تملك صلاحية تصحيح التوريد في هذا المستودع.",
        },
      },
      inventoryWarehouses: {
        processing: "جاري التنفيذ...",
        noChanges: "لا توجد تغييرات لحفظها.",
        qualityDestinations: {
          title: "وجهات معالجة الجودة والمخزون المقيّد",
          hint: "حدد أين تُجمع الكميات المتأثرة، وأين تُجهز مرتجعات المورد، وأين تُنقل كميات الإتلاف. يحدد الخادم الوجهة تلقائيًا عند تنفيذ الإجراء.",
          active: "مفعّلة",
          notConfigured: "غير مهيأة",
          search: "ابحث عن مستودع بالاسم أو الكود...",
          searchMore: "هناك مستودعات إضافية. استخدم البحث للوصول إليها.",
          choose: "اختر مستودعًا...",
          quarantine: {
            label: "العزل ومعالجة المشكلة",
            hint: "تُجمع فيه الكميات التي تحتاج فحصًا أو استرجاعًا بسبب مشكلة جودة أو سلامة.",
          },
          vendorReturn: {
            label: "تجهيز الإرجاع للمورد",
            hint: "تُنقل إليه الكمية قبل تأكيد تسليمها الفعلي للمورد أو المصنع.",
          },
          disposal: {
            label: "منطقة الإتلاف",
            hint: "تُنقل إليها الكمية قبل تأكيد الإتلاف الفعلي وتسجيل دليله.",
          },
          saveAndActivate: "حفظ وتفعيل الوجهات",
          saved: "تم حفظ وتفعيل وجهات معالجة الجودة.",
          errors: {
            loadPolicy: "تعذر تحميل إعداد وجهات معالجة الجودة.",
            loadLocations: "تعذر تحميل المستودعات المتاحة.",
            required: "اختر وجهة لكل من العزل والإرجاع للمورد والإتلاف.",
            save: "تعذر حفظ وتفعيل وجهات معالجة الجودة.",
          },
        },
        errors: {
          loadFailed: "تعذر تحميل إدارة المستودعات.",
          nameInvalid: "اسم المستودع مطلوب وبحد أقصى 150 حرفاً.",
          codeInvalid: "كود المستودع يجب أن يبدأ بحرف أو رقم ويحتوي فقط على A-Z و0-9 و _ و -.",
          systemCodeReserved: "الكود TRANSIT-SYS محجوز للنظام.",
          saveFailed: "تعذر حفظ تغييرات المستودع.",
          stateFailed: "تعذر تغيير حالة المستودع.",
          deactivationReasonRequired: "سبب تعطيل المستودع مطلوب للتدقيق.",
          reasonTooLong: "سبب العملية لا يجوز أن يتجاوز 1000 حرف.",
        },
      },
      inventoryAccessAdmin: {
        saved: "تم حفظ الصلاحيات.",
        eyebrow: "التحكم بالوصول",
        title: "صلاحيات المستودعات والسيارات",
        description: "مالك الشركة يملك صلاحيات الشركة الكاملة. المنح المحلي يخص الموقع المحدد فقط؛ الفرع والمنطقة لا يمنحان وصولاً تلقائياً.",
        user: "المستخدم",
        chooseUser: "اختر المستخدم",
        companyOwner: "مالك الشركة",
        inactive: "موقوف",
        errors: {
          loadFailed: "تعذر تحميل بيانات الصلاحيات.",
          saveFailed: "تعذر حفظ الصلاحيات.",
        },
      },
      uom: {
        CARTON: "كرتونة",
        CASE: "صندوق",
        PACK: "باكيت",
        BAG: "كيس",
        SACK: "شوال",
        TRAY: "صينية",
        CRATE: "قفص",
        BUNDLE: "حزمة",
        PALLET: "طبلية",
        NONE: "بدون عبوة",
        EACH: "حبة",
      },
      errors: {
        serverReasonWithCodeAndReference:
          "{{message}} — رمز الخطأ: {{code}} — رقم التتبع: {{requestId}}",
        serverReasonWithCode:
          "{{message}} — رمز الخطأ: {{code}}",
        serverReasonWithReference:
          "{{message}} — رقم التتبع: {{requestId}}",
        fallbackWithCodeAndReference:
          "{{fallback}} — رمز الخطأ: {{code}} — رقم التتبع: {{requestId}}",
        fallbackWithCode:
          "{{fallback}} — رمز الخطأ: {{code}}",
        fallbackWithReference:
          "{{fallback}} — رقم التتبع: {{requestId}}",
        unexpected:
          "حدث خطأ غير متوقع في الخادم.",
        unexpectedWithReference:
          "حدث خطأ غير متوقع في الخادم. رقم التتبع: {{requestId}}",
        codes: {
          ...suppliers.ar.errors,
          DISPATCH_VEHICLE_LOAD_CHANGED: "تغيّر مخزون السيارة منذ فتح الحمولة. تحقق من نتيجة الطلب الأصلي وراجع رصيد السيارة.",
          D07_EXPECTED_STOCK_MISSING: dispatchRouteLoad.ar.custodyRequired,
          DISPATCH_VEHICLE_INVENTORY_INVALID: dispatchRouteLoad.ar.custodyRequired,
          D07_INVALID_BUSINESS_ID: dispatchRouteLoad.ar.selectResources,
          D07_INVALID_QUANTITIES: dispatchRouteLoad.ar.invalid,
          D07_DUPLICATE_VARIANT: dispatchRouteLoad.ar.invalid,
          D07_EMPTY_ROUTE_LOAD: dispatchRouteLoad.ar.emptyLoad,
          DISPATCH_UOM_METADATA_INVALID: dispatchRouteLoad.ar.blocked,
          DISPATCH_UOM_METADATA_MISSING: dispatchRouteLoad.ar.blocked,
          SUPPLIER_REQUIRED: "اختر موردًا نشطًا لهذه العملية الجديدة.",
          WHOLE_PRODUCT_RETURN_MULTIPLE_SUPPLIERS: "الكمية الحالية مرتبطة بأكثر من مورد، لذلك لن يختار النظام موردًا عشوائيًا. راجع الموردين والكميات أولًا.",
          WHOLE_PRODUCT_RETURN_SUPPLIER_UNKNOWN: "تعذر تحديد مورد موثق للكمية الحالية من سجل التوريد. لا يمكن تنفيذ الإرجاع تلقائيًا بأمان.",
          WHOLE_PRODUCT_RETURN_SUPPLIER_CHANGED: "تغير مورد الكمية منذ فتح النافذة. حدّث البيانات ثم أعد المحاولة.",
          SUPERVISOR_CONFIRMATION_FAILED: "كلمة مرور المشرف غير صحيحة. لم يتم تنفيذ أي تغيير.",
          LIVE_STOCK_RESPONSE_INVALID: "استجابة الرصيد الحي غير صالحة أو غير مكتملة.",
          LIVE_STOCK_BATCH_RESPONSE_INVALID: "استجابة تفاصيل التشغيلات غير صالحة أو غير مكتملة.",
          LIVE_STOCK_LOCATION_NOT_FOUND: "المستودع المحدد غير متاح.",
          LIVE_STOCK_PRODUCT_NOT_FOUND: "المنتج المحدد غير متاح.",
          STOCK_MINIMUM_ADMIN_REQUIRED: "تعديل الحد الأدنى متاح لمسؤول الشركة فقط.",
          STOCK_MINIMUM_LOCATION_NOT_FOUND: "المستودع المحدد غير موجود أو غير فعال.",
          STOCK_MINIMUM_PRODUCT_NOT_FOUND: "المنتج المحدد غير موجود ضمن هذه الشركة.",
          STOCK_MINIMUM_PRODUCT_LOCATION_REQUIRED: "اربط المنتج بالمستودع قبل تحديد الحد الأدنى له.",
          STOCK_MINIMUM_UOM_UNSUPPORTED: "وحدة الحد الأدنى لا تملك تحويلاً صالحاً إلى وحدة أساس المنتج.",
          STOCK_MINIMUM_UOM_INVALID: "تحويل وحدة الحد الأدنى غير صالح.",
          STOCK_MINIMUM_QUANTITY_INVALID: "كمية الحد الأدنى غير صالحة.",
          STOCK_MINIMUM_VERSION_CONFLICT: "تغير الحد الأدنى منذ فتح الصفحة. حدّث الرصيد ثم أعد المحاولة.",
          STOCK_MINIMUM_POLICY_INACTIVE: "سياسة هذا المنتج غير فعالة حالياً.",
          STOCK_MINIMUM_EXCEEDS_TARGET: "الحد الأدنى لا يجوز أن يتجاوز الكمية المستهدفة الحالية.",
          STOCK_MINIMUM_IDEMPOTENCY_CONFLICT: "تعارض طلب تعديل الحد الأدنى مع طلب سابق.",
          STOCK_MINIMUM_SCOPE_INVALID: "اختيار نطاق الحد الأدنى غير صالح.",
          STOCK_MINIMUM_BULK_CONFLICT: "تعذر تطبيق الحد الأدنى على كامل النطاق بأمان. راجع التعارضات أولاً.",
          LIVE_STOCK_PROJECTION_UNAVAILABLE: "تعذر تحديث الرصيد الحي حالياً. أعد المحاولة بعد قليل.",
          LIVE_STOCK_PROJECTION_NOT_READY: "بيانات الرصيد الحي غير جاهزة للعرض. يحتاج مسؤول النظام إلى فحص جاهزية بيانات الرصيد وإعادة بنائها بأمان عند الحاجة؛ إعادة المحاولة وحدها قد لا تحل المشكلة.",
          LIVE_STOCK_SEARCH_TOO_SHORT: "أدخل حرفين على الأقل للبحث في المخزون.",
          LIVE_STOCK_FAMILY_SEARCH_TOO_SHORT: "أدخل حرفين على الأقل للبحث في عائلات المنتجات.",
          LIVE_STOCK_ALERT_FILTER_CONFLICT: "لا يمكن دمج فلتر التنبيهات مع حالة رصيد أخرى.",
          LIVE_STOCK_FAMILY_INVALID: "عائلة المنتج المحددة غير صالحة.",
          WAREHOUSE_LOCATION_RESPONSE_INVALID: "استجابة قائمة المستودعات غير صالحة أو غير مكتملة.",
          WAREHOUSE_LOCATION_MUTATION_RESPONSE_INVALID: "استجابة عملية المستودع غير صالحة أو غير مكتملة.",
          INVENTORY_ACCESS_ADMIN_RESPONSE_INVALID: "استجابة إدارة الصلاحيات غير صالحة أو غير مكتملة.",
          LEDGER_REFERENCE_DUPLICATE_MOVEMENT: "تفاصيل المرجع تحتوي حركة مكررة بين الصفحات.",
          LEDGER_REFERENCE_CURSOR_INVALID: "تسلسل صفحات تفاصيل المرجع غير متسق.",
          LEDGER_REFERENCE_TOO_LARGE: "عدد حركات المرجع كبير جداً للعرض المباشر؛ استخدم تقريراً مخصصاً.",
          INVENTORY_ACCESS_RESPONSE_INVALID: "استجابة صلاحيات المخزون غير صالحة أو غير مكتملة.",
          INVENTORY_ACCESS_SCOPE_MISMATCH: "استجابة صلاحيات المخزون لا تطابق الموقع المحدد.",
          INVENTORY_LOCATION_CAPABILITIES_RESPONSE_INVALID: "استجابة صلاحيات المواقع غير صالحة أو غير مكتملة.",
          WAREHOUSE_SETUP_RESPONSE_INVALID: "استجابة حالة إعداد المستودعات غير صالحة أو غير مكتملة.",
          WAREHOUSE_STATUS_RESPONSE_INVALID: "استجابة حالة قفل المستودع غير صالحة أو غير مكتملة.",
          INBOUND_WAREHOUSE_AUDIT_LOCKED:
            "لا يمكن توثيق الاستلام لأن المستودع مقفل بسبب جلسة جرد مفتوحة ({{stocktake_reference}}). أنهِ الجرد أو ألغِه أولًا ثم أعد المحاولة.",
          LIVE_STOCK_BATCH_SCOPE_MISMATCH: "تفاصيل التشغيلات لا تطابق المستودع أو المنتج المحدد.",
          STOCK_MINIMUM_BULK_RESPONSE_INVALID: "استجابة إدارة الحد الأدنى للمخزون غير صالحة أو غير مكتملة.",
          LIVE_STOCK_BATCH_DETAILS_FAILED: "تعذر تحميل تفاصيل التشغيلات.",
          OPERATIONS_RESPONSE_INVALID: "استجابة غرفة العمليات غير صالحة أو غير مكتملة.",
          INBOUND_DUPLICATE_BATCH_UOM_LINE: "لا تكرر نفس المنتج ونفس التشغيلة ونفس وحدة الشراء في أكثر من سطر. استخدم سطراً إضافياً فقط لوحدة شراء مختلفة.",
          VALIDATION_ERROR: "بيانات الطلب غير صالحة. راجع الحقول المدخلة.",
          RATE_LIMITED: "تم تجاوز الحد المسموح من الطلبات. حاول مرة أخرى لاحقاً.",
          REQUEST_TOO_LARGE: "حجم الطلب يتجاوز الحد المسموح.",
          INTERNAL_SERVER_ERROR: "حدث خطأ داخلي في الخادم.",
          IDENTITY_NOT_READY: "هوية الشركة أو المستخدم غير جاهزة بعد. حدّث الصفحة وأعد المحاولة.",
          CATALOG_CONTRACT_INVALID: "وصلت بيانات كتالوج غير صالحة أو غير مكتملة.",
          CATALOG_LIFECYCLE_SCOPE_MISMATCH: "استجابة أمر دورة الحياة لا تطابق المنتج المحدد.",
          CATALOG_LIFECYCLE_PREFLIGHT_STALE: "تغير المنتج منذ فحص الأرشفة. حدّث البيانات وأعد الفحص.",
          CATALOG_PRODUCT_LOCATIONS_LIMIT_EXCEEDED: "عدد روابط الصنف تجاوز الحد الآمن للواجهة.",
          CATALOG_PRODUCT_LOCATION_SCOPE_MISMATCH: "استجابة ربط الصنف بالمستودع لا تطابق النطاق المحدد.",
          PRODUCT_LOCATION_NOT_FOUND: "ربط الصنف بالمستودع غير موجود أو لم يعد متاحاً.",
          PRODUCT_LOCATION_TARGET_NOT_FOUND: "المستودع غير موجود أو غير قابل للربط.",
          PRODUCT_LOCATION_VARIANT_NOT_ACTIVE: "يمكن إنشاء ربط جديد لمنتج نشط فقط.",
          PRODUCT_LOCATION_CONFLICT: "تعذر حفظ ربط الصنف بالمستودع بسبب تعارض في البيانات.",
          PRODUCT_LOCATION_VERSION_CONFLICT: "تغير ربط الصنف بالمستودع. حدّث البيانات وأعد المحاولة.",
          PRODUCT_LOCATION_DELETE_BLOCKED: "لا يمكن حذف ربط مستخدم أو مرتبط بسجل تشغيلي.",
          PRODUCT_LOCATION_SCOPE_MISMATCH: "المستودع المرسل لا يطابق ربط الصنف المطلوب.",
          PACKAGE_UOMS_RESPONSE_INVALID: "استجابة وحدات العبوة غير صالحة أو غير مكتملة.",
          PRODUCT_FAMILIES_RESPONSE_INVALID: "استجابة عائلات المنتجات غير صالحة أو غير مكتملة.",
          PRODUCT_BARCODES_RESPONSE_INVALID: "استجابة باركودات المنتج غير صالحة أو غير مكتملة.",
          PRODUCT_BARCODE_MUTATION_RESPONSE_INVALID: "استجابة تعديل الباركود غير صالحة أو غير مكتملة.",
          PRODUCT_BARCODES_SCOPE_MISMATCH: "بيانات الباركود لا تطابق المنتج المحدد.",
          PRODUCT_BARCODES_CURSOR_DUPLICATE: "صفحات الباركود تحتوي سجلاً مكرراً.",
          PRODUCT_IMPORT_ACCEPTED_RESPONSE_INVALID: "استجابة بدء استيراد المنتجات غير صالحة أو غير مكتملة.",
          PRODUCT_IMPORT_COMMAND_RESPONSE_INVALID: "استجابة أمر استيراد المنتجات غير صالحة أو غير مكتملة.",
          PRODUCT_IMPORT_COMMAND_SCOPE_MISMATCH: "استجابة أمر الاستيراد لا تطابق عملية الاستيراد الحالية.",
          PRODUCT_IMPORT_STATE_RESPONSE_INVALID: "استجابة حالة استيراد المنتجات غير صالحة أو غير مكتملة.",
          PRODUCT_IMPORT_ERRORS_RESPONSE_INVALID: "استجابة أخطاء استيراد المنتجات غير صالحة أو غير مكتملة.",
          PRODUCT_IMPORT_ERROR_PAGE_INVALID: "استجابة صفحة أخطاء الاستيراد غير صالحة؛ أعد المحاولة.",
          PRODUCT_IMPORT_CORRECTION_STALE_JOB: "تغيرت عملية الاستيراد؛ حدّث الصفوف قبل الحفظ.",
          PRODUCT_IMPORT_CORRECTION_STALE_ROW: "تغير هذا الصف؛ حدّث الصفوف قبل الحفظ.",
          PRODUCT_IMPORT_CORRECTION_ROW_NOT_EDITABLE: "يسمح بتصحيح الصفوف المرفوضة فقط.",
          PRODUCT_IMPORT_CORRECTION_DETAILS_EXPIRED: "انتهت مدة الاحتفاظ بتفاصيل الصف.",
          PRODUCT_IMPORT_CORRECTION_FILE_REQUIRED: "اختر ملف التصحيح الرسمي قبل الحفظ.",
          PRODUCT_IMPORT_CORRECTION_RESPONSE_INVALID: "وصلت استجابة غير صالحة من خادم التصحيح؛ راجع حالة العملية قبل المحاولة.",
          PRODUCT_IMPORT_INLINE_DATA_TOO_LARGE: "بيانات الأخطاء أكبر من حد العرض المباشر؛ استخدم ملف التصحيح.",
          PRODUCT_IMPORT_CORRECTION_REQUEST_REUSED: "هوية التصحيح استخدمت سابقًا بمدخلات مختلفة.",
          PRODUCT_IMPORT_CORRECTION_FIELD_INVALID: "يُسمح بتعديل الأعمدة المرتبطة فقط.",
          PRODUCT_IMPORT_CORRECTION_ROWS_INVALID: "صيغة تصحيح الصفوف غير صالحة.",
          PRODUCT_IMPORT_CORRECTION_PAYLOAD_TOO_LARGE: "حجم التعديل كبير؛ قلل عدد الصفوف المعدلة.",
          PRODUCT_IMPORT_CORRECTION_CONFLICT: "تعارض حفظ التصحيح مع حالة الاستيراد؛ راجع الحالة.",
          PRODUCT_IMPORT_INLINE_RESPONSE_INVALID: "استجابة صفوف التصحيح غير صالحة.",
          PRODUCT_IMPORT_INLINE_TOO_MANY_ROWS: "عدد الصفوف أكبر من حد العرض المباشر؛ استخدم ملف Excel.",
          PRODUCT_IMPORT_CORRECTION_ROUTE_CONFLICT: "هناك تصحيح آخر أو مسودة معلّقة لنفس عملية الاستيراد. أنهِ التصحيح الحالي أو تجاهل مسودته قبل استخدام طريقة أخرى.",
          PRODUCT_IMPORT_INLINE_TOO_MANY_BYTES: "حجم التصحيحات أكبر من الحد الآمن.",
          COMPANY_NOT_FOUND: "الشركة غير موجودة أو غير متاحة.",
          PRODUCT_NOT_FOUND: "المنتج غير موجود أو غير متاح.",
          SIMPLE_PRODUCT_FIELD_REQUIRED: "أحد الحقول المطلوبة للمنتج مفقود.",
          SIMPLE_PRODUCT_FIELD_INVALID: "إحدى قيم المنتج غير صالحة.",
          SIMPLE_PRODUCT_FILTER_INVALID: "أحد فلاتر المنتجات غير صالح.",
          SIMPLE_PRODUCT_SORT_INVALID: "خيار فرز المنتجات غير صالح.",
          SIMPLE_PRODUCT_PRICE_FILTER_FORBIDDEN: "فلترة المنتجات حسب السعر تتطلب صلاحية عرض الأسعار.",
          SIMPLE_PRODUCT_PACKAGE_UOM_UNSUPPORTED: "نوع العبوة الخارجية المحدد غير مدعوم في مسار المنتجات المبسط.",
          SIMPLE_PRODUCT_PACKAGING_INVALID: "بيانات تعبئة المنتج غير صالحة.",
          SIMPLE_PRODUCT_NO_PACKAGE_FACTOR_INVALID: "المنتج بدون عبوة خارجية يجب أن يستخدم وحدة أساسية واحدة.",
          SIMPLE_PRODUCT_PACKAGE_PRICE_WITHOUT_PACKAGE: "لا يمكن إدخال سعر عبوة لمنتج لا يملك عبوة خارجية.",
          SIMPLE_PRODUCT_PACKAGE_FACTOR_INVALID: "العبوة الخارجية يجب أن تحتوي وحدتين أساسيتين على الأقل.",
          SIMPLE_PRODUCT_PACKAGE_BARCODE_WITHOUT_PACKAGE: "لا يمكن إضافة باركود عبوة لمنتج بدون عبوة خارجية.",
          SIMPLE_PRODUCT_UOM_MISSING: "بيانات وحدة قياس مطلوبة للمنتج مفقودة.",
          SIMPLE_PRODUCT_UOM_SHAPE_UNSUPPORTED: "تركيب وحدات هذا المنتج متقدم ولا يمكن تعديله بأمان من المسار المبسط.",
          SIMPLE_PRODUCT_EMPTY: "لم يتم تقديم أي منتج للعملية.",
          SIMPLE_PRODUCT_FAMILY_NOT_FOUND: "عائلة المنتج غير موجودة.",
          SIMPLE_PRODUCT_FAMILY_NOT_EMPTY: "لا يمكن حذف عائلة تحتوي على منتجات.",
          SIMPLE_PRODUCT_FAMILY_AMBIGUOUS: "اختر عائلة موجودة أو أدخل عائلة جديدة، وليس الاثنين معاً.",
          SIMPLE_PRODUCT_FAMILY_MODE_INVALID: "خيار العائلة غير صالح.",
          SIMPLE_PRODUCT_FAMILY_SELECTION_REQUIRED: "اختر عائلة موجودة من القائمة.",
          SIMPLE_PRODUCT_FAMILY_NAME_REQUIRED: "أدخل اسم العائلة الجديدة.",
          SIMPLE_PRODUCT_FAMILY_NAME_AMBIGUOUS: "يوجد أكثر من عائلة بالاسم نفسه. اختر العائلة من القائمة.",
          SIMPLE_PRODUCT_FAMILY_CONFLICT: "تعذر حفظ عائلة المنتج بسبب تعارض في البيانات.",
          SIMPLE_PRODUCT_FAMILY_IDEMPOTENCY_CONFLICT: "طلب حفظ العائلة يتعارض مع طلب سابق.",
          SIMPLE_PRODUCT_CONFLICT: "تعذر إنشاء المنتج بسبب تعارض في البيانات.",
          SIMPLE_PRODUCT_PRICE_CONFLICT: "تعذر تحديث السعر بسبب تعارض في البيانات.",
          SIMPLE_PRODUCTS_APPROVAL_MODE_UNSUPPORTED: "مسار المنتجات المبسط غير متاح عند تفعيل مراجعة واعتماد التسعير.",
          SIMPLE_PRODUCTS_ADVANCED_PRICING_ACTIVE: "يوجد تسعير متقدم فعال أو مجدول؛ استخدم مسار التسعير المتقدم.",
          SIMPLE_PRODUCTS_FUTURE_PRICING_ACTIVE: "يوجد تسعير افتراضي مستقبلي مجدول للشركة.",
          SIMPLE_PRODUCTS_MULTIPLE_DEFAULT_PRICES: "يوجد أكثر من تسعير افتراضي فعال للشركة.",
          SIMPLE_PRODUCTS_OFFERS_BLOCKED: "إعداد التسعير الافتراضي الحالي لا يسمح بهذا المسار المبسط.",
          SIMPLE_PRODUCT_DEFAULT_PRICE_BOOK_INVALID: "دفتر الأسعار الافتراضي للشركة غير صالح.",
          SIMPLE_PRODUCT_CURRENCY_MISMATCH: "عملة دفتر الأسعار الافتراضي لا تطابق عملة الشركة.",
          SIMPLE_PRODUCT_DEFAULT_BOOK_CONFLICT: "تعذر إنشاء دفتر أسعار افتراضي آمن للشركة.",
          PRODUCT_IMPORT_FILE_NAME_INVALID: "اسم ملف الاستيراد غير صالح.",
          PRODUCT_IMPORT_MAPPING_NAME_REQUIRED: "يجب ربط عمود باسم المنتج قبل المتابعة.",
          PRODUCT_IMPORT_MAPPING_PRICE_REQUIRED: "يجب ربط عمود سعر واحد على الأقل قبل المتابعة.",
          PRODUCT_IMPORT_MAPPING_CONFLICT: "ربط أعمدة الاستيراد يتعارض مع حالة العملية الحالية.",
          PRODUCT_IMPORT_NOT_FOUND: "عملية استيراد المنتجات غير موجودة أو غير متاحة.",
          PRODUCT_IMPORT_NOT_RETRYABLE: "عملية الاستيراد الحالية لا يمكن إعادة محاولتها.",
          PRODUCT_IMPORT_QUEUE_UNAVAILABLE: "خدمة استيراد المنتجات غير متاحة حالياً. أعد المحاولة لاحقاً.",
          INVALID_CURSOR: "مؤشر الصفحة غير صالح أو لا يطابق نطاق الطلب الحالي.",
          IDEMPOTENCY_CONFLICT: "رقم العملية مستخدم لطلب مختلف.",
          VARIANT_NOT_FOUND: "الصنف المحدد غير موجود أو غير متاح.",
          VARIANT_VERSION_CONFLICT: "تغير الصنف منذ فتحه. حدّث البيانات وأعد المحاولة.",
          PRODUCT_NAME_INVALID: "اسم المنتج غير صالح.",
          PRODUCT_NAME_EDIT_LIFECYCLE_BLOCKED: "يمكن تعديل اسم المنتج المنشور فقط عندما يكون فعالاً أو قيد الإيقاف.",
          PRODUCT_NAME_MUTATION_RESPONSE_INVALID: "استجابة تعديل اسم المنتج غير صالحة أو غير مكتملة.",
          PRODUCT_NAME_MUTATION_SCOPE_MISMATCH: "استجابة تعديل الاسم لا تطابق المنتج المحدد.",
          VARIANT_STRUCTURE_LOCKED: "لا يمكن تعديل بنية الصنف بعد خروجه من حالة المسودة.",
          VARIANT_IDENTITY_CONFLICT: "هوية الصنف أو SKU/GTIN مستخدمة مسبقاً.",
          VARIANT_CONFLICT: "تعذر تعديل الصنف بسبب تعارض في البيانات.",
          UOM_NOT_FOUND: "وحدة القياس المحددة غير موجودة.",
          UOM_STRUCTURE_LOCKED: "تحويلات وحدات القياس قابلة للتعديل في حالة المسودة فقط.",
          UOM_CONVERSION_CONFLICT: "تحويل وحدة القياس موجود مسبقاً أو يتعارض مع تحويل آخر.",
          UOM_CONVERSION_NOT_FOUND: "تحويل وحدة القياس غير موجود.",
          UOM_CONVERSION_VERSION_CONFLICT: "تغير تحويل وحدة القياس منذ فتحه. حدّث البيانات وأعد المحاولة.",
          BARCODE_NOT_FOUND: "الباركود غير موجود.",
          BARCODE_VALUE_INVALID: "قيمة الباركود غير صالحة.",
          BARCODE_UOM_NOT_IN_PRODUCT: "الوحدة المختارة ليست جزءاً من هذا المنتج.",
          BARCODE_EXPECTATION_INVALID: "تعذر التحقق من نسخة الباركود الحالية.",
          BARCODE_UOM_MISSING: "تعذر العثور على وحدة الباركود.",
          BARCODE_VERSION_CONFLICT: "تغير الباركود منذ فتحه. حدّث البيانات وأعد المحاولة.",
          BARCODE_VALIDITY_INVALID: "فترة صلاحية الباركود غير صالحة.",
          BARCODE_CONFLICT: "الباركود الفعال أو الأساسي يتعارض مع سجل آخر.",
          GS1_INVALID: "قيمة GS1 غير صالحة.",
          PRODUCT_CODE_CONFLICT: "كود المنتج مستخدم مسبقاً.",
          PRODUCT_STATE_CONFLICT: "حالة المنتج تغيرت أو تتعارض مع العملية المطلوبة.",
          PRODUCT_VERSION_CONFLICT: "تغير المنتج منذ فتحه. حدّث البيانات وأعد المحاولة.",
          PRODUCT_PUBLISH_READINESS_FAILED: "المنتج غير جاهز للنشر. أكمل البيانات المطلوبة أولاً.",
          PRODUCT_PUBLISH_TRANSITION_INVALID: "لا يمكن نشر المنتج من حالته الحالية.",
          PRODUCT_STATE_INVALID: "حالة المنتج غير صالحة.",
          PRODUCT_CREATION_STATE_INVALID: "تعذر إنشاء المنتج بالحالة المطلوبة.",
          FILE_READ_FAILED: "تعذر قراءة الملف المحدد.",
          INITIAL_PRICE_HISTORY_EXISTS: "يوجد سجل أسعار سابق لهذا المنتج، لذلك لا يمكن إنشاء سعر أولي جديد.",
          PRODUCT_IMPORT_COMMAND_JOB_MISSING: "تعذر تحديد عملية الاستيراد المطلوبة لهذا الإجراء.",
          PRODUCT_IMPORT_INLINE_PENDING_UNAVAILABLE: "تعذر استعادة أمر تصحيح الاستيراد المعلّق بأمان.",
          PRODUCT_TRACKING_SCOPE_MISMATCH: "بيانات إعدادات التتبع لا تخص المنتج الحالي.",
          PRODUCT_RETIRE_TRANSITION_INVALID: "لا يمكن بدء إيقاف المنتج من حالته الحالية.",
          PRODUCT_RESTORE_TRANSITION_INVALID: "لا يمكن استعادة المنتج من حالته الحالية.",
          PRODUCT_RESTORE_READINESS_FAILED: "المنتج غير جاهز للاستعادة إلى الحالة الفعالة.",
          PRODUCT_ARCHIVE_TRANSITION_INVALID: "لا يمكن أرشفة المنتج من حالته الحالية.",
          PRODUCT_ARCHIVE_BLOCKED: "لا يمكن أرشفة المنتج قبل معالجة الموانع الحالية.",
          PRODUCT_HOLD_OPEN: "يوجد إيقاف تشغيلي مفتوح يجب معالجته أولاً.",
          PRODUCT_RECALL_OPEN: "بيع المنتج موقوف بسبب مشكلة حاليًا. عالج الحالة أو أعد إتاحة البيع أولًا.",
          PRODUCT_RECALL_INBOUND_NEW_BLOCKED: "لا يمكن توريد هذا المنتج لأنه موقوف حاليًا بسبب مشكلة جودة أو سلامة. عالج حالة المنتج أولًا ثم أعد المحاولة.",
          DISPATCH_ADJUSTMENT_INVALID: "تعذر التحقق من كمية تعديل الحمولة أو وحدة المنتج. راجع البيانات ثم أعد المحاولة.",
          DISPATCH_TRANSFER_RESPONSE_INVALID: "تعذر التحقق من كميات المصافحات ووحداتها. حدّث الرادار وحاول مجددًا.",
          DISPATCH_ROUTE_CONTEXT_CHANGED: "تغيّر سياق خط السير أو السيارة أو المستودع أو الجلسة. افتح تعديل الحمولة من جديد.",
          DISPATCH_ADJUSTMENT_CANCELLED: "هذا الطلب ملغى نهائياً ولن يُنفذ. افتح تعديل حمولة جديداً.",
          DISPATCH_ADJUSTMENT_CONTEXT_REQUIRED: "هذا طلب قديم بلا سياق فيزيائي موثوق، ولا يمكن تنفيذه كطلب جديد. افتح تعديل الحمولة من جديد.",
          DISPATCH_ADJUSTMENT_INDETERMINATE: "هذا الطلب يحمل دليلاً غير مكتمل وتم عزله للمراجعة. لا تعِد تنفيذه.",
          DISPATCH_RECOVERY_INDETERMINATE: "يوجد دليل غير مكتمل للطلب السابق؛ لا يمكن إلغاؤه آلياً.",
          DISPATCH_RECOVERY_PAYLOAD_CONFLICT: "هوية الطلب السابق مرتبطة بكميات مختلفة؛ أوقف العملية وراجع الدليل.",
          DISPATCH_RECOVERY_ACTOR_CONFLICT: "هوية الطلب السابق مرتبطة بمستخدم آخر؛ لا يمكن تسويتها من هذا الحساب.",
          DISPATCH_PRODUCT_CURSOR_INVALID: "تغيّر سياق البحث أو انتهت صلاحية متابعة النتائج. أعد البحث من البداية.",
          DISPATCH_PRODUCT_CONTEXT_REQUIRED: "اختر سيارة ومستودع المصدر للبحث عن المنتجات.",
          DISPATCH_ADJUSTMENT_NEGATIVE: "رصيد السيارة والمصافحات المعلقة لا يغطيان مقدار الإرجاع المطلوب.",
          DRIVER_MOBILE_QUANTITY_PRECISION_UNSUPPORTED: "هذه الجلسة مرتبطة بتطبيق المندوب الذي يدعم حاليًا كميات صحيحة بالوحدة الأساسية فقط. أدخل مقدار تعديل صحيحًا؛ لم تُنشأ أي مصافحة.",
          DISPATCH_ADJUSTMENT_RESPONSE_INVALID: "لم تتأكد نتيجة تعديل الحمولة. أعد التحقق بنفس الطلب قبل تعديل جديد.",
          PRODUCT_RECALL_COMPLETION_REQUIRED: "لا يمكن إعادة إتاحة البيع قبل تنفيذ المتطلبات الموضحة في حالة البيع.",
          PRODUCT_RECALL_TRANSITION_INVALID: "حالة المنتج الحالية لا تسمح بإيقاف البيع بسبب مشكلة.",
          PRODUCT_RECALL_CLOSE_INVALID: "البيع ليس في حالة «موقوف لحين المعالجة».",
          PRODUCT_SALES_HOLD_TRANSITION_INVALID: "لا يمكن إيقاف بيع المنتج من حالته الحالية.",
          PRODUCT_SALES_HOLD_RELEASE_INVALID: "لا يوجد إيقاف بيع يمكن تحريره.",
          PRODUCT_DRAFT_DELETE_BLOCKED: "لا يمكن حذف المسودة قبل معالجة الارتباطات أو الموانع الحالية.",
          PRODUCT_DELETE_DRAFT_TRANSITION_INVALID: "حذف المنتج متاح للمسودة فقط.",
          PRODUCT_TRACKING_MODE_INVALID: "إعداد تتبع التشغيلة أو الصلاحية غير صالح.",
          PRODUCT_TRACKING_ID_INVALID: "هوية المنتج المستخدمة لتعديل التتبع غير صالحة.",
          PRODUCT_TRACKING_DATE_INVALID: "تاريخ التتبع غير صالح.",
          PRODUCT_TRACKING_INTERNAL_BATCH_INVALID: "هوية التشغيلة الداخلية غير صالحة.",
          LIVE_STOCK_PROJECTION_FAILED: "تعذر تحديث إسقاط الرصيد الحي بعد العملية.",
          PRICE_AMOUNT_INVALID: "قيمة السعر غير صالحة.",
          PRICE_NOT_RESOLVED: "تعذر تحديد سعر فعال لهذا المنتج.",
          PRICE_PRECISION_UNSUPPORTED: "دقة السعر المطلوبة غير مدعومة.",
          PRICE_BOOK_NOT_FOUND: "دفتر الأسعار غير موجود.",
          PRICE_BOOK_INACTIVE: "دفتر الأسعار غير فعال.",
          PRICE_BOOK_VERSION_CONFLICT: "تغير دفتر الأسعار. حدّث البيانات وأعد المحاولة.",
          PRICE_ENTRY_NOT_FOUND: "سجل السعر غير موجود.",
          PRICE_ENTRY_VERSION_CONFLICT: "تغير سجل السعر. حدّث البيانات وأعد المحاولة.",
          PRICE_ENTRY_IMMUTABLE: "لا يمكن تعديل سجل سعر منشور مباشرة.",
          PRICE_EFFECTIVITY_INVALID: "فترة فعالية السعر غير صالحة.",
          PRICE_EFFECTIVITY_CONFLICT: "فترة فعالية السعر تتعارض مع سعر آخر.",
          PRICE_EFFECTIVITY_BEFORE_PUBLICATION: "لا يمكن أن يبدأ السعر قبل نشره.",
          PRICE_VARIANT_NOT_FOUND: "الصنف المطلوب للتسعير غير موجود.",
          PRICE_UOM_MAPPING_UNRESOLVED: "تعذر ربط وحدة السعر بوحدة المنتج.",
          PRICE_UOM_MAPPING_AMBIGUOUS: "يوجد أكثر من ربط محتمل لوحدة السعر.",
          PRICE_ASSIGNMENT_SCOPE_INVALID: "نطاق تعيين السعر غير صالح.",
          PRICE_ASSIGNMENT_SCOPE_NOT_FOUND: "نطاق تعيين السعر غير موجود.",
          PRICE_ASSIGNMENT_SCOPE_RESERVED: "نطاق تعيين السعر محجوز ولا يمكن استخدامه هنا.",
          PRICE_ASSIGNMENT_TIE: "يوجد أكثر من سعر بنفس أولوية المطابقة.",
          PRICE_BRANCH_NOT_FOUND: "الفرع المحدد للتسعير غير موجود.",
          PRICE_CUSTOMER_NOT_FOUND: "العميل المحدد للتسعير غير موجود.",
          COMMERCIAL_CONTEXT_LOCKED: "السياق التجاري مقفل ولا يمكن تغييره أثناء هذه العملية.",
          PRICE_RESOLVE_INPUT_INVALID: "مدخلات احتساب السعر غير صالحة.",
          PRICE_PUBLICATION_NOT_FOUND: "نشرة الأسعار غير موجودة.",
          PRICE_PUBLICATION_NOT_EDITABLE: "نشرة الأسعار لم تعد قابلة للتعديل.",
          PRICE_PUBLICATION_STATE_CONFLICT: "حالة نشرة الأسعار لا تسمح بهذه العملية.",
          PRICE_PUBLICATION_VERSION_CONFLICT: "تغيرت نشرة الأسعار. حدّث البيانات وأعد المحاولة.",
          PRICE_PUBLICATION_EMPTY: "لا يمكن نشر قائمة أسعار فارغة.",
          PRICE_PUBLICATION_EFFECTIVE_AT_REQUIRED: "تاريخ بدء فعالية الأسعار مطلوب.",
          PRICING_APPROVAL_POLICY_INVALID: "إعداد مراجعة واعتماد التسعير غير صالح.",
          PRICING_APPROVAL_NOT_ENABLED: "مراجعة واعتماد التسعير غير مفعلة.",
          PRICING_APPROVAL_REQUIRED: "هذه العملية تحتاج اعتماداً قبل التنفيذ.",
          PRICING_DATETIME_OFFSET_REQUIRED: "تاريخ التسعير يجب أن يتضمن المنطقة الزمنية.",
          PRICING_SEPARATION_OF_DUTIES: "سياسة فصل الصلاحيات تمنع نفس المستخدم من تنفيذ المرحلتين.",
          TENANT_NOT_FOUND: "الشركة غير موجودة أو غير متاحة.",
          PRODUCT_NOT_OPERATIONAL: "المنتج غير متاح تشغيلياً حالياً.",
          SIMPLE_PRODUCTS_RESPONSE_INVALID: "استجابة قائمة المنتجات غير صالحة أو غير مكتملة.",
          SIMPLE_PRODUCT_CREATE_RESPONSE_INVALID: "استجابة إنشاء المنتج غير صالحة أو غير مكتملة.",
          SIMPLE_PRODUCT_PRICE_RESPONSE_INVALID: "استجابة تحديث سعر المنتج غير صالحة أو غير مكتملة.",
          SIMPLE_PRODUCT_PRICE_SCOPE_MISMATCH: "استجابة تحديث السعر لا تطابق المنتج المحدد.",
          PRODUCT_TRACKING_DEFAULTS_RESPONSE_INVALID: "استجابة إعدادات تتبع المنتجات غير صالحة.",
          PRODUCT_TRACKING_MUTATION_RESPONSE_INVALID: "استجابة تعديل تتبع المنتج غير صالحة.",
          PRODUCT_TRACKING_LOCKED: "لا يمكن تغيير إعدادات التتبع بالطريقة العادية لأن للمنتج سجل تشغيلات سابقاً. استخدم مسار ترحيل معتمد إذا كان التغيير ضرورياً.",
          PRODUCT_TRACKING_VERSION_CONFLICT: "تم تعديل المنتج منذ فتحه. حدّث قائمة المنتجات ثم أعد المحاولة.",
          PRODUCT_TRACKING_LIFECYCLE_BLOCKED: "لا يمكن تعديل إعدادات التتبع لمنتج قيد الإيقاف أو مؤرشف.",
          PRODUCT_TRACKING_VARIANT_NOT_FOUND: "المنتج غير موجود أو لا يتبع هذه الشركة.",
          PRODUCT_TRACKING_DEFAULTS_CONFLICT: "تعذر حفظ إعدادات التتبع الافتراضية بسبب تعارض في البيانات.",
          PRODUCT_TRACKING_CONFLICT: "تعذر حفظ إعدادات تتبع المنتج بسبب تعارض في البيانات.",
          PRODUCT_LOCATION_REQUIRED: "هذا المنتج غير مربوط بالمستودع المحدد.",
          PRODUCT_LOCATION_INBOUND_DISABLED: "التوريد لهذا المنتج معطّل في المستودع المحدد.",
          INBOUND_QUANTITY_REQUIRED: "أدخل كمية للمنتج قبل توثيق الاستلام.",
          INBOUND_UNIT_COST_INVALID: "أدخل تكلفة شراء صحيحة حتى 6 منازل عشرية.",
          INBOUND_REFERENCE_REQUIRED: "رقم الفاتورة / المرجع مطلوب لكل عملية توريد.",
          INBOUND_VARIANT_UNAVAILABLE: "أحد المنتجات لم يعد فعالاً أو لا يتبع شركتك.",
          INBOUND_UOM_REQUIRED: "اختر وحدة الشراء.",
          INBOUND_UOM_UNSUPPORTED: "وحدة الشراء لا تملك تحويلاً دقيقاً إلى وحدة أساس المنتج.",
          INBOUND_UOM_CONVERSION_INVALID: "تحويل وحدة الشراء غير صالح.",
          INBOUND_UOM_CONVERSION_CONFLICT: "يوجد تعارض في تحويلات وحدة الشراء لهذا المنتج.",
          INBOUND_UOM_REFERENCE_MISSING: "مرجع وحدة قياس مطلوب مفقود.",
          INBOUND_QUANTITY_CONVERSION_INVALID: "الكمية لا يمكن تحويلها بدقة إلى وحدة أساس المنتج.",
          INBOUND_BATCH_INVALID: "أدخل رقم تشغيلة صالحاً.",
          INBOUND_LOT_REQUIRED: "رقم التشغيلة مطلوب لهذا المنتج.",
          INBOUND_LOT_MODE_INVALID: "إعداد تتبع التشغيلة لهذا المنتج غير صالح.",
          INBOUND_LOT_NOT_ALLOWED: "هذا المنتج لا يستخدم تتبع التشغيلات.",
          INBOUND_LOT_RESERVED: "رقم التشغيلة هذا محجوز للنظام. أدخل رقمًا آخر.",
          INBOUND_ANONYMOUS_BATCH_COLLISION: "حدث تعارض داخلي أثناء إنشاء هوية تشغيلة بدون رقم. أعد محاولة إرسال نفس الاستلام.",
          INBOUND_BATCH_DATES_INVALID: "تواريخ التشغيلة غير صالحة.",
          INBOUND_EXPIRY_REQUIRED: "تاريخ الصلاحية مطلوب لهذا المنتج.",
          INBOUND_EXPIRY_NOT_ALLOWED: "هذا المنتج لا يستخدم تتبع الصلاحية.",
          INBOUND_DUPLICATE_BATCH_LINE: "لا تكرر نفس تشغيلة المنتج داخل فاتورة التوريد الواحدة.",
          INBOUND_TOO_MANY_LINES: "فاتورة التوريد تتجاوز الحد المسموح.",
          INBOUND_OPTIONS_INVALID: "بيانات وحدات الشراء غير صالحة.",
          INBOUND_RESPONSE_INVALID: "استجابة التوريد غير صالحة.",
          INBOUND_REFERENCE_DUPLICATE: "رقم الفاتورة أو المرجع مسجل مسبقاً.",
          INBOUND_BATCH_EXPIRED: "لا يمكن استلام تشغيلة منتهية الصلاحية كرصد متاح.",
          INBOUND_PRODUCTION_DATE_FUTURE: "تاريخ الإنتاج لا يجوز أن يكون في المستقبل.",
          INBOUND_BATCH_METADATA_CONFLICT: "رقم التشغيلة هذا موجود مسبقًا لهذا المنتج، لكن تاريخ الإنتاج أو الانتهاء لا يطابق بيانات التشغيلة المسجلة. إذا كانت نفس التشغيلة استخدم نفس التواريخ، وإذا كانت تشغيلة أخرى استخدم رقم تشغيلة مختلفًا.",
          INBOUND_BATCH_UNAVAILABLE: "التشغيلة غير متاحة للاستلام كرصد متاح.",
          INBOUND_CONCURRENT_CONFLICT: "توجد عملية توريد متزامنة. انتظر قليلًا ثم أعد إرسال الطلب نفسه برقم العملية نفسه للتحقق من النتيجة، ولا تنشئ فاتورة مكررة.",
          INVENTORY_COST_POLICY_INVALID: "إعداد طريقة التكلفة غير صالح.",
          INVENTORY_COST_METHOD_INVALID: "طريقة احتساب التكلفة غير صالحة.",
          INVENTORY_COST_POLICY_LOCKED: "طريقة احتساب التكلفة مثبتة بعد أول توريد ولا يمكن تغييرها.",
          INVENTORY_COST_POLICY_SELECTION_REQUIRED: "قبل أول توريد، يجب أن يختار مسؤول مخوّل طريقة احتساب التكلفة ويحفظها.",
          INVENTORY_COST_POLICY_VERSION_CONFLICT: "تغير إعداد التكلفة؛ حدّث البيانات وأعد المحاولة.",
          INBOUND_COST_REQUIRED: "تكلفة الشراء الفعلية مطلوبة لكل سطر توريد.",
          INBOUND_COST_QUANTITY_MISMATCH: "كمية التكلفة لا تطابق كمية المخزون.",
          COST_OPENING_BALANCE_REQUIRED: "لديك مخزون موجود قبل تشغيل نظام التكلفة. افتح «تقييم المخزون الافتتاحي» وثبّت تكلفة الوحدة لهذا المخزون مرة واحدة، ثم أعد توثيق الاستلام.",
          OPENING_VALUATION_VARIANT_MISSING: "تعذر مطابقة أحد المنتجات الموجودة في المخزون. حدّث البيانات وأعد المحاولة.",
          OPENING_VALUATION_SKU_INVALID: "يوجد SKU غير صالح في ملف التقييم.",
          OPENING_VALUATION_DUPLICATE_SKU: "يوجد SKU مكرر في ملف التقييم.",
          OPENING_VALUATION_COVERAGE_MISMATCH: "ملف التقييم لا يغطي كل المنتجات الموجودة في المخزون الحالي بالضبط. نزّل قالبًا جديدًا وأكمل كل الصفوف.",
          OPENING_VALUATION_COST_HISTORY_EXISTS: "يوجد سجل تكلفة سابق لهذه الشركة، لذلك لا يمكن إنشاء تقييم افتتاحي جديد.",
          OPENING_VALUATION_ALREADY_POSTED: "تم تثبيت تقييم المخزون الافتتاحي لهذه الشركة مسبقًا.",
          OPENING_VALUATION_NOT_REQUIRED: "لا يوجد مخزون موجب يحتاج إلى تقييم افتتاحي.",
          OPENING_VALUATION_TEMPLATE_STALE: "تغير المخزون بعد تنزيل القالب. نزّل قالبًا جديدًا قبل المتابعة.",
          OPENING_VALUATION_SNAPSHOT_STALE: "تغير المخزون بعد المعاينة. أعد رفع قالب حديث وراجع القيمة من جديد.",
          OPENING_VALUATION_ZERO_COST_CONFIRMATION_REQUIRED: "يوجد منتج أو أكثر بتكلفة افتتاحية صفر. أكد ذلك صراحةً قبل التثبيت.",
          OPENING_VALUATION_FILE_INVALID: "ملف تقييم المخزون الافتتاحي غير صالح أو حجمه غير مسموح.",
          OPENING_VALUATION_FILE_CONTRACT_INVALID: "استخدم قالب تقييم المخزون الافتتاحي الذي تم تنزيله من وناسة.",
          OPENING_VALUATION_FILE_TOO_MANY_ROWS: "ملف التقييم يحتوي عدد صفوف أكبر من الحد المسموح.",
          OPENING_VALUATION_COST_REQUIRED: "تكلفة الوحدة الافتتاحية مطلوبة لكل منتج موجود في المخزون.",
          OPENING_VALUATION_FORMULA_NOT_ALLOWED: "أدخل قيمة تكلفة مباشرة؛ المعادلات غير مسموحة في عمود التكلفة الافتتاحية.",
          OPENING_VALUATION_FILE_EMPTY: "ملف التقييم لا يحتوي صفوف تكلفة.",
          OPENING_VALUATION_RESPONSE_INVALID: "وصل رد غير صالح من مسار تقييم المخزون الافتتاحي؛ لم يتم اعتماد النتيجة.",
          INVENTORY_COST_RECONCILIATION_FAILED: "فشلت مطابقة كمية التكلفة مع المخزون الفعلي؛ تم رفض العملية.",
          FIFO_COST_LAYER_SHORTAGE: "طبقات تكلفة الوارد أولاً لا تغطي كمية الصرف؛ تم رفض العملية.",
          COST_BASIS_REQUIRED: "لا توجد تكلفة مثبتة يمكن الاعتماد عليها لهذه الزيادة المخزنية.",
          COST_REVERSAL_SOURCE_MISSING: "تعذر العثور على أصل التكلفة المطلوب عكسه.",
          COST_REVERSAL_SOURCE_MISMATCH: "أصل التكلفة لا يطابق الحركة العكسية.",
          COST_REVERSAL_ALREADY_APPLIED: "تم عكس هذه التكلفة مسبقاً.",
          FIFO_REVERSAL_LAYER_ALREADY_CONSUMED: "لا يمكن عكس الاستلام بدقة لأن جزءاً من طبقة تكلفته استُهلك لاحقاً.",
          NETWORK_UNAVAILABLE:
            "لا يوجد اتصال بالإنترنت.",
          REQUEST_TIMEOUT:
            "انتهت مهلة الاتصال. يمكنك إعادة المحاولة بأمان.",
          DURABLE_OPERATION_PENDING:
            "يوجد طلب سابق لنفس العملية لم تُحسم نتيجته بعد. أعد نفس الطلب أو أكمل تسويته قبل إرسال طلب مختلف.",
          DURABLE_OPERATION_CORRUPT:
            "تعذر التحقق من الطلب المعلّق المحفوظ على هذا الجهاز. أُوقفت العملية لحمايتها من التكرار حتى تتم تسويتها.",
          PRODUCT_FAMILY_MUTATION_RESPONSE_INVALID:
            "تم استلام رد غير متوقع بعد حفظ العائلة. أُبقي الطلب معلّقاً لمنع تكرار العملية حتى تتم تسويته.",
          PRODUCT_FAMILY_DELETE_RESPONSE_INVALID:
            "تم استلام رد غير متوقع بعد حذف العائلة. أُبقي طلب الحذف معلّقاً حتى تتم تسويته بأمان.",
          INVALID_SERVER_RESPONSE:
            "وصلت استجابة غير صالحة من السيرفر.",
          SIMPLE_PRODUCT_PRICE_REQUIRED:
            "أدخل سعراً واحداً على الأقل.",
          SIMPLE_PRODUCT_PRICE_INVALID:
            "قيمة السعر غير صالحة.",
          SIMPLE_PRODUCT_BARCODE_CONFLICT:
            "الباركود مستخدم مسبقاً.",
          SIMPLE_PRODUCT_BARCODE_DUPLICATE:
            "يوجد باركود مكرر.",
          SIMPLE_PRODUCT_FAMILY_NAME_CONFLICT:
            "توجد عائلة بهذا الاسم مسبقاً.",
          SIMPLE_PRODUCT_FAMILY_VERSION_CONFLICT:
            "تم تعديل العائلة من مكان آخر. حدّث الصفحة وأعد المحاولة.",
          PRODUCT_IMPORT_REQUEST_CONFLICT:
            "رقم العملية مستخدم لملف مختلف. تم إيقاف الطلب حمايةً من التكرار.",
          PRODUCT_IMPORT_FILE_TYPE_UNSUPPORTED:
            "ارفع ملف CSV أو XLSX.",
          PRODUCT_IMPORT_USER_RATE_LIMITED:
            "تم إرسال ملفات استيراد كثيرة خلال وقت قصير. انتظر قليلاً ثم أعد المحاولة.",
          PRODUCT_IMPORT_TENANT_RATE_LIMITED:
            "وصلت الشركة مؤقتاً إلى حد رفع ملفات الاستيراد. أعد المحاولة بعد قليل.",
          PRODUCT_IMPORT_ACTIVE_JOB_LIMIT:
            "يوجد عدد كبير من عمليات استيراد المنتجات قيد التنفيذ أو الانتظار. انتظر اكتمال بعضها ثم أعد المحاولة.",
          PRODUCT_IMPORT_TENANT_SOURCE_CAPACITY:
            "وصلت مساحة ملفات الاستيراد المؤقتة للشركة إلى الحد الحالي. أعد المحاولة بعد معالجة الملفات المنتظرة.",
          PRODUCT_IMPORT_GLOBAL_SOURCE_CAPACITY:
            "خدمة استيراد المنتجات ممتلئة مؤقتاً. أعد المحاولة بعد قليل.",
          PRODUCT_IMPORT_FILE_TOO_LARGE:
            "ملف الاستيراد أكبر من الحد المسموح.",
          PRODUCT_IMPORT_FILE_EMPTY:
            "ملف الاستيراد فارغ.",
          PRODUCT_IMPORT_MAPPING_INVALID:
            "ربط الأعمدة غير صالح.",
          PRODUCT_IMPORT_VALIDATION_FAILED:
            "يوجد صفوف بحاجة تصحيح قبل الاستيراد.",
          IMPORT_NAME_REQUIRED:
            "اسم المنتج مطلوب.",
          IMPORT_NAME_TOO_LONG:
            "اسم المنتج أطول من الحد المسموح.",
          IMPORT_PACKAGE_SELECTION_REQUIRED:
            "اختر صراحة «بدون عبوة خارجية» أو اختر نوع العبوة الخارجية الفعلي.",
          IMPORT_PACKAGE_TYPE_REQUIRED:
            "نوع العبوة الخارجية مطلوب عند إدخال عدد وحدات داخل العبوة.",
          IMPORT_NO_PACKAGE_UNITS_INVALID:
            "عند اختيار «بدون عبوة خارجية» يجب ترك عدد الوحدات داخل العبوة فارغاً أو استخدام 1 فقط.",
          IMPORT_PACKAGE_BARCODE_WITHOUT_PACKAGE:
            "لا يمكن إضافة باركود عبوة خارجية لمنتج بدون عبوة خارجية.",
          IMPORT_ROW_INVALID:
            "بيانات الصف غير صالحة للاستيراد.",
          IMPORT_PACKAGING_REQUIRED:
            "عدد الوحدات الأساسية داخل العبوة الخارجية مطلوب.",
          IMPORT_PACKAGING_INVALID:
            "عدد الوحدات الأساسية داخل العبوة الخارجية غير صالح.",
          IMPORT_FORMULA_VALUE_UNAVAILABLE:
            "تحتوي الخلية على معادلة بدون قيمة محسوبة محفوظة. استبدل المعادلة بقيمة ثابتة.",
          IMPORT_BARCODE_FORMULA_NOT_ALLOWED:
            "يجب إدخال الباركود كنص ثابت، ولا يمكن استخدام معادلة في خانة الباركود.",
          IMPORT_BARCODE_NUMERIC_UNSAFE:
            "تم تخزين الباركود كرقم في Excel وقد تكون أصفاره البادئة أو بعض أرقامه قد فُقدت. أدخله كنص كامل.",
          IMPORT_BARCODE_SCIENTIFIC_NOTATION:
            "الباركود مكتوب بصيغة علمية. أدخل الباركود كاملاً كنص.",
          IMPORT_BARCODE_DUPLICATE:
            "الباركود مكرر في أكثر من صف.",
          IMPORT_BARCODE_CONFLICT:
            "الباركود مستخدم مسبقاً.",
        },
      },
    },
  },
  en: {
    translation: {
      archiveOwners: archiveOwners.en,
      batchFocus: batchFocus.en,
      productQualityWorkspace: productQualityWorkspace.en,
      productQualityInline: productQualityInline.en,
      terminalQualityActions: terminalQualityActions.en,
      qualityActionReasons: qualityActionReasons.en,
      suppliers: suppliers.en,
      dispatchRouteLoad: dispatchRouteLoad.en,
      dispatchAdjustLoad: dispatchAdjustLoad.en,
      dispatchRouteSafety: dispatchRouteSafety.en,
      dispatchProductSearch: dispatchProductSearch.en,
      common: {
        save: "Save",
        cancel: "Cancel",
        confirm: "Confirm",
        close: "Close",
        refresh: "Refresh",
        edit: "Edit",
        retry: "Retry",
        back: "Back",
        optional: "Optional",
        loading: "Loading...",
        saving: "Saving...",
        comingSoon: "Coming soon",
      },
      nav: {
        home: "Home",
        dispatch: "Dispatch & Regions",
        inventory: "Inventory & Warehouse",
        products: "Products",
        commercialRules: "Offers & Taxes",
        salesReturns: "Sales Returns",
        reports: "Archive & Reports",
        settings: "Settings",
        accountSettings: "Account settings",
        logout: "Log out",
        mainNavigation: "Main navigation",
        systemAdmin: "System administrator",
        inventoryUser: "Inventory user",
        companyPanel: "Company dashboard",
        operationsCenter: "Operations center",
        locationUnknown: "Location unavailable",
        administrator: "Administrator",
        pageInDevelopment:
          "\"{{page}}\" is still in development",
        openNavigation: "Open navigation",
        collapseNavigation: "Collapse sidebar",
        expandNavigation: "Expand sidebar",
      },
      access: {
        loading: "Loading account permissions...",
        failed:
          "Could not verify account permissions",
      },
      network: {
        offlineBanner:
          "You are offline. No command will be silently executed later, and your saved input will not be lost.",
        offline:
          "No internet connection. Retry after the network is back.",
        timeout:
          "The server response timed out. Retry safely; the same operation id will prevent duplicates.",
        invalidResponse:
          "The server returned an invalid response.",
        sessionExpired: "Your session has expired.",
        refreshFailed:
          "The session could not be refreshed.",
        serverError:
          "The request could not be completed.",
      },
      products: {
        title: "Products",
        subtitle:
          "Create the product and its price in one flow; the system handles the internal complexity.",
        searchPlaceholder:
          "Search by product, family, SKU, or barcode...",
        filters: {
          show: "Filters & sorting",
          hide: "Hide filters",
          clear: "Clear filters",
          active: "Active filters",
          remove: "Remove {{filter}}",
          all: "All",
          family: "Family",
          familySearch:
            "Search families to filter...",
          familyLoadFailed:
            "Could not load family options. Click to retry.",
          warehouses: "Warehouse presence",
          warehousesAll: "All warehouses",
          warehousesSelected: "{{count}} warehouses selected",
          warehouseSearch: "Search warehouse name or code...",
          warehouseIntersectionHint:
            "Shows products physically present in every selected warehouse.",
          warehouseLoadFailed: "Could not load warehouses. Click to retry.",
          warehouseEmpty: "No matching warehouses.",
          warehouseSearchMore: "Search to reach additional warehouses.",
          warehouseSelectionLimit: "You can select up to 20 warehouses.",
          clearWarehouses: "Clear warehouses",
          lifecycle: "Product status",
          trackingType: "Tracking type",
          compatibility: "Product structure",
          barcode: "Barcode",
          price: "Price",
          lot: "Lot tracking",
          expiry: "Expiry tracking",
          sort: "Sort",
          more: "More filters",
          hideMore: "Hide extra filters",
          sortBy: "Sort by",
          sortDirection: "Sort direction",
          simple: "Standard structure",
          advanced: "Advanced or non-standard",
          present: "Present",
          missing: "Missing",
          barcodePresent: "Has barcode",
          barcodeMissing: "Missing barcode",
          pricePresent: "Has price",
          priceMissing: "Missing price",
          tracked: "Tracked",
          notTracked: "Not tracked",
          ascending: "Ascending",
          descending: "Descending",
          sortOptions: {
            activeFirst: "Status: active first",
            retiringFirst: "Status: retiring first",
            newest: "Newest added",
            oldest: "Oldest added",
            nameAsc: "Product name: A to Z",
            nameDesc: "Product name: Z to A",
            familyAsc: "Family: A to Z",
            familyDesc: "Family: Z to A",
            skuAsc: "SKU: A to Z / 0 to 9",
            skuDesc: "SKU: Z to A / 9 to 0",
          },
          trackingTypes: {
            NONE: "No tracking",
            LOT: "Lot only",
            EXPIRY: "Expiry only",
            LOT_EXPIRY: "Lot and expiry",
          },
          sortFields: {
            id: "Oldest / record ID",
            name: "Product name",
            family: "Family",
            sku: "SKU",
            lifecycle: "Product status",
          },
        },
        addProduct: "Add product",
        catalogTools: "Catalog tools",
        importFile: "Import file",
        families: "Families",
        advancedPricing: "Advanced pricing",
        advancedPricingHint:
          "Deferred to Version 2 (V2).",
        advancedUom: {
          action: "Advanced UOM management",
          deferredHint:
            "Deferred to Version 2 (V2) until the draft, configuration, and publish workflow is complete.",
          productAction: "Manage units of measure",
          title: "Advanced units of measure",
          description:
            "Use this page only for products that need UOM conversions beyond the simple product flow. Unit structure becomes read-only after the SKU is published.",
          back: "Back to products",
          searchPlaceholder: "Search by SKU name or code...",
          noAccess: "You do not have permission to read the product catalog.",
          variantsLoadFailed: "Could not load catalog SKUs.",
          noVariants: "No matching SKUs.",
          selectVariant: "Select a SKU to review its UOM conversions.",
          variantLoadFailed: "Could not load the selected SKU.",
          variantNotFound: "The selected SKU does not exist or is no longer available.",
          baseUom: "Base unit",
          lockedAfterPublish:
            "This SKU has been published, so its unit structure is locked to protect operational history. You can still review the conversions.",
          draftEditable:
            "This SKU is still a draft, so its UOM conversions can be edited before publication.",
          readOnly:
            "You can review conversions, but catalog management permission is required to change them.",
          conversions: "UOM conversions",
          conversionsLoadFailed: "Could not load UOM conversions.",
          noConversions: "No conversions are registered for this SKU.",
          addConversion: "Add conversion",
          editConversion: "Edit conversion",
          from: "From unit",
          to: "To unit",
          chooseUom: "Choose a unit...",
          uomRequired: "Choose a unit of measure.",
          invalidValue: "Enter a valid value.",
          numerator: "Numerator",
          denominator: "Denominator",
          scale: "Quantity scale",
          uomsLoadFailed: "Could not load the UOM catalog.",
          saved: "UOM conversion saved.",
          saveFailed: "Could not save the UOM conversion.",
          pendingRetry:
            "The previous attempt has an unknown outcome. The exact same command must be retried before values can change.",
          pendingBlocked:
            "The saved pending command could not be verified. Editing is blocked to prevent duplicate or conflicting changes.",
        },
        quickCreate: {
          advancedTitle: "Advanced settings",
          advancedHint:
            "Change batch and expiry settings only when this product needs an exception.",
          clearFamilySearch:
            "Clear family search",
          packageTypeLabel:
            "Outer-packaging type",
          unitsPerPackage:
            "Base units inside {{package}}",
          packagePrice:
            "{{package}} sale price",
          packageBarcode:
            "{{package}} barcode",
          showAdvanced: "Show settings",
          hideAdvanced: "Hide settings",
          trackingAdvancedHint:
            "This product uses the company defaults. Open Advanced settings only when this product needs an exception.",
          systemManagedHint:
            "Quick Create generates the SKU and applies the approved publish lifecycle automatically. Review identity and status from Product details after saving.",
        },
        emptyTitle: "No products yet",
        emptyDescription:
          "Add a product or import a file.",
        states: {
          loadingTitle: "Loading products",
          loadingDescription:
            "Preparing the current Product list.",
          filteredEmptyTitle:
            "No products match this view",
          filteredEmptyDescription:
            "Adjust the search or remove some filters to see other results.",
          clearCriteria:
            "Clear search and filters",
          offlineTitle:
            "You are offline",
          offlineDescription:
            "Products cannot be loaded right now. Try again when the connection returns.",
          offlineCachedDescription:
            "You are offline. The last available data remains visible, and new pages will not load until the connection returns.",
          permissionTitle:
            "You no longer have permission to view Products",
          permissionDescription:
            "Your account permissions changed. The system will apply the authoritative access state.",
          refreshFailedDescription:
            "The Product list could not be refreshed. The last successful data remains visible and you can retry.",
        },
        tableStatus: {
          column: "Status",
          productLabel: "Product",
          salesLabel: "Sales",
          lifecycle: { ACTIVE: "Active", RETIRING: "Stopped", ARCHIVED: "Archived" },
          sales: { NONE: "Available for sale", SALES_HOLD: "Temporarily paused", RECALL: "Stopped for an issue" },
        },
        commercialStatus: {
          label: "Status",
          available: "Available for sale",
          stopped: "Stopped",
          outOfUse: "Out of use",
          archived: "Archived",
          reasonLabel: "Stop reason",
          reasons: {
            draft: "Not activated yet",
            temporary: "Temporary stop",
            requiresAction: "Requires resolution",
            pendingArchive: "Out of use",
          },
          hints: {
            available: "The product is operating normally and can be sold.",
            stopped: "The product is not currently available for sale. The reason below explains the stop and what can be done next.",
            outOfUse: "This product has been permanently stopped. No new sale, load, or inbound is allowed, while its record and operational history remain preserved and it can be restored if the business decision changes.",
            archived: "The product is out of daily operations and its full history is preserved.",
          },
          reasonHints: {
            draft: "The product has not been activated yet.",
            temporary: "A short stop that can be reversed directly.",
            requiresAction: "The stop is tied to an issue that must be resolved before sales resume.",
            pendingArchive: "The product is out of use and its catalog record is still preserved.",
          },
          secondary: {
            pendingArchive: "After resolving the current stop, the product remains permanently stopped until you restore it; archiving is deferred to Version 2.",
          },
          batchRestrictionWarning: "The product is active, but {{count}} batch is not available for sale.",
          batchRestrictionReason: "Reason: {{reason}}",
          batchRestrictionOpen: "Open affected batch",
          batchRestrictionOpenList: "Open batches",
          batchRestrictionStates: {
            QUARANTINED: "Quarantined for inspection",
            BLOCKED: "Blocked",
            RECALLED: "Permanently excluded from sale",
          },
          stopOptionsTitle: "Stop options",
          availableActionsTitle: "What do you want to do?",
        },
        summary: {
          title: "Catalog summary",
          scope: "Company totals",
          total: "All products",
          available: "Available for sale",
          stopped: "Stopped",
          retiring: "Stopped products",
          archived: "Archived",
          sales_restricted: "Sales paused",
          families: "Families",
          error: "Could not load catalog summary.",
        },
        columns: {
          product: "Product",
          family: "Family",
          package: "Package",
          unitsPerPackage:
            "Units / package",
          tracking: "Tracking",
          lifecycle: "Product status",
          unitBarcode: "Unit barcode",
          packageBarcode: "Package barcode",
          packagePrice: "Package sale price",
          unitPrice: "Unit sale price",
          action: "Action",
        },
        displayPreferences: {
          action: "Customize view",
          title: "Product display preferences",
          userScopedHint:
            "These preferences apply only to your account in this company. They do not change product data or company settings.",
          visibleColumns: "Visible columns",
          fixedColumnsHint:
            "Product identity, status and core actions always remain visible.",
          density: "Table density",
          densities: {
            comfortable: "Comfortable",
            compact: "Compact",
          },
          defaultSort: "Default sort",
          detailSections: "Product detail sections",
          restoreDefaults: "Restore defaults",
          saved: "Display preferences saved.",
          saveFailed: "Could not save display preferences.",
          columns: {
            package: "Package",
            unitsPerPackage: "Units / package",
            tracking: "Tracking summary",
            lifecycle: "Product status",
            unitBarcode: "Unit barcode",
            packageBarcode: "Package barcode",
            packagePrice: "Package sale price",
            unitPrice: "Unit sale price"
          },
          detailSectionsOptions: {
            package: "Packaging and UOM",
            tracking: "Tracking",
            barcodes: "Barcodes",
            pricing: "Pricing",
            compatibility: "Compatibility",
          },
        },
        editPrice: "Edit sale price",
        productLocationsV1Disabled: "Advanced control disabled in V1 — controls whether this product may be received into or issued from each warehouse.",
        purchaseReference: {
          action: "Edit purchase cost reference",
          title: "Purchase cost reference",
          amount: "Purchase cost",
          purchaseUnit: "Purchase unit",
          revision: "Revision",
          help: "This is a default for future receipts only. Past invoices, accounting stock valuation and sale prices never change.",
          pending: "The previous write has an unknown outcome. Retry the identical command without changing amount or unit.",
          retry: "Retry same command",
          save: "Save purchase cost reference",
          saved: "Purchase cost reference updated.",
          loadFailed: "Could not load purchase cost reference. Reopen this dialog.",
          saveFailed: "Could not save purchase cost reference. Retry the same command.",
          conflict: "Another user changed this reference. Close and reopen to review the latest value.",
        },
        rename: {
          action: "Edit product name",
          title: "Edit product name",
          description:
            "Only the product's displayed name will change. Family, code, price, packaging, and tracking settings stay unchanged.",
          label: "New product name",
          save: "Save name",
          retry: "Retry the same change",
          saved: "Product name updated.",
          pendingRetry:
            "The previous result is uncertain. The name is locked for safety; retry the exact same change.",
          pendingBlocked:
            "The saved rename operation could not be verified. Editing is blocked to prevent duplicate or conflicting changes.",
          errors: {
            required: "Enter a product name.",
            unchanged: "The new name matches the current name.",
            saveFailed: "Could not update the product name.",
          },
        },
        familyReassign: {
          action: "Move to another family",
          title: "Change product family",
          description:
            "Choose the new family from the list, or search for it by name inside the same list.",
          current: "Current family",
          search: "Search families",
          searchPlaceholder:
            "Type a family name to find it",
          target: "New family",
          targetPlaceholder: "Choose a family",
          pendingTarget: "Family #{{id}}",
          save: "Save family",
          retry: "Retry the same move",
          saved: "Product family updated.",
          historyHint:
            "The family can be changed only while the product is Active or Stopped and before any inventory batch has ever been recorded for it.",
          pendingRetry:
            "The previous result is uncertain. The family selection is locked for safety; retry the exact same move.",
          pendingBlocked:
            "The saved family move could not be verified. Editing is blocked to prevent duplicate or conflicting changes.",
          errors: {
            targetRequired: "Choose a new family.",
            unchanged: "The selected family is already assigned.",
            historyLocked:
              "The family cannot be changed after batch history exists for this product.",
            lifecycleLocked:
              "The current product status does not allow a family change.",
            saveFailed: "Could not update the product family.",
          },
        },
        details: {
          open: "View details",
          title: "Product details",
          actions: "Product actions",
          expand: "Expand details",
          compact: "Compact details",
          tabs: {
            label: "Product detail sections",
            overview: "Overview",
            tracking: "Tracking & barcodes",
          },
          identity: "Product identity",
          skuLockedPublished:
            "SKU is locked after publication. It can only be edited while the variant is in DRAFT through advanced catalog management.",
          lifecycle: "Product status",
          operationalHold:
            "Sales status",
          lifecycleModes: {
            DRAFT: "Draft",
            ACTIVE: "Active",
            RETIRING: "Stopped",
            ARCHIVED: "Archived",
          },
          holdModes: {
            NONE: "Available for sale",
            SALES_HOLD: "Temporarily paused",
            RECALL: "Paused pending resolution",
          },
          package: "Packaging",
          structure: "Product structure",
          baseUnit: "Base stock/selling unit",
          packageConversion:
            "1 {{package}} = {{units}} {{base}}",
          unitOnlyStructure:
            "This product is stocked and sold directly as {{base}} with no outer package.",
          packageStructureLockedPublished:
            "Unit/package structure is locked after publication. Use Advanced UOM for authoritative details; structural edits are available only in catalog states that permit them.",
          advancedUomManaged:
            "Managed in Advanced UOM",
          tracking: "Tracking",
          barcodes: "Barcodes",
          pricing: "Pricing",
          packageBarcodeRelation: "Package barcode relationship",
          packageBarcodeShared: "The package uses the same barcode as the base unit.",
          packageBarcodeSeparate: "The package has its own barcode.",
          packageBarcodeMissing: "No package barcode is registered.",
          compatibility: "Compatibility",
          simpleCompatible:
            "This product is compatible with the simple product workflow and can be managed from this page.",
          advancedOnly:
            "This product has advanced settings; review its details here and use advanced management when an edit is required.",
          notSet: "Not set",
        },
        lifecycleManager: {
          action: "Product status",
          title:
            "Product status — {{name}}",
          loadFailed:
            "Could not load the current product status.",
        },
        barcodeManager: {
          action: "Manage barcodes",
          title: "Manage barcodes — {{name}}",
          change: "Change",
          set: "Set barcode",
          active: "Active",
          noActive: "No active barcode is set.",
          restorePrevious: "Use {{barcode}} again",
          unitBarcode: "Unit barcode",
          unitBarcodeHint: "The primary barcode used when scanning the base unit.",
          packageBarcode: "Package barcode",
          packageBarcodeHint: "The primary barcode assigned to the package.",
          packageSharedHint: "This package is configured to use the unit barcode.",
          packageSharesUnit: "Uses the same barcode as the unit.",
          makePackageIndependent: "Set separate barcode",
          packageIndependentHint: "Enter the package barcode only. The system separates it from the unit barcode and saves the change safely.",
          packageIndependentSuccess: "A separate package barcode was set.",
          packageIndependentPending: "A previous package-barcode split has an unresolved outcome. Retry the same value safely.",
          history: "Barcode history",
          historyDescription: "Previous records are kept for audit and stay out of the everyday workflow.",
          historyEmpty: "This product has no barcode history yet.",
          currentStatus: "In use now",
          additionalActive: "Additional active",
          previousStatus: "Previous",
          historyPeriod: "From {{from}} to {{to}}",
          now: "Now",
          useAgain: "Use again",
          removeFromProduct: "Remove from product",
          removeConfirm: "After removal, this barcode will no longer identify this product. Its history stays preserved and it can be used again later.",
          confirmRemove: "Yes, remove it",
          removed: "Barcode removed from the product and its history was preserved.",
          newValue: "New barcode",
          replaceHint: "Just save. The system archives the previous barcode and activates the new one automatically.",
          replaced: "Barcode changed and history was preserved.",
          replacePending: "A previous barcode change has an unresolved outcome. Retry the same value to reconcile it safely.",
          advanced: "Advanced barcode options",
          advancedHint: "For special cases only: extra barcodes for the same unit, barcode standard, and historical records. If the same value is used again later, it appears as a new active period so the earlier history remains intact.",
          current: "Current barcodes",
          none: "No barcodes are registered.",
          add: "Add barcode",
          scope: "Associated unit",
          unit: "Base unit",
          package: "Package",
          type: "Barcode type",
          types: {
            INTERNAL: "Internal — company-defined code",
            EAN8: "EAN-8 — standard 8-digit barcode",
            EAN13: "EAN-13 — 13-digit retail barcode",
            UPC_A: "UPC-A — 12-digit retail barcode",
            GTIN14: "GTIN-14 — 14-digit package barcode",
            GS1_128: "GS1-128 — logistics barcode for lot/expiry data",
          },
          value: "Barcode value",
          makePrimary: "Make this the primary barcode for the unit",
          primary: "Primary",
          inactive: "Inactive",
          deactivate: "Deactivate",
          save: "Add barcode",
          added: "Barcode added.",
          deactivated: "Barcode deactivated and its history was preserved.",
          loadMore: "Load more",
          pendingRetry:
            "A previous attempt has an unknown outcome. Fields are locked until the same command is retried safely.",
          pendingBlocked:
            "The saved pending command could not be verified. New barcode creation is blocked until the command is safely reconciled.",
          retryPending: "Retry pending command",
          sharedPackageHint:
            "The package barcode currently shares the base-unit barcode. A distinct package barcode requires changing the barcode policy in advanced management first.",
          historyHint:
            "This is an advanced history view. The normal workflow changes a barcode in one step and preserves history automatically.",
          loadFailed: "Could not load product barcodes.",
          saveFailed: "Could not save the barcode change.",
        },
        addTitle: "Add product",
        productName: "Product name",
        productNamePlaceholder:
          "Example: Lolo Chips Cheese 20g",
        family: "Family",
        familyPlaceholder:
          "Select a family or type a new name",
        familyModeLabel:
          "Family assignment",
        familyMode: {
          none: "No family",
          existing: "Existing family",
          new: "New family",
        },
        familyExistingPlaceholder:
          "Start typing a family name, then select it from the list",
        familyNewPlaceholder:
          "Enter the new family name",
        familyExistingHint:
          "This option never creates a new family; select a matching existing family.",
        familyNewHint:
          "A new family with this name will be created and linked to the product.",
        familyNoneHint:
          "The product will be created without a family.",
        noOuterPackage: "Sold as a unit only",
        hasOuterPackage:
          "Has an outer package",
        packagingModeLabel:
          "Selling and packaging",
        packagingMode: {
          withPackage: "{{package}} + base unit",
          unitOnly: "Base unit only",
        },
        packageType: "Package type",
        unitsPerPackage:
          "Units inside package",
        packagePrice: "Package sale price",
        unitPrice: "Unit sale price",
        packagePricePlaceholder:
          "Leave blank if you entered a unit price",
        unitPricePlaceholder:
          "If left blank, it will be calculated automatically",
        derivedPrice:
          "The missing price will be calculated automatically.",
        independentPrices:
          "Both prices will be stored exactly as entered, even when they do not match mathematically.",
        barcodeSection: "Barcode",
        unitBarcode: "Unit barcode",
        packageBarcode: "Package barcode",
        copyBarcode:
          "Copy unit barcode",
        copiedBarcode: "Barcode copied",
        saveProduct: "Save product",
        savePrice: "Save sale price",
        priceHelp:
          "Enter one price to calculate the other, or enter both to keep them independent.",
        draftRestored:
          "Your unfinished product was restored.",
        pendingCreateRestored:
          "An unresolved create request was restored. The form shows its original values and the same request must be retried before changing them.",
        offlineSaveHint:
          "The product draft is kept on this device until saving succeeds or you cancel.",
        familiesTitle: "Manage families",
        familiesDescription:
          "A family groups sizes, flavors, or variants under one name while each item keeps its own price, stock, and barcode.",
        newFamilyTitle: "New family",
        newFamilyPlaceholder: "Family name",
        addFamily: "Add family",
        familySearchPlaceholder: "Search families...",
        familyPrevious: "Previous",
        familyNext: "Next",
        variantCount: "{{count}} variants",
        noFamilies: "No families yet.",
        noMatchingFamilies: "No families match this search.",
        familyPendingRetry:
          "A previous family request has an unknown outcome. Retry the exact same request to reconcile it safely.",
        familyPendingBlocked:
          "The pending family request could not be verified. New submission is blocked until it can be reconciled without duplication risk.",
        clearFamilyName: "Clear family name",
        deleteFamily: "Delete family",
        familyDeleteConfirm: "Delete permanently",
        retryFamilyDelete: "Retry deletion",
        familyDeleteQuestion: "Delete this family permanently?",
        familyDeleteQuestionNamed:
          "Delete family “{{name}}” permanently?",
        familyDeleteBlocked:
          "This family cannot be deleted while it contains products. Move the products to another family first.",
        familyDeletePending:
          "The family deletion has an unknown outcome. Retry the exact same deletion safely.",
        familyDeletePendingNamed:
          "Deleting family “{{name}}” has an unknown outcome. Retry the exact same deletion safely.",
        familyDeletePendingBlocked:
          "The pending family deletion could not be verified. Deletion is blocked until it can be reconciled safely.",
        familyDeleted: "Family deleted permanently.",
        importTitle: "Import products",
        importStages: {
          label: "Import stages",
          upload: "File",
          mapping: "Mapping",
          processing: "Processing",
          result: "Result",
        },
        importIntro:
          "CSV and Excel are supported. Column order does not matter; unclear columns are never guessed and will be mapped before import.",
        importTrackingTitle:
          "Default for blank tracking cells",
        importTrackingHint:
          "Imports use the company settings automatically for blank cells. Open advanced options only when this file needs an exception.",
        importTrackingSummary:
          "Batch / lot: {{lot}} — expiry: {{expiry}}",
        importTrackingCompanyScope:
          "Automatically inherited from the company settings.",
        importTrackingCustomScope:
          "Customized for this file only.",
        importTrackingChange:
          "Advanced options for this import",
        importTrackingReset:
          "Return to company settings",
        importTrackingOnlyThisImport:
          "This changes only the fallback for blank cells in this import. Any explicit value in a product row remains authoritative.",
        importTrackingOverrideHint:
          "An explicit row value wins; a blank cell uses this default.",
        importTrackingValueHint:
          "In Excel: {{defaultValue}} / {{none}} / {{optional}} / {{required}}. A blank cell = {{defaultValue}}.",
        importTrackingInspectingFile:
          "Checking batch and expiry tracking cells in this file...",
        importTrackingNoFallback:
          "Every product row already defines batch and expiry tracking. No extra default choice is needed.",
        importTrackingFallbackNeededTitle:
          "Choose only how to handle blank tracking cells",
        importTrackingFallbackNeededBody:
          "These choices apply only to blank or “Use default” cells. Any value already written in the file stays unchanged.",
        importTrackingFallbackCounts:
          "Blank batch / lot cells: {{lot}} — blank expiry cells: {{expiry}}",
        importTrackingFallbackUnknownTitle:
          "Tracking columns could not be fully confirmed before import",
        importTrackingFallbackUnknownBody:
          "Choose the fallback for any blank tracking cells. Mapping and final backend validation remain authoritative.",
        importTrackingFallbackUsingCompany:
          "Only blank tracking cells will use the current company settings.",
        trackingDefaultsLoading:
          "Loading company tracking defaults...",
        tracking: {
          createTitle: "Batch and expiry tracking",
          createHint:
            "This product uses your company defaults automatically. Change them only when this product needs different tracking rules.",
          createSummary:
            "Batch / lot: {{lot}} — expiry: {{expiry}}",
          createCompanyScope:
            "Currently using the company defaults.",
          createCustomScope:
            "Tracking is customized for this product only.",
          createChange:
            "Customize this product",
          createReset:
            "Use company defaults",
          createOnlyThisProduct:
            "Changes here apply only to this product and do not change company defaults or other products.",
          createDefaultHint:
            "This choice applies only to the new product and does not change the company default for other products.",
          simple: {
            lotRequired: "Batch / lot number is required",
            expiryRequired: "Expiry date is required",
            required: "The system will require it on every receipt.",
            optional: "Not required; record it when available.",
            notUsed: "Not currently used. Change it from Advanced options.",
            advanced: "Advanced options",
            advancedHint:
              "Use these only for special cases: Optional, Required, or Not used. The underlying system values remain unchanged.",
          },
          lotLabel: "Manufacturer batch / lot number",
          lotHelp:
            "This is the manufacturer number that identifies one production batch. When receiving the product, should the system require staff to record it? If Required is selected, the receipt cannot be completed without a batch number.",
          lotModes: {
            NONE: "No — this product does not use a batch or lot number",
            OPTIONAL: "Optional — record it when it appears on the product",
            REQUIRED: "Required — record it on every receipt",
          },
          importValues: {
            NONE: "No",
            OPTIONAL: "Optional",
            REQUIRED: "Required",
          },
          shortLot: "Lot",
          shortExpiry: "Expiry",
          shortModes: {
            NONE: "None",
            OPTIONAL: "Optional",
            REQUIRED: "Required",
          },
          lotExample:
            "Example: the same chips may arrive as lot A123 and later as lot B456; recording the lot identifies which quantity came from each run.",
          expiryLabel: "Expiry date",
          expiryHelp:
            "When receiving the product, should the system require its expiry date so it can track expiry alerts and approaching expiration?",
          expiryModes: {
            NONE: "No — this product does not require an expiry date",
            OPTIONAL: "Optional — record it when available",
            REQUIRED: "Required — record it on every receipt",
          },
          expiryExample:
            "Example: food often needs expiry tracking, while spare parts and tools may have no expiry date at all.",
          foodExpiryRecommendation:
            "For food, medicine, or any product where expiry is essential to safe selling, make the expiry date Required.",
        },
        trackingSettings: {
          action: "Batch and expiry settings",
          title: "Default settings for new products",
          descriptionTitle: "Company-wide default",
          description:
            "Turn a requirement on only when staff must enter that value on every receipt. When off, the value stays optional when available. New products and imports inherit this company setting automatically.",
          save: "Save default settings",
          saved: "Company default settings saved.",
          companySource: "Company setting",
          platformSource: "System setting",
          sourceSummary:
            "Current setting source — batch number: {{lot}}, expiry date: {{expiry}}.",
        },
        trackingEditor: {
          action: "Edit batch and expiry",
          title: "Product tracking settings",
          save: "Save product settings",
          saved: "Product tracking settings updated.",
          warning:
            "These settings control what the system will require when this product is received in the future. Do not change them just to alter how the page looks.",
          lockHint:
            "If the product already has batch history, the normal edit is blocked to protect inventory history and traceability.",
        },
        downloadTemplate: "Download blank Excel template",
        importTemplateProductsSheet: "Products",
        importGuideTitle: "Upload without the complexity",
        importGuideSubtitle:
          "Download the ready Excel template or use CSV. Wanasah handles defaults automatically; you only mark exceptions.",
        importGuideRowTitle: "1. One row = one product",
        importGuideRowRule:
          "Put each product on its own row. Family, packaging, and price may differ per row.",
        importGuideTrackingTitle: "2. Tracking: mark exceptions only",
        importGuideTrackingRule:
          "Leave batch and expiry cells blank to use the company setting. Choose a different value only for products that need an exception.",
        importGuideUseDefault: "Use default",
        importGuideBlankTitle: "3. Leave it blank when there is no exception",
        importGuideFallbackCompany:
          "Blank or “Use default” currently means: batch {{lot}}, expiry {{expiry}}.",
        importGuideFallbackImport:
          "Blank or “Use default” for this file means: batch {{lot}}, expiry {{expiry}}.",
        importGuideFallbackUnavailable:
          "Once company settings load, the exact fallback for blank cells will be shown here.",
        importGuidePackagingRule:
          "Choose the outer packaging explicitly for every product; blank is not a selection. Choose No outer package, or choose a type and enter its base-unit count.",
        packageGlossary: {
          title: "What is outer packaging?",
          base: "Base unit = one item counted in stock: a piece, bottle, individual item, or a complete pack if that pack is what you stock and sell as one unit.",
          outer: "Outer packaging = a larger fixed grouping of the same item. Example: if you sell individual bottles and cartons of 12, choose Carton and enter 12.",
          none: "No outer package means this product is managed as a single base unit, even if it is a sealed box or pack. Enter the base-unit price; leave outer-packaging price and barcode blank.",
          limits: "This workflow supports one extra fixed-count packaging level. Pallet hierarchies, mixed-product packs, and variable-weight sales require separate advanced workflows.",
          examplesTitle: "Quick examples",
          caseHeading: "How do you sell it?",
          setupHeading: "How do you configure it?",
          examples: {
            single: {
              case: "Single water bottle",
              setup: "Base unit: bottle. No outer packaging.",
            },
            carton: {
              case: "Carton of 12 bottles",
              setup: "Base unit: bottle. Outer packaging: carton × 12.",
            },
            pack: {
              case: "Tissue pack sold as a whole",
              setup: "Base unit: whole pack. No outer packaging.",
            },
          },
        },
        importGuideBulkTip:
          "Importing 1,000 or 50,000 products? If most use the default, leave both tracking columns blank and fill only the rows that are exceptions.",
        dropFile:
          "Drop the file here or click to choose",
        importLimit:
          "Up to 50,000 rows — processing runs in the background",
        uploadAndStart:
          "Upload and start import",
        queued: "The import is queued...",
        mappingIntro:
          "Unclear columns were not guessed. Map only what is needed, then continue.",
        unmapped: "Not mapped",
        continueImport: "Continue import",
        preparingImport:
          "Preparing and validating file",
        importingProducts:
          "Importing products",
        backgroundHint:
          "You may close this dialog; processing continues in the background.",
        validationFailed:
          "Nothing was imported. {{count}} rows need correction.",
        downloadErrors: "Download error report",
        inlineCorrection: {
          title: "Fix rejected rows here",
          hint: "Open a row, correct its fields and save. The same import is revalidated; fixing one issue may reveal another.",
          smallLimit: "Up to 25 rows",
          bulkOnly: "{{count}} rows were rejected. Use the official Excel correction file above for efficient bulk editing, then upload it to this same import. We will not display the entire list in the dashboard.",
          viewRow: "View / edit",
          genericError: "Review this row; the problem field could not be identified.",
          errorFor: "Error details for {{field}}",
          emptyValue: "Empty value",
          changedRows: "{{count}} rows edited",
          submit: "Save corrections and revalidate",
          loadFailed: "Could not load rejected row values.",
          saveFailed: "The save was not confirmed. Review the job and retry the same request.",
          unknownOutcome: "The save outcome is unknown. Do not create a new request; resend this correction with the original request identity.",
          retrySame: "Retry this exact save",
          staleDraft: "The import or row versions changed since you edited them. Keep your values for reference, then start from the latest version.",
          unreadableDraft: "The saved correction draft could not be read. We will not submit untrusted data. You can confirm discarding this draft to reload the latest rejected rows.",
          draftNeedsReload: "Rejected rows could not be loaded. Your saved draft is preserved. Retry loading, or confirm discarding the draft if you want to start a new import.",
          keepJob: "You have an unsaved draft or an unresolved correction. Finish or discard it before starting another import.",
          discardConfirm: "Discard unsaved edits for this import?",
          discardChanges: "Discard edits",
          discardDraft: "Discard old draft and refresh",
          storageWarning: "Your browser cannot store this draft. Do not close the window before finishing.",
          offline: "Offline: do not submit edits yet. Your draft is retained in this tab if browser storage is available.",
          unavailable: {
            ROW_DETAILS_EXPIRED: "This row's retained details expired; inline editing is unavailable.",
            JOB_NOT_CORRECTABLE: "The current import state does not permit editing.",
            MAPPING_UNAVAILABLE: "This row's column mapping is not available.",
            ROW_VALUES_TOO_LARGE: "This row is too large for safe inline editing; use the correction file.",
          },
        },
        rejectedRows: {
          title: "Rejected rows",
          show: "Review details",
          hide: "Hide",
          hint: "Review rejection reasons and original Excel row numbers. This list is read-only; use the official correction file to edit values.",
          loading: "Loading rejected rows...",
          empty: "No rejected rows on this page.",
          loadFailed: "Could not load rejected rows. Please try again.",
          genericError: "Review this row in the correction file.",
          pagination: "Rejected row pages",
          previous: "Previous",
          next: "Next",
          page: "Page {{page}}",
        },
        correction: {
          title: "Correct rejected rows",
          hint: "Download this job's correction file, edit only rejected rows, and upload it here. Do not reimport the original file as a new job.",
          download: "Download correction Excel file",
          downloaded: "The official correction file was downloaded.",
          downloadFailed: "Could not download the correction file. Check permissions and job status.",
          select: "Choose your edited correction file",
          upload: "Submit correction to the same import",
          uploadFailed: "The correction was not confirmed. Keep the same file, check the job status, and retry safely. Do not reimport successful products.",
          accepted: "Correction for {{count}} rows was received. Revalidating the same import.",
          keepSuccess: "Previously saved products remain unchanged. Follow the status of this same import after submission.",
        },
        errorReportRow: "Row",
        errorReportCode: "Error code",
        errorReportMessage: "Error",
        newImport: "Start a new import",
        rowNumber: "Row {{row}}",
        importFailed:
          "The import failed safely. No half-created product was left behind.",
        importFailedAfterRetries:
          "The import failed after retries. No half-created product was left behind.",
        importCancelled:
          "The import was cancelled safely. Only rows whose transactions completed before cancellation were kept.",
        cancelImport: "Cancel import",
        importCancelConfirm:
          "Request cancellation of this import? Already committed products will not be removed, and the current transaction may need time to finish.",
        importCancelRequested:
          "Cancellation requested. The confirmed job status will update shortly.",
        importCompleted:
          "{{count}} products imported successfully",
        importCompletedWithErrors:
          "{{imported}} products saved successfully. {{errors}} rows were not added and need review.",
        importReceipt: {
          label: "Last import result",
          saved: "{{count}} products were saved successfully.",
          needsReview: "{{count}} rows were not added and need correction.",
          listHint: "Search, filters, and sorting can hide newly added products from the current view. Clear your search and filters if needed.",
          clearFilters: "Clear search and filters",
          dismiss: "Dismiss import summary",
          returnToProducts: "Back to product list",
        },
        importAccepted:
          "File accepted. Processing is running in the background.",
        importResumed:
          "The active import was restored.",
        mappingAccepted:
          "Column mapping accepted.",
        retryQueued:
          "The import was queued for retry.",
        created:
          "Product and price saved.",
        priceUpdated: "Prices updated.",
        familyCreated: "Family created.",
        familyUpdated: "Family updated.",
        fields: {
          name: "Product name",
          family: "Family",
          sku: "SKU",
          packageUom: "Outer-packaging type",
          unitsPerPackage:
            "Base units inside packaging",
          packagePrice: "Outer-packaging price",
          unitPrice: "Base-unit price",
          purchaseUnitCost: "Base-unit purchase cost (optional)",
          unitBarcode: "Base-unit barcode",
          packageBarcode: "Outer-packaging barcode",
          lotControlMode: "Batch / lot tracking",
          expiryControlMode: "Expiry tracking",
        },
        errors: {
          listLoadTitle: "Products could not be loaded",
          listLoadDescription:
            "The products request failed, so an empty catalog is not shown. Check the connection and try again.",
          familiesLoad:
            "Could not load families. Try again.",
          packageUomsLoad:
            "Could not load package types. Retry before saving the product.",
          importStatusLoad:
            "Could not refresh the import status. Automatic retries will continue, or retry now.",
          cancelImportFailed:
            "Could not request import cancellation. Check the current job status before retrying.",
          nameRequired:
            "Product name is required.",
          existingFamilyRequired:
            "Select an existing family from the list. A new family will not be created automatically.",
          newFamilyRequired:
            "Enter the new family name.",
          packageUnitsInvalid:
            "Units per package must be an integer greater than 1.",
          priceRequired:
            "Enter a package price or a unit price.",
          unitPriceRequired:
            "Enter a unit price.",
          fileRequired:
            "Choose a file first.",
          unsupportedFile:
            "Supported files are CSV and XLSX.",
          importNoRows:
            "The file contains no product rows. Add at least one product and upload it again.",
          importProcessingDelayed:
            "Import processing is taking unusually long. The operation was not duplicated; refresh its status or try again later.",
          createFailed:
            "Could not save the product.",
          priceFailed:
            "Could not update prices.",
          familyFailed:
            "Could not save the family.",
          familyDeleteFailed:
            "Could not delete the family.",
          importFailed:
            "Could not upload the import file.",
          trackingDefaultsLoad:
            "Could not load the company tracking defaults.",
          trackingDefaultsRequired:
            "Tracking settings could not be resolved.",
          trackingDefaultsSave:
            "Could not save the default tracking settings.",
          trackingProductRequired:
            "Choose the product tracking settings before saving.",
          trackingProductSave:
            "Could not save the product tracking settings.",
          mappingFailed:
            "Could not save the column mapping.",
          retryFailed:
            "Could not retry the import.",
        },
      },
      catalogLifecycle: {
        title: "Manage product status",
        summary:
          "Internal state: {{lifecycle}} · Operational hold: {{hold}}",
        reason: "Reason for change",
        reasonPlaceholder:
          "Enter a short, clear reason",
        preflightPassed:
          "The product is ready to archive; no blockers remain.",
        deletePreflightPassed:
          "Delete preflight passed: this is an unpublished draft with no business references. Permanent deletion is now available.",
        deleteBlockersTitle:
          "Permanent deletion is unavailable because this draft has references or history that must be preserved:",
        blockersTitle:
          "The product cannot be archived until these items are resolved:",
        pendingRetry:
          "A previous {{action}} command has an unknown outcome. Retry the same command before sending a different lifecycle action.",
        retryPending:
          "Retry pending command",
        pendingBlocked:
          "The saved pending lifecycle command could not be verified. Lifecycle actions are blocked until it is safely reconciled.",
        actions: {
          publish: "Activate product",
          checkDeleteDraft:
            "Check draft deletion",
          deleteDraft:
            "Permanently delete draft",
          retire: "Stop product permanently",
          restore: "Return product to use",
          checkArchive: "Check archive readiness",
          archive: "Archive record",
          salesHold: "Pause sales temporarily",
          releaseSalesHold: "Resume sales",
          recall: "Stop product for a quality or safety issue",
          cancelRecall: "Product confirmed safe",
          closeRecall: "Close issue and resume sales",
        },
        success: {
          publish: "Product activated.",
          deleteDraft:
            "Draft product deleted.",
          retire:
            "The product is permanently stopped. No new sale, load, or inbound is allowed while its record and operational history remain preserved for handling and reconciliation.",
          restore:
            "Product returned to use.",
          archive:
            "Product record archived.",
          salesHold:
            "Product sales temporarily paused.",
          releaseSalesHold:
            "Product sales resumed.",
          recall:
            "Sales for the whole product were stopped because of the issue; current quantities remain protected until they are handled.",
          cancelRecall:
            "The stop was removed and the product returned to sale after confirming the issue does not affect the whole product.",
          closeRecall:
            "The product can be sold again after affected quantities and related operations were fully handled.",
        },
        simple: {
          productStatusTitle: "Product status",
          productStatusHint:
            "Control whether the product remains in the operational catalog without deleting its history.",
          salesStatusTitle: "Sales status",
          confirm: "Apply change",
          continueToHandling: "Continue",
          reasonChoose: "Choose a reason...",
          reasonOther: "Other reason...",
          reasonPresets: {
            initialActivation: "Start using the product",
            productDiscontinued: "The company decided to discontinue this product",
            productReplaced: "The product was replaced by another product",
            supplierStopped: "The supplier discontinued the product",
            noLongerUsed: "The product is no longer used",
            resumeUse: "Return the product to use",
            decisionReversed: "The stop decision was reversed",
            supplyRestored: "Product supply is available again",
            recordCleanup: "Catalog cleanup after product use ended",
            endOfUse: "Product use has ended permanently",
            temporarySupplyPause: "Temporary supply interruption",
            temporaryReview: "Temporary product review",
            pricingReview: "Price or sales-terms review",
            administrativePause: "Temporary administrative pause",
            temporaryIssueResolved: "The temporary stop reason is resolved",
            reviewCompleted: "Review completed and sales can resume",
            qualityIssue: "Quality issue affecting the whole product",
            safetyIssue: "Safety issue affecting the whole product",
            labelingIssue: "Label or product-information issue",
            supplierRequest: "Supplier requested a product sales stop",
            regulatoryRequest: "Regulator requested a product sales stop",
            issueNotConfirmed: "The issue was not confirmed after inspection",
            falseAlarm: "It was a false alarm",
            scopeLimitedToBatch: "The issue affects only a specific batch",
            inspectionPassed: "Inspection confirmed the product is safe",
            recallCompleted: "Issue handling is complete",
            stockRecovered: "Affected quantities were returned",
            recallOperationsClosed: "Issue-related operations were closed",
          },
          qualityIssueTitle: "Quality or safety issue",
          qualityIssueHint: "Choose whether the issue affects the whole product or one batch.",
          qualityIssueNoStock: "The product's current stock is zero; there is no quantity to place under a quality or safety issue.",
          issueScopeQuestion: "Scope",
          issueScopeHint: "Choose the scope.",
          issueScopes: {
            batch: {
              label: "A specific batch",
              hint: "Open the Batches & Expiry page directly.",
              unavailableHint: "This product does not use batch tracking.",
            },
            product: {
              label: "The whole product",
              hint: "Stop sales for the whole product.",
            },
          },
          salesHints: {
            NONE: "The product is available for sale.",
            SALES_HOLD: "The product is temporarily stopped.",
            RECALL: "The product is stopped for a quality or safety issue.",
          },
          salesHoldDifference: "Temporary stop.",
          recallDifference: "For a quality or safety issue affecting the whole product.",
          problemSaleStopTitle: "Safety issue",
          problemSaleStopHint: "If the report was false, restore sales. Otherwise handle the stock.",
          manageConfirmedIssue: "Handle stock",
          manageConfirmedIssueHint: "Choose disposal or return to vendor.",
          recallCompletionTitle:
            "Issue handling is still incomplete",
          recallCompletionHint:
            "Complete the visible stock and operations before restoring sales. If the report was incorrect and no physical handling has started, use “Product confirmed safe”.",
          recallInventorySummaryTitle: "Current quantity details",
          recallInventorySummary:
            "Total {{onHand}} {{unit}} across {{sources}} stock sources and {{batches}} batches · tied to an active operation {{reserved}} {{unit}}.",
          recallInventoryLocation:
            "{{name}}: {{onHand}} {{unit}} · tied to an operation {{reserved}} {{unit}}",
          recallInventoryMoreLocations:
            "More locations exist; open “Handle affected quantities” to see all of them.",
          recallReservationMeaning:
            "Quantity “tied to an operation” is not a customer reservation. It is an operational inventory link; when the system can identify the owner, quantity handling shows the operation type and reference.",
          recallCurrentTitle: "The product is stopped for a quality or safety issue",
          recallCurrentHint:
            "If the report was incorrect, remove the stop with a clear reason. Otherwise handle the affected quantities, then close the issue after all requirements are complete.",
          recallRecoveryTitle: "What should I do now?",
          recallRecoverySteps: {
            first: "If the report was incorrect, choose “Product confirmed safe”.",
            second: "If the issue is real, open “Handle affected quantities” and choose the appropriate decision for each quantity.",
            third: "After all requirements are complete, choose “Close issue and resume sales”.",
          },
          recallBlockerActions: {
            INVENTORY_BALANCE: "The exact quantities and locations are shown above. Open “Handle affected quantities” to act on each source or open the operation that owns tied stock.",
            OPEN_TRANSFER: "An open transfer still contains this product. Complete or cancel that transfer before sales can be allowed again.",
            ACTIVE_ROUTE_LOAD: "The product is on an active route load. Return the quantity from the load or close the route as appropriate.",
            OPEN_CUSTODY: "The product remains in an open representative custody. Return the quantity from the representative and settle the custody.",
            OPEN_SHORTAGE: "An open shortage request exists for this product. Close the request or complete its decision before sales can be allowed again.",
          },
          openRequiredAction: "Open action",
          archiveBlockersHint:
            "The product is already out of use. These items only block archiving its record; open the required action for each item instead of searching the system manually.",
          blockerActionLabels: {
            INVENTORY_BALANCE: "View stock",
            PRODUCT_LOCATION: "View warehouse links",
            STOCK_POLICY: "Open stock settings",
            OPEN_TRANSFER: "Open transfers",
            ACTIVE_ROUTE_LOAD: "Open dispatch",
            OPEN_STOCKTAKE: "Open stocktake",
            ACTIVE_INVENTORY_LOCK: "Open stocktake",
            OPEN_CUSTODY: "Open dispatch",
            OPEN_SHORTAGE: "Open dispatch",
            ACTIVE_OFFER: "Open offers",
          },
          archiveBlockerActions: {
            INVENTORY_BALANCE: "Stock or a reservation remains. Open stock and identify where the quantity is before archiving the record.",
            PRODUCT_LOCATION: "The product is still configured at an operational location. Review warehouse links and remove the link that is no longer needed.",
            STOCK_POLICY: "An active stock policy still exists for the product. Review stock settings and disable the policy that is no longer needed.",
            OPEN_TRANSFER: "An open transfer still contains this product. Complete or cancel it.",
            ACTIVE_ROUTE_LOAD: "The product is on an active dispatch load. Return the quantity or close the load as appropriate.",
            OPEN_STOCKTAKE: "The product is part of an open stocktake. Complete or close the stocktake before archiving.",
            ACTIVE_INVENTORY_LOCK: "An inventory lock is active for the product. Open the stocktake or operation that created it and complete it.",
            OPEN_CUSTODY: "The product is in unsettled representative custody. Return the quantity and settle the custody.",
            OPEN_SHORTAGE: "An open shortage request exists. Close the request or complete its decision.",
            ACTIVE_OFFER: "An active offer references the product. Stop the offer or remove the product before archiving.",
          },
          lifecycleStatusHints: {
            DRAFT: "The product is still a draft and has not entered operations.",
            ACTIVE: "The product is in the operational catalog and availability depends on its sales status.",
            RETIRING: "The product is permanently stopped for new sales, loads, and inbound. Its record and operational history remain preserved, and it can be restored if the business decision changes.",
            ARCHIVED: "The product is retained in history and is not operationally active.",
          },
          actionHints: {
            publish:
              "Makes the product available for normal operations.",
            retire:
              "Use this when the company is permanently finished with the product. From that moment no new sale, load, or inbound is allowed; existing stock, transfers, driver custody, sales history, or returns remain only for handling, return, or reconciliation.",
            restore:
              "Returns the product to operational use when its data and conditions are valid.",
            archive:
              "Archives the record of a product that is already out of use. Archiving is a separate record step, not a requirement for stopping product use.",
            archiveDeferred:
              "Archiving is deferred to Version 2 until there is a complete workflow for resolving blockers and historical links without sending users into unrelated actions.",
            salesHold:
              "Pauses sales temporarily and can be reversed directly; use it for a short administrative or operational pause.",
            releaseSalesHold:
              "Returns the product to sale after a temporary stop.",
            recall:
              "Stops sales for the whole product when the issue is confirmed to affect the whole product, while keeping strict backend protections in place.",
            cancelRecall:
              "Use only after confirming the issue does not affect the whole product. Sales resume immediately, while independently restricted batches remain restricted.",
            closeRecall:
              "For a confirmed issue only: the system will not allow sales again until affected quantities are handled and related open operations are closed.",
          },
        },
        assignments: {
          title:
            "Warehouse product setup",
          description:
            "This assignment does not create stock or a stock policy.",
          removeReason:
            "Removal reason",
          removeReasonPlaceholder:
            "Required only when removing an existing assignment",
          loading:
            "Loading assignments...",
          empty:
            "This product is not assigned to any warehouse.",
          inbound: "Inbound",
          outbound: "Outbound",
          chooseLocation:
            "Choose a warehouse...",
          link: "Assign",
          remove:
            "Remove warehouse product assignment",
          pendingRetry:
            "A previous assignment command ({{action}}) has an unknown outcome. Retry the same command before making a different change.",
          retryPending:
            "Retry pending assignment command",
          pendingBlocked:
            "The saved pending assignment command could not be verified. Assignment changes are blocked until it is safely reconciled.",
          actions: {
            create: "Create assignment",
            update: "Update assignment",
            delete: "Delete assignment",
          },
          success: {
            create:
              "Product assigned to the warehouse.",
            update:
              "Warehouse product operation settings updated.",
            delete:
              "Warehouse product assignment removed.",
          },
          errors: {
            load:
              "Could not load product-location assignments.",
            locationRequired:
              "Choose a valid warehouse.",
            create:
              "Could not assign the product to the warehouse.",
            update:
              "Could not update warehouse product operation settings.",
            delete:
              "Could not remove the warehouse product assignment.",
            reason:
              "A removal reason of at least 3 characters is required.",
            pending:
              "Could not verify the saved pending assignment command.",
          },
        },
        errors: {
          action:
            "Could not complete the lifecycle action.",
          preflight:
            "Could not check archive blockers.",
          preflightRequired:
            "Run a current archive preflight before archiving.",
          deletePreflight:
            "Could not check whether this draft can be deleted.",
          deletePreflightRequired:
            "Run the current draft-delete preflight first. Permanent deletion is exposed only for an unused draft that is safe to remove.",
          reason:
            "A reason of at least 3 characters is required.",
        },
        deleteBlockers: {
          DELETE_REQUIRES_DRAFT:
            "The product is no longer a draft",
          OPERATIONAL_HOLD:
            "An operational hold is open",
          PUBLISHED_HISTORY:
            "The product has publish, retirement, or archive history",
          WAREHOUSE_OR_STOCK_REFERENCE:
            "Warehouse, stock, movement, or inventory reference",
          SALES_REFERENCE:
            "Sales, return, or visit reference",
          IMPORT_REFERENCE:
            "Saved import reference",
          PRICING_REFERENCE:
            "Saved pricing reference",
          OFFER_REFERENCE:
            "Offer or offer-version reference",
          TAX_REFERENCE:
            "Saved tax reference",
        },
        blockers: {
          INVENTORY_BALANCE: "Physical quantity or operation-tied stock",
          PRODUCT_LOCATION: "Operational location assignment",
          STOCK_POLICY: "Active stock policy",
          OPEN_TRANSFER: "Open transfer",
          ACTIVE_ROUTE_LOAD: "Active route load",
          OPEN_STOCKTAKE: "Open stocktake",
          ACTIVE_INVENTORY_LOCK: "Active inventory lock",
          OPEN_CUSTODY: "Open driver custody",
          OPEN_SHORTAGE: "Open shortage request",
          ACTIVE_OFFER: "Active offer",
        },
      },
      inventoryInbound: {
        title: "Receive stock",
        editPurchaseCost: "Edit actual purchase cost",
        product: "Product",
        search: "Search...",
        searchLabel: "Product search",
        batchAndDates: "Batch & dates",
        quantityAndUnit: "Quantity & purchase unit",
        purchaseCost: "Purchase cost",
        useReferenceSuggestion: "Use last approved purchase cost: {{cost}} {{currency}}",
        useReferenceShort: "Reference",
        referenceSelectionRequired: "The same product has different receipt costs or units. Choose its next reference; actual receipt line costs stay unchanged.",
        referenceSelectionFor: "Select purchase reference for product {{id}}",
        referenceSelectPlaceholder: "Select next purchase reference",
        draftIssuesTitle: "Receipt issues to fix ({{count}})",
        draftIssuesBody: "This draft contains products that are no longer available in the current catalog. Wanasah did not delete any draft data automatically.",
        draftIssueNamed: "{{product}} — this product is no longer available for inbound.",
        draftIssueMissing: "Saved draft line {{number}} belongs to a product that no longer exists in the catalog.",
        retryDraftIssues: "Check again",
        removeDraftIssues: "Remove unavailable products from draft",
        draftIssuesRemoved: "Removed {{count}} unavailable products from the receipt draft.",
        recallStatus: "On hold due to a quality or safety issue",
        removeRecallDraft: "Remove this product from the receipt draft",
        clearDraft: "Clear draft",
        actions: "Actions",
        noProducts: "No active products",
        batchNumber: "Lot / batch number",
        productionDate: "Production date",
        expiryDate: "Expiry date",
        expiryNotTracked: "This product does not track an expiry date.",
        required: "Required",
        optional: "Optional",
        quantity: "Quantity",
        purchaseUnit: "Purchase unit",
        optionalLotPlaceholder: "Optional — enter only when a real lot exists",
        rowBatchRequiredHint:
          "Enter the real lot number from the goods or tracking document. Do not substitute the invoice number.",
        rowBatchOptionalHint:
          "Optional. Enter it only when a genuine lot number is available; otherwise leave it blank.",
        noTrackingFields: "No tracking input needed — Wanasah handles it automatically.",
        datePickerHint: "Type the date as day/month/year, for example 25082026, or use the calendar button inside the field.",
        dateQuickPlaceholder: "25082026",
        factorToBase: "= {{factor}} {{unit}}",
        unitCostPlaceholder: "Actual cost",
        addBatch: "Add another batch",
        removeBatch: "Remove row",
        previousPage: "Previous page",
        nextPage: "Next page",
        reference: "Invoice / reference number",
        notes: "Notes",
        costMethod: "Costing method",
        chooseCostMethod: "Choose a costing method — no default selection",
        costMethodRequired: "Choose and save a costing method before the first receipt. It locks after posting.",
        costMethodNoPermission: "An authorized manager must select a costing method before the first receipt.",
        costSetupTitle: "Inventory costing setup",
        costSetupSubtitle: "A company-level financial setting chosen once before the first receipt, not invoice data.",
        costSetupMovingAverage: "Maintains a continuously updated average purchase cost. Simpler for most trading companies.",
        costSetupFifo: "Keeps separate cost layers and consumes the oldest cost layer first for accounting.",
        costSetupSettingsNote: "This setup appears here only until the Settings workspace exists; it will move there later.",
        methods: {
          MOVING_AVERAGE: "Moving average",
          FIFO: "First in, first out",
        },
        costMethodLocked: "Locked after first receipt",
        preparing: "Preparing receipt...",
        submitting: "Posting...",
        submit: "Post receipt",
        clearTitle: "Clear draft?",
        clearConfirm: "Clear",
        clearBody: "Only the current local inbound draft will be cleared.",
        addReceiptLine: "Add another quantity/unit for this product",
        policySaved: "Costing method saved.",
        received: "Receipt and purchase cost posted successfully.",
        productError: "{{product}}: {{message}}",
        openingValuation: {
          title: "Opening inventory valuation",
          subtitle: "A one-time financial step to value stock that existed before inventory costing started.",
          whyTitle: "Why is this required?",
          whyBody: "Physical stock already exists before costing started. Wanasah knows the authoritative quantities, but it will not guess what that stock cost you. Enter only the base-unit opening cost once so FIFO or moving average can start correctly.",
          step1Title: "1. Download the current-stock template",
          step1Body: "The template shows products and current quantities for context only. Do not edit quantities or product names; fill only the opening unit cost column.",
          download: "Download valuation template",
          templateDownloaded: "Downloaded a valuation template for {{count}} products.",
          downloadFailed: "Could not download the opening valuation template.",
          step2Title: "2. Upload the completed template",
          step2Body: "Upload the same XLSX after entering each product's base-unit cost. If stock changed since download, Wanasah requires a fresh template instead of using stale quantities.",
          fileRequired: "Choose the valuation file first.",
          fileInvalid: "Choose a valid XLSX file no larger than 5 MB.",
          preview: "Preview valuation",
          previewReady: "Valuation preview is ready; no financial data was written.",
          previewFailed: "Could not preview the valuation file.",
          step3Title: "3. Review and finalize",
          products: "Products",
          quantity: "Total quantity",
          value: "Opening value",
          zeroCosts: "Zero costs",
          zeroConfirm: "I confirm that {{count}} products genuinely have zero opening cost and are not missing data.",
          zeroConfirmRequired: "Explicitly confirm zero opening costs before finalizing.",
          serverAuthorityNote: "The server recalculates authoritative quantities and final value from live inventory at finalization; the spreadsheet is never quantity authority.",
          finalize: "Finalize valuation and activate costing",
          finalized: "Opening inventory valuation was finalized and costing is active.",
          finalizeFailed: "Could not finalize the opening inventory valuation.",
          recoveryTitle: "A previous finalization has an unknown outcome",
          recoveryBody: "Do not start a new finalization. Retry the exact saved command so its result is reconciled without duplication.",
          retrySame: "Retry same finalization",
          recoveryLoadFailed: "Could not verify the previously saved finalization.",
          afterFinalized: "Costing is ready. Your receipt draft is unchanged; press “Post receipt” again to complete it.",
        },
        errors: {
          catalogLoad: "Could not load products.",
          policyLoad: "Could not load the costing setting.",
          policySave: "Could not save the costing method.",
          policyRequired: "Choose and save the costing method before posting this receipt.",
          auditLocked: "The warehouse is locked by an active stocktake session.",
          auditLockTooltip:
            "The warehouse is locked by an active stocktake session{{reference}}. Finish or cancel the stocktake before posting the receipt.",
          quantityRequired: "Add a quantity for at least one product.",
          referenceRequired: "Invoice or reference number is required.",
          unavailableDraft: "Review the receipt issues above the table and remove unavailable products or check them again.",
          prepare: "Could not prepare the receipt data. Check your connection and post the receipt again.",
          submit: "Could not post the receipt.",
        },
      },
      inventoryCommon: {
        unit: "Unit",
      },
      inventoryShell: {
        navigationLabel: "Inventory management sections",
        title: "Inventory management",
        subtitle: "Balances, movements, and warehouse operations",
        warehouseSelectLabel: "Selected warehouse",
        chooseWarehouse: "Choose warehouse",
        liveStockCount: "Variants in stock summary",
        summaryVariantCountHint: "Distinct variants in the summary scope: company-active variants and nonactive variants visible for this warehouse and access scope. Not a stock quantity or filtered result count.",
        countNotVerified: "Count not currently verified",
        fetchTimeUnknown: "Last successful fetch time unknown",
        locked: "Locked",
        lastUpdated: "Last successful stock-list fetch",
        refreshNow: "Refresh now",
        loadingWarehouses: "Loading company warehouses...",
        locationsLoadTitle: "Could not load company warehouses",
        locationsLoadGuard:
          "Inventory has been paused until the current company's locations can be verified.",
        retry: "Retry",
        locationsTruncated:
          "More warehouses are available. Search or browse the next page.",
        warehouseSearch: "Search warehouses",
        previousWarehouses: "Previous",
        nextWarehouses: "More",
        accessChanged: "This location is unavailable or your permissions changed.",
        refreshAccess: "Refresh locations and permissions",
        loadingVerification: "Checking Live Stock access. Previous inventory data is hidden.",
        accessRefreshFailed: "Access revalidation failed. Previous inventory is hidden until verification succeeds. Retry.",
        warmUnverified: "Previously loaded inventory is not verified as current. Access and stock are being checked.",
        verifiedFresh: "The latest list and summary reads were admitted after access verification; they are independent reads, not one atomic inventory snapshot.",
        refreshFailed: "Refresh failed. Displayed figures are from the last successful load and may be outdated. Retry.",
        noWarehouseCreated:
          "The company has no active warehouse yet. Create one in Warehouse Management first.",
        createWarehouseFirstNotice:
          "Create the first warehouse before opening the other inventory workflows.",
        noAccessibleWarehouse:
          "The company has active warehouses, but your account cannot access any of them.",
        noWarehouseSelected:
          "No warehouse is selected for this operation. Choose an active warehouse.",
        openWarehouseManagement: "Open Warehouse Management",
        errors: {
          locationsLoadFailed: "Could not load company warehouses.",
          statusCheckFailed:
            "Could not verify the warehouse lock state. The interface remains in safe mode.",
        },
        tabsLabel: "Inventory screens",
        tabs: {
          live: "Live stock",
          batches: "Batches & expiry",
          inbound: "Inbound receipt",
          transfers: "Transfers",
          ledger: "Movement ledger",
          stocktake: "Stocktake & adjustment",
          warehouses: "Warehouse management",
          permissions: "Permissions",
        },
      },
      inventoryQualityIssue: {
        title: "Handle quantities for {{name}}",
        companyHoldTitle: "The product is stopped for new sales, loads, and inbound",
        companyHoldHint:
          "The stop remains active while quantities are handled. Each warehouse or vehicle is handled independently, and this screen does not return the product to sale.",
        readiness: {
          readyTitle: "Inventory and operation requirements are complete",
          readyHint:
            "The backend no longer reports anything blocking sales from being allowed again. The decision to resume sales remains on the Products page.",
          pendingTitle: "Some quantities or operations still need action",
          pendingHint:
            "Handle the visible quantities and operations. If requirements remain but are not visible, they may belong to a location or operation outside your permissions and the protection stays active.",
        },
        loading: "Collecting quantities from locations you can access...",
        noVisibleQuantityTitle: "No quantity is visible to you in current warehouses or vehicles",
        noVisibleQuantityReady:
          "According to the backend readiness check, no other requirements block resuming sales.",
        noVisibleQuantityPending:
          "Company requirements are still open, but they are not quantities you can act on from this screen.",
        batchTitle: "Batch {{batch}}",
        expiry: "Expiry: {{date}}",
        dispositions: {
          RELEASED: "This batch has no independent restriction; the current sales stop comes from the whole-product issue",
          QUARANTINED: "Batch quarantined for inspection",
          BLOCKED: "Batch sale is blocked",
          RECALLED: "Batch permanently excluded from sale",
        },
        loadMore: "Show more batches",
        errors: {
          load: "Could not collect quantities related to this issue.",
        },
      },
      inventoryBatches: {
        searchPlaceholder: "Search product or SKU...",
        noProducts: "No matching products.",
        chooseProduct: "Choose a product to view its batches and expiry details.",
        loadMoreProducts: "Load more products",
        loadMoreBatches: "Load more batches",
        batchCount: "{{count}} batches",
        loadedBatchCount: "{{count}} batches loaded",
        status: "Status",
        restrictions: "Restrictions & states",
        issueFocusHint: "Batches opened for “{{product}}”. Choose only the affected batch, then select “Manage batch status”.",
        action: "Action",
        manageStatus: "Manage batch status",
        disposition: {
          title: "Manage batch {{batch}}",
          scopeHint: "This action applies to this batch company-wide and does not stop the product's other batches.",
          current: "Current batch status",
          choose: "What do you want to do with this batch?",
          reason: "Reason for decision",
          reasonChoose: "Choose a reason...",
          reasonOther: "Other reason...",
          reasonPlaceholder: "Enter a short reason",
          reasonDisplay: "Reason: {{reason}}",
          reasonPresets: {
            inspectionPassed: "Inspection passed and the batch is safe",
            issueNotConfirmed: "The issue was not confirmed after inspection",
            dataCorrected: "Batch data was corrected",
            expiryConcern: "Expiry-date concern",
            qualityConcern: "Product quality concern",
            packagingDamage: "Damaged or defective packaging",
            verificationRequired: "Additional inspection or review required",
            confirmedQualityIssue: "Confirmed quality issue",
            supplierInstruction: "Supplier instruction",
            regulatoryHold: "Hold requested by a regulator",
            operationalBlock: "Operational decision to prevent use",
            confirmedSafetyIssue: "Confirmed safety issue",
            supplierRecall: "Supplier requested permanent exclusion of the batch from sale",
            regulatoryRecall: "Regulator requested permanent exclusion of the batch from sale",
          },
          restrictionLabels: {
            RELEASED: "Unavailable under inventory policy",
            QUARANTINED: "Quarantined for inspection",
            BLOCKED: "Blocked from sale and use",
            RECALLED: "Permanently excluded from sale",
          },
          apply: "Apply action",
          retry: "Retry the same action",
          pending: "The previous attempt has an unknown outcome. The data is locked; retry the same action instead of creating a different one.",
          pendingBlocked: "The saved action could not be read safely. Changes are blocked to protect the batch from duplicate execution.",
          noPermission: "Your account does not have permission to change batch status.",
          recalledTerminal: "This batch has been permanently excluded from sale. That decision defines whether it can ever be sold again; existing quantities are handled separately through the appropriate quantity actions.",
          success: "Batch status updated.",
          targets: {
            RELEASED: {
              label: "Return batch to sale",
              hint: "Available only for a quarantined batch after it has been confirmed safe.",
            },
            QUARANTINED: {
              label: "Quarantine batch for inspection",
              hint: "Temporarily stops this batch from sale and allows it to be released again after inspection if safe.",
            },
            BLOCKED: {
              label: "Block batch from sale",
              hint: "Prevents this batch from being sold or used operationally. Use it for a confirmed block; it cannot return directly to sale from this state.",
            },
            RECALLED: {
              label: "Permanently exclude batch from sale",
              hint: "Use this when the batch must never be sold again. This decision is about permanent sellability; existing quantities are handled separately through the quantity actions below.",
            },
          },
          errors: {
            required: "Choose an action and enter the reason for the change.",
            save: "Could not update batch status.",
          },
        },
        quantityActions: {
          title: "Handle existing quantity",
          hint: "These actions use the protected inventory workflows already enforced by the system. The destination comes from company policy and is not chosen manually.",
          loading: "Locating batch quantities and stock states...",
          noMovable: "There is no movable quantity for this batch right now.",
          onHand: "On hand: {{quantity}} {{unit}}",
          movable: "Movable: {{quantity}} {{unit}}",
          reserved: "Tied to an operation: {{quantity}} {{unit}}",
          reservationEvidence: {
            title: "Operation tied to this quantity",
            hint: "This is an operational inventory link, not a customer reservation. When the system can identify the owner, it shows the operation type and reference here.",
            purposes: {
              ROUTE_LOAD: "Driver load · {{reference}}",
              ROUTE_RETURN: "Driver custody return · {{reference}}",
            },
            ownerQuantity: "Tied to this operation: {{quantity}} {{unit}}.",
            openOwner: "Open operation",
            openAndRelease: "Open operation and resolve link",
            unattributed: "{{quantity}} {{unit}} is operationally tied but cannot be safely attributed to an operation currently visible to you.",
            previewLimited: "Additional linked operations exist beyond this compact preview.",
          },
          fullyReserved: "This quantity is fully tied to an operational workflow and cannot be moved now. Open the owning operation below to resolve the link from its correct source.",
          noSendPermission: "You can view this quantity, but you do not have permission to send a transfer from this location.",
          noActionForStatus: "No quantity action is valid for this state at this location.",
          openTransfers: "Open transfers and track operations",
          createdReference: "Operation {{reference}} was created.",
          followCreatedTransfer: "Follow this operation",
          defaultReason: "Handle quantity for a restricted batch",
          notes: {
            QUARANTINE: "Move batch {{batch}} quantity to quarantine. Reason: {{reason}}",
            RECALL_RETURN: "Return batch {{batch}} quantity for issue handling. Reason: {{reason}}",
            RETURN_TO_VENDOR: "Move batch {{batch}} quantity to supplier-return staging. Reason: {{reason}}",
            DISPOSAL: "Move batch {{batch}} quantity to the disposal area. Reason: {{reason}}",
          },
          confirm: "Confirm and move quantity",
          success: "Inventory operation {{reference}} was created.",
          pending: "The send result is uncertain. Do not create another operation until the previous one is verified.",
          locationTypes: {
            WAREHOUSE: "Warehouse",
            VEHICLE: "Custody / vehicle",
          },
          stockStatuses: {
            AVAILABLE: "Available",
            QUARANTINED: "Quarantined",
            BLOCKED: "Blocked",
            RECALLED: "Permanently excluded from sale",
            DAMAGED: "Damaged",
            DISPOSAL_PENDING: "Pending disposal",
          },
          purposes: {
            QUARANTINE: {
              label: "Move quantity to quarantine",
              confirmTitle: "Move this quantity to quarantine?",
              confirmHint: "{{quantity}} {{unit}} will move from {{source}} to the quarantine location configured by company policy.",
            },
            RECALL_RETURN: {
              label: "Move affected quantity",
              confirmTitle: "Move this quantity to the issue-handling location?",
              confirmHint: "{{quantity}} {{unit}} will move from {{source}} to the configured location for quantities affected by this issue.",
            },
            RETURN_TO_VENDOR: {
              label: "Stage quantity for supplier return",
              confirmTitle: "Move this quantity to supplier-return staging?",
              confirmHint: "{{quantity}} {{unit}} will move from {{source}} to the configured return-staging location. This does not mean the supplier has received it yet.",
            },
            DISPOSAL: {
              label: "Move quantity to disposal area",
              confirmTitle: "Move this quantity to the disposal area?",
              confirmHint: "{{quantity}} {{unit}} will move from {{source}} to the configured disposal location. This is staging and does not prove final destruction.",
            },
          },
          errors: {
            load: "Could not locate this batch's quantities.",
            dispatch: "Could not create the requested inventory operation.",
            followUnavailable: "Operation {{reference}} was created, but no related warehouse available to your account can open its details here.",
          },
        },
        errors: {
          products: "Could not load warehouse products.",
          details: "Could not load batch details.",
          focus: "The target batch location could not be resolved automatically. Choose a warehouse and continue the search manually.",
        },
      },
      inventoryMinimum: {
        button: "Minimum stock",
        title: "Manage minimum stock",
        description:
          "Set minimum stock for active company-catalog products at the selected warehouse, across all or selected families and products.",
        scopeAll: "All active products",
        scopeAllHint:
          "Includes all active company-catalog variants, even if unassigned to this warehouse or at zero stock. Does not assign products or move stock.",
        scopeFamily: "Selected families",
        scopeProduct: "Selected products",
        searchFamily: "Search family...",
        searchProduct: "Search product or SKU...",
        targetTitle: "Target scope",
        settingsTitle: "Minimum stock",
        currentMinimum: "Current minimum",
        zeroHint: "Enter 0 to disable the low-stock alert for products in the selected scope.",
        selectionLimit: "Up to {{count}} items can be selected in one operation.",
        familyMoreHint: "More families exist. Use search to reach them quickly.",
        searchMoreHint: "Type at least two characters to search.",
        loadingMore: "Loading more...",
        noResults: "No matching results.",
        conflictInactive: "Inactive policy",
        conflictTarget: "Above target quantity",
        conflictQuantity: "Invalid quantity",
        valueLabel: "Minimum stock",
        unitHint:
          "The number uses each product's display unit: cartons for carton-displayed products and eaches for each-displayed products.",
        preview: "Preview",
        previewOptional: "Preview (optional)",
        apply: "Apply",
        selectedCount: "{{count}} selected",
        clearSelection: "Clear selection",
        selectedFamilies: "{{count}} families selected",
        selectedProducts: "{{count}} products selected",
        previewMatched: "{{count}} products in scope",
        previewAffected: "Will change",
        previewSkipped: "Kept unchanged",
        previewConflict:
          "{{count}} products have conflicts that block a safe update. Resolve them before applying.",
        applied: "Minimum stock updated for {{count}} products.",
        noChangesSame:
          "Nothing changed: the value already matches the minimum for the included products.",
        noActiveProducts:
          "No minimums were set: there are no active company-catalog products in the selected scope.",
        errors: {
          preview: "Could not preview the minimum-stock update.",
          apply: "Could not apply minimum stock.",
          products: "Could not load more products.",
        },
      },
      inventoryLive: {
        viewScopeLabel: "Show products",
        viewWarehouse: "Physically present in this warehouse",
        viewCatalog: "All company products",
        viewZeroFilterHint: "Low-stock, out-of-stock and unset-minimum filters include zero-stock company-catalog items, including those never received here.",
        sortLabel: "Sort",
        sortStockFirst: "In stock first",
        sortLowFirst: "Low stock first",
        sortName: "Name A–Z",
        product: "Product",
        searchPlaceholder: "Search by product or SKU...",
        warehouseBalance: "Inside warehouse",
        warehouseBalanceHint:
          "This split covers stock physically inside the selected warehouse only. Total in warehouse = reserved for an operation + available for sale + unavailable for sale. Vehicle custody is separate; IN_TRANSIT and SCRAP are outside the Warehouse total and are not implied to be zero.",
        onHand: "Total in warehouse",
        onHandHint:
          "All stock physically inside the selected warehouse in every status. It includes quantities reserved for an operation and quantities unavailable for sale, but excludes vehicle stock.",
        reserved: "Reserved for operation",
        reservedHint:
          "Stock that is still inside the warehouse but temporarily reserved by an in-progress system operation. It remains part of total warehouse stock and is excluded from sale availability until released or executed.",
        availableForSale: "Available for sale",
        availableForSaleHint:
          "Stock inside the warehouse that the system can issue or sell now after excluding reservations and non-sellable states.",
        withVehicles: "Vehicle custody",
        withVehiclesHint:
          "Stock in company vehicles, or the vehicles you can access. It is separate from the selected warehouse stock.",
        vehicleScopes: {
          COMPANY_WIDE: "All company vehicles",
          AUTHORIZED_LOCATIONS: "Authorized vehicles only",
          NO_ACCESS: "Vehicle stock not disclosed",
        },
        companyCosts: "Costs",
        resultCount: "Products: {{total}}",
        costs: "Cost",
        costsHint:
          "Cost data is financial evidence at company level, not a separate cost for this warehouse. It is hidden on this screen when the product has no inventory associated with the selected warehouse.",
        lastCompanyPurchase: "Latest purchase cost",
        lastCompanyPurchaseHint:
          "The latest actual purchase cost recorded for this product at company level, in the unit used for that purchase.",
        companyAverage: "Average cost",
        companyAverageHint:
          "Average unit cost of remaining company stock, based on its value and quantity. Useful for stock valuation; under FIFO, cost of goods sold uses the actual purchase cost layers, not necessarily this average.",
        unavailable: "Unavailable for sale",
        unavailableHint:
          "Stock physically inside the warehouse but not available for sale now because of expiry, quarantine, a sales block, permanent exclusion from sale, damage, or pending disposal.",
        perUnit: "per {{unit}}",
        results: "Results: {{count}}",
        loadedVariants: "Variants loaded from the list: {{count}}",
        loadedMoreAvailable: "More results available; the total matching count is unknown.",
        exactMatchingVariants: "Verified total matching variants: {{count}}",
        loadedCountUnverified: "List variant count has not been verified yet.",
        page: "Page {{page}}",
        noMatches: "No matching inventory",
        atMinimum: "Reached minimum stock",
        minimumStockLabel: "Minimum stock",
        minimumStockUnset: "Not set",
        editMinimumStock: "Edit",
        minimumStockDialogTitle: "Set minimum stock",
        minimumStockDialogDescription:
          "Set the minimum for {{product}} in the current warehouse. When sellable stock reaches this level or lower, the product is shown as a red alert to the responsible user.",
        minimumStockInputLabel: "Minimum stock ({{unit}})",
        minimumStockZeroHint:
          "Enter 0 to disable the low-stock alert for this product in this warehouse. The setting belongs only to your company.",
        minimumStockSave: "Save minimum",
        minimumStockSaved: "Minimum stock was updated.",
        minimumStockInvalid: "Enter a non-negative quantity with at most 6 decimal places.",
        minimumStockSaveFailed: "Could not update minimum stock.",
        alertFilterTitle: "Show products at or below minimum stock",
        filterButton: "Filter",
        filterTitle: "Filter live stock",
        filterSubtitle: "Filters apply to the full inventory, not only the current page.",
        stockStateTitle: "Stock state",
        filterAll: "All products",
        filterAllHint: "Show all products visible for this warehouse.",
        filterOnHand: "Stock in warehouse",
        filterOnHandHint: "Physical warehouse stock exists even if some is reserved or not sellable.",
        filterSellable: "Sellable",
        filterSellableHint: "Sellable stock remains after reservations and restrictions.",
        filterOutOfStock: "Not sellable",
        filterOutOfStockHint: "No stock is currently available for sale.",
        filterLowStock: "At or below minimum",
        filterLowStockHint: "Products at or below their minimum threshold.",
        filterLowStockCount: "{{count}} products need attention",
        indicatorsTitle: "Inventory indicators",
        indicatorReserved: "Has reservations",
        indicatorUnavailable: "Has unavailable stock",
        indicatorDamaged: "Has damaged stock",
        indicatorRecalled: "Has stock excluded from sale",
        indicatorVehicle: "Stock in readable vehicles (independent of warehouse)",
        indicatorMinimumUnset: "Minimum not set",
        familyTitle: "Product family",
        selectedFamilyLabel: "Selected family: {{name}}",
        familySearch: "Search family name or code...",
        familyNoMatches: "No matching families.",
        familySearchMinLength: "Enter at least two characters to search.",
        familyLoadMore: "Load more families",
        familyRetryMore: "Retry loading more families",
        familyLoadedCount: "Families loaded: {{count}}",
        allFamilies: "All families",
        clearFamily: "Clear family filter",
        family: "Family",
        sortTitle: "Sort",
        sortNameAsc: "Name: A → Z",
        sortNameDesc: "Name: Z → A",
        filterReset: "Clear filters",
        rowNumber: "Product number {{number}}",
        alertTitle: "{{count}} products reached minimum stock",
        alertFiltered: "The table is showing only these products",
        alertPreview: "Including: {{items}}{{more}}",
        previousPage: "Previous page",
        nextPage: "Next page",
        openBatchDetails: "Open batch and expiry details",
        closeBatchDetails: "Close batch and expiry details",
        batchDetailsHint: "Batches, expiry, and statuses",
        batchPanelTitle: "Batches & expiry",
        batchPanelHint:
          "Quantities below are scoped only to the selected warehouse. Purchase costs are company financial evidence and do not change any warehouse balance.",
        loadingBatches: "Loading batch details...",
        noBatchesInWarehouse: "No batch currently has stock in this warehouse.",
        batchNumber: "Batch",
        noLotSupplied: "No lot supplied",
        productionDate: "Production",
        expiryDate: "Expiry",
        expiresToday: "Expires today",
        daysRemaining: "{{count}} days remaining",
        expiredSince: "Expired {{count}} days ago",
        latestBatchPurchase: "Latest purchase for this batch",
        batchPurchaseEvents: "{{count}} purchase receipts recorded for this batch",
        noBatchPurchaseEvidence: "No direct purchase evidence is recorded for this batch",
        noRestrictedStock: "No restricted quantities",
        restricted: "Not sellable for another reason",
        expiryUnavailable: "Not sellable due to expiry policy",
        quarantined: "Quarantined",
        blocked: "Blocked",
        recalled: "Excluded from sale",
        damaged: "Damaged",
        disposalPending: "Pending disposal",
        recalledShort: "Excluded",
        damagedShort: "Damaged",
        batchDisposition: {
          RELEASED: "Released",
          QUARANTINED: "Quarantined",
          BLOCKED: "Blocked",
          RECALLED: "Recalled",
        },
        errors: {
          loadFailed: "Could not load live inventory.",
          updateTitle: "Live stock could not be updated",
          noData:
            "Live-stock data for this warehouse could not be loaded. No stale or unverified quantities are being shown.",
          staleData:
            "The latest data could not be fetched. The table is showing the last successful read and may not include the newest movements.",
          summaryTitle: "Live-stock summary could not be updated",
          summaryUnavailable:
            "The product table is still available; only the summary figures could not be refreshed.",
          batchLoadFailed: "Could not load batch details.",
          familyLoadFailed: "Could not load product families. Please retry.",
        },
      },
      inventoryLedger: {
        batch: "Batch",
        balanceBefore: "Balance before",
        quantity: "Quantity",
        balanceAfter: "Balance after",
        purchaseCost: "Purchase cost",
        averageAfter: "Average cost after movement",
        supervisor: "Supervisor",
        totalCost: "Total cost",
        loadingReference: "Loading all movements for this reference...",
        confirmAdjustment: "Confirm adjustment",
        errors: {
          loadFailed: "Could not load the movement ledger.",
          referenceDetailsFailed: "Could not load reference details.",
          receiptNetFailed: "Could not calculate the receipt net quantity.",
          adjustmentFailed: "An error occurred while applying the adjustment.",
          adjustmentPermission: "You do not have permission to adjust inbound receipts in this warehouse.",
        },
      },
      inventoryWarehouses: {
        processing: "Processing...",
        noChanges: "There are no changes to save.",
        qualityDestinations: {
          title: "Quality and restricted-stock destinations",
          hint: "Choose where affected stock is collected, where supplier returns are staged, and where disposal quantities are moved. The server selects the configured destination automatically when an action runs.",
          active: "Active",
          notConfigured: "Not configured",
          search: "Search warehouses by name or code...",
          searchMore: "More warehouses exist. Use search to reach them.",
          choose: "Choose a warehouse...",
          quarantine: {
            label: "Quarantine and issue handling",
            hint: "Affected quantities that need inspection or collection for a quality or safety issue are moved here.",
          },
          vendorReturn: {
            label: "Supplier-return staging",
            hint: "Quantities are moved here before the physical handover to the supplier or manufacturer is confirmed.",
          },
          disposal: {
            label: "Disposal area",
            hint: "Quantities are moved here before physical disposal is confirmed and its evidence is recorded.",
          },
          saveAndActivate: "Save and activate destinations",
          saved: "Quality-handling destinations were saved and activated.",
          errors: {
            loadPolicy: "Could not load quality-handling destinations.",
            loadLocations: "Could not load available warehouses.",
            required: "Choose a destination for quarantine, supplier return, and disposal.",
            save: "Could not save and activate quality-handling destinations.",
          },
        },
        errors: {
          loadFailed: "Could not load warehouse management.",
          nameInvalid: "Warehouse name is required and must be at most 150 characters.",
          codeInvalid: "Warehouse code must start with a letter or number and contain only A-Z, 0-9, _ and -.",
          systemCodeReserved: "TRANSIT-SYS is reserved for the system.",
          saveFailed: "Could not save warehouse changes.",
          stateFailed: "Could not change warehouse status.",
          deactivationReasonRequired: "A deactivation reason is required for audit purposes.",
          reasonTooLong: "The operation reason must not exceed 1000 characters.",
        },
      },
      inventoryAccessAdmin: {
        saved: "Permissions were saved.",
        eyebrow: "Access control",
        title: "Warehouse and vehicle permissions",
        description: "The Company Owner has the complete company capability set. Local grants apply only to the selected location; branches and territories do not grant access automatically.",
        user: "User",
        chooseUser: "Choose a user",
        companyOwner: "Company Owner",
        inactive: "Inactive",
        errors: {
          loadFailed: "Could not load permission data.",
          saveFailed: "Could not save permissions.",
        },
      },
      uom: {
        CARTON: "Carton",
        CASE: "Case",
        PACK: "Pack",
        BAG: "Bag",
        SACK: "Sack",
        TRAY: "Tray",
        CRATE: "Crate",
        BUNDLE: "Bundle",
        PALLET: "Pallet",
        NONE: "No package",
        EACH: "Unit",
      },
      errors: {
        serverReasonWithCodeAndReference:
          "{{message}} — error code: {{code}} — reference: {{requestId}}",
        serverReasonWithCode:
          "{{message}} — error code: {{code}}",
        serverReasonWithReference:
          "{{message}} — reference: {{requestId}}",
        fallbackWithCodeAndReference:
          "{{fallback}} — error code: {{code}} — reference: {{requestId}}",
        fallbackWithCode:
          "{{fallback}} — error code: {{code}}",
        fallbackWithReference:
          "{{fallback}} — reference: {{requestId}}",
        unexpected:
          "An unexpected server error occurred.",
        unexpectedWithReference:
          "An unexpected server error occurred. Reference: {{requestId}}",
        codes: {
          LIVE_STOCK_RESPONSE_INVALID: "The live-stock response is invalid or incomplete.",
          LIVE_STOCK_BATCH_RESPONSE_INVALID: "The batch-detail response is invalid or incomplete.",
          LIVE_STOCK_LOCATION_NOT_FOUND: "The selected warehouse is unavailable.",
          LIVE_STOCK_PRODUCT_NOT_FOUND: "The selected product is unavailable.",
          STOCK_MINIMUM_ADMIN_REQUIRED: "Only a company administrator can change minimum stock.",
          STOCK_MINIMUM_LOCATION_NOT_FOUND: "The selected warehouse does not exist or is inactive.",
          STOCK_MINIMUM_PRODUCT_NOT_FOUND: "The selected product does not belong to this company.",
          STOCK_MINIMUM_PRODUCT_LOCATION_REQUIRED: "Assign the product to this warehouse before setting its minimum.",
          STOCK_MINIMUM_UOM_UNSUPPORTED: "The selected minimum-stock unit cannot be converted to the product base unit.",
          STOCK_MINIMUM_UOM_INVALID: "The minimum-stock unit conversion is invalid.",
          STOCK_MINIMUM_QUANTITY_INVALID: "The minimum-stock quantity is invalid.",
          STOCK_MINIMUM_VERSION_CONFLICT: "Minimum stock changed since this page was opened. Refresh and try again.",
          STOCK_MINIMUM_POLICY_INACTIVE: "This product stock policy is currently inactive.",
          STOCK_MINIMUM_EXCEEDS_TARGET: "Minimum stock cannot exceed the current target quantity.",
          STOCK_MINIMUM_IDEMPOTENCY_CONFLICT: "This minimum-stock request conflicts with an earlier request.",
          STOCK_MINIMUM_SCOPE_INVALID: "The selected minimum-stock scope is invalid.",
          STOCK_MINIMUM_BULK_CONFLICT: "Minimum stock could not be applied safely to the entire scope. Review the conflicts first.",
          LIVE_STOCK_PROJECTION_UNAVAILABLE: "Live stock cannot be refreshed right now. Try again shortly.",
          LIVE_STOCK_PROJECTION_NOT_READY: "Live Stock data is not ready to display. An administrator must check projection readiness and safely rebuild it if necessary; retrying alone may not fix this.",
          LIVE_STOCK_SEARCH_TOO_SHORT: "Enter at least two characters to search inventory.",
          LIVE_STOCK_FAMILY_SEARCH_TOO_SHORT: "Enter at least two characters to search product families.",
          LIVE_STOCK_ALERT_FILTER_CONFLICT: "Alert-only filtering cannot be combined with another stock state.",
          LIVE_STOCK_FAMILY_INVALID: "The selected product family is invalid.",
          WAREHOUSE_LOCATION_RESPONSE_INVALID: "The warehouse-list response is invalid or incomplete.",
          WAREHOUSE_LOCATION_MUTATION_RESPONSE_INVALID: "The warehouse-operation response is invalid or incomplete.",
          INVENTORY_ACCESS_ADMIN_RESPONSE_INVALID: "The permission-management response is invalid or incomplete.",
          LEDGER_REFERENCE_DUPLICATE_MOVEMENT: "Reference details contain a duplicated movement across pages.",
          LEDGER_REFERENCE_CURSOR_INVALID: "Reference-detail pagination is inconsistent.",
          LEDGER_REFERENCE_TOO_LARGE: "This reference contains too many movements for direct display; use a dedicated report.",
          INVENTORY_ACCESS_RESPONSE_INVALID: "The inventory-permissions response is invalid or incomplete.",
          INVENTORY_ACCESS_SCOPE_MISMATCH: "The inventory-permissions response does not match the selected location.",
          INVENTORY_LOCATION_CAPABILITIES_RESPONSE_INVALID: "The location-capabilities response is invalid or incomplete.",
          WAREHOUSE_SETUP_RESPONSE_INVALID: "The warehouse-setup response is invalid or incomplete.",
          WAREHOUSE_STATUS_RESPONSE_INVALID: "The warehouse-lock response is invalid or incomplete.",
          INBOUND_WAREHOUSE_AUDIT_LOCKED:
            "The receipt cannot be posted because the warehouse is locked by stocktake {{stocktake_reference}}. Finish or cancel the stocktake, then try again.",
          LIVE_STOCK_BATCH_SCOPE_MISMATCH: "Batch details do not match the selected warehouse or product.",
          STOCK_MINIMUM_BULK_RESPONSE_INVALID: "The minimum-stock management response is invalid or incomplete.",
          LIVE_STOCK_BATCH_DETAILS_FAILED: "Batch details could not be loaded.",
          OPERATIONS_RESPONSE_INVALID: "The operations response is invalid or incomplete.",
          INBOUND_DUPLICATE_BATCH_UOM_LINE: "Do not repeat the same product, batch, and purchasing unit on multiple lines. Add another line only for a different purchasing unit.",
          VALIDATION_ERROR: "The request data is invalid. Review the entered fields.",
          ...suppliers.en.errors,
          DISPATCH_VEHICLE_LOAD_CHANGED: "Vehicle stock changed after you opened the load. Check the original request and review the vehicle stock.",
          D07_EXPECTED_STOCK_MISSING: dispatchRouteLoad.en.custodyRequired,
          DISPATCH_VEHICLE_INVENTORY_INVALID: dispatchRouteLoad.en.custodyRequired,
          D07_INVALID_BUSINESS_ID: dispatchRouteLoad.en.selectResources,
          D07_INVALID_QUANTITIES: dispatchRouteLoad.en.invalid,
          D07_DUPLICATE_VARIANT: dispatchRouteLoad.en.invalid,
          D07_EMPTY_ROUTE_LOAD: dispatchRouteLoad.en.emptyLoad,
          DISPATCH_UOM_METADATA_INVALID: dispatchRouteLoad.en.blocked,
          DISPATCH_UOM_METADATA_MISSING: dispatchRouteLoad.en.blocked,
          SUPPLIER_REQUIRED: "Choose an active supplier for this new operation.",
          WHOLE_PRODUCT_RETURN_MULTIPLE_SUPPLIERS: "Current stock is linked to more than one supplier, so the system will not choose one arbitrarily. Review the suppliers and quantities first.",
          WHOLE_PRODUCT_RETURN_SUPPLIER_UNKNOWN: "No recorded supplier can be linked safely to the current stock. Automatic return is blocked.",
          WHOLE_PRODUCT_RETURN_SUPPLIER_CHANGED: "The stock supplier changed since this window was opened. Refresh and try again.",
          SUPERVISOR_CONFIRMATION_FAILED: "The supervisor password is incorrect. No changes were made.",
          RATE_LIMITED: "The request limit was exceeded. Try again later.",
          REQUEST_TOO_LARGE: "The request is larger than the allowed limit.",
          INTERNAL_SERVER_ERROR: "An internal server error occurred.",
          IDENTITY_NOT_READY: "The company or user identity is not ready yet. Refresh and try again.",
          CATALOG_CONTRACT_INVALID: "The catalog response is invalid or incomplete.",
          CATALOG_LIFECYCLE_SCOPE_MISMATCH: "The lifecycle response does not match the selected product.",
          CATALOG_LIFECYCLE_PREFLIGHT_STALE: "The product changed after archive preflight. Refresh and run the check again.",
          CATALOG_PRODUCT_LOCATIONS_LIMIT_EXCEEDED: "The product has more warehouse assignments than this screen can safely load.",
          CATALOG_PRODUCT_LOCATION_SCOPE_MISMATCH: "The warehouse assignment response does not match the requested scope.",
          PRODUCT_LOCATION_NOT_FOUND: "The warehouse product assignment was not found or is no longer available.",
          PRODUCT_LOCATION_TARGET_NOT_FOUND: "The warehouse was not found or cannot be assigned.",
          PRODUCT_LOCATION_VARIANT_NOT_ACTIVE: "A new warehouse assignment can be created only for an active product.",
          PRODUCT_LOCATION_CONFLICT: "The warehouse product assignment could not be saved because the data conflicted.",
          PRODUCT_LOCATION_VERSION_CONFLICT: "The warehouse product assignment changed. Refresh and retry.",
          PRODUCT_LOCATION_DELETE_BLOCKED: "A used or operationally referenced warehouse assignment cannot be removed.",
          PRODUCT_LOCATION_SCOPE_MISMATCH: "The supplied warehouse does not match the requested product assignment.",
          PACKAGE_UOMS_RESPONSE_INVALID: "The package-UOM response is invalid or incomplete.",
          PRODUCT_FAMILIES_RESPONSE_INVALID: "The product-family response is invalid or incomplete.",
          PRODUCT_BARCODES_RESPONSE_INVALID: "The product-barcode response is invalid or incomplete.",
          PRODUCT_BARCODE_MUTATION_RESPONSE_INVALID: "The barcode mutation response is invalid or incomplete.",
          PRODUCT_BARCODES_SCOPE_MISMATCH: "The barcode data does not match the selected product.",
          PRODUCT_BARCODES_CURSOR_DUPLICATE: "Barcode pagination returned a duplicate record.",
          PRODUCT_IMPORT_ACCEPTED_RESPONSE_INVALID: "The product-import start response is invalid or incomplete.",
          PRODUCT_IMPORT_COMMAND_RESPONSE_INVALID: "The product-import command response is invalid or incomplete.",
          PRODUCT_IMPORT_COMMAND_SCOPE_MISMATCH: "The import-command response does not match the active import job.",
          PRODUCT_IMPORT_STATE_RESPONSE_INVALID: "The product-import status response is invalid or incomplete.",
          PRODUCT_IMPORT_ERRORS_RESPONSE_INVALID: "The product-import error response is invalid or incomplete.",
          PRODUCT_IMPORT_ERROR_PAGE_INVALID: "The product-import error page is invalid; try again.",
          PRODUCT_IMPORT_CORRECTION_STALE_JOB: "The import changed; refresh before saving.",
          PRODUCT_IMPORT_CORRECTION_STALE_ROW: "The row changed; refresh before saving.",
          PRODUCT_IMPORT_CORRECTION_ROW_NOT_EDITABLE: "Only rejected rows can be edited.",
          PRODUCT_IMPORT_CORRECTION_DETAILS_EXPIRED: "This row's retained details expired.",
          PRODUCT_IMPORT_CORRECTION_FILE_REQUIRED: "Choose the official correction file before saving.",
          PRODUCT_IMPORT_CORRECTION_RESPONSE_INVALID: "The correction server returned an invalid response; check job status before retrying.",
          PRODUCT_IMPORT_INLINE_DATA_TOO_LARGE: "Rejected-row data exceeds the inline display limit; use the correction file.",
          PRODUCT_IMPORT_CORRECTION_REQUEST_REUSED: "The correction id was already used with different input.",
          PRODUCT_IMPORT_CORRECTION_FIELD_INVALID: "Only mapped fields can be corrected.",
          PRODUCT_IMPORT_CORRECTION_ROWS_INVALID: "The rejected-row correction payload is invalid.",
          PRODUCT_IMPORT_CORRECTION_PAYLOAD_TOO_LARGE: "The correction body is too large; save fewer rows.",
          PRODUCT_IMPORT_CORRECTION_CONFLICT: "Correction conflicted with the import's current state.",
          PRODUCT_IMPORT_INLINE_RESPONSE_INVALID: "The inline correction response is invalid.",
          PRODUCT_IMPORT_INLINE_TOO_MANY_ROWS: "More rejected rows were found than the inline editor supports; use Excel.",
          PRODUCT_IMPORT_CORRECTION_ROUTE_CONFLICT: "Another correction or draft is pending for this import. Complete it or discard its draft before using a different correction method.",
          PRODUCT_IMPORT_INLINE_TOO_MANY_BYTES: "Your inline edits exceed the safe payload size.",
          COMPANY_NOT_FOUND: "The company was not found or is unavailable.",
          PRODUCT_NOT_FOUND: "The product was not found or is unavailable.",
          SIMPLE_PRODUCT_FIELD_REQUIRED: "A required product field is missing.",
          SIMPLE_PRODUCT_FIELD_INVALID: "A product field value is invalid.",
          SIMPLE_PRODUCT_FILTER_INVALID: "A product filter is invalid.",
          SIMPLE_PRODUCT_SORT_INVALID: "The product sort option is invalid.",
          SIMPLE_PRODUCT_PRICE_FILTER_FORBIDDEN: "Filtering products by price requires price-view permission.",
          SIMPLE_PRODUCT_PACKAGE_UOM_UNSUPPORTED: "The selected package unit is not supported by the simple product workflow.",
          SIMPLE_PRODUCT_PACKAGING_INVALID: "The product packaging data is invalid.",
          SIMPLE_PRODUCT_NO_PACKAGE_FACTOR_INVALID: "A product without an outer package must use one base unit.",
          SIMPLE_PRODUCT_PACKAGE_PRICE_WITHOUT_PACKAGE: "A package price cannot be entered for a product without an outer package.",
          SIMPLE_PRODUCT_PACKAGE_FACTOR_INVALID: "An outer package must contain at least two base units.",
          SIMPLE_PRODUCT_PACKAGE_BARCODE_WITHOUT_PACKAGE: "A package barcode cannot be added to a product without an outer package.",
          SIMPLE_PRODUCT_UOM_MISSING: "Required product unit-of-measure data is missing.",
          SIMPLE_PRODUCT_UOM_SHAPE_UNSUPPORTED: "This product uses an advanced UOM structure that cannot be edited safely in the simple workflow.",
          SIMPLE_PRODUCT_EMPTY: "No product was provided for this operation.",
          SIMPLE_PRODUCT_FAMILY_NOT_FOUND: "The product family was not found.",
          SIMPLE_PRODUCT_FAMILY_NOT_EMPTY: "A family containing products cannot be deleted.",
          SIMPLE_PRODUCT_FAMILY_AMBIGUOUS: "Choose an existing family or enter a new family, not both.",
          SIMPLE_PRODUCT_FAMILY_MODE_INVALID: "The selected family option is invalid.",
          SIMPLE_PRODUCT_FAMILY_SELECTION_REQUIRED: "Select an existing family.",
          SIMPLE_PRODUCT_FAMILY_NAME_REQUIRED: "Enter a name for the new family.",
          SIMPLE_PRODUCT_FAMILY_NAME_AMBIGUOUS: "More than one family has this name. Select the family from the list.",
          SIMPLE_PRODUCT_FAMILY_CONFLICT: "The product family could not be saved because of a data conflict.",
          SIMPLE_PRODUCT_FAMILY_IDEMPOTENCY_CONFLICT: "This family request conflicts with an earlier request.",
          SIMPLE_PRODUCT_CONFLICT: "The product could not be created because of a data conflict.",
          SIMPLE_PRODUCT_PRICE_CONFLICT: "The price could not be updated because of a data conflict.",
          SIMPLE_PRODUCTS_APPROVAL_MODE_UNSUPPORTED: "The simple product workflow is unavailable while pricing approval is enabled.",
          SIMPLE_PRODUCTS_ADVANCED_PRICING_ACTIVE: "Advanced pricing is active or scheduled; use the advanced pricing workflow.",
          SIMPLE_PRODUCTS_FUTURE_PRICING_ACTIVE: "A future company-default price is already scheduled.",
          SIMPLE_PRODUCTS_MULTIPLE_DEFAULT_PRICES: "More than one company-default price is currently active.",
          SIMPLE_PRODUCTS_OFFERS_BLOCKED: "The current default pricing configuration does not allow this simple workflow.",
          SIMPLE_PRODUCT_DEFAULT_PRICE_BOOK_INVALID: "The company default price book is invalid.",
          SIMPLE_PRODUCT_CURRENCY_MISMATCH: "The default price-book currency does not match the company currency.",
          SIMPLE_PRODUCT_DEFAULT_BOOK_CONFLICT: "A safe default price book could not be created.",
          PRODUCT_IMPORT_FILE_NAME_INVALID: "The import file name is invalid.",
          PRODUCT_IMPORT_MAPPING_NAME_REQUIRED: "Map a product-name column before continuing.",
          PRODUCT_IMPORT_MAPPING_PRICE_REQUIRED: "Map at least one price column before continuing.",
          PRODUCT_IMPORT_MAPPING_CONFLICT: "The import column mapping conflicts with the current job state.",
          PRODUCT_IMPORT_NOT_FOUND: "The product-import job was not found or is unavailable.",
          PRODUCT_IMPORT_NOT_RETRYABLE: "The current import job cannot be retried.",
          PRODUCT_IMPORT_QUEUE_UNAVAILABLE: "The product-import service is unavailable right now. Try again later.",
          INVALID_CURSOR: "The page cursor is invalid or does not match the current request scope.",
          IDEMPOTENCY_CONFLICT: "This operation id was already used for a different request.",
          VARIANT_NOT_FOUND: "The selected SKU was not found or is unavailable.",
          VARIANT_VERSION_CONFLICT: "The SKU changed after you opened it. Refresh and try again.",
          PRODUCT_NAME_INVALID: "The product name is invalid.",
          PRODUCT_NAME_EDIT_LIFECYCLE_BLOCKED: "A published product name can only be edited while the product is Active or Retiring.",
          PRODUCT_NAME_MUTATION_RESPONSE_INVALID: "The product-name response is invalid or incomplete.",
          PRODUCT_NAME_MUTATION_SCOPE_MISMATCH: "The rename response does not match the selected product.",
          VARIANT_STRUCTURE_LOCKED: "The SKU structure cannot be edited after it leaves Draft status.",
          VARIANT_IDENTITY_CONFLICT: "The SKU or GTIN identity is already in use.",
          VARIANT_CONFLICT: "The SKU could not be changed because of a data conflict.",
          UOM_NOT_FOUND: "The selected unit of measure was not found.",
          UOM_STRUCTURE_LOCKED: "Unit conversions can only be edited while the SKU is a draft.",
          UOM_CONVERSION_CONFLICT: "The unit conversion already exists or conflicts with another conversion.",
          UOM_CONVERSION_NOT_FOUND: "The unit conversion was not found.",
          UOM_CONVERSION_VERSION_CONFLICT: "The unit conversion changed after you opened it. Refresh and try again.",
          BARCODE_NOT_FOUND: "The barcode was not found.",
          BARCODE_VALUE_INVALID: "The barcode value is invalid.",
          BARCODE_UOM_NOT_IN_PRODUCT: "The selected unit is not part of this product.",
          BARCODE_EXPECTATION_INVALID: "The current barcode version could not be verified.",
          BARCODE_UOM_MISSING: "The barcode unit could not be found.",
          BARCODE_VERSION_CONFLICT: "The barcode changed after you opened it. Refresh and try again.",
          BARCODE_VALIDITY_INVALID: "The barcode validity period is invalid.",
          BARCODE_CONFLICT: "The active or primary barcode conflicts with another record.",
          GS1_INVALID: "The GS1 value is invalid.",
          PRODUCT_CODE_CONFLICT: "The product code is already in use.",
          PRODUCT_STATE_CONFLICT: "The product state changed or conflicts with the requested operation.",
          PRODUCT_VERSION_CONFLICT: "The product changed after you opened it. Refresh and try again.",
          PRODUCT_PUBLISH_READINESS_FAILED: "The product is not ready to publish. Complete the required data first.",
          PRODUCT_PUBLISH_TRANSITION_INVALID: "The product cannot be published from its current state.",
          PRODUCT_STATE_INVALID: "The product state is invalid.",
          PRODUCT_CREATION_STATE_INVALID: "The product cannot be created in the requested state.",
          FILE_READ_FAILED: "The selected file could not be read.",
          INITIAL_PRICE_HISTORY_EXISTS: "Existing price history prevents creating another initial price.",
          PRODUCT_IMPORT_COMMAND_JOB_MISSING: "The import job for this command could not be identified.",
          PRODUCT_IMPORT_INLINE_PENDING_UNAVAILABLE: "The pending inline import correction could not be restored safely.",
          PRODUCT_TRACKING_SCOPE_MISMATCH: "The tracking settings response does not match the current product.",
          PRODUCT_RETIRE_TRANSITION_INVALID: "The product cannot begin retirement from its current state.",
          PRODUCT_RESTORE_TRANSITION_INVALID: "The product cannot be restored from its current state.",
          PRODUCT_RESTORE_READINESS_FAILED: "The product is not ready to be restored to Active status.",
          PRODUCT_ARCHIVE_TRANSITION_INVALID: "The product cannot be archived from its current state.",
          PRODUCT_ARCHIVE_BLOCKED: "The product cannot be archived until the current blockers are resolved.",
          PRODUCT_HOLD_OPEN: "An operational hold is still open and must be resolved first.",
          PRODUCT_RECALL_OPEN: "Product sales are paused for an issue. Resolve the state or make it available for sale first.",
          PRODUCT_RECALL_INBOUND_NEW_BLOCKED: "This product cannot be received because it is currently on hold due to a quality or safety issue. Resolve the product status first, then try again.",
          DISPATCH_ADJUSTMENT_INVALID: "The load adjustment quantity or product unit could not be verified. Review the data and try again.",
          DISPATCH_TRANSFER_RESPONSE_INVALID: "Transfer quantities and units could not be verified. Refresh the radar and try again.",
          DISPATCH_ROUTE_CONTEXT_CHANGED: "The route, vehicle, warehouse, or session context changed. Reopen Adjust Load.",
          DISPATCH_ADJUSTMENT_CANCELLED: "This request is permanently cancelled and cannot execute. Start a new load adjustment.",
          DISPATCH_ADJUSTMENT_CONTEXT_REQUIRED: "This legacy request has no trusted physical context and cannot execute as a new command. Reopen Adjust Load.",
          DISPATCH_ADJUSTMENT_INDETERMINATE: "This request has incomplete evidence and is quarantined for review. Do not replay it.",
          DISPATCH_RECOVERY_INDETERMINATE: "Incomplete evidence exists for the earlier request; it cannot be cancelled automatically.",
          DISPATCH_RECOVERY_PAYLOAD_CONFLICT: "The earlier request identity is bound to different quantities. Stop and review the evidence.",
          DISPATCH_RECOVERY_ACTOR_CONFLICT: "The earlier request identity belongs to another actor and cannot be resolved from this account.",
          DISPATCH_PRODUCT_CURSOR_INVALID: "The search context changed or the continuation is invalid. Restart the search.",
          DISPATCH_PRODUCT_CONTEXT_REQUIRED: "Select a vehicle and source warehouse to search for products.",
          DISPATCH_ADJUSTMENT_NEGATIVE: "Vehicle stock and pending handshakes do not cover the requested return.",
          DRIVER_MOBILE_QUANTITY_PRECISION_UNSUPPORTED: "The representative app for this session currently supports only whole base units. Enter a whole-number adjustment; no handshake was created.",
          DISPATCH_ADJUSTMENT_RESPONSE_INVALID: "The load adjustment outcome is unconfirmed. Retry the same request before making another adjustment.",
          PRODUCT_RECALL_COMPLETION_REQUIRED: "Sales cannot be restored until the requirements shown in Sales status are completed.",
          PRODUCT_RECALL_TRANSITION_INVALID: "The current product state does not allow sales to be paused for an issue.",
          PRODUCT_RECALL_CLOSE_INVALID: "Sales are not currently in the “Paused pending resolution” state.",
          PRODUCT_SALES_HOLD_TRANSITION_INVALID: "Sales cannot be put on hold from the product's current state.",
          PRODUCT_SALES_HOLD_RELEASE_INVALID: "There is no sales hold to release.",
          PRODUCT_DRAFT_DELETE_BLOCKED: "The draft cannot be deleted until its current links or blockers are resolved.",
          PRODUCT_DELETE_DRAFT_TRANSITION_INVALID: "Product deletion is only available for drafts.",
          PRODUCT_TRACKING_MODE_INVALID: "The lot or expiry tracking mode is invalid.",
          PRODUCT_TRACKING_ID_INVALID: "The product identity used for tracking is invalid.",
          PRODUCT_TRACKING_DATE_INVALID: "The tracking date is invalid.",
          PRODUCT_TRACKING_INTERNAL_BATCH_INVALID: "The internal batch identity is invalid.",
          LIVE_STOCK_PROJECTION_FAILED: "The live-stock projection could not be refreshed after the operation.",
          PRICE_AMOUNT_INVALID: "The price amount is invalid.",
          PRICE_NOT_RESOLVED: "No effective price could be resolved for this product.",
          PRICE_PRECISION_UNSUPPORTED: "The requested price precision is not supported.",
          PRICE_BOOK_NOT_FOUND: "The price book was not found.",
          PRICE_BOOK_INACTIVE: "The price book is inactive.",
          PRICE_BOOK_VERSION_CONFLICT: "The price book changed. Refresh and try again.",
          PRICE_ENTRY_NOT_FOUND: "The price entry was not found.",
          PRICE_ENTRY_VERSION_CONFLICT: "The price entry changed. Refresh and try again.",
          PRICE_ENTRY_IMMUTABLE: "A published price entry cannot be edited directly.",
          PRICE_EFFECTIVITY_INVALID: "The price effective period is invalid.",
          PRICE_EFFECTIVITY_CONFLICT: "The price effective period conflicts with another price.",
          PRICE_EFFECTIVITY_BEFORE_PUBLICATION: "A price cannot become effective before it is published.",
          PRICE_VARIANT_NOT_FOUND: "The SKU required for pricing was not found.",
          PRICE_UOM_MAPPING_UNRESOLVED: "The price unit could not be mapped to a product unit.",
          PRICE_UOM_MAPPING_AMBIGUOUS: "More than one price-unit mapping is possible.",
          PRICE_ASSIGNMENT_SCOPE_INVALID: "The price-assignment scope is invalid.",
          PRICE_ASSIGNMENT_SCOPE_NOT_FOUND: "The price-assignment scope was not found.",
          PRICE_ASSIGNMENT_SCOPE_RESERVED: "The price-assignment scope is reserved and cannot be used here.",
          PRICE_ASSIGNMENT_TIE: "More than one price has the same matching priority.",
          PRICE_BRANCH_NOT_FOUND: "The branch selected for pricing was not found.",
          PRICE_CUSTOMER_NOT_FOUND: "The customer selected for pricing was not found.",
          COMMERCIAL_CONTEXT_LOCKED: "The commercial context is locked and cannot be changed during this operation.",
          PRICE_RESOLVE_INPUT_INVALID: "The price-resolution input is invalid.",
          PRICE_PUBLICATION_NOT_FOUND: "The price publication was not found.",
          PRICE_PUBLICATION_NOT_EDITABLE: "The price publication is no longer editable.",
          PRICE_PUBLICATION_STATE_CONFLICT: "The price-publication state does not allow this operation.",
          PRICE_PUBLICATION_VERSION_CONFLICT: "The price publication changed. Refresh and try again.",
          PRICE_PUBLICATION_EMPTY: "An empty price publication cannot be published.",
          PRICE_PUBLICATION_EFFECTIVE_AT_REQUIRED: "The price effective date is required.",
          PRICING_APPROVAL_POLICY_INVALID: "The pricing approval configuration is invalid.",
          PRICING_APPROVAL_NOT_ENABLED: "Pricing approval is not enabled.",
          PRICING_APPROVAL_REQUIRED: "This operation requires approval before it can be completed.",
          PRICING_DATETIME_OFFSET_REQUIRED: "Pricing dates must include a time-zone offset.",
          PRICING_SEPARATION_OF_DUTIES: "Separation-of-duties policy prevents the same user from completing both steps.",
          TENANT_NOT_FOUND: "The company was not found or is unavailable.",
          PRODUCT_NOT_OPERATIONAL: "The product is not operationally available right now.",
          SIMPLE_PRODUCTS_RESPONSE_INVALID: "The product-list response is invalid or incomplete.",
          SIMPLE_PRODUCT_CREATE_RESPONSE_INVALID: "The product-create response is invalid or incomplete.",
          SIMPLE_PRODUCT_PRICE_RESPONSE_INVALID: "The product-price update response is invalid or incomplete.",
          SIMPLE_PRODUCT_PRICE_SCOPE_MISMATCH: "The price-update response does not match the selected product.",
          PRODUCT_TRACKING_DEFAULTS_RESPONSE_INVALID: "The product-tracking defaults response is invalid.",
          PRODUCT_TRACKING_MUTATION_RESPONSE_INVALID: "The product-tracking update response is invalid.",
          PRODUCT_TRACKING_LOCKED: "Tracking settings cannot be changed through the normal editor because this product already has batch history. Use an approved migration workflow if a change is required.",
          PRODUCT_TRACKING_VERSION_CONFLICT: "This product changed after you opened it. Refresh the product list and try again.",
          PRODUCT_TRACKING_LIFECYCLE_BLOCKED: "Tracking settings cannot be edited for a retiring or archived product.",
          PRODUCT_TRACKING_VARIANT_NOT_FOUND: "The product was not found or does not belong to this company.",
          PRODUCT_TRACKING_DEFAULTS_CONFLICT: "Default tracking settings could not be saved because of a data conflict.",
          PRODUCT_TRACKING_CONFLICT: "Product tracking settings could not be saved because of a data conflict.",
          PRODUCT_LOCATION_REQUIRED: "This product is not assigned to the selected warehouse.",
          PRODUCT_LOCATION_INBOUND_DISABLED: "Inbound is disabled for this product at the selected warehouse.",
          INBOUND_QUANTITY_REQUIRED: "Enter a quantity for the product before posting the receipt.",
          INBOUND_UNIT_COST_INVALID: "Enter a valid purchase cost with at most 6 decimal places.",
          INBOUND_REFERENCE_REQUIRED: "Invoice / reference number is required for every receipt.",
          INBOUND_VARIANT_UNAVAILABLE: "A product is no longer active or does not belong to your company.",
          INBOUND_UOM_REQUIRED: "Select the purchase unit.",
          INBOUND_UOM_UNSUPPORTED: "The purchase unit has no exact conversion to the product base unit.",
          INBOUND_UOM_CONVERSION_INVALID: "A purchase-unit conversion is invalid.",
          INBOUND_UOM_CONVERSION_CONFLICT: "Conflicting purchase-unit conversions were found for this product.",
          INBOUND_UOM_REFERENCE_MISSING: "A required unit reference is missing.",
          INBOUND_QUANTITY_CONVERSION_INVALID: "The quantity cannot be represented exactly in the product base unit.",
          INBOUND_BATCH_INVALID: "Enter a valid batch number.",
          INBOUND_LOT_REQUIRED: "A lot number is required for this product.",
          INBOUND_LOT_MODE_INVALID: "This product has an invalid lot-tracking setting.",
          INBOUND_LOT_NOT_ALLOWED: "This product does not use lot tracking.",
          INBOUND_LOT_RESERVED: "This lot number is reserved by the system. Enter another lot number.",
          INBOUND_ANONYMOUS_BATCH_COLLISION: "An internal anonymous-batch collision occurred. Retry the same receipt request.",
          INBOUND_BATCH_DATES_INVALID: "Batch dates are invalid.",
          INBOUND_EXPIRY_REQUIRED: "Expiry date is required for this product.",
          INBOUND_EXPIRY_NOT_ALLOWED: "This product does not use expiry tracking.",
          INBOUND_DUPLICATE_BATCH_LINE: "Do not repeat the same product batch in one receipt.",
          INBOUND_TOO_MANY_LINES: "The receipt exceeds the supported line limit.",
          INBOUND_OPTIONS_INVALID: "Purchase-unit data is invalid.",
          INBOUND_RESPONSE_INVALID: "The inbound response is invalid.",
          INBOUND_REFERENCE_DUPLICATE: "The invoice or reference number was already posted.",
          INBOUND_BATCH_EXPIRED: "Expired stock cannot be received as available inventory.",
          INBOUND_PRODUCTION_DATE_FUTURE: "Production date cannot be in the future.",
          INBOUND_BATCH_METADATA_CONFLICT: "This lot number already exists for this product, but its production or expiry date does not match the recorded batch. Use the same dates for the same batch, or a different lot number for a different batch.",
          INBOUND_BATCH_UNAVAILABLE: "The batch is not available for receipt.",
          INBOUND_CONCURRENT_CONFLICT: "Another receipt may still be processing. Retry the exact same request ID after a moment to verify its outcome; do not create a duplicate invoice.",
          INVENTORY_COST_POLICY_INVALID: "The costing setting is invalid.",
          INVENTORY_COST_METHOD_INVALID: "The inventory costing method is invalid.",
          INVENTORY_COST_POLICY_LOCKED: "The costing method is locked after the first receipt.",
          INVENTORY_COST_POLICY_SELECTION_REQUIRED: "An authorized user must choose and save the costing method before the first receipt.",
          INVENTORY_COST_POLICY_VERSION_CONFLICT: "The costing setting changed. Refresh and retry.",
          INBOUND_COST_REQUIRED: "Actual purchase cost is required for every receipt line.",
          INBOUND_COST_QUANTITY_MISMATCH: "Cost quantity does not match inventory quantity.",
          COST_OPENING_BALANCE_REQUIRED: "Existing stock predates inventory costing. Open “Opening inventory valuation”, set its unit costs once, then post the receipt again.",
          OPENING_VALUATION_VARIANT_MISSING: "A stocked product could not be resolved. Refresh and try again.",
          OPENING_VALUATION_SKU_INVALID: "The valuation file contains an invalid SKU.",
          OPENING_VALUATION_DUPLICATE_SKU: "The valuation file contains a duplicate SKU.",
          OPENING_VALUATION_COVERAGE_MISMATCH: "The valuation file does not exactly cover all currently stocked products. Download a fresh template and complete every row.",
          OPENING_VALUATION_COST_HISTORY_EXISTS: "Cost history already exists for this company, so a new opening valuation cannot be created.",
          OPENING_VALUATION_ALREADY_POSTED: "Opening inventory valuation was already finalized for this company.",
          OPENING_VALUATION_NOT_REQUIRED: "There is no positive inventory that requires opening valuation.",
          OPENING_VALUATION_TEMPLATE_STALE: "Inventory changed after the template was downloaded. Download a fresh template before continuing.",
          OPENING_VALUATION_SNAPSHOT_STALE: "Inventory changed after preview. Upload a fresh template and review the value again.",
          OPENING_VALUATION_ZERO_COST_CONFIRMATION_REQUIRED: "One or more products have zero opening cost. Confirm that explicitly before finalizing.",
          OPENING_VALUATION_FILE_INVALID: "The opening valuation file is invalid or exceeds the allowed size.",
          OPENING_VALUATION_FILE_CONTRACT_INVALID: "Use the opening inventory valuation template downloaded from Wanasah.",
          OPENING_VALUATION_FILE_TOO_MANY_ROWS: "The valuation workbook contains more rows than allowed.",
          OPENING_VALUATION_COST_REQUIRED: "Opening base-unit cost is required for every stocked product.",
          OPENING_VALUATION_FORMULA_NOT_ALLOWED: "Enter a direct cost value; formulas are not allowed in the opening-cost column.",
          OPENING_VALUATION_FILE_EMPTY: "The valuation workbook contains no cost rows.",
          OPENING_VALUATION_RESPONSE_INVALID: "The opening valuation workflow returned an invalid response; the result was not accepted.",
          INVENTORY_COST_RECONCILIATION_FAILED: "Cost quantity did not reconcile with physical stock; the operation was rejected.",
          FIFO_COST_LAYER_SHORTAGE: "FIFO cost layers do not cover the outbound quantity; the operation was rejected.",
          COST_BASIS_REQUIRED: "No established cost basis is available for this inventory increase.",
          COST_REVERSAL_SOURCE_MISSING: "The original cost evidence for this reversal is missing.",
          COST_REVERSAL_SOURCE_MISMATCH: "The original cost evidence does not match this reversal.",
          COST_REVERSAL_ALREADY_APPLIED: "This cost was already reversed.",
          FIFO_REVERSAL_LAYER_ALREADY_CONSUMED: "The receipt cannot be reversed exactly because part of its FIFO cost layer was consumed later.",
          NETWORK_UNAVAILABLE:
            "No internet connection.",
          REQUEST_TIMEOUT:
            "The request timed out. It is safe to retry.",
          DURABLE_OPERATION_PENDING:
            "A previous command for this operation still has an unknown outcome. Retry that exact command or reconcile it before sending a different one.",
          DURABLE_OPERATION_CORRUPT:
            "The saved pending command on this device could not be verified. The operation was blocked to prevent a duplicate until it is reconciled.",
          PRODUCT_FAMILY_MUTATION_RESPONSE_INVALID:
            "An unexpected response was received after saving the family. The command remains pending to prevent a duplicate until it is reconciled.",
          PRODUCT_FAMILY_DELETE_RESPONSE_INVALID:
            "An unexpected response was received after deleting the family. The deletion remains pending until it is reconciled safely.",
          INVALID_SERVER_RESPONSE:
            "The server returned an invalid response.",
          SIMPLE_PRODUCT_PRICE_REQUIRED:
            "Enter at least one price.",
          SIMPLE_PRODUCT_PRICE_INVALID:
            "The price is invalid.",
          SIMPLE_PRODUCT_BARCODE_CONFLICT:
            "The barcode is already in use.",
          SIMPLE_PRODUCT_BARCODE_DUPLICATE:
            "A barcode is duplicated.",
          SIMPLE_PRODUCT_FAMILY_NAME_CONFLICT:
            "A family with this name already exists.",
          SIMPLE_PRODUCT_FAMILY_VERSION_CONFLICT:
            "The family changed elsewhere. Refresh and retry.",
          PRODUCT_IMPORT_REQUEST_CONFLICT:
            "This operation id was already used for a different file.",
          PRODUCT_IMPORT_FILE_TYPE_UNSUPPORTED:
            "Upload a CSV or XLSX file.",
          PRODUCT_IMPORT_USER_RATE_LIMITED:
            "Too many import files were submitted in a short time. Wait briefly and try again.",
          PRODUCT_IMPORT_TENANT_RATE_LIMITED:
            "This company has temporarily reached its Product Import upload rate. Try again shortly.",
          PRODUCT_IMPORT_ACTIVE_JOB_LIMIT:
            "Too many Product Import jobs are active or waiting. Let some finish before trying again.",
          PRODUCT_IMPORT_TENANT_SOURCE_CAPACITY:
            "This company's temporary Product Import source storage is currently full. Try again after queued files are processed.",
          PRODUCT_IMPORT_GLOBAL_SOURCE_CAPACITY:
            "Product Import is temporarily at source-storage capacity. Try again shortly.",
          PRODUCT_IMPORT_FILE_TOO_LARGE:
            "The import file exceeds the size limit.",
          PRODUCT_IMPORT_FILE_EMPTY:
            "The import file is empty.",
          PRODUCT_IMPORT_MAPPING_INVALID:
            "The column mapping is invalid.",
          PRODUCT_IMPORT_VALIDATION_FAILED:
            "Some rows must be corrected before import.",
          IMPORT_NAME_REQUIRED:
            "Product name is required.",
          IMPORT_NAME_TOO_LONG:
            "Product name exceeds the supported length.",
          IMPORT_PACKAGE_SELECTION_REQUIRED:
            "Choose either No outer package or the actual outer package type.",
          IMPORT_PACKAGE_TYPE_REQUIRED:
            "Outer package type is required when a package unit count is supplied.",
          IMPORT_NO_PACKAGE_UNITS_INVALID:
            "When No outer package is selected, leave package units blank or use 1 only.",
          IMPORT_PACKAGE_BARCODE_WITHOUT_PACKAGE:
            "An outer-package barcode cannot be supplied without an outer package.",
          IMPORT_ROW_INVALID:
            "The row contains invalid import data.",
          IMPORT_PACKAGING_REQUIRED:
            "Base-unit quantity inside the outer package is required.",
          IMPORT_PACKAGING_INVALID:
            "Base-unit quantity inside the outer package is invalid.",
          IMPORT_FORMULA_VALUE_UNAVAILABLE:
            "This cell contains a formula without a safe cached value. Replace the formula with a literal value.",
          IMPORT_BARCODE_FORMULA_NOT_ALLOWED:
            "Barcode cells must contain literal text; formulas are not allowed.",
          IMPORT_BARCODE_NUMERIC_UNSAFE:
            "Excel stored this barcode as a number, so leading zeros or digits may have been lost. Enter the complete barcode as text.",
          IMPORT_BARCODE_SCIENTIFIC_NOTATION:
            "The barcode is written in scientific notation. Enter the complete barcode as text.",
          IMPORT_BARCODE_DUPLICATE:
            "The barcode appears on more than one row.",
          IMPORT_BARCODE_CONFLICT:
            "The barcode is already in use.",
        },
      },
    },
  },
} as const;
