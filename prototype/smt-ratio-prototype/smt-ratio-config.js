export const STAGE_META = {
  pending_analysis: { label: 'Queued', badge: 'ds-badge--default', step: 1 },
  analyzing: { label: 'Analysing', badge: 'ds-badge--blue', step: 1 },
  undetermined: { label: 'Needs input', badge: 'ds-badge--red', step: 1 },
  pending_chart: { label: 'Select scenario', badge: 'ds-badge--purple', step: 1 },
  pending_report: { label: 'Validate evidence', badge: 'ds-badge--cyan', step: 2 },
  negotiating: { label: 'Negotiating', badge: 'ds-badge--orange', step: 3 },
  agreed: { label: 'Settled', badge: 'ds-badge--green', step: 4 },
  closed: { label: 'Closed', badge: 'ds-badge--neutral', step: 4 },
};

export const ACTIVITY_CATEGORY_BADGES = {
  ANALYSIS: 'ds-badge--blue',
  REPORT: 'ds-badge--cyan',
  NEGO: 'ds-badge--orange',
  NOTIFY: 'ds-badge--green',
  CHAT: 'ds-badge--purple',
  OTHER: 'ds-badge--default',
};

export const POLICY_DIRECTORY = {
  'POL-2026-8801': { customerName: 'Minh Quan Nguyen', plate: '51K-892.41', vehicle: 'Hyundai Tucson 2024' },
  'POL-2026-7742': { customerName: 'Thu Ha Tran', plate: '30H-441.20', vehicle: 'Kia K5 GT-Line' },
  'POL-2026-9105': { customerName: 'Ji-hoon Park', plate: '12가 3456', vehicle: 'Genesis G80' },
  'POL-2026-6620': { customerName: 'Hoang Nam Le', plate: '43A-558.19', vehicle: 'Mazda CX-5' },
};

