/* =========================================================
   المنطق العام المشترك بين كل الصفحات
   ========================================================= */

const STORAGE_KEYS = {
  theme: "java20_theme",
  progress: "java20_progress",     // { [lessonId]: true }
  favorites: "java20_favorites",   // [lessonId, ...]
};

/* ---------- الوضع الليلي / النهاري ---------- */
function initTheme(){
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  if (saved === "light") document.body.classList.add("light");
  const btn = document.getElementById("themeToggle");
  if (btn){
    btn.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
    btn.addEventListener("click", () => {
      document.body.classList.toggle("light");
      const isLight = document.body.classList.contains("light");
      localStorage.setItem(STORAGE_KEYS.theme, isLight ? "light" : "dark");
      btn.textContent = isLight ? "🌙" : "☀️";
    });
  }
}

/* ---------- التقدّم ---------- */
function getProgress(){
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.progress)) || {}; }
  catch(e){ return {}; }
}
function markLessonDone(id){
  const p = getProgress();
  p[id] = true;
  localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(p));
}
function isLessonDone(id){ return !!getProgress()[id]; }
function progressPercent(){
  const total = Math.min(CURRENT_LESSON, LESSONS_DATA.length);
  const done = Object.keys(getProgress()).filter(id => Number(id) <= total).length;
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

/* ---------- المفضلة ---------- */
function getFavorites(){
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites)) || []; }
  catch(e){ return []; }
}
function toggleFavorite(id){
  let favs = getFavorites();
  if (favs.includes(id)) favs = favs.filter(x => x !== id);
  else favs.push(id);
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favs));
  return favs.includes(id);
}

/* ---------- تنبيه صغير (Toast) ---------- */
let toastTimer = null;
function showToast(msg){
  let toast = document.querySelector(".toast");
  if (!toast){
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- نسخ كود بضغطة واحدة ---------- */
function copyText(text){
  navigator.clipboard.writeText(text).then(() => showToast("تم نسخ الكود ✅"))
    .catch(() => showToast("تعذّر النسخ، حاول يدوياً"));
}

/* ---------- تلوين بسيط للأكواد (Syntax Highlighting) ---------- */
const JAVA_KEYWORDS = ["public","private","protected","static","void","class","new","return","if","else","for","while","do",
  "import","extends","implements","try","catch","finally","throws","this","super","boolean","break","continue","switch","case","default","final"];
const JAVA_TYPES = ["int","double","float","long","short","byte","char","String","boolean","ArrayList","HashMap","Scanner","FileWriter","File"];

function highlightJava(code){
  let escaped = code.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  // تعليقات
  escaped = escaped.replace(/(\/\/.*)$/gm, '<span class="tok-com">$1</span>');
  // نصوص بين علامتي اقتباس
  escaped = escaped.replace(/(&quot;|")([^"]*)("|&quot;)/g, (m) => `<span class="tok-str">${m}</span>`);
  escaped = escaped.replace(/"([^"]*)"/g, '<span class="tok-str">"$1"</span>');
  // أرقام
  escaped = escaped.replace(/\b(\d+(\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
  // كلمات مفتاحية
  const kwPattern = new RegExp('\\b(' + JAVA_KEYWORDS.join('|') + ')\\b', 'g');
  escaped = escaped.replace(kwPattern, '<span class="tok-kw">$1</span>');
  const typePattern = new RegExp('\\b(' + JAVA_TYPES.join('|') + ')\\b', 'g');
  escaped = escaped.replace(typePattern, '<span class="tok-type">$1</span>');
  return escaped;
}

/* ---------- بناء بلوك كود جاهز ---------- */
function renderCodeBlock(title, code){
  const id = "code_" + Math.random().toString(36).slice(2, 9);
  return `
    <div class="code-block">
      <div class="code-head">
        <span>${title}</span>
        <button class="copy-btn" onclick="copyText(document.getElementById('${id}').innerText)">نسخ الكود 📋</button>
      </div>
      <pre id="${id}">${highlightJava(code)}</pre>
    </div>`;
}

document.addEventListener("DOMContentLoaded", initTheme);
