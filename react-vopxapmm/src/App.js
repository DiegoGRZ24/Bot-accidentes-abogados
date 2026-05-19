import React, { useState } from "react";

const ES = {
  welcome: {
    msg: "¡Hola! 👋 Gracias por contactarnos. Soy el asistente virtual del despacho. Voy a hacerte unas preguntas rápidas para ver cómo podemos ayudarte.\n\n¿En qué idioma prefieres continuar?",
    options: ["Español 🇲🇽", "English 🇺🇸"],
  },
  q1: {
    label: "Pregunta 1 / 5",
    msg: "¿Fuiste lesionado en un accidente de auto?",
    options: ["Sí", "No"],
    disqualifyOn: "No",
    disqualifyMsg: "Entendemos. Lamentablemente solo manejamos casos de lesiones por accidente de auto. Si en el futuro tienes un caso así, no dudes en escribirnos. ¡Que te vaya bien! 🙏",
  },
  q2: {
    label: "Pregunta 2 / 5",
    msg: "¿El accidente ocurrió en Washington State?",
    options: ["Sí", "No"],
    disqualifyOn: "No",
    disqualifyMsg: "Gracias por escribirnos. Por el momento solo manejamos casos en el estado de Washington. Te deseamos mucho éxito encontrando el apoyo que necesitas. 🙏",
  },
  q3: {
    label: "Pregunta 3 / 5",
    msg: "¿El accidente ocurrió en los últimos 3 años?",
    options: ["Sí", "No"],
    disqualifyOn: "No",
    disqualifyMsg: "Lamentablemente en Washington el plazo legal para presentar un caso es de 3 años desde el accidente. Si tienes dudas, de todas formas puedes llamarnos para una consulta gratuita. 🙏",
  },
  q4: {
    label: "Pregunta 4 / 5",
    msg: "¿Buscaste atención médica después del accidente?",
    options: ["Sí", "No — pero me lastimé"],
    note: "(Ambas respuestas califican)",
  },
  q5: {
    label: "Pregunta 5 / 5",
    msg: "¿Ya tienes un abogado representándote en este caso?",
    options: ["No, todavía no", "Sí, ya tengo uno"],
    disqualifyOn: "Sí, ya tengo uno",
    disqualifyMsg: "Entendido, vemos que ya cuentas con representación legal. Si en algún momento cambias de opinión o necesitas una segunda opinión, aquí estaremos. ¡Mucho éxito! 🙏",
  },
  qualified: {
    msg: "¡Excelente! ✅ Basado en tus respuestas, es muy posible que tengas un caso válido.\n\nUn abogado del equipo te va a contactar en las próximas *2 horas* para darte una consulta *100% gratuita y sin compromiso*.\n\n¿Puedes confirmarnos tu nombre completo y el mejor número para llamarte? 📞",
    placeholder: "Ej: Juan García / 206-555-1234",
  },
  final: "Perfecto, [nombre]. ¡Ya quedaste registrado! 🎉 Te contactaremos muy pronto. Si tienes alguna pregunta antes, puedes responder aquí mismo.",
};

const EN = {
  welcome: null,
  q1: {
    label: "Question 1 / 5",
    msg: "Were you injured in a car accident?",
    options: ["Yes", "No"],
    disqualifyOn: "No",
    disqualifyMsg: "We understand. Unfortunately we only handle car accident injury cases. If you ever need us in the future, don't hesitate to reach out. Take care! 🙏",
  },
  q2: {
    label: "Question 2 / 5",
    msg: "Did the accident happen in Washington State?",
    options: ["Yes", "No"],
    disqualifyOn: "No",
    disqualifyMsg: "Thank you for reaching out. We currently only handle cases in Washington State. We wish you the best in finding the support you need. 🙏",
  },
  q3: {
    label: "Question 3 / 5",
    msg: "Did the accident happen within the last 3 years?",
    options: ["Yes", "No"],
    disqualifyOn: "No",
    disqualifyMsg: "Unfortunately, Washington State has a 3-year legal deadline to file a personal injury claim. If you have any doubts, you're still welcome to call us for a free consultation. 🙏",
  },
  q4: {
    label: "Question 4 / 5",
    msg: "Did you seek medical attention after the accident?",
    options: ["Yes", "No — but I was hurt"],
    note: "(Both answers qualify)",
  },
  q5: {
    label: "Question 5 / 5",
    msg: "Do you currently have an attorney representing you for this case?",
    options: ["No, not yet", "Yes, I already have one"],
    disqualifyOn: "Yes, I already have one",
    disqualifyMsg: "Got it — it looks like you already have legal representation. If you ever change your mind or need a second opinion, we're here. Good luck! 🙏",
  },
  qualified: {
    msg: "Great news! ✅ Based on your answers, you may have a valid case.\n\nOne of our attorneys will contact you within the next *2 hours* for a *100% free, no-obligation consultation*.\n\nCould you confirm your full name and best phone number? 📞",
    placeholder: "E.g. John Garcia / 206-555-1234",
  },
  final: "Perfect, [name]! You're all set. 🎉 We'll be in touch very soon. If you have any questions in the meantime, just reply here.",
};

