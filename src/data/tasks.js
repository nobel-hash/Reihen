export const DEADLINE_LABEL = '13.12.2026';
export const MAX_TOTAL_POINTS = 50;

export const AREAS = {
  A: {
    id: 'A',
    title: 'Bereich A: Geometrische Reihe',
    titleEn: 'Section A: Geometric Series',
    shortTitle: 'Geometrische Reihe',
    shortTitleEn: 'Geometric Series',
    subtitle: 'Umformung, Konvergenzprüfung und Reihenwerte',
    subtitleEn: 'Rewriting, convergence check, and series sums',
    maxPoints: 15,
    taskIds: ['A1', 'A2', 'A3']
  },
  B: {
    id: 'B',
    title: 'Bereich B: Konvergenz- und Divergenzkriterien',
    titleEn: 'Section B: Convergence & Divergence Tests',
    shortTitle: 'Konvergenzkriterien',
    shortTitleEn: 'Convergence Tests',
    subtitle: 'Rechenschritte nach vorgegebenem Kriterium ordnen',
    subtitleEn: 'Order the calculation steps using the given test',
    maxPoints: 35,
    taskIds: ['B1', 'B2', 'B4', 'B3', 'B5', 'B6']
  }
};

export const CRITERIA = [
  {
    id: 'necessary',
    name: 'Notwendige Bedingung',
    nameEn: 'nth-Term Test for Divergence',
    subtitle: 'Nullfolgenkriterium',
    subtitleEn: 'Zero-sequence criterion',
    tex: '\\lim_{n \\to \\infty} a_n \\neq 0 \\implies \\sum a_n \\text{ divergiert}',
    texEn: '\\lim_{n \\to \\infty} a_n \\neq 0 \\implies \\sum a_n \\text{ diverges}',
    formula: 'lim (n→∞) aₙ ≠ 0 ⇒ Σ aₙ divergiert',
    formulaEn: 'lim (n→∞) aₙ ≠ 0 ⇒ Σ aₙ diverges'
  },
  {
    id: 'majorant',
    name: 'Majorantenkriterium',
    nameEn: 'Direct Comparison Test (Majorant)',
    subtitle: 'Konvergente obere Vergleichsreihe',
    subtitleEn: 'Convergent upper comparison series',
    tex: '0 \\le |a_n| \\le b_n,\\; \\sum b_n \\text{ konv.} \\implies \\sum a_n \\text{ konv.}',
    texEn: '0 \\le |a_n| \\le b_n,\\; \\sum b_n \\text{ conv.} \\implies \\sum a_n \\text{ conv.}',
    formula: '0 ≤ |aₙ| ≤ bₙ, Σ bₙ konvergiert ⇒ Σ aₙ konvergiert',
    formulaEn: '0 ≤ |aₙ| ≤ bₙ, Σ bₙ converges ⇒ Σ aₙ converges'
  },
  {
    id: 'minorant',
    name: 'Minorantenkriterium',
    nameEn: 'Direct Comparison Test (Minorant)',
    subtitle: 'Divergente untere Vergleichsreihe',
    subtitleEn: 'Divergent lower comparison series',
    tex: 'a_n \\ge b_n \\ge 0,\\; \\sum b_n \\text{ div.} \\implies \\sum a_n \\text{ div.}',
    texEn: 'a_n \\ge b_n \\ge 0,\\; \\sum b_n \\text{ div.} \\implies \\sum a_n \\text{ div.}',
    formula: 'aₙ ≥ bₙ ≥ 0, Σ bₙ divergiert ⇒ Σ aₙ divergiert',
    formulaEn: 'aₙ ≥ bₙ ≥ 0, Σ bₙ diverges ⇒ Σ aₙ diverges'
  },
  {
    id: 'ratio',
    name: 'Quotientenkriterium',
    nameEn: 'Ratio Test',
    subtitle: 'Verhältnis aufeinanderfolgender Glieder',
    subtitleEn: 'Ratio of consecutive terms',
    tex: '\\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| < 1 \\; (\\text{konv.}) \\; / \\; > 1 \\; (\\text{div.})',
    texEn: '\\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| < 1 \\; (\\text{conv.}) \\; / \\; > 1 \\; (\\text{div.})',
    formula: 'lim |aₙ₊₁ / aₙ| < 1 (konv.) / > 1 (div.)',
    formulaEn: 'lim |aₙ₊₁ / aₙ| < 1 (conv.) / > 1 (div.)'
  },
  {
    id: 'root',
    name: 'Wurzelkriterium',
    nameEn: 'Root Test',
    subtitle: 'n-te Wurzel der Reihenglieder',
    subtitleEn: 'nth root of series terms',
    tex: '\\lim_{n \\to \\infty} \\sqrt[n]{|a_n|} < 1 \\; (\\text{konv.}) \\; / \\; > 1 \\; (\\text{div.})',
    texEn: '\\lim_{n \\to \\infty} \\sqrt[n]{|a_n|} < 1 \\; (\\text{conv.}) \\; / \\; > 1 \\; (\\text{div.})',
    formula: 'lim ⁿ√|aₙ| < 1 (konv.) / > 1 (div.)',
    formulaEn: 'lim ⁿ√|aₙ| < 1 (conv.) / > 1 (div.)'
  },
  {
    id: 'leibniz',
    name: 'Leibniz-Kriterium',
    nameEn: 'Alternating Series Test (Leibniz)',
    subtitle: 'Alternierende Reihen',
    subtitleEn: 'Alternating series',
    tex: 'b_n \\searrow 0 \\implies \\sum (-1)^{n-1} b_n \\text{ konvergiert}',
    texEn: 'b_n \\searrow 0 \\implies \\sum (-1)^{n-1} b_n \\text{ converges}',
    formula: 'bₙ monoton fallend gegen 0 ⇒ Σ (−1)ⁿ⁻¹ bₙ konvergiert',
    formulaEn: 'bₙ monotonically decreasing to 0 ⇒ Σ (−1)ⁿ⁻¹ bₙ converges'
  }
];

