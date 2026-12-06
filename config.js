// 数据存储设置（Supabase）
// 这里只放「publishable / anon」公开密钥：它本来就是给网页用的，数据库已设置成只能写入、不能读取。
// 千万不要放 service_role / secret 密钥。
window.SURVEY_CONFIG = {
  url: 'https://sqcqmjnbsqzaonicyola.supabase.co',
  key: 'sb_publishable_xL-4tYXhAURA2Na4JI0_bA_WnhsJgaX'
};
