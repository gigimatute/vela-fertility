import { useState, useReducer, useEffect } from "react";
import medicationsData from "./medications.json";

const FONT_LINK = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');`;

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const T = {
  bgBase:    "#FFF8FE",
  bgSurface: "#FFFFFF",
  bgMuted:   "#FDF0FB",
  bgSubtle:  "#F9E4F7",
  primary:   "#A855F7",
  primaryDk: "#7E22CE",
  primaryLt: "#F3E8FF",
  rose:      "#EC4899",
  roseLt:    "#FCE7F3",
  gold:      "#D97706",
  goldLt:    "#FEF3C7",
  textHd:    "#2D1B4E",
  textBody:  "#5B3F7A",
  textMuted: "#A78BCA",
  textGray:  "#9CA3AF",
  white:     "#FFFFFF",
  success:   "#059669",
};

const F = {
  family: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  h1:   { fontSize: 28, fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.02em" },
  h2:   { fontSize: 20, fontWeight: 700, lineHeight: 1.2,  letterSpacing: "-0.01em" },
  h3:   { fontSize: 16, fontWeight: 600, lineHeight: 1.3 },
  body: { fontSize: 14, fontWeight: 400, lineHeight: 1.65 },
  sm:   { fontSize: 12, fontWeight: 400, lineHeight: 1.5 },
  label:{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" },
};

const S = {
  card: {
    background: T.bgSurface,
    borderRadius: 20,
    padding: "20px",
    marginBottom: 12,
    boxShadow: "0 1px 3px rgba(168,85,247,0.06), 0 4px 16px rgba(168,85,247,0.05)",
    border: `1px solid rgba(216,180,254,0.3)`,
  },
  input: {
    width: "100%",
    background: T.bgMuted,
    border: `1.5px solid ${T.primaryLt}`,
    borderRadius: 12,
    padding: "12px 14px",
    fontSize: 15,
    fontFamily: "'Inter', sans-serif",
    color: T.textHd,
    outline: "none",
    boxSizing: "border-box",
  },
  select: {
    width: "100%",
    background: T.bgMuted,
    border: `1.5px solid ${T.primaryLt}`,
    borderRadius: 12,
    padding: "12px 14px",
    fontSize: 15,
    fontFamily: "'Inter', sans-serif",
    color: T.textHd,
    outline: "none",
    appearance: "none",
  },
  btnPrimary: {
    width: "100%",
    background: `linear-gradient(135deg, ${T.primary} 0%, ${T.primaryDk} 100%)`,
    color: T.white,
    border: "none",
    borderRadius: 14,
    padding: "15px 24px",
    fontSize: 15,
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(168,85,247,0.35)",
    transition: "all 0.2s",
  },
  btnGold: {
    width: "100%",
    background: `linear-gradient(135deg, ${T.gold} 0%, #B45309 100%)`,
    color: T.white,
    border: "none",
    borderRadius: 14,
    padding: "15px 24px",
    fontSize: 15,
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(217,119,6,0.3)",
    transition: "all 0.2s",
  },
  btnSecondary: (active = false) => ({
    background: active ? T.primaryLt : T.bgMuted,
    color: active ? T.primary : T.textBody,
    border: `1.5px solid ${active ? T.primary : "transparent"}`,
    borderRadius: 22,
    padding: "8px 14px",
    fontSize: 13,
    fontFamily: "'Inter', sans-serif",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.18s",
  }),
};

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const i18n = {
  en: {
    appName: "Vela Fertility",
    tagline: "Your daily companion through fertility treatment",
    disclaimer: "Companion, not a doctor. Vela provides information and emotional support. It never diagnoses, prescribes, or replaces your care team.",
    today: "Today",
    symptoms: "Symptoms",
    learn: "Learn",
    profile: "Profile",
    goodMorning: "Good morning",
    goodAfternoon: "Good afternoon",
    goodEvening: "Good evening",
    howFeeling: "How are you feeling today?",
    howFeelingSubtitle: "Tell me what you're experiencing. I'll let you know if it's common for your cycle day.",
    isNormal: "Is this normal? 🔍",
    companionSays: "Your companion says",
    thinking: "Your companion is thinking…",
    todayMeds: "Today's Medications",
    recentCheckins: "Recent Check-ins",
    logSymptom: "Log & get insight",
    analyzingSymptom: "Analyzing your symptom…",
    askCompanion: "Ask your companion",
    premiumTitle: "Premium Companion",
    premiumSub: "Get direct access to your medical companion",
    premiumFeatures: [
      "Direct messaging with your medical companion",
      "Personalized daily guidance for your protocol",
      "Priority responses within 24 hours",
      "Exclusive content for each treatment phase",
      "Unlimited symptom consultations",
    ],
    premiumBtn: "Start $19.99/month",
    premiumNote: "Cancel anytime. Billed monthly.",
    freeLabel: "Free",
    premiumLabel: "Premium",
    selectLanguage: "Choose your language",
    continue: "Continue →",
    startJourney: "Start my journey 🌸",
    treatmentType: "Treatment type",
    clinicName: "Clinic name (optional)",
    cycleDay: "Current cycle / protocol day",
    yourName: "What should we call you?",
    age: "Age",
    medications: "Current medications (one per line)",
    priorities: "What matters most to you",
    priorityOptions: [
      "Daily symptom support",
      "Anxiety & emotions",
      "Medication reminders",
      "What to expect each day",
      "Late-night reassurance",
      "Protocol guidance",
    ],
    treatmentOptions: [
      "IVF / In Vitro Fertilization",
      "Egg Freezing",
      "Egg Donation (Donor)",
      "Egg Donation (Recipient)",
      "IUI",
      "Trying to Conceive",
    ],
    symptomDay: (day) => `Day ${day} of your protocol`,
    emergency: "🚨 Not for emergencies. Call 911 or go to your nearest ER for medical emergencies.",
    commonSymptoms: ["Bloating","Pelvic pain","Headache","Nausea","Fatigue","Mood changes","Breast tenderness","Spotting"],
    severity: "Severity",
    symptomHistory: "Symptom History",
    noSymptoms: "No symptoms logged yet",
    noSymptomsSubtitle: "Your symptom history will appear here.",
    learnTitle: "Learn",
    learnSubtitle: "Evidence-based information for your treatment journey",
    aboutMe: "About your companion",
    aboutMeText: "I am a foreign-trained physician with firsthand experience in egg donation — I lived this process myself. I created Vela to be the companion I needed during my own treatment: someone available at 11pm when you're scared, bloated, and don't want to bother the nurse.",
    protocolDay: "Protocol Day",
    symptomsLogged: "Symptoms Logged",
    checkIns: "Check-ins",
    resetApp: "Reset app",
    save: "Save changes",
    edit: "Edit",
    cancel: "Cancel",
    myPriorities: "My Priorities",
    treatmentDetails: "Treatment Details",
    legalNote: "🛡️ Vela Fertility is an informational and emotional support tool only. It does not provide medical advice, diagnoses, or treatment recommendations. Always follow your healthcare provider's guidance.",
  },
  es: {
    appName: "Vela Fertilidad",
    tagline: "Tu compañera diaria durante el tratamiento de fertilidad",
    disclaimer: "Acompañamiento, no medicina. Vela ofrece información y apoyo emocional. No diagnostica, prescribe, ni reemplaza a tu equipo médico.",
    today: "Hoy",
    symptoms: "Síntomas",
    learn: "Aprender",
    profile: "Perfil",
    goodMorning: "Buenos días",
    goodAfternoon: "Buenas tardes",
    goodEvening: "Buenas noches",
    howFeeling: "¿Cómo te sientes hoy?",
    howFeelingSubtitle: "Cuéntame qué notas. Te diré si es común para tu día de ciclo.",
    isNormal: "¿Es esto normal? 🔍",
    companionSays: "Tu companion dice",
    thinking: "Tu companion está pensando…",
    todayMeds: "Medicación de hoy",
    recentCheckins: "Consultas recientes",
    logSymptom: "Registrar y obtener orientación",
    analyzingSymptom: "Analizando tu síntoma…",
    askCompanion: "Pregunta a tu companion",
    premiumTitle: "Companion Premium",
    premiumSub: "Acceso directo a tu companion médica",
    premiumFeatures: [
      "Mensajes directos con tu companion médica",
      "Orientación diaria personalizada para tu protocolo",
      "Respuestas prioritarias en 24 horas",
      "Contenido exclusivo para cada fase del tratamiento",
      "Consultas de síntomas ilimitadas",
    ],
    premiumBtn: "Comenzar por $19.99/mes",
    premiumNote: "Cancela cuando quieras. Facturación mensual.",
    freeLabel: "Gratis",
    premiumLabel: "Premium",
    selectLanguage: "Elige tu idioma",
    continue: "Continuar →",
    startJourney: "Comenzar mi viaje 🌸",
    treatmentType: "Tipo de tratamiento",
    clinicName: "Nombre de la clínica (opcional)",
    cycleDay: "Día actual de ciclo / protocolo",
    yourName: "¿Cómo te llamamos?",
    age: "Edad",
    medications: "Medicamentos actuales (uno por línea)",
    priorities: "Qué más te importa",
    priorityOptions: [
      "Apoyo diario de síntomas",
      "Ansiedad y emociones",
      "Recordatorios de medicación",
      "Qué esperar cada día",
      "Apoyo nocturno",
      "Orientación del protocolo",
    ],
    treatmentOptions: [
      "FIV / Fertilización in Vitro",
      "Congelación de óvulos",
      "Donación de óvulos (Donante)",
      "Donación de óvulos (Receptora)",
      "IUI",
      "Buscando concebir",
    ],
    symptomDay: (day) => `Día ${day} de tu protocolo`,
    emergency: "🚨 No es para emergencias. Llama al 911 o ve a urgencias ante cualquier emergencia médica.",
    commonSymptoms: ["Inflamación","Dolor pélvico","Dolor de cabeza","Náuseas","Fatiga","Cambios de humor","Sensibilidad mamaria","Sangrado leve"],
    severity: "Intensidad",
    symptomHistory: "Historial de síntomas",
    noSymptoms: "Sin síntomas registrados",
    noSymptomsSubtitle: "Tu historial de síntomas aparecerá aquí.",
    learnTitle: "Aprende",
    learnSubtitle: "Información basada en evidencia para tu tratamiento",
    aboutMe: "Sobre tu companion",
    aboutMeText: "Soy médico con experiencia vivida en donación de óvulos — yo misma viví este proceso. Creé Vela para ser la companion que necesité durante mi propio tratamiento: alguien disponible a las 11pm cuando tienes miedo, estás inflamada y no quieres molestar a la enfermera.",
    protocolDay: "Día de protocolo",
    symptomsLogged: "Síntomas registrados",
    checkIns: "Consultas",
    resetApp: "Reiniciar app",
    save: "Guardar cambios",
    edit: "Editar",
    cancel: "Cancelar",
    myPriorities: "Mis prioridades",
    treatmentDetails: "Detalles del tratamiento",
    legalNote: "🛡️ Vela Fertilidad es una herramienta de información y apoyo emocional únicamente. No proporciona consejos médicos, diagnósticos ni recomendaciones de tratamiento. Sigue siempre las indicaciones de tu equipo médico.",
  }
};

// ─── SYMPTOM RESPONSES ────────────────────────────────────────────────────────
const RESPONSES = {
  en: {
    bloating: (day) => `Bloating around Day ${day} is one of the most commonly reported experiences during fertility treatment — you are definitely not alone.\n\nAs your follicles grow, your ovaries increase in size, which creates that full, uncomfortable feeling in your lower abdomen. This is actually a sign your body is responding to the medications.\n\nStay well hydrated, eat smaller meals, and avoid carbonated drinks. Gentle walking can help.\n\nIf bloating becomes severe or you notice significant weight gain (more than 2–3 lbs in a day), contact your clinic right away. Otherwise, rest and hydration are your best friends right now. 💜`,
    headache: (day) => `Headaches are very frequently reported around Day ${day} and are usually related to hormonal fluctuations from your medications.\n\nThe most common causes are hormonal changes, dehydration, and altered sleep patterns. Make sure you're drinking plenty of water — at least 8–10 glasses a day.\n\nA cool compress on your forehead and resting in a quiet room can help. If the headache is severe, sudden, or different from what you normally experience, contact your clinic. 💜`,
    fatigue: (day) => `Feeling tired around Day ${day} is completely normal and very commonly reported.\n\nYour body is doing incredible work right now — producing multiple follicles takes real energy. Rest is not laziness; it's part of the treatment.\n\nPrioritize sleep, eat protein-rich foods, and be gentle with yourself. This fatigue is temporary. 💜`,
    mood: (day) => `What you're feeling emotionally is 100% valid and incredibly common during fertility treatments. The hormonal changes from your medications directly affect your brain chemistry.\n\nAround Day ${day}, many women report heightened emotions, mood swings, and anxiety. The uncertainty of the process adds another layer.\n\nBe compassionate with yourself. Gentle movement, breathing exercises, and connecting with supportive people can help. You are not alone. 💜`,
    pain: (day) => `Pelvic discomfort and mild cramping around Day ${day} is commonly reported as follicles grow and the ovaries enlarge.\n\nAvoid strenuous exercise and heavy lifting — your ovaries are enlarged and need extra care.\n\nIf you experience sharp, sudden, severe pain — especially one-sided — contact your clinic immediately. Mild discomfort is normal; severe pain is not. 💜`,
    nausea: (day) => `Nausea around Day ${day} is reported by many women and is usually a direct response to the hormonal medications.\n\nEating small, frequent meals rather than large ones can help. Bland foods like crackers or toast are easier to tolerate. Ginger tea is often helpful.\n\nIf nausea is severe or you're unable to keep fluids down, contact your clinic. 💜`,
    default: (day) => `Thank you for sharing how you're feeling. The symptoms you're describing around Day ${day} are likely related to your medications and your body's response to treatment.\n\nStay well hydrated, rest when you need to, and observe whether symptoms improve, stay the same, or worsen.\n\nFor anything that feels severe or concerning, your clinic is always your first call. You're doing great. 💜`,
  },
  es: {
    bloating: (day) => `La inflamación alrededor del día ${day} es una de las experiencias más frecuentemente reportadas durante el tratamiento de fertilidad — definitivamente no estás sola.\n\nA medida que crecen tus folículos, tus ovarios aumentan de tamaño, lo que crea esa sensación de plenitud e incomodidad en tu abdomen inferior. Es una señal de que tu cuerpo está respondiendo a los medicamentos.\n\nMantente bien hidratada, come porciones pequeñas y evita las bebidas carbonatadas. Caminar suavemente puede ayudar.\n\nSi la inflamación se vuelve severa o notas aumento significativo de peso (más de 1 kg en un día), contacta a tu clínica de inmediato. 💜`,
    headache: (day) => `Los dolores de cabeza son muy frecuentes alrededor del día ${day} y generalmente están relacionados con las fluctuaciones hormonales de tus medicamentos.\n\nLas causas más comunes son cambios hormonales, deshidratación y alteraciones del sueño. Asegúrate de beber suficiente agua — al menos 8–10 vasos al día.\n\nUna compresa fría en la frente y descansar en un lugar tranquilo puede ayudar. Si el dolor es severo o diferente a lo habitual, contacta a tu clínica. 💜`,
    fatigue: (day) => `Sentirse cansada alrededor del día ${day} es completamente normal y muy frecuentemente reportado.\n\nTu cuerpo está haciendo un trabajo increíble ahora mismo — producir múltiples folículos requiere mucha energía. El descanso no es pereza; es parte del tratamiento.\n\nPrioriza el sueño, come alimentos ricos en proteínas y sé amable contigo misma. Esta fatiga es temporal. 💜`,
    mood: (day) => `Lo que sientes emocionalmente es 100% válido y muy común durante los tratamientos de fertilidad. Los cambios hormonales de tus medicamentos afectan directamente tu química cerebral.\n\nAlrededor del día ${day}, muchas mujeres reportan emociones intensas, cambios de humor y ansiedad. La incertidumbre del proceso añade otra capa.\n\nSé compasiva contigo misma. El movimiento suave, los ejercicios de respiración y conectar con personas de apoyo pueden ayudar. No estás sola. 💜`,
    pain: (day) => `Las molestias pélvicas y los calambres leves alrededor del día ${day} son frecuentes a medida que crecen los folículos y los ovarios se agrandan.\n\nEvita el ejercicio intenso y levantar objetos pesados — tus ovarios están agrandados y necesitan cuidado extra.\n\nSi experimentas dolor agudo, repentino y severo — especialmente en un solo lado — contacta a tu clínica de inmediato. 💜`,
    nausea: (day) => `Las náuseas alrededor del día ${day} son reportadas por muchas mujeres y generalmente son una respuesta directa a los medicamentos hormonales.\n\nComer porciones pequeñas y frecuentes en lugar de comidas grandes puede ayudar. Los alimentos blandos como galletas o tostadas son más fáciles de tolerar. El té de jengibre suele ser útil.\n\nSi las náuseas son severas o no puedes retener líquidos, contacta a tu clínica. 💜`,
    default: (day) => `Gracias por compartir cómo te sientes. Los síntomas que describes alrededor del día ${day} probablemente están relacionados con tus medicamentos y la respuesta de tu cuerpo al tratamiento.\n\nMantente bien hidratada, descansa cuando lo necesites y observa si los síntomas mejoran, se mantienen o empeoran.\n\nPara cualquier cosa que se sienta severa o preocupante, tu clínica es siempre tu primera llamada. Lo estás haciendo muy bien. 💜`,
  }
};

function getResponse(text, lang, day) {
  const lower = text.toLowerCase();
  const r = RESPONSES[lang] || RESPONSES.en;
  if (["bloat","inflam","swoll","full","abdomen","belly","inflamac","hinchad"].some(k => lower.includes(k))) return r.bloating(day);
  if (["headache","migraine","head","cefalea","cabeza","jaqueca"].some(k => lower.includes(k))) return r.headache(day);
  if (["tired","fatigue","exhaust","energy","cansad","fatiga","agotad"].some(k => lower.includes(k))) return r.fatigue(day);
  if (["mood","anxious","anxiety","cry","sad","emotion","ánimo","ansiedad","llorar","triste"].some(k => lower.includes(k))) return r.mood(day);
  if (["pain","cramp","pelvic","pressure","dolor","cólico","pélvic"].some(k => lower.includes(k))) return r.pain(day);
  if (["nausea","sick","vomit","queasy","náuseas","vómito","mareada"].some(k => lower.includes(k))) return r.nausea(day);
  return r.default(day);
}

function simular(ms = 1200) { return new Promise(r => setTimeout(r, ms)); }

// ─── STORAGE ──────────────────────────────────────────────────────────────────
function lsGet(key) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; } }
function lsSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }
function lsClear(key) { try { localStorage.removeItem(key); } catch {} }