export const TASKS = [
  // =========================================================================
  // BEREICH A – GEOMETRISCHE REIHE (Tage 1–3 · 15 Punkte)
  // =========================================================================
  {
    id: 'A1',
    doorNumber: 1,
    area: 'A',
    type: 'geometric',
    title: 'Geometrische Reihe – Konvergenz & Reihenwert',
    titleEn: 'Geometric Series – Convergence & Sum',
    shortLabel: 'Geometrische Reihe',
    shortLabelEn: 'Geometric Series',
    maxPoints: 5,
    stepsPoints: 5,
    seriesDisplay: {
      lower: 'n = 0',
      upper: '∞',
      term: '6 · (1/3)ⁿ',
      tex: '\\sum_{n=0}^{\\infty} 6 \\cdot \\left(\\frac{1}{3}\\right)^n',
      plain: 'Σ (n = 0 bis ∞) 6 · (1/3)ⁿ',
      plainEn: 'Σ (n = 0 to ∞) 6 · (1/3)ⁿ'
    },
    prompt: 'Bringe die Rechenschritte in die richtige Reihenfolge.',
    promptEn: 'Arrange the calculation steps in the correct order.',
    steps: [
      {
        id: 'a1_s1',
        phase: 'Schritt 1',
        tex: '\\sum_{n=0}^{\\infty} 6 \\cdot \\left(\\frac{1}{3}\\right)^n = 6 \\cdot \\sum_{n=0}^{\\infty} \\left(\\frac{1}{3}\\right)^n',
        text: 'Σ (n = 0 bis ∞) 6 · (1/3)ⁿ = 6 · Σ (n = 0 bis ∞) (1/3)ⁿ',
        textEn: 'Σ (n = 0 to ∞) 6 · (1/3)ⁿ = 6 · Σ (n = 0 to ∞) (1/3)ⁿ'
      },
      {
        id: 'a1_s2',
        phase: 'Schritt 2',
        tex: 'q = \\frac{1}{3}, \\qquad |q| = \\frac{1}{3} < 1',
        text: 'q = 1/3, |q| = 1/3 < 1'
      },
      {
        id: 'a1_s3',
        phase: 'Schritt 3',
        tex: '6 \\cdot \\sum_{n=0}^{\\infty} \\left(\\frac{1}{3}\\right)^n = 6 \\cdot \\frac{1}{1 - \\frac{1}{3}}',
        text: '6 · Σ (1/3)ⁿ = 6 · 1 / (1 − 1/3)'
      },
      {
        id: 'a1_s4',
        phase: 'Schritt 4',
        tex: '= 6 \\cdot \\frac{1}{\\frac{2}{3}} = 6 \\cdot \\frac{3}{2} = 9',
        text: '= 6 · 1 / (2/3) = 6 · (3/2) = 9'
      },
      {
        id: 'a1_s5',
        phase: 'Ergebnis',
        tex: '\\implies \\text{konvergent mit Reihenwert } 9',
        texEn: '\\implies \\text{convergent with sum } 9',
        text: '⇒ konvergent mit Reihenwert 9',
        textEn: '⇒ convergent with sum 9'
      }
    ],
    initialOrder: ['a1_s3', 'a1_s1', 'a1_s5', 'a1_s2', 'a1_s4'],
    orderHint:
      'Ziehe zuerst den Faktor vor die Summe, prüfe |q| < 1, setze in die Summenformel ein und vereinfache zum Ergebnis.',
    orderHintEn:
      'Factor out the constant first, verify |q| < 1, apply the geometric series sum formula, and simplify to the final value.',
    fullSolution: {
      summary:
        'Mit dem Faktor 6 und q = 1/3 (|q| < 1) ergibt die Formel für die geometrische Reihe 6 · 1 / (1 − 1/3) = 9.',
      summaryEn:
        'With factor 6 and q = 1/3 (|q| < 1), the geometric series formula yields 6 · 1 / (1 − 1/3) = 9.',
      keyResult: 'q = 1/3 · konvergent · Reihenwert 9',
      keyResultEn: 'q = 1/3 · convergent · sum 9'
    }
  },
  {
    id: 'A2',
    doorNumber: 2,
    area: 'A',
    type: 'geometric',
    title: 'Geometrische Reihe – Divergenz (|q| = 1)',
    titleEn: 'Geometric Series – Divergence (|q| = 1)',
    shortLabel: 'Geometrische Reihe',
    shortLabelEn: 'Geometric Series',
    maxPoints: 5,
    stepsPoints: 5,
    seriesDisplay: {
      lower: 'n = 0',
      upper: '∞',
      term: '2 · (−1)ⁿ',
      tex: '\\sum_{n=0}^{\\infty} 2 \\cdot (-1)^n',
      plain: 'Σ (n = 0 bis ∞) 2 · (−1)ⁿ',
      plainEn: 'Σ (n = 0 to ∞) 2 · (−1)ⁿ'
    },
    prompt: 'Bringe die Rechenschritte in die richtige Reihenfolge.',
    promptEn: 'Arrange the calculation steps in the correct order.',
    steps: [
      {
        id: 'a2_s1',
        phase: 'Schritt 1',
        tex: '\\sum_{n=0}^{\\infty} 2 \\cdot (-1)^n = 2 \\cdot \\sum_{n=0}^{\\infty} (-1)^n',
        text: 'Σ (n = 0 bis ∞) 2 · (−1)ⁿ = 2 · Σ (n = 0 bis ∞) (−1)ⁿ',
        textEn: 'Σ (n = 0 to ∞) 2 · (−1)ⁿ = 2 · Σ (n = 0 to ∞) (−1)ⁿ'
      },
      {
        id: 'a2_s2',
        phase: 'Schritt 2',
        tex: 'q = -1, \\qquad |q| = |-1| = 1 \\not< 1',
        text: 'q = −1, |q| = |−1| = 1 (nicht < 1)',
        textEn: 'q = −1, |q| = |−1| = 1 (not < 1)'
      },
      {
        id: 'a2_s3',
        phase: 'Ergebnis',
        tex: '\\implies \\text{Reihe divergiert}',
        texEn: '\\implies \\text{series diverges}',
        text: '⇒ Reihe divergiert',
        textEn: '⇒ series diverges'
      }
    ],
    initialOrder: ['a2_s2', 'a2_s3', 'a2_s1'],
    orderHint:
      'Beginne mit dem Herausziehen des Faktors, prüfe anschließend |q| und schließe mit dem Ergebnis ab.',
    orderHintEn:
      'Start by factoring out the constant, check |q| next, and conclude with the divergence result.',
    fullSolution: {
      summary:
        'Wegen q = −1 gilt |q| = 1 ≮ 1. Die Konvergenzbedingung der geometrischen Reihe ist verletzt; die Reihe divergiert.',
      summaryEn:
        'Since q = −1, we have |q| = 1 ≮ 1. The convergence condition for the geometric series fails, so the series diverges.',
      keyResult: 'q = −1 · |q| = 1 · divergiert',
      keyResultEn: 'q = −1 · |q| = 1 · diverges'
    }
  },
  {
    id: 'A3',
    doorNumber: 3,
    area: 'A',
    type: 'geometric',
    title: 'Geometrische Reihe – Reihenwert berechnen',
    titleEn: 'Geometric Series – Calculate the Sum',
    shortLabel: 'Geometrische Reihe',
    shortLabelEn: 'Geometric Series',
    maxPoints: 5,
    stepsPoints: 5,
    seriesDisplay: {
      lower: 'n = 0',
      upper: '∞',
      term: '5 · (1/4)ⁿ',
      tex: '\\sum_{n=0}^{\\infty} 5 \\cdot \\left(\\frac{1}{4}\\right)^n',
      plain: 'Σ (n = 0 bis ∞) 5 · (1/4)ⁿ',
      plainEn: 'Σ (n = 0 to ∞) 5 · (1/4)ⁿ'
    },
    prompt: 'Bringe die Rechenschritte in die richtige Reihenfolge.',
    promptEn: 'Arrange the calculation steps in the correct order.',
    steps: [
      {
        id: 'a3_s1',
        phase: 'Schritt 1',
        tex: '\\sum_{n=0}^{\\infty} 5 \\cdot \\left(\\frac{1}{4}\\right)^n = 5 \\cdot \\sum_{n=0}^{\\infty} \\left(\\frac{1}{4}\\right)^n',
        text: 'Σ (n = 0 bis ∞) 5 · (1/4)ⁿ = 5 · Σ (n = 0 bis ∞) (1/4)ⁿ',
        textEn: 'Σ (n = 0 to ∞) 5 · (1/4)ⁿ = 5 · Σ (n = 0 to ∞) (1/4)ⁿ'
      },
      {
        id: 'a3_s2',
        phase: 'Schritt 2',
        tex: 'q = \\frac{1}{4}, \\qquad |q| = \\frac{1}{4} < 1',
        text: 'q = 1/4, |q| = 1/4 < 1'
      },
      {
        id: 'a3_s3',
        phase: 'Schritt 3',
        tex: '5 \\cdot \\sum_{n=0}^{\\infty} \\left(\\frac{1}{4}\\right)^n = 5 \\cdot \\frac{1}{1 - \\frac{1}{4}}',
        text: '5 · Σ (1/4)ⁿ = 5 · 1 / (1 − 1/4)'
      },
      {
        id: 'a3_s4',
        phase: 'Schritt 4',
        tex: '= 5 \\cdot \\frac{1}{\\frac{3}{4}} = 5 \\cdot \\frac{4}{3} = \\frac{20}{3}',
        text: '= 5 · 1 / (3/4) = 5 · (4/3) = 20/3'
      },
      {
        id: 'a3_s5',
        phase: 'Ergebnis',
        tex: '\\implies \\text{konvergent mit Reihenwert } \\frac{20}{3}',
        texEn: '\\implies \\text{convergent with sum } \\frac{20}{3}',
        text: '⇒ konvergent mit Reihenwert 20/3',
        textEn: '⇒ convergent with sum 20/3'
      }
    ],
    initialOrder: ['a3_s4', 'a3_s1', 'a3_s3', 'a3_s5', 'a3_s2'],
    orderHint:
      'Ziehe zuerst den Faktor vor die Summe, prüfe |q| < 1, wende die Summenformel an und vereinfache den Doppelbruch.',
    orderHintEn:
      'Factor out the constant first, verify |q| < 1, apply the sum formula, and simplify the compound fraction.',
    fullSolution: {
      summary:
        'Mit Faktor 5 und q = 1/4 (|q| < 1) ergibt sich 5 · 1 / (1 − 1/4) = 5 · 4/3 = 20/3.',
      summaryEn:
        'With factor 5 and q = 1/4 (|q| < 1), we obtain 5 · 1 / (1 − 1/4) = 5 · 4/3 = 20/3.',
      keyResult: 'q = 1/4 · konvergent · Reihenwert 20/3',
      keyResultEn: 'q = 1/4 · convergent · sum 20/3'
    }
  },

  // =========================================================================
  // BEREICH B – KONVERGENZ- UND DIVERGENZKRITERIEN + GESCHENK (Tage 4–9 · 35 Punkte)
  // =========================================================================
  {
    id: 'B1',
    doorNumber: 4,
    area: 'B',
    type: 'criterion',
    title: 'Notwendige Bedingung (Nullfolgenkriterium)',
    titleEn: 'nth-Term Test for Divergence',
    shortLabel: 'Notwendige Bedingung',
    shortLabelEn: 'nth-Term Test for Divergence',
    maxPoints: 5,
    stepsPoints: 5,
    correctCriterion: 'necessary',
    seriesDisplay: {
      lower: 'n = 1',
      upper: '∞',
      term: '(2n + 1) / (3n + 4)',
      tex: '\\sum_{n=1}^{\\infty} \\frac{2n + 1}{3n + 4}',
      plain: 'Σ (n = 1 bis ∞) (2n + 1) / (3n + 4)',
      plainEn: 'Σ (n = 1 to ∞) (2n + 1) / (3n + 4)'
    },
    prompt:
      'Untersuche die Reihe mit dem vorgegebenen Kriterium und bringe die Rechenschritte in die richtige Reihenfolge.',
    promptEn:
      'Analyze the series using the given test and arrange the calculation steps in the correct order.',
    steps: [
      {
        id: 'b1_s1',
        phase: 'Schritt 1',
        tex: 'a_n = \\frac{2n + 1}{3n + 4}',
        text: 'aₙ = (2n + 1) / (3n + 4)'
      },
      {
        id: 'b1_s2',
        phase: 'Schritt 2',
        tex: '\\frac{2n + 1}{3n + 4} = \\frac{n \\cdot \\left(2 + \\frac{1}{n}\\right)}{n \\cdot \\left(3 + \\frac{4}{n}\\right)} = \\frac{2 + \\frac{1}{n}}{3 + \\frac{4}{n}}',
        text: '(2n + 1) / (3n + 4) = (2 + 1/n) / (3 + 4/n)'
      },
      {
        id: 'b1_s3',
        phase: 'Schritt 3',
        tex: '\\lim_{n \\to \\infty} a_n = \\lim_{n \\to \\infty} \\frac{2 + \\frac{1}{n}}{3 + \\frac{4}{n}} = \\frac{2}{3}',
        text: 'lim (n→∞) aₙ = 2/3'
      },
      {
        id: 'b1_s4',
        phase: 'Ergebnis',
        tex: '\\lim_{n \\to \\infty} a_n = \\frac{2}{3} \\neq 0 \\implies \\text{Reihe divergiert}',
        texEn: '\\lim_{n \\to \\infty} a_n = \\frac{2}{3} \\neq 0 \\implies \\text{series diverges}',
        text: 'lim (n→∞) aₙ = 2/3 ≠ 0 ⇒ Reihe divergiert',
        textEn: 'lim (n→∞) aₙ = 2/3 ≠ 0 ⇒ series diverges'
      }
    ],
    initialOrder: ['b1_s3', 'b1_s1', 'b1_s4', 'b1_s2'],
    orderHint:
      'Starte mit aₙ, kürze durch n, berechne anschließend den Grenzwert und ziehe die Folgerung.',
    orderHintEn:
      'Start with aₙ, factor out and cancel n, compute the limit, and state the conclusion.',
    fullSolution: {
      summary:
        'Durch Kürzen mit n ergibt sich lim (n→∞) (2n + 1)/(3n + 4) = 2/3 ≠ 0. Die Reihe divergiert nach dem Nullfolgenkriterium.',
      summaryEn:
        'Dividing numerator and denominator by n gives lim (n→∞) (2n + 1)/(3n + 4) = 2/3 ≠ 0. The series diverges by the nth-term test for divergence.',
      keyResult: 'Notwendige Bedingung · lim aₙ = 2/3 ≠ 0 · divergiert',
      keyResultEn: 'nth-Term Test for Divergence · lim aₙ = 2/3 ≠ 0 · diverges'
    }
  },
  {
    id: 'B2',
    doorNumber: 5,
    area: 'B',
    type: 'criterion',
    title: 'Majorantenkriterium',
    titleEn: 'Direct Comparison Test (Majorant)',
    shortLabel: 'Majorantenkriterium',
    shortLabelEn: 'Comparison Test',
    maxPoints: 6,
    stepsPoints: 6,
    correctCriterion: 'majorant',
    seriesDisplay: {
      lower: 'n = 1',
      upper: '∞',
      term: '(3n + 1) / (n³ + 2)',
      tex: '\\sum_{n=1}^{\\infty} \\frac{3n + 1}{n^3 + 2}',
      plain: 'Σ (n = 1 bis ∞) (3n + 1) / (n³ + 2)',
      plainEn: 'Σ (n = 1 to ∞) (3n + 1) / (n³ + 2)'
    },
    prompt:
      'Untersuche die Reihe mit dem vorgegebenen Kriterium und bringe die Rechenschritte in die richtige Reihenfolge.',
    promptEn:
      'Analyze the series using the given test and arrange the calculation steps in the correct order.',
    steps: [
      {
        id: 'b2_s1',
        phase: 'Schritt 1',
        tex: 'a_n = \\frac{3n + 1}{n^3 + 2} \\ge 0 \\qquad \\forall\\, n \\ge 1',
        text: 'aₙ = (3n + 1) / (n³ + 2) ≥ 0 für alle n ≥ 1',
        textEn: 'aₙ = (3n + 1) / (n³ + 2) ≥ 0 for all n ≥ 1'
      },
      {
        id: 'b2_s2',
        phase: 'Schritt 2',
        tex: '3n + 1 \\le 3n + n = 4n \\quad \\text{und} \\quad n^3 + 2 > n^3',
        texEn: '3n + 1 \\le 3n + n = 4n \\quad \\text{and} \\quad n^3 + 2 > n^3',
        text: '3n + 1 ≤ 4n und n³ + 2 > n³',
        textEn: '3n + 1 ≤ 4n and n³ + 2 > n³'
      },
      {
        id: 'b2_s3',
        phase: 'Schritt 3',
        tex: '0 \\le \\frac{3n + 1}{n^3 + 2} \\le \\frac{4n}{n^3} = \\frac{4}{n^2}',
        text: '0 ≤ (3n + 1) / (n³ + 2) ≤ 4n / n³ = 4 / n²'
      },
      {
        id: 'b2_s4',
        phase: 'Ergebnis',
        tex: '\\sum_{n=1}^{\\infty} \\frac{4}{n^2} = 4 \\sum_{n=1}^{\\infty} \\frac{1}{n^2} \\text{ konvergiert } (p = 2 > 1) \\implies \\text{Reihe konvergiert}',
        texEn: '\\sum_{n=1}^{\\infty} \\frac{4}{n^2} = 4 \\sum_{n=1}^{\\infty} \\frac{1}{n^2} \\text{ converges } (p = 2 > 1) \\implies \\text{series converges}',
        text: 'Σ 4/n² konvergiert (p = 2 > 1) ⇒ Reihe konvergiert',
        textEn: 'Σ 4/n² converges (p = 2 > 1) ⇒ series converges'
      }
    ],
    initialOrder: ['b2_s2', 'b2_s4', 'b2_s1', 'b2_s3'],
    orderHint:
      'Stelle zuerst aₙ ≥ 0 fest, schätze Zähler und Nenner ab, kombiniere zur Majorante und folgere die Konvergenz.',
    orderHintEn:
      'First note aₙ ≥ 0, bound numerator and denominator, combine into the upper comparison series, and conclude convergence.',
    fullSolution: {
      summary:
        'Mit 0 ≤ (3n + 1)/(n³ + 2) ≤ 4/n² und der konvergenten Majorante Σ 4/n² (p = 2 > 1) folgt die Konvergenz.',
      summaryEn:
        'With 0 ≤ (3n + 1)/(n³ + 2) ≤ 4/n² and the convergent comparison series Σ 4/n² (p = 2 > 1), the series converges.',
      keyResult: 'Majorantenkriterium · 0 ≤ aₙ ≤ 4/n² · konvergiert',
      keyResultEn: 'Direct Comparison Test · 0 ≤ aₙ ≤ 4/n² · converges'
    }
  },
  {
    id: 'B4',
    doorNumber: 6,
    area: 'B',
    type: 'criterion',
    title: 'Quotientenkriterium',
    titleEn: 'Ratio Test',
    shortLabel: 'Quotientenkriterium',
    shortLabelEn: 'Ratio Test',
    maxPoints: 6,
    stepsPoints: 6,
    correctCriterion: 'ratio',
    seriesDisplay: {
      lower: 'n = 1',
      upper: '∞',
      term: '3ⁿ / n!',
      tex: '\\sum_{n=1}^{\\infty} \\frac{3^n}{n!}',
      plain: 'Σ (n = 1 bis ∞) 3ⁿ / n!',
      plainEn: 'Σ (n = 1 to ∞) 3ⁿ / n!'
    },
    prompt:
      'Untersuche die Reihe mit dem vorgegebenen Kriterium und bringe die Rechenschritte in die richtige Reihenfolge.',
    promptEn:
      'Analyze the series using the given test and arrange the calculation steps in the correct order.',
    steps: [
      {
        id: 'b4_s1',
        phase: 'Schritt 1',
        tex: '\\left|\\frac{a_{n+1}}{a_n}\\right| = \\left|\\frac{\\frac{3^{n+1}}{(n+1)!}}{\\frac{3^n}{n!}}\\right| = \\frac{\\frac{3^{n+1}}{(n+1)!}}{\\frac{3^n}{n!}}',
        text: '|aₙ₊₁ / aₙ| = |(3ⁿ⁺¹ / (n+1)!) / (3ⁿ / n!)|'
      },
      {
        id: 'b4_s2',
        phase: 'Schritt 2',
        tex: '= \\frac{3^{n+1}}{(n+1)!} \\cdot \\frac{n!}{3^n} = \\frac{3^n \\cdot 3}{(n+1) \\cdot n!} \\cdot \\frac{n!}{3^n}',
        text: '= (3ⁿ⁺¹ / (n+1)!) · (n! / 3ⁿ) = (3ⁿ · 3 / ((n+1) · n!)) · (n! / 3ⁿ)'
      },
      {
        id: 'b4_s3',
        phase: 'Schritt 3',
        tex: '= \\frac{3}{n + 1}',
        text: '= 3 / (n + 1)'
      },
      {
        id: 'b4_s4',
        phase: 'Ergebnis',
        tex: '\\lim_{n \\to \\infty} \\frac{3}{n + 1} = 0 < 1 \\implies \\text{Reihe konvergiert}',
        texEn: '\\lim_{n \\to \\infty} \\frac{3}{n + 1} = 0 < 1 \\implies \\text{series converges}',
        text: 'lim (n→∞) 3 / (n + 1) = 0 < 1 ⇒ Reihe konvergiert',
        textEn: 'lim (n→∞) 3 / (n + 1) = 0 < 1 ⇒ series converges'
      }
    ],
    initialOrder: ['b4_s4', 'b4_s2', 'b4_s1', 'b4_s3'],
    orderHint:
      'Beginne mit dem Doppelbruch |aₙ₊₁ / aₙ|, multipliziere mit dem Kehrwert, kürze und berechne dann den Grenzwert.',
    orderHintEn:
      'Start with the ratio |aₙ₊₁ / aₙ|, multiply by the reciprocal, simplify by cancelling, and then take the limit.',
    fullSolution: {
      summary:
        'Es ergibt sich |aₙ₊₁ / aₙ| = 3 / (n + 1) und lim (n→∞) 3 / (n + 1) = 0 < 1. Nach dem Quotientenkriterium konvergiert die Reihe.',
      summaryEn:
        'We obtain |aₙ₊₁ / aₙ| = 3 / (n + 1) and lim (n→∞) 3 / (n + 1) = 0 < 1. By the Ratio Test, the series converges.',
      keyResult: 'Quotientenkriterium · lim = 0 < 1 · konvergiert',
      keyResultEn: 'Ratio Test · lim = 0 < 1 · converges'
    }
  },
  {
    id: 'B3',
    doorNumber: 7,
    area: 'B',
    type: 'gift',
    title: 'Erste Woche geschafft – Adventsgeschenk',
    titleEn: 'First Week Completed – Advent Gift',
    shortLabel: 'Adventsgeschenk',
    shortLabelEn: 'Advent Gift',
    maxPoints: 6,
    stepsPoints: 6,
    correctCriterion: null,
    seriesDisplay: {
      plain: 'Erste Woche geschafft · +6 Punkte',
      plainEn: 'First Week Completed · +6 Points',
      tex: null
    },
    prompt:
      'Du hast die erste Woche geschafft! Öffne dein festliches Geschenkpaket und sichere dir 6 geschenkte Punkte.',
    promptEn:
      'You completed the first week! Open your festive gift box and claim 6 bonus points.',
    steps: [],
    initialOrder: [],
    orderHint: '',
    orderHintEn: '',
    fullSolution: {
      summary:
        'Herzlichen Glückwunsch zur geschafften ersten Woche! Dir wurden 6 Bonuspunkte gutgeschrieben.',
      summaryEn:
        'Congratulations on completing the first week! 6 bonus points have been added to your score.',
      keyResult: 'Adventsgeschenk · +6 Punkte geschenkt',
      keyResultEn: 'Advent Gift · +6 bonus points'
    }
  },
  {
    id: 'B5',
    doorNumber: 8,
    area: 'B',
    type: 'criterion',
    title: 'Wurzelkriterium',
    titleEn: 'Root Test',
    shortLabel: 'Wurzelkriterium',
    shortLabelEn: 'Root Test',
    maxPoints: 6,
    stepsPoints: 6,
    correctCriterion: 'root',
    seriesDisplay: {
      lower: 'n = 1',
      upper: '∞',
      term: '((2n + 1) / (5n))ⁿ',
      tex: '\\sum_{n=1}^{\\infty} \\left(\\frac{2n + 1}{5n}\\right)^n',
      plain: 'Σ (n = 1 bis ∞) ((2n + 1) / (5n))ⁿ',
      plainEn: 'Σ (n = 1 to ∞) ((2n + 1) / (5n))ⁿ'
    },
    prompt:
      'Untersuche die Reihe mit dem vorgegebenen Kriterium und bringe die Rechenschritte in die richtige Reihenfolge.',
    promptEn:
      'Analyze the series using the given test and arrange the calculation steps in the correct order.',
    steps: [
      {
        id: 'b5_s1',
        phase: 'Schritt 1',
        tex: '\\sqrt[n]{|a_n|} = \\sqrt[n]{\\left|\\left(\\frac{2n + 1}{5n}\\right)^n\\right|} = \\sqrt[n]{\\left(\\frac{2n + 1}{5n}\\right)^n}',
        text: 'ⁿ√|aₙ| = ⁿ√|((2n + 1) / (5n))ⁿ| = ⁿ√(((2n + 1) / (5n))ⁿ)'
      },
      {
        id: 'b5_s2',
        phase: 'Schritt 2',
        tex: '= \\frac{2n + 1}{5n}',
        text: '= (2n + 1) / (5n)'
      },
      {
        id: 'b5_s3',
        phase: 'Schritt 3',
        tex: '= \\frac{2n}{5n} + \\frac{1}{5n} = \\frac{2}{5} + \\frac{1}{5n}',
        text: '= 2n / (5n) + 1 / (5n) = 2/5 + 1 / (5n)'
      },
      {
        id: 'b5_s4',
        phase: 'Ergebnis',
        tex: '\\lim_{n \\to \\infty} \\sqrt[n]{|a_n|} = \\lim_{n \\to \\infty} \\left(\\frac{2}{5} + \\frac{1}{5n}\\right) = \\frac{2}{5} < 1 \\implies \\text{Reihe konvergiert}',
        texEn: '\\lim_{n \\to \\infty} \\sqrt[n]{|a_n|} = \\lim_{n \\to \\infty} \\left(\\frac{2}{5} + \\frac{1}{5n}\\right) = \\frac{2}{5} < 1 \\implies \\text{series converges}',
        text: 'lim (n→∞) ⁿ√|aₙ| = 2/5 < 1 ⇒ Reihe konvergiert',
        textEn: 'lim (n→∞) ⁿ√|aₙ| = 2/5 < 1 ⇒ series converges'
      }
    ],
    initialOrder: ['b5_s2', 'b5_s1', 'b5_s4', 'b5_s3'],
    orderHint:
      'Beginne mit ⁿ√|aₙ|, löse die n-te Wurzel auf, spalte den Bruch auf und berechne abschließend den Grenzwert.',
    orderHintEn:
      'Start with ⁿ√|aₙ|, simplify the nth root, split the fraction, and compute the limit at the end.',
    fullSolution: {
      summary:
        'Es ergibt sich ⁿ√|aₙ| = (2n + 1)/(5n) = 2/5 + 1/(5n) → 2/5 < 1. Nach dem Wurzelkriterium konvergiert die Reihe.',
      summaryEn:
        'We get ⁿ√|aₙ| = (2n + 1)/(5n) = 2/5 + 1/(5n) → 2/5 < 1. By the Root Test, the series converges.',
      keyResult: 'Wurzelkriterium · lim = 2/5 < 1 · konvergiert',
      keyResultEn: 'Root Test · lim = 2/5 < 1 · converges'
    }
  },
  {
    id: 'B6',
    doorNumber: 9,
    area: 'B',
    type: 'criterion',
    title: 'Quotientenkriterium',
    titleEn: 'Ratio Test',
    shortLabel: 'Quotientenkriterium',
    shortLabelEn: 'Ratio Test',
    maxPoints: 6,
    stepsPoints: 6,
    correctCriterion: 'ratio',
    seriesDisplay: {
      lower: 'n = 1',
      upper: '∞',
      term: 'n! / 2ⁿ',
      tex: '\\sum_{n=1}^{\\infty} \\frac{n!}{2^n}',
      plain: 'Σ (n = 1 bis ∞) n! / 2ⁿ',
      plainEn: 'Σ (n = 1 to ∞) n! / 2ⁿ'
    },
    prompt:
      'Untersuche die Reihe mit dem vorgegebenen Kriterium und bringe die Rechenschritte in die richtige Reihenfolge.',
    promptEn:
      'Analyze the series using the given test and arrange the calculation steps in the correct order.',
    steps: [
      {
        id: 'b6_s1',
        phase: 'Schritt 1',
        tex: '\\left|\\frac{a_{n+1}}{a_n}\\right| = \\left|\\frac{\\frac{(n+1)!}{2^{n+1}}}{\\frac{n!}{2^n}}\\right| = \\frac{\\frac{(n+1)!}{2^{n+1}}}{\\frac{n!}{2^n}}',
        text: '|aₙ₊₁ / aₙ| = |((n+1)! / 2ⁿ⁺¹) / (n! / 2ⁿ)|'
      },
      {
        id: 'b6_s2',
        phase: 'Schritt 2',
        tex: '= \\frac{(n+1)!}{2^{n+1}} \\cdot \\frac{2^n}{n!} = \\frac{(n+1) \\cdot n!}{2^n \\cdot 2} \\cdot \\frac{2^n}{n!}',
        text: '= ((n+1)! / 2ⁿ⁺¹) · (2ⁿ / n!) = ((n+1) · n! / (2ⁿ · 2)) · (2ⁿ / n!)'
      },
      {
        id: 'b6_s3',
        phase: 'Schritt 3',
        tex: '= \\frac{n + 1}{2}',
        text: '= (n + 1) / 2'
      },
      {
        id: 'b6_s4',
        phase: 'Ergebnis',
        tex: '\\lim_{n \\to \\infty} \\frac{n + 1}{2} = \\infty > 1 \\implies \\text{Reihe divergiert}',
        texEn: '\\lim_{n \\to \\infty} \\frac{n + 1}{2} = \\infty > 1 \\implies \\text{series diverges}',
        text: 'lim (n→∞) (n + 1) / 2 = ∞ > 1 ⇒ Reihe divergiert',
        textEn: 'lim (n→∞) (n + 1) / 2 = ∞ > 1 ⇒ series diverges'
      }
    ],
    initialOrder: ['b6_s3', 'b6_s1', 'b6_s4', 'b6_s2'],
    orderHint:
      'Beginne mit dem Doppelbruch |aₙ₊₁ / aₙ|, multipliziere mit dem Kehrwert, kürze Fakultät und Potenz und berechne zuletzt den Grenzwert.',
    orderHintEn:
      'Start with the ratio |aₙ₊₁ / aₙ|, multiply by the reciprocal, cancel the factorial and power, and finally evaluate the limit.',
    fullSolution: {
      summary:
        'Es ergibt sich |aₙ₊₁ / aₙ| = (n + 1) / 2 und lim (n→∞) (n + 1) / 2 = ∞ > 1. Nach dem Quotientenkriterium divergiert die Reihe.',
      summaryEn:
        'We obtain |aₙ₊₁ / aₙ| = (n + 1) / 2 and lim (n→∞) (n + 1) / 2 = ∞ > 1. By the Ratio Test, the series diverges.',
      keyResult: 'Quotientenkriterium · lim = ∞ > 1 · divergiert',
      keyResultEn: 'Ratio Test · lim = ∞ > 1 · diverges'
    }
  }
];

