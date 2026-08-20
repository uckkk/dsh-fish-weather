import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "出钓天气判断";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "fish_weather",
    description: "出钓天气判断：按参数返回钓鱼实战方案。",
    parameters: {"pressure":{"type":"number","description":"气压（hPa），默认1005"},"temp":{"type":"number","description":"气温（℃），默认20"},"wind":{"type":"string","description":"风力（无风/微风/3-4级/5级以上），默认微风"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const pressure = a.pressure || 1005;
  const temp = a.temp || 20;
  const wind = a.wind || "微风";
  let score = 0;
  if (pressure >= 1005 && pressure <= 1015) score += 4; else if (pressure >= 1000) score += 2; else score += 0;
  if (temp >= 18 && temp <= 28) score += 3; else if (temp >= 10) score += 2; else if (temp < 5) score += -2;
  const windOk = { "无风": 1, "微风": 3, "3-4级": 2, "5级以上": -3 }[wind] ?? 0;
  score += windOk;
  const verdict = score >= 7 ? "适合出钓，鱼口活跃" : score >= 4 ? "可以出钓，找好钓位" : "鱼口差，不建议出钓";
  return { output: { pressure, temp, wind, score, verdict, note: "气压 1005-1015hPa 鱼口最好；降温第一天好钓、持续低温难钓；风浪大钓下风口。" } };
})(args),
  }));
}

export { apply, inject, name };
