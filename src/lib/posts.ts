import { getSupabase } from './supabase'

export type PostRecord = {
  id: string
  title: string
  body: string
  image_url: string | null
  created_at: string
}

const LOCAL_KEY = 'piclog-posts'

function readLocalPosts(): PostRecord[] {
  const raw = localStorage.getItem(LOCAL_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw) as PostRecord[]
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    return []
  }
}

function writeLocalPosts(posts: PostRecord[]) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(posts))
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

export async function listPosts(): Promise<PostRecord[]> {
  const sb = getSupabase()
  if (sb) {
    const { data, error } = await sb
      .from('posts')
      .select('id, title, body, image_url, created_at')
      .order('created_at', { ascending: false })
    if (error) throw error
    return (data ?? []) as PostRecord[]
  }
  return readLocalPosts().sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  )
}

export async function getPost(id: string): Promise<PostRecord | null> {
  const sb = getSupabase()
  if (sb) {
    const { data, error } = await sb
      .from('posts')
      .select('id, title, body, image_url, created_at')
      .eq('id', id)
      .maybeSingle()
    if (error) throw error
    return (data as PostRecord) ?? null
  }
  return readLocalPosts().find((p) => p.id === id) ?? null
}

export async function createPost(input: {
  title: string
  body: string
  imageFile?: File | null
}): Promise<PostRecord> {
  const title = input.title.trim()
  const body = input.body.trim()
  if (!title) {
    throw new Error('제목을 입력해 주세요.')
  }
  if (!body) {
    throw new Error('본문을 입력해 주세요.')
  }

  const sb = getSupabase()
  let image_url: string | null = null

  if (input.imageFile) {
    if (sb) {
      const safeName = input.imageFile.name.replace(/[^a-zA-Z0-9.-]/g, '_')
      const path = `${crypto.randomUUID()}-${safeName}`
      const { error: upErr } = await sb.storage.from('post-images').upload(path, input.imageFile, {
        cacheControl: '3600',
        upsert: false,
      })
      if (upErr) throw upErr
      const { data: pub } = sb.storage.from('post-images').getPublicUrl(path)
      image_url = pub.publicUrl
    } else {
      image_url = await fileToDataUrl(input.imageFile)
    }
  }

  const id = crypto.randomUUID()
  const created_at = new Date().toISOString()
  const row = { id, title, body, image_url, created_at }

  if (sb) {
    const { data, error } = await sb.from('posts').insert(row).select().single()
    if (error) throw error
    return data as PostRecord
  }

  const posts = readLocalPosts()
  posts.unshift(row)
  writeLocalPosts(posts)
  return row
}