export function getTaskById(taskId) {
  return TASKS.find((task) => task.id === taskId) || null;
}

export function getCriterionById(criterionId) {
  return CRITERIA.find((criterion) => criterion.id === criterionId) || null;
}

export function localizeArea(area, lang) {
  if (!area) return null;
  const isEn = lang === 'en';
  return {
    ...area,
    title: isEn ? area.titleEn || area.title : area.title,
    shortTitle: isEn ? area.shortTitleEn || area.shortTitle : area.shortTitle,
    subtitle: isEn ? area.subtitleEn || area.subtitle : area.subtitle
  };
}

export function localizeCriterion(criterion, lang) {
  if (!criterion) return null;
  const isEn = lang === 'en';
  return {
    ...criterion,
    name: isEn ? criterion.nameEn || criterion.name : criterion.name,
    subtitle: isEn ? criterion.subtitleEn || criterion.subtitle : criterion.subtitle,
    tex: isEn ? criterion.texEn || criterion.tex : criterion.tex,
    formula: isEn ? criterion.formulaEn || criterion.formula : criterion.formula
  };
}

export function localizeTask(task, lang) {
  if (!task) return null;
  const isEn = lang === 'en';
  return {
    ...task,
    title: isEn ? task.titleEn || task.title : task.title,
    shortLabel: isEn ? task.shortLabelEn || task.shortLabel : task.shortLabel,
    prompt: isEn ? task.promptEn || task.prompt : task.prompt,
    orderHint: isEn ? task.orderHintEn || task.orderHint : task.orderHint,
    seriesDisplay: {
      ...task.seriesDisplay,
      plain: isEn ? task.seriesDisplay.plainEn || task.seriesDisplay.plain : task.seriesDisplay.plain
    },
    steps: task.steps.map((step) => ({
      ...step,
      tex: isEn ? step.texEn || step.tex : step.tex,
      text: isEn ? step.textEn || step.text : step.text
    })),
    fullSolution: {
      ...task.fullSolution,
      summary: isEn ? task.fullSolution.summaryEn || task.fullSolution.summary : task.fullSolution.summary,
      keyResult: isEn ? task.fullSolution.keyResultEn || task.fullSolution.keyResult : task.fullSolution.keyResult
    }
  };
}

