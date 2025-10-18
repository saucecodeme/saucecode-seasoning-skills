import React from 'react'

export function useQueryParams() {
  const [searchParams, setSearchParamsState] = React.useState(() => new URLSearchParams(window.location.search))

  // Listen for browser navigation
  React.useEffect(() => {
    const handlePopState = () => {
      setSearchParamsState(new URLSearchParams(window.location.search))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // useCallback to prevent unnecessary re-renders and functions with different references
  const setSearchParams = React.useCallback((
    updater: URLSearchParams | Record<string, string> | ((prev: URLSearchParams) => URLSearchParams),
    options?: {replace?:boolean}
  ) => {
    const currentParams = new URLSearchParams(window.location.search)
    let newParams: URLSearchParams

    if (typeof updater === 'function') {
      newParams = updater(currentParams)
    } else if (updater instanceof URLSearchParams) {
      newParams = updater
    } else {
      newParams = new URLSearchParams(updater)
    }

    // Update URL
    const newUrl = `${window.location.pathname}?${newParams.toString()}`;
    if (options?.replace ?? true) {
      window.history.replaceState({}, '', newUrl);
    } else {
      window.history.pushState({}, '', newUrl);
    }

    setSearchParamsState(newParams);
  }, [])

  return {
    searchParams,
    setSearchParams,
    get: (key: string) => searchParams.get(key),
    getAll: (key: string) => searchParams.getAll(key),
  }
}
