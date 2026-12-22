import { cmsClient } from '@/lib/cms'

function client() {
  if (!cmsClient) {
    throw new Error('Configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY before using Website Management.')
  }
  return cmsClient
}

export async function fetchNavigation() {
  const { data, error } = await client()
    .from('website_navigation_menus')
    .select(`
      id, slug, label, placement, sort_order, is_enabled,
      items:website_navigation_items(
        id, menu_id, parent_item_id, page_id, label, link_type,
        external_url, target, sort_order, is_enabled, is_highlighted,
        page:website_pages!website_navigation_items_page_id_fkey(route_path, status)
      )
    `)
    .order('sort_order')

  if (error) throw error
  return data
    .filter((menu) => menu.is_enabled)
    .map((menu) => ({
      ...menu,
      items: (menu.items || [])
        .filter((item) =>
          item.is_enabled &&
          (item.link_type === 'external' || item.page?.status === 'published')
        )
        .sort((left, right) => left.sort_order - right.sort_order),
    }))
}

export async function listMenus() {
  const { data, error } = await client()
    .from('website_navigation_menus')
    .select('id, slug, label, placement, sort_order, is_enabled')
    .order('sort_order')
  if (error) throw error
  return data
}

export async function saveMenu(menu) {
  const supabase = client()
  const values = { ...menu }
  delete values.items
  const query = menu.id
    ? supabase.from('website_navigation_menus').update(values).eq('id', menu.id)
    : supabase.from('website_navigation_menus').insert(values)
  const { error } = await query
  if (error) throw error
}

export async function deleteMenu(id) {
  const { error } = await client()
    .from('website_navigation_menus')
    .delete()
    .eq('id', id)
  if (error) throw error
}

export async function listNavigationItems(menuId) {
  const { data, error } = await client()
    .from('website_navigation_items')
    .select(`
      id, menu_id, parent_item_id, page_id, label, link_type,
      external_url, target, sort_order, is_enabled, is_highlighted,
      page:website_pages!website_navigation_items_page_id_fkey(id, slug, route_path, title, status)
    `)
    .eq('menu_id', menuId)
    .order('sort_order')
  if (error) throw error
  return data
}

export async function saveNavigationItem(item) {
  const { data, error } = await client()
    .from('website_navigation_items')
    .upsert(item)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteNavigationItem(id) {
  const { error } = await client()
    .from('website_navigation_items')
    .delete()
    .eq('id', id)
  if (error) throw error
}

export async function listPages() {
  const { data, error } = await client()
    .from('website_pages')
    .select(`
      id, slug, route_path, parent_menu_id, title, description,
      hero_image, hero_media_id, hero_title, hero_subtitle, seo_title, seo_description,
      legacy_component, render_mode, status, sort_order, updated_at
    `)
    .order('sort_order')
  if (error) throw error
  return data
}

export async function fetchPageByPath(routePath) {
  const { data, error } = await client()
    .from('website_pages')
    .select(`
      id, slug, route_path, parent_menu_id, title, description,
      hero_image, hero_media_id, hero_title, hero_subtitle, seo_title, seo_description,
      legacy_component, render_mode, status, sort_order, updated_at
    `)
    .eq('route_path', routePath)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function fetchPublishedPageByPath(routePath) {
  const { data, error } = await client()
    .from('website_pages')
    .select(`
      id, slug, route_path, parent_menu_id, title, description,
      hero_image, hero_media_id, hero_title, hero_subtitle, seo_title, seo_description,
      legacy_component, render_mode, status, sort_order, updated_at,
      hero_media:website_media!website_pages_hero_media_id_fkey(secure_url, alt_text)
    `)
    .eq('route_path', routePath)
    .eq('status', 'published')
    .maybeSingle()
  if (error) throw error
  return data
}

export async function savePage(page) {
  const { data, error } = await client()
    .from('website_pages')
    .upsert(page, { onConflict: 'id' })
    .select(`
      id, slug, route_path, parent_menu_id, title, description,
      hero_image, hero_media_id, hero_title, hero_subtitle, seo_title, seo_description,
      legacy_component, render_mode, status, sort_order, updated_at
    `)
    .single()
  if (error) throw error
  return data
}

export async function deletePage(id) {
  const { error } = await client()
    .from('website_pages')
    .delete()
    .eq('id', id)
  if (error) throw error
}

export async function listPageSections(pageId) {
  const { data, error } = await client()
    .from('website_page_sections')
    .select(`
      id, page_id, section_type, heading, body_html, section_data,
      media_id, sort_order, is_published, updated_at,
      media:website_media!website_page_sections_media_id_fkey(
        id, secure_url, alt_text, width, height
      ),
      attachments:website_section_media(
        media:website_media(id, secure_url, alt_text, width, height),
        sort_order
      )
    `)
    .eq('page_id', pageId)
    .order('sort_order')
  if (error) throw error
  return data
}

export async function savePageSection(section) {
  const { data, error } = await client()
    .from('website_page_sections')
    .upsert(section)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function saveSectionMedia(sectionId, mediaIds) {
  const { error } = await client().rpc('replace_website_section_media', {
    p_section_id: sectionId,
    p_media_ids: mediaIds,
  })
  if (error) throw error
}

export async function deletePageSection(id) {
  const { error } = await client()
    .from('website_page_sections')
    .delete()
    .eq('id', id)
  if (error) throw error
}

export async function listMedia() {
  const { data, error } = await client()
    .from('website_media')
    .select('id, cloudinary_public_id, secure_url, mime_type, file_size_bytes, width, height, alt_text, created_at')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function saveMedia(media) {
  const { data, error } = await client()
    .from('website_media')
    .upsert(media, { onConflict: 'cloudinary_public_id' })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteMedia(id) {
  const { error } = await client()
    .from('website_media')
    .delete()
    .eq('id', id)
  if (error) throw error
}

export async function listAuditHistory(limit = 50) {
  const { data, error } = await client()
    .from('website_content_audit')
    .select('id, actor_id, table_name, row_id, action, row_data, created_at')
    .order('created_at', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data
}