/**
 * Evaluates calculation step ordering with transparent integer partial credit.
 */
export function evaluateStepOrder(currentOrder, correctOrder, maxPoints) {
  if (!Array.isArray(currentOrder) || currentOrder.length !== correctOrder.length) {
    return { earned: 0, exactMatches: 0, total: correctOrder.length, isExact: false };
  }

  const total = correctOrder.length;
  let exactMatches = 0;
  for (let i = 0; i < total; i += 1) {
    if (currentOrder[i] === correctOrder[i]) {
      exactMatches += 1;
    }
  }

  if (exactMatches === total) {
    return { earned: maxPoints, exactMatches, total, isExact: true };
  }

  // Pairwise relative order agreements (Kendall concordance ratio)
  const indexMap = new Map(correctOrder.map((id, idx) => [id, idx]));
  let orderedPairs = 0;
  let totalPairs = 0;
  for (let i = 0; i < total; i += 1) {
    for (let j = i + 1; j < total; j += 1) {
      totalPairs += 1;
      if (indexMap.get(currentOrder[i]) < indexMap.get(currentOrder[j])) {
        orderedPairs += 1;
      }
    }
  }
  const pairRatio = totalPairs > 0 ? orderedPairs / totalPairs : 0;

  if (pairRatio === 0) {
    return { earned: 0, exactMatches, total, isExact: false };
  }

  const exactRatio = exactMatches / total;
  const combined = 0.5 * exactRatio + 0.5 * pairRatio;
  const rawEarned = Math.round(combined * maxPoints);
  const earned = Math.max(0, Math.min(maxPoints - 1, rawEarned));

  return { earned, exactMatches, total, isExact: false };
}