// ─── STATE ────────────────────────────────────────────────────────────────────
const init = { profile: null, symptoms: [], checkIns: [], lang: null };
function reducer(s, a) {
  switch (a.type) {
    case "LOAD":         return { ...s, ...a.payload };
    case "SET_LANG":     return { ...s, lang: a.payload };
    case "SET_PROFILE":  return { ...s, profile: a.payload };
    case "ADD_CHECKIN":  return { ...s, checkIns: [a.payload, ...s.checkIns] };
    case "ADD_SYMPTOM":  return { ...s, symptoms: [a.payload, ...s.symptoms] };
    default:             return s;
  }
}

// ─── SMALL COMPONENTS ─────────────────────────────────────────────────────────
function Disclaimer({ t }) {
  return (
    <div style={{ background: T.primaryLt, border: `1px solid ${T.primary}22`, borderRadius: 12, padding: "10px 14px", marginBottom: 14, display: "flex", gap: 10, alignItems: "flex-start" }}>
      <span style={{ fontSize: 16, flexShrink: 0 }}>🛡️</span>
      <p style={{ ...F.sm, fontFamily: F.family, color: T.primaryDk, margin: 0, lineHeight: 1.5 }}>{t.disclaimer}</p>
    </div>
  );
}

function LoadingDots({ text }) {
  return (
    <div style={{ textAlign: "center", padding: "28px 0" }}>
      <style>{`@keyframes db{0%,80%,100%{transform:scale(0.6);opacity:0.3}40%{transform:scale(1);opacity:1}}`}</style>
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 12 }}>
        {[0,1,2].map(i => <div key={i} style={{ width: 9, height: 9, borderRadius: "50%", background: T.primary, animation: `db 1.3s ease-in-out ${i*0.16}s infinite` }}/>)}
      </div>
      <p style={{ ...F.sm, fontFamily: F.family, color: T.textGray, fontStyle: "italic" }}>{text}</p>
    </div>
  );
}

