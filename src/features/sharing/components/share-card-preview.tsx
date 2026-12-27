export function ShareCardPreview({ url }: { url: string }) {
  return (
    <div className='aspect-[1200/630] overflow-hidden rounded-xl bg-muted'>
      <img src={url} alt='' className='size-full object-cover' />
    </div>
  )
}
