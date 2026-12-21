import type { Backend } from '~/services/backend'

/** Firebase / demo servisine erişim. Yalnızca istemcide kullanılabilir. */
export function useBackend(): Backend {
  const { $backend } = useNuxtApp()
  if (!$backend) {
    throw new Error('Kullanıcı servisi yalnızca tarayıcıda kullanılabilir (firebase.client.ts).')
  }
  return $backend as Backend
}
