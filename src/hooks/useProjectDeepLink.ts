import { useCallback, useEffect, useState } from 'react';

function readProjectIdFromUrl(validIds: ReadonlySet<string>): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get('project');
  if (queryId && validIds.has(queryId)) {
    return queryId;
  }
  const hash = window.location.hash;
  if (hash.startsWith('#project/')) {
    const hashId = decodeURIComponent(hash.slice('#project/'.length));
    if (validIds.has(hashId)) {
      return hashId;
    }
  }
  return null;
}

function writeProjectIdToUrl(projectId: string | null): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (projectId) {
    url.searchParams.set('project', projectId);
    if (url.hash.startsWith('#project/')) {
      url.hash = '';
    }
  } else {
    url.searchParams.delete('project');
    if (url.hash.startsWith('#project/')) {
      url.hash = '';
    }
  }
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(null, '', nextUrl);
}

export function useProjectDeepLink(validIds: ReadonlySet<string>) {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() =>
    readProjectIdFromUrl(validIds),
  );

  const openProject = useCallback(
    (projectId: string) => {
      if (!validIds.has(projectId)) return;
      setActiveProjectId(projectId);
      writeProjectIdToUrl(projectId);
    },
    [validIds],
  );

  const closeProject = useCallback(() => {
    setActiveProjectId(null);
    writeProjectIdToUrl(null);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleLocationChange = () => {
      setActiveProjectId(readProjectIdFromUrl(validIds));
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, [validIds]);

  const getShareUrl = useCallback((projectId: string) => {
    if (typeof window === 'undefined') return `?project=${encodeURIComponent(projectId)}`;
    const url = new URL(window.location.href);
    url.searchParams.set('project', projectId);
    url.hash = '';
    return url.toString();
  }, []);

  return {
    activeProjectId,
    openProject,
    closeProject,
    getShareUrl,
  };
}
