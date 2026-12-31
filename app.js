const $ = id => document.getElementById(id);
const put = (id, value) => $(id).textContent = value === undefined || value === null || value === "" ? "—" : String(value);
const date = value => {
  if (!value) return "—";
  const d = new Date(Number(value) * 1000);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString();
};
$("lookup").addEventListener("submit", async e => {
  e.preventDefault();
  const uid = $("uid").value.trim(), region = $("region").value;
  if (!/^\d{5,15}$/.test(uid)) { $("status").textContent = "UID 5–15 digits ka hona chahiye."; $("status").className = "status error"; return; }
  $("go").disabled = true; $("go").textContent = "LOADING...";
  $("status").className = "status"; $("status").textContent = "Player data fetch ho raha hai…"; $("result").hidden = true;
  try {
    const response = await fetch(`/api/player?uid=${encodeURIComponent(uid)}&region=${encodeURIComponent(region)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || `Lookup error (${response.status})`);
    const a = data.AccountInfo || data.accountInfo || data.basicInfo || {};
    const g = data.GuildInfo || data.guildInfo || data.clanBasicInfo || {};
    const p = data.AccountProfileInfo || data.profileInfo || {};
    const s = data.socialinfo || data.socialInfo || {};
    const c = data.creditScoreInfo || {};
    put("name", a.AccountName ?? a.nickname ?? a.name);
    put("playerId", a.AccountID ?? a.accountId ?? uid);
    put("level", a.AccountLevel ?? a.level);
    put("likes", a.AccountLikes ?? a.liked);
    put("brRank", a.BrRankPoint ?? a.rank);
    put("csRank", a.CsRankPoint ?? a.csRank);
    put("playerRegion", a.AccountRegion ?? a.region ?? region);
    put("guild", g.GuildName ?? g.clanName);
    put("guildLevel", g.GuildLevel ?? g.clanLevel);
    put("guildMembers", g.GuildMember ?? g.memberNum);
    put("guildId", g.GuildID ?? g.clanId);
    put("created", date(a.AccountCreateTime ?? a.createTime));
    put("lastLogin", date(a.AccountLastLogin ?? a.lastLogin));
    put("exp", a.AccountEXP ?? a.exp);
    put("season", a.AccountSeasonId ?? a.seasonId);
    put("avatarId", a.AccountAvatarId ?? p.avatarId);
    put("banner", a.AccountBannerId ?? p.bannerId);
    put("title", a.Title ?? a.title);
    put("credit", c.creditScore ?? c.CreditScore);
    put("signature", s.signature ?? s.AccountSignature);
    $("avatar").textContent = String(a.AccountName ?? a.nickname ?? "FF").slice(0,2).toUpperCase();
    $("result").hidden = false;
    $("status").textContent = "Lookup complete. Available profile fields are displayed.";
  } catch (err) {
    $("status").textContent = err.message + " — Provider may be temporarily unavailable or may have changed its API.";
    $("status").className = "status error";
  } finally { $("go").disabled = false; $("go").textContent = "SEARCH ↗"; }
});
$("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("playerId").textContent); $("copy").textContent = "COPIED"; setTimeout(() => $("copy").textContent = "COPY", 1200); }
  catch { $("copy").textContent = "FAILED"; }
});