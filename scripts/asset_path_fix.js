/* Normalize asset paths that include the post folder name (for Typora compatibility). */
hexo.extend.filter.register('before_post_render', function (data) {
  if (!hexo.config.post_asset_folder) return data;
  const folder = data.slug || data.title;
  if (!folder) return data;
  const escaped = folder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(\\]\\(|src=\")\\s*${escaped}/`, 'g');
  data.content = data.content.replace(pattern, '$1');
  return data;
});
