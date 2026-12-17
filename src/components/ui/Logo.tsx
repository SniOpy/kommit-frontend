import kommitLogo from '@/assets/F1/kommit-logo.png'

export default function Logo() {
  return (
    <div className="flex items-center gap-[3px]">
      <span className="relative h-[28.671px] w-[35.128px] shrink-0">
        <span className="absolute top-[4.34px] left-[7.08px] h-[19.516px] w-[20.479px] bg-white" />
        <img alt="" src={kommitLogo} className="absolute inset-0 size-full object-cover" />
      </span>
      <span className="text-xl leading-7 font-bold max-[420px]:sr-only tracking-[-0.5px] text-ink">Kommit</span>
    </div>
  )
}
