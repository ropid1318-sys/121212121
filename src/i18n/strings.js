/** Korean UI via BMP escapes (portable in ASCII source files) */
export const S = {
  tabs: {
    home: '\uD648',
    sto: 'STO\uBC1C\uD589',
    bundle: '\uACF5\uB3D9\uB9E4\uB3C4',
    tax: '\uC138\uAE08\u00B7\uBC95\uB960',
    assets: '\uC790\uC0B0',
  },
  login: {
    subtitle: '\uD1A0\uC9C0\uBCF4\uC0C1 STO \u00B7 MTS',
    email: '\uC544\uC774\uB514 (\uC774\uBA54\uC77C)',
    password: '\uBE44\uBC00\uBC88\uD638',
    submit: '\uB85C\uADF8\uC778',
    face: '\uC5BC\uAD74 \uC778\uC2DD',
    fingerprint: '\uC9C0\uBB38 \uC778\uC2DD',
    bioDemo:
      '\uAE30\uAE30 \uC0DD\uCCB4 \uC778\uC99D(WebAuthn) \uC5F0\uB3D9 \uB370\uBAA8\uC785\uB2C8\uB2E4.',
    socialTitle: '\uC18C\uC15C \u00B7 \uACF5\uB3D9\uC778\uC99D',
    kakao: '\uCE74\uCE74\uC624',
    naver: '\uB124\uC774\uBC84',
    cert: '\uACF5\uB3D9\uC778\uC99D',
    socialNote: (p) =>
      `${p} \uC5F0\uB3D9\uC740 Supabase OAuth \uC124\uC815 \uD6C4 \uD65C\uC131\uD654\uB429\uB2C8\uB2E4.`,
    signupPrompt: '\uCC98\uC74C\uC774\uC2E0\uAC00\uC694?',
    signupLink: '\uACC4\uC88C \uAC1C\uC124',
    supabaseOff:
      'Supabase \uBBF8\uC124\uC815 \uC2DC \uB370\uBAA8 \uB85C\uADF8\uC778\uC73C\uB85C \uC9C4\uD589\uD569\uB2C8\uB2E4.',
  },
  home: {
    kpiTitle: '\uC2DC\uC7A5 KPI',
    kpiLh: 'LH \uC5F0\uAC04 \uCD5C\uB300 \uBCF4\uC0C1\uAE08',
    kpiLhSub: '\uC2DC\uC7A5 \uB370\uBAA8(\uC608\uC2DC)',
    kpiYield: 'STO \uC218\uC775\uB960',
    kpiYieldSub: '\uC608\uC2DC \uC9C0\uD45C',
    kpiBuffer: '\uC548\uC804\uBC84\uD37C',
    kpiBufferSub: '\uAD6C\uC870\uC801 \uBC84\uD37C',
    phaseTitle: 'Phase \uB85C\uB4DC\uB9F5',
    phaseBefore: '\uBCF4\uC0C1 \uC804',
    phaseBeforeDesc: '\uAC10\uC815\u00B7\uAD6C\uC870\uD654\u00B7\uD55C\uB3C4\uC0B0\uC815',
    phaseDuring: '\uBCF4\uC0C1 \uC2DC',
    phaseDuringDesc: '\uC218\uC6A9\uC7AC\uACB0\u00B7STO \uBC1C\uD589',
    phaseAfter: '\uBCF4\uC0C1 \uD6C4',
    phaseAfterDesc: '\uC7AC\uD22C\uC790\u00B7\uBC30\uB2F9\u00B7\uC0C1\uD658',
    partnersTitle: '3\uAC01 \uD30C\uD2B8\uB108\uC2ED',
    hw: '\uD55C\uD654\uD22C\uC790\uC99D\uAD8C',
    hwRole:
      'STO \uACC4\uC88C\uAD00\uB9AC\uAE30\uAD00, \uC0C1\uD488 \uAD6C\uC870\uD654, MMF\u00B7\uCC45\uAD8C\u00B7\uB7A9 \uC7AC\uD22C\uC790 \uC5F0\uACB0',
    law: '\uBC95\uBB34\uBC95\uC778 \uACE0\uAD6C\uB824',
    lawRole:
      '\uAC10\uC815\uAC00 \uC815\uBC00 \uBD84\uC11D, \uC218\uC6A9\uC7AC\uACB0\u00B7\uC774\uC758\uC7AC\uACB0 \uC8FC\uB3C4, \uCC45\uAD8C\uC591\uB3C4\u00B7\uB2F4\uBCF4\uB4F1\uAE30',
    taxFirm: '\uC138\uBB34\uBC95\uC778 \uB2E4\uC194',
    taxFirmRole:
      '\uC591\uB3C4\uC138\u00B7\uC870\uC138, \uC218\uB839 \uC720\uD615\uBCC4 \uC138\uAE08 \uC124\uACC4',
    landFiTitle: 'LAND-FI',
    landFiRole:
      '\uC2A4\uB9C8\uD2B8 \uCEE8\uD2B8\uB799\uD2B8 \uAD6C\uD604, AI \uC138\uAE08 \uC2DC\uBBAC, \uD50C\uB7AB\uD3FC \uC6B4\uC601',
    riskTitle: '\uB9AC\uC2A4\uD06C \u00B7 \uBC95\uC801 \uC900\uAC70',
    riskLtv: 'LTV 70% \uCEA1: \uC2A4\uB9C8\uD2B8 \uCEE8\uD2B8\uB799\uD2B8\uB85C \uAC15\uC81C',
    riskTrust: '\uB3C4\uC0B0 \uACA9\uB9AC: \uC2E0\uD1B5 \uAD6C\uC870 \uC801\uC6A9',
    riskNotice:
      '\uCC45\uAD8C\uC591\uB3C4 \uD1B5\uC9C0: \uBBFC\uBC95 450\uC870 \uAE30\uBC18',
    riskReg:
      '\uADDC\uC81C \uC900\uC218: \uAE08\uC735\uC704 \uC0CC\uB4DC\uBC15\uC2A4 + \uD55C\uD654\uD22C\uC790\uC99D\uAD8C \uACC4\uC88C\uAD00\uB9AC',
    riskFoot:
      '\uD601\uC2E0\uAE08\uC735\uC11C\uBE44\uC2A4 \uC9C0\uC815 \u00B7 \uC790\uBCF8\uC2DC\uC7A5\uBC95(STO) \u00B7 \uC804\uC790\uC99D\uAD8C\uBC95 \u00B7 \uD22C\uC790\uC790 \uBCF4\uD638(\uD55C\uB3C4\u00B7\uC124\uBA85\uC758\uBB34)',
  },
  sto: {
    title: 'STO \uBC1C\uD589',
    sliderLabel: '\uC608\uC0C1 \uBCF4\uC0C1 \uAC00\uC561',
    range: '1\uC5B5~100\uC5B5 \uC6D0',
    mortgage: '\uADFC\uC800\uB2F9 \uAE08\uC561',
    ownerType: '\uC18C\uC720 \uC720\uD615',
    individual: '\uAC1C\uC778',
    corporate: '\uBC95\uC778',
    totalValue: '\uCD1D \uC790\uC0B0 \uAC00\uCE58',
    mortgageDed: '\uADFC\uC800\uB2F9 \uACF5\uC81C',
    buffer: '\uC548\uC804 \uBC84\uD37C 33%',
    maxLimit: '\uCD5C\uB300 \uBC1C\uD589 \uD55C\uB3C4',
    ltvNote: (v) => `LTV \uC0C1\uD55C: ${v} \u00D7 70%`,
    formulaNote:
      '\uD55C\uB3C4 = \uBCF4\uC0C1\uAC00\uC561 \u2212 \uADFC\uC800\uB2F9 \u2212 (\uBCF4\uC0C1\uAC00\uC561 \u00D7 33%)',
  },
  bundle: {
    title: '\uD1A0\uC9C0\uBCF4\uC0C1\uCC45\uAD8C \uACF5\uB3D9\uB9E4\uB3C4',
    banner:
      '\uC791\uC740 \uC870\uAC01\uC744 \uBAA8\uC544 \uD558\uB098\uC758 \uAC70\uB300\uD55C \uD611\uC0C1\uB825\uC73C\uB85C',
    steps: [
      '\uC870\uAC01\uC218\uC9D1',
      'Bundle\uAD6C\uC131',
      '\uAE30\uAD00\uD611\uC0C1',
      '\uC644\uB8CC',
    ],
    listTitle: '\uCC38\uC5EC \uC9C0\uC8FC',
    compareTitle: '\uC2E4\uC218\uB839\uC561 \uBE44\uAD50',
    individualDisc: '\uAC1C\uBCC4 \uB9E4\uB3C4',
    individualRate: '\uD560\uC778\uC728 6% (\uC7A5\uB0B4 \uCC45\uAD8C\uC2DC\uC7A5)',
    bundleDisc: '\uACF5\uB3D9 \uB9E4\uB3C4',
    bundleRate: '\uD560\uC778\uC728 3% (\uC7A5\uC678 \uCC45\uAD8C\uC2DC\uC7A5)',
    extra: '\uCD94\uAC00 \uC218\uB839\uC561',
    extraFormula: '\uBC88\uB4E4\uD569\uACC4 \u00D7 (12% \u2212 3%)',
    cta: '\uACF5\uB3D9\uB9E4\uB3C4 \uC2E4\uD589',
    anim: [
      '\uBC88\uB4E4 \uAD6C\uC131 \uC911\u2026',
      '\uAE30\uAD00 \uD611\uC0C1 \uC694\uCCAD\u2026',
      '\uCCB4\uACB0 \uC644\uB8CC',
    ],
  },
  tax: {
    title: '\uC138\uAE08 \u00B7 \uBC95\uB960',
    typeCash: '\uD604\uAE08',
    typeBond: '\uCC45\uAD8C',
    compAmount: '\uBCF4\uC0C1\uAE08\uC561(\uC591\uB3C4\uAC00\uC561)',
    acqCost: '\uCDE8\uB4DD\uAC00\uC561',
    expense: '\uD544\uC694\uACBD\uBE44',
    holdYears: '\uBCF4\uC720\uAE30\uAC04(\uC7A5\uAE30\uBCF4\uC720\uACF5\uC81C)',
    taxBase: '\uACFC\uC138\uD45C\uC900(\uC608\uC2DC\uC2DD)',
    taxBaseNote: '(\uBCF4\uC0C1\uAC00\uC561 \u00D7 0.85 \u2212 \uBCF4\uC0C1\uAC00\uC561 \u00D7 0.4)',
    reliefTitle: '\uACF5\uC775\uC218\uC6A9\uAC10\uBA74(\uC870\uC138\uD2B9\uB840\uC81C\uD55C\uBC95 \uAE30\uC900)',
    reliefCash: '\uD604\uAE08: 15%',
    reliefBond: '\uC77C\uBC18\uCC45\uAD8C: 20%',
    relief3y: '\uB9CC\uAE30\uBCF4\uC720\uCC45\uAD8C 3\uB144: 35%',
    relief5y: '\uB9CC\uAE30\uBCF4\uC720\uCC45\uAD8C 5\uB144: 45%',
    saveEffect: '\uC808\uC138 \uD6A8\uACFC',
    saveNote: '\uD604\uAE08\uC138\uAE08 \u2212 \uC120\uD0DD \uC720\uD615 \uC138\uAE08',
  },
  assets: {
    title: '\uC790\uC0B0\uAD00\uB9AC',
    total: '\uCD1D \uC7AC\uD22C\uC790 \uC790\uC0B0',
    portfolio: '\uD3EC\uD2B8\uD3F4\uB9AC\uC624',
    notice: '\uCEE4\uBBA4\uB2C8\uD2F0 \uACF5\uC9C0',
    mmf: '\uD55C\uD654 MMF',
    taxAcct: '\uC591\uB3C4\uC138\uB0A9\uBD80\uD1B5\uC7A5',
    sto: 'STO \uC7AC\uD22C\uC790',
    bond: '\uAD6D\uACE0\uCC45',
  },
  fmt: {
    eok: (n) => `${n.toFixed(1)}\uC5B5`,
    won: (n) =>
      new Intl.NumberFormat('ko-KR', {
        style: 'currency',
        currency: 'KRW',
        maximumFractionDigits: 0,
      }).format(n),
  },
}

