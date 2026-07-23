/* =========================================================
   محرر Java المبسّط
   ملاحظة مهمة: هذا محرر تعليمي يحاكي فقط مخرجات System.out.println
   البسيطة، وهو ليس مترجم Java حقيقياً. للتنفيذ الفعلي يُنصح
   باستعمال IntelliJ IDEA أو أي IDE حقيقي بعد تثبيت JDK (الساعة 2).
   ========================================================= */

const DEFAULT_CODE = `public class Main {
    public static void main(String[] args) {
        String nom = "محمد";
        int age = 22;
        System.out.println("مرحباً " + nom + "، عمرك " + age + " سنة");
    }
}`;

function initEditor(){
  const textarea = document.getElementById("javaEditor");
  const output = document.getElementById("editorOutput");
  if (!textarea) return;

  textarea.value = localStorage.getItem("java20_editor_code") || DEFAULT_CODE;

  document.getElementById("runBtn").addEventListener("click", () => runCode(textarea.value, output));
  document.getElementById("resetBtn").addEventListener("click", () => {
    textarea.value = DEFAULT_CODE;
    output.innerHTML = "";
  });
  document.getElementById("copyEditorBtn").addEventListener("click", () => copyText(textarea.value));

  textarea.addEventListener("input", () => {
    localStorage.setItem("java20_editor_code", textarea.value);
  });

  runCode(textarea.value, output);
}

function runCode(code, output){
  const errors = detectCommonErrors(code);
  if (errors.length){
    output.innerHTML = `<pre style="color:#ef8b8b">⚠️ أخطاء محتملة:\n${errors.map(e => "- " + e).join("\n")}</pre>`;
    return;
  }

  const lines = extractPrintStatements(code);
  if (!lines.length){
    output.innerHTML = `<pre style="color:#9aa2b5">لم يتم العثور على أي System.out.println أو print لمحاكاته.
جرّب كتابة سطر مثل:
System.out.println("مرحباً بالجزائر");</pre>`;
    return;
  }

  let result = "";
  for (const stmt of lines){
    const evaluated = evaluatePrintArg(stmt.arg);
    result += evaluated + (stmt.newline ? "\n" : "");
  }
  output.innerHTML = `<pre>${result.replace(/</g,"&lt;")}</pre>
    <p style="font-size:.78rem;color:var(--paper-dim);margin-top:10px">* محاكاة تقريبية لمخرجات الطباعة فقط، وليست تنفيذاً حقيقياً لكامل منطق البرنامج.</p>`;
}

/* كشف أخطاء شائعة جداً عند المبتدئين */
function detectCommonErrors(code){
  const errors = [];
  const openBraces = (code.match(/{/g) || []).length;
  const closeBraces = (code.match(/}/g) || []).length;
  if (openBraces !== closeBraces){
    errors.push(`الأقواس المعقوفة غير متوازنة: ${openBraces} فتح مقابل ${closeBraces} غلق.`);
  }
  if (!/class\s+\w+/.test(code)){
    errors.push("لا يوجد تعريف class في الكود. كل برنامج Java يحتاج كلاساً واحداً على الأقل.");
  }
  if (!/public\s+static\s+void\s+main/.test(code)){
    errors.push("لم يتم العثور على الدالة الرئيسية public static void main(String[] args).");
  }
  const codeLines = code.split("\n").map(l => l.trim()).filter(l =>
    l && !l.startsWith("//") && !l.endsWith("{") && !l.endsWith("}") && !l.startsWith("}") && !l.startsWith("@"));
  codeLines.forEach(l => {
    if (!l.endsWith(";") && !l.startsWith("import") && !/^(if|else|for|while|do|switch|class|public|private|try|catch|finally)\b/.test(l)){
      // احتمال نسيان الفاصلة المنقوطة (تقدير تقريبي فقط)
    }
  });
  return errors;
}

/* استخراج جمل System.out.println/print */
function extractPrintStatements(code){
  const regex = /System\.out\.(println|print)\((.*?)\);/g;
  const results = [];
  let match;
  while ((match = regex.exec(code)) !== null){
    results.push({ newline: match[1] === "println", arg: match[2] });
  }
  return results;
}

/* تقييم آمن جداً لتعابير الطباعة البسيطة (نصوص + أرقام + جمع) */
function evaluatePrintArg(arg){
  try {
    const safe = /^[\s\d"'+.\u0600-\u06FF\u0621-\u064Aa-zA-Z0-9,()_ء-ي-]*$/.test(arg);
    if (!safe) return "[تعبير غير مدعوم في المحاكاة]";
    // eslint-disable-next-line no-new-func
    const fn = new Function(`return (${arg});`);
    return String(fn());
  } catch(e){
    return "[تعذّر تقييم هذا التعبير في المحاكاة]";
  }
}

document.addEventListener("DOMContentLoaded", initEditor);
