// Sayfa meta alanları (definePageMeta) için tip genişletmesi
declare module '#app' {
  interface PageMeta {
    /** Header'daki sekme satırı gösterilsin mi (varsayılan true) */
    headerNav?: boolean
    /** Header'daki arama kutusu gösterilsin mi (varsayılan true) */
    headerSearch?: boolean
    /** Gri sayfa zemini */
    mutedBackground?: boolean
  }
}

export {}
