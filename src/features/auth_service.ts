export interface LoginResponse {
  token: string;
}

export async function login(email: string, password: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users`, {
    method: "GET",
    headers: { "Content-Type": "*/*" },

  });

  if (!res.ok) {
    throw new Error("Login failed");
  }

  return res.json() as Promise<LoginResponse>;
}
