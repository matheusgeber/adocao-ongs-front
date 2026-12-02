const TOKEN_KEY = "token";
const OITO_HORAS = 60 * 60 * 8;

export function setToken(token) {
  document.cookie = `${TOKEN_KEY}=${token}; path=/; max-age=${OITO_HORAS}; SameSite=Lax`;
}

export function removeToken() {
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0`;
}

export function getToken() {
  if (typeof document === "undefined") return null;

  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${TOKEN_KEY}=`));

  return cookie ? cookie.split("=")[1] : null;
}

export function isAuthenticated() {
  return !!getToken();
}
