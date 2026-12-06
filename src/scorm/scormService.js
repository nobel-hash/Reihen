import { SCORM } from 'pipwerks-scorm-api-wrapper';

const LOCAL_STORAGE_KEY = 'mathe_adventskalender_reihen_scorm12_v1';
const MAX_SCORE = 50;
const TOTAL_TASKS = 9;
const SUSPEND_DATA_LIMIT = 4096;

let isInitialized = false;
let isLmsConnected = false;
let hasQuit = false;
let sessionStartTimestamp = Date.now();
let unloadListenersRegistered = false;
let latestStateSnapshot = null;

function formatScorm12Time(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value) => String(value).padStart(2, '0');
  const clampedHours = Math.min(hours, 9999);
  return `${pad(clampedHours)}:${pad(minutes)}:${pad(seconds)}`;
}

function clampScore(score) {
  const numeric = Number(score);
  if (!Number.isFinite(numeric)) {
    return 0;
  }
  return Math.max(0, Math.min(MAX_SCORE, Math.round(numeric * 100) / 100));
}

function createEmptyProgress() {
  return {
    v: 1,
    submitted: {},
    location: 'calendar',
    totalScore: 0,
    completedCount: 0,
    status: 'incomplete'
  };
}

function serializeCompactState(state) {
  const submittedCompact = {};
  const sourceSubmitted = state && state.submitted ? state.submitted : {};

  Object.keys(sourceSubmitted).forEach((taskId) => {
    const entry = sourceSubmitted[taskId];
    if (!entry) return;
    submittedCompact[taskId] = {
      p: entry.earnedPoints ?? 0,
      m: entry.maxPoints ?? 0,
      b: entry.breakdown || {},
      a: entry.answers || {}
    };
  });

  const payload = {
    v: 1,
    s: submittedCompact,
    l: state.location || 'calendar',
    t: clampScore(state.totalScore || 0),
    c: Object.keys(submittedCompact).length
  };

  let serialized = JSON.stringify(payload);

  // Enforce SCORM 1.2 suspend_data 4096-character limit gracefully
  if (serialized.length > SUSPEND_DATA_LIMIT) {
    const trimmedSubmitted = {};
    Object.keys(submittedCompact).forEach((taskId) => {
      trimmedSubmitted[taskId] = {
        p: submittedCompact[taskId].p,
        m: submittedCompact[taskId].m,
        b: submittedCompact[taskId].b
      };
    });
    serialized = JSON.stringify({
      v: 1,
      s: trimmedSubmitted,
      l: payload.l,
      t: payload.t,
      c: payload.c
    });
  }

  return serialized.slice(0, SUSPEND_DATA_LIMIT);
}

function deserializeCompactState(rawString, fallbackLocation = 'calendar') {
  if (!rawString || typeof rawString !== 'string') {
    const empty = createEmptyProgress();
    empty.location = fallbackLocation || 'calendar';
    return empty;
  }

  try {
    const parsed = JSON.parse(rawString);
    if (!parsed || typeof parsed !== 'object') {
      return createEmptyProgress();
    }

    const submitted = {};
    const rawSubmitted = parsed.s || parsed.submitted || {};
    let totalScore = 0;

    Object.keys(rawSubmitted).forEach((taskId) => {
      const entry = rawSubmitted[taskId];
      if (!entry) return;
      const earnedPoints = Number(entry.p ?? entry.earnedPoints ?? 0);
      const maxPoints = Number(entry.m ?? entry.maxPoints ?? 0);
      submitted[taskId] = {
        earnedPoints: Number.isFinite(earnedPoints) ? earnedPoints : 0,
        maxPoints: Number.isFinite(maxPoints) ? maxPoints : 0,
        breakdown: entry.b || entry.breakdown || {},
        answers: entry.a || entry.answers || {}
      };
      totalScore += submitted[taskId].earnedPoints;
    });

    const completedCount = Object.keys(submitted).length;
    return {
      v: 1,
      submitted,
      location: parsed.l || parsed.location || fallbackLocation || 'calendar',
      totalScore: clampScore(totalScore),
      completedCount,
      status: completedCount >= TOTAL_TASKS ? 'completed' : 'incomplete'
    };
  } catch {
    return createEmptyProgress();
  }
}

