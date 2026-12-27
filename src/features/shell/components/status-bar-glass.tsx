// Has no height until the browser lets the page draw behind the system bar.
export function StatusBarGlass() {
  return (
    <div
      aria-hidden
      className='pointer-events-none fixed inset-x-0 top-0 z-20 h-(--safe-top) bg-(--bar) backdrop-blur-2xl md:hidden'
    />
  )
}
