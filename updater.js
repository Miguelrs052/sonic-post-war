/**
 * Sistema de Atualização Automática (GitHub Raw / Releases)
 * 
 * INSTRUÇÕES DE CONFIGURAÇÃO FUTURA:
 * Preencha as constantes GITHUB_OWNER e GITHUB_REPO abaixo quando criar seu repositório.
 * Enquanto estiverem vazias, o verificador permanece inativo sem gerar erros de rede.
 */

const UPDATE_CONFIG = {
  GITHUB_OWNER: "", // Ex.: "seu-usuario"
  GITHUB_REPO: "",  // Ex.: "sonic-post-war"
  BRANCH: "main",
  LOCAL_VERSION_FILE: "./version.json"
};

async function checkForUpdates() {
  if (!UPDATE_CONFIG.GITHUB_OWNER || !UPDATE_CONFIG.GITHUB_REPO) {
    console.info("[Updater] Repositório GitHub ainda não configurado. Verificação de atualização em espera.");
    return { status: "unconfigured" };
  }

  const remoteVersionUrl = `https://raw.githubusercontent.com/${UPDATE_CONFIG.GITHUB_OWNER}/${UPDATE_CONFIG.GITHUB_REPO}/${UPDATE_CONFIG.BRANCH}/version.json`;

  try {
    const localRes = await fetch(UPDATE_CONFIG.LOCAL_VERSION_FILE, { cache: "no-store" });
    if (!localRes.ok) throw new Error("Não foi possível ler o version.json local.");
    const localData = await localRes.json();

    const remoteRes = await fetch(remoteVersionUrl, { cache: "no-store" });
    if (!remoteRes.ok) throw new Error(`Falha ao consultar repositório remoto (HTTP ${remoteRes.status}).`);
    const remoteData = await remoteRes.json();

    if (isNewerVersion(remoteData.version, localData.version)) {
      console.info(`[Updater] Nova versão disponível: ${remoteData.version} (atual: ${localData.version})`);
      return {
        status: "update_available",
        currentVersion: localData.version,
        latestVersion: remoteData.version,
        releaseNotes: remoteData.releaseNotes || "",
        downloadUrl: `https://github.com/${UPDATE_CONFIG.GITHUB_OWNER}/${UPDATE_CONFIG.GITHUB_REPO}/releases/latest`
      };
    }

    console.info(`[Updater] O jogo já está na versão mais recente (${localData.version}).`);
    return { status: "up_to_date", currentVersion: localData.version };
  } catch (error) {
    console.warn("[Updater] Erro ao verificar atualizações:", error.message);
    return { status: "error", message: error.message };
  }
}

function isNewerVersion(remote, local) {
  const rParts = String(remote).split(".").map(Number);
  const lParts = String(local).split(".").map(Number);
  const len = Math.max(rParts.length, lParts.length);

  for (let i = 0; i < len; i++) {
    const r = rParts[i] || 0;
    const l = lParts[i] || 0;
    if (r > l) return true;
    if (r < l) return false;
  }
  return false;
}

// Exporta para uso em módulos ou navegador
if (typeof window !== "undefined") {
  window.SonicUpdater = {
    config: UPDATE_CONFIG,
    checkForUpdates
  };
}
