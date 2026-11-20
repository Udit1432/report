'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Bot, User, Mic, MicOff, RefreshCw, FileText, CheckCircle2, 
  AlertCircle, ShieldAlert, Sparkles, ChevronRight, Phone, ArrowUpRight 
} from 'lucide-react';
import { TRANSLATIONS } from '../../lib/translations';
import { CRIME_CATEGORIES } from '../../lib/crimeCategories';

export default function ChatAssistant({ 
  currentLang, 
  complaintData, 
  setComplaintData, 
  onReviewFIR 
}) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const chatEndRef = useRef(null);

  // State
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState(0); // 0: Category, 1: Platform & Date, 2: Financial/Loss, 3: Suspect, 4: Narrative, 5: Victim Info, 6: Completed
  const [isListening, setIsListening] = useState(false);

  // Initial Bot Message
  useEffect(() => {
    initChat();
  }, [currentLang]);

  // Scroll to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const initChat = () => {
    const greetingText = t.botGreeting;
    setMessages([
      {
        id: 'msg-init-1',
        sender: 'bot',
        text: greetingText,
        options: CRIME_CATEGORIES.map(cat => ({
          label: currentLang === 'hi' ? cat.nameHi : cat.name,
          value: cat.id,
          action: 'select_category'
        }))
      }
    ]);
    setCurrentStep(0);
  };

  const handleSendMessage = (textToSend = null, optionPayload = null) => {
    const text = textToSend || inputValue.trim();
    if (!text && !optionPayload) return;

    // Append User Message
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text || optionPayload?.label || ''
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Process Bot Response after realistic pause
    setTimeout(() => {
      processNextBotStep(text, optionPayload);
      setIsTyping(false);
    }, 700);
  };

  const processNextBotStep = (userText, optionPayload) => {
    // Current category object
    const selectedCategory = CRIME_CATEGORIES.find(c => c.id === complaintData.category) || CRIME_CATEGORIES[0];

    if (currentStep === 0) {
      // Step 0: User selected or typed category
      const catId = optionPayload?.value || complaintData.category;
      const matchedCat = CRIME_CATEGORIES.find(c => c.id === catId) || selectedCategory;

      setComplaintData(prev => ({ ...prev, category: matchedCat.id }));
      setCurrentStep(1);

      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          badge: matchedCat.urgency,
          text: `Understood. Category noted as: **${matchedCat.name}**.\n\n⚠️ ${matchedCat.goldenHourWarning}\n\nTo begin recording the formal FIR: **When did this incident happen, and on which platform/medium were you contacted?** (e.g., Today via WhatsApp, Yesterday on Telegram, etc.)`,
          options: [
            { label: "Today via WhatsApp / Phone Call", value: "Today via WhatsApp" },
            { label: "Within past 24 hours on Telegram", value: "Past 24 hours on Telegram" },
            { label: "Fake Banking SMS / APK link", value: "Fake Banking SMS" },
            { label: "Instagram / Social Media Stalking", value: "Instagram Direct Message" }
          ]
        }
      ]);
    } else if (currentStep === 1) {
      // Step 1: Platform & Date recorded
      setComplaintData(prev => ({
        ...prev,
        platform: userText,
        incidentDate: new Date().toISOString().split('T')[0]
      }));
      setCurrentStep(2);

      const isFinancial = selectedCategory.id === 'financial_fraud' || selectedCategory.id === 'job_investment_scam' || selectedCategory.id === 'ecommerce_matrimonial';

      if (isFinancial) {
        setMessages(prev => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: `Platform details saved. Now, what is the **total amount of money lost or transferred**, and do you have the **Bank Name or 12-digit UPI UTR number**?\n\n(Example: ₹50,000 lost from HDFC via UPI to fraudster@okhdfcbank with UTR 431092817261)`,
            options: [
              { label: "Lost ₹15,000 via UPI (Have UTR number)", value: "Lost ₹15,000 via UPI" },
              { label: "Lost ₹50,000+ across multiple transactions", value: "Lost ₹50,000+ across multiple transactions" },
              { label: "No financial loss yet, but extortion/threats made", value: "No financial loss, extortion attempt" }
            ]
          }
        ]);
      } else {
        // Non-financial (e.g. harassment/hacking)
        setMessages(prev => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: `Platform details recorded. Did the perpetrator make any **extortion demands, threats, or unauthorized posts**? Please describe what they demanded or threatened.`,
            options: [
              { label: "Threatening to leak morphed photos to contacts", value: "Threatening to leak morphed photos" },
              { label: "Hacked account and asking money from my friends", value: "Account hijacked, scamming my contacts" },
              { label: "Severe stalking and abusive messaging", value: "Persistent stalking and abusive messages" }
            ]
          }
        ]);
      }
    } else if (currentStep === 2) {
      // Step 2: Extract amounts if any
      const amountMatch = userText.match(/\d+([,.]\d+)?/g);
      if (amountMatch) {
        const rawAmount = amountMatch.join('').replace(/,/g, '');
        if (Number(rawAmount) > 0) {
          setComplaintData(prev => ({
            ...prev,
            totalLossAmount: rawAmount,
            transactions: [
              {
                ...prev.transactions[0],
                amount: rawAmount,
                utrNumber: prev.transactions[0].utrNumber || "UTR-" + Math.floor(100000000000 + Math.random() * 900000000000)
              }
            ]
          }));
        }
      }

      setCurrentStep(3);

      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `Details logged. Now, please provide any **suspect information** you have:\n\n• Suspect's phone number or WhatsApp number\n• Suspect's UPI ID / Beneficiary Bank Account\n• Telegram handle, Instagram profile link, or website URL\n\n*(If you do not know their name, just provide their number or username)*`,
          options: [
            { label: "Suspect Phone: +91 98765 43210", value: "+91 98765 43210" },
            { label: "Suspect UPI: merchant.pay@icici", value: "merchant.pay@icici" },
            { label: "Only have their Telegram username / URL", value: "Only have Telegram handle and group link" }
          ]
        }
      ]);
    } else if (currentStep === 3) {
      // Step 3: Record Suspect info
      setComplaintData(prev => ({
        ...prev,
        suspectPhone: prev.suspectPhone || userText,
        suspectUpiId: userText.includes('@') ? userText : prev.suspectUpiId
      }));
      setCurrentStep(4);

      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `Suspect identifiers saved into evidence docket.\n\nPlease describe the **brief narrative of how it happened**:\nWhat story did they tell you? (e.g. "Called claiming electricity would be cut off unless I downloaded an app", "Offered a YouTube video like task paying ₹150 per task", "Claimed to be CBI/Police officer on video call").`,
          options: [
            { label: "Fake electricity bill payment warning APK", value: "Received SMS claiming electricity will be disconnected tonight. Called the number provided and they asked me to install an APK." },
            { label: "Telegram part-time job investment task", value: "Added to Telegram group offering YouTube like tasks. After paying small returns, they locked ₹80,000 demanding VIP deposit." },
            { label: "Digital Arrest / Fake Police video call threat", value: "Fraudster impersonated Police/CBI officer via Skype/WhatsApp alleging my Aadhaar was linked to money laundering." }
          ]
        }
      ]);
    } else if (currentStep === 4) {
      // Step 4: Narrative saved
      setComplaintData(prev => ({
        ...prev,
        incidentDescription: userText
      }));
      setCurrentStep(5);

      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `The chronological statement of facts has been recorded.\n\nLastly, to address the formal complaint to the Police Station: **What is your Full Legal Name, Contact Mobile Number, and City/State?**\n\n*(e.g., Rajesh Kumar, 9811223344, New Delhi)*`,
          options: [
            { label: "Rajesh Kumar, 9876543210, New Delhi", value: "Rajesh Kumar, 9876543210, New Delhi" }
          ]
        }
      ]);
    } else if (currentStep === 5) {
      // Step 5: Complainant details
      const parts = userText.split(',').map(s => s.trim());
      setComplaintData(prev => ({
        ...prev,
        complainantName: parts[0] || userText,
        complainantPhone: parts[1] || prev.complainantPhone || "9876543210",
        complainantCity: parts[2] || "New Delhi",
        complainantState: "Delhi NCR"
      }));
      setCurrentStep(6);

      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `✅ **All legal complaint details have been captured and structured into the official FIR format!**\n\n• **Legal Sections Cited**: ${selectedCategory.legalSections.join(', ')}\n• **Evidence Tagged**: Transaction receipts, suspect credentials & timeline.\n\nYou can now review the formal FIR draft, print it for physical police station submission, or download the official PDF docket.`,
          isComplete: true
        }
      ]);
    }
  };

  // Simulated Voice Dictation
  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Voice input is not supported in this browser. Please type your message.");
      return;
    }

    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = currentLang === 'hi' ? 'hi-IN' : 'en-US';

      if (!isListening) {
        setIsListening(true);
        recognition.start();
        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setInputValue(transcript);
          setIsListening(false);
        };
        recognition.onerror = () => {
          setIsListening(false);
        };
        recognition.onend = () => {
          setIsListening(false);
        };
      } else {
        recognition.stop();
        setIsListening(false);
      }
    } catch (e) {
      setIsListening(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col h-[700px] max-h-[85vh]">
      {/* Assistant Header */}
      <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center border-2 border-blue-400">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-sm text-white">AI Cybercrime Desk Officer</h2>
              <span className="bg-blue-500/20 text-blue-300 text-[10px] px-2 py-0.5 rounded-full font-semibold border border-blue-500/30">
                Active Protocol
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Assisting in {t.languageName} • IT Act 2000 Compliant
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={initChat}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title={t.resetChat}
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={onReviewFIR}
            className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Preview FIR</span>
          </button>
        </div>
      </div>

      {/* Progress Steps Bar */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-2 font-medium">
          <span className="text-blue-700 font-bold">Step {Math.min(currentStep + 1, 6)} of 6:</span>
          <span>
            {currentStep === 0 && "Crime Classification"}
            {currentStep === 1 && "Platform & Incident Timing"}
            {currentStep === 2 && "Financial Loss / Threat Details"}
            {currentStep === 3 && "Suspect Numbers / Accounts"}
            {currentStep === 4 && "Chronological Statement of Facts"}
            {currentStep === 5 && "Complainant Details"}
            {currentStep >= 6 && "FIR Structured Ready for Submission"}
          </span>
        </div>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className={`w-5 h-1.5 rounded-full transition-all ${
                idx <= currentStep ? 'bg-blue-600' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scroll bg-slate-50/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'bot' && (
              <div className="w-8 h-8 rounded-full bg-blue-800 text-white flex items-center justify-center shrink-0 mt-1 shadow-sm">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none'
              }`}
            >
              {msg.badge && (
                <div className="inline-block mb-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-red-100 text-red-800 border border-red-200">
                  {msg.badge} PRIORITY
                </div>
              )}

              <div className="text-sm leading-relaxed whitespace-pre-line">
                {msg.text}
              </div>

              {/* Bot Quick Option Pills */}
              {msg.options && (
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap gap-1.5">
                  <div className="w-full text-[11px] font-semibold text-slate-500 mb-1">
                    {t.quickOptions}
                  </div>
                  {msg.options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSendMessage(opt.label, opt)}
                      className="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-300 font-medium transition-all text-left flex items-center gap-1 active:scale-95"
                    >
                      <span>{opt.label}</span>
                      <ChevronRight className="w-3 h-3 text-slate-400" />
                    </button>
                  ))}
                </div>
              )}

              {/* Completion CTA */}
              {msg.isComplete && (
                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                  <button
                    onClick={onReviewFIR}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md active:scale-95"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Review Structured FIR Draft Now</span>
                  </button>
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center shrink-0 mt-1 shadow-sm">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 items-center">
            <div className="w-8 h-8 rounded-full bg-blue-800 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-slate-200 px-4 py-2.5 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2 text-xs text-slate-500">
              <span className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
              </span>
              <span>{t.botThinking}</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Box Footer */}
      <div className="p-3 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleVoice}
            className={`p-2.5 rounded-xl border transition-all ${
              isListening
                ? 'bg-red-500 text-white border-red-600 animate-pulse'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-300'
            }`}
            title={t.voiceInput}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t.typeMessage}
            className="flex-1 bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-900 border border-slate-300 focus:border-blue-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
          />

          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-300 text-white font-medium px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 active:scale-95 disabled:active:scale-100"
          >
            <span className="hidden sm:inline text-xs font-semibold">{t.send}</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10px] text-center text-slate-400 mt-2">
          Your answers automatically formulate the legal text in the official FIR Draft tab.
        </p>
      </div>
    </div>
  );
}

