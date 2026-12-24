import Image from 'next/image'

export default function Logo() {
  return (
    <Image
      src="/newlogotipo.svg"
      alt=""
      width={78}
      height={45}
      loading="eager"
      unoptimized
      className="logo"
    />
  )
}
