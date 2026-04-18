import type { GenerateRequest, TweakRequest } from "@/types";

const API_BASE = "/api";

export async function fetchGenerate(req: GenerateRequest): Promise<ReadableStream<Uint8Array>> {
  const res = await fetch(`${API_BASE}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`生成请求失败: ${err}`);
  }

  if (!res.body) throw new Error("响应体为空");
  return res.body;
}

export async function fetchTweak(req: TweakRequest): Promise<ReadableStream<Uint8Array>> {
  const res = await fetch(`${API_BASE}/tweak`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`微调请求失败: ${err}`);
  }

  if (!res.body) throw new Error("响应体为空");
  return res.body;
}

export async function readSSEStream(stream: ReadableStream<Uint8Array>, onChunk: (text: string) => void): Promise<void> {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("data:")) {
        const data = trimmed.slice(5).trim();
        if (data === "[DONE]") continue;
        onChunk(data);
      }
    }
  }
}
