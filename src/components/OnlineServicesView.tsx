import { useEffect, useRef, useState } from 'react';
import {
  Search,
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  MapPin,
  X,
} from 'lucide-react';
import {
  AppFeatureId,
  CommuterCategory,
  DISTANCE_FARE_BANDS,
  FareCalculatorPreset,
  ScreenId,
} from '../data/simplygoData';
import {
  SINGAPORE_STOPS,
  SingaporeStop,
  estimateTransitDistanceKm,
  findMatchingStops,
} from '../data/singaporeStops';
import { ScreenBreadcrumb } from './ScreenBreadcrumb';

interface OnlineServicesViewProps {
  initialFarePreset?: FareCalculatorPreset;
  onNavigate: (screen: ScreenId, appFeature?: AppFeatureId) => void;
}

const ROUTE_PRESETS: {
  label: string;
  km: number;
  boardingId?: string;
  alightingId?: string;
}[] = [
  { label: 'Short Hop (2.5 km)', km: 2.5 },
  {
    label: 'Paya Lebar → Raffles Place (6.8 km)',
    km: 6.8,
    boardingId: 'paya-lebar',
    alightingId: 'raffles-place',
  },
  {
    label: 'Tampines → City Hall (14.5 km)',
    km: 14.5,
    boardingId: 'tampines',
    alightingId: 'city-hall',
  },
  {
    label: 'Jurong East → Changi Airport (28.0 km)',
    km: 28.0,
    boardingId: 'jurong-east',
    alightingId: 'changi-airport',
  },
];

const STATUS_RECORDS: Record<
  string,
  {
    applicant: string;
    cardType: string;
    status: string;
    detail: string;
  }
> = {
  'SG-2026-88412': {
    applicant: 'Chua Jia Yu',
    cardType: 'SimplyGo Adult Monthly Travel Card',
    status: 'Approved & Mailed',
    detail:
      'Sent via SingPost registered mail · Expected delivery in 2 working days.',
  },
  'SG-2026-51209': {
    applicant: 'Tan Wei Ming',
    cardType: 'Undergraduate Student Concession Card',
    status: 'Ready for Collection',
    detail: 'Available at Somerset SimplyGo Ticketing Service Centre.',
  },
};