export const LAND_OWNERS = [
  { id: '1', name: '\uC815\u25CB\u25CB', lot: '\uC9C0\uC81C\uB3D9 302-21', amountEok: 12.4 },
  { id: '2', name: '\uAE40\u25CB\u25CB', lot: '\uC9C0\uC81C\uB3D9 365', amountEok: 8.4 },
  { id: '3', name: '\uC774\u25CB\u25CB', lot: '\uC9C0\uC81C\uB3D9 493', amountEok: 11.9 },
  { id: '4', name: '\uBC15\u25CB\u25CB', lot: '\uC9C0\uC81C\uB3D9 120-7', amountEok: 9.2 },
  { id: '5', name: '\uCD5C\u25CB\u25CB', lot: '\uC9C0\uC81C\uB3D9 88-1', amountEok: 7.1 },
  { id: '6', name: '\uC815\u25CB\u25CB', lot: '\uC9C0\uC81C\uB3D9 410', amountEok: 10.3 },
  { id: '7', name: '\uC720\u25CB\u25CB', lot: '\uC9C0\uC81C\uB3D9 55-12', amountEok: 6.8 },
  { id: '8', name: '\uC870\u25CB\u25CB', lot: '\uC9C0\uC81C\uB3D9 201', amountEok: 13.5 },
]

export const NOTICES = [
  {
    id: '1',
    title: '[\uACF5\uC9C0] \uC9C0\uC81C\uB3D9 \uBC88\uB4E4 \uC2E4\uBB34 \uC9C4\uD589',
    date: '2026-04-12',
  },
  {
    id: '2',
    title: 'STO \uBC1C\uD589 \uC2E0\uCCAD \uC11C\uB958 \uC548\uB0B4',
    date: '2026-04-08',
  },
  {
    id: '3',
    title: '\uC138\uAE08\u00B7\uBC95\uB960 \uC138\uBBF8\uB098 \uB85C\uB4DC\uB9F5',
    date: '2026-04-01',
  },
]