/**
 * Computes deterministic score and detailed breakdown for a task submission.
 */
export function evaluateTaskSubmission(task, userAnswers) {
  if (task.type === 'gift') {
    return {
      earnedPoints: task.maxPoints,
      maxPoints: task.maxPoints,
      isExact: true,
      breakdown: {
        gift: {
          label: 'Adventsgeschenk (Erste Woche geschafft)',
          earned: task.maxPoints,
          max: task.maxPoints,
          correct: true
        }
      },
      answers: {
        opened: true
      }
    };
  }

  const correctOrder = task.steps.map((step) => step.id);
  const submittedOrder =
    Array.isArray(userAnswers.stepOrder) && userAnswers.stepOrder.length === correctOrder.length
      ? userAnswers.stepOrder
      : task.initialOrder;

  const orderEval = evaluateStepOrder(submittedOrder, correctOrder, task.stepsPoints);

  return {
    earnedPoints: Math.min(task.maxPoints, orderEval.earned),
    maxPoints: task.maxPoints,
    isExact: orderEval.isExact,
    breakdown: {
      steps: {
        label: 'Reihenfolge der Rechenschritte',
        earned: orderEval.earned,
        max: task.stepsPoints,
        correct: orderEval.isExact,
        exactMatches: orderEval.exactMatches,
        totalSteps: orderEval.total
      }
    },
    answers: {
      stepOrder: submittedOrder
    }
  };
}
