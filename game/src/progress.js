// progress.js — stars and best scores per scene, kept for the session so
// the gallery fills in as scenes are completed.

export function createProgress() {
  return { byScene: new Map(), totalScore: 0, scenesCleared: 0 };
}

export function recordSceneResult(progress, sceneId, stars, score) {
  const previous = progress.byScene.get(sceneId);
  const firstClear = !previous;
  progress.byScene.set(sceneId, {
    stars: Math.max(stars, previous ? previous.stars : 0),
    bestScore: Math.max(score, previous ? previous.bestScore : 0),
    plays: (previous ? previous.plays : 0) + 1,
  });
  progress.totalScore += score;
  if (firstClear) progress.scenesCleared += 1;
  return firstClear;
}

export function starsForScene(progress, sceneId) {
  const entry = progress.byScene.get(sceneId);
  return entry ? entry.stars : 0;
}

export function totalStars(progress) {
  let sum = 0;
  for (const entry of progress.byScene.values()) sum += entry.stars;
  return sum;
}

// Demo progress used only by the screenshot states, so the gallery shot can
// show earned stars exactly as a returning player would see them.
export function seedDemoProgress(progress) {
  recordSceneResult(progress, 'market', 3, 1240);
  recordSceneResult(progress, 'harbor', 2, 980);
  recordSceneResult(progress, 'forest', 3, 1115);
  recordSceneResult(progress, 'workshop', 1, 760);
  return progress;
}
