import { ECO_BIO_PRODUCTS, PET_PRODUCTS } from '../data/biotechData';

interface StorySceneBandsProps {
  petIndex: number;
  onSelectPet: (idx: number) => void;
  ecoBioIndex: number;
  onSelectEcoBio: (idx: number) => void;
}

export function StorySceneBands({
  petIndex,
  onSelectPet,
  ecoBioIndex,
  onSelectEcoBio,
}: StorySceneBandsProps) {
  const pet = PET_PRODUCTS[petIndex] || PET_PRODUCTS[0];
  const ecoBio = ECO_BIO_PRODUCTS[ecoBioIndex] || ECO_BIO_PRODUCTS[0];

  return (
    <>
      {/* Band A: Pet Care Real Scene */}
      <section
        id="pet-scene"
        className="relative flex min-h-[76vh] items-center overflow-hidden border-t border-teal-950/10 py-24 px-6 lg:px-12"
      >
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
          <img
            src={pet.img}
            alt={pet.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-1000"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-white/95 via-white/90 to-white/15 max-md:bg-white/90"
        />

        <div className="relative z-20 mx-auto w-full max-w-[1360px]">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-teal-700">
              03. 寵物微生態生技
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-teal-950 md:text-4xl">
              毛孩腸道與關節雙效守護
            </h2>

            <div className="mt-6 flex flex-wrap gap-6 border-b border-teal-950/12">
              <button
                type="button"
                onClick={() => onSelectPet(0)}
                className={`whitespace-nowrap border-b-2 pb-3 text-sm font-semibold transition-colors ${
                  petIndex === 0
                    ? 'border-teal-700 text-teal-800'
                    : 'border-transparent text-teal-900/55 hover:text-teal-800'
                }`}
              >
                寵益益生菌（腸道毛髮）
              </button>
              <button
                type="button"
                onClick={() => onSelectPet(1)}
                className={`whitespace-nowrap border-b-2 pb-3 text-sm font-semibold transition-colors ${
                  petIndex === 1
                    ? 'border-teal-700 text-teal-800'
                    : 'border-transparent text-teal-900/55 hover:text-teal-800'
                }`}
              >
                寵益固鈣旺（11合1關節）
              </button>
            </div>

            <div key={pet.name} className="animate-fade-slide mt-6">
              <h3 className="text-xl font-bold text-teal-800">{pet.name}</h3>

              <div className="mt-5 grid grid-cols-2 gap-6 border-y border-teal-950/12 py-4">
                <div>
                  <div className="font-mono text-lg font-semibold tabular-nums text-teal-800">
                    {pet.spec1}
                  </div>
                  <div className="text-xs text-teal-900/65">{pet.label1}</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-semibold tabular-nums text-teal-800">
                    {pet.spec2}
                  </div>
                  <div className="text-xs text-teal-900/65">{pet.label2}</div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-teal-900/85 md:text-base">
                {pet.desc}
              </p>
              <p className="mt-4 text-sm font-semibold text-teal-950">
                核心機能：{pet.benefits}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Band B: Livestock, Agriculture & Aquaculture Real Scene */}
      <section
        id="agri-aqua"
        className="relative flex min-h-[76vh] items-center overflow-hidden border-t border-teal-950/10 py-24 px-6 lg:px-12"
      >
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-sky-50 via-white to-emerald-50">
          <img
            src={ecoBio.img}
            alt={ecoBio.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-all duration-700"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-l from-white/95 via-white/90 to-white/15 max-md:bg-white/90"
        />

        <div className="relative z-20 mx-auto flex w-full max-w-[1360px] justify-end">
          <div className="w-full max-w-xl">
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-teal-700">
              04. 農畜水產永續製劑
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-teal-950 md:text-4xl">
              畜產、農業與水產生物製劑
            </h2>

            <div className="mt-6 flex flex-wrap gap-6 border-b border-teal-950/12">
              {['優利康（畜產）', '富力康（農業）', '善利康（水產）'].map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onSelectEcoBio(idx)}
                  className={`whitespace-nowrap border-b-2 pb-3 text-sm font-semibold transition-colors ${
                    ecoBioIndex === idx
                      ? 'border-teal-700 text-teal-800'
                      : 'border-transparent text-teal-900/55 hover:text-teal-800'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div key={ecoBio.name} className="animate-fade-slide mt-6">
              <h3 className="text-xl font-bold text-teal-800">{ecoBio.name}</h3>

              <div className="mt-5 grid grid-cols-2 gap-6 border-y border-teal-950/12 py-4">
                <div>
                  <div className="font-mono text-lg font-semibold tabular-nums text-teal-800">
                    {ecoBio.spec1}
                  </div>
                  <div className="text-xs text-teal-900/65">{ecoBio.label1}</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-semibold tabular-nums text-teal-800">
                    {ecoBio.spec2}
                  </div>
                  <div className="text-xs text-teal-900/65">{ecoBio.label2}</div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-teal-900/85 md:text-base">
                {ecoBio.desc}
              </p>
              <p className="mt-4 border-t border-amber-700/20 pt-3 text-xs leading-relaxed text-amber-900">
                {ecoBio.notice}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
