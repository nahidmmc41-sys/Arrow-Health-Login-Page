import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ChevronRight,
  ArrowLeft,
  Check,
  Globe,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Heart,
  Shield,
  AlertCircle,
  Clock,
  Activity,
  FileText,
  ChevronDown,
} from 'lucide-react';

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────

const T = {
  en: {
    // Step 1
    step1_title: 'Welcome to Arrow Health',
    step1_subtitle: "Let's start by securing your account.",
    phone_label: 'Phone Number',
    email_label: 'Email Address',
    email_placeholder: 'name@example.com',
    email_error: 'Please enter a valid email address.',
    phone_error: 'Please enter a valid phone number.',
    btn_continue: 'Continue',
    // Step 2 – Privacy
    step2_title: 'Your data, protected',
    step2_subtitle:
      "Before we continue, here's how we keep your health information safe.",
    priv_enc_title: 'End-to-end encrypted',
    priv_enc_desc:
      'Your data is encrypted at rest and in transit using AES-256.',
    priv_hipaa_title: 'HIPAA compliant',
    priv_hipaa_desc:
      'We meet international healthcare data protection standards.',
    priv_own_title: 'You own your data',
    priv_own_desc:
      'Your information is never sold or shared without your explicit consent.',
    privacy_agree: 'I understand — Continue',
    // Step 3 – OTP
    step3_title: 'Verify your identity',
    step3_subtitle: 'We sent a secure 6-digit code to',
    otp_expires: 'Code expires in',
    otp_resend: 'Resend code',
    otp_error: 'Incorrect code. Please try again.',
    // Step 4 – Profile
    step4_title: 'Your Health Profile',
    step4_subtitle: 'Select any conditions that currently apply to you.',
    cond_general: 'General Health',
    cond_sensitive: 'Other Health Concerns',
    none_above: 'None of the above',
    add_history: 'Additional Medical History',
    add_placeholder:
      'List any other conditions, past surgeries, or important health information…',
    add_note:
      '🔒 Your information is encrypted and never shared without consent.',
    btn_select_hint: 'Select at least one option to continue.',
    btn_complete: 'Complete Profile',
    // Step 5 – Success
    success_title: "You're all set",
    success_subtitle: 'Your Arrow Health profile is secure and ready.',
    success_cta: 'Go to Dashboard',
    success_skip: 'Set up reminders later',
    // Shared
    country_bd: '🇧🇩  BD (+880)',
    country_in: '🇮🇳  IN (+91)',
    country_us: '🇺🇸  US (+1)',
    prog_account: 'Account',
    prog_privacy: 'Privacy',
    prog_verify: 'Verify',
    prog_profile: 'Profile',
    time_est: '~2 min',
    field_required: 'This field is required.',
    go_back: 'Go back',
    switch_lang: 'Switch to Bengali',
  },
  bn: {
    step1_title: 'অ্যারো হেলথ-এ স্বাগতম',
    step1_subtitle: 'আপনার অ্যাকাউন্ট সুরক্ষিত করার মাধ্যমে শুরু করা যাক।',
    phone_label: 'ফোন নম্বর',
    email_label: 'ইমেইল ঠিকানা',
    email_placeholder: 'name@example.com',
    email_error: 'একটি বৈধ ইমেইল ঠিকানা প্রবেশ করুন।',
    phone_error: 'একটি বৈধ ফোন নম্বর প্রবেশ করুন।',
    btn_continue: 'চালিয়ে যান',
    step2_title: 'আপনার ডেটা, সুরক্ষিত',
    step2_subtitle:
      'চালিয়ে যাওয়ার আগে, আমরা কীভাবে আপনার তথ্য সুরক্ষিত রাখি তা জানুন।',
    priv_enc_title: 'এন্ড-টু-এন্ড এনক্রিপ্টেড',
    priv_enc_desc: 'আপনার ডেটা AES-256 ব্যবহার করে সুরক্ষিত।',
    priv_hipaa_title: 'HIPAA সম্মত',
    priv_hipaa_desc:
      'আমরা আন্তর্জাতিক স্বাস্থ্যসেবা ডেটা সুরক্ষা মান পূরণ করি।',
    priv_own_title: 'আপনি আপনার ডেটার মালিক',
    priv_own_desc: 'আপনার সম্মতি ছাড়া তথ্য কখনো বিক্রি বা শেয়ার করা হয় না।',
    privacy_agree: 'আমি বুঝতে পেরেছি — চালিয়ে যান',
    step3_title: 'আপনার পরিচয় যাচাই করুন',
    step3_subtitle: 'আমরা একটি সুরক্ষিত ৬-সংখ্যার কোড পাঠিয়েছি',
    otp_expires: 'কোডের মেয়াদ শেষ হবে',
    otp_resend: 'কোড পুনরায় পাঠান',
    otp_error: 'ভুল কোড। আবার চেষ্টা করুন।',
    step4_title: 'আপনার স্বাস্থ্য প্রোফাইল',
    step4_subtitle: 'বর্তমানে আপনার জন্য প্রযোজ্য যেকোনো অবস্থা নির্বাচন করুন।',
    cond_general: 'সাধারণ স্বাস্থ্য',
    cond_sensitive: 'অন্যান্য স্বাস্থ্য উদ্বেগ',
    none_above: 'উপরের কোনটিই নয়',
    add_history: 'অতিরিক্ত চিকিৎসা ইতিহাস',
    add_placeholder:
      'অন্য কোনো অবস্থা, অতীতের সার্জারি, বা গুরুত্বপূর্ণ তথ্য লিখুন…',
    add_note:
      '🔒 আপনার তথ্য এনক্রিপ্টেড এবং সম্মতি ছাড়া কখনো শেয়ার করা হয় না।',
    btn_select_hint: 'চালিয়ে যেতে অন্তত একটি বিকল্প নির্বাচন করুন।',
    btn_complete: 'প্রোফাইল সম্পূর্ণ করুন',
    success_title: 'সব প্রস্তুত',
    success_subtitle: 'আপনার অ্যারো হেলথ প্রোফাইল সুরক্ষিত ও প্রস্তুত।',
    success_cta: 'ড্যাশবোর্ডে যান',
    success_skip: 'পরে রিমাইন্ডার সেট করুন',
    country_bd: '🇧🇩  BD (+880)',
    country_in: '🇮🇳  IN (+91)',
    country_us: '🇺🇸  US (+1)',
    prog_account: 'অ্যাকাউন্ট',
    prog_privacy: 'গোপনীয়তা',
    prog_verify: 'যাচাই',
    prog_profile: 'প্রোফাইল',
    time_est: '~২ মিনিট',
    field_required: 'এই ক্ষেত্রটি প্রয়োজনীয়।',
    go_back: 'পিছনে যান',
    switch_lang: 'ইংরেজিতে পরিবর্তন করুন',
  },
};