function Tag({ label, color = T.primaryLt, text = T.primary }) {
  return <span style={{ background: color, color: text, borderRadius: 20, padding: "4px 11px", ...F.sm, fontFamily: F.family, fontWeight: 600, display: "inline-block" }}>{label}</span>;
}

function CycleArc({ day, total = 14 }) {
  const pct = Math.min(day / total, 1);
  const R = 52, cx = 70, cy = 68;
  const x2 = cx + R * Math.cos(Math.PI + Math.PI * pct);
  const y2 = cy + R * Math.sin(Math.PI + Math.PI * pct);
  const largeArc = pct > 0.5 ? 1 : 0;
  return (
    <svg width={140} height={76} viewBox="0 0 140 76" style={{ overflow: "visible" }}>
      <defs><linearGradient id="ag2" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor={T.rose}/><stop offset="100%" stopColor={T.primary}/></linearGradient></defs>
      <path d={`M 18 68 A ${R} ${R} 0 0 1 122 68`} fill="none" stroke={T.primaryLt} strokeWidth={9} strokeLinecap="round"/>
      {pct > 0 && <path d={`M 18 68 A ${R} ${R} 0 ${largeArc} 1 ${x2} ${y2}`} fill="none" stroke="url(#ag2)" strokeWidth={9} strokeLinecap="round"/>}
      <text x={cx} y={54} textAnchor="middle" fill={T.textHd} fontSize={24} fontWeight={800} fontFamily={F.family}>{day}</text>
      <text x={cx} y={70} textAnchor="middle" fill={T.textMuted} fontSize={10} fontWeight={600} fontFamily={F.family} letterSpacing="0.08em">{pct > 0 ? "DAY" : ""}</text>
    </svg>
  );
}

