# Sonic Post-War

## Estrutura dos Arquivos
- `index.html`: Arquivo original do jogo preservado integralmente.
- `version.json`: Controle de versão local e lista de arquivos da distribuição.
- `updater.js`: Módulo de verificação de atualizações preparado para o GitHub.
- `.github/workflows/release.yml`: Automação do GitHub Actions para gerar pacotes ZIP a cada nova tag de versão (`v*`).

## Como ativar o sistema de atualização
1. Crie um repositório no GitHub e envie todos os arquivos desta pasta.
2. Abra o arquivo `updater.js` e preencha `GITHUB_OWNER` (seu usuário) e `GITHUB_REPO` (nome do repositório).
3. Abra o arquivo `version.json` e preencha o campo `"repository"` com `"seu-usuario/seu-repositorio"`.
4. Para carregar o verificador sem alterar o `index.html` original, utilize um wrapper ou inclua `<script src="updater.js"></script>` quando desejar ativar a checagem automática.