function readLocalStorageState() {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    return deserializeCompactState(raw);
  } catch {
    return createEmptyProgress();
  }
}

function writeLocalStorageState(serialized) {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota / private mode failures
  }
}

function handlePageExit() {
  terminateScormSession();
}

function registerExitHandlersOnce() {
  if (unloadListenersRegistered || typeof window === 'undefined') {
    return;
  }
  unloadListenersRegistered = true;
  window.addEventListener('pagehide', handlePageExit);
  window.addEventListener('beforeunload', handlePageExit);
}

/**
 * Initializes SCORM 1.2 strictly once for the entire application lifecycle.
 * Falls back cleanly to LocalStorage when launched locally outside Moodle.
 */
export function initScormSession() {
  if (isInitialized) {
    return {
      connected: isLmsConnected,
      mode: isLmsConnected ? 'scorm' : 'local',
      state: latestStateSnapshot || loadProgress()
    };
  }

  isInitialized = true;
  hasQuit = false;
  sessionStartTimestamp = Date.now();

  try {
    SCORM.version = '1.2';
    SCORM.handleCompletionStatus = false;
    SCORM.handleExitMode = false;
    isLmsConnected = Boolean(SCORM.init());
  } catch {
    isLmsConnected = false;
  }

  let restoredState;

  if (isLmsConnected) {
    const entryMode = String(SCORM.get('cmi.core.entry') || '').trim();
    const suspendData = String(SCORM.get('cmi.suspend_data') || '').trim();
    const lessonLocation = String(SCORM.get('cmi.core.lesson_location') || '').trim();

    // Distinguish a fresh Moodle attempt cleanly from a resumed attempt
    if (entryMode === 'ab-initio' && !suspendData) {
      restoredState = createEmptyProgress();
      SCORM.set('cmi.core.score.min', '0');
      SCORM.set('cmi.core.score.max', String(MAX_SCORE));
      SCORM.set('cmi.core.score.raw', '0');
      SCORM.set('cmi.core.lesson_status', 'incomplete');
      SCORM.set('cmi.core.lesson_location', 'calendar');
      SCORM.save();
    } else {
      restoredState = deserializeCompactState(suspendData, lessonLocation || 'calendar');
      const currentStatus = String(SCORM.get('cmi.core.lesson_status') || '').trim();
      if (!currentStatus || currentStatus === 'not attempted') {
        SCORM.set('cmi.core.lesson_status', restoredState.status);
        SCORM.set('cmi.core.score.min', '0');
        SCORM.set('cmi.core.score.max', String(MAX_SCORE));
        SCORM.set('cmi.core.score.raw', String(restoredState.totalScore));
        SCORM.save();
      }
    }
  } else {
    restoredState = readLocalStorageState();
  }

  latestStateSnapshot = restoredState;
  registerExitHandlersOnce();

  return {
    connected: isLmsConnected,
    mode: isLmsConnected ? 'scorm' : 'local',
    state: restoredState
  };
}

export function loadProgress() {
  if (!isInitialized) {
    return initScormSession().state;
  }
  if (isLmsConnected) {
    const suspendData = String(SCORM.get('cmi.suspend_data') || '').trim();
    const lessonLocation = String(SCORM.get('cmi.core.lesson_location') || '').trim();
    latestStateSnapshot = deserializeCompactState(suspendData, lessonLocation || 'calendar');
    return latestStateSnapshot;
  }
  latestStateSnapshot = readLocalStorageState();
  return latestStateSnapshot;
}

/**
 * Saves progress, score, lesson_location, suspend_data, and lesson_status.
 */