function TabBar({ active, onChange, t }) {
  const tabs = [
    { id:"today",    icon:"🌸", label: t.today    },
    { id:"symptoms", icon:"📊", label: t.symptoms },
    { id:"learn",    icon:"📖", label: t.learn    },
    { id:"profile",  icon:"👤", label: t.profile  },
  ];
  return (
    <nav style={{ position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:480, background:T.bgSurface, borderTop:`1px solid ${T.primaryLt}`, display:"flex", zIndex:200, boxShadow:"0 -4px 24px rgba(168,85,247,0.08)" }}>
      {tabs.map(tab => {
        const on = active === tab.id;
        return (
          <button key={tab.id} onClick={() => onChange(tab.id)} style={{ flex:1, border:"none", background:"transparent", padding:"11px 0 13px", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3, position:"relative" }}>
            {on && <div style={{ position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", width:32, height:3, borderRadius:"0 0 3px 3px", background:`linear-gradient(90deg, ${T.rose}, ${T.primary})` }}/>}
            <span style={{ fontSize:19 }}>{tab.icon}</span>
            <span style={{ ...F.sm, fontFamily:F.family, fontWeight: on ? 700 : 400, color: on ? T.primary : T.textGray }}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

// ─── LANGUAGE SELECTOR ────────────────────────────────────────────────────────
function LanguageSelect({ onSelect }) {
  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(160deg, #F9E4F7 0%, #FFF8FE 60%)`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"0 32px", fontFamily:F.family }}>
      <style>{FONT_LINK}</style>
      <div style={{ width:80, height:80, borderRadius:28, background:`linear-gradient(135deg, ${T.rose}, ${T.primary})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:40, marginBottom:24, boxShadow:"0 8px 32px rgba(168,85,247,0.3)" }}>🌸</div>
      <h1 style={{ ...F.h1, fontFamily:F.family, color:T.textHd, marginBottom:8, textAlign:"center" }}>Vela Fertility</h1>
      <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, marginBottom:8, textAlign:"center" }}>Choose your language / Elige tu idioma</p>
      <p style={{ ...F.sm, fontFamily:F.family, color:T.textMuted, marginBottom:40, textAlign:"center", fontStyle:"italic" }}>Light for every step of your journey · Luz en cada paso de tu camino</p>
      <div style={{ display:"flex", flexDirection:"column", gap:14, width:"100%", maxWidth:300 }}>
        <button onClick={() => onSelect("en")} style={{ ...S.btnPrimary, display:"flex", alignItems:"center", justifyContent:"center", gap:12 }}>
          <span style={{ fontSize:24 }}>🇺🇸</span> English
        </button>
        <button onClick={() => onSelect("es")} style={{ ...S.btnPrimary, background:`linear-gradient(135deg, ${T.rose}, #BE185D)` , display:"flex", alignItems:"center", justifyContent:"center", gap:12 }}>
          <span style={{ fontSize:24 }}>🇪🇸</span> Español
        </button>
      </div>
    </div>
  );
}

// ─── ONBOARDING ───────────────────────────────────────────────────────────────
function Onboarding({ t, lang, onComplete }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const [selected, setSelected] = useState([]);

  const steps = [
    {
      title: lang === "en" ? "Your treatment" : "Tu tratamiento",
      sub: lang === "en" ? "So Vela knows your journey" : "Para que Vela conozca tu proceso",
      fields: [
        { key:"treatmentType", label:t.treatmentType, type:"select", opts:t.treatmentOptions },
        { key:"clinicName",    label:t.clinicName,    type:"text",   ph: lang === "en" ? "e.g. CCRM Fertility" : "ej. IVI Madrid" },
        { key:"cycleDay",      label:t.cycleDay,      type:"number", ph: lang === "en" ? "e.g. 7" : "ej. 7" },
      ]
    },
    {
      title: lang === "en" ? "About you" : "Sobre ti",
      sub: lang === "en" ? "Every body is different" : "Cada cuerpo es diferente",
      fields: [
        { key:"name", label:t.yourName, type:"text",   ph: lang === "en" ? "Your first name" : "Tu nombre" },
        { key:"age",  label:t.age,      type:"number", ph: lang === "en" ? "e.g. 28" : "ej. 28" },
      ]
    },
    {
      title: lang === "en" ? "Your medications" : "Tus medicamentos",
      sub: lang === "en" ? "Current medications, one per line" : "Medicamentos actuales, uno por línea",
      fields: [
        { key:"medicationList", label:t.medications, type:"textarea",
          ph: lang === "en" ? "Menopur 150 IU\nGonal-F 225 IU\nGanirelix 0.25mg" : "Menopur 150 UI\nGonal-F 225 UI\nGanirelix 0.25mg" },
      ]
    },
    {
      title: t.priorities,
      sub: lang === "en" ? "Vela will focus on these for you" : "Vela se enfocará en estas para ti",
      multi: true,
    }
  ];

  const cur = steps[step];
  const progress = ((step + 1) / steps.length) * 100;

  function field(key, val) { setData(p => ({ ...p, [key]: val })); }
  function next() {
    if (step < steps.length - 1) { setStep(s => s + 1); return; }
    onComplete({
      ...data, lang, concerns: selected,
      medications: (data.medicationList||"").split("\n").filter(Boolean).map(m => ({ name: m.trim() })),
      cycleDay: parseInt(data.cycleDay) || 1,
      createdAt: new Date().toISOString(),
    });
  }

  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(160deg, #F9E4F7 0%, #FFF8FE 55%)`, padding:"0 20px 48px", fontFamily:F.family }}>
      <style>{FONT_LINK}</style>
      <div style={{ paddingTop:64, paddingBottom:36, textAlign:"center" }}>
        <div style={{ width:72, height:72, borderRadius:24, background:`linear-gradient(135deg, ${T.rose}, ${T.primary})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px", boxShadow:"0 8px 24px rgba(168,85,247,0.3)", fontSize:34 }}>🌸</div>
        <h1 style={{ ...F.h1, fontFamily:F.family, color:T.textHd, margin:"0 0 4px" }}>{t.appName}</h1>
        <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, margin:0 }}>{t.tagline}</p>
      </div>
      <div style={{ height:4, background:T.primaryLt, borderRadius:4, marginBottom:28 }}>
        <div style={{ height:4, borderRadius:4, width:`${progress}%`, background:`linear-gradient(90deg, ${T.rose}, ${T.primary})`, transition:"width 0.4s" }}/>
      </div>
      <div style={S.card}>
        <p style={{ ...F.label, fontFamily:F.family, color:T.textGray, marginBottom:6 }}>{lang === "en" ? `Step ${step+1} of ${steps.length}` : `Paso ${step+1} de ${steps.length}`}</p>
        <h2 style={{ ...F.h2, fontFamily:F.family, color:T.textHd, margin:"0 0 4px" }}>{cur.title}</h2>
        <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, margin:"0 0 22px" }}>{cur.sub}</p>
        {cur.fields && cur.fields.map(f => (
          <div key={f.key} style={{ marginBottom:16 }}>
            <label style={{ ...F.label, fontFamily:F.family, color:T.textGray, display:"block", marginBottom:6 }}>{f.label}</label>
            {f.type==="select"
              ? <select style={S.select} value={data[f.key]||""} onChange={e=>field(f.key,e.target.value)}><option value="">{lang==="en"?"Select…":"Selecciona…"}</option>{f.opts.map(o=><option key={o}>{o}</option>)}</select>
              : f.type==="textarea"
              ? <textarea style={{...S.input,height:108,resize:"none"}} placeholder={f.ph} value={data[f.key]||""} onChange={e=>field(f.key,e.target.value)}/>
              : <input style={S.input} type={f.type} placeholder={f.ph} value={data[f.key]||""} onChange={e=>field(f.key,e.target.value)}/>
            }
          </div>
        ))}
        {cur.multi && (
          <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {t.priorityOptions.map(o => (
              <button key={o} onClick={() => setSelected(p => p.includes(o) ? p.filter(x=>x!==o) : [...p,o])}
                style={{ ...S.btnSecondary(selected.includes(o)), padding:"10px 14px" }}>{o}</button>
            ))}
          </div>
        )}
      </div>
      <button style={S.btnPrimary} onClick={next}>{step < steps.length-1 ? t.continue : t.startJourney}</button>
      <p style={{ ...F.sm, fontFamily:F.family, color:T.textGray, textAlign:"center", marginTop:20, lineHeight:1.6 }}>
        🛡️ {lang === "en" ? "Vela is a support tool only, not a medical service." : "Vela es solo una herramienta de acompañamiento, no un servicio médico."}
      </p>
    </div>
  );
}

// ─── TODAY TAB ────────────────────────────────────────────────────────────────
function TodayTab({ state, dispatch, t }) {
  const { profile, checkIns } = state;
  const [mood, setMood] = useState(null);
  const [text, setText] = useState("");
  const [aiResp, setAiResp] = useState("");
  const [loading, setLoading] = useState(false);
  const lang = profile?.lang || "en";

  const moods = [
    { e:"😴", l: lang==="en"?"Exhausted":"Agotada"  },
    { e:"😟", l: lang==="en"?"Anxious":"Ansiosa"    },
    { e:"😐", l: lang==="en"?"Neutral":"Estable"    },
    { e:"🙂", l: lang==="en"?"Good":"Bien"          },
    { e:"😊", l: lang==="en"?"Great":"Muy bien"     },
  ];

  async function ask() {
    if (!text.trim()) return;
    setLoading(true); setAiResp("");
    await simular(1400);
    setAiResp(getResponse(text, lang, profile?.cycleDay||1));
    const entry = { date: new Date().toDateString(), mood: mood!==null?moods[mood].l:"—", text, ts: new Date().toISOString() };
    dispatch({ type:"ADD_CHECKIN", payload:entry });
    lsSet("vela:fertility:checkins", [entry, ...checkIns]);
    setLoading(false);
  }

  const hour = new Date().getHours();
  const greeting = hour < 12 ? t.goodMorning : hour < 18 ? t.goodAfternoon : t.goodEvening;
  const name = profile?.name?.split(" ")[0] || "";

  return (
    <div style={{ fontFamily:F.family }}>
      <style>{FONT_LINK}</style>
      <div style={{ background:`linear-gradient(145deg, #F9E4F7 0%, #F3E8FF 100%)`, padding:"56px 20px 28px", borderRadius:"0 0 32px 32px", marginBottom:18 }}>
        <p style={{ ...F.sm, fontFamily:F.family, color:T.textMuted, marginBottom:2 }}>
          {new Date().toLocaleDateString(lang==="en"?"en-US":"es-ES", { weekday:"long", month:"long", day:"numeric" })}
        </p>
        <h1 style={{ ...F.h1, fontFamily:F.family, color:T.textHd, marginBottom:20 }}>{greeting}{name?`, ${name}`:""} 🌸</h1>
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <CycleArc day={profile?.cycleDay||1}/>
          <div>
            <p style={{ ...F.h3, fontFamily:F.family, color:T.textHd, margin:"0 0 8px" }}>{profile?.treatmentType}</p>
            <Tag label={t.symptomDay(profile?.cycleDay||1)}/>
            {profile?.clinicName && <p style={{ ...F.sm, fontFamily:F.family, color:T.textMuted, margin:"6px 0 0" }}>📍 {profile.clinicName}</p>}
          </div>
        </div>
      </div>

      <div style={{ padding:"0 16px" }}>
        <Disclaimer t={t}/>
        <div style={S.card}>
          <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:8 }}>{lang==="en"?"Daily Check-in":"Check-in diario"}</p>
          <h2 style={{ ...F.h2, fontFamily:F.family, color:T.textHd, margin:"0 0 4px" }}>{t.howFeeling}</h2>
          <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, margin:"0 0 18px" }}>{t.howFeelingSubtitle}</p>
          <div style={{ display:"flex", gap:4, marginBottom:18 }}>
            {moods.map((m,i) => (
              <button key={i} onClick={() => setMood(i)} style={{ flex:1, border:mood===i?`2px solid ${T.primary}`:`2px solid transparent`, background:mood===i?T.primaryLt:T.bgMuted, borderRadius:14, padding:"10px 4px", cursor:"pointer", transition:"all 0.18s", display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <span style={{ fontSize:22 }}>{m.e}</span>
                <span style={{ ...F.sm, fontFamily:F.family, fontSize:9, color:mood===i?T.primary:T.textGray, fontWeight:600 }}>{m.l}</span>
              </button>
            ))}
          </div>
          <textarea style={{ ...S.input, height:96, resize:"none", marginBottom:14 }}
            placeholder={lang==="en" ? "e.g. I'm on Day 7 of Menopur and feel very bloated. Is this normal?" : "ej. Estoy en el día 7 de Menopur y me siento muy inflamada. ¿Es normal?"}
            value={text} onChange={e => setText(e.target.value)}/>
          {loading ? <LoadingDots text={t.thinking}/> : <button style={S.btnPrimary} onClick={ask}>{t.isNormal}</button>}
          {aiResp && (
            <div style={{ marginTop:18, background:T.bgMuted, borderRadius:16, padding:18, borderLeft:`4px solid ${T.primary}` }}>
              <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:10 }}>{t.companionSays}</p>
              <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, whiteSpace:"pre-wrap", margin:0 }}>{aiResp}</p>
            </div>
          )}
        </div>

        {profile?.medications?.length > 0 && (
          <div style={S.card}>
            <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:12 }}>{t.todayMeds}</p>
            {profile.medications.map((m,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"11px 0", borderBottom:i<profile.medications.length-1?`1px solid ${T.primaryLt}`:"none" }}>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:38, height:38, borderRadius:12, background:T.primaryLt, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>💊</div>
                  <p style={{ ...F.h3, fontFamily:F.family, color:T.textHd, margin:0 }}>{m.name}</p>
                </div>
                <Tag label={lang==="en"?"Pending":"Pendiente"} color={T.bgMuted} text={T.textGray}/>
              </div>
            ))}
          </div>
        )}

        {checkIns.length > 0 && (
          <div style={S.card}>
            <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:12 }}>{t.recentCheckins}</p>
            {checkIns.slice(0,3).map((c,i) => (
              <div key={i} style={{ padding:"10px 0", borderBottom:i<Math.min(checkIns.length,3)-1?`1px solid ${T.primaryLt}`:"none" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                  <p style={{ ...F.sm, fontFamily:F.family, color:T.textGray }}>{c.date}</p>
                  <Tag label={c.mood} color={T.roseLt} text={T.rose}/>
                </div>
                <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, fontSize:13, margin:0 }}>{c.text?.slice(0,90)}…</p>
              </div>
            ))}
          </div>
        )}

        <div style={{ background:"#FEF2F2", border:"1px solid #FECACA", borderRadius:14, padding:14, marginBottom:14 }}>
          <p style={{ ...F.sm, fontFamily:F.family, color:"#991B1B", margin:0, lineHeight:1.6 }}>{t.emergency}</p>
        </div>
        <div style={{ height:100 }}/>
      </div>
    </div>
  );
}

// ─── SYMPTOMS TAB ─────────────────────────────────────────────────────────────
function SymptomsTab({ state, dispatch, t }) {
  const { profile, symptoms } = state;
  const lang = profile?.lang || "en";
  const [symptom, setSymptom] = useState("");
  const [severity, setSeverity] = useState(3);
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState("");

  async function log() {
    if (!symptom) return;
    setLoading(true);
    const entry = { symptom, severity, date: new Date().toLocaleDateString(lang==="en"?"en-US":"es-ES"), ts: new Date().toISOString() };
    dispatch({ type:"ADD_SYMPTOM", payload:entry });
    lsSet("vela:fertility:symptoms", [entry, ...symptoms]);
    await simular(1200);
    setInsight(getResponse(symptom, lang, profile?.cycleDay||1));
    setLoading(false);
    setSymptom(""); setSeverity(3);
  }

  return (
    <div style={{ fontFamily:F.family }}>
      <style>{FONT_LINK}</style>
      <div style={{ background:`linear-gradient(145deg, #F9E4F7 0%, #F3E8FF 100%)`, padding:"56px 20px 24px", borderRadius:"0 0 32px 32px", marginBottom:18 }}>
        <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:6 }}>{lang==="en"?"Daily Tracker":"Registro diario"}</p>
        <h1 style={{ ...F.h1, fontFamily:F.family, color:T.textHd, margin:"0 0 4px" }}>{lang==="en"?"Symptom Log":"Registro de síntomas"}</h1>
        <p style={{ ...F.body, fontFamily:F.family, color:T.textBody }}>{lang==="en"?"Every data point helps understand your cycle.":"Cada dato ayuda a entender tu ciclo mejor."}</p>
      </div>
      <div style={{ padding:"0 16px" }}>
        <Disclaimer t={t}/>
        <div style={S.card}>
          <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:12 }}>{lang==="en"?"What are you noticing?":"¿Qué estás notando?"}</p>
          <div style={{ display:"flex", flexWrap:"wrap", gap:7, marginBottom:16 }}>
            {t.commonSymptoms.map(c => <button key={c} onClick={() => setSymptom(c)} style={S.btnSecondary(symptom===c)}>{c}</button>)}
          </div>
          <input style={{ ...S.input, marginBottom:18 }}
            placeholder={lang==="en"?"Or type your own symptom…":"O escribe tu propio síntoma…"}
            value={symptom} onChange={e => setSymptom(e.target.value)}/>
          <div style={{ marginBottom:18 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
              <p style={{ ...F.label, fontFamily:F.family, color:T.textGray, margin:0 }}>{t.severity}</p>
              <Tag label={`${severity} / 5`}/>
            </div>
            <input type="range" min={1} max={5} value={severity} onChange={e => setSeverity(Number(e.target.value))} style={{ width:"100%", accentColor:T.primary }}/>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:4 }}>
              {(lang==="en" ? ["Mild","","Moderate","","Severe"] : ["Leve","","Moderada","","Severa"]).map((l,i) => (
                <span key={i} style={{ ...F.sm, fontFamily:F.family, color:T.textGray, fontSize:10 }}>{l}</span>
              ))}
            </div>
          </div>
          {loading ? <LoadingDots text={t.analyzingSymptom}/> : <button style={S.btnPrimary} onClick={log}>{t.logSymptom}</button>}
          {insight && (
            <div style={{ marginTop:16, background:T.bgMuted, borderRadius:16, padding:16, borderLeft:`4px solid ${T.rose}` }}>
              <p style={{ ...F.label, fontFamily:F.family, color:T.rose, marginBottom:8 }}>{lang==="en"?"Insight":"Orientación"}</p>
              <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, whiteSpace:"pre-wrap", margin:0 }}>{insight}</p>
            </div>
          )}
        </div>
        {symptoms.length > 0 ? (
          <div style={S.card}>
            <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:14 }}>{t.symptomHistory}</p>
            {symptoms.slice(0,10).map((s,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 0", borderBottom:i<Math.min(symptoms.length,10)-1?`1px solid ${T.primaryLt}`:"none" }}>
                <div>
                  <p style={{ ...F.h3, fontFamily:F.family, color:T.textHd, margin:"0 0 2px" }}>{s.symptom}</p>
                  <p style={{ ...F.sm, fontFamily:F.family, color:T.textGray }}>{s.date}</p>
                </div>
                <div style={{ display:"flex", gap:3 }}>
                  {[1,2,3,4,5].map(n => <div key={n} style={{ width:7, height:7, borderRadius:"50%", background:n<=s.severity?`linear-gradient(135deg, ${T.rose}, ${T.primary})`:T.primaryLt }}/>)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign:"center", padding:"44px 20px" }}>
            <div style={{ fontSize:44, marginBottom:14 }}>📊</div>
            <p style={{ ...F.h3, fontFamily:F.family, color:T.textHd, margin:"0 0 6px" }}>{t.noSymptoms}</p>
            <p style={{ ...F.body, fontFamily:F.family, color:T.textGray }}>{t.noSymptomsSubtitle}</p>
          </div>
        )}
        <div style={{ height:100 }}/>
      </div>
    </div>
  );
}

