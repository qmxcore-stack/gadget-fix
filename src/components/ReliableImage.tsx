import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { ImageAsset } from '../data/images';

interface ReliableImageProps {
  asset: ImageAsset;
  alt?: string;
  className?: string;
  pictureClassName?: string;
  priority?: boolean;
  fallbackNode?: React.ReactNode;
}

type LoadStage = 'primary' | 'retry-local-1' | 'retry-local-2' | 'remote-backup' | 'failed';

const RETRY_DELAYS: Partial<Record<LoadStage, number>> = {
  'retry-local-1': 350,
  'retry-local-2': 900,
  'remote-backup': 400,
};

function getNextStage(current: LoadStage, hasRemoteBackup: boolean): LoadStage {
  switch (current) {
    case 'primary':
      return 'retry-local-1';
    case 'retry-local-1':
      return 'retry-local-2';
    case 'retry-local-2':
      return hasRemoteBackup ? 'remote-backup' : 'failed';
    case 'remote-backup':
    case 'failed':
      return 'failed';
  }
}

export function ReliableImage({
  asset,
  alt,
  className = '',
  pictureClassName,
  priority = false,
  fallbackNode,
}: ReliableImageProps) {
  const [stage, setStage] = useState<LoadStage>('primary');
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  const resolvedAlt = alt ?? asset.alt;

  const scheduleRecovery = useCallback(
    (currentStage: LoadStage) => {
      const next = getNextStage(currentStage, Boolean(asset.remoteBackup));
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }

      if (next === 'failed') {
        setStage('failed');
        return;
      }

      const delay = RETRY_DELAYS[next] ?? 350;
      retryTimerRef.current = window.setTimeout(() => {
        retryTimerRef.current = null;
        setStage(next);
      }, delay);
    },
    [asset.remoteBackup]
  );

  useEffect(() => {
    setStage('primary');
    setLoaded(false);
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, [asset.webp, asset.fallback]);

  // Handle cached or already-settled images on mount / stage transition
  useEffect(() => {
    const img = imgRef.current;
    if (!img || stage === 'failed') return;

    if (img.complete && img.currentSrc) {
      if (img.naturalWidth > 0) {
        setLoaded(true);
      } else {
        scheduleRecovery(stage);
      }
    }
  }, [stage, scheduleRecovery]);

  const handleLoad = () => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    setLoaded(true);
  };

  const handleError = () => {
    setLoaded(false);
    scheduleRecovery(stage);
  };

  if (stage === 'failed') {
    if (fallbackNode) {
      return <>{fallbackNode}</>;
    }
    return (
      <div
        role="img"
        aria-label={resolvedAlt}
        className={`flex items-center justify-center bg-[#1a1a1a] text-gray-500 text-xs uppercase tracking-wider ${className}`}
        style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
      >
        <span>{resolvedAlt}</span>
      </div>
    );
  }

  const loadingAttr = priority ? 'eager' : 'lazy';
  const decodingAttr = priority ? 'sync' : 'async';
  const fetchPriorityAttr = priority ? 'high' : 'auto';

  if (stage === 'primary') {
    return (
      <picture className={pictureClassName ?? 'block'}>
        <source type="image/webp" srcSet={asset.webp} />
        <img
          ref={imgRef}
          src={asset.fallback}
          alt={resolvedAlt}
          width={asset.width}
          height={asset.height}
          loading={loadingAttr}
          decoding={decodingAttr}
          fetchPriority={fetchPriorityAttr}
          data-loaded={loaded ? 'true' : 'false'}
          onLoad={handleLoad}
          onError={handleError}
          className={className}
        />
      </picture>
    );
  }

  const retrySrc =
    stage === 'retry-local-1'
      ? `${asset.fallback}?retry=1`
      : stage === 'retry-local-2'
        ? `${asset.webp}?retry=2`
        : asset.remoteBackup;

  return (
    <img
      ref={imgRef}
      src={retrySrc}
      alt={resolvedAlt}
      width={asset.width}
      height={asset.height}
      loading="eager"
      decoding={decodingAttr}
      fetchPriority={fetchPriorityAttr}
      referrerPolicy={stage === 'remote-backup' ? 'no-referrer' : undefined}
      data-loaded={loaded ? 'true' : 'false'}
      onLoad={handleLoad}
      onError={handleError}
      className={className}
    />
  );
}

interface ResponsiveHeroPictureProps {
  desktop: ImageAsset;
  mobile: ImageAsset;
  className?: string;
}

export function ResponsiveHeroPicture({
  desktop,
  mobile,
  className = '',
}: ResponsiveHeroPictureProps) {
  const [stage, setStage] = useState<LoadStage>('primary');
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      setStage('primary');
    };
    setIsDesktop(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  const activeAsset = isDesktop ? desktop : mobile;

  const scheduleRecovery = useCallback(
    (currentStage: LoadStage) => {
      const next = getNextStage(currentStage, Boolean(activeAsset.remoteBackup));
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }

      if (next === 'failed') {
        setStage('failed');
        return;
      }

      const delay = RETRY_DELAYS[next] ?? 350;
      retryTimerRef.current = window.setTimeout(() => {
        retryTimerRef.current = null;
        setStage(next);
      }, delay);
    },
    [activeAsset.remoteBackup]
  );

  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || stage === 'failed') return;

    if (img.complete && img.currentSrc && img.naturalWidth === 0) {
      scheduleRecovery(stage);
    }
  }, [stage, scheduleRecovery]);

  const handleLoad = () => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  };

  const handleError = () => {
    scheduleRecovery(stage);
  };

  if (stage === 'failed') {
    return (
      <div
        role="img"
        aria-label={activeAsset.alt}
        className={`w-full bg-[#111111] flex items-center justify-center text-gray-500 text-sm uppercase tracking-widest ${className}`}
        style={{ aspectRatio: `${activeAsset.width} / ${activeAsset.height}` }}
      >
        <span>{activeAsset.alt}</span>
      </div>
    );
  }

  if (stage === 'primary') {
    return (
      <picture className="block w-full">
        <source
          media="(min-width: 768px)"
          type="image/webp"
          srcSet={desktop.webp}
          width={desktop.width}
          height={desktop.height}
        />
        <source
          media="(min-width: 768px)"
          type={desktop.fallbackType}
          srcSet={desktop.fallback}
          width={desktop.width}
          height={desktop.height}
        />
        <source
          type="image/webp"
          srcSet={mobile.webp}
          width={mobile.width}
          height={mobile.height}
        />
        <img
          ref={imgRef}
          src={mobile.fallback}
          alt={activeAsset.alt}
          width={mobile.width}
          height={mobile.height}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          onLoad={handleLoad}
          onError={handleError}
          className={className}
        />
      </picture>
    );
  }

  const retrySrc =
    stage === 'retry-local-1'
      ? `${activeAsset.fallback}?retry=1`
      : stage === 'retry-local-2'
        ? `${activeAsset.webp}?retry=2`
        : activeAsset.remoteBackup;

  return (
    <img
      ref={imgRef}
      src={retrySrc}
      alt={activeAsset.alt}
      width={activeAsset.width}
      height={activeAsset.height}
      loading="eager"
      decoding="sync"
      fetchPriority="high"
      referrerPolicy={stage === 'remote-backup' ? 'no-referrer' : undefined}
      onLoad={handleLoad}
      onError={handleError}
      className={className}
    />
  );
}
