import { Award, CheckCircle2, Mail, Phone, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { OEM_STEPS, SCENES } from '../data/biotechData';

export function OemHorizon() {
  const [activeStep, setActiveStep] = useState(0);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [domain, setDomain] = useState('人體生技保健食品 OEM/ODM');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isValidPhone = /^[0-9+\-\s()]{7,18}$/.test(trimmedContact);

    if (!trimmedName) {
      setErrorMsg('請輸入聯絡人姓名或公司名稱。');
      return;
    }
    if (!isValidEmail && !isValidPhone) {
      setErrorMsg('請輸入有效的聯絡電話或電子信箱格式。');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <section
      id="oem-odm"
      className="relative overflow-hidden border-t border-teal-950/10 py-24 px-6 lg:px-12"
    >
      {/* Real Lab Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-teal-50 via-white to-sky-50">
        <img
          src={SCENES.lab}
          alt="台灣專業生技委託製造研發實驗室"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover brightness-105"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-white/95 via-white/90 to-white/96"
      />

      <div className="relative z-20 mx-auto max-w-[1360px]">
        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-teal-700">
          05. 專業委託製造 · OEM / ODM
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-teal-950 md:text-4xl">
          全方位生技代工製造服務平台
        </h2>
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-teal-900/80">
          提供各類人體生技食品、寵物、農畜與水產專用生物製劑客製化代工。所有代工產品皆依循專業研發流程、合規標示編修與嚴謹製程控管，助您打造市場信賴品牌。
        </p>

        {/* Interactive 4-Step Hairline Bar (Zero Cards) */}
        <div className="mt-12 grid grid-cols-1 border-y border-teal-950/12 sm:grid-cols-2 lg:grid-cols-4">
          {OEM_STEPS.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`border-b border-teal-950/10 p-6 text-left transition-colors sm:border-r sm:last:border-r-0 lg:border-b-0 ${
                  isActive ? 'bg-white/80' : 'hover:bg-white/50'
                }`}
              >
                <div
                  className={`mb-2 font-mono text-xs font-semibold tracking-wider ${
                    isActive ? 'text-teal-700' : 'text-teal-900/50'
                  }`}
                >
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-teal-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-teal-900/75">{item.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Awards + Direct Contact + Interactive Inquiry Form */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Awards & Direct Contact */}
          <div className="space-y-10 lg:col-span-6">
            <div className="flex flex-wrap gap-8">
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-amber-600/50 bg-amber-50/70 text-amber-700">
                  <Award className="h-7 w-7" />
                </div>
                <div>
                  <div className="text-base font-bold text-teal-950">國家品質金牌獎</div>
                  <div className="text-xs text-teal-900/65">中華民國優良廠商協會榮譽肯定</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-amber-600/50 bg-amber-50/70 text-amber-700">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <div>
                  <div className="text-base font-bold text-teal-950">教授群認證標章</div>
                  <div className="text-xs text-teal-900/65">Best Quality Guarantee</div>
                </div>
              </div>
            </div>

            <div className="border-t border-teal-950/12 pt-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-teal-700">
                專業生技諮詢 · 立即聯繫
              </p>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href="mailto:cjcuylw@gmail.com"
                  className="inline-flex items-center gap-3 text-lg font-semibold text-teal-950 transition-colors hover:text-teal-700"
                >
                  <Mail className="h-5 w-5 text-teal-700" />
                  <span>cjcuylw@gmail.com</span>
                </a>
                <a
                  href="tel:0970261158"
                  className="inline-flex items-center gap-3 font-mono text-lg font-semibold tabular-nums text-teal-950 transition-colors hover:text-teal-700"
                >
                  <Phone className="h-5 w-5 text-teal-700" />
                  <span>0970-261158</span>
                </a>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-teal-900/65">
                產地：台灣 TAIWAN · 保存方式：請置於陰涼乾燥處，避免高溫潮濕與陽光直射。
              </p>
            </div>
          </div>

          {/* Right: Validated OEM/ODM Lead Form */}
          <div className="border-t border-teal-950/12 pt-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:border-teal-950/12 lg:pt-0 lg:pl-12">
            <h3 className="text-xl font-bold text-teal-950">線上 OEM / ODM 配方需求單</h3>
            <p className="mt-1 text-sm text-teal-900/70">
              填寫合作需求，系統將立即為您整理代工諮詢摘要並提供快速寄信通道。
            </p>

            {submitted ? (
              <div className="mt-6 border border-teal-700/25 bg-teal-50/60 p-6">
                <div className="flex items-center gap-2 text-base font-semibold text-teal-800">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>已建立您的代工諮詢摘要</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-teal-900/85">
                  感謝 {name}，我們已備妥「{domain}」諮詢內容。您可直接點擊下方按鈕透過郵件傳送給專案顧問，或致電 0970-261158。
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:cjcuylw@gmail.com?subject=${encodeURIComponent(
                      `[生技代工諮詢] ${domain} - ${name}`
                    )}&body=${encodeURIComponent(
                      `聯絡人/公司：${name}\n聯絡方式：${contact}\n需求領域：${domain}\n備註說明：\n${notes}`
                    )}`}
                    className="rounded-full bg-teal-700 px-5 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
                  >
                    開啟郵件立即寄出
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setNotes('');
                    }}
                    className="rounded-full border border-teal-950/20 px-4 py-2 text-xs font-medium text-teal-950 hover:bg-white"
                  >
                    重新填寫
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="oem-name"
                      className="mb-1.5 block text-xs font-medium text-teal-900/80"
                    >
                      聯絡人姓名 / 公司名稱
                    </label>
                    <input
                      id="oem-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="例如：林先生 / 康健生醫"
                      className="w-full border border-teal-950/15 bg-white/85 px-3.5 py-2.5 text-sm text-teal-950 focus:border-teal-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="oem-contact"
                      className="mb-1.5 block text-xs font-medium text-teal-900/80"
                    >
                      聯絡電話或電子信箱
                    </label>
                    <input
                      id="oem-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="09xx-xxx-xxx 或 email"
                      className="w-full border border-teal-950/15 bg-white/85 px-3.5 py-2.5 text-sm text-teal-950 focus:border-teal-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="oem-domain"
                    className="mb-1.5 block text-xs font-medium text-teal-900/80"
                  >
                    委託開發領域
                  </label>
                  <select
                    id="oem-domain"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className="w-full border border-teal-950/15 bg-white/85 px-3.5 py-2.5 text-sm text-teal-950 focus:border-teal-700 focus:outline-none"
                  >
                    <option value="人體生技保健食品 OEM/ODM">人體生技保健食品 OEM/ODM</option>
                    <option value="寵物益生菌與關節保健代工">寵物益生菌與關節保健代工</option>
                    <option value="畜產・農業植物生物製劑代工">畜產・農業植物生物製劑代工</option>
                    <option value="水產養殖水質菌群製劑代工">水產養殖水質菌群製劑代工</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="oem-notes"
                    className="mb-1.5 block text-xs font-medium text-teal-900/80"
                  >
                    預計劑型、數量或配方構想（選填）
                  </label>
                  <textarea
                    id="oem-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="例如：膠囊或粉末鋁箔包、希望整合益生菌與草本植萃..."
                    className="w-full border border-teal-950/15 bg-white/85 px-3.5 py-2.5 text-sm text-teal-950 focus:border-teal-700 focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-rose-700">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="rounded-full bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  送出代工諮詢需求
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