// ─── DATA ─────────────────────────────────────────────────────────────────────

const CONDITIONS_GENERAL = [
  { id: 'dm', en: 'Diabetes Mellitus', bn: 'ডায়াবেটিস মেলাইটাস' },
  { id: 'htn', en: 'Hypertension', bn: 'উচ্চ রক্তচাপ' },
  { id: 'obesity', en: 'Obesity', bn: 'স্থূলতা' },
  { id: 'weight_loss', en: 'Weight Loss', bn: 'ওজন হ্রাস' },
  { id: 'thyroid', en: 'Thyroid Disorder', bn: 'থাইরয়েড সমস্যা' },
];

const CONDITIONS_SENSITIVE = [
  { id: 'depression', en: 'Depression', bn: 'বিষণ্ণতা' },
  { id: 'sexual_dysfunction', en: 'Sexual Dysfunction', bn: 'যৌন কর্মহীনতা' },
];

// ─── VALIDATION ───────────────────────────────────────────────────────────────

const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isValidPhone = (v) => v.replace(/\D/g, '').length >= 7;

// ─── DESIGN HELPERS ───────────────────────────────────────────────────────────

const BRAND_GRADIENT = 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)';
const BRAND_SHADOW =
  '0 2px 4px rgba(37,99,235,0.15), 0 8px 24px rgba(37,99,235,0.2), inset 0 1px 0 rgba(255,255,255,0.12)';
const CARD_SHADOW =
  '0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.08)';
const PAGE_BG =
  'radial-gradient(ellipse at top center, #EBF4FF 0%, #F8FAFC 60%)';

// ─── LOCALIZATION HEURISTICS ──────────────────────────────────────────────────

const detectDefaultLocale = () => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === 'Asia/Dhaka') return { lang: 'bn', code: '+880' };
    if (tz === 'Asia/Kolkata') return { lang: 'en', code: '+91' }; // Configurable
  } catch (e) {
    // Silently fallback if Intl API is unavailable
  }
  return { lang: 'en', code: '+880' };
};

// ─── ATOMS ────────────────────────────────────────────────────────────────────

