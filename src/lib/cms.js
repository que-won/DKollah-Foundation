import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const cmsClient =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

export const contentCollections = [
  { key: 'programs', label: 'Programs' },
  { key: 'projects', label: 'Projects' },
  { key: 'news', label: 'News' },
  { key: 'history_images', label: 'History images' },
  { key: 'impact_stories', label: 'Impact stories' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'team', label: 'Our team' },
  { key: 'reports', label: 'Reports' },
  { key: 'volunteers', label: 'Volunteer' },
  { key: 'partners', label: 'Partner' },
]

export const contentService = {
  async setCollectionManaged(collection) {
    if (!cmsClient) throw new Error('Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to enable the content studio.')

    const { error } = await cmsClient
      .from('website_content_collections')
      .upsert({ collection, is_managed: true }, { onConflict: 'collection' })
    if (error) throw error
  },

  async list(collection) {
    if (!cmsClient) throw new Error('Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to enable the content studio.')
 
    const { data, error } = await cmsClient
      .from('site_content')
      .select('collection, slug, title, content, is_published, updated_at')
      .eq('collection', collection)
      .order('updated_at', { ascending: false })

    if (error) throw error
    return data
  },

  async save(collection, item, isPublished) {
    if (!cmsClient) throw new Error('Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to enable the content studio.')

    const { id, slug, title, ...content } = item
    const { error } = await cmsClient.from('site_content').upsert(
      {
        collection,
        slug,
        title,
        content: id === undefined ? content : { id, ...content },
        is_published: isPublished,
      },
      { onConflict: 'collection,slug' }
    )

    if (error) throw error

    await this.setCollectionManaged(collection)
  },

  async importMissing(collection, items) {
    if (!cmsClient) throw new Error('Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to enable the content studio.')
    if (!items.length) return 0

    const rows = items.map((item) => {
      const { id, slug, title, ...content } = item
      return {
        collection,
        slug,
        title,
        content: id === undefined ? content : { id, ...content },
        is_published: true,
      }
    })
    const { data, error } = await cmsClient
      .from('site_content')
      .upsert(rows, { onConflict: 'collection,slug', ignoreDuplicates: true })
      .select('slug')

    if (error) throw error
    const importedCount = data?.length || 0
    if (importedCount) await this.setCollectionManaged(collection)
    return importedCount
  },

  async setPublished(collection, slug, isPublished) {
    if (!cmsClient) throw new Error('Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to enable the content studio.')

    const { error } = await cmsClient
      .from('site_content')
      .update({ is_published: isPublished })
      .eq('collection', collection)
      .eq('slug', slug)
    if (error) throw error
    await this.setCollectionManaged(collection)
  },

  async remove(collection, slug) {
    if (!cmsClient) throw new Error('Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to enable the content studio.')

    const { error } = await cmsClient
      .from('site_content')
      .delete()
      .eq('collection', collection)
      .eq('slug', slug)

    if (error) throw error
    await this.setCollectionManaged(collection)
  },
}
