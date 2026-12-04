// 修改标题即可开始写作。使用自带的 GitHub Pages workflow 时，仓库和站点地址会自动识别。
export const siteSettings = {
  pageTitle: "My work",
  // 使用自带 workflow 时留空；需要覆盖时填写 "用户名/仓库名"。
  repository: "",
  // 可选：使用其他部署方式时填写站点地址，例如 "example.com/notes"。
  baseUrl: "",
}

const repository = siteSettings.repository.trim() || process.env.GITHUB_REPOSITORY?.trim()
const baseUrl = siteSettings.baseUrl.trim() || process.env.QUARTZ_BASE_URL?.trim()

export const siteConfig = {
  pageTitle: siteSettings.pageTitle,
  repository: (repository || undefined) as `${string}/${string}` | undefined,
  baseUrl: baseUrl?.replace(/^https?:\/\//i, "").replace(/\/+$/, "") || undefined,
}