// ─── LEARN TAB (Premium) ──────────────────────────────────────────────────────
// ─── MEDICATIONS SECTION ───────────────────────────────────────────────────────
function MedicationCard({ med, lang }) {
  const [open, setOpen] = useState(false);
  const L = {
    en: { indication:"What it's for", admin:"How it's given", storage:"Storage", serious:"Call your doctor right away if:", common:"Common side effects", missed:"Missed a dose?", details:"Details", hide:"Hide" },
    es: { indication:"Para qué se usa", admin:"Cómo se administra", storage:"Almacenamiento", serious:"Llama a tu médico de inmediato si:", common:"Efectos secundarios comunes", missed:"¿Olvidaste una dosis?", details:"Ver detalles", hide:"Ocultar" },
  }[lang] || {};

  const isPlaceholder = med.status === "placeholder";
  const indicationText = med.indication ? (med.indication[lang] || med.indication.en) : null;

  return (
    <div style={S.card}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10 }}>
        <div>
          <p style={{ ...F.h3, fontFamily:F.family, color:T.textHd, margin:"0 0 2px" }}>{med.brandName}</p>
          <p style={{ ...F.sm, fontFamily:F.family, color:T.textMuted, margin:0 }}>{med.genericName}{med.strength ? ` · ${med.strength}` : ""}</p>
        </div>
        {med.category && <Tag label={med.category} color={T.primaryLt} text={T.primary} />}
      </div>

      {isPlaceholder ? (
        <p style={{ ...F.sm, fontFamily:F.family, color:T.textGray, marginTop:10, fontStyle:"italic" }}>
          {lang === "es" ? "Información pendiente de agregar." : "Information pending."}
        </p>
      ) : (
        <>
          {indicationText && (
            <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, margin:"10px 0 0", fontSize:13 }}>{indicationText}</p>
          )}

          <button
            onClick={() => setOpen(o => !o)}
            style={{ marginTop:12, background:"transparent", border:"none", padding:0, color:T.primary, fontFamily:F.family, fontWeight:600, fontSize:13, cursor:"pointer" }}
          >
            {open ? `− ${L.hide}` : `+ ${L.details}`}
          </button>

          {open && (
            <div style={{ marginTop:12, borderTop:`1px solid ${T.primaryLt}`, paddingTop:12, display:"flex", flexDirection:"column", gap:12 }}>
              {med.administration?.en && (
                <div>
                  <p style={{ ...F.label, fontFamily:F.family, color:T.primary, margin:"0 0 6px" }}>{L.admin}</p>
                  {med.administration.en.map((line,i) => (
                    <p key={i} style={{ ...F.sm, fontFamily:F.family, color:T.textBody, margin:"0 0 4px" }}>• {line}</p>
                  ))}
                </div>
              )}
              {med.storage?.en && (
                <div>
                  <p style={{ ...F.label, fontFamily:F.family, color:T.primary, margin:"0 0 6px" }}>{L.storage}</p>
                  {med.storage.en.map((line,i) => (
                    <p key={i} style={{ ...F.sm, fontFamily:F.family, color:T.textBody, margin:"0 0 4px" }}>• {line}</p>
                  ))}
                </div>
              )}
              {med.seriousSideEffectsCallDoctor?.en && (
                <div>
                  <p style={{ ...F.label, fontFamily:F.family, color:T.rose, margin:"0 0 6px" }}>{L.serious}</p>
                  {med.seriousSideEffectsCallDoctor.en.map((line,i) => (
                    <p key={i} style={{ ...F.sm, fontFamily:F.family, color:T.textBody, margin:"0 0 4px" }}>• {line}</p>
                  ))}
                </div>
              )}
              {med.commonSideEffects?.en && (
                <div>
                  <p style={{ ...F.label, fontFamily:F.family, color:T.primary, margin:"0 0 6px" }}>{L.common}</p>
                  <p style={{ ...F.sm, fontFamily:F.family, color:T.textBody, margin:0 }}>{med.commonSideEffects.en.join(" · ")}</p>
                </div>
              )}
              {med.missedDose?.en && (
                <div>
                  <p style={{ ...F.label, fontFamily:F.family, color:T.primary, margin:"0 0 6px" }}>{L.missed}</p>
                  <p style={{ ...F.sm, fontFamily:F.family, color:T.textBody, margin:0 }}>{med.missedDose.en}</p>
                </div>
              )}
              <p style={{ ...F.sm, fontFamily:F.family, color:T.textGray, margin:0, fontStyle:"italic" }}>
                {lang === "es"
                  ? "Esta información es un resumen general y no reemplaza las instrucciones de tu médico o farmacéutico."
                  : "This is a general summary and does not replace instructions from your doctor or pharmacist."}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function MedicationsSection({ lang }) {
  const meds = medicationsData?.medications || [];
  return (
    <div>
      <p style={{ ...F.label, fontFamily:F.family, color:T.textGray, marginBottom:10 }}>
        {lang === "es" ? "Medicamentos" : "Medications"}
      </p>
      {meds.map(med => <MedicationCard key={med.id} med={med} lang={lang} />)}
    </div>
  );
}

function LearnTab({ t, lang }) {
  const GUMROAD_LINK = "https://gigimatute.gumroad.com/l/vela-fertility-premium";

  const phases = lang === "en" ? [
    { icon:"💉", title:"Stimulation Phase", days:"Days 1–12", text:"Your ovaries are being stimulated to produce multiple follicles. You may experience bloating, mood changes, and pelvic pressure. This is all normal — your body is working hard." },
    { icon:"🎯", title:"Trigger Shot", days:"Day 12–14", text:"The trigger shot (hCG or Lupron) is timed precisely to mature your eggs. It must be given at the exact time your clinic specifies. Set multiple alarms." },
    { icon:"🥚", title:"Egg Retrieval", days:"36 hours after trigger", text:"A short procedure under light sedation. You may feel cramping and fatigue afterward. Rest is essential. Avoid strenuous activity for 24–48 hours." },
    { icon:"🧬", title:"Fertilization & Transfer", days:"Days 3–5 post-retrieval", text:"Embryos are monitored in the lab. A fresh or frozen transfer will be scheduled based on your protocol. Progesterone support begins now." },
    { icon:"⏳", title:"The Two Week Wait", days:"After transfer", text:"The hardest part. Avoid testing early — false negatives are common before 10 days post-transfer. Rest, stay hydrated, and be gentle with yourself." },
  ] : [
    { icon:"💉", title:"Fase de Estimulación", days:"Días 1–12", text:"Tus ovarios están siendo estimulados para producir múltiples folículos. Puedes experimentar inflamación, cambios de humor y presión pélvica. Todo esto es normal — tu cuerpo está trabajando duro." },
    { icon:"🎯", title:"Inyección de Desencadenamiento", days:"Día 12–14", text:"La inyección de disparo (hCG o Lupron) se programa con precisión para madurar tus óvulos. Debe administrarse exactamente a la hora que especifique tu clínica. Pon múltiples alarmas." },
    { icon:"🥚", title:"Extracción de Óvulos", days:"36 horas después del disparo", text:"Un procedimiento corto bajo sedación leve. Puedes sentir calambres y fatiga después. El descanso es esencial. Evita la actividad intensa durante 24–48 horas." },
    { icon:"🧬", title:"Fertilización y Transferencia", days:"Días 3–5 post-extracción", text:"Los embriones son monitoreados en el laboratorio. Se programará una transferencia fresca o congelada según tu protocolo. El soporte de progesterona comienza ahora." },
    { icon:"⏳", title:"La Espera de Dos Semanas", days:"Después de la transferencia", text:"La parte más difícil. Evita hacerte pruebas antes — los falsos negativos son comunes antes de los 10 días post-transferencia. Descansa, hidrátate y sé amable contigo misma." },
  ];

  return (
    <div style={{ fontFamily:F.family }}>
      <style>{FONT_LINK}</style>
      <div style={{ background:`linear-gradient(145deg, #F9E4F7 0%, #F3E8FF 100%)`, padding:"56px 20px 24px", borderRadius:"0 0 32px 32px", marginBottom:18 }}>
        <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:6 }}>{lang==="en"?"Knowledge":"Conocimiento"}</p>
        <h1 style={{ ...F.h1, fontFamily:F.family, color:T.textHd, margin:"0 0 4px" }}>{t.learnTitle}</h1>
        <p style={{ ...F.body, fontFamily:F.family, color:T.textBody }}>{t.learnSubtitle}</p>
      </div>

      <div style={{ padding:"0 16px" }}>
        {/* Treatment phases */}
        <p style={{ ...F.label, fontFamily:F.family, color:T.textGray, marginBottom:10 }}>
          {lang==="en"?"Treatment Phases":"Fases del Tratamiento"}
        </p>
        {phases.map((p,i) => (
          <div key={i} style={{ ...S.card, display:"flex", gap:14 }}>
            <div style={{ fontSize:28, flexShrink:0 }}>{p.icon}</div>
            <div>
              <p style={{ ...F.h3, fontFamily:F.family, color:T.textHd, margin:"0 0 2px" }}>{p.title}</p>
              <Tag label={p.days} color={T.roseLt} text={T.rose}/>
              <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, margin:"8px 0 0", fontSize:13 }}>{p.text}</p>
            </div>
          </div>
        ))}

        {/* Medications */}
        <MedicationsSection lang={lang} />

        {/* Premium CTA */}
        <div style={{ ...S.card, background:`linear-gradient(135deg, #F9E4F7, #F3E8FF)`, border:`2px solid ${T.primary}33` }}>
          <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
            <div style={{ width:52, height:52, borderRadius:18, background:`linear-gradient(135deg, ${T.rose}, ${T.primary})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0 }}>👩‍⚕️</div>
            <div>
              <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:2 }}>{lang==="en"?"Premium":"Premium"}</p>
              <p style={{ ...F.h3, fontFamily:F.family, color:T.textHd, margin:"0 0 2px" }}>{t.premiumTitle}</p>
              <p style={{ ...F.sm, fontFamily:F.family, color:T.textBody }}>{lang==="en"?"Your medical companion":"Tu companion médica"}</p>
            </div>
          </div>
          {t.premiumFeatures.map((f,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0", borderBottom:i<t.premiumFeatures.length-1?`1px solid ${T.primaryLt}`:"none" }}>
              <span style={{ color:T.success, fontSize:14, fontWeight:700 }}>✓</span>
              <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, margin:0, fontSize:13 }}>{f}</p>
            </div>
          ))}
          <div style={{ marginTop:16, background:T.goldLt, borderRadius:12, padding:"10px 14px", marginBottom:14 }}>
            <p style={{ ...F.h2, fontFamily:F.family, color:T.textHd, margin:"0 0 2px" }}>$19.99<span style={{ fontSize:14, fontWeight:400, color:T.textGray }}>/mo</span></p>
            <p style={{ ...F.sm, fontFamily:F.family, color:T.textBody, margin:0 }}>{t.premiumNote}</p>
          </div>
          <a href={GUMROAD_LINK} target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
            <button style={S.btnGold}>{t.premiumBtn} ✨</button>
          </a>
        </div>

        {/* About companion */}
        <div style={S.card}>
          <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:10 }}>{t.aboutMe}</p>
          <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, margin:0, lineHeight:1.8, fontStyle:"italic" }}>"{t.aboutMeText}"</p>
          <div style={{ marginTop:12, display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:40, height:40, borderRadius:14, background:`linear-gradient(135deg, ${T.rose}, ${T.primary})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>👩‍⚕️</div>
            <div>
              <p style={{ ...F.h3, fontFamily:F.family, color:T.textHd, margin:"0 0 2px", fontSize:14 }}>{lang==="en"?"Your medical companion":"Tu companion médica"}</p>
              <p style={{ ...F.sm, fontFamily:F.family, color:T.textGray }}>{lang==="en"?"Foreign-trained physician · Egg donor":"Médico de formación internacional · Donante de óvulos"}</p>
            </div>
          </div>
        </div>

        <div style={{ height:100 }}/>
      </div>
    </div>
  );
}