/** Persistent security trust strip */
const TrustStrip = React.memo(() => (
  <div className="flex items-center justify-center gap-4 pt-5 mt-1 border-t border-gray-100">
    <span
      className="flex items-center gap-1 text-[11px] font-medium text-gray-400 tracking-wide"
      title="Encrypted using AES-256"
    >
      <Lock size={10} /> AES-256
    </span>
    <span className="w-px h-3 bg-gray-200 block" />
    <span
      className="flex items-center gap-1 text-[11px] font-medium text-gray-400 tracking-wide"
      title="Compliant with healthcare standards"
    >
      <Shield size={10} /> HIPAA
    </span>
    <span className="w-px h-3 bg-gray-200 block" />
    <span className="text-[11px] font-medium text-gray-400 tracking-wide">
      🇧🇩 DGDA
    </span>
  </div>
));

/** Step header icon container */
const StepIcon = ({ children }) => (
  <div
    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-blue-600"
    style={{ background: 'linear-gradient(135deg, #EBF4FF 0%, #DBEAFE 100%)' }}
  >
    {children}
  </div>
);

/** Gradient primary CTA with loading spinner */
const PrimaryBtn = ({
  children,
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled || loading}
    className="w-full rounded-2xl py-[14px] text-sm font-semibold flex items-center justify-center gap-2.5
      transition-all duration-200 active:scale-[0.98] active:duration-75
      focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:ring-offset-2
      disabled:cursor-not-allowed"
    style={
      disabled || loading
        ? { background: '#F3F4F6', color: '#9CA3AF' }
        : { background: BRAND_GRADIENT, color: '#fff', boxShadow: BRAND_SHADOW }
    }
  >
    {loading ? (
      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
    ) : (
      children
    )}
  </button>
);

/** Text input with validation visual states */
const Field = ({ label, error, valid, children, ...rest }) => {
  if (children) {
    return (
      <div className="space-y-1.5">
        <label className="block text-[11px] font-bold text-gray-500 tracking-widest uppercase">
          {label}
        </label>
        {children}
        {error && (
          <p className="text-xs text-red-500 font-medium pl-1 flex items-center gap-1">
            <AlertCircle size={12} />
            {error}
          </p>
        )}
      </div>
    );
  }
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-bold text-gray-500 tracking-widest uppercase">
        {label}
      </label>
      <div className="relative">
        <input
          className={`w-full bg-gray-50 border text-gray-900 text-sm rounded-2xl px-4 py-[15px] pr-10 outline-none
            transition-all duration-200 leading-none
            ${
              error
                ? 'border-red-400 bg-red-50/40 focus:ring-2 focus:ring-red-400/20 focus:border-red-400'
                : valid
                ? 'border-emerald-400 bg-white focus:ring-2 focus:ring-emerald-400/20 focus:border-emerald-400'
                : 'border-gray-200 focus:ring-2 focus:ring-blue-500/15 focus:border-blue-400 focus:bg-white'
            }`}
          {...rest}
        />
        {valid && !error && (
          <Check
            size={15}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none"
          />
        )}
        {error && (
          <AlertCircle
            size={15}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-red-400 pointer-events-none"
          />
        )}
      </div>
      {error && (
        <p className="text-xs text-red-500 font-medium pl-1 flex items-center gap-1">
          <AlertCircle size={11} />
          {error}
        </p>
      )}
    </div>
  );
};

/** Toggle chip for condition selection */
const Chip = ({ label, selected, onClick }) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={selected}
    onClick={onClick}
    className={`w-full inline-flex items-center justify-between gap-2 px-4 py-3 rounded-2xl border text-sm font-medium
      transition-all duration-200 min-h-[48px] text-left focus:outline-none focus:ring-2 focus:ring-blue-500/30
      ${
        selected
          ? 'text-white border-blue-600'
          : 'bg-white border-gray-200 text-gray-700 hover:border-blue-200 hover:bg-blue-50/40 active:scale-[0.98]'
      }`}
    style={
      selected
        ? {
            background: BRAND_GRADIENT,
            boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
          }
        : {}
    }
  >
    <span>{label}</span>
    {selected && <Check size={14} className="flex-shrink-0" />}
  </button>
);

