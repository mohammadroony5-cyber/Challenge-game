// Draft standalone module — not imported by the live game.
export function choosePair(records, usedIds, {category=null, reservedIds=[], recentTopicIds=[], rng=Math.random}={}) {
  const excluded=new Set([...usedIds,...reservedIds]);
  const all=records.filter(r=>!excluded.has(r.id)&&(!category||r.category===category));
  if(all.length<2) return null; // never silently recycle or use a different bank
  const preferred=all.filter(r=>!recentTopicIds.includes(r.topicId));
  const pool=preferred.length>=2?preferred:all;
  const pick=xs=>xs[Math.min(xs.length-1,Math.floor(rng()*xs.length))];
  const primary=pick(pool);
  const remaining=pool.filter(r=>r.id!==primary.id);
  const same=remaining.filter(r=>r.category===primary.category&&(!primary.topicId||r.topicId!==primary.topicId));
  const other=remaining.filter(r=>!primary.topicId||r.topicId!==primary.topicId);
  const reserve=pick(same.length?same:other.length?other:remaining);
  return {primaryId:primary.id,reserveId:reserve.id,shownIds:[]};
}
export function showQuestion(pair,id,usedIds){
  if(![pair.primaryId,pair.reserveId].includes(id)) throw Error("Unknown question");
  if(usedIds.includes(id)&&!pair.shownIds.includes(id)) throw Error("Already used");
  return {pair:{...pair,shownIds:[...new Set([...pair.shownIds,id])]},usedIds:[...new Set([...usedIds,id])]};
}
export function finishPair(pair,usedIds) {
  return {usedIds:[...new Set([...usedIds,...pair.shownIds])],releasedIds:[pair.primaryId,pair.reserveId].filter(id=>!pair.shownIds.includes(id))};
}
