# Creates/pushes the public thin-client repo (source only — no ASR backend).
# Prerequisites: gh auth login  AND  git configured.
$ErrorActionPreference = "Stop"
$here = Split-Path -Parent $PSScriptRoot
Set-Location $here

pnpm run build

$tmp = Join-Path $env:TEMP "agentserviceranking-mcp-publish"
if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
New-Item -ItemType Directory -Path $tmp | Out-Null

$copy = @(
  "package.json","tsconfig.json","server.json","README.md","LICENSE","PUBLISH.md",
  ".gitignore",".npmignore","src","scripts","dist"
)
foreach ($item in $copy) {
  $src = Join-Path $here $item
  if (Test-Path $src) {
    Copy-Item -Recurse -Force $src (Join-Path $tmp $item)
  }
}

Set-Location $tmp
git init -b main
git add .
git commit -m "Initial public MCP client for Agent Service Ranking."

gh repo view sethyu1/agentserviceranking-mcp 2>$null
if ($LASTEXITCODE -ne 0) {
  gh repo create sethyu1/agentserviceranking-mcp --public --source=. --remote=origin --push
} else {
  git remote add origin https://github.com/sethyu1/agentserviceranking-mcp.git 2>$null
  git push -u origin main
}

Write-Host "Repo: https://github.com/sethyu1/agentserviceranking-mcp"
Write-Host "Next: npm publish --access public"
Write-Host "Then: mcp-publisher login github && mcp-publisher publish"
