export function ShareCardBrand() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        position: 'absolute',
        bottom: 56,
        left: 0,
        fontSize: 29,
        fontWeight: 500,
      }}
    >
      <svg width='36' height='36' viewBox='0 0 24 24' fill='none' stroke='white'>
        <path
          d='M4 9v6M8 9v6M12 3v18M16 9v6M20 9v6'
          strokeWidth='2'
          strokeLinecap='round'
        />
      </svg>
      Radio Browser
    </div>
  )
}