const bubble = (text, type = "bot") => {
  const isBot = type === "bot";
  return (
    <div className={`flex ${isBot ? "justify-start" : "justify-end"} mb-2`}>
      {isBot && (
        <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold mr-2 mt-1 shrink-0">
          ⚖
        </div>
      )}
      <div
        className={`max-w-xs px-4 py-2 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed shadow-sm ${
          isBot
            ? "bg-white text-gray-800 rounded-tl-none"
            : "bg-emerald-500 text-white rounded-tr-none"
        }`}
      >
        {text}
      </div>
    </div>
  );
};

export default function BotPreview() {
  const [step, setStep] = useState("lang");
  const [lang, setLang] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState("");
  const [showInput, setShowInput] = useState(false);

  const L = lang === "es" ? ES : EN;

  const addMsg = (text, type = "bot") => {
    setMessages((m) => [...m, { text, type }]);
  };

  const handleLang = (choice) => {
    const chosen = choice === "Español 🇲🇽" ? "es" : "en";
    setLang(chosen);
    addMsg(choice, "user");
    const T = chosen === "es" ? ES : EN;
    setTimeout(() => {
      addMsg(T.q1.msg);
      setStep("q1");
    }, 400);
  };

  const handleOption = (qKey, choice) => {
    addMsg(choice, "user");
    const q = L[qKey];
    if (q.disqualifyOn && choice === q.disqualifyOn) {
      setTimeout(() => {
        addMsg(q.disqualifyMsg);
        setStep("done");
      }, 400);
      return;
    }
    const qOrder = ["q1", "q2", "q3", "q4", "q5"];
    const idx = qOrder.indexOf(qKey);
    if (idx < qOrder.length - 1) {
      const next = qOrder[idx + 1];
      setTimeout(() => {
        addMsg(L[next].msg);
        setStep(next);
      }, 400);
    } else {
      setTimeout(() => {
        addMsg(L.qualified.msg);
        setStep("collect");
        setShowInput(true);
      }, 400);
    }
  };

  const handleSubmit = () => {
    if (!inputVal.trim()) return;
    addMsg(inputVal, "user");
    setShowInput(false);
    const name = inputVal.split("/")[0].trim();
    setTimeout(() => {
      addMsg(L.final.replace("[name]", name).replace("[nombre]", name));
      setStep("done");
    }, 400);
    setInputVal("");
  };

  const reset = () => {
    setStep("lang");
    setLang(null);
    setMessages([]);
    setInputVal("");
    setShowInput(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="text-xl font-bold text-gray-900">🤖 Bot de Calificación</h1>
          <p className="text-gray-500 text-sm mt-1">Washington State · Español + English</p>
        </div>

        {/* Phone mockup */}
        <div className="bg-gray-800 rounded-3xl p-3 shadow-2xl">
          <div className="flex justify-between text-white text-xs px-2 mb-2 opacity-70">
            <span>9:41</span><span>●●●</span>
          </div>
          <div className="bg-emerald-600 rounded-t-2xl px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-400 flex items-center justify-center text-white font-bold text-sm">⚖</div>
            <div>
              <p className="text-white font-semibold text-sm">Law Firm Assistant</p>
              <p className="text-emerald-200 text-xs">Online</p>
            </div>
          </div>
          <div className="bg-[#ece5dd] rounded-b-2xl p-3 h-[480px] overflow-y-auto flex flex-col">
            {step === "lang" && bubble(ES.welcome.msg)}
            {messages.map((m, i) => (
              <div key={i}>{bubble(m.text, m.type)}</div>
            ))}

            <div className="mt-2 flex flex-wrap gap-2 justify-end">
              {step === "lang" &&
                ES.welcome.options.map((o) => (
                  <button key={o} onClick={() => handleLang(o)} className="bg-white border border-emerald-400 text-emerald-700 text-xs px-3 py-1.5 rounded-full hover:bg-emerald-50 transition">
                    {o}
                  </button>
                ))}
              {["q1","q2","q3","q4","q5"].includes(step) &&
                L[step].options.map((o) => (
                  <button key={o} onClick={() => handleOption(step, o)} className="bg-white border border-emerald-400 text-emerald-700 text-xs px-3 py-1.5 rounded-full hover:bg-emerald-50 transition">
                    {o}
                  </button>
                ))}
              {showInput && (
                <div className="w-full flex gap-1 mt-1">
                  <input
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    placeholder={L.qualified.placeholder}
                    className="flex-1 text-xs px-3 py-2 rounded-full border border-gray-300 outline-none"
                  />
                  <button onClick={handleSubmit} className="bg-emerald-500 text-white text-xs px-3 py-2 rounded-full">
                    ➤
                  </button>
                </div>
              )}
              {step === "done" && (
                <button onClick={reset} className="bg-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-full hover:bg-gray-300 transition mt-2">
                  🔄 Reiniciar demo
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}