/** OTP countdown timer */
const Countdown = ({ initialSecs = 300, onExpire }) => {
  const [rem, setRem] = useState(initialSecs);
  useEffect(() => {
    if (rem <= 0) {
      onExpire?.();
      return;
    }
    const id = setTimeout(() => setRem((r) => r - 1), 1000);
    return () => clearTimeout(id);
  }, [rem, onExpire]);
  const m = Math.floor(rem / 60);
  const s = rem % 60;
  return (
    <span
      className={`font-semibold tabular-nums ${
        rem <= 60 ? 'text-red-500' : 'text-blue-600'
      }`}
    >
      {m}:{String(s).padStart(2, '0')}
    </span>
  );
};

/** Step progress bar with labels */
const ProgressBar = ({ step, labels }) => (
  <div className="px-7 pb-1 pt-3" aria-hidden="true">
    <div className="flex gap-1.5 mb-[7px]">
      {labels.map((_, i) => (
        <div
          key={i}
          className="h-[3px] flex-1 rounded-full bg-gray-100 overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500 ease-out"
            style={{ width: i < step ? '100%' : '0%' }}
          />
        </div>
      ))}
    </div>
    <div className="flex justify-between">
      {labels.map((l, i) => (
        <span
          key={i}
          className={`text-[9px] font-bold tracking-widest uppercase transition-colors duration-300
            ${i < step ? 'text-blue-600' : 'text-gray-300'}`}
        >
          {l}
        </span>
      ))}
    </div>
  </div>
);

/** SVG animated check for success screen */
const AnimatedCheckmark = () => (
  <div className="relative w-[88px] h-[88px] mx-auto">
    <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90">
      <circle
        cx="44"
        cy="44"
        r="40"
        fill="none"
        stroke="#DBEAFE"
        strokeWidth="4"
      />
      <circle
        cx="44"
        cy="44"
        r="40"
        fill="none"
        stroke="#2563EB"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="251.33"
        style={{
          animation: 'arrowCircleDraw 0.65s cubic-bezier(0.4,0,0.2,1) forwards',
        }}
      />
    </svg>
    <div
      className="absolute inset-0 flex items-center justify-center text-blue-600"
      style={{
        animation:
          'arrowCheckPop 0.4s cubic-bezier(0.34,1.56,0.64,1) 0.5s both',
      }}
    >
      <Check size={34} strokeWidth={2.5} />
    </div>
  </div>
);

// ─── STEPS ────────────────────────────────────────────────────────────────────

/** Step 1 – Contact Information */
const Step1 = ({ form, setForm, onNext, t }) => {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);

  const touch = (field) => setTouched((p) => ({ ...p, [field]: true }));
  const setErr = (field, msg) => setErrors((p) => ({ ...p, [field]: msg }));

  const validate = (data = form) => {
    const e = {};
    if (!data.phone) e.phone = t.field_required;
    else if (!isValidPhone(data.phone)) e.phone = t.phone_error;
    if (!data.email) e.email = t.field_required;
    else if (!isValidEmail(data.email)) e.email = t.email_error;
    return e;
  };

  const handleSubmit = async () => {
    setTouched({ phone: true, email: true });
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    onNext();
  };

  const phoneErr = touched.phone ? errors.phone : '';
  const emailErr = touched.email ? errors.email : '';

  return (
    <div className="space-y-7">
      <div>
        <StepIcon>
          <Heart size={24} />
        </StepIcon>
        <h2 className="text-[22px] font-bold text-gray-900 tracking-tight leading-snug">
          {t.step1_title}
        </h2>
        <p className="text-base text-gray-500 mt-2 leading-relaxed">
          {t.step1_subtitle}
        </p>
      </div>

      <div className="space-y-4">
        {/* Phone row with polished layout */}
        <Field label={t.phone_label} error={phoneErr}>
          <div className="flex gap-2.5">
            <div className="relative w-[110px] sm:w-[125px] shrink-0">
              <select
                value={form.countryCode}
                onChange={(e) =>
                  setForm((p) => ({ ...p, countryCode: e.target.value }))
                }
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-2xl
                  px-4 py-[15px] outline-none transition-all appearance-none cursor-pointer
                  focus:ring-2 focus:ring-blue-500/15 focus:border-blue-400"
              >
                <option value="+880">{t.country_bd}</option>
                <option value="+91">{t.country_in}</option>
                <option value="+1">{t.country_us}</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>

            <div className="relative flex-1">
              <input
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="01712345678"
                value={form.phone}
                onChange={(e) => {
                  const v = e.target.value;
                  setForm((p) => ({ ...p, phone: v }));
                  if (touched.phone)
                    setErr(
                      'phone',
                      !v
                        ? t.field_required
                        : !isValidPhone(v)
                        ? t.phone_error
                        : ''
                    );
                }}
                onBlur={() => {
                  touch('phone');
                  setErr(
                    'phone',
                    !form.phone
                      ? t.field_required
                      : !isValidPhone(form.phone)
                      ? t.phone_error
                      : ''
                  );
                }}
                className={`w-full bg-gray-50 border text-gray-900 text-sm rounded-2xl
                  px-4 py-[15px] pr-10 outline-none transition-all duration-200
                  ${
                    phoneErr
                      ? 'border-red-400 bg-red-50/40 focus:ring-2 focus:ring-red-400/20'
                      : touched.phone && !errors.phone && form.phone
                      ? 'border-emerald-400 bg-white focus:ring-2 focus:ring-emerald-400/20'
                      : 'border-gray-200 focus:ring-2 focus:ring-blue-500/15 focus:border-blue-400 focus:bg-white'
                  }`}
              />
              {touched.phone && !errors.phone && form.phone && (
                <Check
                  size={15}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none"
                />
              )}
            </div>
          </div>
        </Field>

        <Field
          label={t.email_label}
          type="email"
          autoComplete="email"
          placeholder={t.email_placeholder}
          value={form.email}
          error={emailErr}
          valid={touched.email && !errors.email && !!form.email}
          onChange={(e) => {
            const v = e.target.value;
            setForm((p) => ({ ...p, email: v }));
            if (touched.email)
              setErr(
                'email',
                !v ? t.field_required : !isValidEmail(v) ? t.email_error : ''
              );
          }}
          onBlur={() => {
            touch('email');
            setErr(
              'email',
              !form.email
                ? t.field_required
                : !isValidEmail(form.email)
                ? t.email_error
                : ''
            );
          }}
        />
      </div>

      <div className="pt-1">
        <PrimaryBtn onClick={handleSubmit} loading={loading} disabled={loading}>
          <span>{t.btn_continue}</span>
          <ChevronRight size={18} />
        </PrimaryBtn>
      </div>

      <TrustStrip />
    </div>
  );
};

