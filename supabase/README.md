# Galaxy Christmas Tree · Supabase 分享后端部署清单

本目录提供圣诞树照片分享后端。站点只连接构建时配置的 Supabase 项目。未配置时，照片仍可以保存在浏览器中，云端分享不可用。

## 隔离资源清单

- 数据表：`public.tree_share_capacity`、`public.tree_share_quota`、`public.tree_shares`、`public.tree_share_sessions`、`public.tree_share_objects`、`public.tree_share_object_refs`、`public.tree_share_cleanup`、`public.tree_share_revoked_targets`
- 事务 RPC：`public.tree_share_transaction(p_action text, p_input jsonb)`
- 私有 Storage 桶：`tree-share-photos`（仅允许 `image/jpeg`，单文件上限 300 KiB）
- Edge Function：`tree-share`

## 上线步骤

1. **安装数据库与私有桶**：在 Supabase SQL Editor 执行 [tree-share.sql](./tree-share.sql)。
2. **审计 Storage 策略**：确认 `storage.objects` 中没有允许 `anon`/`authenticated` 通配读写 `tree-share-photos` 的既有策略。
3. **部署 Edge Function**：部署 `supabase/functions/tree-share/`。
4. **关闭旧网关校验**：在 Supabase 控制台将 `tree-share` 的 **Verify JWT with legacy secret** 设为关闭（项目使用 Publishable Key，函数内部按匿名浏览器凭证和 `tree_shares` 权限校验）。
5. 在 [前端配置](../src/config/supabase.js) 中设置项目 URL 和 Publishable key。这两项会进入浏览器构建。Supabase 的 secret key 和 service role key 只在后端使用。
6. 运行 **Deploy to GitHub Pages** 工作流。用一张合成照片验证上传，在另一个浏览器窗口打开分享链接确认照片自动显示，再撤销测试分享。

本地开发可在 `.env.local` 中设置 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_PUBLISHABLE_KEY` 覆盖默认配置。切换 Supabase 项目后，请从本地相册重新生成分享链接。旧链接的照片和记录仍在原存储项目中。
