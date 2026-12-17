const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export function getStoredToken(): string | null {
  return localStorage.getItem("jobready_token");
}

export function setStoredToken(token: string | null) {
  if (token) {
    localStorage.setItem("jobready_token", token);
  } else {
    localStorage.removeItem("jobready_token");
  }
}

export function getStoredProfileId(): number | null {
  const val = localStorage.getItem("jobready_profile_id");
  return val ? Number(val) : null;
}

export function setStoredProfileId(id: number | null) {
  if (id !== null) {
    localStorage.setItem("jobready_profile_id", String(id));
  } else {
    localStorage.removeItem("jobready_profile_id");
  }
}

export async function apiFetch<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getStoredToken();
  const profileId = getStoredProfileId();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  if (profileId !== null) {
    headers["X-Profile-Id"] = String(profileId);
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const errBody = await response.json();
      if (errBody?.detail) {
        message = typeof errBody.detail === "string" ? errBody.detail : JSON.stringify(errBody.detail);
      }
    } catch {
      // ignore json parse failure
    }
    throw new Error(message);
  }

  return response.json();
}
