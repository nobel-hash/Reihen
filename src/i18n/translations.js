export const DEFAULT_LANGUAGE = 'en';

export const TRANSLATIONS = {
  en: {
    docTitle: 'Math Advent Calendar – Series',
    brand: 'Math Advent Calendar',
    navAria: 'Main navigation',
    navCalendar: 'Calendar',
    navResults: 'Results',
    toCalendar: 'Back to Calendar',
    resultsWithScore: (score, max) => `Results (${score}/${max})`,
    musicOff: 'Music off',
    musicOn: 'Jingle Bells',
    musicTurnOnAria: 'Turn on Jingle Bells Christmas music',
    musicTurnOffAria: 'Turn off Jingle Bells Christmas music',
    languageToggleAria: 'Switch language between English and German',
    footerLeft:
      'Math Advent Calendar – Series · Interactive Calculus Practice Platform (Geometric Series & Convergence Tests)',
    maxPointsShort: (max) => `Max. ${max} pts`,
    maxPointsFull: (max) => `Max. ${max} points`,

    // ScoreBoard
    scoreboardAria: 'Progress and score',
    totalScoreLabel: 'Total Score Earned',
    completedDoorsLabel: 'Completed Doors',
    geometricSeriesLabel: 'Geometric Series',
    convergenceTestsLabel: 'Convergence Tests',
    ptsUnit: 'pts',
    overallProgress: (done, total) => `Overall progress (${done} of ${total} doors completed)`,
    progressBarAria: 'Progress of completed doors',

    // AdventCalendar
    heroBadge: 'Winter Edition Calculus',
    heroTitle: 'Math Advent Calendar – Series',
    heroDescription:
      'Open the first nine doors of the Advent calendar to solve tasks on geometric series and convergence & divergence tests. The remaining days rest beneath a layer of winter ice.',
    heroAlt:
      'Winter alpine landscape with snow-covered pines, reindeer, Santa sleigh in the night sky, string lights, and gifts',
    openDoorCta: (day) => `Open Door ${day}`,
    continueDayCta: (day) => `Continue with Day ${day}`,
    viewTotalResultsCta: (score, max) => `View Final Results (${score} / ${max} pts)`,
    resultsOverviewBtn: 'Results Overview',
    decemberDoorsLabel: 'December · 24 Doors',
    calendarHeading: 'Advent Calendar',
    calendarHint: 'Days 1–9 openable · Days 10–24 frozen',
    monthAbbr: 'Dec.',
    giftDoorTopic: 'First Week Completed · Gift',
    geometricDoorTopic: 'Geometric Series',
    criterionDoorTopic: 'Convergence Test',
    openDoorAria: (day, title) => `Open Day ${day}: ${title}`,
    actionOpen: 'Open',
    actionView: 'View',
    actionUnwrap: 'Unwrap',
    actionOpened: 'Opened',
    frozenDoorAria: (day) => `Day ${day} is frozen and cannot be opened`,
    frozenCenterLabel: 'Frozen',
    frozenBottomLeft: 'Iced over',
    frozenBottomRight: 'Locked',

    // SantaTransition
    santaOpeningAria: (day) => `Opening Door ${day}`,
    santaOpeningText: (day) => `Opening Door ${day} …`,
    dayLabel: (day) => `Day ${day}`,
    skipBtn: 'Skip',

    // TaskCard
    backToCalendar: 'Back to Calendar',
    backToAdventCalendar: 'Back to Advent Calendar',
    doorLabel: (day) => `Door ${day}`,
    giftHeaderTag: (day) => `Door ${day} · First Week Completed`,
    giftHeaderEarned: (earned, max) => `Claimed: ${earned} / ${max} points`,
    giftHeaderPending: (max) => `+${max} bonus points`,
    giftBoxOpenedAria: 'Advent gift has been opened',
    giftBoxClosedAria: 'Open gift box',
    giftUnopenedHeading: 'First Week Completed!',
    giftUnopenedBodyPrefix: 'Congratulations on completing the first week! Behind Door',
    giftUnopenedBodyMiddle: 'awaits a festive gift box instead of a math problem, awarding',
    giftUnopenedBodyBold: '6 bonus points',
    giftUnopenedBodySuffix: 'straight to your total score.',
    giftOpenBtn: 'Open Gift Box (+6 Points)',
    giftOpenedStatus: 'Gift box opened · 6 / 6 points awarded',
    giftOpenedHeading: '6 bonus points have been gifted to you!',
    giftOpenedBody:
      'Great job completing the first week! Your 6 bonus points have been added directly to your total score and saved.',
    toFinalEvaluation: 'Go to Final Summary',
    nextDayBtn: (day) => `Continue to Day ${day}`,
    toResultsOverview: 'Go to Results Overview',
    taskScoreResult: (earned, max) => `Score: ${earned} / ${max} points`,
    taskScoreMax: (max) => `Up to ${max} points`,
    givenSeriesLabel: 'Given series:',
    givenCriterionLabel: (name) => `Given test: ${name}`,
    stepsSectionTitle: (pts) => `Arrange the calculation steps in the correct order (${pts} points)`,
    stepsSectionInstruction:
      'Sort the calculation steps via drag-and-drop or using the arrow buttons.',
    submitHelperText:
      'Submit the task to evaluate your order. If any cards are still in the wrong place, you can immediately try again.',
    submitDayBtn: (day) => `Submit Day ${day}`,
    feedbackPerfectHeading: 'All calculation steps are in the correct order',
    feedbackWrongHeading: (count) =>
      `${count} ${count === 1 ? 'card is' : 'cards are'} still in the wrong position`,
    feedbackPerfectBody: (day) => `Door ${day} was solved completely correctly and saved.`,
    feedbackWrongBody:
      'The misplaced cards are highlighted in red above. The correct order is not revealed — you can try the task again right away.',
    pointsEarnedLabel: 'Points Earned',
    summaryLabel: 'Summary',
    approachHintLabel: 'Hint on Approach',
    retryTaskBtn: 'Try Task Again',

    // DragDropSteps
    resetOrderBtn: 'Reset',
    checkOrderBtn: 'Check Order',
    checkOrderExact: 'Great job! All calculation steps are in the mathematically correct order.',
    checkOrderPartial: (exact, total, hint) =>
      `${exact} of ${total} steps are already in the right position. ${hint}`,
    sortableListAria: 'Sortable mathematical calculation steps',
    positionAria: (pos, total, text) => `Position ${pos} of ${total}: ${text}`,
    dragGripTitle: 'Drag to reorder',
    correctPosition: 'Correct position',
    wrongPosition: 'Wrong position',
    moveUpAria: (pos) => `Move step ${pos} up`,
    moveDownAria: (pos) => `Move step ${pos} down`,
    moveUpTitle: 'Move up',
    moveDownTitle: 'Move down',
    dragUsageNote:
      'Controls: Drag cards by the handle (mouse or touch), use the arrow buttons, or focus a card and press the ↑ / ↓ arrow keys.',

    // ResultPage
    resultSceneAlt:
      'Winter observatory with snow-covered pines, golden lights, reindeer, and gifts',
    exerciseCompleted: 'Exercise Completed',
    interimStatus: 'Progress Summary',
    statusAllCompleted: 'Completed · All 9 doors finished',
    statusInProgress: (done, total) => `In Progress · ${done} of ${total} doors completed`,
    pointsWord: 'points',
    perfIncomplete: (remaining) =>
      `${remaining === 1 ? '1 door is' : `${remaining} doors are`} still open. The exercise is marked complete once all nine doors have been submitted.`,
    perfHigh:
      'Outstanding performance! You have a strong command of both geometric series and convergence/divergence tests.',
    perfGood:
      'Very solid work! Your core convergence strategies are reliable — feel free to review any individual door if you want to improve further.',
    perfMedium:
      'Good foundation! All nine doors are finished. Revisit individual doors whenever you want to practice the calculation steps again.',
    perfBase:
      'All nine doors have been submitted and graded. Review individual doors to further strengthen your mastery of the convergence tests.',
    areaASummaryTitle: 'Geometric Series (Days 1–3)',
    areaBSummaryTitle: 'Convergence Tests & Gift (Days 4–9)',
    tableHeading: 'Results Overview of All Nine Doors',
    tableTotalLabel: (score, max) => `Total Score: ${score} / ${max}`,
    colDay: 'Day',
    colTopic: 'Topic',
    colSeries: 'Series',
    colStatus: 'Status',
    colPoints: 'Points',
    colAction: 'Action',
    rowGiftCategory: 'First Week Completed · Advent Gift',
    rowGeoCategory: 'Geometric Series',
    rowCriterionCategory: 'Convergence Test',
    statusClaimed: 'Claimed',
    statusSubmitted: 'Submitted',
    statusOpen: 'Open',
    actionRetry: 'Try again',
    totalRowLabel: (done, total) => `Total Result (${done} of ${total} doors completed)`,
    resetBtn: 'Reset',
    cancelBtn: 'Cancel',
    confirmResetBtn: 'Confirm Reset'
  },

  de: {
    docTitle: 'Mathe-Adventskalender – Reihen',
    brand: 'Mathe-Adventskalender',
    navAria: 'Hauptnavigation',
    navCalendar: 'Kalender',
    navResults: 'Ergebnis',
    toCalendar: 'Zum Kalender',
    resultsWithScore: (score, max) => `Ergebnis (${score}/${max})`,
    musicOff: 'Musik aus',
    musicOn: 'Jingle Bells',
    musicTurnOnAria: 'Weihnachtsmusik Jingle Bells einschalten',
    musicTurnOffAria: 'Weihnachtsmusik Jingle Bells ausschalten',
    languageToggleAria: 'Sprache zwischen Englisch und Deutsch wechseln',
    footerLeft:
      'Mathe-Adventskalender – Reihen · Interaktive Übungsplattform für Analysis (Geometrische Reihe & Konvergenzkriterien)',
    maxPointsShort: (max) => `Max. ${max} Pkt.`,
    maxPointsFull: (max) => `Max. ${max} Punkte`,

    // ScoreBoard
    scoreboardAria: 'Fortschritt und Punktestand',
    totalScoreLabel: 'Erreichte Gesamtpunkte',
    completedDoorsLabel: 'Bearbeitete Türchen',
    geometricSeriesLabel: 'Geometrische Reihe',
    convergenceTestsLabel: 'Konvergenzkriterien',
    ptsUnit: 'Pkt.',
    overallProgress: (done, total) => `Gesamtfortschritt (${done} von ${total} Türchen abgegeben)`,
    progressBarAria: 'Fortschritt der bearbeiteten Türchen',

    // AdventCalendar
    heroBadge: 'Winteredition Analysis',
    heroTitle: 'Mathe-Adventskalender – Reihen',
    heroDescription:
      'Öffne die ersten neun Türchen des Adventskalenders, um Aufgaben zu geometrischen Reihen sowie zu Konvergenz- und Divergenzkriterien zu lösen. Die übrigen Tage ruhen unter einer winterlichen Eisschicht.',
    heroAlt:
      'Winterliche Alpenlandschaft mit verschneiten Tannen, Rentier, Weihnachtsschlitten am Nachthimmel, Lichterketten und Geschenken',
    openDoorCta: (day) => `Türchen ${day} öffnen`,
    continueDayCta: (day) => `Weiter mit Tag ${day}`,
    viewTotalResultsCta: (score, max) => `Gesamtergebnis ansehen (${score} / ${max} Pkt.)`,
    resultsOverviewBtn: 'Ergebnisübersicht',
    decemberDoorsLabel: 'Dezember · 24 Türchen',
    calendarHeading: 'Adventskalender',
    calendarHint: 'Tage 1–9 zum Öffnen · Tage 10–24 eingefroren',
    monthAbbr: 'Dez.',
    giftDoorTopic: 'Erste Woche geschafft · Geschenk',
    geometricDoorTopic: 'Geometrische Reihe',
    criterionDoorTopic: 'Konvergenzkriterium',
    openDoorAria: (day, title) => `Tag ${day} öffnen: ${title}`,
    actionOpen: 'Öffnen',
    actionView: 'Ansehen',
    actionUnwrap: 'Auspacken',
    actionOpened: 'Geöffnet',
    frozenDoorAria: (day) => `Tag ${day} ist eingefroren und kann nicht geöffnet werden`,
    frozenCenterLabel: 'Eingefroren',
    frozenBottomLeft: 'Zugefroren',
    frozenBottomRight: 'Gesperrt',

    // SantaTransition
    santaOpeningAria: (day) => `Türchen ${day} wird geöffnet`,
    santaOpeningText: (day) => `Türchen ${day} öffnet sich …`,
    dayLabel: (day) => `Tag ${day}`,
    skipBtn: 'Überspringen',

    // TaskCard
    backToCalendar: 'Zurück zum Kalender',
    backToAdventCalendar: 'Zurück zum Adventskalender',
    doorLabel: (day) => `Türchen ${day}`,
    giftHeaderTag: (day) => `Türchen ${day} · Erste Woche geschafft`,
    giftHeaderEarned: (earned, max) => `Erhalten: ${earned} / ${max} Punkte`,
    giftHeaderPending: (max) => `+${max} geschenkte Punkte`,
    giftBoxOpenedAria: 'Adventsgeschenk wurde geöffnet',
    giftBoxClosedAria: 'Geschenkpaket öffnen',
    giftUnopenedHeading: 'Erste Woche geschafft!',
    giftUnopenedBodyPrefix: 'Glückwunsch zur geschafften ersten Woche! Hinter Türchen',
    giftUnopenedBodyMiddle: 'wartet keine Rechenaufgabe, sondern ein Geschenkpaket mit',
    giftUnopenedBodyBold: '6 geschenkten Punkten',
    giftUnopenedBodySuffix: 'für deinen Punktestand.',
    giftOpenBtn: 'Geschenkpaket öffnen (+6 Punkte)',
    giftOpenedStatus: 'Geschenkpaket geöffnet · 6 / 6 Punkte gutgeschrieben',
    giftOpenedHeading: '6 Punkte wurden dir geschenkt!',
    giftOpenedBody:
      'Super, die erste Woche ist geschafft! Deine 6 Bonuspunkte wurden direkt zu deiner Gesamtpunktzahl addiert und gespeichert.',
    toFinalEvaluation: 'Zur Gesamtauswertung',
    nextDayBtn: (day) => `Weiter zu Tag ${day}`,
    toResultsOverview: 'Zur Ergebnisübersicht',
    taskScoreResult: (earned, max) => `Ergebnis: ${earned} / ${max} Punkte`,
    taskScoreMax: (max) => `Maximal ${max} Punkte`,
    givenSeriesLabel: 'Gegebene Reihe:',
    givenCriterionLabel: (name) => `Vorgegebenes Kriterium: ${name}`,
    stepsSectionTitle: (pts) => `Rechenschritte in die richtige Reihenfolge bringen (${pts} Punkte)`,
    stepsSectionInstruction:
      'Ordne die Rechenschritte per Drag-and-Drop oder mit den Pfeil-Schaltflächen.',
    submitHelperText:
      'Schließe die Aufgabe ab, um deine Sortierung zu bewerten. Falls Karten noch falsch stehen, kannst du sie direkt korrigieren.',
    submitDayBtn: (day) => `Tag ${day} abschließen`,
    feedbackPerfectHeading: 'Alle Rechenschritte sind richtig geordnet',
    feedbackWrongHeading: (count) =>
      `${count} ${count === 1 ? 'Karte steht' : 'Karten stehen'} noch an der falschen Position`,
    feedbackPerfectBody: (day) => `Türchen ${day} wurde vollständig korrekt gelöst und gespeichert.`,
    feedbackWrongBody:
      'Die falsch platzierten Karten sind oben rot markiert. Die richtige Reihenfolge wird nicht verraten — du kannst die Aufgabe direkt noch einmal versuchen.',
    pointsEarnedLabel: 'Erreichte Punktzahl',
    summaryLabel: 'Zusammenfassung',
    approachHintLabel: 'Hinweis zum Vorgehen',
    retryTaskBtn: 'Aufgabe nochmal versuchen',

    // DragDropSteps
    resetOrderBtn: 'Zurücksetzen',
    checkOrderBtn: 'Reihenfolge prüfen',
    checkOrderExact: 'Sehr gut! Alle Lösungsschritte stehen in der mathematisch korrekten Reihenfolge.',
    checkOrderPartial: (exact, total, hint) =>
      `${exact} von ${total} Schritten stehen bereits an der richtigen Position. ${hint}`,
    sortableListAria: 'Sortierbare mathematische Lösungsschritte',
    positionAria: (pos, total, text) => `Position ${pos} von ${total}: ${text}`,
    dragGripTitle: 'Zum Verschieben ziehen',
    correctPosition: 'Richtige Position',
    wrongPosition: 'Falsche Position',
    moveUpAria: (pos) => `Schritt ${pos} nach oben verschieben`,
    moveDownAria: (pos) => `Schritt ${pos} nach unten verschieben`,
    moveUpTitle: 'Nach oben',
    moveDownTitle: 'Nach unten',
    dragUsageNote:
      'Bedienung: Ziehe Karten über das Griff-Symbol (Maus oder Touch), nutze die Pfeil-Schaltflächen oder markiere eine Karte und drücke die Pfeiltasten ↑ / ↓.',

    // ResultPage
    resultSceneAlt:
      'Winterliche Sternwarte mit verschneiten Tannen, goldenen Lichtern, Rentieren und Geschenken',
    exerciseCompleted: 'Übung abgeschlossen',
    interimStatus: 'Zwischenstand',
    statusAllCompleted: 'Abgeschlossen · Alle 9 Türchen abgeschlossen',
    statusInProgress: (done, total) => `In Bearbeitung · ${done} von ${total} Türchen abgegeben`,
    pointsWord: 'Punkte',
    perfIncomplete: (remaining) =>
      `Es ${remaining === 1 ? 'ist noch 1 Türchen' : `sind noch ${remaining} Türchen`} offen. Erst nach dem Abschließen aller neun Türchen gilt die Übung als abgeschlossen.`,
    perfHigh:
      'Hervorragende Leistung! Du beherrschst sowohl die geometrische Reihe als auch die Konvergenz- und Divergenzkriterien sehr sicher.',
    perfGood:
      'Sehr solide Bearbeitung! Die zentralen Konvergenzstrategien sitzen zuverlässig — prüfe bei Bedarf noch einzelne Aufgaben.',
    perfMedium:
      'Gute Grundlage! Alle neun Türchen sind abgeschlossen. Nutze die einzelnen Türchen bei Bedarf zur gezielten Wiederholung.',
    perfBase:
      'Alle neun Türchen wurden vollständig abgeschlossen und gewertet. Schau dir die einzelnen Türchen noch einmal an, um die Kriterien weiter zu festigen.',
    areaASummaryTitle: 'Geometrische Reihe (Tage 1–3)',
    areaBSummaryTitle: 'Konvergenzkriterien & Geschenk (Tage 4–9)',
    tableHeading: 'Ergebnisübersicht aller neun Türchen',
    tableTotalLabel: (score, max) => `Gesamtpunktzahl: ${score} / ${max}`,
    colDay: 'Tag',
    colTopic: 'Thema',
    colSeries: 'Reihe',
    colStatus: 'Status',
    colPoints: 'Punkte',
    colAction: 'Aktion',
    rowGiftCategory: 'Erste Woche geschafft · Adventsgeschenk',
    rowGeoCategory: 'Geometrische Reihe',
    rowCriterionCategory: 'Konvergenzkriterium',
    statusClaimed: 'Eingelöst',
    statusSubmitted: 'Abgegeben',
    statusOpen: 'Offen',
    actionRetry: 'Nochmal versuchen',
    totalRowLabel: (done, total) => `Gesamtergebnis (${done} von ${total} Türchen abgegeben)`,
    resetBtn: 'Zurücksetzen',
    cancelBtn: 'Abbrechen',
    confirmResetBtn: 'Zurücksetzen'
  }
};

export function getTranslations(lang) {
  return TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANGUAGE];
}