export const SIMILAR_RESOLVED_CASES = {
  'KNIA-205': [
    { caseId: 'CASE-2026-0119', title: 'Gangnam Station late-red broadside', similarity: 0.94, baseRatio: '20 : 80', settledRatio: '10 : 90', disposition: 'Mutual settlement', resolvedDate: '2026-10-28', appliedModifiers: 'Counterparty red +10% (confirmed CCTV breach)', summary: 'Overhead signal log proved cross-traffic cleared stop bar 0.9s into red phase; counterparty accepted 10:90.' },
    { caseId: 'CASE-2026-0084', title: 'Teheran-ro dusk signal transition hit', similarity: 0.87, baseRatio: '20 : 80', settledRatio: '20 : 80', disposition: 'KNIA dispute committee', resolvedDate: '2026-09-14', appliedModifiers: 'None (0%)', summary: 'Maintained 20:80 baseline after dashcam verified steady speed at 44 km/h in 50 zone.' },
    { caseId: 'CASE-2025-0741', title: 'Yeoksam 4-lane green corridor impact', similarity: 0.79, baseRatio: '20 : 80', settledRatio: '25 : 75', disposition: 'Mutual settlement', resolvedDate: '2025-12-09', appliedModifiers: 'Insured +5% obstructed pillar view', summary: 'Small upward insured adjustment accepted where parked delivery van delayed cross-traffic detection.' },
  ],
  'KNIA-203': [
    { caseId: 'CASE-2026-0102', title: 'Banpo arterial full-red runner collision', similarity: 0.95, baseRatio: '10 : 90', settledRatio: '0 : 100', disposition: 'Mutual settlement', resolvedDate: '2026-10-11', appliedModifiers: 'Counterparty +10% extreme >1.5s red breach', summary: 'All-red clearance exceeded 1.5s with <0.6s reaction window; zero fault upheld on straight driver.' },
    { caseId: 'CASE-2026-0061', title: 'Jamsil wide junction red violation', similarity: 0.89, baseRatio: '10 : 90', settledRatio: '10 : 90', disposition: 'KNIA dispute committee', resolvedDate: '2026-08-19', appliedModifiers: 'None (0%)', summary: 'CCTV timestamp locked 1.3s all-red breach and legal corridor velocity.' },
  ],
  'KNIA-252': [
    { caseId: 'CASE-2026-0126', title: 'Olympic-daero unsignaled lateral cut-in', similarity: 0.92, baseRatio: '30 : 70', settledRatio: '20 : 80', disposition: 'Mutual settlement', resolvedDate: '2026-11-02', appliedModifiers: 'Counterparty +10% no turn signal', summary: 'Cam 1 frames confirmed inactive indicator across 18 frames prior to lane line cross.' },
    { caseId: 'CASE-2026-0073', title: 'Apgujeong expressway merge pinch', similarity: 0.84, baseRatio: '30 : 70', settledRatio: '30 : 70', disposition: 'Mutual settlement', resolvedDate: '2026-08-30', appliedModifiers: 'Baseline confirmed', summary: 'Both parties accepted standard 30:70 lane-change cut-in allocation without speed modifiers.' },
  ],
  'KNIA-401': [
    { caseId: 'CASE-2026-0110', title: 'Inner-ring standstill queue rear hit', similarity: 0.96, baseRatio: '0 : 100', settledRatio: '0 : 100', disposition: 'Mutual settlement', resolvedDate: '2026-10-20', appliedModifiers: 'None (0%)', summary: 'Brake lamps active 4.1s before contact; 100% trailing fault closed immediately.' },
    { caseId: 'CASE-2025-0912', title: 'Signal stop abrupt-brake dispute', similarity: 0.82, baseRatio: '0 : 100', settledRatio: '10 : 90', disposition: 'KNIA dispute committee', resolvedDate: '2025-11-18', appliedModifiers: 'Insured +10% unannounced stop check', summary: 'Committee assigned 10% only because lead vehicle stopped cleanly on flashing yellow without hazard.' },
  ],
  'KNIA-221': [
    { caseId: 'CASE-2026-0095', title: 'Mapo permissive green left turn', similarity: 0.91, baseRatio: '40 : 60', settledRatio: '35 : 65', disposition: 'Mutual settlement', resolvedDate: '2026-09-29', appliedModifiers: 'Counterparty +5% crossing speed', summary: 'Oncoming straight maintained green lane while left-turner crossed without gap clearance.' },
    { caseId: 'CASE-2025-0863', title: 'Hongdae multi-lane left-turn conflict', similarity: 0.85, baseRatio: '40 : 60', settledRatio: '40 : 60', disposition: 'KNIA dispute committee', resolvedDate: '2025-11-02', appliedModifiers: 'None (0%)', summary: 'Straight priority preserved at 40:60 under steady yellow-transition window.' },
  ],
  'KNIA-263': [
    { caseId: 'CASE-2026-0108', title: 'Seongsu rotary circulating priority', similarity: 0.9, baseRatio: '50 : 50', settledRatio: '40 : 60', disposition: 'Mutual settlement', resolvedDate: '2026-10-16', appliedModifiers: 'Counterparty +10% yield-line breach', summary: 'Circulating vehicle occupied inner lane 1.8s prior to entering vehicle crossing yield markings.' },
    { caseId: 'CASE-2025-0798', title: 'Rotary simultaneous two-lane merge', similarity: 0.81, baseRatio: '50 : 50', settledRatio: '50 : 50', disposition: 'Mutual settlement', resolvedDate: '2025-10-08', appliedModifiers: 'Baseline confirmed', summary: 'Equal comparative fault applied due to simultaneous lateral convergence.' },
  ],
  'KNIA-246': [
    { caseId: 'CASE-2026-0088', title: 'Seocho wide-median U-turn conflict', similarity: 0.91, baseRatio: '20 : 80', settledRatio: '20 : 80', disposition: 'Mutual settlement', resolvedDate: '2026-09-22', appliedModifiers: 'None (0%)', summary: 'U-turning party yielded poorly to far-lane straight traffic; 20:80 upheld.' },
    { caseId: 'CASE-2025-0820', title: 'Signalized U-turn outer-lane encroachment', similarity: 0.83, baseRatio: '20 : 80', settledRatio: '15 : 85', disposition: 'KNIA dispute committee', resolvedDate: '2025-10-25', appliedModifiers: 'Counterparty +5% wide turn sweep', summary: 'Swing-out into lane 2 added 5% counterparty responsibility.' },
  ],
  'KNIA-504': [
    { caseId: 'CASE-2026-0091', title: 'COEX underground bay backing impact', similarity: 0.93, baseRatio: '70 : 30', settledRatio: '70 : 30', disposition: 'Mutual settlement', resolvedDate: '2026-09-25', appliedModifiers: 'None (0%)', summary: 'Reversing vehicle bears primary lookout duty against aisle traffic.' },
    { caseId: 'CASE-2025-0774', title: 'Department store aisle reverse contact', similarity: 0.85, baseRatio: '70 : 30', settledRatio: '75 : 25', disposition: 'Mutual settlement', resolvedDate: '2025-09-30', appliedModifiers: 'Insured +5% continuous backing', summary: 'Reverse gear engaged continuously despite approaching headlights in aisle mirror.' },
  ],
};