// ─── PROFILE TAB ──────────────────────────────────────────────────────────────
function ProfileTab({ state, dispatch, t }) {
  const { profile, symptoms, checkIns } = state;
  const lang = profile?.lang || "en";
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile||{});

  function save() {
    const u = { ...profile, ...form };
    dispatch({ type:"SET_PROFILE", payload:u });
    lsSet("vela:fertility:profile", u);
    setEditing(false);
  }

  function reset() {
    if (confirm(lang==="en"?"Reset all data and start over?":"¿Borrar todos los datos y empezar de nuevo?")) {
      ["vela:fertility:profile","vela:fertility:checkins","vela:fertility:symptoms"].forEach(k => lsClear(k));
      window.location.reload();
    }
  }

  const stats = [
    { icon:"📅", label:t.protocolDay, val:`${lang==="en"?"Day":"Día"} ${profile?.cycleDay||1}` },
    { icon:"📊", label:t.symptomsLogged, val:symptoms.length },
    { icon:"💬", label:t.checkIns, val:checkIns.length },
    { icon:"💊", label:lang==="en"?"Medications":"Medicamentos", val:profile?.medications?.length||0 },
  ];

  return (
    <div style={{ fontFamily:F.family }}>
      <style>{FONT_LINK}</style>
      <div style={{ background:`linear-gradient(145deg, #F9E4F7 0%, #F3E8FF 100%)`, padding:"56px 20px 24px", borderRadius:"0 0 32px 32px", marginBottom:18 }}>
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ width:64, height:64, borderRadius:22, background:`linear-gradient(135deg, ${T.rose}, ${T.primary})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, color:T.white, fontWeight:800, fontFamily:F.family, flexShrink:0 }}>
            {profile?.name?.[0]?.toUpperCase()||"🌸"}
          </div>
          <div>
            <h1 style={{ ...F.h1, fontFamily:F.family, color:T.textHd, fontSize:22, margin:"0 0 4px" }}>{profile?.name||t.profile}</h1>
            <p style={{ ...F.body, fontFamily:F.family, color:T.textBody, margin:0 }}>{profile?.treatmentType}</p>
          </div>
        </div>
      </div>

      <div style={{ padding:"0 16px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
          {stats.map(s => (
            <div key={s.label} style={{ ...S.card, margin:0, textAlign:"center", padding:16 }}>
              <div style={{ fontSize:22, marginBottom:6 }}>{s.icon}</div>
              <p style={{ ...F.h3, fontFamily:F.family, color:T.textHd, margin:"0 0 2px", fontSize:15 }}>{s.val}</p>
              <p style={{ ...F.sm, fontFamily:F.family, color:T.textGray, margin:0 }}>{s.label}</p>
            </div>
          ))}
        </div>

        <div style={S.card}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <p style={{ ...F.label, fontFamily:F.family, color:T.primary, margin:0 }}>{t.treatmentDetails}</p>
            <button onClick={() => setEditing(!editing)} style={{ ...S.btnSecondary(editing), padding:"7px 14px" }}>{editing?t.cancel:t.edit}</button>
          </div>
          {editing ? (
            <>
              {[
                { l:lang==="en"?"Name":"Nombre", k:"name", tp:"text" },
                { l:lang==="en"?"Protocol day":"Día de protocolo", k:"cycleDay", tp:"number" },
                { l:lang==="en"?"Clinic":"Clínica", k:"clinicName", tp:"text" },
              ].map(f => (
                <div key={f.k} style={{ marginBottom:14 }}>
                  <label style={{ ...F.label, fontFamily:F.family, color:T.textGray, display:"block", marginBottom:6 }}>{f.l}</label>
                  <input style={S.input} type={f.tp} value={form[f.k]||""} onChange={e => setForm(p => ({ ...p, [f.k]:e.target.value }))}/>
                </div>
              ))}
              <div style={{ marginBottom:16 }}>
                <label style={{ ...F.label, fontFamily:F.family, color:T.textGray, display:"block", marginBottom:6 }}>{t.medications}</label>
                <textarea style={{ ...S.input, height:100, resize:"none" }}
                  value={(form.medications||[]).map(m=>m.name).join("\n")}
                  onChange={e => setForm(p => ({ ...p, medications: e.target.value.split("\n").filter(Boolean).map(n=>({name:n.trim()})) }))}/>
              </div>
              <button style={S.btnPrimary} onClick={save}>{t.save}</button>
            </>
          ) : (
            [
              { l:lang==="en"?"Treatment":"Tratamiento", v:profile?.treatmentType },
              { l:lang==="en"?"Clinic":"Clínica", v:profile?.clinicName||"—" },
              { l:lang==="en"?"Current day":"Día actual", v:`${lang==="en"?"Day":"Día"} ${profile?.cycleDay||1}` },
              { l:lang==="en"?"Language":"Idioma", v:lang==="en"?"English":"Español" },
            ].map(f => (
              <div key={f.l} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${T.primaryLt}` }}>
                <p style={{ ...F.body, fontFamily:F.family, color:T.textGray, margin:0 }}>{f.l}</p>
                <p style={{ ...F.body, fontFamily:F.family, color:T.textHd, fontWeight:600, margin:0 }}>{f.v}</p>
              </div>
            ))
          )}
        </div>

        {profile?.concerns?.length > 0 && (
          <div style={S.card}>
            <p style={{ ...F.label, fontFamily:F.family, color:T.primary, marginBottom:12 }}>{t.myPriorities}</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>{profile.concerns.map(c => <Tag key={c} label={c}/>)}</div>
          </div>
        )}

        <div style={{ background:T.bgMuted, borderRadius:16, padding:16, marginBottom:14, border:`1px solid ${T.primaryLt}` }}>
          <p style={{ ...F.sm, fontFamily:F.family, color:T.textBody, margin:0, lineHeight:1.7 }}>{t.legalNote}</p>
        </div>

        <button onClick={reset} style={{ ...S.btnPrimary, background:T.bgMuted, color:"#EF4444", boxShadow:"none", border:"1px solid #FECACA", marginBottom:8 }}>
          {t.resetApp}
        </button>
        <div style={{ height:100 }}/>
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function VelaFertility() {
  const [state, dispatch] = useReducer(reducer, init);
  const [tab, setTab] = useState("today");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const profile  = lsGet("vela:fertility:profile");
    const symptoms = lsGet("vela:fertility:symptoms") || [];
    const checkIns = lsGet("vela:fertility:checkins") || [];
    const lang     = lsGet("vela:fertility:lang");
    dispatch({ type:"LOAD", payload:{ profile, symptoms, checkIns, lang } });
    setReady(true);
  }, []);

  if (!ready) return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:T.bgBase, fontFamily:F.family }}>
      <style>{FONT_LINK}</style>
      <LoadingDots text="Loading Vela…"/>
    </div>
  );

  // Language selection
  if (!state.lang) return (
    <div style={{ maxWidth:480, margin:"0 auto" }}>
      <LanguageSelect onSelect={lang => {
        dispatch({ type:"SET_LANG", payload:lang });
        lsSet("vela:fertility:lang", lang);
      }}/>
    </div>
  );

  const t = i18n[state.lang] || i18n.en;
  const lang = state.lang;

  // Onboarding
  if (!state.profile) return (
    <div style={{ maxWidth:480, margin:"0 auto" }}>
      <Onboarding t={t} lang={lang} onComplete={p => {
        dispatch({ type:"SET_PROFILE", payload:p });
        lsSet("vela:fertility:profile", p);
      }}/>
    </div>
  );

  const tabs = {
    today:    <TodayTab    state={state} dispatch={dispatch} t={t}/>,
    symptoms: <SymptomsTab state={state} dispatch={dispatch} t={t}/>,
    learn:    <LearnTab    t={t} lang={lang}/>,
    profile:  <ProfileTab  state={state} dispatch={dispatch} t={t}/>,
  };

  return (
    <div style={{ maxWidth:480, margin:"0 auto", background:T.bgBase, minHeight:"100vh", fontFamily:F.family }}>
      <style>{FONT_LINK + `*{box-sizing:border-box}`}</style>
      <div style={{ paddingBottom:80 }}>{tabs[tab]}</div>
      <TabBar active={tab} onChange={setTab} t={t}/>
    </div>
  );
}
