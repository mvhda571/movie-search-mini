const Loader = ({ label = 'Yuklanmoqda...' }) => {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-white/70">
      <span className="loading loading-spinner loading-md text-error"></span>
      <span className="text-sm">{label}</span>
    </div>
  )
}

export default Loader