function StopSearchInput({
  id,
  label,
  placeholder,
  selectedStop,
  onSelectStop,
}: {
  id: string;
  label: string;
  placeholder: string;
  selectedStop: SingaporeStop | null;
  onSelectStop: (stop: SingaporeStop | null) => void;
}) {
  const [inputText, setInputText] = useState(
    selectedStop
      ? `${selectedStop.name}${selectedStop.code ? ` (${selectedStop.code})` : ''}`
      : ''
  );
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputText(
      selectedStop
        ? `${selectedStop.name}${selectedStop.code ? ` (${selectedStop.code})` : ''}`
        : ''
    );
  }, [selectedStop]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const matches = findMatchingStops(inputText, 8);

  return (
    <div className="relative" ref={containerRef}>
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-slate-600 mb-1"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <MapPin className="w-4 h-4 text-[#316aa1] absolute left-3 pointer-events-none" />
        <input
          id={id}
          type="text"
          value={inputText}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setInputText(e.target.value);
            setOpen(true);
            if (selectedStop) onSelectStop(null);
          }}
          placeholder={placeholder}
          className="w-full pl-9 pr-8 py-2.5 bg-white border border-slate-300 focus:border-[#316aa1] rounded-lg text-sm text-[#142333] focus:outline-none"
        />
        {(inputText || selectedStop) && (
          <button
            type="button"
            onClick={() => {
              setInputText('');
              onSelectStop(null);
              setOpen(true);
            }}
            className="absolute right-2 p-1 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
            aria-label={`Clear ${label}`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg z-20 max-h-56 overflow-y-auto">
          {matches.length === 0 ? (
            <p className="p-3 text-xs text-slate-500">
              No Singapore MRT/LRT or bus interchange matched "{inputText}". Try station name or code (e.g. Tampines, NS23, Boon Lay).
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {matches.map((stop) => (
                <li key={stop.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectStop(stop);
                      setInputText(
                        `${stop.name}${stop.code ? ` (${stop.code})` : ''}`
                      );
                      setOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-2 hover:bg-[#ebf2f9]/70 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="text-sm font-semibold text-[#142333] block truncate">
                        {stop.name}
                      </span>
                      <span className="text-[11px] text-slate-500 block truncate">
                        {stop.type} · {stop.lines}
                      </span>
                    </div>
                    {stop.code && (
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[11px] font-mono font-semibold text-[#316aa1] shrink-0">
                        {stop.code}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function OnlineServicesView({
  initialFarePreset,
  onNavigate,
}: OnlineServicesViewProps) {
  const initialBoarding = initialFarePreset?.boardingStopId
    ? SINGAPORE_STOPS.find((s) => s.id === initialFarePreset.boardingStopId) ??
      null
    : null;
  const initialAlighting = initialFarePreset?.alightingStopId
    ? SINGAPORE_STOPS.find((s) => s.id === initialFarePreset.alightingStopId) ??
      null
    : null;

  const initialDistance =
    initialBoarding && initialAlighting
      ? estimateTransitDistanceKm(initialBoarding, initialAlighting)
      : 6.8;

  const [boardingStop, setBoardingStop] = useState<SingaporeStop | null>(
    initialBoarding
  );
  const [alightingStop, setAlightingStop] = useState<SingaporeStop | null>(
    initialAlighting
  );
  const [distanceKm, setDistanceKm] = useState<number>(initialDistance);
  const [commuterType, setCommuterType] = useState<CommuterCategory>(
    initialFarePreset?.commuterType ?? 'adult'
  );
  const [pre745am, setPre745am] = useState<boolean>(
    initialFarePreset?.pre745am ?? false
  );
  const [showPrePeakHelp, setShowPrePeakHelp] = useState<boolean>(false);

  const [refInput, setRefInput] = useState<string>('SG-2026-88412');
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusResult, setStatusResult] = useState<
    (typeof STATUS_RECORDS)[string] | null
  >(STATUS_RECORDS['SG-2026-88412']);

  const handleSelectBoarding = (stop: SingaporeStop | null) => {
    setBoardingStop(stop);
    if (stop && alightingStop) {
      setDistanceKm(estimateTransitDistanceKm(stop, alightingStop));
    }
  };

  const handleSelectAlighting = (stop: SingaporeStop | null) => {
    setAlightingStop(stop);
    if (boardingStop && stop) {
      setDistanceKm(estimateTransitDistanceKm(boardingStop, stop));
    }
  };

  const handleSwapStops = () => {
    setBoardingStop(alightingStop);
    setAlightingStop(boardingStop);
  };

  const matchedBand =
    DISTANCE_FARE_BANDS.find((b) => distanceKm <= b.maxKm) ??
    DISTANCE_FARE_BANDS[DISTANCE_FARE_BANDS.length - 1];

  const baseFare = matchedBand[commuterType];
  const discount = pre745am ? Math.min(0.5, baseFare - 0.1) : 0;
  const finalFare = Math.max(0.1, baseFare - discount);

  const lookupReference = (raw: string) => {
    const key = raw.trim().toUpperCase();
    if (!key) {
      setStatusError(
        'Please enter your application reference number (for example: SG-2026-88412).'
      );
      setStatusResult(null);
      return;
    }
    const found = STATUS_RECORDS[key];
    if (found) {
      setStatusError(null);
      setStatusResult(found);
    } else {
      setStatusError(
        `We couldn't find an application matching "${key}". Reference numbers use the format SG-YYYY-NNNNN.`
      );
      setStatusResult(null);
    }
  };

  const handleStatusCheck = (e: React.FormEvent) => {
    e.preventDefault();
    lookupReference(refInput);
  };

  return (
    <section className="py-10 lg:py-12 bg-slate-50 min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <ScreenBreadcrumb
          currentLabel="Online Services"
          subLabel="Fare Calculator & Card Status"
          onBackHome={() => onNavigate('home')}
        />

        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#3f84c5]">
            SimplyGo Digital e-Services
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#142333] mt-1">
            Fare Calculator & Online Card Services
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Enter your boarding and alighting station or bus stop across Singapore to calculate exact fares, or check your concession card application progress.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Distance-Based Fare Calculator */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#142333]">
                Bus & MRT Distance Fare Calculator
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Covers basic bus services and MRT/LRT trains in one connected journey (up to 5 transfers).
              </p>
            </div>

            {/* Category Selector (Plain Language) */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-600 block">
                1. Who is travelling?
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'adult', label: 'Adult (Card / Bank)' },
                  { id: 'student', label: 'Student' },
                  { id: 'seniorPwd', label: 'Senior / Persons with Disabilities' },
                  { id: 'wtcs', label: 'Workfare Transport (WTCS)' },
                ].map((cat) => {
                  const isSelected = commuterType === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCommuterType(cat.id as CommuterCategory)}
                      className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#316aa1] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-[#ebf2f9] hover:text-[#316aa1]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Boarding & Alighting Station / Bus Stop Inputs */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-600 block">
                2. Enter Boarding & Alighting Station / Stop (Singapore-wide)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-end">
                <StopSearchInput
                  id="boarding-stop-input"
                  label="Boarding Station / Bus Stop"
                  placeholder="e.g. Tampines, Somerset, NS23..."
                  selectedStop={boardingStop}
                  onSelectStop={handleSelectBoarding}
                />

                <button
                  type="button"
                  onClick={handleSwapStops}
                  disabled={!boardingStop && !alightingStop}
                  className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-[#ebf2f9] text-[#316aa1] transition-colors self-end justify-self-center disabled:opacity-40 cursor-pointer"
                  aria-label="Swap boarding and alighting stops"
                  title="Swap stations"
                >
                  <ArrowUpDown className="w-4 h-4" />
                </button>

                <StopSearchInput
                  id="alighting-stop-input"
                  label="Alighting Station / Bus Stop"
                  placeholder="e.g. City Hall, Raffles Place..."
                  selectedStop={alightingStop}
                  onSelectStop={handleSelectAlighting}
                />
              </div>

              {boardingStop && alightingStop && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-[#ebf2f9]/70 border border-[#316aa1]/20 text-xs">
                  <span className="font-semibold text-[#142333]">
                    Route: {boardingStop.name} → {alightingStop.name}
                  </span>
                  <span className="font-bold text-[#316aa1] tabular-nums">
                    Estimated Transit Distance: ~{distanceKm.toFixed(1)} km
                  </span>
                </div>
              )}

              {/* Quick Sample Route Presets */}
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="text-[11px] font-medium text-slate-500 mr-1">
                  Sample routes:
                </span>
                {ROUTE_PRESETS.map((preset) => {
                  const active =
                    Math.abs(distanceKm - preset.km) < 0.05 &&
                    (!preset.boardingId ||
                      (boardingStop?.id === preset.boardingId &&
                        alightingStop?.id === preset.alightingId));
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setDistanceKm(preset.km);
                        if (preset.boardingId && preset.alightingId) {
                          setBoardingStop(
                            SINGAPORE_STOPS.find(
                              (s) => s.id === preset.boardingId
                            ) ?? null
                          );
                          setAlightingStop(
                            SINGAPORE_STOPS.find(
                              (s) => s.id === preset.alightingId
                            ) ?? null
                          );
                        } else {
                          setBoardingStop(null);
                          setAlightingStop(null);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#ebf2f9] border-[#316aa1] text-[#316aa1]'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-[#316aa1]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Distance Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-[#142333]">
                  Trip Distance {boardingStop && alightingStop ? '(Fine-tune)' : ''}
                </span>
                <span className="text-[#316aa1] tabular-nums">
                  {distanceKm.toFixed(1)} km ({matchedBand.label})
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={40}
                step={0.5}
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                className="w-full accent-[#316aa1] cursor-pointer"
                aria-label="Total journey distance in kilometers"
              />
            </div>

            {/* Morning Pre-Peak Toggle + Contextual Help */}
            <div className="p-4 rounded-xl bg-[#ebf2f9]/60 border border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-semibold text-[#142333]">
                      Morning Pre-Peak Rail Discount (Before 7:45 AM)
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowPrePeakHelp((prev) => !prev)}
                      className="text-slate-500 hover:text-[#316aa1] cursor-pointer"
                      aria-label="Explain morning pre-peak rail discount"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Save up to $0.50 on weekday MRT/LRT trips when tapping in before 7:45 AM.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPre745am((prev) => !prev)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                    pre745am
                      ? 'bg-[#316aa1] text-white'
                      : 'bg-white border border-slate-300 text-slate-700'
                  }`}
                >
                  {pre745am ? 'Applied' : 'Apply'}
                </button>
              </div>
              {showPrePeakHelp && (
                <p className="text-xs text-slate-600 bg-white border border-slate-200 rounded-lg p-2.5">
                  Discount applies automatically on weekday mornings (excluding public holidays) when your first tap-in at any MRT/LRT station is at or before 7:45 AM.
                </p>
              )}
            </div>

            {/* Result Summary */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              <div>
                <span className="text-xs text-slate-500 block">Standard Fare</span>
                <span className="text-lg font-bold text-[#142333] tabular-nums">
                  ${baseFare.toFixed(2)}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Pre-Peak Rebate</span>
                <span className="text-lg font-bold text-emerald-700 tabular-nums">
                  -${discount.toFixed(2)}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Estimated Total</span>
                <span className="text-2xl font-bold text-[#316aa1] tabular-nums">
                  ${finalFare.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Application Status Checker + Quick Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <div>
                <h2 className="text-xl font-bold text-[#142333]">
                  Check Concession Application Status
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Find your <span className="font-mono font-semibold text-[#142333]">SG-YYYY-NNNNN</span> reference ID in your SimplyGo confirmation email or SMS sent when you applied.
                </p>
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="text-xs text-slate-500">Try sample IDs:</span>
                  {Object.keys(STATUS_RECORDS).map((sampleId) => (
                    <button
                      key={sampleId}
                      type="button"
                      onClick={() => {
                        setRefInput(sampleId);
                        lookupReference(sampleId);
                      }}
                      className="px-2.5 py-1 rounded-md bg-[#ebf2f9] hover:bg-[#dce8f5] font-mono text-xs font-semibold text-[#316aa1] cursor-pointer"
                    >
                      {sampleId}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleStatusCheck} className="flex gap-2">
                <input
                  type="text"
                  value={refInput}
                  onChange={(e) => setRefInput(e.target.value)}
                  placeholder="e.g. SG-2026-88412"
                  className="flex-1 px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm font-mono focus:outline-none focus:border-[#316aa1]"
                  aria-label="Application reference number"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#316aa1] hover:bg-[#255582] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Check</span>
                </button>
              </form>

              {statusError && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2 text-xs sm:text-sm text-amber-900">
                  <div className="flex items-start gap-2 font-semibold">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{statusError}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-6">
                    <button
                      type="button"
                      onClick={() => {
                        setRefInput('SG-2026-88412');
                        lookupReference('SG-2026-88412');
                      }}
                      className="px-2.5 py-1 bg-white border border-amber-300 rounded-md text-xs font-semibold cursor-pointer"
                    >
                      Load Sample SG-2026-88412
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('locations')}
                      className="px-2.5 py-1 bg-white border border-amber-300 rounded-md text-xs font-semibold cursor-pointer"
                    >
                      Contact Support
                    </button>
                  </div>
                </div>
              )}

              {statusResult && (
                <div className="p-4 rounded-xl bg-[#ebf2f9]/70 border border-[#316aa1]/25 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#316aa1]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{statusResult.status}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#142333]">
                    {statusResult.cardType} · {statusResult.applicant}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {statusResult.detail}
                  </p>
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h3 className="text-base font-bold text-[#142333]">
                Self-Service e-Services
              </h3>
              {[
                {
                  label: 'Submit a Commuter Travel Claim',
                  feature: 'claims' as AppFeatureId,
                },
                {
                  label: 'Renew Monthly Concession Pass',
                  feature: 'concession' as AppFeatureId,
                },
                {
                  label: 'Verify Identity with Singpass',
                  feature: 'myinfo' as AppFeatureId,
                },
                {
                  label: 'Manage Motoring Service & EV Charging',
                  feature: 'motoring' as AppFeatureId,
                },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => onNavigate('app', link.feature)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 hover:border-[#316aa1] hover:bg-[#ebf2f9]/40 text-sm font-semibold text-[#142333] transition-colors cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#316aa1]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