/** Step 2 – Privacy / Trust Screen */
const Step2 = ({ onNext, t }) => {
  const points = [
    {
      icon: <Lock size={20} />,
      title: t.priv_enc_title,
      desc: t.priv_enc_desc,
    },
    {
      icon: <Shield size={20} />,
      title: t.priv_hipaa_title,
      desc: t.priv_hipaa_desc,
    },
    {
      icon: <Heart size={20} />,
      title: t.priv_own_title,
      desc: t.priv_own_desc,
    },
  ];

  return (
    <div className="space-y-7">
      <div>
        <StepIcon>
          <Shield size={24} />
        </StepIcon>
        <h2 className="text-[22px] font-bold text-gray-900 tracking-tight leading-snug">
          {t.step2_title}
        </h2>
        <p className="text-base text-gray-500 mt-2 leading-relaxed">
          {t.step2_subtitle}
        </p>
      </div>

      <div className="space-y-3">
        {points.map((p, i) => (
          <div
            key={i}
            className="flex items-start gap-4 p-4 rounded-2xl border border-gray-100 bg-gray-50/60"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
              {p.icon}
            </div>
            <div className="pt-0.5">
              <p className="text-sm font-semibold text-gray-800">{p.title}</p>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                {p.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-1">
        <PrimaryBtn onClick={onNext}>
          <span>{t.privacy_agree}</span>
          <ChevronRight size={18} />
        </PrimaryBtn>
      </div>
    </div>
  );
};

/** Step 3 – OTP Verification */
const Step3 = ({ form, onNext, t }) => {
  const [otp, setOtp] = useState(Array(6).fill(''));
  const [error, setError] = useState('');
  const [expired, setExpired] = useState(false);
  const [loading, setLoading] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  const updateOtp = (newOtp) => {
    setOtp(newOtp);
    setError('');
    if (newOtp.every((v) => v !== '')) submitOtp(newOtp.join(''));
  };

  const handleChange = (el, i) => {
    if (!/^\d?$/.test(el.value)) return;
    const next = [...otp];
    next[i] = el.value;
    setOtp(next);
    setError('');
    if (el.value && i < 5) refs.current[i + 1]?.focus();
    if (next.every((v) => v !== '')) submitOtp(next.join(''));
  };

  const handleKeyDown = (e, i) => {
    if (e.key === 'Backspace') {
      setError('');
      if (!otp[i] && i > 0) {
        const next = [...otp];
        next[i - 1] = '';
        setOtp(next);
        refs.current[i - 1]?.focus();
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const digits = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6);
    if (!digits) return;
    const next = Array(6).fill('');
    digits.split('').forEach((d, i) => {
      next[i] = d;
    });
    const focusIdx = next.findIndex((v) => v === '');
    refs.current[focusIdx === -1 ? 5 : focusIdx]?.focus();
    updateOtp(next);
  };

  const submitOtp = async (code) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    onNext();
  };

  const handleResend = () => {
    setOtp(Array(6).fill(''));
    setError('');
    setExpired(false);
    setTimerKey((k) => k + 1);
    refs.current[0]?.focus();
  };

  const isComplete = otp.every((v) => v !== '');

  return (
    <div className="space-y-7">
      <div>
        <StepIcon>
          <ShieldCheck size={24} />
        </StepIcon>
        <h2 className="text-[22px] font-bold text-gray-900 tracking-tight leading-snug">
          {t.step3_title}
        </h2>
        <p className="text-base text-gray-500 mt-2 leading-relaxed">
          {t.step3_subtitle}{' '}
          <span className="font-semibold text-gray-800" dir="ltr">
            {form.countryCode} {form.phone}
          </span>
        </p>
      </div>

      <div>
        {/* OTP Boxes */}
        <div className="flex gap-2" onPaste={handlePaste}>
          {otp.map((val, i) => (
            <input
              key={i}
              ref={(el) => (refs.current[i] = el)}
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              maxLength={1}
              value={val}
              aria-label={`Digit ${i + 1} of 6`}
              onChange={(e) => handleChange(e.target, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={`flex-1 h-[60px] text-center text-xl font-bold rounded-2xl border outline-none
                transition-all duration-150 min-w-0
                focus:ring-2 focus:ring-blue-500/20 focus:ring-offset-0
                ${
                  error
                    ? 'border-red-400 bg-red-50 text-red-600'
                    : val
                    ? 'border-blue-500 text-white'
                    : 'border-gray-200 bg-gray-50 text-gray-900 focus:border-blue-400 focus:bg-white'
                }`}
              style={
                val && !error
                  ? {
                      background: BRAND_GRADIENT,
                      boxShadow: '0 2px 8px rgba(37,99,235,0.3)',
                    }
                  : {}
              }
            />
          ))}
        </div>

        {error && (
          <p
            className="text-sm text-red-500 font-medium text-center mt-3 flex items-center justify-center gap-1.5"
            role="alert"
          >
            <AlertCircle size={14} />
            {t.otp_error}
          </p>
        )}

        {/* Timer + Resend row */}
        <div className="flex items-center justify-between mt-4">
          <span className="flex items-center gap-1.5 text-sm text-gray-400">
            <Clock size={13} />
            {t.otp_expires}{' '}
            {expired ? (
              <span className="font-semibold text-red-500">Expired</span>
            ) : (
              <Countdown
                key={timerKey}
                initialSecs={300}
                onExpire={() => setExpired(true)}
              />
            )}
          </span>
          <button
            type="button"
            onClick={handleResend}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors
              focus:outline-none focus:underline"
          >
            {t.otp_resend}
          </button>
        </div>
      </div>

      <div className="pt-1">
        <PrimaryBtn
          onClick={() => submitOtp(otp.join(''))}
          loading={loading}
          disabled={!isComplete || loading}
        >
          {!loading && (
            <>
              <span>{t.btn_continue}</span>
              <ChevronRight size={18} />
            </>
          )}
        </PrimaryBtn>
      </div>

      <TrustStrip />
    </div>
  );
};

/** Step 4 – Health Profile */
const Step4 = ({ form, setForm, onNext, t, lang }) => {
  const [sensOpen, setSensOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const label = (c) => (lang === 'en' ? c.en : c.bn);

  const toggle = (id) => {
    setForm((prev) => {
      let c = [...prev.conditions];
      if (id === 'none') {
        c = c.includes('none') ? [] : ['none'];
      } else {
        c = c.filter((x) => x !== 'none');
        c = c.includes(id) ? c.filter((x) => x !== id) : [...c, id];
      }
      return { ...prev, conditions: c };
    });
  };

  const handleComplete = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    onNext();
  };

  const hasSelection = form.conditions.length > 0;

  return (
    <div className="space-y-6">
      <div>
        <StepIcon>
          <Activity size={24} />
        </StepIcon>
        <h2 className="text-[22px] font-bold text-gray-900 tracking-tight leading-snug">
          {t.step4_title}
        </h2>
        <p className="text-base text-gray-500 mt-2 leading-relaxed">
          {t.step4_subtitle}
        </p>
      </div>

      <div className="space-y-5">
        {/* General conditions – 2 column grid */}
        <fieldset>
          <legend className="text-[9px] font-bold text-gray-400 tracking-widest uppercase mb-3">
            {t.cond_general}
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {CONDITIONS_GENERAL.map((c) => (
              <Chip
                key={c.id}
                label={label(c)}
                selected={form.conditions.includes(c.id)}
                onClick={() => toggle(c.id)}
              />
            ))}
          </div>
        </fieldset>

        {/* Sensitive conditions – collapsible */}
        <div>
          <button
            type="button"
            onClick={() => setSensOpen((o) => !o)}
            aria-expanded={sensOpen}
            className="flex items-center justify-between w-full mb-3
              focus:outline-none focus:underline"
          >
            <span className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">
              {t.cond_sensitive}
            </span>
            <ChevronRight
              size={13}
              className={`text-gray-400 transition-transform duration-200 ${
                sensOpen ? 'rotate-90' : ''
              }`}
            />
          </button>
          <div
            className="grid grid-cols-2 gap-2 overflow-hidden transition-all duration-300"
            style={{
              maxHeight: sensOpen ? '200px' : '0',
              opacity: sensOpen ? 1 : 0,
            }}
          >
            {CONDITIONS_SENSITIVE.map((c) => (
              <Chip
                key={c.id}
                label={label(c)}
                selected={form.conditions.includes(c.id)}
                onClick={() => toggle(c.id)}
              />
            ))}
          </div>
        </div>

        {/* None of the above */}
        <Chip
          label={t.none_above}
          selected={form.conditions.includes('none')}
          onClick={() => toggle('none')}
        />

        {/* Additional history textarea */}
        <div className="pt-2 space-y-1.5 border-t border-gray-100">
          <label className="block text-[11px] font-bold text-gray-500 tracking-widest uppercase">
            {t.add_history}
          </label>
          <textarea
            rows={3}
            placeholder={t.add_placeholder}
            value={form.additionalHistory}
            onChange={(e) =>
              setForm((p) => ({ ...p, additionalHistory: e.target.value }))
            }
            className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-2xl
              p-4 outline-none resize-none transition-all duration-200
              focus:ring-2 focus:ring-blue-500/15 focus:border-blue-400 focus:bg-white"
          />
          <p className="text-[11px] text-gray-400 leading-relaxed">
            {t.add_note}
          </p>
        </div>
      </div>

      <div className="pt-1 space-y-2">
        <PrimaryBtn
          onClick={handleComplete}
          loading={loading}
          disabled={!hasSelection || loading}
        >
          {!loading && (
            <>
              <span>{t.btn_complete}</span>
              <Check size={17} />
            </>
          )}
        </PrimaryBtn>
        {!hasSelection && (
          <p className="text-xs text-gray-400 text-center">
            {t.btn_select_hint}
          </p>
        )}
      </div>

      <TrustStrip />
    </div>
  );
};

/** Step 5 – Success */
const Step5 = ({ t }) => (
  <div className="py-10 text-center space-y-6 flex flex-col items-center">
    <AnimatedCheckmark />

    <div style={{ animation: 'arrowFadeUp 0.5s ease-out 0.65s both' }}>
      <h2 className="text-[22px] font-bold text-gray-900 tracking-tight">
        {t.success_title}
      </h2>
      <p className="text-base text-gray-500 mt-2 max-w-[240px] mx-auto leading-relaxed">
        {t.success_subtitle}
      </p>
    </div>

    <div
      className="w-full space-y-3"
      style={{ animation: 'arrowFadeUp 0.5s ease-out 0.85s both' }}
    >
      <PrimaryBtn onClick={() => {}}>
        <span>{t.success_cta}</span>
        <ChevronRight size={18} />
      </PrimaryBtn>
      <button
        type="button"
        className="w-full py-3 text-sm font-medium text-gray-400 hover:text-gray-600
          transition-colors focus:outline-none focus:underline"
      >
        {t.success_skip}
      </button>
    </div>
  </div>
);

// ─── ROOT ─────────────────────────────────────────────────────────────────────

const TOTAL = 4; // steps before success

export default function ArrowHealthOnboarding() {
  const defaultLoc = detectDefaultLocale();
  const [step, setStep] = useState(1);
  const [lang, setLang] = useState(defaultLoc.lang);
  const [visible, setVisible] = useState(true);
  const [dir, setDir] = useState('forward');

  const [form, setForm] = useState({
    countryCode: defaultLoc.code,
    phone: '',
    email: '',
    conditions: [],
    additionalHistory: '',
  });

  const t = T[lang];

  const goTo = useCallback((next, direction = 'forward') => {
    setDir(direction);
    setVisible(false);
    setTimeout(() => {
      setStep(next);
      setVisible(true);
    }, 300); // Matched to CSS transition duration
  }, []);

  const next = useCallback(() => goTo(step + 1, 'forward'), [step, goTo]);
  const prev = useCallback(() => goTo(step - 1, 'back'), [step, goTo]);

  const progLabels = [
    t.prog_account,
    t.prog_privacy,
    t.prog_verify,
    t.prog_profile,
  ];
  const isSuccess = step === 5;
  const showHeader = !isSuccess;

  // Refined Apple-like spring transitions
  const contentStyle = {
    transition:
      'opacity 300ms cubic-bezier(0.32, 0.72, 0, 1), transform 300ms cubic-bezier(0.32, 0.72, 0, 1)',
    opacity: visible ? 1 : 0,
    transform: visible
      ? 'translateX(0)'
      : dir === 'forward'
      ? 'translateX(-20px)'
      : 'translateX(20px)',
  };

  return (
    <div
      lang={lang}
      className="min-h-screen flex items-center justify-center p-0 sm:p-4 font-sans selection:bg-blue-100 selection:text-blue-900"
      style={{ background: PAGE_BG }}
    >
      {/* Global keyframes */}
      <style>{`
        @keyframes arrowCircleDraw {
          from { stroke-dashoffset: 251.33; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes arrowCheckPop {
          from { transform: scale(0) rotate(-10deg); opacity: 0; }
          to   { transform: scale(1) rotate(0deg);   opacity: 1; }
        }
        @keyframes arrowFadeUp {
          from { transform: translateY(14px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        :lang(bn) { line-height: 1.85; letter-spacing: 0; }
      `}</style>

      {/* Card */}
      <div
        className="w-full max-w-md bg-white flex flex-col
          min-h-screen sm:min-h-0 sm:max-h-[860px] overflow-y-auto
          sm:rounded-[28px]"
        style={{ boxShadow: CARD_SHADOW }}
      >
        {/* ── Header ── */}
        {showHeader && (
          <div className="px-7 pt-10 pb-2 flex items-center justify-between flex-shrink-0">
            {/* Back button / spacer */}
            <div className="w-10 h-10">
              {step > 1 && (
                <button
                  type="button"
                  onClick={prev}
                  aria-label={t.go_back}
                  className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center
                    text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  <ArrowLeft size={18} />
                </button>
              )}
            </div>

            {/* Logo */}
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: BRAND_GRADIENT }}
              >
                <Heart size={14} className="text-white" fill="white" />
              </div>
              <span className="text-sm font-bold text-gray-800 tracking-tight">
                Arrow Health
              </span>
            </div>

            {/* Language toggle */}
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'en' ? 'bn' : 'en'))}
              aria-label={t.switch_lang}
              className="flex items-center gap-1.5 bg-gray-50 px-3 py-[7px] rounded-full border border-gray-100
                hover:bg-blue-50 transition-all duration-200 group
                focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            >
              <Globe
                size={13}
                className="text-gray-400 group-hover:text-blue-600 transition-colors"
              />
              <span className="text-[11px] font-bold tracking-widest text-gray-600 group-hover:text-blue-600 transition-colors">
                {lang === 'en' ? 'বাং' : 'EN'}
              </span>
            </button>
          </div>
        )}

        {/* ── Progress Bar ── */}
        {!isSuccess && <ProgressBar step={step} labels={progLabels} />}

        {/* ── Content ── */}
        <div
          className="flex-1 px-7 py-6"
          style={contentStyle}
          aria-live="polite"
        >
          {step === 1 && (
            <Step1 form={form} setForm={setForm} onNext={next} t={t} />
          )}
          {step === 2 && <Step2 onNext={next} t={t} />}
          {step === 3 && <Step3 form={form} onNext={next} t={t} />}
          {step === 4 && (
            <Step4
              form={form}
              setForm={setForm}
              onNext={next}
              t={t}
              lang={lang}
            />
          )}
          {step === 5 && <Step5 t={t} />}
        </div>
      </div>
    </div>
  );
}