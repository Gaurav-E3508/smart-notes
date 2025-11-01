function BackgroundEffects({ isDark }) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {isDark ? (
        <>
          <div className="absolute top-10 left-10 w-1.5 h-1.5 bg-white rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute top-32 right-20 w-1 h-1 bg-white rounded-full opacity-30 animate-pulse delay-1000"></div>
          <div className="absolute top-60 left-1/4 w-1.5 h-1.5 bg-white rounded-full opacity-30 animate-pulse delay-2000"></div>
          <div className="absolute top-20 right-1/3 w-1.5 h-1.5 bg-white rounded-full opacity-30 animate-pulse delay-3000"></div>
          <div className="absolute bottom-40 left-16 w-1 h-1 bg-white rounded-full opacity-30 animate-pulse delay-1500"></div>
          <div className="absolute bottom-20 right-12 w-1.5 h-1.5 bg-white rounded-full opacity-30 animate-pulse delay-2500"></div>
        </>
      ) : (
        <>
          <div className="absolute top-10 left-10 w-32 h-20 bg-white rounded-full blur-sm opacity-20 animate-pulse"></div>
          <div className="absolute top-32 right-20 w-40 h-24 bg-white rounded-full blur-sm opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-60 left-1/4 w-28 h-16 bg-white rounded-full blur-sm opacity-20 animate-pulse delay-2000"></div>
          <div className="absolute top-20 right-1/3 w-36 h-22 bg-white rounded-full blur-sm opacity-20 animate-pulse delay-3000"></div>
          <div className="absolute bottom-40 left-16 w-44 h-28 bg-white rounded-full blur-sm opacity-20 animate-pulse delay-1500"></div>
        </>
      )}
    </div>
  );
}

export default BackgroundEffects;
