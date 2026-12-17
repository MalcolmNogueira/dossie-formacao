// Configuração do Dossiê de Formação
// No Supabase, abra o seu projeto e vá em Project Settings → API
// (em algumas telas: Settings → API Keys).
// - SUPABASE_URL: copie o valor de "Project URL".
// - SUPABASE_ANON_KEY: copie a chave "publishable" (ou "anon public", nas telas antigas).
// A chave publishable/anon é feita para ser usada no navegador: quem protege
// os dados de cada pessoa são as regras de segurança (RLS) do banco.
// NUNCA use aqui a chave "service_role" (secret): ela ignora a segurança
// e jamais deve ir para o GitHub ou para qualquer site público.
window.DOSSIE_CONFIG = {
  SUPABASE_URL: "https://nvxzikohkscopkygqauq.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_xL6uHRn2nlOUlc5KSQyZ-g_bTCnsPGa"
};
