export function useDebouncedSearch(delay = 400) {
  const query = ref('')
  const debouncedQuery = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined
  watch(query, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => { debouncedQuery.value = value.trim() }, delay)
  })
  onBeforeUnmount(() => clearTimeout(timer))
  return { query, debouncedQuery }
}
