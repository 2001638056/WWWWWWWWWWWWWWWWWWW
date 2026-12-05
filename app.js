const DB_KEY = "awj_platform_v1";

// بيانات ابتدائية جاهزة للعرض أمام الحكام (سيناريو رنا)
const initialData = {
  school: { name: "مدرسة الملك عبدالله الثاني للتميز", code: "AWJ-2026" },
  users: [
    { id: "u_coord", name: "أ. سامي (منسّق BTEC)", email: "coord@awj.jo", role: "coordinator", approved: true },
    { id: "u_rana", name: "أ. رنا الحسن", email: "rana@awj.jo", role: "teacher", approved: true },
    { id: "u_new_t", name: "أ. طارق العلي", email: "tariq@awj.jo", role: "teacher", approved: false },
    { id: "u_s1", name: "ليث العمري", email: "laith@awj.jo", role: "student", approved: true, classCode: "BTEC10", group: "المجموعة 1" },
    { id: "u_s2", name: "سارة الخطيب", email: "sara@awj.jo", role: "student", approved: true, classCode: "BTEC10", group: "المجموعة 2" },
    { id: "u_s3", name: "عمر الزعبي", email: "omar@awj.jo", role: "student", approved: true, classCode: "BTEC10", group: "المجموعة 3" }
  ],
  classes: [
    { id: "c1", name: "تكنولوجيا المعلومات - الصف العاشر", code: "BTEC10", teacherId: "u_rana", groups: ["المجموعة 1", "المجموعة 2", "المجموعة 3", "المجموعة 4", "المجموعة 5", "المجموعة 6"] }
  ],
  assignments: [
    {
      id: "a1",
      classCode: "BTEC10",
      title: "تصميم الهوية البصرية وشعار المشروع",
      unit: "الوحدة 4: التصميم الجرافيكي",
      deadline: "2026-12-08T23:59",
      tasks: [
        { code: "Task A", title: "تحليل الجمهور المستهدف", criteria: ["A.P1", "A.M1"] },
        { code: "Task B", title: "تصميم 3 مقترحات للشعار", criteria: ["B.P2", "B.M2", "B.D1"] }
      ],
      questions: ["لماذا اخترت هذه الألوان بالتحديد لهوية المشروع؟"],
      checklist: ["إرفاق ملف الشعار بصيغة PNG أو PDF", "الإجابة عن سؤال الفهم"]
    }
  ],
  submissions: [
    {
      id: "sub1",
      assignmentId: "a1",
      studentId: "u_s1",
      studentName: "ليث العمري",
      group: "المجموعة 1",
      version: 2,
      submittedAt: "2026-12-05 14:20",
      isLate: false,
      status: "needs_revision", // needs_revision | pending | graded
      fileName: "logo_v2_final.pdf",
      fileHash: "HASH_9981A",
      textSummary: "تم اختيار اللون الأزرق الداكن ليعبر عن الثقة والتقنية الحديثة في الأردن.",
      answers: ["اخترت الأزرق لأنه مريح للعين ويدل على الموثوقية."],
      grades: { "A.P1": "achieved", "A.M1": "achieved", "B.P2": "partial", "B.M2": "not_achieved", "B.D1": "not_achieved" },
      feedback: "أحسنت في تحليل الجمهور (A.P1, A.M1). معيار B.P2 ينقصه توضيح تدرجات الألوان، يرجى التعديل."
    },
    {
      id: "sub2",
      assignmentId: "a1",
      studentId: "u_s2",
      studentName: "سارة الخطيب",
      group: "المجموعة 2",
      version: 1,
      submittedAt: "2026-12-05 16:05",
      isLate: false,
      status: "pending",
      fileName: "brand_identity_sara.pdf",
      fileHash: "HASH_9981A", // نفس البصمة لاختبار كشف التشابه!
      textSummary: "تم اختيار اللون الأزرق الداكن ليعبر عن الثقة والتقنية الحديثة في الأردن.",
      answers: ["الألوان تعكس طابع الشباب والابتكار."],
      grades: {},
      feedback: ""
    }
  ],
  commentBank: [
    "تم تحقيق المعيار بنجاح مع أمثلة واضحة ومرتبطة بالسياق.",
    "ينقصك تبرير الاختيارات الفنية للوصول إلى مستوى Merit (M).",
    "يرجى مراجعة شروط التقييم الذاتي قبل إعادة الرفع."
  ]
};

function getDB() {
  const saved = localStorage.getItem(DB_KEY);
  if (!saved) {
    localStorage.setItem(DB_KEY, JSON.stringify(initialData));
    return initialData;
  }
  return JSON.parse(saved);
}

function saveDB(data) {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
}

function getCurrentUser() {
  const u = localStorage.getItem("awj_current_user");
  return u ? JSON.parse(u) : null;
}

function setCurrentUser(user) {
  localStorage.setItem("awj_current_user", JSON.stringify(user));
}

function logout() {
  localStorage.removeItem("awj_current_user");
  window.location.href = "index.html";
}

function resetDemoData() {
  localStorage.removeItem(DB_KEY);
  localStorage.removeItem("awj_current_user");
  window.location.reload();
}