// بيانات الدروس الكاملة (20 ساعة) — يُستعمل مع config.js لتحديد ما هو مفتوح
const LESSONS_DATA = [
  {
    "id": 1,
    "title": "ما هي Java؟",
    "duration": "45 دقيقة",
    "objectives": [
      "فهم ما هي لغة Java ولماذا هي منتشرة جداً.",
      "التمييز بين لغة البرمجة ومنصة التشغيل JVM.",
      "معرفة أهم مجالات استعمال Java (تطبيقات أندرويد، أنظمة الشركات، الألعاب).",
      "فهم فكرة 'اكتب مرة، شغّل في أي مكان'."
    ],
    "explanation": "\n    <p>Java هي لغة برمجة كائنية التوجه (Object-Oriented) أنشأتها شركة Sun Microsystems سنة 1995، وتملكها اليوم شركة Oracle. تعتبر من أكثر اللغات استعمالاً في العالم، وتُستعمل في بناء تطبيقات أندرويد، وأنظمة تسيير الشركات الكبرى، والخوادم (Servers)، وحتى بعض الألعاب.</p>\n    <p>السر في نجاح Java هو شعارها الشهير: <b>\"اكتب مرة، شغّل في أي مكان\"</b> (Write Once, Run Anywhere). فبدل أن تكتب برنامجاً خاصاً بويندوز وآخر بلينكس، تكتب الكود مرة واحدة بلغة Java، ويقوم ما يسمى بـ JVM (Java Virtual Machine) بتشغيله على أي جهاز، سواء كان حاسوب طالب في جامعة الجزائر أو خادم شركة في وهران.</p>\n    <p>حين تكتب كود Java، لا يُترجَم مباشرة إلى لغة الآلة كما في لغة C، بل يُترجَم إلى صيغة وسيطة تسمى <b>Bytecode</b>، وهذه الصيغة هي التي تفهمها JVM وتشغّلها على أي نظام تشغيل.</p>\n  ",
    "diagram": "الكود المصدري (.java) → المترجم (javac) → Bytecode (.class) → JVM → تنفيذ على أي جهاز",
    "examples": [
      {
        "head": "مثال: مكونات عالم Java الثلاثة",
        "body": "// JDK  : أدوات كتابة وترجمة البرنامج (المطوّر يحتاجها)\n// JRE  : بيئة تشغيل البرامج المكتوبة بـ Java (المستخدم يحتاجها)\n// JVM  : الآلة الافتراضية التي تنفّذ الـ Bytecode فعلياً\n// ملاحظة: JDK يحتوي على JRE، و JRE يحتوي على JVM"
      }
    ],
    "exercises": [
      {
        "q": "اذكر الفرق بين JDK و JRE و JVM بكلماتك الخاصة.",
        "sol": "JDK هو صندوق أدوات المطوّر (يحتوي مترجم ومكتبات)، JRE هو ما يحتاجه أي شخص فقط لتشغيل برنامج Java جاهز، أما JVM فهي المحرك الذي يقرأ الـ Bytecode وينفّذه فعلياً على نظام التشغيل."
      },
      {
        "q": "لماذا يستطيع برنامج Java مكتوب في الجزائر أن يعمل على حاسوب في فرنسا بدون أي تعديل؟",
        "sol": "لأن البرنامج يُترجم إلى Bytecode وسيط، وكل نظام تشغيل يملك نسخة JVM خاصة به تعرف كيف تُشغّل هذا الـ Bytecode، فتختفي الحاجة لإعادة كتابة البرنامج لكل نظام."
      }
    ],
    "quiz": [
      {
        "q": "ماذا يعني شعار 'Write Once, Run Anywhere'؟",
        "options": [
          "يجب إعادة كتابة الكود لكل نظام",
          "يُكتب الكود مرة ويعمل على أي جهاز يملك JVM",
          "Java تعمل فقط على أندرويد"
        ],
        "correct": 1
      },
      {
        "q": "من يملك لغة Java حالياً؟",
        "options": [
          "Microsoft",
          "Google",
          "Oracle"
        ],
        "correct": 2
      }
    ],
    "summary": [
      "Java لغة كائنية التوجه منتشرة عالمياً.",
      "الكود يُترجم إلى Bytecode ثم تنفّذه JVM.",
      "JDK للمطوّر، JRE للمستخدم، JVM هي المحرك الفعلي."
    ]
  },
  {
    "id": 2,
    "title": "تثبيت JDK وبيئة التطوير",
    "duration": "50 دقيقة",
    "objectives": [
      "تثبيت JDK على الحاسوب.",
      "التعرف على بيئات التطوير (IDE) الأكثر استعمالاً.",
      "كتابة أول ملف Java والتأكد من عمل البيئة."
    ],
    "explanation": "\n    <p>قبل كتابة أي كود، يحتاج المتعلم — لنفترض أنه <b>يوسف</b> من <b>سطيف</b> — إلى تثبيت JDK (Java Development Kit) على حاسوبه. يمكن تحميله مجاناً من موقع Oracle أو من توزيعة مجانية مثل Eclipse Temurin.</p>\n    <p>بعد التثبيت، يحتاج يوسف إلى بيئة تطوير (IDE) لكتابة الكود بسهولة، ومن أشهرها:</p>\n    <ul>\n      <li><b>IntelliJ IDEA</b>: الأكثر استعمالاً احترافياً، تتوفر نسخة مجانية (Community).</li>\n      <li><b>Eclipse</b>: قديمة ومستقرة، تُستعمل كثيراً في الجامعات.</li>\n      <li><b>VS Code</b>: خفيف، يحتاج إضافة (Extension Pack for Java).</li>\n    </ul>\n    <p>للتأكد أن التثبيت نجح، تُفتح الطرفية (Terminal) ويُكتب الأمر <code>java -version</code>، فإذا ظهر رقم الإصدار فهذا يعني أن كل شيء جاهز.</p>\n  ",
    "examples": [
      {
        "head": "التحقق من التثبيت عبر الطرفية",
        "body": "java -version\njavac -version"
      }
    ],
    "exercises": [
      {
        "q": "ما الفرق بين IDE مثل IntelliJ ومحرر نصوص عادي مثل Notepad؟",
        "sol": "الـ IDE يوفر تلوين الكود، اقتراحات تلقائية، كشف الأخطاء فوراً، وأزرار لتشغيل البرنامج مباشرة، بينما محرر النصوص العادي مجرد كتابة نص بدون أي مساعدة."
      },
      {
        "q": "بعد تثبيت JDK، ما هو الأمر الذي يتأكد به المستخدم من نجاح التثبيت؟",
        "sol": "الأمر java -version في الطرفية."
      }
    ],
    "quiz": [
      {
        "q": "أي أداة تحتوي على المترجم اللازم لكتابة Java؟",
        "options": [
          "JRE فقط",
          "JDK",
          "متصفح الويب"
        ],
        "correct": 1
      },
      {
        "q": "ما وظيفة IDE؟",
        "options": [
          "تشغيل نظام التشغيل",
          "تسهيل كتابة وتنقيح الكود",
          "تصميم الشعارات"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "JDK ضروري لكتابة وترجمة Java.",
      "IntelliJ IDEA خيار ممتاز للمبتدئين.",
      "الأمر java -version يتحقق من التثبيت."
    ]
  },
  {
    "id": 3,
    "title": "أول برنامج",
    "duration": "50 دقيقة",
    "objectives": [
      "كتابة أول برنامج Java يطبع نصاً على الشاشة.",
      "فهم بنية الكلاس (Class) والدالة الرئيسية main.",
      "فهم دور System.out.println."
    ],
    "explanation": "\n    <p>كل برنامج Java يبدأ بكلاس (Class) يحمل نفس اسم الملف. وداخل هذا الكلاس توجد دالة خاصة تسمى <code>main</code>، وهي نقطة الانطلاق التي تبدأ منها JVM تنفيذ البرنامج.</p>\n    <p>لنفترض أن <b>سارة</b> من <b>قسنطينة</b> تريد كتابة أول برنامج لها يرحب بزوار موقعها. ستكتب ملفاً باسم <code>Hello.java</code> بالمحتوى التالي:</p>\n  ",
    "examples": [
      {
        "head": "Hello.java — أول برنامج",
        "body": "public class Hello {\n    public static void main(String[] args) {\n        System.out.println(\"مرحباً بك في تعلم Java يا سارة من قسنطينة!\");\n    }\n}"
      },
      {
        "head": "طباعة عدة أسطر",
        "body": "public class Hello {\n    public static void main(String[] args) {\n        System.out.println(\"أهلاً محمد\");\n        System.out.println(\"أهلاً أمين\");\n        System.out.print(\"لا يوجد سطر جديد هنا... \");\n        System.out.println(\"وهذا استمرار لنفس السطر\");\n    }\n}"
      }
    ],
    "exercises": [
      {
        "q": "اكتب برنامجاً يطبع اسمك ومدينتك في سطرين منفصلين.",
        "sol": "public class Hello {\n    public static void main(String[] args) {\n        System.out.println(\"الاسم: أمين\");\n        System.out.println(\"المدينة: بجاية\");\n    }\n}"
      },
      {
        "q": "ما الفرق بين System.out.println و System.out.print؟",
        "sol": "println تطبع النص ثم تنتقل إلى سطر جديد تلقائياً، أما print فتطبع النص فقط بدون الانتقال لسطر جديد."
      }
    ],
    "quiz": [
      {
        "q": "أين تبدأ JVM تنفيذ أي برنامج Java؟",
        "options": [
          "أول سطر في الملف",
          "دالة main",
          "آخر سطر في الملف"
        ],
        "correct": 1
      },
      {
        "q": "ما مخرجات System.out.println(\"مرحبا\");؟",
        "options": [
          "طباعة مرحبا بدون سطر جديد",
          "طباعة مرحبا مع الانتقال لسطر جديد",
          "خطأ في الكود"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "كل برنامج Java يحتاج كلاساً ودالة main.",
      "System.out.println تطبع نصاً مع سطر جديد.",
      "اسم الملف يجب أن يطابق اسم الكلاس العام."
    ]
  },
  {
    "id": 4,
    "title": "المتغيرات",
    "duration": "40 دقيقة",
    "objectives": [
      "فهم مفهوم المتغير كصندوق لتخزين البيانات.",
      "تعلّم قواعد تسمية المتغيرات في Java.",
      "التمييز بين التصريح عن متغير وتهيئته."
    ],
    "explanation": "<p>المتغير (Variable) هو اسم يُطلق على مكان في الذاكرة لتخزين قيمة يمكن استعمالها لاحقاً. في Java، يجب تحديد نوع المتغير عند إنشائه، لأن Java لغة ذات نوع ثابت (Statically Typed).</p>\n  <p>مثال: أراد <b>محمد</b> من <b>وهران</b> تخزين رصيده البنكي بالدينار الجزائري، فاستعمل متغيراً من نوع int.</p>",
    "examples": [
      {
        "head": "تعريف متغيرات بسيطة",
        "body": "public class Compte {\n    public static void main(String[] args) {\n        int solde = 25000;          // رصيد محمد بالدينار الجزائري\n        String ville = \"وهران\";\n        solde = solde + 5000;       // تحديث القيمة\n        System.out.println(\"رصيد محمد: \" + solde + \" دج\");\n    }\n}"
      }
    ],
    "exercises": [
      {
        "q": "أنشئ متغيراً لتخزين اسم مدينة وآخر لعدد سكانها ثم اطبعهما.",
        "sol": "String ville = \"عنابة\";\nint population = 342703;\nSystem.out.println(ville + \" عدد سكانها \" + population);"
      }
    ],
    "quiz": [
      {
        "q": "أي مما يلي اسم متغير صحيح في Java؟",
        "options": [
          "2solde",
          "solde_2024",
          "solde-final"
        ],
        "correct": 1
      },
      {
        "q": "هل يمكن تغيير قيمة متغير عادي (غير final) بعد إنشائه؟",
        "options": [
          "نعم",
          "لا",
          "فقط مرة واحدة"
        ],
        "correct": 0
      }
    ],
    "summary": [
      "المتغير صندوق لتخزين قيمة باسم معين.",
      "يجب تحديد نوع المتغير عند إنشائه.",
      "أسماء المتغيرات لا تبدأ برقم ولا تحتوي مسافات."
    ]
  },
  {
    "id": 5,
    "title": "أنواع البيانات",
    "duration": "45 دقيقة",
    "objectives": [
      "التعرف على الأنواع الأساسية (int, double, boolean, char, String).",
      "فهم الفرق بين الأنواع البدائية والكائنات.",
      "اختيار النوع المناسب لكل بيانة."
    ],
    "explanation": "<p>تملك Java أنواع بيانات بدائية (Primitive Types) أهمها: <code>int</code> للأعداد الصحيحة، <code>double</code> للأعداد العشرية، <code>boolean</code> للقيم صح/خطأ، و<code>char</code> لحرف واحد. أما <code>String</code> فهو نوع كائن (Object) يمثل سلسلة نصية.</p>\n  <p>مثال: تسجّل <b>ليلى</b> من <b>تيزي وزو</b> بيانات زبون في محل تجاري.</p>",
    "examples": [
      {
        "head": "أمثلة عن الأنواع",
        "body": "int age = 22;\ndouble prix = 1250.50;      // بالدينار الجزائري\nboolean estPaye = true;\nchar initiale = 'ل';\nString nom = \"ليلى\";\nSystem.out.println(nom + \" عمرها \" + age + \" سنة والسعر \" + prix + \" دج\");"
      }
    ],
    "exercises": [
      {
        "q": "أنشئ متغيرات لتمثيل: اسم منتج، سعره، وهل هو متوفر في المخزون أم لا.",
        "sol": "String produit = \"قهوة\";\ndouble prix = 450.0;\nboolean disponible = true;"
      }
    ],
    "quiz": [
      {
        "q": "أي نوع يُستعمل لتخزين قيمة صح/خطأ؟",
        "options": [
          "int",
          "boolean",
          "char"
        ],
        "correct": 1
      },
      {
        "q": "ما نوع البيانة الأنسب لتخزين سعر منتج بفاصلة عشرية؟",
        "options": [
          "int",
          "double",
          "String"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "الأنواع البدائية: int, double, boolean, char.",
      "String نوع كائن يمثل نصاً.",
      "اختيار النوع الصحيح يمنع أخطاء لاحقة."
    ]
  },
  {
    "id": 6,
    "title": "العمليات الحسابية",
    "duration": "40 دقيقة",
    "objectives": [
      "استعمال عمليات الجمع والطرح والضرب والقسمة والباقي.",
      "فهم أولوية العمليات.",
      "التمييز بين قسمة الأعداد الصحيحة والعشرية."
    ],
    "explanation": "<p>توفر Java العمليات الحسابية المعتادة: <code>+ - * / %</code>. يجب الانتباه أن قسمة عددين صحيحين (int) تُعطي نتيجة صحيحة بدون فاصلة، بينما القسمة بين double تحافظ على الفاصلة العشرية.</p>",
    "examples": [
      {
        "head": "حساب فاتورة في متجر بسطيف",
        "body": "int prixUnitaire = 300;   // دج\nint quantite = 4;\nint total = prixUnitaire * quantite;\nint reste = total % 500;     // الباقي بعد كل ورقة 500 دج\nSystem.out.println(\"المجموع: \" + total + \" دج، الباقي: \" + reste);\ndouble moyenne = 15 / 4.0;   // نستعمل 4.0 للحصول على فاصلة عشرية\nSystem.out.println(\"المعدل: \" + moyenne);"
      }
    ],
    "exercises": [
      {
        "q": "احسب سعر 7 كتب ثمن الواحد منها 850 دج، ثم اطبع المجموع.",
        "sol": "int total = 7 * 850;\nSystem.out.println(\"المجموع: \" + total + \" دج\");"
      }
    ],
    "quiz": [
      {
        "q": "ما ناتج 7 / 2 إذا كانا من نوع int؟",
        "options": [
          "3.5",
          "3",
          "4"
        ],
        "correct": 1
      },
      {
        "q": "ما فائدة عامل الباقي %؟",
        "options": [
          "ضرب عددين",
          "إيجاد باقي القسمة",
          "حساب الجذر التربيعي"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "العمليات الأساسية: + - * / %",
      "قسمة int على int تحذف الفاصلة العشرية.",
      "استعمال .0 يجبر القسمة على أن تكون عشرية."
    ]
  },
  {
    "id": 7,
    "title": "الإدخال والإخراج",
    "duration": "45 دقيقة",
    "objectives": [
      "استعمال الصنف Scanner لقراءة إدخال المستخدم.",
      "قراءة أنواع بيانات مختلفة من لوحة المفاتيح.",
      "طباعة نتائج منسّقة."
    ],
    "explanation": "<p>لقراءة ما يكتبه المستخدم، تُستعمل Java الصنف <code>Scanner</code> الموجود في حزمة <code>java.util</code>. يفتح <b>أمين</b> من <b>باتنة</b> برنامجاً يسأل الزبون عن اسمه ومبلغ شرائه.</p>",
    "examples": [
      {
        "head": "قراءة إدخال من المستخدم",
        "body": "import java.util.Scanner;\n\npublic class Caisse {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(\"أدخل اسمك: \");\n        String nom = sc.nextLine();\n        System.out.print(\"أدخل مبلغ الشراء بالدج: \");\n        double montant = sc.nextDouble();\n        System.out.println(\"شكراً \" + nom + \"، دفعت \" + montant + \" دج\");\n    }\n}"
      }
    ],
    "exercises": [
      {
        "q": "اكتب برنامجاً يسأل المستخدم عن عمره ثم يطبع رسالة تحتوي على عمره بعد 10 سنوات.",
        "sol": "Scanner sc = new Scanner(System.in);\nSystem.out.print(\"كم عمرك؟ \");\nint age = sc.nextInt();\nSystem.out.println(\"بعد 10 سنوات ستكون عمرك \" + (age + 10));"
      }
    ],
    "quiz": [
      {
        "q": "أي دالة تُستعمل لقراءة سطر نصي كامل؟",
        "options": [
          "nextInt()",
          "nextLine()",
          "nextDouble()"
        ],
        "correct": 1
      },
      {
        "q": "من أي حزمة يأتي الصنف Scanner؟",
        "options": [
          "java.io",
          "java.util",
          "java.lang"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "Scanner يقرأ إدخال المستخدم من لوحة المفاتيح.",
      "nextInt/nextDouble/nextLine حسب نوع البيانة.",
      "يجب استيراد java.util.Scanner قبل الاستعمال."
    ]
  },
  {
    "id": 8,
    "title": "الشروط",
    "duration": "45 دقيقة",
    "objectives": [
      "استعمال if / else if / else.",
      "استعمال عامل if الثلاثي.",
      "بناء منطق قرار بسيط."
    ],
    "explanation": "<p>تسمح جمل الشرط بتنفيذ كود مختلف حسب حالة معينة. تستعمل <b>يوسف</b> من <b>ورقلة</b> جملة شرط للتحقق مما إذا كان عمر الزبون يسمح له بشراء منتج معين.</p>",
    "examples": [
      {
        "head": "التحقق من الأهلية للشراء",
        "body": "int age = 17;\nif (age >= 18) {\n    System.out.println(\"مسموح لك بالشراء\");\n} else if (age >= 16) {\n    System.out.println(\"تحتاج موافقة ولي الأمر\");\n} else {\n    System.out.println(\"غير مسموح\");\n}"
      }
    ],
    "exercises": [
      {
        "q": "اكتب برنامجاً يحدد ما إذا كانت درجة حرارة معينة (مثلاً في ورقلة) 'حارة جداً' فوق 40، أو 'معتدلة' بين 20 و40، أو 'باردة' أقل من 20.",
        "sol": "int temp = 42;\nif (temp > 40) {\n    System.out.println(\"حارة جداً\");\n} else if (temp >= 20) {\n    System.out.println(\"معتدلة\");\n} else {\n    System.out.println(\"باردة\");\n}"
      }
    ],
    "quiz": [
      {
        "q": "ماذا ينفّذ else if؟",
        "options": [
          "شرطاً إضافياً عند فشل الشرط الأول",
          "حلقة تكرار",
          "دالة جديدة"
        ],
        "correct": 0
      },
      {
        "q": "متى يُنفّذ كتلة else؟",
        "options": [
          "دائماً",
          "عندما تفشل كل الشروط السابقة",
          "لا تُنفذ أبداً"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "if تنفّذ كوداً عند تحقق شرط.",
      "else if يضيف شروطاً بديلة.",
      "else تُنفّذ عند فشل كل الشروط."
    ]
  },
  {
    "id": 9,
    "title": "الحلقات",
    "duration": "50 دقيقة",
    "objectives": [
      "استعمال حلقة for.",
      "استعمال حلقة while و do-while.",
      "تجنب الحلقات اللانهائية."
    ],
    "explanation": "<p>الحلقات تسمح بتكرار تنفيذ كود عدة مرات. تحسب <b>سارة</b> من <b>الجلفة</b> مجموع مبيعات محلها لـ 7 أيام باستعمال حلقة for.</p>",
    "examples": [
      {
        "head": "حلقة for لحساب مجموع مبيعات أسبوع",
        "body": "int total = 0;\nfor (int jour = 1; jour <= 7; jour++) {\n    int ventes = jour * 1200; // بيانات افتراضية بالدج\n    total += ventes;\n}\nSystem.out.println(\"مجموع مبيعات الأسبوع: \" + total + \" دج\");"
      },
      {
        "head": "حلقة while",
        "body": "int i = 1;\nwhile (i <= 5) {\n    System.out.println(\"التكرار رقم \" + i);\n    i++;\n}"
      }
    ],
    "exercises": [
      {
        "q": "اكتب حلقة تطبع جدول ضرب العدد 7 من 1 إلى 10.",
        "sol": "for (int i = 1; i <= 10; i++) {\n    System.out.println(\"7 x \" + i + \" = \" + (7 * i));\n}"
      }
    ],
    "quiz": [
      {
        "q": "أي حلقة تُنفَّذ مرة واحدة على الأقل حتى لو كان الشرط خاطئاً منذ البداية؟",
        "options": [
          "for",
          "while",
          "do-while"
        ],
        "correct": 2
      },
      {
        "q": "ما خطر نسيان تحديث المتغير الشرطي في حلقة while؟",
        "options": [
          "لا شيء",
          "حلقة لانهائية",
          "خطأ ترجمة"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "for مناسبة عند معرفة عدد التكرارات مسبقاً.",
      "while تُستعمل عند شرط متغير.",
      "do-while تضمن تنفيذاً واحداً على الأقل."
    ]
  },
  {
    "id": 10,
    "title": "الدوال (Methods)",
    "duration": "50 دقيقة",
    "objectives": [
      "فهم فائدة تقسيم الكود إلى دوال.",
      "تعريف دالة بمدخلات ومخرجات.",
      "استدعاء الدوال من main."
    ],
    "explanation": "<p>الدالة (Method) هي كتلة كود يمكن استدعاؤها عدة مرات لتنفيذ مهمة محددة، مما يجعل الكود أنظف وأسهل للصيانة. صمّم <b>أحمد</b> من <b>الجزائر العاصمة</b> دالة لحساب سعر منتج بعد التخفيض.</p>",
    "examples": [
      {
        "head": "دالة تحسب السعر بعد التخفيض",
        "body": "public class Magasin {\n    static double prixApresRemise(double prix, double remisePourcent) {\n        return prix - (prix * remisePourcent / 100);\n    }\n\n    public static void main(String[] args) {\n        double resultat = prixApresRemise(2000, 15); // 15% تخفيض\n        System.out.println(\"السعر بعد التخفيض: \" + resultat + \" دج\");\n    }\n}"
      }
    ],
    "exercises": [
      {
        "q": "اكتب دالة اسمها estMajeur تأخذ العمر وتُرجع true إذا كان 18 أو أكثر.",
        "sol": "static boolean estMajeur(int age) {\n    return age >= 18;\n}"
      }
    ],
    "quiz": [
      {
        "q": "ما الكلمة المستعملة لإرجاع قيمة من دالة؟",
        "options": [
          "return",
          "give",
          "output"
        ],
        "correct": 0
      },
      {
        "q": "ما فائدة استعمال الدوال؟",
        "options": [
          "إبطاء البرنامج",
          "إعادة استعمال الكود وتنظيمه",
          "زيادة عدد الأخطاء"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "الدالة تُقسّم الكود إلى وحدات قابلة لإعادة الاستعمال.",
      "return تُرجع نتيجة الدالة.",
      "يمكن للدالة أن تأخذ عدة مدخلات (Parameters)."
    ]
  },
  {
    "id": 11,
    "title": "المصفوفات",
    "duration": "50 دقيقة",
    "objectives": [
      "إنشاء مصفوفة وتخزين عناصر فيها.",
      "الوصول إلى عناصر المصفوفة بالفهرس (Index).",
      "المرور على مصفوفة باستعمال حلقة."
    ],
    "explanation": "<p>المصفوفة (Array) تخزن مجموعة من القيم من نفس النوع تحت اسم واحد. استعملت <b>ليلى</b> من <b>بجاية</b> مصفوفة لتخزين نقاط 5 تلاميذ.</p>",
    "examples": [
      {
        "head": "مصفوفة نقاط ومتوسطها",
        "body": "int[] notes = {14, 17, 9, 12, 20};\nint somme = 0;\nfor (int i = 0; i < notes.length; i++) {\n    somme += notes[i];\n}\ndouble moyenne = somme / (double) notes.length;\nSystem.out.println(\"المعدل: \" + moyenne);"
      }
    ],
    "exercises": [
      {
        "q": "أنشئ مصفوفة تحتوي أسماء 5 مدن جزائرية واطبعها كلها بحلقة.",
        "sol": "String[] villes = {\"الجزائر\", \"وهران\", \"قسنطينة\", \"عنابة\", \"سطيف\"};\nfor (String v : villes) {\n    System.out.println(v);\n}"
      }
    ],
    "quiz": [
      {
        "q": "كيف نصل إلى أول عنصر في مصفوفة؟",
        "options": [
          "array[1]",
          "array[0]",
          "array.first()"
        ],
        "correct": 1
      },
      {
        "q": "ما الخاصية التي تعطي عدد عناصر المصفوفة؟",
        "options": [
          "length",
          "size()",
          "count"
        ],
        "correct": 0
      }
    ],
    "summary": [
      "المصفوفة تخزن عدة قيم من نفس النوع.",
      "الفهرسة تبدأ من 0.",
      "length تعطي عدد العناصر."
    ]
  },
  {
    "id": 12,
    "title": "البرمجة الكائنية (OOP)",
    "duration": "45 دقيقة",
    "objectives": [
      "فهم فكرة البرمجة الكائنية كنمط تفكير.",
      "التمييز بين الكلاس (القالب) والكائن (النسخة).",
      "التعرف على الركائز الأربعة: التغليف، الوراثة، التعددية، التجريد."
    ],
    "explanation": "<p>البرمجة الكائنية (Object-Oriented Programming) هي أسلوب في التفكير يُمثّل الأشياء الواقعية ككائنات لها خصائص (Attributes) وسلوكيات (Methods). مثلاً 'طالب' هو كلاس، بينما 'محمد طالب في جامعة قسنطينة' هو كائن فعلي من هذا الكلاس.</p>\n  <p>ترتكز OOP على 4 مبادئ: <b>التغليف</b> (حماية البيانات)، <b>الوراثة</b> (استعمال خصائص كلاس آخر)، <b>التعددية الشكلية</b> (سلوك مختلف لنفس الاستدعاء)، و<b>التجريد</b> (إخفاء التفاصيل غير الضرورية).</p>",
    "examples": [
      {
        "head": "فكرة القالب والكائن",
        "body": "// Etudiant هو القالب (Class)\n// \"sara\" و \"amine\" هما كائنان (Objects) من هذا القالب\nEtudiant sara = new Etudiant(\"سارة\", 20);\nEtudiant amine = new Etudiant(\"أمين\", 22);"
      }
    ],
    "exercises": [
      {
        "q": "اذكر مثالاً واقعياً من حياتك اليومية يمكن تمثيله كـ Class و Object.",
        "sol": "مثال: Class = 'سيارة'، وObject = 'سيارة يوسف الحمراء رقم تسجيلها كذا'. القالب يصف الشكل العام، والكائن هو نسخة حقيقية محددة منه."
      }
    ],
    "quiz": [
      {
        "q": "ما الفرق بين Class و Object؟",
        "options": [
          "لا يوجد فرق",
          "Class قالب، Object نسخة فعلية منه",
          "Object قالب، Class نسخة منه"
        ],
        "correct": 1
      },
      {
        "q": "كم عدد الركائز الأساسية للبرمجة الكائنية؟",
        "options": [
          "2",
          "3",
          "4"
        ],
        "correct": 2
      }
    ],
    "summary": [
      "OOP تمثّل الأشياء الواقعية ككائنات.",
      "الكلاس قالب، والكائن نسخة فعلية منه.",
      "الركائز الأربع: تغليف، وراثة، تعددية شكلية، تجريد."
    ]
  },
  {
    "id": 13,
    "title": "الكائنات والكلاسات",
    "duration": "55 دقيقة",
    "objectives": [
      "كتابة كلاس يحتوي خصائص ودوال.",
      "استعمال الباني (Constructor).",
      "إنشاء كائنات من الكلاس واستعمال دواله."
    ],
    "explanation": "<p>يكتب <b>يوسف</b> من <b>سطيف</b> أول كلاس حقيقي يمثّل زبوناً في متجره الإلكتروني، بخصائص مثل الاسم والرصيد، ودالة باني (Constructor) لتهيئتها عند إنشاء كل كائن جديد.</p>",
    "examples": [
      {
        "head": "كلاس Client مع باني ودالة",
        "body": "public class Client {\n    String nom;\n    double solde;\n\n    // الباني (Constructor)\n    public Client(String nom, double solde) {\n        this.nom = nom;\n        this.solde = solde;\n    }\n\n    void afficherInfo() {\n        System.out.println(nom + \" رصيده \" + solde + \" دج\");\n    }\n\n    public static void main(String[] args) {\n        Client c1 = new Client(\"محمد\", 5000);\n        c1.afficherInfo();\n    }\n}"
      }
    ],
    "exercises": [
      {
        "q": "أضف دالة crediter(double montant) لكلاس Client تزيد الرصيد بالمبلغ المُعطى.",
        "sol": "void crediter(double montant) {\n    this.solde += montant;\n}"
      }
    ],
    "quiz": [
      {
        "q": "ما دور this في الكلاس؟",
        "options": [
          "الإشارة إلى الكائن الحالي",
          "إنشاء متغير جديد",
          "إنهاء البرنامج"
        ],
        "correct": 0
      },
      {
        "q": "متى يُستدعى الباني (Constructor)؟",
        "options": [
          "عند تعريف الكلاس",
          "عند إنشاء كائن جديد بـ new",
          "لا يُستدعى أبداً"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "الكلاس يحتوي خصائص ودوال.",
      "الباني يهيئ الكائن عند إنشائه بـ new.",
      "this تشير إلى الكائن الحالي نفسه."
    ]
  },
  {
    "id": 14,
    "title": "الوراثة",
    "duration": "50 دقيقة",
    "objectives": [
      "فهم مبدأ الوراثة بين الكلاسات.",
      "استعمال extends لوراثة كلاس أب.",
      "استعمال super للوصول إلى الكلاس الأب."
    ],
    "explanation": "<p>الوراثة تسمح لكلاس جديد (فرعي) بأخذ خصائص ودوال كلاس موجود (أب)، مما يقلل تكرار الكود. صممت <b>سارة</b> من <b>عنابة</b> كلاس Personne عاماً، ثم كلاس Employe يرث منه.</p>",
    "examples": [
      {
        "head": "وراثة كلاس Employe من Personne",
        "body": "class Personne {\n    String nom;\n    Personne(String nom) { this.nom = nom; }\n    void presenter() { System.out.println(\"أنا \" + nom); }\n}\n\nclass Employe extends Personne {\n    double salaire;\n    Employe(String nom, double salaire) {\n        super(nom);\n        this.salaire = salaire;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Employe e = new Employe(\"أمين\", 45000);\n        e.presenter(); // موروثة من Personne\n        System.out.println(\"راتبه: \" + e.salaire + \" دج\");\n    }\n}"
      }
    ],
    "exercises": [
      {
        "q": "أنشئ كلاس Etudiant يرث من Personne ويضيف خاصية moyenne.",
        "sol": "class Etudiant extends Personne {\n    double moyenne;\n    Etudiant(String nom, double moyenne) {\n        super(nom);\n        this.moyenne = moyenne;\n    }\n}"
      }
    ],
    "quiz": [
      {
        "q": "أي كلمة تُستعمل ليرث كلاس من كلاس آخر؟",
        "options": [
          "inherits",
          "extends",
          "implements"
        ],
        "correct": 1
      },
      {
        "q": "ما دور super(...) داخل باني الكلاس الابن؟",
        "options": [
          "استدعاء باني الكلاس الأب",
          "حذف الكلاس الأب",
          "لا فائدة له"
        ],
        "correct": 0
      }
    ],
    "summary": [
      "extends تُستعمل للوراثة بين الكلاسات.",
      "الكلاس الابن يرث خصائص ودوال الأب.",
      "super() تستدعي باني الكلاس الأب."
    ]
  },
  {
    "id": 15,
    "title": "التعددية الشكلية (Polymorphism)",
    "duration": "50 دقيقة",
    "objectives": [
      "فهم مبدأ التعددية الشكلية.",
      "استعمال override لإعادة تعريف دالة موروثة.",
      "التمييز بين Overriding و Overloading."
    ],
    "explanation": "<p>التعددية الشكلية تعني أن نفس اسم الدالة يمكن أن يتصرف بشكل مختلف حسب الكلاس الذي يستدعيها. يعيد <b>محمد</b> من <b>الجزائر</b> تعريف دالة presenter() في كلاس Employe لتعطي سلوكاً مختلفاً عن الكلاس الأب.</p>",
    "examples": [
      {
        "head": "إعادة تعريف دالة موروثة (Override)",
        "body": "class Personne {\n    void presenter() { System.out.println(\"أنا شخص\"); }\n}\n\nclass Employe extends Personne {\n    @Override\n    void presenter() { System.out.println(\"أنا موظف في متجر بالجزائر\"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Personne p = new Employe();\n        p.presenter(); // يُنفَّذ سلوك Employe رغم أن النوع المُعلَن Personne\n    }\n}"
      }
    ],
    "exercises": [
      {
        "q": "أنشئ كلاس Etudiant يعيد تعريف presenter() ليقول 'أنا طالب'.",
        "sol": "class Etudiant extends Personne {\n    @Override\n    void presenter() { System.out.println(\"أنا طالب\"); }\n}"
      }
    ],
    "quiz": [
      {
        "q": "ما اسم الآلية التي تسمح بإعادة تعريف دالة موروثة؟",
        "options": [
          "Overloading",
          "Overriding",
          "Casting"
        ],
        "correct": 1
      },
      {
        "q": "ما فائدة @Override؟",
        "options": [
          "تسريع البرنامج",
          "التأكد من أن الدالة تُعيد تعريف دالة من الأب فعلاً",
          "حذف الدالة"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "التعددية الشكلية تسمح بسلوك مختلف لنفس اسم الدالة.",
      "override تعيد تعريف دالة من الكلاس الأب.",
      "@Override تحمي من أخطاء الكتابة."
    ]
  },
  {
    "id": 16,
    "title": "الاستثناءات (Exceptions)",
    "duration": "45 دقيقة",
    "objectives": [
      "فهم سبب حدوث الأخطاء وقت التنفيذ.",
      "استعمال try / catch للتعامل مع الأخطاء.",
      "استعمال finally لتنفيذ كود دائماً."
    ],
    "explanation": "<p>الاستثناء (Exception) هو خطأ يحدث أثناء تنفيذ البرنامج، مثل القسمة على صفر. لتفادي توقف البرنامج فجأة، تستعمل <b>ليلى</b> من <b>ورقلة</b> جملة try/catch لمعالجة الخطأ بأناقة.</p>",
    "examples": [
      {
        "head": "معالجة خطأ القسمة على صفر",
        "body": "try {\n    int total = 5000;\n    int nbPersonnes = 0;\n    int part = total / nbPersonnes; // سيسبب خطأ\n    System.out.println(part);\n} catch (ArithmeticException e) {\n    System.out.println(\"خطأ: لا يمكن القسمة على صفر!\");\n} finally {\n    System.out.println(\"انتهت محاولة الحساب.\");\n}"
      }
    ],
    "exercises": [
      {
        "q": "اكتب try/catch يحاول تحويل نص 'abc' إلى عدد صحيح، ويطبع رسالة خطأ واضحة عند الفشل.",
        "sol": "try {\n    int x = Integer.parseInt(\"abc\");\n} catch (NumberFormatException e) {\n    System.out.println(\"خطأ: النص المُدخل ليس رقماً صحيحاً\");\n}"
      }
    ],
    "quiz": [
      {
        "q": "أي كتلة تحتوي الكود الذي قد يسبب الخطأ؟",
        "options": [
          "catch",
          "try",
          "finally"
        ],
        "correct": 1
      },
      {
        "q": "متى تُنفَّذ كتلة finally؟",
        "options": [
          "فقط عند حدوث خطأ",
          "دائماً سواء حدث خطأ أم لا",
          "لا تُنفَّذ أبداً"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "try يحتوي الكود الحساس للخطأ.",
      "catch يعالج نوعاً محدداً من الأخطاء.",
      "finally يُنفَّذ دائماً بغض النظر عن حدوث الخطأ."
    ]
  },
  {
    "id": 17,
    "title": "الملفات (Files)",
    "duration": "50 دقيقة",
    "objectives": [
      "الكتابة داخل ملف نصي.",
      "قراءة محتوى ملف نصي.",
      "التعامل مع أخطاء عدم وجود الملف."
    ],
    "explanation": "<p>غالباً نحتاج لحفظ بيانات بشكل دائم، مثل قائمة زبائن <b>أمين</b> في <b>باتنة</b>، وذلك بالكتابة في ملف نصي واسترجاعه لاحقاً باستعمال FileWriter و Scanner.</p>",
    "examples": [
      {
        "head": "كتابة وقراءة ملف نصي",
        "body": "import java.io.FileWriter;\nimport java.io.File;\nimport java.util.Scanner;\n\npublic class Fichier {\n    public static void main(String[] args) throws Exception {\n        // الكتابة\n        FileWriter writer = new FileWriter(\"clients.txt\");\n        writer.write(\"محمد - وهران\\n\");\n        writer.write(\"سارة - قسنطينة\\n\");\n        writer.close();\n\n        // القراءة\n        Scanner sc = new Scanner(new File(\"clients.txt\"));\n        while (sc.hasNextLine()) {\n            System.out.println(sc.nextLine());\n        }\n    }\n}"
      }
    ],
    "exercises": [
      {
        "q": "عدّل المثال لإضافة زبون ثالث 'يوسف - سطيف' قبل قراءة الملف.",
        "sol": "writer.write(\"يوسف - سطيف\\n\");"
      }
    ],
    "quiz": [
      {
        "q": "أي صنف يُستعمل عادة للكتابة في ملف نصي؟",
        "options": [
          "FileWriter",
          "Scanner",
          "ArrayList"
        ],
        "correct": 0
      },
      {
        "q": "ماذا تفعل hasNextLine() عند قراءة ملف؟",
        "options": [
          "تحذف السطر الحالي",
          "تتحقق من وجود سطر تالٍ للقراءة",
          "تُغلق الملف"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "FileWriter يكتب بيانات داخل ملف نصي.",
      "Scanner يمكنه أيضاً قراءة محتوى ملف.",
      "التعامل مع الملفات قد يرمي استثناءات يجب معالجتها."
    ]
  },
  {
    "id": 18,
    "title": "المجموعات (Collections)",
    "duration": "55 دقيقة",
    "objectives": [
      "استعمال ArrayList لتخزين قوائم ديناميكية.",
      "استعمال HashMap لتخزين أزواج مفتاح-قيمة.",
      "اختيار البنية المناسبة حسب الحاجة."
    ],
    "explanation": "<p>على عكس المصفوفة ذات الحجم الثابت، توفّر Java بنى بيانات مرنة مثل <code>ArrayList</code> (قائمة تكبر وتصغر ديناميكياً) و <code>HashMap</code> (تخزين بصيغة مفتاح ↔ قيمة). استعملتها <b>سارة</b> من <b>الجلفة</b> لتسيير قائمة منتجات متجرها.</p>",
    "examples": [
      {
        "head": "ArrayList لتخزين منتجات",
        "body": "import java.util.ArrayList;\n\nArrayList<String> produits = new ArrayList<>();\nproduits.add(\"قهوة\");\nproduits.add(\"شاي\");\nproduits.remove(\"شاي\");\nSystem.out.println(produits); // [قهوة]"
      },
      {
        "head": "HashMap لتخزين سعر كل منتج",
        "body": "import java.util.HashMap;\n\nHashMap<String, Double> prix = new HashMap<>();\nprix.put(\"قهوة\", 450.0);\nprix.put(\"شاي\", 300.0);\nSystem.out.println(\"سعر القهوة: \" + prix.get(\"قهوة\") + \" دج\");"
      }
    ],
    "exercises": [
      {
        "q": "أنشئ HashMap تربط بين أسماء 3 مدن جزائرية وعدد سكانها.",
        "sol": "HashMap<String, Integer> population = new HashMap<>();\npopulation.put(\"الجزائر\", 3915811);\npopulation.put(\"وهران\", 852800);\npopulation.put(\"قسنطينة\", 448374);"
      }
    ],
    "quiz": [
      {
        "q": "ما البنية المناسبة لتخزين أزواج (مفتاح، قيمة)؟",
        "options": [
          "ArrayList",
          "HashMap",
          "int[]"
        ],
        "correct": 1
      },
      {
        "q": "ما ميزة ArrayList مقارنة بالمصفوفة العادية؟",
        "options": [
          "حجمها ثابت",
          "يمكنها التكبر والتصغير ديناميكياً",
          "لا تقبل النصوص"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "ArrayList قائمة ديناميكية الحجم.",
      "HashMap يخزن البيانات كأزواج مفتاح-قيمة.",
      "اختيار البنية المناسبة يحسّن أداء البرنامج ووضوحه."
    ]
  },
  {
    "id": 19,
    "title": "أفضل الممارسات",
    "duration": "40 دقيقة",
    "objectives": [
      "تعلّم قواعد تسمية واضحة للمتغيرات والدوال.",
      "كتابة تعليقات مفيدة داخل الكود.",
      "تجنب الأخطاء الشائعة عند المبتدئين."
    ],
    "explanation": "<p>كتابة كود يعمل لا يكفي؛ يجب أن يكون مقروءاً وقابلاً للصيانة. من أهم القواعد: تسمية المتغيرات بأسماء واضحة (camelCase)، تسمية الكلاسات بحرف كبير في البداية (PascalCase)، وتقسيم الكود إلى دوال صغيرة بدل دالة main ضخمة.</p>",
    "examples": [
      {
        "head": "مقارنة بين كود سيء وكود جيد",
        "body": "// سيء: أسماء غامضة وكل شيء داخل main\nint x = 5000; int y = 15;\nint z = x - (x * y / 100);\n\n// جيد: أسماء واضحة ودالة منفصلة\ndouble calculerPrixApresRemise(double prix, double remise) {\n    return prix - (prix * remise / 100);\n}\ndouble prixFinal = calculerPrixApresRemise(5000, 15);"
      }
    ],
    "exercises": [
      {
        "q": "أعد تسمية المتغيرات a وb وc في كود يحسب مساحة مستطيل إلى أسماء واضحة بالعربية أو الفرنسية.",
        "sol": "استبدل a بـ largeur، وb بـ longueur، وc بـ surface، بحيث تصبح: double surface = longueur * largeur;"
      }
    ],
    "quiz": [
      {
        "q": "ما نمط تسمية الكلاسات في Java عادةً؟",
        "options": [
          "camelCase",
          "PascalCase",
          "snake_case"
        ],
        "correct": 1
      },
      {
        "q": "لماذا يُفضَّل تقسيم البرنامج إلى دوال صغيرة؟",
        "options": [
          "يُبطئ التنفيذ",
          "يجعل الكود أوضح وأسهل صيانةً",
          "يمنع الترجمة"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "استعمل أسماء واضحة للمتغيرات والدوال.",
      "قسّم الكود إلى دوال صغيرة بدل دالة main ضخمة.",
      "التعليقات الجيدة تشرح لماذا لا ماذا يفعل الكود."
    ]
  },
  {
    "id": 20,
    "title": "المشروع النهائي",
    "duration": "70 دقيقة",
    "objectives": [
      "تجميع كل المفاهيم المُتعلَّمة في مشروع واحد متكامل.",
      "بناء نظام بسيط لإدارة مدرسة (تلاميذ، مواد، معدلات).",
      "التدرّب على تنظيم كود حقيقي متعدد الكلاسات."
    ],
    "explanation": "<p>وصل <b>يوسف</b> و<b>سارة</b> إلى الساعة الأخيرة، وحان وقت بناء مشروع حقيقي: نظام بسيط لإدارة مدرسة، يجمع بين الكلاسات، الوراثة، المجموعات، والاستثناءات التي تعلّموها في الساعات السابقة.</p>",
    "examples": [
      {
        "head": "هيكل أولي لنظام إدارة مدرسة",
        "body": "import java.util.ArrayList;\n\nclass Eleve {\n    String nom;\n    ArrayList<Integer> notes = new ArrayList<>();\n\n    Eleve(String nom) { this.nom = nom; }\n\n    void ajouterNote(int note) { notes.add(note); }\n\n    double moyenne() {\n        int somme = 0;\n        for (int n : notes) somme += n;\n        return notes.isEmpty() ? 0 : somme / (double) notes.size();\n    }\n}\n\npublic class Ecole {\n    public static void main(String[] args) {\n        ArrayList<Eleve> eleves = new ArrayList<>();\n        Eleve e1 = new Eleve(\"سارة\");\n        e1.ajouterNote(15);\n        e1.ajouterNote(18);\n        eleves.add(e1);\n\n        for (Eleve e : eleves) {\n            System.out.println(e.nom + \" معدله: \" + e.moyenne());\n        }\n    }\n}"
      }
    ],
    "exercises": [
      {
        "q": "أضف كلاس Enseignant له اسم ومادة يُدرّسها، وأنشئ قائمة أساتذة داخل نظام المدرسة.",
        "sol": "class Enseignant {\n    String nom;\n    String matiere;\n    Enseignant(String nom, String matiere) {\n        this.nom = nom;\n        this.matiere = matiere;\n    }\n}"
      },
      {
        "q": "أضف دالة تطبع 'ناجح' إذا كان معدل التلميذ 10 أو أكثر، و'راسب' إن كان أقل.",
        "sol": "void afficherResultat() {\n    if (moyenne() >= 10) System.out.println(nom + \": ناجح\");\n    else System.out.println(nom + \": راسب\");\n}"
      }
    ],
    "quiz": [
      {
        "q": "أي مفهوم يُستعمل لتخزين قائمة تلاميذ متغيرة الحجم؟",
        "options": [
          "مصفوفة ثابتة",
          "ArrayList",
          "boolean"
        ],
        "correct": 1
      },
      {
        "q": "ما الهدف الأساسي من المشروع النهائي؟",
        "options": [
          "تعلّم مفهوم جديد فقط",
          "دمج كل المفاهيم السابقة في تطبيق واحد متكامل",
          "حفظ الكود عن ظهر قلب"
        ],
        "correct": 1
      }
    ],
    "summary": [
      "المشروع النهائي يجمع بين الكلاسات، المجموعات، والحلقات.",
      "تنظيم الكود في كلاسات منفصلة يسهّل التوسّع لاحقاً.",
      "هذا المشروع هو نقطة انطلاق جيدة نحو تعلّم أندرويد."
    ]
  }
];
