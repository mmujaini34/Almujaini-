// زيارة يومية لقاعدة البيانات حتى لا توقفها Supabase بسبب قلة الحركة (الموعد في vercel.json).
// تقرأ اسمًا واحدًا بالمفتاح العام نفسه الذي يستخدمه الموقع، ولا تغيّر شيئًا.
const SUPABASE_URL = "https://fjjavswshxsjvocrkjox.supabase.co";
const SUPABASE_KEY = "sb_publishable_RnfnO_UOIrny2cjCPvLoyg__pTvE9Ge";

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    const answer = await fetch(SUPABASE_URL + "/rest/v1/people?select=id&limit=1", {
      headers: { apikey: SUPABASE_KEY },
      signal: AbortSignal.timeout(20000)
    });
    const rows = answer.ok ? await answer.json() : [];
    const awake = Array.isArray(rows) && rows.length === 1;
    if (!awake) console.error("Database did not answer.", answer.status);
    res.status(awake ? 200 : 502).json({ awake });
  } catch (error) {
    console.error("Database did not answer.", error);
    res.status(502).json({ awake: false });
  }
};