export function saveProgress(nextState) {
  const submitted = nextState && nextState.submitted ? nextState.submitted : {};
  const completedCount = Object.keys(submitted).length;
  const computedTotal = Object.values(submitted).reduce(
    (sum, item) => sum + (Number(item?.earnedPoints) || 0),
    0
  );
  const finalScore = clampScore(computedTotal);
  const lessonStatus = completedCount >= TOTAL_TASKS ? 'completed' : 'incomplete';
  const location = String(nextState?.location || 'calendar');

  const normalized = {
    v: 1,
    submitted,
    location,
    totalScore: finalScore,
    completedCount,
    status: lessonStatus
  };

  latestStateSnapshot = normalized;
  const compactJson = serializeCompactState(normalized);

  if (isLmsConnected && !hasQuit) {
    try {
      SCORM.set('cmi.core.score.min', '0');
      SCORM.set('cmi.core.score.max', String(MAX_SCORE));
      SCORM.set('cmi.core.score.raw', String(finalScore));
      SCORM.set('cmi.core.lesson_status', lessonStatus);
      SCORM.set('cmi.core.lesson_location', location);
      SCORM.set('cmi.suspend_data', compactJson);
      SCORM.save();
    } catch {
      writeLocalStorageState(compactJson);
    }
  } else {
    writeLocalStorageState(compactJson);
  }

  return normalized;
}

export function updateLessonLocation(location) {
  if (!latestStateSnapshot) {
    latestStateSnapshot = createEmptyProgress();
  }
  const updated = {
    ...latestStateSnapshot,
    location: String(location || 'calendar')
  };
  latestStateSnapshot = updated;
  const compactJson = serializeCompactState(updated);

  if (isLmsConnected && !hasQuit) {
    try {
      SCORM.set('cmi.core.lesson_location', updated.location);
      SCORM.set('cmi.suspend_data', compactJson);
      SCORM.save();
    } catch {
      writeLocalStorageState(compactJson);
    }
  } else {
    writeLocalStorageState(compactJson);
  }
}

/**
 * Resets local progress (strictly for local mode outside Moodle).
 */
export function resetLocalProgress() {
  if (isLmsConnected) {
    return latestStateSnapshot;
  }
  const empty = createEmptyProgress();
  latestStateSnapshot = empty;
  try {
    window.localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return empty;
}

export function getScormStatus() {
  return {
    initialized: isInitialized,
    connected: isLmsConnected,
    mode: isLmsConnected ? 'scorm' : 'local'
  };
}

/**
 * Gracefully terminates the SCORM 1.2 session strictly ONCE when leaving the page.
 * 1. Saves current progress
 * 2. Sets cmi.core.session_time
 * 3. Sets cmi.core.exit to 'suspend' when incomplete
 * 4. Calls SCORM.save()
 * 5. Calls SCORM.quit() once
 */
export function terminateScormSession() {
  if (!isInitialized || hasQuit) {
    return;
  }

  const snapshot = latestStateSnapshot || createEmptyProgress();
  const compactJson = serializeCompactState(snapshot);

  if (!isLmsConnected) {
    writeLocalStorageState(compactJson);
    hasQuit = true;
    return;
  }

  hasQuit = true;

  try {
    const elapsedMs = Date.now() - sessionStartTimestamp;
    const sessionTime = formatScorm12Time(elapsedMs);
    const isComplete = snapshot.completedCount >= TOTAL_TASKS;

    SCORM.set('cmi.core.score.min', '0');
    SCORM.set('cmi.core.score.max', String(MAX_SCORE));
    SCORM.set('cmi.core.score.raw', String(clampScore(snapshot.totalScore)));
    SCORM.set('cmi.core.lesson_status', isComplete ? 'completed' : 'incomplete');
    SCORM.set('cmi.core.lesson_location', snapshot.location || 'calendar');
    SCORM.set('cmi.suspend_data', compactJson);
    SCORM.set('cmi.core.session_time', sessionTime);
    SCORM.set('cmi.core.exit', isComplete ? '' : 'suspend');
    SCORM.save();
    SCORM.quit();
  } catch {
    // Ignore errors during window unload
  }
}
